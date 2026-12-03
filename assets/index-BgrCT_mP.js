(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Su="170",nm=0,Ef=1,im=2,Sp=1,bp=2,ss=3,ds=0,xn=1,vn=2,gn=0,rr=1,ri=2,Af=3,Rf=4,wp=5,bi=100,sm=101,rm=102,om=103,am=104,Do=200,lm=201,cm=202,hm=203,gh=204,vh=205,xh=206,um=207,_h=208,fm=209,dm=210,pm=211,mm=212,gm=213,vm=214,Mh=0,yh=1,Sh=2,$r=3,bh=4,wh=5,Th=6,Eh=7,Tp=0,xm=1,_m=2,Cs=0,Ep=1,Ap=2,Rp=3,bu=4,Mm=5,Cp=6,Pp=7,Cf="attached",ym="detached",Lp=300,Kr=301,Zr=302,Ah=303,Rh=304,Hl=306,Mn=1e3,As=1001,Rl=1002,_n=1003,Ip=1004,No=1005,Kn=1006,ml=1007,os=1008,Vi=1009,Dp=1010,Np=1011,Jo=1012,wu=1013,cr=1014,Ei=1015,Jn=1016,Tu=1017,Eu=1018,hr=1020,Up=35902,Fp=1021,Op=1022,Zn=1023,zp=1024,Bp=1025,Vr=1026,ur=1027,Au=1028,Ru=1029,kp=1030,Cu=1031,Pu=1033,gl=33776,vl=33777,xl=33778,_l=33779,Ch=35840,Ph=35841,Lh=35842,Ih=35843,Dh=36196,Nh=37492,Uh=37496,Fh=37808,Oh=37809,zh=37810,Bh=37811,kh=37812,Hh=37813,Vh=37814,Gh=37815,Wh=37816,Xh=37817,qh=37818,Yh=37819,jh=37820,$h=37821,Ml=36492,Kh=36494,Zh=36495,Hp=36283,Jh=36284,Qh=36285,eu=36286,Qo=2300,ea=2301,pc=2302,Pf=2400,Lf=2401,If=2402,Sm=2500,bm=0,Vp=1,tu=2,wm=3200,Tm=3201,Lu=0,Em=1,Es="",Lt="srgb",Nn="srgb-linear",Vl="linear",Ut="srgb",gr=7680,Df=519,Am=512,Rm=513,Cm=514,Gp=515,Pm=516,Lm=517,Im=518,Dm=519,nu=35044,On=35048,Nf="300 es",as=2e3,Cl=2001;class so{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uf=1234567;const Go=Math.PI/180,Jr=180/Math.PI;function oi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function rn(s,e,t){return Math.max(e,Math.min(t,s))}function Iu(s,e){return(s%e+e)%e}function Nm(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Um(s,e,t){return s!==e?(t-s)/(e-s):0}function Wo(s,e,t){return(1-t)*s+t*e}function Fm(s,e,t,n){return Wo(s,e,1-Math.exp(-t*n))}function Om(s,e=1){return e-Math.abs(Iu(s,e*2)-e)}function zm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Bm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function km(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Hm(s,e){return s+Math.random()*(e-s)}function Vm(s){return s*(.5-Math.random())}function Gm(s){s!==void 0&&(Uf=s);let e=Uf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wm(s){return s*Go}function Xm(s){return s*Jr}function qm(s){return(s&s-1)===0&&s!==0}function Ym(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function jm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function $m(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),p=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*f,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*m,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*m,a*c);break;case"ZYZ":s.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ot(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ri={DEG2RAD:Go,RAD2DEG:Jr,generateUUID:oi,clamp:rn,euclideanModulo:Iu,mapLinear:Nm,inverseLerp:Um,lerp:Wo,damp:Fm,pingpong:Om,smoothstep:zm,smootherstep:Bm,randInt:km,randFloat:Hm,randFloatSpread:Vm,seededRandom:Gm,degToRad:Wm,radToDeg:Xm,isPowerOfTwo:qm,ceilPowerOfTwo:Ym,floorPowerOfTwo:jm,setQuaternionFromProperEuler:$m,normalize:Ot,denormalize:wi};class fe{constructor(e=0,t=0){fe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,n,i,r,o,a,l,c){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=i[0],v=i[3],g=i[6],d=i[1],M=i[4],_=i[7],R=i[2],b=i[5],E=i[8];return r[0]=o*x+a*d+l*R,r[3]=o*v+a*M+l*b,r[6]=o*g+a*_+l*E,r[1]=c*x+h*d+f*R,r[4]=c*v+h*M+f*b,r[7]=c*g+h*_+f*E,r[2]=u*x+p*d+m*R,r[5]=u*v+p*M+m*b,r[8]=u*g+p*_+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,p=c*r-o*l,m=t*f+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=f*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mc.makeScale(e,t)),this}rotate(e){return this.premultiply(mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const mc=new dt;function Wp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ta(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Km(){const s=ta("canvas");return s.style.display="block",s}const Ff={};function Uo(s){s in Ff||(Ff[s]=!0,console.warn(s))}function Zm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Jm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Mt={enabled:!0,workingColorSpace:Nn,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Ut&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Ut&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?Vl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function cs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Of=[.64,.33,.3,.6,.15,.06],zf=[.2126,.7152,.0722],Bf=[.3127,.329],kf=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt.define({[Nn]:{primaries:Of,whitePoint:Bf,transfer:Vl,toXYZ:kf,fromXYZ:Hf,luminanceCoefficients:zf,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:Of,whitePoint:Bf,transfer:Ut,toXYZ:kf,fromXYZ:Hf,luminanceCoefficients:zf,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});let vr;class eg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vr===void 0&&(vr=ta("canvas")),vr.width=e.width,vr.height=e.height;const n=vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ta("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=cs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cs(t[n]/255)*255):t[n]=cs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let tg=0;class Xp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(gc(i[o].image)):r.push(gc(i[o]))}else r=gc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function gc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?eg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ng=0;class on extends so{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,n=As,i=As,r=Kn,o=os,a=Zn,l=Vi,c=on.DEFAULT_ANISOTROPY,h=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=oi(),this.name="",this.source=new Xp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mn:e.x=e.x-Math.floor(e.x);break;case As:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mn:e.y=e.y-Math.floor(e.y);break;case As:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Lp;on.DEFAULT_ANISOTROPY=1;class Tt{constructor(e=0,t=0,n=0,i=1){Tt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],x=l[2],v=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,R=(g+1)/2,b=(h+u)/4,E=(f+x)/4,A=(m+v)/4;return M>_&&M>R?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=E/n):_>R?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=A/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=E/r,i=A/r),this.set(n,i,r,t),this}let d=Math.sqrt((v-m)*(v-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(d)<.001&&(d=1),this.x=(v-m)/d,this.y=(f-x)/d,this.z=(u-h)/d,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ig extends so{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends ig{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qp extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class sg extends on{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=_n,this.minFilter=_n,this.wrapR=As,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ui{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const u=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=x;return}if(f!==x||l!==u||c!==p||h!==m){let v=1-a;const g=l*u+c*p+h*m+f*x,d=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const R=Math.sqrt(M),b=Math.atan2(R,g*d);v=Math.sin(v*b)/R,a=Math.sin(a*b)/R}const _=a*d;if(l=l*v+u*_,c=c*v+p*_,h=h*v+m*_,f=f*v+x*_,v===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*p-c*u,e[t+1]=l*m+h*u+c*f-a*p,e[t+2]=c*m+h*p+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(r/2),u=l(n/2),p=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=i+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vc=new C,Vf=new ui;class Wi{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,gi):gi.fromBufferAttribute(r,o),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sa.copy(n.boundingBox)),Sa.applyMatrix4(e.matrixWorld),this.union(Sa)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(go),ba.subVectors(this.max,go),xr.subVectors(e.a,go),_r.subVectors(e.b,go),Mr.subVectors(e.c,go),gs.subVectors(_r,xr),vs.subVectors(Mr,_r),Xs.subVectors(xr,Mr);let t=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-Xs.z,Xs.y,gs.z,0,-gs.x,vs.z,0,-vs.x,Xs.z,0,-Xs.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-Xs.y,Xs.x,0];return!xc(t,xr,_r,Mr,ba)||(t=[1,0,0,0,1,0,0,0,1],!xc(t,xr,_r,Mr,ba))?!1:(wa.crossVectors(gs,vs),t=[wa.x,wa.y,wa.z],xc(t,xr,_r,Mr,ba))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zi=[new C,new C,new C,new C,new C,new C,new C,new C],gi=new C,Sa=new Wi,xr=new C,_r=new C,Mr=new C,gs=new C,vs=new C,Xs=new C,go=new C,ba=new C,wa=new C,qs=new C;function xc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){qs.fromArray(s,r);const a=i.x*Math.abs(qs.x)+i.y*Math.abs(qs.y)+i.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const rg=new Wi,vo=new C,_c=new C;class Xi{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):rg.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);const t=vo.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(vo,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(_c)),this.expandByPoint(vo.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ji=new C,Mc=new C,Ta=new C,xs=new C,yc=new C,Ea=new C,Sc=new C;class Gl{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,t),Ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Mc.copy(e).add(t).multiplyScalar(.5),Ta.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(Mc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ta),a=xs.dot(this.direction),l=-xs.dot(Ta),c=xs.lengthSq(),h=Math.abs(1-o*o);let f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){const x=1/h;f*=x,u*=x,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Mc).addScaledVector(Ta,u),p}intersectSphere(e,t){Ji.subVectors(e.center,this.origin);const n=Ji.dot(this.direction),i=Ji.dot(Ji)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,t,n,i,r){yc.subVectors(t,e),Ea.subVectors(n,e),Sc.crossVectors(yc,Ea);let o=this.direction.dot(Sc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xs.subVectors(this.origin,e);const l=a*this.direction.dot(Ea.crossVectors(xs,Ea));if(l<0)return null;const c=a*this.direction.dot(yc.cross(xs));if(c<0||l+c>o)return null;const h=-a*xs.dot(Sc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,i,r,o,a,l,c,h,f,u,p,m,x,v){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,f,u,p,m,x,v)}set(e,t,n,i,r,o,a,l,c,h,f,u,p,m,x,v){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=x,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/yr.setFromMatrixColumn(e,0).length(),r=1/yr.setFromMatrixColumn(e,1).length(),o=1/yr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const u=o*h,p=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*h,p=l*f,m=c*h,x=c*f;t[0]=u+x*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=p*a-m,t[6]=x+u*a,t[10]=o*l}else if(e.order==="ZXY"){const u=l*h,p=l*f,m=c*h,x=c*f;t[0]=u-x*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const u=o*h,p=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=m*f+p,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+m,t[10]=u-x*f}else if(e.order==="XZY"){const u=o*l,p=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=o*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(og,e,ag)}lookAt(e,t,n){const i=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),_s.crossVectors(n,Wn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),_s.crossVectors(n,Wn)),_s.normalize(),Aa.crossVectors(Wn,_s),i[0]=_s.x,i[4]=Aa.x,i[8]=Wn.x,i[1]=_s.y,i[5]=Aa.y,i[9]=Wn.y,i[2]=_s.z,i[6]=Aa.z,i[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],v=n[10],g=n[14],d=n[3],M=n[7],_=n[11],R=n[15],b=i[0],E=i[4],A=i[8],w=i[12],S=i[1],I=i[5],N=i[9],z=i[13],B=i[2],O=i[6],F=i[10],G=i[14],k=i[3],Q=i[7],H=i[11],Z=i[15];return r[0]=o*b+a*S+l*B+c*k,r[4]=o*E+a*I+l*O+c*Q,r[8]=o*A+a*N+l*F+c*H,r[12]=o*w+a*z+l*G+c*Z,r[1]=h*b+f*S+u*B+p*k,r[5]=h*E+f*I+u*O+p*Q,r[9]=h*A+f*N+u*F+p*H,r[13]=h*w+f*z+u*G+p*Z,r[2]=m*b+x*S+v*B+g*k,r[6]=m*E+x*I+v*O+g*Q,r[10]=m*A+x*N+v*F+g*H,r[14]=m*w+x*z+v*G+g*Z,r[3]=d*b+M*S+_*B+R*k,r[7]=d*E+M*I+_*O+R*Q,r[11]=d*A+M*N+_*F+R*H,r[15]=d*w+M*z+_*G+R*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],m=e[3],x=e[7],v=e[11],g=e[15];return m*(+r*l*f-i*c*f-r*a*u+n*c*u+i*a*p-n*l*p)+x*(+t*l*p-t*c*u+r*o*u-i*o*p+i*c*h-r*l*h)+v*(+t*c*f-t*a*p-r*o*f+n*o*p+r*a*h-n*c*h)+g*(-i*a*h-t*l*f+t*a*u+i*o*f-n*o*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],m=e[12],x=e[13],v=e[14],g=e[15],d=f*v*c-x*u*c+x*l*p-a*v*p-f*l*g+a*u*g,M=m*u*c-h*v*c-m*l*p+o*v*p+h*l*g-o*u*g,_=h*x*c-m*f*c+m*a*p-o*x*p-h*a*g+o*f*g,R=m*f*l-h*x*l-m*a*u+o*x*u+h*a*v-o*f*v,b=t*d+n*M+i*_+r*R;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=d*E,e[1]=(x*u*r-f*v*r-x*i*p+n*v*p+f*i*g-n*u*g)*E,e[2]=(a*v*r-x*l*r+x*i*c-n*v*c-a*i*g+n*l*g)*E,e[3]=(f*l*r-a*u*r-f*i*c+n*u*c+a*i*p-n*l*p)*E,e[4]=M*E,e[5]=(h*v*r-m*u*r+m*i*p-t*v*p-h*i*g+t*u*g)*E,e[6]=(m*l*r-o*v*r-m*i*c+t*v*c+o*i*g-t*l*g)*E,e[7]=(o*u*r-h*l*r+h*i*c-t*u*c-o*i*p+t*l*p)*E,e[8]=_*E,e[9]=(m*f*r-h*x*r-m*n*p+t*x*p+h*n*g-t*f*g)*E,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*g+t*a*g)*E,e[11]=(h*a*r-o*f*r-h*n*c+t*f*c+o*n*p-t*a*p)*E,e[12]=R*E,e[13]=(h*x*i-m*f*i+m*n*u-t*x*u-h*n*v+t*f*v)*E,e[14]=(m*a*i-o*x*i-m*n*l+t*x*l+o*n*v-t*a*v)*E,e[15]=(o*f*i-h*a*i+h*n*l-t*f*l-o*n*u+t*a*u)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,p=r*h,m=r*f,x=o*h,v=o*f,g=a*f,d=l*c,M=l*h,_=l*f,R=n.x,b=n.y,E=n.z;return i[0]=(1-(x+g))*R,i[1]=(p+_)*R,i[2]=(m-M)*R,i[3]=0,i[4]=(p-_)*b,i[5]=(1-(u+g))*b,i[6]=(v+d)*b,i[7]=0,i[8]=(m+M)*E,i[9]=(v-d)*E,i[10]=(1-(u+x))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=yr.set(i[0],i[1],i[2]).length();const o=yr.set(i[4],i[5],i[6]).length(),a=yr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],vi.copy(this);const c=1/r,h=1/o,f=1/a;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=f,vi.elements[9]*=f,vi.elements[10]*=f,t.setFromRotationMatrix(vi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=as){const l=this.elements,c=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i);let p,m;if(a===as)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Cl)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=as){const l=this.elements,c=1/(t-e),h=1/(n-i),f=1/(o-r),u=(t+e)*c,p=(n+i)*h;let m,x;if(a===as)m=(o+r)*f,x=-2*f;else if(a===Cl)m=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const yr=new C,vi=new Qe,og=new C(0,0,0),ag=new C(1,1,1),_s=new C,Aa=new C,Wn=new C,Gf=new Qe,Wf=new ui;class li{constructor(e=0,t=0,n=0,i=li.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}li.DEFAULT_ORDER="XYZ";class Yp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let lg=0;const Xf=new C,Sr=new ui,Qi=new Qe,Ra=new C,xo=new C,cg=new C,hg=new ui,qf=new C(1,0,0),Yf=new C(0,1,0),jf=new C(0,0,1),$f={type:"added"},ug={type:"removed"},br={type:"childadded",child:null},bc={type:"childremoved",child:null};class Gt extends so{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new C,t=new li,n=new ui,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Qe},normalMatrix:{value:new dt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(jf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ra.copy(e):Ra.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(xo,Ra,this.up):Qi.lookAt(Ra,xo,this.up),this.quaternion.setFromRotationMatrix(Qi),i&&(Qi.extractRotation(i.matrixWorld),Sr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($f),br.child=e,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ug),bc.child=e,this.dispatchEvent(bc),bc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($f),br.child=e,this.dispatchEvent(br),br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,hg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Gt.DEFAULT_UP=new C(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const xi=new C,es=new C,wc=new C,ts=new C,wr=new C,Tr=new C,Kf=new C,Tc=new C,Ec=new C,Ac=new C,Rc=new Tt,Cc=new Tt,Pc=new Tt;class si{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),xi.subVectors(e,t),i.cross(xi);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){xi.subVectors(i,t),es.subVectors(n,t),wc.subVectors(e,t);const o=xi.dot(xi),a=xi.dot(es),l=xi.dot(wc),c=es.dot(es),h=es.dot(wc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(o,ts.y),l.addScaledVector(a,ts.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(e,t),Cc.fromBufferAttribute(e,n),Pc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Pc,r.z),o}static isFrontFacing(e,t,n,i){return xi.subVectors(n,t),es.subVectors(e,t),xi.cross(es).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xi.subVectors(this.c,this.b),es.subVectors(this.a,this.b),xi.cross(es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return si.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return si.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return si.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return si.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return si.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;wr.subVectors(i,n),Tr.subVectors(r,n),Tc.subVectors(e,n);const l=wr.dot(Tc),c=Tr.dot(Tc);if(l<=0&&c<=0)return t.copy(n);Ec.subVectors(e,i);const h=wr.dot(Ec),f=Tr.dot(Ec);if(h>=0&&f<=h)return t.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(wr,o);Ac.subVectors(e,r);const p=wr.dot(Ac),m=Tr.dot(Ac);if(m>=0&&p<=m)return t.copy(r);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Tr,a);const v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return Kf.subVectors(r,i),a=(f-h)/(f-h+(p-m)),t.copy(i).addScaledVector(Kf,a);const g=1/(v+x+u);return o=x*g,a=u*g,t.copy(n).addScaledVector(wr,o).addScaledVector(Tr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const jp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function Lc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class we{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Mt.workingColorSpace){if(e=Iu(e,1),t=rn(t,0,1),n=rn(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Lc(o,r,e+1/3),this.g=Lc(o,r,e),this.b=Lc(o,r,e-1/3)}return Mt.toWorkingColorSpace(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=jp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return Mt.fromWorkingColorSpace(Tn.copy(this),e),Math.round(rn(Tn.r*255,0,255))*65536+Math.round(rn(Tn.g*255,0,255))*256+Math.round(rn(Tn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(Tn.copy(this),t);const n=Tn.r,i=Tn.g,r=Tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-r)/f+(i<r?6:0);break;case i:l=(r-n)/f+2;break;case r:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Lt){Mt.fromWorkingColorSpace(Tn.copy(this),e);const t=Tn.r,n=Tn.g,i=Tn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(Ca);const n=Wo(Ms.h,Ca.h,t),i=Wo(Ms.s,Ca.s,t),r=Wo(Ms.l,Ca.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new we;we.NAMES=jp;let fg=0;class ai extends so{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=oi(),this.name="",this.blending=rr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gh,this.blendDst=vh,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=$r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Df,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==ds&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gh&&(n.blendSrc=this.blendSrc),this.blendDst!==vh&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$r&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Df&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class pn extends ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=Tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qt=new C,Pa=new fe;class Ct{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nu&&(e.usage=this.usage),e}}class $p extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Kp extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}}let dg=0;const ei=new Qe,Ic=new Gt,Er=new C,Xn=new Wi,_o=new Wi,un=new C;class Dt extends so{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?Kp:$p)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,n){return ei.makeTranslation(e,t,n),this.applyMatrix4(ei),this}scale(e,t,n){return ei.makeScale(e,t,n),this.applyMatrix4(ei),this}lookAt(e){return Ic.lookAt(e),Ic.updateMatrix(),this.applyMatrix4(Ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,i=t.count;n<i;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_o.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Xn.min,_o.min),Xn.expandByPoint(un),un.addVectors(Xn.max,_o.max),Xn.expandByPoint(un)):(Xn.expandByPoint(_o.min),Xn.expandByPoint(_o.max))}Xn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(Er.fromBufferAttribute(e,c),un.add(Er)),i=Math.max(i,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ct(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new C,l[A]=new C;const c=new C,h=new C,f=new C,u=new fe,p=new fe,m=new fe,x=new C,v=new C;function g(A,w,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,w),m.fromBufferAttribute(r,S),h.sub(c),f.sub(c),p.sub(u),m.sub(u);const I=1/(p.x*m.y-m.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(I),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(I),a[A].add(x),a[w].add(x),a[S].add(x),l[A].add(v),l[w].add(v),l[S].add(v))}let d=this.groups;d.length===0&&(d=[{start:0,count:e.count}]);for(let A=0,w=d.length;A<w;++A){const S=d[A],I=S.start,N=S.count;for(let z=I,B=I+N;z<B;z+=3)g(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const M=new C,_=new C,R=new C,b=new C;function E(A){R.fromBufferAttribute(i,A),b.copy(R);const w=a[A];M.copy(w),M.sub(R.multiplyScalar(R.dot(w))).normalize(),_.crossVectors(b,w);const I=_.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,I)}for(let A=0,w=d.length;A<w;++A){const S=d[A],I=S.start,N=S.count;for(let z=I,B=I+N;z<B;z+=3)E(e.getX(z+0)),E(e.getX(z+1)),E(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),x=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,v),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)i.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let p=0,m=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new Ct(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zf=new Qe,Ys=new Gl,La=new Xi,Jf=new C,Ia=new C,Da=new C,Na=new C,Dc=new C,Ua=new C,Qf=new C,Fa=new C;class ye extends Gt{constructor(e=new Dt,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ua.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],f=r[l];h!==0&&(Dc.fromBufferAttribute(f,e),o?Ua.addScaledVector(Dc,h):Ua.addScaledVector(Dc.sub(t),h))}t.add(Ua)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),La.copy(n.boundingSphere),La.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(La.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(La,Jf)===null||Ys.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Zf.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Zf),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const v=u[m],g=o[v.materialIndex],d=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let _=d,R=M;_<R;_+=3){const b=a.getX(_),E=a.getX(_+1),A=a.getX(_+2);i=Oa(this,g,e,n,c,h,f,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=m,g=x;v<g;v+=3){const d=a.getX(v),M=a.getX(v+1),_=a.getX(v+2);i=Oa(this,o,e,n,c,h,f,d,M,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){const v=u[m],g=o[v.materialIndex],d=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let _=d,R=M;_<R;_+=3){const b=_,E=_+1,A=_+2;i=Oa(this,g,e,n,c,h,f,b,E,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=m,g=x;v<g;v+=3){const d=v,M=v+1,_=v+2;i=Oa(this,o,e,n,c,h,f,d,M,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}}function pg(s,e,t,n,i,r,o,a){let l;if(e.side===xn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===ds,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:s}}function Oa(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ia),s.getVertexPosition(l,Da),s.getVertexPosition(c,Na);const h=pg(s,e,t,n,Ia,Da,Na,Qf);if(h){const f=new C;si.getBarycoord(Qf,Ia,Da,Na,f),i&&(h.uv=si.getInterpolatedAttribute(i,a,l,c,f,new fe)),r&&(h.uv1=si.getInterpolatedAttribute(r,a,l,c,f,new fe)),o&&(h.normal=si.getInterpolatedAttribute(o,a,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};si.getNormal(Ia,Da,Na,u.normal),h.face=u,h.barycoord=f}return h}class an extends Dt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new ht(c,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(f,2));function m(x,v,g,d,M,_,R,b,E,A,w){const S=_/E,I=R/A,N=_/2,z=R/2,B=b/2,O=E+1,F=A+1;let G=0,k=0;const Q=new C;for(let H=0;H<F;H++){const Z=H*I-z;for(let he=0;he<O;he++){const X=he*S-N;Q[x]=X*d,Q[v]=Z*M,Q[g]=B,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[v]=0,Q[g]=b>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(he/E),f.push(1-H/A),G+=1}}for(let H=0;H<A;H++)for(let Z=0;Z<E;Z++){const he=u+Z+O*H,X=u+Z+O*(H+1),U=u+(Z+1)+O*(H+1),J=u+(Z+1)+O*H;l.push(he,X,J),l.push(X,U,J),k+=6}a.addGroup(p,k,w),p+=k,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Pn(s){const e={};for(let t=0;t<s.length;t++){const n=Qr(s[t]);for(const i in n)e[i]=n[i]}return e}function mg(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Zp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const Ti={clone:Qr,merge:Pn};var gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gg,this.fragmentShader=vg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=mg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Jp extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=as}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ys=new C,ed=new fe,td=new fe;class In extends Jp{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,ed,td),t.subVectors(td,ed)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Go*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ar=-90,Rr=1;class Qp extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new In(Ar,Rr,e,t);i.layers=this.layers,this.add(i);const r=new In(Ar,Rr,e,t);r.layers=this.layers,this.add(r);const o=new In(Ar,Rr,e,t);o.layers=this.layers,this.add(o);const a=new In(Ar,Rr,e,t);a.layers=this.layers,this.add(a);const l=new In(Ar,Rr,e,t);l.layers=this.layers,this.add(l);const c=new In(Ar,Rr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===as)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cl)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class e0 extends on{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class t0 extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new e0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new an(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:gn});r.uniforms.tEquirect.value=t;const o=new ye(i,r),a=t.minFilter;return t.minFilter===os&&(t.minFilter=Kn),new Qp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}const Nc=new C,xg=new C,_g=new dt;class Qs{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Nc.subVectors(n,t).cross(xg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Nc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_g.getNormalMatrix(e),i=this.coplanarPoint(Nc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const js=new Xi,za=new C;class Du{constructor(e=new Qs,t=new Qs,n=new Qs,i=new Qs,r=new Qs,o=new Qs){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=as){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],u=i[7],p=i[8],m=i[9],x=i[10],v=i[11],g=i[12],d=i[13],M=i[14],_=i[15];if(n[0].setComponents(l-r,u-c,v-p,_-g).normalize(),n[1].setComponents(l+r,u+c,v+p,_+g).normalize(),n[2].setComponents(l+o,u+h,v+m,_+d).normalize(),n[3].setComponents(l-o,u-h,v-m,_-d).normalize(),n[4].setComponents(l-a,u-f,v-x,_-M).normalize(),t===as)n[5].setComponents(l+a,u+f,v+x,_+M).normalize();else if(t===Cl)n[5].setComponents(a,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){return js.center.set(0,0,0),js.radius=.7071067811865476,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(za.x=i.normal.x>0?e.max.x:e.min.x,za.y=i.normal.y>0?e.max.y:e.min.y,za.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(za)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function n0(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Mg(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],x=f[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const x=f[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}class Bs extends Dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=e/a,u=t/l,p=[],m=[],x=[],v=[];for(let g=0;g<h;g++){const d=g*u-o;for(let M=0;M<c;M++){const _=M*f-r;m.push(_,-d,0),x.push(0,0,1),v.push(M/a),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let d=0;d<a;d++){const M=d+c*g,_=d+c*(g+1),R=d+1+c*(g+1),b=d+1+c*g;p.push(M,_,b),p.push(_,R,b)}this.setIndex(p),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.width,e.height,e.widthSegments,e.heightSegments)}}var yg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sg=`#ifdef USE_ALPHAHASH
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
#endif`,bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ag=`#ifdef USE_AOMAP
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
#endif`,Rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cg=`#ifdef USE_BATCHING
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
#endif`,Pg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ig=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ng=`#ifdef USE_IRIDESCENCE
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
#endif`,Ug=`#ifdef USE_BUMPMAP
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
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wg=`#define PI 3.141592653589793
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
} // validated`,Xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qg=`vec3 transformedNormal = objectNormal;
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
#endif`,Yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qg=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tv=`#ifdef USE_ENVMAP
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
#endif`,nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ov=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lv=`#ifdef USE_GRADIENTMAP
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
}`,cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fv=`uniform bool receiveShadow;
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
#endif`,dv=`#ifdef USE_ENVMAP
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
#endif`,pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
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
#endif`,_v=`struct PhysicalMaterial {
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
}`,Mv=`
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ev=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Av=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pv=`#if defined( USE_POINTS_UV )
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
#endif`,Lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gv=`#ifdef USE_NORMALMAP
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
#endif`,Wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rx=`float getShadowMask() {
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
}`,ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ax=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ux=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yx=`uniform sampler2D t2D;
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
}`,Sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ex=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ix=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,zx=`#define MATCAP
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Vx=`#define PHONG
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
}`,Gx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,qx=`#define TOON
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
}`,Yx=`#define TOON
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
}`,jx=`uniform float size;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,Zx=`uniform vec3 color;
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
}`,Jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:yg,alphahash_pars_fragment:Sg,alphamap_fragment:bg,alphamap_pars_fragment:wg,alphatest_fragment:Tg,alphatest_pars_fragment:Eg,aomap_fragment:Ag,aomap_pars_fragment:Rg,batching_pars_vertex:Cg,batching_vertex:Pg,begin_vertex:Lg,beginnormal_vertex:Ig,bsdfs:Dg,iridescence_fragment:Ng,bumpmap_pars_fragment:Ug,clipping_planes_fragment:Fg,clipping_planes_pars_fragment:Og,clipping_planes_pars_vertex:zg,clipping_planes_vertex:Bg,color_fragment:kg,color_pars_fragment:Hg,color_pars_vertex:Vg,color_vertex:Gg,common:Wg,cube_uv_reflection_fragment:Xg,defaultnormal_vertex:qg,displacementmap_pars_vertex:Yg,displacementmap_vertex:jg,emissivemap_fragment:$g,emissivemap_pars_fragment:Kg,colorspace_fragment:Zg,colorspace_pars_fragment:Jg,envmap_fragment:Qg,envmap_common_pars_fragment:ev,envmap_pars_fragment:tv,envmap_pars_vertex:nv,envmap_physical_pars_fragment:dv,envmap_vertex:iv,fog_vertex:sv,fog_pars_vertex:rv,fog_fragment:ov,fog_pars_fragment:av,gradientmap_pars_fragment:lv,lightmap_pars_fragment:cv,lights_lambert_fragment:hv,lights_lambert_pars_fragment:uv,lights_pars_begin:fv,lights_toon_fragment:pv,lights_toon_pars_fragment:mv,lights_phong_fragment:gv,lights_phong_pars_fragment:vv,lights_physical_fragment:xv,lights_physical_pars_fragment:_v,lights_fragment_begin:Mv,lights_fragment_maps:yv,lights_fragment_end:Sv,logdepthbuf_fragment:bv,logdepthbuf_pars_fragment:wv,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:Ev,map_fragment:Av,map_pars_fragment:Rv,map_particle_fragment:Cv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Lv,metalnessmap_pars_fragment:Iv,morphinstance_vertex:Dv,morphcolor_vertex:Nv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Fv,morphtarget_vertex:Ov,normal_fragment_begin:zv,normal_fragment_maps:Bv,normal_pars_fragment:kv,normal_pars_vertex:Hv,normal_vertex:Vv,normalmap_pars_fragment:Gv,clearcoat_normal_fragment_begin:Wv,clearcoat_normal_fragment_maps:Xv,clearcoat_pars_fragment:qv,iridescence_pars_fragment:Yv,opaque_fragment:jv,packing:$v,premultiplied_alpha_fragment:Kv,project_vertex:Zv,dithering_fragment:Jv,dithering_pars_fragment:Qv,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:sx,shadowmask_pars_fragment:rx,skinbase_vertex:ox,skinning_pars_vertex:ax,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:hx,specularmap_pars_fragment:ux,tonemapping_fragment:fx,tonemapping_pars_fragment:dx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:vx,uv_vertex:xx,worldpos_vertex:_x,background_vert:Mx,background_frag:yx,backgroundCube_vert:Sx,backgroundCube_frag:bx,cube_vert:wx,cube_frag:Tx,depth_vert:Ex,depth_frag:Ax,distanceRGBA_vert:Rx,distanceRGBA_frag:Cx,equirect_vert:Px,equirect_frag:Lx,linedashed_vert:Ix,linedashed_frag:Dx,meshbasic_vert:Nx,meshbasic_frag:Ux,meshlambert_vert:Fx,meshlambert_frag:Ox,meshmatcap_vert:zx,meshmatcap_frag:Bx,meshnormal_vert:kx,meshnormal_frag:Hx,meshphong_vert:Vx,meshphong_frag:Gx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:qx,meshtoon_frag:Yx,points_vert:jx,points_frag:$x,shadow_vert:Kx,shadow_frag:Zx,sprite_vert:Jx,sprite_frag:Qx},Oe={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},zi={basic:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Pn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Pn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Pn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new we(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Pn([Oe.points,Oe.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Pn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Pn([Oe.common,Oe.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Pn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Pn([Oe.sprite,Oe.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Pn([Oe.common,Oe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Pn([Oe.lights,Oe.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};zi.physical={uniforms:Pn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const Ba={r:0,b:0,g:0},$s=new li,e_=new Qe;function t_(s,e,t,n,i,r,o){const a=new we(0);let l=r===!0?0:1,c,h,f=null,u=0,p=null;function m(d){let M=d.isScene===!0?d.background:null;return M&&M.isTexture&&(M=(d.backgroundBlurriness>0?t:e).get(M)),M}function x(d){let M=!1;const _=m(d);_===null?g(a,l):_&&_.isColor&&(g(_,1),M=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(d,M){const _=m(M);_&&(_.isCubeTexture||_.mapping===Hl)?(h===void 0&&(h=new ye(new an(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Qr(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),$s.copy(M.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler($s)),h.material.toneMapped=Mt.getTransfer(_.colorSpace)!==Ut,(f!==_||u!==_.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=s.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ye(new Bs(2,2),new Bt({name:"BackgroundMaterial",uniforms:Qr(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(_.colorSpace)!==Ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=s.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function g(d,M){d.getRGB(Ba,Zp(s)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(d,M=1){a.set(d),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,g(a,l)},render:x,addToRenderList:v}}function n_(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(S,I,N,z,B){let O=!1;const F=f(z,N,I);r!==F&&(r=F,c(r.object)),O=p(S,z,N,B),O&&m(S,z,N,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(S,I,N,z),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return s.createVertexArray()}function c(S){return s.bindVertexArray(S)}function h(S){return s.deleteVertexArray(S)}function f(S,I,N){const z=N.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let O=B[I.id];O===void 0&&(O={},B[I.id]=O);let F=O[z];return F===void 0&&(F=u(l()),O[z]=F),F}function u(S){const I=[],N=[],z=[];for(let B=0;B<t;B++)I[B]=0,N[B]=0,z[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,I,N,z){const B=r.attributes,O=I.attributes;let F=0;const G=N.getAttributes();for(const k in G)if(G[k].location>=0){const H=B[k];let Z=O[k];if(Z===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),H===void 0||H.attribute!==Z||Z&&H.data!==Z.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function m(S,I,N,z){const B={},O=I.attributes;let F=0;const G=N.getAttributes();for(const k in G)if(G[k].location>=0){let H=O[k];H===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));const Z={};Z.attribute=H,H&&H.data&&(Z.data=H.data),B[k]=Z,F++}r.attributes=B,r.attributesNum=F,r.index=z}function x(){const S=r.newAttributes;for(let I=0,N=S.length;I<N;I++)S[I]=0}function v(S){g(S,0)}function g(S,I){const N=r.newAttributes,z=r.enabledAttributes,B=r.attributeDivisors;N[S]=1,z[S]===0&&(s.enableVertexAttribArray(S),z[S]=1),B[S]!==I&&(s.vertexAttribDivisor(S,I),B[S]=I)}function d(){const S=r.newAttributes,I=r.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==S[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function M(S,I,N,z,B,O,F){F===!0?s.vertexAttribIPointer(S,I,N,B,O):s.vertexAttribPointer(S,I,N,z,B,O)}function _(S,I,N,z){x();const B=z.attributes,O=N.getAttributes(),F=I.defaultAttributeValues;for(const G in O){const k=O[G];if(k.location>=0){let Q=B[G];if(Q===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){const H=Q.normalized,Z=Q.itemSize,he=e.get(Q);if(he===void 0)continue;const X=he.buffer,U=he.type,J=he.bytesPerElement,re=U===s.INT||U===s.UNSIGNED_INT||Q.gpuType===wu;if(Q.isInterleavedBufferAttribute){const q=Q.data,ne=q.stride,Te=Q.offset;if(q.isInstancedInterleavedBuffer){for(let Ue=0;Ue<k.locationSize;Ue++)g(k.location+Ue,q.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Ue=0;Ue<k.locationSize;Ue++)v(k.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,X);for(let Ue=0;Ue<k.locationSize;Ue++)M(k.location+Ue,Z/k.locationSize,U,H,ne*J,(Te+Z/k.locationSize*Ue)*J,re)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)g(k.location+q,Q.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<k.locationSize;q++)v(k.location+q);s.bindBuffer(s.ARRAY_BUFFER,X);for(let q=0;q<k.locationSize;q++)M(k.location+q,Z/k.locationSize,U,H,Z*J,Z/k.locationSize*q*J,re)}}else if(F!==void 0){const H=F[G];if(H!==void 0)switch(H.length){case 2:s.vertexAttrib2fv(k.location,H);break;case 3:s.vertexAttrib3fv(k.location,H);break;case 4:s.vertexAttrib4fv(k.location,H);break;default:s.vertexAttrib1fv(k.location,H)}}}}d()}function R(){A();for(const S in n){const I=n[S];for(const N in I){const z=I[N];for(const B in z)h(z[B].object),delete z[B];delete I[N]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;const I=n[S.id];for(const N in I){const z=I[N];for(const B in z)h(z[B].object),delete z[B];delete I[N]}delete n[S.id]}function E(S){for(const I in n){const N=n[I];if(N[S.id]===void 0)continue;const z=N[S.id];for(const B in z)h(z[B].object),delete z[B];delete N[S.id]}}function A(){w(),o=!0,r!==i&&(r=i,c(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:x,enableAttribute:v,disableUnusedAttributes:d}}function i_(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,n,1)}function l(c,h,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)o(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function s_(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Zn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const A=E===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Vi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ei&&!A)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),d=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:d,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:R,maxSamples:b}}function r_(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Qs,a=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,g=s.get(f);if(!i||m===null||m.length===0||r&&!v)r?h(null):c();else{const d=r?0:n,M=d*4;let _=g.clippingState||null;l.value=_,_=h(m,u,M,p);for(let R=0;R!==M;++R)_[R]=t[R];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=d}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,m){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,m!==!0||v===null){const g=p+x*4,d=u.matrixWorldInverse;a.getNormalMatrix(d),(v===null||v.length<g)&&(v=new Float32Array(g));for(let M=0,_=p;M!==x;++M,_+=4)o.copy(f[M]).applyMatrix4(d,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function o_(s){let e=new WeakMap;function t(o,a){return a===Ah?o.mapping=Kr:a===Rh&&(o.mapping=Zr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ah||a===Rh)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new t0(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Wl extends Jp{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Or=4,nd=[.125,.215,.35,.446,.526,.582],ir=20,Uc=new Wl,id=new we;let Fc=null,Oc=0,zc=0,Bc=!1;const er=(1+Math.sqrt(5))/2,Cr=1/er,sd=[new C(-er,Cr,0),new C(er,Cr,0),new C(-Cr,0,er),new C(Cr,0,er),new C(0,er,-Cr),new C(0,er,Cr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class iu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Fc,Oc,zc),this._renderer.xr.enabled=Bc,e.scissorTest=!1,ka(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Fc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),zc=this._renderer.getActiveMipmapLevel(),Bc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Jn,format:Zn,colorSpace:Nn,depthBuffer:!1},i=rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a_(r)),this._blurMaterial=l_(r,e,t)}return i}_compileMaterial(e){const t=new ye(this._lodPlanes[0],e);this._renderer.compile(t,Uc)}_sceneToCubeUV(e,t,n,i){const a=new In(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(id),h.toneMapping=Cs,h.autoClear=!1;const p=new pn({name:"PMREM.Background",side:xn,depthWrite:!1,depthTest:!1}),m=new ye(new an,p);let x=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,x=!0):(p.color.copy(id),x=!0);for(let g=0;g<6;g++){const d=g%3;d===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):d===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const M=this._cubeSize;ka(i,d*M,g>2?M:0,M,M),h.setRenderTarget(i),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Kr||e.mapping===Zr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new ye(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;ka(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Uc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sd[(i-r-1)%sd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ye(this._lodPlanes[i],c),u=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ir-1),x=r/m,v=isFinite(r)?1+Math.floor(h*x):ir;v>ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ir}`);const g=[];let d=0;for(let E=0;E<ir;++E){const A=E/x,w=Math.exp(-A*A/2);g.push(w),E===0?d+=w:E<v&&(d+=2*w)}for(let E=0;E<g.length;E++)g[E]=g[E]/d;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=g,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const _=this._sizeLods[i],R=3*_*(i>M-Or?i-M+Or:0),b=4*(this._cubeSize-_);ka(t,R,b,3*_,2*_),l.setRenderTarget(t),l.render(f,Uc)}}function a_(s){const e=[],t=[],n=[];let i=s;const r=s-Or+1+nd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Or?l=nd[o-s+Or-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,x=3,v=2,g=1,d=new Float32Array(x*m*p),M=new Float32Array(v*m*p),_=new Float32Array(g*m*p);for(let b=0;b<p;b++){const E=b%3*2/3-1,A=b>2?0:-1,w=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];d.set(w,x*m*b),M.set(u,v*m*b);const S=[b,b,b,b,b,b];_.set(S,g*m*b)}const R=new Dt;R.setAttribute("position",new Ct(d,x)),R.setAttribute("uv",new Ct(M,v)),R.setAttribute("faceIndex",new Ct(_,g)),e.push(R),i>Or&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rd(s,e,t){const n=new Bn(s,e,t);return n.texture.mapping=Hl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ka(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function l_(s,e,t){const n=new Float32Array(ir),i=new C(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function od(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nu(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function ad(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Nu(){return`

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
	`}function c_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Ah||l===Rh,h=l===Kr||l===Zr;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new iu(s)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new iu(s)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function h_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Uo("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function u_(s,e,t,n){const i={},r=new WeakMap;function o(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const x=u.morphAttributes[m];for(let v=0,g=x.length;v<g;v++)e.remove(x[v])}u.removeEventListener("dispose",o),delete i[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)e.update(u[m],s.ARRAY_BUFFER);const p=f.morphAttributes;for(const m in p){const x=p[m];for(let v=0,g=x.length;v<g;v++)e.update(x[v],s.ARRAY_BUFFER)}}function c(f){const u=[],p=f.index,m=f.attributes.position;let x=0;if(p!==null){const d=p.array;x=p.version;for(let M=0,_=d.length;M<_;M+=3){const R=d[M+0],b=d[M+1],E=d[M+2];u.push(R,b,b,E,E,R)}}else if(m!==void 0){const d=m.array;x=m.version;for(let M=0,_=d.length/3-1;M<_;M+=3){const R=M+0,b=M+1,E=M+2;u.push(R,b,b,E,E,R)}}else return;const v=new(Wp(u)?Kp:$p)(u,1);v.version=x;const g=r.get(f);g&&e.remove(g),r.set(f,v)}function h(f){const u=r.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function f_(s,e,t){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*o),t.update(p,n,1)}function c(u,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,u*o,m),t.update(p,n,m))}function h(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let v=0;for(let g=0;g<m;g++)v+=p[g];t.update(v,n,1)}function f(u,p,m,x){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<u.length;g++)c(u[g]/o,p[g],x[g]);else{v.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d]*x[d];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function d_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function p_(s,e,t){const n=new WeakMap,i=new Tt;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let w=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],d=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const b=new Float32Array(_*R*4*f),E=new qp(b,_,R,f);E.type=Ei,E.needsUpdate=!0;const A=M*4;for(let S=0;S<f;S++){const I=v[S],N=g[S],z=d[S],B=_*R*4*S;for(let O=0;O<I.count;O++){const F=O*A;p===!0&&(i.fromBufferAttribute(I,O),b[B+F+0]=i.x,b[B+F+1]=i.y,b[B+F+2]=i.z,b[B+F+3]=0),m===!0&&(i.fromBufferAttribute(N,O),b[B+F+4]=i.x,b[B+F+5]=i.y,b[B+F+6]=i.z,b[B+F+7]=0),x===!0&&(i.fromBufferAttribute(z,O),b[B+F+8]=i.x,b[B+F+9]=i.y,b[B+F+10]=i.z,b[B+F+11]=z.itemSize===4?i.w:1)}}u={count:f,texture:E,size:new fe(_,R)},n.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function m_(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Uu extends on{constructor(e,t,n,i,r,o,a,l,c,h=Vr){if(h!==Vr&&h!==ur)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vr&&(n=cr),n===void 0&&h===ur&&(n=hr),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const i0=new on,ld=new Uu(1,1),s0=new qp,r0=new sg,o0=new e0,cd=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),dd=new Float32Array(4);function ro(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=cd[i];if(r===void 0&&(r=new Float32Array(i),cd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function ln(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function cn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Xl(s,e){let t=hd[e];t===void 0&&(t=new Int32Array(e),hd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function g_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function v_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2fv(this.addr,e),cn(t,e)}}function x_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;s.uniform3fv(this.addr,e),cn(t,e)}}function __(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4fv(this.addr,e),cn(t,e)}}function M_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;dd.set(n),s.uniformMatrix2fv(this.addr,!1,dd),cn(t,n)}}function y_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;fd.set(n),s.uniformMatrix3fv(this.addr,!1,fd),cn(t,n)}}function S_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;ud.set(n),s.uniformMatrix4fv(this.addr,!1,ud),cn(t,n)}}function b_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function w_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2iv(this.addr,e),cn(t,e)}}function T_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3iv(this.addr,e),cn(t,e)}}function E_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4iv(this.addr,e),cn(t,e)}}function A_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function R_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;s.uniform2uiv(this.addr,e),cn(t,e)}}function C_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;s.uniform3uiv(this.addr,e),cn(t,e)}}function P_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;s.uniform4uiv(this.addr,e),cn(t,e)}}function L_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(ld.compareFunction=Gp,r=ld):r=i0,t.setTexture2D(e||r,i)}function I_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||r0,i)}function D_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||o0,i)}function N_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||s0,i)}function U_(s){switch(s){case 5126:return g_;case 35664:return v_;case 35665:return x_;case 35666:return __;case 35674:return M_;case 35675:return y_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return E_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return I_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}function F_(s,e){s.uniform1fv(this.addr,e)}function O_(s,e){const t=ro(e,this.size,2);s.uniform2fv(this.addr,t)}function z_(s,e){const t=ro(e,this.size,3);s.uniform3fv(this.addr,t)}function B_(s,e){const t=ro(e,this.size,4);s.uniform4fv(this.addr,t)}function k_(s,e){const t=ro(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function H_(s,e){const t=ro(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function V_(s,e){const t=ro(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function G_(s,e){s.uniform1iv(this.addr,e)}function W_(s,e){s.uniform2iv(this.addr,e)}function X_(s,e){s.uniform3iv(this.addr,e)}function q_(s,e){s.uniform4iv(this.addr,e)}function Y_(s,e){s.uniform1uiv(this.addr,e)}function j_(s,e){s.uniform2uiv(this.addr,e)}function $_(s,e){s.uniform3uiv(this.addr,e)}function K_(s,e){s.uniform4uiv(this.addr,e)}function Z_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||i0,r[o])}function J_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||r0,r[o])}function Q_(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||o0,r[o])}function e1(s,e,t){const n=this.cache,i=e.length,r=Xl(t,i);ln(n,r)||(s.uniform1iv(this.addr,r),cn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||s0,r[o])}function t1(s){switch(s){case 5126:return F_;case 35664:return O_;case 35665:return z_;case 35666:return B_;case 35674:return k_;case 35675:return H_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return j_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return e1}}class n1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}}class i1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t1(t.type)}}class s1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const kc=/(\w+)(\])?(\[|\.)?/g;function pd(s,e){s.seq.push(e),s.map[e.id]=e}function r1(s,e,t){const n=s.name,i=n.length;for(kc.lastIndex=0;;){const r=kc.exec(n),o=kc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){pd(t,c===void 0?new n1(a,s,e):new i1(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new s1(a),pd(t,f)),t=f}}}class yl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);r1(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function md(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const o1=37297;let a1=0;function l1(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const gd=new dt;function c1(s){Mt._getMatrix(gd,Mt.workingColorSpace,s);const e=`mat3( ${gd.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(s)){case Vl:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function vd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+l1(s.getShaderSource(e),o)}else return i}function h1(s,e){const t=c1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function u1(s,e){let t;switch(e){case Ep:t="Linear";break;case Ap:t="Reinhard";break;case Rp:t="Cineon";break;case bu:t="ACESFilmic";break;case Cp:t="AgX";break;case Pp:t="Neutral";break;case Mm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ha=new C;function f1(){Mt.getLuminanceCoefficients(Ha);const s=Ha.x.toFixed(4),e=Ha.y.toFixed(4),t=Ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function p1(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function m1(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fo(s){return s!==""}function xd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function _d(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function su(s){return s.replace(g1,x1)}const v1=new Map;function x1(s,e){let t=pt[e];if(t===void 0){const n=v1.get(e);if(n!==void 0)t=pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return su(t)}const _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(s){return s.replace(_1,M1)}function M1(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function y1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Sp?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ss&&(e="SHADOWMAP_TYPE_VSM"),e}function S1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Kr:case Zr:e="ENVMAP_TYPE_CUBE";break;case Hl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function b1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Zr:e="ENVMAP_MODE_REFRACTION";break}return e}function w1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Tp:e="ENVMAP_BLENDING_MULTIPLY";break;case xm:e="ENVMAP_BLENDING_MIX";break;case _m:e="ENVMAP_BLENDING_ADD";break}return e}function T1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function E1(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=y1(t),c=S1(t),h=b1(t),f=w1(t),u=T1(t),p=d1(t),m=p1(r),x=i.createProgram();let v,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fo).join(`
`),g.length>0&&(g+=`
`)):(v=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),g=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cs?"#define TONE_MAPPING":"",t.toneMapping!==Cs?pt.tonemapping_pars_fragment:"",t.toneMapping!==Cs?u1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,h1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=su(o),o=xd(o,t),o=_d(o,t),a=su(a),a=xd(a,t),a=_d(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=d+v+o,_=d+g+a,R=md(i,i.VERTEX_SHADER,M),b=md(i,i.FRAGMENT_SHADER,_);i.attachShader(x,R),i.attachShader(x,b),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function E(I){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(x).trim(),z=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(b).trim();let O=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,b);else{const G=vd(i,R,"vertex"),k=vd(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+G+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||B==="")&&(F=!1);F&&(I.diagnostics={runnable:O,programLog:N,vertexShader:{log:z,prefix:v},fragmentShader:{log:B,prefix:g}})}i.deleteShader(R),i.deleteShader(b),A=new yl(i,x),w=m1(i,x)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(x,o1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=a1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=b,this}let A1=0;class R1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new C1(e),t.set(e,n)),n}}class C1{constructor(e){this.id=A1++,this.code=e,this.usedTimes=0}}function P1(s,e,t,n,i,r,o){const a=new Yp,l=new R1,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures;let p=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function v(w,S,I,N,z){const B=N.fog,O=z.geometry,F=w.isMeshStandardMaterial?N.environment:null,G=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),k=G&&G.mapping===Hl?G.image.height:null,Q=m[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const H=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=H!==void 0?H.length:0;let he=0;O.morphAttributes.position!==void 0&&(he=1),O.morphAttributes.normal!==void 0&&(he=2),O.morphAttributes.color!==void 0&&(he=3);let X,U,J,re;if(Q){const Et=zi[Q];X=Et.vertexShader,U=Et.fragmentShader}else X=w.vertexShader,U=w.fragmentShader,l.update(w),J=l.getVertexShaderID(w),re=l.getFragmentShaderID(w);const q=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),Te=z.isInstancedMesh===!0,Ue=z.isBatchedMesh===!0,et=!!w.map,ce=!!w.matcap,ve=!!G,D=!!w.aoMap,Ne=!!w.lightMap,ge=!!w.bumpMap,Ce=!!w.normalMap,Re=!!w.displacementMap,We=!!w.emissiveMap,ke=!!w.metalnessMap,L=!!w.roughnessMap,T=w.anisotropy>0,ee=w.clearcoat>0,ue=w.dispersion>0,de=w.iridescence>0,le=w.sheen>0,Ve=w.transmission>0,Le=T&&!!w.anisotropyMap,De=ee&&!!w.clearcoatMap,at=ee&&!!w.clearcoatNormalMap,xe=ee&&!!w.clearcoatRoughnessMap,Ge=de&&!!w.iridescenceMap,Ke=de&&!!w.iridescenceThicknessMap,nt=le&&!!w.sheenColorMap,Pe=le&&!!w.sheenRoughnessMap,ft=!!w.specularMap,it=!!w.specularColorMap,St=!!w.specularIntensityMap,j=Ve&&!!w.transmissionMap,Ie=Ve&&!!w.thicknessMap,ae=!!w.gradientMap,pe=!!w.alphaMap,He=w.alphaTest>0,ze=!!w.alphaHash,lt=!!w.extensions;let Xt=Cs;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Xt=s.toneMapping);const hn={shaderID:Q,shaderType:w.type,shaderName:w.name,vertexShader:X,fragmentShader:U,defines:w.defines,customVertexShaderID:J,customFragmentShaderID:re,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Ue,batchingColor:Ue&&z._colorsTexture!==null,instancing:Te,instancingColor:Te&&z.instanceColor!==null,instancingMorph:Te&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Nn,alphaToCoverage:!!w.alphaToCoverage,map:et,matcap:ce,envMap:ve,envMapMode:ve&&G.mapping,envMapCubeUVHeight:k,aoMap:D,lightMap:Ne,bumpMap:ge,normalMap:Ce,displacementMap:u&&Re,emissiveMap:We,normalMapObjectSpace:Ce&&w.normalMapType===Em,normalMapTangentSpace:Ce&&w.normalMapType===Lu,metalnessMap:ke,roughnessMap:L,anisotropy:T,anisotropyMap:Le,clearcoat:ee,clearcoatMap:De,clearcoatNormalMap:at,clearcoatRoughnessMap:xe,dispersion:ue,iridescence:de,iridescenceMap:Ge,iridescenceThicknessMap:Ke,sheen:le,sheenColorMap:nt,sheenRoughnessMap:Pe,specularMap:ft,specularColorMap:it,specularIntensityMap:St,transmission:Ve,transmissionMap:j,thicknessMap:Ie,gradientMap:ae,opaque:w.transparent===!1&&w.blending===rr&&w.alphaToCoverage===!1,alphaMap:pe,alphaTest:He,alphaHash:ze,combine:w.combine,mapUv:et&&x(w.map.channel),aoMapUv:D&&x(w.aoMap.channel),lightMapUv:Ne&&x(w.lightMap.channel),bumpMapUv:ge&&x(w.bumpMap.channel),normalMapUv:Ce&&x(w.normalMap.channel),displacementMapUv:Re&&x(w.displacementMap.channel),emissiveMapUv:We&&x(w.emissiveMap.channel),metalnessMapUv:ke&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:Le&&x(w.anisotropyMap.channel),clearcoatMapUv:De&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&x(w.sheenRoughnessMap.channel),specularMapUv:ft&&x(w.specularMap.channel),specularColorMapUv:it&&x(w.specularColorMap.channel),specularIntensityMapUv:St&&x(w.specularIntensityMap.channel),transmissionMapUv:j&&x(w.transmissionMap.channel),thicknessMapUv:Ie&&x(w.thicknessMap.channel),alphaMapUv:pe&&x(w.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Ce||T),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(et||pe),fog:!!B,useFog:w.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:ne,skinning:z.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:he,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Xt,decodeVideoTexture:et&&w.map.isVideoTexture===!0&&Mt.getTransfer(w.map.colorSpace)===Ut,decodeVideoTextureEmissive:We&&w.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(w.emissiveMap.colorSpace)===Ut,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===vn,flipSided:w.side===xn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:lt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&w.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function g(w){const S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(const I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(d(S,w),M(S,w),S.push(s.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function d(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function M(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const S=m[w.type];let I;if(S){const N=zi[S];I=Ti.clone(N.uniforms)}else I=w.uniforms;return I}function R(w,S){let I;for(let N=0,z=h.length;N<z;N++){const B=h[N];if(B.cacheKey===S){I=B,++I.usedTimes;break}}return I===void 0&&(I=new E1(s,S,w,r),h.push(I)),I}function b(w){if(--w.usedTimes===0){const S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function E(w){l.remove(w)}function A(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:_,acquireProgram:R,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function L1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function I1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Sd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function bd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f,u,p,m,x,v){let g=s[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:x,group:v},s[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=p,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=v),e++,g}function a(f,u,p,m,x,v){const g=o(f,u,p,m,x,v);p.transmission>0?n.push(g):p.transparent===!0?i.push(g):t.push(g)}function l(f,u,p,m,x,v){const g=o(f,u,p,m,x,v);p.transmission>0?n.unshift(g):p.transparent===!0?i.unshift(g):t.unshift(g)}function c(f,u){t.length>1&&t.sort(f||I1),n.length>1&&n.sort(u||Sd),i.length>1&&i.sort(u||Sd)}function h(){for(let f=e,u=s.length;f<u;f++){const p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function D1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new bd,s.set(n,[o])):i>=r.length?(o=new bd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function N1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new we};break;case"SpotLight":t={position:new C,direction:new C,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function U1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let F1=0;function O1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function z1(s){const e=new N1,t=U1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,r=new Qe,o=new Qe;function a(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,m=0,x=0,v=0,g=0,d=0,M=0,_=0,R=0,b=0,E=0;c.sort(O1);for(let w=0,S=c.length;w<S;w++){const I=c[w],N=I.color,z=I.intensity,B=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=N.r*z,f+=N.g*z,u+=N.b*z;else if(I.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(I.sh.coefficients[F],z);E++}else if(I.isDirectionalLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const G=I.shadow,k=t.get(I);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=I.shadow.matrix,d++}n.directional[p]=F,p++}else if(I.isSpotLight){const F=e.get(I);F.position.setFromMatrixPosition(I.matrixWorld),F.color.copy(N).multiplyScalar(z),F.distance=B,F.coneCos=Math.cos(I.angle),F.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),F.decay=I.decay,n.spot[x]=F;const G=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,G.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=G.matrix,I.castShadow){const k=t.get(I);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=O,_++}x++}else if(I.isRectAreaLight){const F=e.get(I);F.color.copy(N).multiplyScalar(z),F.halfWidth.set(I.width*.5,0,0),F.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=F,v++}else if(I.isPointLight){const F=e.get(I);if(F.color.copy(I.color).multiplyScalar(I.intensity),F.distance=I.distance,F.decay=I.decay,I.castShadow){const G=I.shadow,k=t.get(I);k.shadowIntensity=G.intensity,k.shadowBias=G.bias,k.shadowNormalBias=G.normalBias,k.shadowRadius=G.radius,k.shadowMapSize=G.mapSize,k.shadowCameraNear=G.camera.near,k.shadowCameraFar=G.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=I.shadow.matrix,M++}n.point[m]=F,m++}else if(I.isHemisphereLight){const F=e.get(I);F.skyColor.copy(I.color).multiplyScalar(z),F.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[g]=F,g++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==p||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==v||A.hemiLength!==g||A.numDirectionalShadows!==d||A.numPointShadows!==M||A.numSpotShadows!==_||A.numSpotMaps!==R||A.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=d,n.directionalShadowMap.length=d,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=d,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+R-b,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=p,A.pointLength=m,A.spotLength=x,A.rectAreaLength=v,A.hemiLength=g,A.numDirectionalShadows=d,A.numPointShadows=M,A.numSpotShadows=_,A.numSpotMaps=R,A.numLightProbes=E,n.version=F1++)}function l(c,h){let f=0,u=0,p=0,m=0,x=0;const v=h.matrixWorldInverse;for(let g=0,d=c.length;g<d;g++){const M=c[g];if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),f++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),p++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(M.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),u++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function wd(s){const e=new z1(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function B1(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new wd(s),e.set(i,[a])):r>=o.length?(a=new wd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class k1 extends ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class H1 extends ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`;function W1(s,e,t){let n=new Du;const i=new fe,r=new fe,o=new Tt,a=new k1({depthPacking:Tm}),l=new H1,c={},h=t.maxTextureSize,f={[ds]:xn,[xn]:ds,[vn]:vn},u=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new Dt;m.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ye(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sp;let g=this.type;this.render=function(b,E,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;const w=s.getRenderTarget(),S=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(gn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=g!==ss&&this.type===ss,B=g===ss&&this.type!==ss;for(let O=0,F=b.length;O<F;O++){const G=b[O],k=G.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const Q=k.getFrameExtents();if(i.multiply(Q),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Q.x),i.x=r.x*Q.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Q.y),i.y=r.y*Q.y,k.mapSize.y=r.y)),k.map===null||z===!0||B===!0){const Z=this.type!==ss?{minFilter:_n,magFilter:_n}:{};k.map!==null&&k.map.dispose(),k.map=new Bn(i.x,i.y,Z),k.map.texture.name=G.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const H=k.getViewportCount();for(let Z=0;Z<H;Z++){const he=k.getViewport(Z);o.set(r.x*he.x,r.y*he.y,r.x*he.z,r.y*he.w),N.viewport(o),k.updateMatrices(G,Z),n=k.getFrustum(),_(E,A,k.camera,G,this.type)}k.isPointLightShadow!==!0&&this.type===ss&&d(k,A),k.needsUpdate=!1}g=this.type,v.needsUpdate=!1,s.setRenderTarget(w,S,I)};function d(b,E){const A=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Bn(i.x,i.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,A,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,A,p,x,null)}function M(b,E,A,w){let S=null;const I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=A.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=S.uuid,z=E.uuid;let B=c[N];B===void 0&&(B={},c[N]=B);let O=B[z];O===void 0&&(O=S.clone(),B[z]=O,E.addEventListener("dispose",R)),S=O}if(S.visible=E.visible,S.wireframe=E.wireframe,w===ss?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:f[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const N=s.properties.get(S);N.light=A}return S}function _(b,E,A,w,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===ss)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);const z=e.update(b),B=b.material;if(Array.isArray(B)){const O=z.groups;for(let F=0,G=O.length;F<G;F++){const k=O[F],Q=B[k.materialIndex];if(Q&&Q.visible){const H=M(b,Q,w,S);b.onBeforeShadow(s,b,E,A,z,H,k),s.renderBufferDirect(A,null,z,H,b,k),b.onAfterShadow(s,b,E,A,z,H,k)}}}else if(B.visible){const O=M(b,B,w,S);b.onBeforeShadow(s,b,E,A,z,O,null),s.renderBufferDirect(A,null,z,O,b,null),b.onAfterShadow(s,b,E,A,z,O,null)}}const N=b.children;for(let z=0,B=N.length;z<B;z++)_(N[z],E,A,w,S)}function R(b){b.target.removeEventListener("dispose",R);for(const A in c){const w=c[A],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}const X1={[Mh]:yh,[Sh]:Th,[bh]:Eh,[$r]:wh,[yh]:Mh,[Th]:Sh,[Eh]:bh,[wh]:$r};function q1(s,e){function t(){let j=!1;const Ie=new Tt;let ae=null;const pe=new Tt(0,0,0,0);return{setMask:function(He){ae!==He&&!j&&(s.colorMask(He,He,He,He),ae=He)},setLocked:function(He){j=He},setClear:function(He,ze,lt,Xt,hn){hn===!0&&(He*=Xt,ze*=Xt,lt*=Xt),Ie.set(He,ze,lt,Xt),pe.equals(Ie)===!1&&(s.clearColor(He,ze,lt,Xt),pe.copy(Ie))},reset:function(){j=!1,ae=null,pe.set(-1,0,0,0)}}}function n(){let j=!1,Ie=!1,ae=null,pe=null,He=null;return{setReversed:function(ze){if(Ie!==ze){const lt=e.get("EXT_clip_control");Ie?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT);const Xt=He;He=null,this.setClear(Xt)}Ie=ze},getReversed:function(){return Ie},setTest:function(ze){ze?q(s.DEPTH_TEST):ne(s.DEPTH_TEST)},setMask:function(ze){ae!==ze&&!j&&(s.depthMask(ze),ae=ze)},setFunc:function(ze){if(Ie&&(ze=X1[ze]),pe!==ze){switch(ze){case Mh:s.depthFunc(s.NEVER);break;case yh:s.depthFunc(s.ALWAYS);break;case Sh:s.depthFunc(s.LESS);break;case $r:s.depthFunc(s.LEQUAL);break;case bh:s.depthFunc(s.EQUAL);break;case wh:s.depthFunc(s.GEQUAL);break;case Th:s.depthFunc(s.GREATER);break;case Eh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=ze}},setLocked:function(ze){j=ze},setClear:function(ze){He!==ze&&(Ie&&(ze=1-ze),s.clearDepth(ze),He=ze)},reset:function(){j=!1,ae=null,pe=null,He=null,Ie=!1}}}function i(){let j=!1,Ie=null,ae=null,pe=null,He=null,ze=null,lt=null,Xt=null,hn=null;return{setTest:function(Et){j||(Et?q(s.STENCIL_TEST):ne(s.STENCIL_TEST))},setMask:function(Et){Ie!==Et&&!j&&(s.stencilMask(Et),Ie=Et)},setFunc:function(Et,Gn,fi){(ae!==Et||pe!==Gn||He!==fi)&&(s.stencilFunc(Et,Gn,fi),ae=Et,pe=Gn,He=fi)},setOp:function(Et,Gn,fi){(ze!==Et||lt!==Gn||Xt!==fi)&&(s.stencilOp(Et,Gn,fi),ze=Et,lt=Gn,Xt=fi)},setLocked:function(Et){j=Et},setClear:function(Et){hn!==Et&&(s.clearStencil(Et),hn=Et)},reset:function(){j=!1,Ie=null,ae=null,pe=null,He=null,ze=null,lt=null,Xt=null,hn=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],m=null,x=!1,v=null,g=null,d=null,M=null,_=null,R=null,b=null,E=new we(0,0,0),A=0,w=!1,S=null,I=null,N=null,z=null,B=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=G>=2);let Q=null,H={};const Z=s.getParameter(s.SCISSOR_BOX),he=s.getParameter(s.VIEWPORT),X=new Tt().fromArray(Z),U=new Tt().fromArray(he);function J(j,Ie,ae,pe){const He=new Uint8Array(4),ze=s.createTexture();s.bindTexture(j,ze),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let lt=0;lt<ae;lt++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(Ie,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,He):s.texImage2D(Ie+lt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,He);return ze}const re={};re[s.TEXTURE_2D]=J(s.TEXTURE_2D,s.TEXTURE_2D,1),re[s.TEXTURE_CUBE_MAP]=J(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[s.TEXTURE_2D_ARRAY]=J(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),re[s.TEXTURE_3D]=J(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(s.DEPTH_TEST),o.setFunc($r),ge(!1),Ce(Ef),q(s.CULL_FACE),D(gn);function q(j){h[j]!==!0&&(s.enable(j),h[j]=!0)}function ne(j){h[j]!==!1&&(s.disable(j),h[j]=!1)}function Te(j,Ie){return f[j]!==Ie?(s.bindFramebuffer(j,Ie),f[j]=Ie,j===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Ie),j===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ue(j,Ie){let ae=p,pe=!1;if(j){ae=u.get(Ie),ae===void 0&&(ae=[],u.set(Ie,ae));const He=j.textures;if(ae.length!==He.length||ae[0]!==s.COLOR_ATTACHMENT0){for(let ze=0,lt=He.length;ze<lt;ze++)ae[ze]=s.COLOR_ATTACHMENT0+ze;ae.length=He.length,pe=!0}}else ae[0]!==s.BACK&&(ae[0]=s.BACK,pe=!0);pe&&s.drawBuffers(ae)}function et(j){return m!==j?(s.useProgram(j),m=j,!0):!1}const ce={[bi]:s.FUNC_ADD,[sm]:s.FUNC_SUBTRACT,[rm]:s.FUNC_REVERSE_SUBTRACT};ce[om]=s.MIN,ce[am]=s.MAX;const ve={[Do]:s.ZERO,[lm]:s.ONE,[cm]:s.SRC_COLOR,[gh]:s.SRC_ALPHA,[dm]:s.SRC_ALPHA_SATURATE,[_h]:s.DST_COLOR,[xh]:s.DST_ALPHA,[hm]:s.ONE_MINUS_SRC_COLOR,[vh]:s.ONE_MINUS_SRC_ALPHA,[fm]:s.ONE_MINUS_DST_COLOR,[um]:s.ONE_MINUS_DST_ALPHA,[pm]:s.CONSTANT_COLOR,[mm]:s.ONE_MINUS_CONSTANT_COLOR,[gm]:s.CONSTANT_ALPHA,[vm]:s.ONE_MINUS_CONSTANT_ALPHA};function D(j,Ie,ae,pe,He,ze,lt,Xt,hn,Et){if(j===gn){x===!0&&(ne(s.BLEND),x=!1);return}if(x===!1&&(q(s.BLEND),x=!0),j!==wp){if(j!==v||Et!==w){if((g!==bi||_!==bi)&&(s.blendEquation(s.FUNC_ADD),g=bi,_=bi),Et)switch(j){case rr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ri:s.blendFunc(s.ONE,s.ONE);break;case Af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rf:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case rr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ri:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Af:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Rf:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}d=null,M=null,R=null,b=null,E.set(0,0,0),A=0,v=j,w=Et}return}He=He||Ie,ze=ze||ae,lt=lt||pe,(Ie!==g||He!==_)&&(s.blendEquationSeparate(ce[Ie],ce[He]),g=Ie,_=He),(ae!==d||pe!==M||ze!==R||lt!==b)&&(s.blendFuncSeparate(ve[ae],ve[pe],ve[ze],ve[lt]),d=ae,M=pe,R=ze,b=lt),(Xt.equals(E)===!1||hn!==A)&&(s.blendColor(Xt.r,Xt.g,Xt.b,hn),E.copy(Xt),A=hn),v=j,w=!1}function Ne(j,Ie){j.side===vn?ne(s.CULL_FACE):q(s.CULL_FACE);let ae=j.side===xn;Ie&&(ae=!ae),ge(ae),j.blending===rr&&j.transparent===!1?D(gn):D(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),r.setMask(j.colorWrite);const pe=j.stencilWrite;a.setTest(pe),pe&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),We(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):ne(s.SAMPLE_ALPHA_TO_COVERAGE)}function ge(j){S!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),S=j)}function Ce(j){j!==nm?(q(s.CULL_FACE),j!==I&&(j===Ef?s.cullFace(s.BACK):j===im?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ne(s.CULL_FACE),I=j}function Re(j){j!==N&&(F&&s.lineWidth(j),N=j)}function We(j,Ie,ae){j?(q(s.POLYGON_OFFSET_FILL),(z!==Ie||B!==ae)&&(s.polygonOffset(Ie,ae),z=Ie,B=ae)):ne(s.POLYGON_OFFSET_FILL)}function ke(j){j?q(s.SCISSOR_TEST):ne(s.SCISSOR_TEST)}function L(j){j===void 0&&(j=s.TEXTURE0+O-1),Q!==j&&(s.activeTexture(j),Q=j)}function T(j,Ie,ae){ae===void 0&&(Q===null?ae=s.TEXTURE0+O-1:ae=Q);let pe=H[ae];pe===void 0&&(pe={type:void 0,texture:void 0},H[ae]=pe),(pe.type!==j||pe.texture!==Ie)&&(Q!==ae&&(s.activeTexture(ae),Q=ae),s.bindTexture(j,Ie||re[j]),pe.type=j,pe.texture=Ie)}function ee(){const j=H[Q];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ue(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function le(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Le(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function De(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function at(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function xe(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ge(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ke(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function nt(j){X.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),X.copy(j))}function Pe(j){U.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),U.copy(j))}function ft(j,Ie){let ae=c.get(Ie);ae===void 0&&(ae=new WeakMap,c.set(Ie,ae));let pe=ae.get(j);pe===void 0&&(pe=s.getUniformBlockIndex(Ie,j.name),ae.set(j,pe))}function it(j,Ie){const pe=c.get(Ie).get(j);l.get(Ie)!==pe&&(s.uniformBlockBinding(Ie,pe,j.__bindingPointIndex),l.set(Ie,pe))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,H={},f={},u=new WeakMap,p=[],m=null,x=!1,v=null,g=null,d=null,M=null,_=null,R=null,b=null,E=new we(0,0,0),A=0,w=!1,S=null,I=null,N=null,z=null,B=null,X.set(0,0,s.canvas.width,s.canvas.height),U.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:ne,bindFramebuffer:Te,drawBuffers:Ue,useProgram:et,setBlending:D,setMaterial:Ne,setFlipSided:ge,setCullFace:Ce,setLineWidth:Re,setPolygonOffset:We,setScissorTest:ke,activeTexture:L,bindTexture:T,unbindTexture:ee,compressedTexImage2D:ue,compressedTexImage3D:de,texImage2D:Ge,texImage3D:Ke,updateUBOMapping:ft,uniformBlockBinding:it,texStorage2D:at,texStorage3D:xe,texSubImage2D:le,texSubImage3D:Ve,compressedTexSubImage2D:Le,compressedTexSubImage3D:De,scissor:nt,viewport:Pe,reset:St}}function Td(s,e,t,n){const i=Y1(n);switch(t){case Fp:return s*e;case zp:return s*e;case Bp:return s*e*2;case Au:return s*e/i.components*i.byteLength;case Ru:return s*e/i.components*i.byteLength;case kp:return s*e*2/i.components*i.byteLength;case Cu:return s*e*2/i.components*i.byteLength;case Op:return s*e*3/i.components*i.byteLength;case Zn:return s*e*4/i.components*i.byteLength;case Pu:return s*e*4/i.components*i.byteLength;case gl:case vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case xl:case _l:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ph:case Ih:return Math.max(s,16)*Math.max(e,8)/4;case Ch:case Lh:return Math.max(s,8)*Math.max(e,8)/2;case Dh:case Nh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Vh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Gh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case qh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case $h:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Kh:case Zh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Hp:case Jh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Qh:case eu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y1(s){switch(s){case Vi:case Dp:return{byteLength:1,components:1};case Jo:case Np:case Jn:return{byteLength:2,components:1};case Tu:case Eu:return{byteLength:2,components:4};case cr:case wu:case Ei:return{byteLength:4,components:1};case Up:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function j1(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return p?new OffscreenCanvas(L,T):ta("canvas")}function x(L,T,ee){let ue=1;const de=ke(L);if((de.width>ee||de.height>ee)&&(ue=ee/Math.max(de.width,de.height)),ue<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const le=Math.floor(ue*de.width),Ve=Math.floor(ue*de.height);f===void 0&&(f=m(le,Ve));const Le=T?m(le,Ve):f;return Le.width=le,Le.height=Ve,Le.getContext("2d").drawImage(L,0,0,le,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+le+"x"+Ve+")."),Le}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),L;return L}function v(L){return L.generateMipmaps}function g(L){s.generateMipmap(L)}function d(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(L,T,ee,ue,de=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let le=T;if(T===s.RED&&(ee===s.FLOAT&&(le=s.R32F),ee===s.HALF_FLOAT&&(le=s.R16F),ee===s.UNSIGNED_BYTE&&(le=s.R8)),T===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(le=s.R8UI),ee===s.UNSIGNED_SHORT&&(le=s.R16UI),ee===s.UNSIGNED_INT&&(le=s.R32UI),ee===s.BYTE&&(le=s.R8I),ee===s.SHORT&&(le=s.R16I),ee===s.INT&&(le=s.R32I)),T===s.RG&&(ee===s.FLOAT&&(le=s.RG32F),ee===s.HALF_FLOAT&&(le=s.RG16F),ee===s.UNSIGNED_BYTE&&(le=s.RG8)),T===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(le=s.RG8UI),ee===s.UNSIGNED_SHORT&&(le=s.RG16UI),ee===s.UNSIGNED_INT&&(le=s.RG32UI),ee===s.BYTE&&(le=s.RG8I),ee===s.SHORT&&(le=s.RG16I),ee===s.INT&&(le=s.RG32I)),T===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(le=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(le=s.RGB16UI),ee===s.UNSIGNED_INT&&(le=s.RGB32UI),ee===s.BYTE&&(le=s.RGB8I),ee===s.SHORT&&(le=s.RGB16I),ee===s.INT&&(le=s.RGB32I)),T===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),ee===s.UNSIGNED_INT&&(le=s.RGBA32UI),ee===s.BYTE&&(le=s.RGBA8I),ee===s.SHORT&&(le=s.RGBA16I),ee===s.INT&&(le=s.RGBA32I)),T===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),T===s.RGBA){const Ve=de?Vl:Mt.getTransfer(ue);ee===s.FLOAT&&(le=s.RGBA32F),ee===s.HALF_FLOAT&&(le=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(le=Ve===Ut?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function _(L,T){let ee;return L?T===null||T===cr||T===hr?ee=s.DEPTH24_STENCIL8:T===Ei?ee=s.DEPTH32F_STENCIL8:T===Jo&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cr||T===hr?ee=s.DEPTH_COMPONENT24:T===Ei?ee=s.DEPTH_COMPONENT32F:T===Jo&&(ee=s.DEPTH_COMPONENT16),ee}function R(L,T){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Kn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function b(L){const T=L.target;T.removeEventListener("dispose",b),A(T),T.isVideoTexture&&h.delete(T)}function E(L){const T=L.target;T.removeEventListener("dispose",E),S(T)}function A(L){const T=n.get(L);if(T.__webglInit===void 0)return;const ee=L.source,ue=u.get(ee);if(ue){const de=ue[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&w(L),Object.keys(ue).length===0&&u.delete(ee)}n.remove(L)}function w(L){const T=n.get(L);s.deleteTexture(T.__webglTexture);const ee=L.source,ue=u.get(ee);delete ue[T.__cacheKey],o.memory.textures--}function S(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let de=0;de<T.__webglFramebuffer[ue].length;de++)s.deleteFramebuffer(T.__webglFramebuffer[ue][de]);else s.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)s.deleteFramebuffer(T.__webglFramebuffer[ue]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ee=L.textures;for(let ue=0,de=ee.length;ue<de;ue++){const le=n.get(ee[ue]);le.__webglTexture&&(s.deleteTexture(le.__webglTexture),o.memory.textures--),n.remove(ee[ue])}n.remove(L)}let I=0;function N(){I=0}function z(){const L=I;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),I+=1,L}function B(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function O(L,T){const ee=n.get(L);if(L.isVideoTexture&&Re(L),L.isRenderTargetTexture===!1&&L.version>0&&ee.__version!==L.version){const ue=L.image;if(ue===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(ee,L,T);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+T)}function F(L,T){const ee=n.get(L);if(L.version>0&&ee.__version!==L.version){U(ee,L,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+T)}function G(L,T){const ee=n.get(L);if(L.version>0&&ee.__version!==L.version){U(ee,L,T);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+T)}function k(L,T){const ee=n.get(L);if(L.version>0&&ee.__version!==L.version){J(ee,L,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+T)}const Q={[Mn]:s.REPEAT,[As]:s.CLAMP_TO_EDGE,[Rl]:s.MIRRORED_REPEAT},H={[_n]:s.NEAREST,[Ip]:s.NEAREST_MIPMAP_NEAREST,[No]:s.NEAREST_MIPMAP_LINEAR,[Kn]:s.LINEAR,[ml]:s.LINEAR_MIPMAP_NEAREST,[os]:s.LINEAR_MIPMAP_LINEAR},Z={[Am]:s.NEVER,[Dm]:s.ALWAYS,[Rm]:s.LESS,[Gp]:s.LEQUAL,[Cm]:s.EQUAL,[Im]:s.GEQUAL,[Pm]:s.GREATER,[Lm]:s.NOTEQUAL};function he(L,T){if(T.type===Ei&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Kn||T.magFilter===ml||T.magFilter===No||T.magFilter===os||T.minFilter===Kn||T.minFilter===ml||T.minFilter===No||T.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Q[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Q[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Q[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,H[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==No&&T.minFilter!==os||T.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function X(L,T){let ee=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",b));const ue=T.source;let de=u.get(ue);de===void 0&&(de={},u.set(ue,de));const le=B(T);if(le!==L.__cacheKey){de[le]===void 0&&(de[le]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),de[le].usedTimes++;const Ve=de[L.__cacheKey];Ve!==void 0&&(de[L.__cacheKey].usedTimes--,Ve.usedTimes===0&&w(T)),L.__cacheKey=le,L.__webglTexture=de[le].texture}return ee}function U(L,T,ee){let ue=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ue=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ue=s.TEXTURE_3D);const de=X(L,T),le=T.source;t.bindTexture(ue,L.__webglTexture,s.TEXTURE0+ee);const Ve=n.get(le);if(le.version!==Ve.__version||de===!0){t.activeTexture(s.TEXTURE0+ee);const Le=Mt.getPrimaries(Mt.workingColorSpace),De=T.colorSpace===Es?null:Mt.getPrimaries(T.colorSpace),at=T.colorSpace===Es||Le===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let xe=x(T.image,!1,i.maxTextureSize);xe=We(T,xe);const Ge=r.convert(T.format,T.colorSpace),Ke=r.convert(T.type);let nt=M(T.internalFormat,Ge,Ke,T.colorSpace,T.isVideoTexture);he(ue,T);let Pe;const ft=T.mipmaps,it=T.isVideoTexture!==!0,St=Ve.__version===void 0||de===!0,j=le.dataReady,Ie=R(T,xe);if(T.isDepthTexture)nt=_(T.format===ur,T.type),St&&(it?t.texStorage2D(s.TEXTURE_2D,1,nt,xe.width,xe.height):t.texImage2D(s.TEXTURE_2D,0,nt,xe.width,xe.height,0,Ge,Ke,null));else if(T.isDataTexture)if(ft.length>0){it&&St&&t.texStorage2D(s.TEXTURE_2D,Ie,nt,ft[0].width,ft[0].height);for(let ae=0,pe=ft.length;ae<pe;ae++)Pe=ft[ae],it?j&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Pe.width,Pe.height,Ge,Ke,Pe.data):t.texImage2D(s.TEXTURE_2D,ae,nt,Pe.width,Pe.height,0,Ge,Ke,Pe.data);T.generateMipmaps=!1}else it?(St&&t.texStorage2D(s.TEXTURE_2D,Ie,nt,xe.width,xe.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,xe.width,xe.height,Ge,Ke,xe.data)):t.texImage2D(s.TEXTURE_2D,0,nt,xe.width,xe.height,0,Ge,Ke,xe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){it&&St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,nt,ft[0].width,ft[0].height,xe.depth);for(let ae=0,pe=ft.length;ae<pe;ae++)if(Pe=ft[ae],T.format!==Zn)if(Ge!==null)if(it){if(j)if(T.layerUpdates.size>0){const He=Td(Pe.width,Pe.height,T.format,T.type);for(const ze of T.layerUpdates){const lt=Pe.data.subarray(ze*He/Pe.data.BYTES_PER_ELEMENT,(ze+1)*He/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,ze,Pe.width,Pe.height,1,Ge,lt)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,Pe.width,Pe.height,xe.depth,Ge,Pe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ae,nt,Pe.width,Pe.height,xe.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ae,0,0,0,Pe.width,Pe.height,xe.depth,Ge,Ke,Pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ae,nt,Pe.width,Pe.height,xe.depth,0,Ge,Ke,Pe.data)}else{it&&St&&t.texStorage2D(s.TEXTURE_2D,Ie,nt,ft[0].width,ft[0].height);for(let ae=0,pe=ft.length;ae<pe;ae++)Pe=ft[ae],T.format!==Zn?Ge!==null?it?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,ae,0,0,Pe.width,Pe.height,Ge,Pe.data):t.compressedTexImage2D(s.TEXTURE_2D,ae,nt,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?j&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Pe.width,Pe.height,Ge,Ke,Pe.data):t.texImage2D(s.TEXTURE_2D,ae,nt,Pe.width,Pe.height,0,Ge,Ke,Pe.data)}else if(T.isDataArrayTexture)if(it){if(St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ie,nt,xe.width,xe.height,xe.depth),j)if(T.layerUpdates.size>0){const ae=Td(xe.width,xe.height,T.format,T.type);for(const pe of T.layerUpdates){const He=xe.data.subarray(pe*ae/xe.data.BYTES_PER_ELEMENT,(pe+1)*ae/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,xe.width,xe.height,1,Ge,Ke,He)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ge,Ke,xe.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,nt,xe.width,xe.height,xe.depth,0,Ge,Ke,xe.data);else if(T.isData3DTexture)it?(St&&t.texStorage3D(s.TEXTURE_3D,Ie,nt,xe.width,xe.height,xe.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ge,Ke,xe.data)):t.texImage3D(s.TEXTURE_3D,0,nt,xe.width,xe.height,xe.depth,0,Ge,Ke,xe.data);else if(T.isFramebufferTexture){if(St)if(it)t.texStorage2D(s.TEXTURE_2D,Ie,nt,xe.width,xe.height);else{let ae=xe.width,pe=xe.height;for(let He=0;He<Ie;He++)t.texImage2D(s.TEXTURE_2D,He,nt,ae,pe,0,Ge,Ke,null),ae>>=1,pe>>=1}}else if(ft.length>0){if(it&&St){const ae=ke(ft[0]);t.texStorage2D(s.TEXTURE_2D,Ie,nt,ae.width,ae.height)}for(let ae=0,pe=ft.length;ae<pe;ae++)Pe=ft[ae],it?j&&t.texSubImage2D(s.TEXTURE_2D,ae,0,0,Ge,Ke,Pe):t.texImage2D(s.TEXTURE_2D,ae,nt,Ge,Ke,Pe);T.generateMipmaps=!1}else if(it){if(St){const ae=ke(xe);t.texStorage2D(s.TEXTURE_2D,Ie,nt,ae.width,ae.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ge,Ke,xe)}else t.texImage2D(s.TEXTURE_2D,0,nt,Ge,Ke,xe);v(T)&&g(ue),Ve.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function J(L,T,ee){if(T.image.length!==6)return;const ue=X(L,T),de=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+ee);const le=n.get(de);if(de.version!==le.__version||ue===!0){t.activeTexture(s.TEXTURE0+ee);const Ve=Mt.getPrimaries(Mt.workingColorSpace),Le=T.colorSpace===Es?null:Mt.getPrimaries(T.colorSpace),De=T.colorSpace===Es||Ve===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const at=T.isCompressedTexture||T.image[0].isCompressedTexture,xe=T.image[0]&&T.image[0].isDataTexture,Ge=[];for(let pe=0;pe<6;pe++)!at&&!xe?Ge[pe]=x(T.image[pe],!0,i.maxCubemapSize):Ge[pe]=xe?T.image[pe].image:T.image[pe],Ge[pe]=We(T,Ge[pe]);const Ke=Ge[0],nt=r.convert(T.format,T.colorSpace),Pe=r.convert(T.type),ft=M(T.internalFormat,nt,Pe,T.colorSpace),it=T.isVideoTexture!==!0,St=le.__version===void 0||ue===!0,j=de.dataReady;let Ie=R(T,Ke);he(s.TEXTURE_CUBE_MAP,T);let ae;if(at){it&&St&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,ft,Ke.width,Ke.height);for(let pe=0;pe<6;pe++){ae=Ge[pe].mipmaps;for(let He=0;He<ae.length;He++){const ze=ae[He];T.format!==Zn?nt!==null?it?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,ze.width,ze.height,nt,ze.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,ft,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,ze.width,ze.height,nt,Pe,ze.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,ft,ze.width,ze.height,0,nt,Pe,ze.data)}}}else{if(ae=T.mipmaps,it&&St){ae.length>0&&Ie++;const pe=ke(Ge[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ie,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(xe){it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ge[pe].width,Ge[pe].height,nt,Pe,Ge[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,Ge[pe].width,Ge[pe].height,0,nt,Pe,Ge[pe].data);for(let He=0;He<ae.length;He++){const lt=ae[He].image[pe].image;it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,lt.width,lt.height,nt,Pe,lt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,ft,lt.width,lt.height,0,nt,Pe,lt.data)}}else{it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,nt,Pe,Ge[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,nt,Pe,Ge[pe]);for(let He=0;He<ae.length;He++){const ze=ae[He];it?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,nt,Pe,ze.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,ft,nt,Pe,ze.image[pe])}}}v(T)&&g(s.TEXTURE_CUBE_MAP),le.__version=de.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function re(L,T,ee,ue,de,le){const Ve=r.convert(ee.format,ee.colorSpace),Le=r.convert(ee.type),De=M(ee.internalFormat,Ve,Le,ee.colorSpace),at=n.get(T),xe=n.get(ee);if(xe.__renderTarget=T,!at.__hasExternalTextures){const Ge=Math.max(1,T.width>>le),Ke=Math.max(1,T.height>>le);de===s.TEXTURE_3D||de===s.TEXTURE_2D_ARRAY?t.texImage3D(de,le,De,Ge,Ke,T.depth,0,Ve,Le,null):t.texImage2D(de,le,De,Ge,Ke,0,Ve,Le,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Ce(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ue,de,xe.__webglTexture,0,ge(T)):(de===s.TEXTURE_2D||de>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ue,de,xe.__webglTexture,le),t.bindFramebuffer(s.FRAMEBUFFER,null)}function q(L,T,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){const ue=T.depthTexture,de=ue&&ue.isDepthTexture?ue.type:null,le=_(T.stencilBuffer,de),Ve=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=ge(T);Ce(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le,le,T.width,T.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le,le,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,le,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ve,s.RENDERBUFFER,L)}else{const ue=T.textures;for(let de=0;de<ue.length;de++){const le=ue[de],Ve=r.convert(le.format,le.colorSpace),Le=r.convert(le.type),De=M(le.internalFormat,Ve,Le,le.colorSpace),at=ge(T);ee&&Ce(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,De,T.width,T.height):Ce(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,De,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,De,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ne(L,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ue=n.get(T.depthTexture);ue.__renderTarget=T,(!ue.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const de=ue.__webglTexture,le=ge(T);if(T.depthTexture.format===Vr)Ce(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,de,0);else if(T.depthTexture.format===ur)Ce(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Te(L){const T=n.get(L),ee=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const ue=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ue){const de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ue.removeEventListener("dispose",de)};ue.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=ue}if(L.depthTexture&&!T.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");ne(T.__webglFramebuffer,L)}else if(ee){T.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ue]),T.__webglDepthbuffer[ue]===void 0)T.__webglDepthbuffer[ue]=s.createRenderbuffer(),q(T.__webglDepthbuffer[ue],L,!1);else{const de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=T.__webglDepthbuffer[ue];s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,de,s.RENDERBUFFER,le)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),q(T.__webglDepthbuffer,L,!1);else{const ue=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,de)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ue(L,T,ee){const ue=n.get(L);T!==void 0&&re(ue.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&Te(L)}function et(L){const T=L.texture,ee=n.get(L),ue=n.get(T);L.addEventListener("dispose",E);const de=L.textures,le=L.isWebGLCubeRenderTarget===!0,Ve=de.length>1;if(Ve||(ue.__webglTexture===void 0&&(ue.__webglTexture=s.createTexture()),ue.__version=T.version,o.memory.textures++),le){ee.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer[Le]=[];for(let De=0;De<T.mipmaps.length;De++)ee.__webglFramebuffer[Le][De]=s.createFramebuffer()}else ee.__webglFramebuffer[Le]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Le=0;Le<T.mipmaps.length;Le++)ee.__webglFramebuffer[Le]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ve)for(let Le=0,De=de.length;Le<De;Le++){const at=n.get(de[Le]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&Ce(L)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Le=0;Le<de.length;Le++){const De=de[Le];ee.__webglColorRenderbuffer[Le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Le]);const at=r.convert(De.format,De.colorSpace),xe=r.convert(De.type),Ge=M(De.internalFormat,at,xe,De.colorSpace,L.isXRRenderTarget===!0),Ke=ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,Ge,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Le])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),q(ee.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(le){t.bindTexture(s.TEXTURE_CUBE_MAP,ue.__webglTexture),he(s.TEXTURE_CUBE_MAP,T);for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)re(ee.__webglFramebuffer[Le][De],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,De);else re(ee.__webglFramebuffer[Le],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);v(T)&&g(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Le=0,De=de.length;Le<De;Le++){const at=de[Le],xe=n.get(at);t.bindTexture(s.TEXTURE_2D,xe.__webglTexture),he(s.TEXTURE_2D,at),re(ee.__webglFramebuffer,L,at,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,0),v(at)&&g(s.TEXTURE_2D)}t.unbindTexture()}else{let Le=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Le=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Le,ue.__webglTexture),he(Le,T),T.mipmaps&&T.mipmaps.length>0)for(let De=0;De<T.mipmaps.length;De++)re(ee.__webglFramebuffer[De],L,T,s.COLOR_ATTACHMENT0,Le,De);else re(ee.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,Le,0);v(T)&&g(Le),t.unbindTexture()}L.depthBuffer&&Te(L)}function ce(L){const T=L.textures;for(let ee=0,ue=T.length;ee<ue;ee++){const de=T[ee];if(v(de)){const le=d(L),Ve=n.get(de).__webglTexture;t.bindTexture(le,Ve),g(le),t.unbindTexture()}}}const ve=[],D=[];function Ne(L){if(L.samples>0){if(Ce(L)===!1){const T=L.textures,ee=L.width,ue=L.height;let de=s.COLOR_BUFFER_BIT;const le=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ve=n.get(L),Le=T.length>1;if(Le)for(let De=0;De<T.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let De=0;De<T.length;De++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(de|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(de|=s.STENCIL_BUFFER_BIT)),Le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[De]);const at=n.get(T[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,at,0)}s.blitFramebuffer(0,0,ee,ue,0,0,ee,ue,de,s.NEAREST),l===!0&&(ve.length=0,D.length=0,ve.push(s.COLOR_ATTACHMENT0+De),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ve.push(le),D.push(le),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Le)for(let De=0;De<T.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Ve.__webglColorRenderbuffer[De]);const at=n.get(T[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ve.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,at,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ge(L){return Math.min(i.maxSamples,L.samples)}function Ce(L){const T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Re(L){const T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function We(L,T){const ee=L.colorSpace,ue=L.format,de=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ee!==Nn&&ee!==Es&&(Mt.getTransfer(ee)===Ut?(ue!==Zn||de!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),T}function ke(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=k,this.rebindTextures=Ue,this.setupRenderTarget=et,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ce}function $1(s,e){function t(n,i=Es){let r;const o=Mt.getTransfer(i);if(n===Vi)return s.UNSIGNED_BYTE;if(n===Tu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Up)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dp)return s.BYTE;if(n===Np)return s.SHORT;if(n===Jo)return s.UNSIGNED_SHORT;if(n===wu)return s.INT;if(n===cr)return s.UNSIGNED_INT;if(n===Ei)return s.FLOAT;if(n===Jn)return s.HALF_FLOAT;if(n===Fp)return s.ALPHA;if(n===Op)return s.RGB;if(n===Zn)return s.RGBA;if(n===zp)return s.LUMINANCE;if(n===Bp)return s.LUMINANCE_ALPHA;if(n===Vr)return s.DEPTH_COMPONENT;if(n===ur)return s.DEPTH_STENCIL;if(n===Au)return s.RED;if(n===Ru)return s.RED_INTEGER;if(n===kp)return s.RG;if(n===Cu)return s.RG_INTEGER;if(n===Pu)return s.RGBA_INTEGER;if(n===gl||n===vl||n===xl||n===_l)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_l)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ch||n===Ph||n===Lh||n===Ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ch)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dh||n===Nh||n===Uh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dh||n===Nh)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fh||n===Oh||n===zh||n===Bh||n===kh||n===Hh||n===Vh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh||n===jh||n===$h)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Vh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jh)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$h)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Kh||n===Zh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hp||n===Jh||n===Qh||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ml)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class K1 extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class vt extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class Hc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,n),g=this._getHandJoint(c,x);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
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

}`;class eM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new on,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bt({vertexShader:J1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new Bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends so{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null;const x=new eM,v=t.getContextAttributes();let g=null,d=null;const M=[],_=[],R=new fe;let b=null;const E=new In;E.viewport=new Tt;const A=new In;A.viewport=new Tt;const w=[E,A],S=new K1;let I=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let J=M[U];return J===void 0&&(J=new Hc,M[U]=J),J.getTargetRaySpace()},this.getControllerGrip=function(U){let J=M[U];return J===void 0&&(J=new Hc,M[U]=J),J.getGripSpace()},this.getHand=function(U){let J=M[U];return J===void 0&&(J=new Hc,M[U]=J),J.getHandSpace()};function z(U){const J=_.indexOf(U.inputSource);if(J===-1)return;const re=M[J];re!==void 0&&(re.update(U.inputSource,U.frame,c||o),re.dispatchEvent({type:U.type,data:U.inputSource}))}function B(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",O);for(let U=0;U<M.length;U++){const J=_[U];J!==null&&(_[U]=null,M[U].disconnect(J))}I=null,N=null,x.reset(),e.setRenderTarget(g),p=null,u=null,f=null,i=null,d=null,X.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),i.renderState.layers===void 0){const J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,J),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new Bn(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let J=null,re=null,q=null;v.depth&&(q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=v.stencil?ur:Vr,re=v.stencil?hr:cr);const ne={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:r};f=new XRWebGLBinding(i,t),u=f.createProjectionLayer(ne),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new Bn(u.textureWidth,u.textureHeight,{format:Zn,type:Vi,depthTexture:new Uu(u.textureWidth,u.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),X.setContext(i),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(U){for(let J=0;J<U.removed.length;J++){const re=U.removed[J],q=_.indexOf(re);q>=0&&(_[q]=null,M[q].disconnect(re))}for(let J=0;J<U.added.length;J++){const re=U.added[J];let q=_.indexOf(re);if(q===-1){for(let Te=0;Te<M.length;Te++)if(Te>=_.length){_.push(re),q=Te;break}else if(_[Te]===null){_[Te]=re,q=Te;break}if(q===-1)break}const ne=M[q];ne&&ne.connect(re)}}const F=new C,G=new C;function k(U,J,re){F.setFromMatrixPosition(J.matrixWorld),G.setFromMatrixPosition(re.matrixWorld);const q=F.distanceTo(G),ne=J.projectionMatrix.elements,Te=re.projectionMatrix.elements,Ue=ne[14]/(ne[10]-1),et=ne[14]/(ne[10]+1),ce=(ne[9]+1)/ne[5],ve=(ne[9]-1)/ne[5],D=(ne[8]-1)/ne[0],Ne=(Te[8]+1)/Te[0],ge=Ue*D,Ce=Ue*Ne,Re=q/(-D+Ne),We=Re*-D;if(J.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(We),U.translateZ(Re),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),ne[10]===-1)U.projectionMatrix.copy(J.projectionMatrix),U.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const ke=Ue+Re,L=et+Re,T=ge-We,ee=Ce+(q-We),ue=ce*et/L*ke,de=ve*et/L*ke;U.projectionMatrix.makePerspective(T,ee,ue,de,ke,L),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function Q(U,J){J===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(J.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let J=U.near,re=U.far;x.texture!==null&&(x.depthNear>0&&(J=x.depthNear),x.depthFar>0&&(re=x.depthFar)),S.near=A.near=E.near=J,S.far=A.far=E.far=re,(I!==S.near||N!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),I=S.near,N=S.far),E.layers.mask=U.layers.mask|2,A.layers.mask=U.layers.mask|4,S.layers.mask=E.layers.mask|A.layers.mask;const q=U.parent,ne=S.cameras;Q(S,q);for(let Te=0;Te<ne.length;Te++)Q(ne[Te],q);ne.length===2?k(S,E,A):S.projectionMatrix.copy(E.projectionMatrix),H(U,S,q)};function H(U,J,re){re===null?U.matrix.copy(J.matrixWorld):(U.matrix.copy(re.matrixWorld),U.matrix.invert(),U.matrix.multiply(J.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(J.projectionMatrix),U.projectionMatrixInverse.copy(J.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Jr*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(U){l=U,u!==null&&(u.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Z=null;function he(U,J){if(h=J.getViewerPose(c||o),m=J,h!==null){const re=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let q=!1;re.length!==S.cameras.length&&(S.cameras.length=0,q=!0);for(let Te=0;Te<re.length;Te++){const Ue=re[Te];let et=null;if(p!==null)et=p.getViewport(Ue);else{const ve=f.getViewSubImage(u,Ue);et=ve.viewport,Te===0&&(e.setRenderTargetTextures(d,ve.colorTexture,u.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(d))}let ce=w[Te];ce===void 0&&(ce=new In,ce.layers.enable(Te),ce.viewport=new Tt,w[Te]=ce),ce.matrix.fromArray(Ue.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Ue.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(et.x,et.y,et.width,et.height),Te===0&&(S.matrix.copy(ce.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),q===!0&&S.cameras.push(ce)}const ne=i.enabledFeatures;if(ne&&ne.includes("depth-sensing")){const Te=f.getDepthInformation(re[0]);Te&&Te.isValid&&Te.texture&&x.init(e,Te,i.renderState)}}for(let re=0;re<M.length;re++){const q=_[re],ne=M[re];q!==null&&ne!==void 0&&ne.update(q,J,c||o)}Z&&Z(U,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}const X=new n0;X.setAnimationLoop(he),this.setAnimationLoop=function(U){Z=U},this.dispose=function(){}}}const Ks=new li,nM=new Qe;function iM(s,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,Zp(s)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function i(v,g,d,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),f(v,g)):g.isMeshPhongMaterial?(r(v,g),h(v,g)):g.isMeshStandardMaterial?(r(v,g),u(v,g),g.isMeshPhysicalMaterial&&p(v,g,_)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),x(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?l(v,g,d,M):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===xn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===xn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const d=e.get(g),M=d.envMap,_=d.envMapRotation;M&&(v.envMap.value=M,Ks.copy(_),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),v.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(Ks)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,d,M){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*d,v.scale.value=M*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function f(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function u(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,d){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=d.texture,v.transmissionSamplerSize.value.set(d.width,d.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function x(v,g){const d=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(d.matrixWorld),v.nearDistance.value=d.shadow.camera.near,v.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,M){const _=M.program;n.uniformBlockBinding(d,_)}function c(d,M){let _=i[d.id];_===void 0&&(m(d),_=h(d),i[d.id]=_,d.addEventListener("dispose",v));const R=M.program;n.updateUBOMapping(d,R);const b=e.render.frame;r[d.id]!==b&&(u(d),r[d.id]=b)}function h(d){const M=f();d.__bindingPointIndex=M;const _=s.createBuffer(),R=d.__size,b=d.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,R,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,_),_}function f(){for(let d=0;d<a;d++)if(o.indexOf(d)===-1)return o.push(d),d;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(d){const M=i[d.id],_=d.uniforms,R=d.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,E=_.length;b<E;b++){const A=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,S=A.length;w<S;w++){const I=A[w];if(p(I,b,w,R)===!0){const N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let B=0;for(let O=0;O<z.length;O++){const F=z[O],G=x(F);typeof F=="number"||typeof F=="boolean"?(I.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,N+B,I.__data)):F.isMatrix3?(I.__data[0]=F.elements[0],I.__data[1]=F.elements[1],I.__data[2]=F.elements[2],I.__data[3]=0,I.__data[4]=F.elements[3],I.__data[5]=F.elements[4],I.__data[6]=F.elements[5],I.__data[7]=0,I.__data[8]=F.elements[6],I.__data[9]=F.elements[7],I.__data[10]=F.elements[8],I.__data[11]=0):(F.toArray(I.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(d,M,_,R){const b=d.value,E=M+"_"+_;if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:R[E]=b.clone(),!0;{const A=R[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return R[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(d){const M=d.uniforms;let _=0;const R=16;for(let E=0,A=M.length;E<A;E++){const w=Array.isArray(M[E])?M[E]:[M[E]];for(let S=0,I=w.length;S<I;S++){const N=w[S],z=Array.isArray(N.value)?N.value:[N.value];for(let B=0,O=z.length;B<O;B++){const F=z[B],G=x(F),k=_%R,Q=k%G.boundary,H=k+Q;_+=Q,H!==0&&R-H<G.storage&&(_+=R-H),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=G.storage}}}const b=_%R;return b>0&&(_+=R-b),d.__size=_,d.__cache={},this}function x(d){const M={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(M.boundary=4,M.storage=4):d.isVector2?(M.boundary=8,M.storage=8):d.isVector3||d.isColor?(M.boundary=16,M.storage=12):d.isVector4?(M.boundary=16,M.storage=16):d.isMatrix3?(M.boundary=48,M.storage=48):d.isMatrix4?(M.boundary=64,M.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),M}function v(d){const M=d.target;M.removeEventListener("dispose",v);const _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(const d in i)s.deleteBuffer(i[d]);o=[],i={},r={}}return{bind:l,update:c,dispose:g}}class rM{constructor(e={}){const{canvas:t=Km(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),x=new Int32Array(4);let v=null,g=null;const d=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=Cs,this.toneMappingExposure=1;const _=this;let R=!1,b=0,E=0,A=null,w=-1,S=null;const I=new Tt,N=new Tt;let z=null;const B=new we(0);let O=0,F=t.width,G=t.height,k=1,Q=null,H=null;const Z=new Tt(0,0,F,G),he=new Tt(0,0,F,G);let X=!1;const U=new Du;let J=!1,re=!1;const q=new Qe,ne=new Qe,Te=new C,Ue=new Tt,et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ce=!1;function ve(){return A===null?k:1}let D=n;function Ne(P,$){return t.getContext(P,$)}try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Su}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",ze,!1),D===null){const $="webgl2";if(D=Ne($,P),D===null)throw Ne($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ge,Ce,Re,We,ke,L,T,ee,ue,de,le,Ve,Le,De,at,xe,Ge,Ke,nt,Pe,ft,it,St,j;function Ie(){ge=new h_(D),ge.init(),it=new $1(D,ge),Ce=new s_(D,ge,e,it),Re=new q1(D,ge),Ce.reverseDepthBuffer&&u&&Re.buffers.depth.setReversed(!0),We=new d_(D),ke=new L1,L=new j1(D,ge,Re,ke,Ce,it,We),T=new o_(_),ee=new c_(_),ue=new Mg(D),St=new n_(D,ue),de=new u_(D,ue,We,St),le=new m_(D,de,ue,We),nt=new p_(D,Ce,L),xe=new r_(ke),Ve=new P1(_,T,ee,ge,Ce,St,xe),Le=new iM(_,ke),De=new D1,at=new B1(ge),Ke=new t_(_,T,ee,Re,le,p,l),Ge=new W1(_,le,Ce),j=new sM(D,We,Ce,Re),Pe=new i_(D,ge,We),ft=new f_(D,ge,We),We.programs=Ve.programs,_.capabilities=Ce,_.extensions=ge,_.properties=ke,_.renderLists=De,_.shadowMap=Ge,_.state=Re,_.info=We}Ie();const ae=new tM(_,D);this.xr=ae,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const P=ge.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=ge.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(P){P!==void 0&&(k=P,this.setSize(F,G,!1))},this.getSize=function(P){return P.set(F,G)},this.setSize=function(P,$,se=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=P,G=$,t.width=Math.floor(P*k),t.height=Math.floor($*k),se===!0&&(t.style.width=P+"px",t.style.height=$+"px"),this.setViewport(0,0,P,$)},this.getDrawingBufferSize=function(P){return P.set(F*k,G*k).floor()},this.setDrawingBufferSize=function(P,$,se){F=P,G=$,k=se,t.width=Math.floor(P*se),t.height=Math.floor($*se),this.setViewport(0,0,P,$)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(Z)},this.setViewport=function(P,$,se,oe){P.isVector4?Z.set(P.x,P.y,P.z,P.w):Z.set(P,$,se,oe),Re.viewport(I.copy(Z).multiplyScalar(k).round())},this.getScissor=function(P){return P.copy(he)},this.setScissor=function(P,$,se,oe){P.isVector4?he.set(P.x,P.y,P.z,P.w):he.set(P,$,se,oe),Re.scissor(N.copy(he).multiplyScalar(k).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(P){Re.setScissorTest(X=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){H=P},this.getClearColor=function(P){return P.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(P=!0,$=!0,se=!0){let oe=0;if(P){let K=!1;if(A!==null){const Ae=A.texture.format;K=Ae===Pu||Ae===Cu||Ae===Ru}if(K){const Ae=A.texture.type,Fe=Ae===Vi||Ae===cr||Ae===Jo||Ae===hr||Ae===Tu||Ae===Eu,Xe=Ke.getClearColor(),qe=Ke.getClearAlpha(),st=Xe.r,ut=Xe.g,Ye=Xe.b;Fe?(m[0]=st,m[1]=ut,m[2]=Ye,m[3]=qe,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=st,x[1]=ut,x[2]=Ye,x[3]=qe,D.clearBufferiv(D.COLOR,0,x))}else oe|=D.COLOR_BUFFER_BIT}$&&(oe|=D.DEPTH_BUFFER_BIT),se&&(oe|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),De.dispose(),at.dispose(),ke.dispose(),T.dispose(),ee.dispose(),le.dispose(),St.dispose(),j.dispose(),Ve.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Vs),ae.removeEventListener("sessionend",xa),di.stop()};function pe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function He(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const P=We.autoReset,$=Ge.enabled,se=Ge.autoUpdate,oe=Ge.needsUpdate,K=Ge.type;Ie(),We.autoReset=P,Ge.enabled=$,Ge.autoUpdate=se,Ge.needsUpdate=oe,Ge.type=K}function ze(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function lt(P){const $=P.target;$.removeEventListener("dispose",lt),Xt($)}function Xt(P){hn(P),ke.remove(P)}function hn(P){const $=ke.get(P).programs;$!==void 0&&($.forEach(function(se){Ve.releaseProgram(se)}),P.isShaderMaterial&&Ve.releaseShaderCache(P))}this.renderBufferDirect=function(P,$,se,oe,K,Ae){$===null&&($=et);const Fe=K.isMesh&&K.matrixWorld.determinant()<0,Xe=hc(P,$,se,oe,K);Re.setMaterial(oe,Fe);let qe=se.index,st=1;if(oe.wireframe===!0){if(qe=de.getWireframeAttribute(se),qe===void 0)return;st=2}const ut=se.drawRange,Ye=se.attributes.position;let bt=ut.start*st,Nt=(ut.start+ut.count)*st;Ae!==null&&(bt=Math.max(bt,Ae.start*st),Nt=Math.min(Nt,(Ae.start+Ae.count)*st)),qe!==null?(bt=Math.max(bt,0),Nt=Math.min(Nt,qe.count)):Ye!=null&&(bt=Math.max(bt,0),Nt=Math.min(Nt,Ye.count));const Vt=Nt-bt;if(Vt<0||Vt===1/0)return;St.setup(K,oe,Xe,se,qe);let Sn,At=Pe;if(qe!==null&&(Sn=ue.get(qe),At=ft,At.setIndex(Sn)),K.isMesh)oe.wireframe===!0?(Re.setLineWidth(oe.wireframeLinewidth*ve()),At.setMode(D.LINES)):At.setMode(D.TRIANGLES);else if(K.isLine){let y=oe.linewidth;y===void 0&&(y=1),Re.setLineWidth(y*ve()),K.isLineSegments?At.setMode(D.LINES):K.isLineLoop?At.setMode(D.LINE_LOOP):At.setMode(D.LINE_STRIP)}else K.isPoints?At.setMode(D.POINTS):K.isSprite&&At.setMode(D.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)At.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))At.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const y=K._multiDrawStarts,V=K._multiDrawCounts,Y=K._multiDrawCount,W=qe?ue.get(qe).bytesPerElement:1,ie=ke.get(oe).currentProgram.getUniforms();for(let te=0;te<Y;te++)ie.setValue(D,"_gl_DrawID",te),At.render(y[te]/W,V[te])}else if(K.isInstancedMesh)At.renderInstances(bt,Vt,K.count);else if(se.isInstancedBufferGeometry){const y=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,V=Math.min(se.instanceCount,y);At.renderInstances(bt,Vt,V)}else At.render(bt,Vt)};function Et(P,$,se){P.transparent===!0&&P.side===vn&&P.forceSinglePass===!1?(P.side=xn,P.needsUpdate=!0,Gs(P,$,se),P.side=ds,P.needsUpdate=!0,Gs(P,$,se),P.side=vn):Gs(P,$,se)}this.compile=function(P,$,se=null){se===null&&(se=P),g=at.get(se),g.init($),M.push(g),se.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),P!==se&&P.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();const oe=new Set;return P.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ae=K.material;if(Ae)if(Array.isArray(Ae))for(let Fe=0;Fe<Ae.length;Fe++){const Xe=Ae[Fe];Et(Xe,se,K),oe.add(Xe)}else Et(Ae,se,K),oe.add(Ae)}),M.pop(),g=null,oe},this.compileAsync=function(P,$,se=null){const oe=this.compile(P,$,se);return new Promise(K=>{function Ae(){if(oe.forEach(function(Fe){ke.get(Fe).currentProgram.isReady()&&oe.delete(Fe)}),oe.size===0){K(P);return}setTimeout(Ae,10)}ge.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Gn=null;function fi(P){Gn&&Gn(P)}function Vs(){di.stop()}function xa(){di.start()}const di=new n0;di.setAnimationLoop(fi),typeof self<"u"&&di.setContext(self),this.setAnimationLoop=function(P){Gn=P,ae.setAnimationLoop(P),P===null?di.stop():di.start()},ae.addEventListener("sessionstart",Vs),ae.addEventListener("sessionend",xa),this.render=function(P,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera($),$=ae.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,$,A),g=at.get(P,M.length),g.init($),M.push(g),ne.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),U.setFromProjectionMatrix(ne),re=this.localClippingEnabled,J=xe.init(this.clippingPlanes,re),v=De.get(P,d.length),v.init(),d.push(v),ae.enabled===!0&&ae.isPresenting===!0){const Ae=_.xr.getDepthSensingMesh();Ae!==null&&$i(Ae,$,-1/0,_.sortObjects)}$i(P,$,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Q,H),ce=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ce&&Ke.addToRenderList(v,P),this.info.render.frame++,J===!0&&xe.beginShadows();const se=g.state.shadowsArray;Ge.render(se,P,$),J===!0&&xe.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=v.opaque,K=v.transmissive;if(g.setupLights(),$.isArrayCamera){const Ae=$.cameras;if(K.length>0)for(let Fe=0,Xe=Ae.length;Fe<Xe;Fe++){const qe=Ae[Fe];ms(oe,K,P,qe)}ce&&Ke.render(P);for(let Fe=0,Xe=Ae.length;Fe<Xe;Fe++){const qe=Ae[Fe];po(v,P,qe,qe.viewport)}}else K.length>0&&ms(oe,K,P,$),ce&&Ke.render(P),po(v,P,$);A!==null&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,$),St.resetDefaultState(),w=-1,S=null,M.pop(),M.length>0?(g=M[M.length-1],J===!0&&xe.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function $i(P,$,se,oe){if(P.visible===!1)return;if(P.layers.test($.layers)){if(P.isGroup)se=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update($);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||U.intersectsSprite(P)){oe&&Ue.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ne);const Fe=le.update(P),Xe=P.material;Xe.visible&&v.push(P,Fe,Xe,se,Ue.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||U.intersectsObject(P))){const Fe=le.update(P),Xe=P.material;if(oe&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Ue.copy(P.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ue.copy(Fe.boundingSphere.center)),Ue.applyMatrix4(P.matrixWorld).applyMatrix4(ne)),Array.isArray(Xe)){const qe=Fe.groups;for(let st=0,ut=qe.length;st<ut;st++){const Ye=qe[st],bt=Xe[Ye.materialIndex];bt&&bt.visible&&v.push(P,Fe,bt,se,Ue.z,Ye)}}else Xe.visible&&v.push(P,Fe,Xe,se,Ue.z,null)}}const Ae=P.children;for(let Fe=0,Xe=Ae.length;Fe<Xe;Fe++)$i(Ae[Fe],$,se,oe)}function po(P,$,se,oe){const K=P.opaque,Ae=P.transmissive,Fe=P.transparent;g.setupLightsView(se),J===!0&&xe.setGlobalState(_.clippingPlanes,se),oe&&Re.viewport(I.copy(oe)),K.length>0&&Li(K,$,se),Ae.length>0&&Li(Ae,$,se),Fe.length>0&&Li(Fe,$,se),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function ms(P,$,se,oe){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[oe.id]===void 0&&(g.state.transmissionRenderTarget[oe.id]=new Bn(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Jn:Vi,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));const Ae=g.state.transmissionRenderTarget[oe.id],Fe=oe.viewport||I;Ae.setSize(Fe.z,Fe.w);const Xe=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(B),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),ce&&Ke.render(se);const qe=_.toneMapping;_.toneMapping=Cs;const st=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),g.setupLightsView(oe),J===!0&&xe.setGlobalState(_.clippingPlanes,oe),Li(P,se,oe),L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae),ge.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Ye=0,bt=$.length;Ye<bt;Ye++){const Nt=$[Ye],Vt=Nt.object,Sn=Nt.geometry,At=Nt.material,y=Nt.group;if(At.side===vn&&Vt.layers.test(oe.layers)){const V=At.side;At.side=xn,At.needsUpdate=!0,mo(Vt,se,oe,Sn,At,y),At.side=V,At.needsUpdate=!0,ut=!0}}ut===!0&&(L.updateMultisampleRenderTarget(Ae),L.updateRenderTargetMipmap(Ae))}_.setRenderTarget(Xe),_.setClearColor(B,O),st!==void 0&&(oe.viewport=st),_.toneMapping=qe}function Li(P,$,se){const oe=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ae=P.length;K<Ae;K++){const Fe=P[K],Xe=Fe.object,qe=Fe.geometry,st=oe===null?Fe.material:oe,ut=Fe.group;Xe.layers.test(se.layers)&&mo(Xe,$,se,qe,st,ut)}}function mo(P,$,se,oe,K,Ae){P.onBeforeRender(_,$,se,oe,K,Ae),P.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),K.onBeforeRender(_,$,se,oe,P,Ae),K.transparent===!0&&K.side===vn&&K.forceSinglePass===!1?(K.side=xn,K.needsUpdate=!0,_.renderBufferDirect(se,$,oe,K,P,Ae),K.side=ds,K.needsUpdate=!0,_.renderBufferDirect(se,$,oe,K,P,Ae),K.side=vn):_.renderBufferDirect(se,$,oe,K,P,Ae),P.onAfterRender(_,$,se,oe,K,Ae)}function Gs(P,$,se){$.isScene!==!0&&($=et);const oe=ke.get(P),K=g.state.lights,Ae=g.state.shadowsArray,Fe=K.state.version,Xe=Ve.getParameters(P,K.state,Ae,$,se),qe=Ve.getProgramCacheKey(Xe);let st=oe.programs;oe.environment=P.isMeshStandardMaterial?$.environment:null,oe.fog=$.fog,oe.envMap=(P.isMeshStandardMaterial?ee:T).get(P.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&P.envMap===null?$.environmentRotation:P.envMapRotation,st===void 0&&(P.addEventListener("dispose",lt),st=new Map,oe.programs=st);let ut=st.get(qe);if(ut!==void 0){if(oe.currentProgram===ut&&oe.lightsStateVersion===Fe)return Ma(P,Xe),ut}else Xe.uniforms=Ve.getUniforms(P),P.onBeforeCompile(Xe,_),ut=Ve.acquireProgram(Xe,qe),st.set(qe,ut),oe.uniforms=Xe.uniforms;const Ye=oe.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ye.clippingPlanes=xe.uniform),Ma(P,Xe),oe.needsLights=Ws(P),oe.lightsStateVersion=Fe,oe.needsLights&&(Ye.ambientLightColor.value=K.state.ambient,Ye.lightProbe.value=K.state.probe,Ye.directionalLights.value=K.state.directional,Ye.directionalLightShadows.value=K.state.directionalShadow,Ye.spotLights.value=K.state.spot,Ye.spotLightShadows.value=K.state.spotShadow,Ye.rectAreaLights.value=K.state.rectArea,Ye.ltc_1.value=K.state.rectAreaLTC1,Ye.ltc_2.value=K.state.rectAreaLTC2,Ye.pointLights.value=K.state.point,Ye.pointLightShadows.value=K.state.pointShadow,Ye.hemisphereLights.value=K.state.hemi,Ye.directionalShadowMap.value=K.state.directionalShadowMap,Ye.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ye.spotShadowMap.value=K.state.spotShadowMap,Ye.spotLightMatrix.value=K.state.spotLightMatrix,Ye.spotLightMap.value=K.state.spotLightMap,Ye.pointShadowMap.value=K.state.pointShadowMap,Ye.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=ut,oe.uniformsList=null,ut}function _a(P){if(P.uniformsList===null){const $=P.currentProgram.getUniforms();P.uniformsList=yl.seqWithValue($.seq,P.uniforms)}return P.uniformsList}function Ma(P,$){const se=ke.get(P);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function hc(P,$,se,oe,K){$.isScene!==!0&&($=et),L.resetTextureUnits();const Ae=$.fog,Fe=oe.isMeshStandardMaterial?$.environment:null,Xe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Nn,qe=(oe.isMeshStandardMaterial?ee:T).get(oe.envMap||Fe),st=oe.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ut=!!se.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),Ye=!!se.morphAttributes.position,bt=!!se.morphAttributes.normal,Nt=!!se.morphAttributes.color;let Vt=Cs;oe.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Vt=_.toneMapping);const Sn=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,At=Sn!==void 0?Sn.length:0,y=ke.get(oe),V=g.state.lights;if(J===!0&&(re===!0||P!==S)){const ot=P===S&&oe.id===w;xe.setState(oe,P,ot)}let Y=!1;oe.version===y.__version?(y.needsLights&&y.lightsStateVersion!==V.state.version||y.outputColorSpace!==Xe||K.isBatchedMesh&&y.batching===!1||!K.isBatchedMesh&&y.batching===!0||K.isBatchedMesh&&y.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&y.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&y.instancing===!1||!K.isInstancedMesh&&y.instancing===!0||K.isSkinnedMesh&&y.skinning===!1||!K.isSkinnedMesh&&y.skinning===!0||K.isInstancedMesh&&y.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&y.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&y.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&y.instancingMorph===!1&&K.morphTexture!==null||y.envMap!==qe||oe.fog===!0&&y.fog!==Ae||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==xe.numPlanes||y.numIntersection!==xe.numIntersection)||y.vertexAlphas!==st||y.vertexTangents!==ut||y.morphTargets!==Ye||y.morphNormals!==bt||y.morphColors!==Nt||y.toneMapping!==Vt||y.morphTargetsCount!==At)&&(Y=!0):(Y=!0,y.__version=oe.version);let W=y.currentProgram;Y===!0&&(W=Gs(oe,$,K));let ie=!1,te=!1,be=!1;const _e=W.getUniforms(),Me=y.uniforms;if(Re.useProgram(W.program)&&(ie=!0,te=!0,be=!0),oe.id!==w&&(w=oe.id,te=!0),ie||S!==P){Re.buffers.depth.getReversed()?(q.copy(P.projectionMatrix),Jm(q),Qm(q),_e.setValue(D,"projectionMatrix",q)):_e.setValue(D,"projectionMatrix",P.projectionMatrix),_e.setValue(D,"viewMatrix",P.matrixWorldInverse);const mt=_e.map.cameraPosition;mt!==void 0&&mt.setValue(D,Te.setFromMatrixPosition(P.matrixWorld)),Ce.logarithmicDepthBuffer&&_e.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&_e.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,te=!0,be=!0)}if(K.isSkinnedMesh){_e.setOptional(D,K,"bindMatrix"),_e.setOptional(D,K,"bindMatrixInverse");const ot=K.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),_e.setValue(D,"boneTexture",ot.boneTexture,L))}K.isBatchedMesh&&(_e.setOptional(D,K,"batchingTexture"),_e.setValue(D,"batchingTexture",K._matricesTexture,L),_e.setOptional(D,K,"batchingIdTexture"),_e.setValue(D,"batchingIdTexture",K._indirectTexture,L),_e.setOptional(D,K,"batchingColorTexture"),K._colorsTexture!==null&&_e.setValue(D,"batchingColorTexture",K._colorsTexture,L));const rt=se.morphAttributes;if((rt.position!==void 0||rt.normal!==void 0||rt.color!==void 0)&&nt.update(K,se,W),(te||y.receiveShadow!==K.receiveShadow)&&(y.receiveShadow=K.receiveShadow,_e.setValue(D,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Me.envMap.value=qe,Me.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&$.environment!==null&&(Me.envMapIntensity.value=$.environmentIntensity),te&&(_e.setValue(D,"toneMappingExposure",_.toneMappingExposure),y.needsLights&&uc(Me,be),Ae&&oe.fog===!0&&Le.refreshFogUniforms(Me,Ae),Le.refreshMaterialUniforms(Me,oe,k,G,g.state.transmissionRenderTarget[P.id]),yl.upload(D,_a(y),Me,L)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(yl.upload(D,_a(y),Me,L),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&_e.setValue(D,"center",K.center),_e.setValue(D,"modelViewMatrix",K.modelViewMatrix),_e.setValue(D,"normalMatrix",K.normalMatrix),_e.setValue(D,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const ot=oe.uniformsGroups;for(let mt=0,xt=ot.length;mt<xt;mt++){const Wt=ot[mt];j.update(Wt,W),j.bind(Wt,W)}}return W}function uc(P,$){P.ambientLightColor.needsUpdate=$,P.lightProbe.needsUpdate=$,P.directionalLights.needsUpdate=$,P.directionalLightShadows.needsUpdate=$,P.pointLights.needsUpdate=$,P.pointLightShadows.needsUpdate=$,P.spotLights.needsUpdate=$,P.spotLightShadows.needsUpdate=$,P.rectAreaLights.needsUpdate=$,P.hemisphereLights.needsUpdate=$}function Ws(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,$,se){ke.get(P.texture).__webglTexture=$,ke.get(P.depthTexture).__webglTexture=se;const oe=ke.get(P);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=se===void 0,oe.__autoAllocateDepthBuffer||ge.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,$){const se=ke.get(P);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(P,$=0,se=0){A=P,b=$,E=se;let oe=!0,K=null,Ae=!1,Fe=!1;if(P){const qe=ke.get(P);if(qe.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(D.FRAMEBUFFER,null),oe=!1;else if(qe.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(qe.__hasExternalTextures)L.rebindTextures(P,ke.get(P.texture).__webglTexture,ke.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ye=P.depthTexture;if(qe.__boundDepthTexture!==Ye){if(Ye!==null&&ke.has(Ye)&&(P.width!==Ye.image.width||P.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const st=P.texture;(st.isData3DTexture||st.isDataArrayTexture||st.isCompressedArrayTexture)&&(Fe=!0);const ut=ke.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ut[$])?K=ut[$][se]:K=ut[$],Ae=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?K=ke.get(P).__webglMultisampledFramebuffer:Array.isArray(ut)?K=ut[se]:K=ut,I.copy(P.viewport),N.copy(P.scissor),z=P.scissorTest}else I.copy(Z).multiplyScalar(k).floor(),N.copy(he).multiplyScalar(k).floor(),z=X;if(Re.bindFramebuffer(D.FRAMEBUFFER,K)&&oe&&Re.drawBuffers(P,K),Re.viewport(I),Re.scissor(N),Re.setScissorTest(z),Ae){const qe=ke.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+$,qe.__webglTexture,se)}else if(Fe){const qe=ke.get(P.texture),st=$||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.__webglTexture,se||0,st)}w=-1},this.readRenderTargetPixels=function(P,$,se,oe,K,Ae,Fe){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Fe!==void 0&&(Xe=Xe[Fe]),Xe){Re.bindFramebuffer(D.FRAMEBUFFER,Xe);try{const qe=P.texture,st=qe.format,ut=qe.type;if(!Ce.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=P.width-oe&&se>=0&&se<=P.height-K&&D.readPixels($,se,oe,K,it.convert(st),it.convert(ut),Ae)}finally{const qe=A!==null?ke.get(A).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(P,$,se,oe,K,Ae,Fe){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ke.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Fe!==void 0&&(Xe=Xe[Fe]),Xe){const qe=P.texture,st=qe.format,ut=qe.type;if(!Ce.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=P.width-oe&&se>=0&&se<=P.height-K){Re.bindFramebuffer(D.FRAMEBUFFER,Xe);const Ye=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.bufferData(D.PIXEL_PACK_BUFFER,Ae.byteLength,D.STREAM_READ),D.readPixels($,se,oe,K,it.convert(st),it.convert(ut),0);const bt=A!==null?ke.get(A).__webglFramebuffer:null;Re.bindFramebuffer(D.FRAMEBUFFER,bt);const Nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Zm(D,Nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ye),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ae),D.deleteBuffer(Ye),D.deleteSync(Nt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,$=null,se=0){P.isTexture!==!0&&(Uo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,P=arguments[1]);const oe=Math.pow(2,-se),K=Math.floor(P.image.width*oe),Ae=Math.floor(P.image.height*oe),Fe=$!==null?$.x:0,Xe=$!==null?$.y:0;L.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,se,0,0,Fe,Xe,K,Ae),Re.unbindTexture()},this.copyTextureToTexture=function(P,$,se=null,oe=null,K=0){P.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,P=arguments[1],$=arguments[2],K=arguments[3]||0,se=null);let Ae,Fe,Xe,qe,st,ut,Ye,bt,Nt;const Vt=P.isCompressedTexture?P.mipmaps[K]:P.image;se!==null?(Ae=se.max.x-se.min.x,Fe=se.max.y-se.min.y,Xe=se.isBox3?se.max.z-se.min.z:1,qe=se.min.x,st=se.min.y,ut=se.isBox3?se.min.z:0):(Ae=Vt.width,Fe=Vt.height,Xe=Vt.depth||1,qe=0,st=0,ut=0),oe!==null?(Ye=oe.x,bt=oe.y,Nt=oe.z):(Ye=0,bt=0,Nt=0);const Sn=it.convert($.format),At=it.convert($.type);let y;$.isData3DTexture?(L.setTexture3D($,0),y=D.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(L.setTexture2DArray($,0),y=D.TEXTURE_2D_ARRAY):(L.setTexture2D($,0),y=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,$.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,$.unpackAlignment);const V=D.getParameter(D.UNPACK_ROW_LENGTH),Y=D.getParameter(D.UNPACK_IMAGE_HEIGHT),W=D.getParameter(D.UNPACK_SKIP_PIXELS),ie=D.getParameter(D.UNPACK_SKIP_ROWS),te=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Vt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Vt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,st),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ut);const be=P.isDataArrayTexture||P.isData3DTexture,_e=$.isDataArrayTexture||$.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Me=ke.get(P),rt=ke.get($),ot=ke.get(Me.__renderTarget),mt=ke.get(rt.__renderTarget);Re.bindFramebuffer(D.READ_FRAMEBUFFER,ot.__webglFramebuffer),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let xt=0;xt<Xe;xt++)be&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(P).__webglTexture,K,ut+xt),P.isDepthTexture?(_e&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get($).__webglTexture,K,Nt+xt),D.blitFramebuffer(qe,st,Ae,Fe,Ye,bt,Ae,Fe,D.DEPTH_BUFFER_BIT,D.NEAREST)):_e?D.copyTexSubImage3D(y,K,Ye,bt,Nt+xt,qe,st,Ae,Fe):D.copyTexSubImage2D(y,K,Ye,bt,Nt+xt,qe,st,Ae,Fe);Re.bindFramebuffer(D.READ_FRAMEBUFFER,null),Re.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _e?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(y,K,Ye,bt,Nt,Ae,Fe,Xe,Sn,At,Vt.data):$.isCompressedArrayTexture?D.compressedTexSubImage3D(y,K,Ye,bt,Nt,Ae,Fe,Xe,Sn,Vt.data):D.texSubImage3D(y,K,Ye,bt,Nt,Ae,Fe,Xe,Sn,At,Vt):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,K,Ye,bt,Ae,Fe,Sn,At,Vt.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,K,Ye,bt,Vt.width,Vt.height,Sn,Vt.data):D.texSubImage2D(D.TEXTURE_2D,K,Ye,bt,Ae,Fe,Sn,At,Vt);D.pixelStorei(D.UNPACK_ROW_LENGTH,V),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Y),D.pixelStorei(D.UNPACK_SKIP_PIXELS,W),D.pixelStorei(D.UNPACK_SKIP_ROWS,ie),D.pixelStorei(D.UNPACK_SKIP_IMAGES,te),K===0&&$.generateMipmaps&&D.generateMipmap(y),Re.unbindTexture()},this.copyTextureToTexture3D=function(P,$,se=null,oe=null,K=0){return P.isTexture!==!0&&(Uo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,oe=arguments[1]||null,P=arguments[2],$=arguments[3],K=arguments[4]||0),Uo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,$,se,oe,K)},this.initRenderTarget=function(P){ke.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),Re.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,Re.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return as}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}class Fu{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new Fu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class a0 extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class l0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Cn=new C;class na{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ct(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ha extends ai{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Pr;const Mo=new C,Lr=new C,Ir=new C,Dr=new fe,yo=new fe,c0=new Qe,Va=new C,So=new C,Ga=new C,Ed=new fe,Vc=new fe,Ad=new fe;class ql extends Gt{constructor(e=new ha){if(super(),this.isSprite=!0,this.type="Sprite",Pr===void 0){Pr=new Dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new l0(t,5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute("position",new na(n,3,0,!1)),Pr.setAttribute("uv",new na(n,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new fe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lr.setFromMatrixScale(this.matrixWorld),c0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lr.multiplyScalar(-Ir.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Wa(Va.set(-.5,-.5,0),Ir,o,Lr,i,r),Wa(So.set(.5,-.5,0),Ir,o,Lr,i,r),Wa(Ga.set(.5,.5,0),Ir,o,Lr,i,r),Ed.set(0,0),Vc.set(1,0),Ad.set(1,1);let a=e.ray.intersectTriangle(Va,So,Ga,!1,Mo);if(a===null&&(Wa(So.set(-.5,.5,0),Ir,o,Lr,i,r),Vc.set(0,1),a=e.ray.intersectTriangle(Va,Ga,So,!1,Mo),a===null))return;const l=e.ray.origin.distanceTo(Mo);l<e.near||l>e.far||t.push({distance:l,point:Mo.clone(),uv:si.getInterpolation(Mo,Va,So,Ga,Ed,Vc,Ad,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Wa(s,e,t,n,i,r){Dr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(yo.x=r*Dr.x-i*Dr.y,yo.y=i*Dr.x+r*Dr.y):yo.copy(Dr),s.copy(e),s.x+=yo.x,s.y+=yo.y,s.applyMatrix4(c0)}const Xa=new C,Rd=new C;class oM extends Gt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Xa.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(Xa);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){Xa.setFromMatrixPosition(e.matrixWorld),Rd.setFromMatrixPosition(this.matrixWorld);const n=Xa.distanceTo(Rd)/e.zoom;t[0].object.visible=!0;let i,r;for(i=1,r=t.length;i<r;i++){let o=t[i].distance;if(t[i].object.visible&&(o-=o*t[i].hysteresis),n>=o)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const o=n[i];t.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return t}}const Cd=new C,Pd=new Tt,Ld=new Tt,aM=new C,Id=new Qe,qa=new C,Gc=new Xi,Dd=new Qe,Wc=new Gl;class lM extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cf,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingBox.expandByPoint(qa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qa),this.boundingSphere.expandByPoint(qa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gc.copy(this.boundingSphere),Gc.applyMatrix4(i),e.ray.intersectsSphere(Gc)!==!1&&(Dd.copy(i).invert(),Wc.copy(e.ray).applyMatrix4(Dd),!(this.boundingBox!==null&&Wc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Tt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ym?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Pd.fromBufferAttribute(i.attributes.skinIndex,e),Ld.fromBufferAttribute(i.attributes.skinWeight,e),Cd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Ld.getComponent(r);if(o!==0){const a=Pd.getComponent(r);Id.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(aM.copy(Cd).applyMatrix4(Id),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class h0 extends Gt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yl extends on{constructor(e=null,t=1,n=1,i,r,o,a,l,c=_n,h=_n,f,u){super(null,o,a,l,c,h,i,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nd=new Qe,cM=new Qe;class Ou{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:cM;Nd.multiplyMatrices(a,t[r]),Nd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ou(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Yl(t,e,e,Zn,Ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new h0),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class ru extends Ct{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Nr=new Qe,Ud=new Qe,Ya=[],Fd=new Wi,hM=new Qe,bo=new ye,wo=new Xi;class oo extends ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ru(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,hM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Fd.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Fd)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),wo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(wo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),e.ray.intersectsSphere(wo)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Nr),Ud.multiplyMatrices(n,Nr),bo.matrixWorld=Ud,bo.raycast(e,Ya);for(let o=0,a=Ya.length;o<a;o++){const l=Ya[o];l.instanceId=r,l.object=this,t.push(l)}Ya.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ru(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yl(new Float32Array(i*this.count),i,this.count,Au,Ei));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class jl extends ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Pl=new C,Ll=new C,Od=new Qe,To=new Gl,ja=new Xi,Xc=new C,zd=new C;class zu extends Gt{constructor(e=new Dt,t=new jl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Pl.fromBufferAttribute(t,i-1),Ll.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Pl.distanceTo(Ll);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(i),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Od.copy(i).invert(),To.copy(e.ray).applyMatrix4(Od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=p,v=m-1;x<v;x+=c){const g=h.getX(x),d=h.getX(x+1),M=$a(this,e,To,l,g,d);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(m-1),v=h.getX(p),g=$a(this,e,To,l,x,v);g&&t.push(g)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=p,v=m-1;x<v;x+=c){const g=$a(this,e,To,l,x,x+1);g&&t.push(g)}if(this.isLineLoop){const x=$a(this,e,To,l,m-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $a(s,e,t,n,i,r){const o=s.geometry.attributes.position;if(Pl.fromBufferAttribute(o,i),Ll.fromBufferAttribute(o,r),t.distanceSqToSegment(Pl,Ll,Xc,zd)>n)return;Xc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Xc);if(!(l<e.near||l>e.far))return{distance:l,point:zd.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Bd=new C,kd=new C;class Bu extends zu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Bd.fromBufferAttribute(t,i),kd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bd.distanceTo(kd);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uM extends zu{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class ku extends ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Hd=new Qe,ou=new Gl,Ka=new Xi,Za=new C;class ua extends Gt{constructor(e=new Dt,t=new ku){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(i),Ka.radius+=r,e.ray.intersectsSphere(Ka)===!1)return;Hd.copy(i).invert(),ou.copy(e.ray).applyMatrix4(Hd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=u,x=p;m<x;m++){const v=c.getX(m);Za.fromBufferAttribute(f,v),Vd(Za,v,l,i,e,t,this)}}else{const u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=u,x=p;m<x;m++)Za.fromBufferAttribute(f,m),Vd(Za,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vd(s,e,t,n,i,r,o){const a=ou.distanceSqToPoint(s);if(a<t){const l=new C;ou.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class tn extends on{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new fe:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,i=[],r=[],o=[],a=new C,l=new Qe;for(let p=0;p<=e;p++){const m=p/e;i[p]=this.getTangentAt(m,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(rn(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(rn(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Hu extends qi{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class fM extends Hu{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Vu(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,i(o,a,u,p)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const Ja=new C,qc=new Vu,Yc=new Vu,jc=new Vu;class Ci extends qi{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(Ja.subVectors(i[0],i[1]).add(i[0]),c=Ja);const f=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ja.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ja),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),qc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,v),Yc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,v),jc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,v)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Yc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),jc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(qc.calc(l),Yc.calc(l),jc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function dM(s,e){const t=1-s;return t*t*e}function pM(s,e){return 2*(1-s)*s*e}function mM(s,e){return s*s*e}function Xo(s,e,t,n){return dM(s,e)+pM(s,t)+mM(s,n)}function gM(s,e){const t=1-s;return t*t*t*e}function vM(s,e){const t=1-s;return 3*t*t*s*e}function xM(s,e){return 3*(1-s)*s*s*e}function _M(s,e){return s*s*s*e}function qo(s,e,t,n,i){return gM(s,e)+vM(s,t)+xM(s,n)+_M(s,i)}class u0 extends qi{constructor(e=new fe,t=new fe,n=new fe,i=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new fe){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class MM extends qi{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(qo(e,i.x,r.x,o.x,a.x),qo(e,i.y,r.y,o.y,a.y),qo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class f0 extends qi{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yM extends qi{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class d0 extends qi{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,i.x,r.x,o.x),Xo(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p0 extends qi{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Xo(e,i.x,r.x,o.x),Xo(e,i.y,r.y,o.y),Xo(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class m0 extends qi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Gd(a,l.x,c.x,h.x,f.x),Gd(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new fe().fromArray(i))}return this}}var Il=Object.freeze({__proto__:null,ArcCurve:fM,CatmullRomCurve3:Ci,CubicBezierCurve:u0,CubicBezierCurve3:MM,EllipseCurve:Hu,LineCurve:f0,LineCurve3:yM,QuadraticBezierCurve:d0,QuadraticBezierCurve3:p0,SplineCurve:m0});class SM extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Il[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Il[i.type]().fromJSON(i))}return this}}class au extends SM{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new f0(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new d0(this.currentPoint.clone(),new fe(e,t),new fe(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new u0(this.currentPoint.clone(),new fe(e,t),new fe(n,i),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new m0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new Hu(e,t,n,i,r,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Gu extends Dt{constructor(e=[new fe(0,-.5),new fe(.5,0),new fe(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=rn(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],h=1/t,f=new C,u=new fe,p=new C,m=new C,x=new C;let v=0,g=0;for(let d=0;d<=e.length-1;d++)switch(d){case 0:v=e[d+1].x-e[d].x,g=e[d+1].y-e[d].y,p.x=g*1,p.y=-v,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[d+1].x-e[d].x,g=e[d+1].y-e[d].y,p.x=g*1,p.y=-v,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let d=0;d<=t;d++){const M=n+d*h*i,_=Math.sin(M),R=Math.cos(M);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*_,f.y=e[b].y,f.z=e[b].x*R,o.push(f.x,f.y,f.z),u.x=d/t,u.y=b/(e.length-1),a.push(u.x,u.y);const E=l[3*b+0]*_,A=l[3*b+1],w=l[3*b+0]*R;c.push(E,A,w)}}for(let d=0;d<t;d++)for(let M=0;M<e.length-1;M++){const _=M+d*e.length,R=_,b=_+e.length,E=_+e.length+1,A=_+1;r.push(R,b,A),r.push(E,A,b)}this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("uv",new ht(a,2)),this.setAttribute("normal",new ht(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gu(e.points,e.segments,e.phiStart,e.phiLength)}}class Os extends Gu{constructor(e=1,t=1,n=4,i=8){const r=new au;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Os(e.radius,e.length,e.capSegments,e.radialSegments)}}class Wu extends Dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new C,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const p=n+f/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(a,3)),this.setAttribute("uv",new ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vn extends Dt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],u=[],p=[];let m=0;const x=[],v=n/2;let g=0;d(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(p,2));function d(){const _=new C,R=new C;let b=0;const E=(t-e)/n;for(let A=0;A<=r;A++){const w=[],S=A/r,I=S*(t-e)+e;for(let N=0;N<=i;N++){const z=N/i,B=z*l+a,O=Math.sin(B),F=Math.cos(B);R.x=I*O,R.y=-S*n+v,R.z=I*F,f.push(R.x,R.y,R.z),_.set(O,E,F).normalize(),u.push(_.x,_.y,_.z),p.push(z,1-S),w.push(m++)}x.push(w)}for(let A=0;A<i;A++)for(let w=0;w<r;w++){const S=x[w][A],I=x[w+1][A],N=x[w+1][A+1],z=x[w][A+1];(e>0||w!==0)&&(h.push(S,I,z),b+=3),(t>0||w!==r-1)&&(h.push(I,N,z),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){const R=m,b=new fe,E=new C;let A=0;const w=_===!0?e:t,S=_===!0?1:-1;for(let N=1;N<=i;N++)f.push(0,v*S,0),u.push(0,S,0),p.push(.5,.5),m++;const I=m;for(let N=0;N<=i;N++){const B=N/i*l+a,O=Math.cos(B),F=Math.sin(B);E.x=w*F,E.y=v*S,E.z=w*O,f.push(E.x,E.y,E.z),u.push(0,S,0),b.x=O*.5+.5,b.y=F*.5*S+.5,p.push(b.x,b.y),m++}for(let N=0;N<i;N++){const z=R+N,B=I+N;_===!0?h.push(B,B+1,z):h.push(B+1,B,z),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ao extends Vn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ao(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xu extends Dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(d){const M=new C,_=new C,R=new C;for(let b=0;b<t.length;b+=3)p(t[b+0],M),p(t[b+1],_),p(t[b+2],R),l(M,_,R,d)}function l(d,M,_,R){const b=R+1,E=[];for(let A=0;A<=b;A++){E[A]=[];const w=d.clone().lerp(_,A/b),S=M.clone().lerp(_,A/b),I=b-A;for(let N=0;N<=I;N++)N===0&&A===b?E[A][N]=w:E[A][N]=w.clone().lerp(S,N/I)}for(let A=0;A<b;A++)for(let w=0;w<2*(b-A)-1;w++){const S=Math.floor(w/2);w%2===0?(u(E[A][S+1]),u(E[A+1][S]),u(E[A][S])):(u(E[A][S+1]),u(E[A+1][S+1]),u(E[A+1][S]))}}function c(d){const M=new C;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(d),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const d=new C;for(let M=0;M<r.length;M+=3){d.x=r[M+0],d.y=r[M+1],d.z=r[M+2];const _=v(d)/2/Math.PI+.5,R=g(d)/Math.PI+.5;o.push(_,1-R)}m(),f()}function f(){for(let d=0;d<o.length;d+=6){const M=o[d+0],_=o[d+2],R=o[d+4],b=Math.max(M,_,R),E=Math.min(M,_,R);b>.9&&E<.1&&(M<.2&&(o[d+0]+=1),_<.2&&(o[d+2]+=1),R<.2&&(o[d+4]+=1))}}function u(d){r.push(d.x,d.y,d.z)}function p(d,M){const _=d*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function m(){const d=new C,M=new C,_=new C,R=new C,b=new fe,E=new fe,A=new fe;for(let w=0,S=0;w<r.length;w+=9,S+=6){d.set(r[w+0],r[w+1],r[w+2]),M.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),b.set(o[S+0],o[S+1]),E.set(o[S+2],o[S+3]),A.set(o[S+4],o[S+5]),R.copy(d).add(M).add(_).divideScalar(3);const I=v(R);x(b,S+0,d,I),x(E,S+2,M,I),x(A,S+4,_,I)}}function x(d,M,_,R){R<0&&d.x===1&&(o[M]=d.x-1),_.x===0&&_.z===0&&(o[M]=R/2/Math.PI+.5)}function v(d){return Math.atan2(d.z,-d.x)}function g(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xu(e.vertices,e.indices,e.radius,e.details)}}class fa extends au{constructor(e){super(e),this.uuid=oi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new au().fromJSON(i))}return this}}const bM={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=g0(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,f,u,p;if(n&&(r=RM(s,e,r,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let m=t;m<i;m+=t)f=s[m],u=s[m+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return ia(r,o,t,a,l,p,0),o}};function g0(s,e,t,n,i){let r,o;if(i===BM(s,e,t,n)>0)for(r=e;r<t;r+=n)o=Wd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=Wd(r,s[r],s[r+1],o);return o&&$l(o,o.next)&&(ra(o),o=o.next),o}function fr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&($l(t,t.next)||jt(t.prev,t,t.next)===0)){if(ra(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ia(s,e,t,n,i,r,o){if(!s)return;!o&&r&&DM(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?TM(s,n,i,r):wM(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ra(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=EM(fr(s),e,t),ia(s,e,t,n,i,r,2)):o===2&&AM(s,e,t,n,i,r):ia(fr(s),e,t,n,i,r,1);break}}}function wM(s){const e=s.prev,t=s,n=s.next;if(jt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<l?a<c?a:c:l<c?l:c,u=i>r?i>o?i:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&zr(i,a,r,l,o,c,m.x,m.y)&&jt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function TM(s,e,t,n){const i=s.prev,r=s,o=s.next;if(jt(i,r,o)>=0)return!1;const a=i.x,l=r.x,c=o.x,h=i.y,f=r.y,u=o.y,p=a<l?a<c?a:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,v=h>f?h>u?h:u:f>u?f:u,g=lu(p,m,e,t,n),d=lu(x,v,e,t,n);let M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=d;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=v&&M!==i&&M!==o&&zr(a,h,l,f,c,u,M.x,M.y)&&jt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=v&&_!==i&&_!==o&&zr(a,h,l,f,c,u,_.x,_.y)&&jt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=v&&M!==i&&M!==o&&zr(a,h,l,f,c,u,M.x,M.y)&&jt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=d;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=v&&_!==i&&_!==o&&zr(a,h,l,f,c,u,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function EM(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!$l(i,r)&&v0(i,n,n.next,r)&&sa(i,r)&&sa(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ra(n),ra(n.next),n=s=r),n=n.next}while(n!==s);return fr(n)}function AM(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&FM(o,a)){let l=x0(o,a);o=fr(o,o.next),l=fr(l,l.next),ia(o,e,t,n,i,r,0),ia(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function RM(s,e,t,n){const i=[];let r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=g0(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(UM(c));for(i.sort(CM),r=0;r<i.length;r++)t=PM(i[r],t);return t}function CM(s,e){return s.x-e.x}function PM(s,e){const t=LM(s,e);if(!t)return e;const n=x0(t,s);return fr(n,n.next),fr(t,t.next)}function LM(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const u=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,f;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&zr(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(f=Math.abs(o-t.y)/(r-t.x),sa(t,s)&&(f<h||f===h&&(t.x>i.x||t.x===i.x&&IM(i,t)))&&(i=t,h=f)),t=t.next;while(t!==a);return i}function IM(s,e){return jt(s.prev,s,e.prev)<0&&jt(e.next,s,s.next)<0}function DM(s,e,t,n){let i=s;do i.z===0&&(i.z=lu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,NM(i)}function NM(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function lu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function UM(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function zr(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function FM(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!OM(s,e)&&(sa(s,e)&&sa(e,s)&&zM(s,e)&&(jt(s.prev,s,e.prev)||jt(s,e.prev,e))||$l(s,e)&&jt(s.prev,s,s.next)>0&&jt(e.prev,e,e.next)>0)}function jt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function $l(s,e){return s.x===e.x&&s.y===e.y}function v0(s,e,t,n){const i=el(jt(s,e,t)),r=el(jt(s,e,n)),o=el(jt(t,n,s)),a=el(jt(t,n,e));return!!(i!==r&&o!==a||i===0&&Qa(s,t,e)||r===0&&Qa(s,n,e)||o===0&&Qa(t,s,n)||a===0&&Qa(t,e,n))}function Qa(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function el(s){return s>0?1:s<0?-1:0}function OM(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&v0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function sa(s,e){return jt(s.prev,s,s.next)<0?jt(s,e,s.next)>=0&&jt(s,s.prev,e)>=0:jt(s,e,s.prev)<0||jt(s,s.next,e)<0}function zM(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function x0(s,e){const t=new cu(s.i,s.x,s.y),n=new cu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wd(s,e,t,n){const i=new cu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ra(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function cu(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function BM(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Ps{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Ps.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];Xd(e),qd(n,e);let o=e.length;t.forEach(Xd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,qd(n,t[l]);const a=bM.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Xd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function qd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Kl extends Dt{constructor(e=new fa([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new ht(i,3)),this.setAttribute("uv",new ht(r,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,d=t.UVGenerator!==void 0?t.UVGenerator:kM;let M,_=!1,R,b,E,A;g&&(M=g.getSpacedPoints(h),_=!0,u=!1,R=g.computeFrenetFrames(h,!1),b=new C,E=new C,A=new C),u||(v=0,p=0,m=0,x=0);const w=a.extractPoints(c);let S=w.shape;const I=w.holes;if(!Ps.isClockWise(S)){S=S.reverse();for(let ce=0,ve=I.length;ce<ve;ce++){const D=I[ce];Ps.isClockWise(D)&&(I[ce]=D.reverse())}}const z=Ps.triangulateShape(S,I),B=S;for(let ce=0,ve=I.length;ce<ve;ce++){const D=I[ce];S=S.concat(D)}function O(ce,ve,D){return ve||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ve,D)}const F=S.length,G=z.length;function k(ce,ve,D){let Ne,ge,Ce;const Re=ce.x-ve.x,We=ce.y-ve.y,ke=D.x-ce.x,L=D.y-ce.y,T=Re*Re+We*We,ee=Re*L-We*ke;if(Math.abs(ee)>Number.EPSILON){const ue=Math.sqrt(T),de=Math.sqrt(ke*ke+L*L),le=ve.x-We/ue,Ve=ve.y+Re/ue,Le=D.x-L/de,De=D.y+ke/de,at=((Le-le)*L-(De-Ve)*ke)/(Re*L-We*ke);Ne=le+Re*at-ce.x,ge=Ve+We*at-ce.y;const xe=Ne*Ne+ge*ge;if(xe<=2)return new fe(Ne,ge);Ce=Math.sqrt(xe/2)}else{let ue=!1;Re>Number.EPSILON?ke>Number.EPSILON&&(ue=!0):Re<-Number.EPSILON?ke<-Number.EPSILON&&(ue=!0):Math.sign(We)===Math.sign(L)&&(ue=!0),ue?(Ne=-We,ge=Re,Ce=Math.sqrt(T)):(Ne=Re,ge=We,Ce=Math.sqrt(T/2))}return new fe(Ne/Ce,ge/Ce)}const Q=[];for(let ce=0,ve=B.length,D=ve-1,Ne=ce+1;ce<ve;ce++,D++,Ne++)D===ve&&(D=0),Ne===ve&&(Ne=0),Q[ce]=k(B[ce],B[D],B[Ne]);const H=[];let Z,he=Q.concat();for(let ce=0,ve=I.length;ce<ve;ce++){const D=I[ce];Z=[];for(let Ne=0,ge=D.length,Ce=ge-1,Re=Ne+1;Ne<ge;Ne++,Ce++,Re++)Ce===ge&&(Ce=0),Re===ge&&(Re=0),Z[Ne]=k(D[Ne],D[Ce],D[Re]);H.push(Z),he=he.concat(Z)}for(let ce=0;ce<v;ce++){const ve=ce/v,D=p*Math.cos(ve*Math.PI/2),Ne=m*Math.sin(ve*Math.PI/2)+x;for(let ge=0,Ce=B.length;ge<Ce;ge++){const Re=O(B[ge],Q[ge],Ne);q(Re.x,Re.y,-D)}for(let ge=0,Ce=I.length;ge<Ce;ge++){const Re=I[ge];Z=H[ge];for(let We=0,ke=Re.length;We<ke;We++){const L=O(Re[We],Z[We],Ne);q(L.x,L.y,-D)}}}const X=m+x;for(let ce=0;ce<F;ce++){const ve=u?O(S[ce],he[ce],X):S[ce];_?(E.copy(R.normals[0]).multiplyScalar(ve.x),b.copy(R.binormals[0]).multiplyScalar(ve.y),A.copy(M[0]).add(E).add(b),q(A.x,A.y,A.z)):q(ve.x,ve.y,0)}for(let ce=1;ce<=h;ce++)for(let ve=0;ve<F;ve++){const D=u?O(S[ve],he[ve],X):S[ve];_?(E.copy(R.normals[ce]).multiplyScalar(D.x),b.copy(R.binormals[ce]).multiplyScalar(D.y),A.copy(M[ce]).add(E).add(b),q(A.x,A.y,A.z)):q(D.x,D.y,f/h*ce)}for(let ce=v-1;ce>=0;ce--){const ve=ce/v,D=p*Math.cos(ve*Math.PI/2),Ne=m*Math.sin(ve*Math.PI/2)+x;for(let ge=0,Ce=B.length;ge<Ce;ge++){const Re=O(B[ge],Q[ge],Ne);q(Re.x,Re.y,f+D)}for(let ge=0,Ce=I.length;ge<Ce;ge++){const Re=I[ge];Z=H[ge];for(let We=0,ke=Re.length;We<ke;We++){const L=O(Re[We],Z[We],Ne);_?q(L.x,L.y+M[h-1].y,M[h-1].x+D):q(L.x,L.y,f+D)}}}U(),J();function U(){const ce=i.length/3;if(u){let ve=0,D=F*ve;for(let Ne=0;Ne<G;Ne++){const ge=z[Ne];ne(ge[2]+D,ge[1]+D,ge[0]+D)}ve=h+v*2,D=F*ve;for(let Ne=0;Ne<G;Ne++){const ge=z[Ne];ne(ge[0]+D,ge[1]+D,ge[2]+D)}}else{for(let ve=0;ve<G;ve++){const D=z[ve];ne(D[2],D[1],D[0])}for(let ve=0;ve<G;ve++){const D=z[ve];ne(D[0]+F*h,D[1]+F*h,D[2]+F*h)}}n.addGroup(ce,i.length/3-ce,0)}function J(){const ce=i.length/3;let ve=0;re(B,ve),ve+=B.length;for(let D=0,Ne=I.length;D<Ne;D++){const ge=I[D];re(ge,ve),ve+=ge.length}n.addGroup(ce,i.length/3-ce,1)}function re(ce,ve){let D=ce.length;for(;--D>=0;){const Ne=D;let ge=D-1;ge<0&&(ge=ce.length-1);for(let Ce=0,Re=h+v*2;Ce<Re;Ce++){const We=F*Ce,ke=F*(Ce+1),L=ve+Ne+We,T=ve+ge+We,ee=ve+ge+ke,ue=ve+Ne+ke;Te(L,T,ee,ue)}}}function q(ce,ve,D){l.push(ce),l.push(ve),l.push(D)}function ne(ce,ve,D){Ue(ce),Ue(ve),Ue(D);const Ne=i.length/3,ge=d.generateTopUV(n,i,Ne-3,Ne-2,Ne-1);et(ge[0]),et(ge[1]),et(ge[2])}function Te(ce,ve,D,Ne){Ue(ce),Ue(ve),Ue(Ne),Ue(ve),Ue(D),Ue(Ne);const ge=i.length/3,Ce=d.generateSideWallUV(n,i,ge-6,ge-3,ge-2,ge-1);et(Ce[0]),et(Ce[1]),et(Ce[3]),et(Ce[1]),et(Ce[2]),et(Ce[3])}function Ue(ce){i.push(l[ce*3+0]),i.push(l[ce*3+1]),i.push(l[ce*3+2])}function et(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return HM(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Il[i.type]().fromJSON(i)),new Kl(n,e.options)}}const kM={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],p=e[i*3+1],m=e[i*3+2],x=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-f),new fe(u,1-m),new fe(x,1-g)]:[new fe(a,1-l),new fe(h,1-f),new fe(p,1-m),new fe(v,1-g)]}};function HM(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class qu extends Xu{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qu(e.radius,e.detail)}}class Yu extends Dt{constructor(e=new fa([new fe(0,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ht(i,3)),this.setAttribute("normal",new ht(r,3)),this.setAttribute("uv",new ht(o,2));function c(h){const f=i.length/3,u=h.extractPoints(t);let p=u.shape;const m=u.holes;Ps.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,g=m.length;v<g;v++){const d=m[v];Ps.isClockWise(d)===!0&&(m[v]=d.reverse())}const x=Ps.triangulateShape(p,m);for(let v=0,g=m.length;v<g;v++){const d=m[v];p=p.concat(d)}for(let v=0,g=p.length;v<g;v++){const d=p[v];i.push(d.x,d.y,0),r.push(0,0,1),o.push(d.x,d.y)}for(let v=0,g=x.length;v<g;v++){const d=x[v],M=d[0]+f,_=d[1]+f,R=d[2]+f;n.push(M,_,R),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return VM(t,e)}static fromJSON(e,t){const n=[];for(let i=0,r=e.shapes.length;i<r;i++){const o=t[e.shapes[i]];n.push(o)}return new Yu(n,e.curveSegments)}}function VM(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class yn extends Dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new C,u=new C,p=[],m=[],x=[],v=[];for(let g=0;g<=n;g++){const d=[],M=g/n;let _=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){const b=R/t;f.x=-e*Math.cos(i+b*r)*Math.sin(o+M*a),f.y=e*Math.cos(o+M*a),f.z=e*Math.sin(i+b*r)*Math.sin(o+M*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),v.push(b+_,1-M),d.push(c++)}h.push(d)}for(let g=0;g<n;g++)for(let d=0;d<t;d++){const M=h[g][d+1],_=h[g][d],R=h[g+1][d],b=h[g+1][d+1];(g!==0||o>0)&&p.push(M,_,b),(g!==n-1||l<Math.PI)&&p.push(_,R,b)}this.setIndex(p),this.setAttribute("position",new ht(m,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class hs extends Dt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],h=new C,f=new C,u=new C;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){const x=m/i*r,v=p/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(x),f.y=(e+t*Math.cos(v))*Math.sin(x),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){const x=(i+1)*p+m-1,v=(i+1)*(p-1)+m-1,g=(i+1)*(p-1)+m,d=(i+1)*p+m;o.push(x,v,d),o.push(v,g,d)}this.setIndex(o),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ci extends Dt{constructor(e=new p0(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new C,l=new C,c=new fe;let h=new C;const f=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(p,2));function x(){for(let M=0;M<t;M++)v(M);v(r===!1?t:0),d(),g()}function v(M){h=e.getPointAt(M/t,h);const _=o.normals[M],R=o.binormals[M];for(let b=0;b<=i;b++){const E=b/i*Math.PI*2,A=Math.sin(E),w=-Math.cos(E);l.x=w*_.x+A*R.x,l.y=w*_.y+A*R.y,l.z=w*_.z+A*R.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let _=1;_<=i;_++){const R=(i+1)*(M-1)+(_-1),b=(i+1)*M+(_-1),E=(i+1)*M+_,A=(i+1)*(M-1)+_;m.push(R,b,A),m.push(b,E,A)}}function d(){for(let M=0;M<=t;M++)for(let _=0;_<=i;_++)c.x=M/t,c.y=_/i,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ci(new Il[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class GM extends Bt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class $e extends ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Yt extends $e{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class WM extends ai{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function tl(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function XM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function qM(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Yd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function _0(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class da{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class YM extends da{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pf,endingEnd:Pf}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lf:r=e,a=2*t-n;break;case If:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:o=e,l=2*n-t;break;case If:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(i-t),x=m*m,v=x*m,g=-u*v+2*u*x-u*m,d=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*m+1,M=(-1-p)*v+(1.5+p)*x+.5*m,_=p*v-p*x;for(let R=0;R!==a;++R)r[R]=g*o[h+R]+d*o[c+R]+M*o[l+R]+_*o[f+R];return r}}class jM extends da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}}class $M extends da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Yi{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=tl(t,this.TimeBufferType),this.values=tl(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:tl(e.times,Array),values:tl(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $M(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jM(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new YM(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case ea:t=this.InterpolantFactoryMethodLinear;break;case pc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&XM(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===pc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){const x=t[f+m];if(x!==t[u+m]||x!==t[p+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const f=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=ea;class lo extends Yi{constructor(e,t,n){super(e,t,n)}}lo.prototype.ValueTypeName="bool";lo.prototype.ValueBufferType=Array;lo.prototype.DefaultInterpolation=Qo;lo.prototype.InterpolantFactoryMethodLinear=void 0;lo.prototype.InterpolantFactoryMethodSmooth=void 0;class M0 extends Yi{}M0.prototype.ValueTypeName="color";class eo extends Yi{}eo.prototype.ValueTypeName="number";class KM extends da{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)ui.slerpFlat(r,0,o,c-a,o,c,l);return r}}class to extends Yi{InterpolantFactoryMethodLinear(e){return new KM(this.times,this.values,this.getValueSize(),e)}}to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;class co extends Yi{constructor(e,t,n){super(e,t,n)}}co.prototype.ValueTypeName="string";co.prototype.ValueBufferType=Array;co.prototype.DefaultInterpolation=Qo;co.prototype.InterpolantFactoryMethodLinear=void 0;co.prototype.InterpolantFactoryMethodSmooth=void 0;class no extends Yi{}no.prototype.ValueTypeName="vector";class ZM{constructor(e="",t=-1,n=[],i=Sm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=oi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(QM(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Yi.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const h=qM(l);l=Yd(l,1,h),c=Yd(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new eo(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(r);if(h&&h.length>1){const f=h[1];let u=i[f];u||(i[f]=u=[]),u.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,p,m,x){if(p.length!==0){const v=[],g=[];_0(p,v,g,m),v.length!==0&&x.push(new f(u,v,g))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let f=0;f<c.length;f++){const u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)p[u[m].morphTargets[x]]=-1;for(const x in p){const v=[],g=[];for(let d=0;d!==u[m].morphTargets.length;++d){const M=u[m];v.push(M.time),g.push(M.morphTarget===x?1:0)}i.push(new eo(".morphTargetInfluence["+x+"]",v,g))}l=p.length*o}else{const p=".bones["+t[f].name+"]";n(no,p+".position",u,"pos",i),n(to,p+".quaternion",u,"rot",i),n(no,p+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function JM(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return eo;case"vector":case"vector2":case"vector3":case"vector4":return no;case"color":return M0;case"quaternion":return to;case"bool":case"boolean":return lo;case"string":return co}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function QM(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=JM(s.type);if(s.times===void 0){const t=[],n=[];_0(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Rs={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class ey{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}}const ty=new ey;class ho{constructor(e){this.manager=e!==void 0?e:ty,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ho.DEFAULT_MATERIAL_NAME="__DEFAULT";const ns={};class ny extends Error{constructor(e,t){super(e),this.response=t}}class y0 extends ho{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Rs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ns[e]!==void 0){ns[e].push({onLoad:t,onProgress:n,onError:i});return}ns[e]=[],ns[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ns[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,m=p!==0;let x=0;const v=new ReadableStream({start(g){d();function d(){f.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let b=0,E=h.length;b<E;b++){const A=h[b];A.onProgress&&A.onProgress(R)}g.enqueue(_),d()}},M=>{g.error(M)})}}});return new Response(v)}else throw new ny(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{Rs.add(e,c);const h=ns[e];delete ns[e];for(let f=0,u=h.length;f<u;f++){const p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=ns[e];if(h===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let f=0,u=h.length;f<u;f++){const p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class iy extends ho{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Rs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=ta("img");function l(){h(),Rs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(f){h(),i&&i(f),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class sy extends ho{constructor(e){super(e)}load(e,t,n,i){const r=new on,o=new iy(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Zl extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class ry extends Zl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $c=new Qe,jd=new C,$d=new C;class ju{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Du,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(jd),$d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($d),t.updateMatrixWorld(),$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($c),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($c)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class oy extends ju{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Jr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class S0 extends Zl{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new oy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Kd=new Qe,Eo=new C,Kc=new C;class ay extends ju{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Eo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eo),Kc.copy(n.position),Kc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kc),n.updateMatrixWorld(),i.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd)}}class pa extends Zl{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ay}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ly extends ju{constructor(){super(new Wl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class b0 extends Zl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new ly}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yo{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class cy extends ho{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Rs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Rs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Rs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Rs.add(e,l),r.manager.itemStart(e)}}class w0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Zd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Zd(){return performance.now()}const $u="\\[\\]\\.:\\/",hy=new RegExp("["+$u+"]","g"),Ku="[^"+$u+"]",uy="[^"+$u.replace("\\.","")+"]",fy=/((?:WC+[\/:])*)/.source.replace("WC",Ku),dy=/(WCOD+)?/.source.replace("WCOD",uy),py=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),my=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),gy=new RegExp("^"+fy+dy+py+my+"$"),vy=["material","materials","bones","map"];class xy{constructor(e,t,n){const i=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class zt{constructor(e,t,n){this.path=t,this.parsedPath=n||zt.parseTrackName(t),this.node=zt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new zt.Composite(e,t,n):new zt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hy,"")}static parseTrackName(e){const t=gy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);vy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=zt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}zt.Composite=xy;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Su);class Jl extends ye{constructor(){const e=Jl.SkyShader,t=new Bt({name:e.name,uniforms:Ti.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:xn,depthWrite:!1});super(new an(1,1,1),t),this.isSky=!0}}Jl.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};const jo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class dr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _y=new Wl(-1,1,1,-1,0,1);class My extends Dt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const yy=new My;class Ql{constructor(e){this._mesh=new ye(yy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_y)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Zu extends dr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ti.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ql(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Jd extends dr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}}class Sy extends dr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class by{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new fe);this._width=n.width,this._height=n.height,t=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zu(jo),this.copyPass.material.blending=gn,this.clock=new w0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,r=this.passes.length;i<r;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Jd!==void 0&&(o instanceof Jd?n=!0:o instanceof Sy&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new fe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class wy extends dr{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new we}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const Ty={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new we(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class io extends dr{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new fe(e.x,e.y):new fe(256,256),this.clearColor=new we(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bn(r,o,{type:Jn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new Bn(r,o,{type:Jn});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new Bn(r,o,{type:Jn});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}const a=Ty;this.highPassUniforms=Ti.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new fe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=jo;this.copyUniforms=Ti.clone(h.uniforms),this.blendMaterial=new Bt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:ri,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new we,this.oldClearAlpha=1,this.basic=new pn,this.fsQuad=new Ql(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new fe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=io.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Bt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new fe(.5,.5)},direction:{value:new fe(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}io.BlurDirectionX=new fe(1,0);io.BlurDirectionY=new fe(0,1);const Ey={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Ay extends dr{constructor(){super();const e=Ey;this.uniforms=Ti.clone(e.uniforms),this.material=new GM({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ql(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ep?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ap?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Cp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pp&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const nl={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Qe},cameraProjectionMatrixInverse:{value:new Qe},cameraWorldMatrix:{value:new Qe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},il={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Zc={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Ry(s=5){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=Cy(e),n=t.length,i=new Uint8Array(n*4);for(let o=0;o<n;++o){const a=t[o],l=2*Math.PI*a/n,c=new C(Math.cos(l),Math.sin(l),0).normalize();i[o*4]=(c.x*.5+.5)*255,i[o*4+1]=(c.y*.5+.5)*255,i[o*4+2]=127,i[o*4+3]=255}const r=new Yl(i,e,e);return r.wrapS=Mn,r.wrapT=Mn,r.needsUpdate=!0,r}function Cy(s){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0);let i=Math.floor(e/2),r=e-1;for(let o=1;o<=t;){if(i===-1&&r===e?(r=e-2,i=0):(r===e&&(r=0),i<0&&(i=e-1)),n[i*e+r]!==0){r-=2,i++;continue}else n[i*e+r]=o++;r++,i--}return n}const sl={defines:{SAMPLES:16,SAMPLE_VECTORS:T0(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new fe},cameraProjectionMatrixInverse:{value:new Qe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function T0(s,e,t){const n=Py(s,e,t);let i="vec3[SAMPLES](";for(let r=0;r<s;r++){const o=n[r];i+=`vec3(${o.x}, ${o.y}, ${o.z})${r<s-1?",":")"}`}return i}function Py(s,e,t){const n=[];for(let i=0;i<s;i++){const r=2*Math.PI*e*i/s,o=Math.pow(i/(s-1),t);n.push(new C(Math.cos(r),Math.sin(r),o))}return n}class Ly{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}noise(e,t){let n,i,r;const o=.5*(Math.sqrt(3)-1),a=(e+t)*o,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,p=c-f,m=e-u,x=t-p;let v,g;m>x?(v=1,g=0):(v=0,g=1);const d=m-v+h,M=x-g+h,_=m-1+2*h,R=x-1+2*h,b=l&255,E=c&255,A=this.perm[b+this.perm[E]]%12,w=this.perm[b+v+this.perm[E+g]]%12,S=this.perm[b+1+this.perm[E+1]]%12;let I=.5-m*m-x*x;I<0?n=0:(I*=I,n=I*I*this.dot(this.grad3[A],m,x));let N=.5-d*d-M*M;N<0?i=0:(N*=N,i=N*N*this.dot(this.grad3[w],d,M));let z=.5-_*_-R*R;return z<0?r=0:(z*=z,r=z*z*this.dot(this.grad3[S],_,R)),70*(n+i+r)}noise3d(e,t,n){let i,r,o,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),p=1/6,m=(h+f+u)*p,x=h-m,v=f-m,g=u-m,d=e-x,M=t-v,_=n-g;let R,b,E,A,w,S;d>=M?M>=_?(R=1,b=0,E=0,A=1,w=1,S=0):d>=_?(R=1,b=0,E=0,A=1,w=0,S=1):(R=0,b=0,E=1,A=1,w=0,S=1):M<_?(R=0,b=0,E=1,A=0,w=1,S=1):d<_?(R=0,b=1,E=0,A=0,w=1,S=1):(R=0,b=1,E=0,A=1,w=1,S=0);const I=d-R+p,N=M-b+p,z=_-E+p,B=d-A+2*p,O=M-w+2*p,F=_-S+2*p,G=d-1+3*p,k=M-1+3*p,Q=_-1+3*p,H=h&255,Z=f&255,he=u&255,X=this.perm[H+this.perm[Z+this.perm[he]]]%12,U=this.perm[H+R+this.perm[Z+b+this.perm[he+E]]]%12,J=this.perm[H+A+this.perm[Z+w+this.perm[he+S]]]%12,re=this.perm[H+1+this.perm[Z+1+this.perm[he+1]]]%12;let q=.6-d*d-M*M-_*_;q<0?i=0:(q*=q,i=q*q*this.dot3(this.grad3[X],d,M,_));let ne=.6-I*I-N*N-z*z;ne<0?r=0:(ne*=ne,r=ne*ne*this.dot3(this.grad3[U],I,N,z));let Te=.6-B*B-O*O-F*F;Te<0?o=0:(Te*=Te,o=Te*Te*this.dot3(this.grad3[J],B,O,F));let Ue=.6-G*G-k*k-Q*Q;return Ue<0?a=0:(Ue*=Ue,a=Ue*Ue*this.dot3(this.grad3[re],G,k,Q)),32*(i+r+o+a)}noise4d(e,t,n,i){const r=this.grad4,o=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,u,p,m;const x=(e+t+n+i)*l,v=Math.floor(e+x),g=Math.floor(t+x),d=Math.floor(n+x),M=Math.floor(i+x),_=(v+g+d+M)*c,R=v-_,b=g-_,E=d-_,A=M-_,w=e-R,S=t-b,I=n-E,N=i-A,z=w>S?32:0,B=w>I?16:0,O=S>I?8:0,F=w>N?4:0,G=S>N?2:0,k=I>N?1:0,Q=z+B+O+F+G+k,H=o[Q][0]>=3?1:0,Z=o[Q][1]>=3?1:0,he=o[Q][2]>=3?1:0,X=o[Q][3]>=3?1:0,U=o[Q][0]>=2?1:0,J=o[Q][1]>=2?1:0,re=o[Q][2]>=2?1:0,q=o[Q][3]>=2?1:0,ne=o[Q][0]>=1?1:0,Te=o[Q][1]>=1?1:0,Ue=o[Q][2]>=1?1:0,et=o[Q][3]>=1?1:0,ce=w-H+c,ve=S-Z+c,D=I-he+c,Ne=N-X+c,ge=w-U+2*c,Ce=S-J+2*c,Re=I-re+2*c,We=N-q+2*c,ke=w-ne+3*c,L=S-Te+3*c,T=I-Ue+3*c,ee=N-et+3*c,ue=w-1+4*c,de=S-1+4*c,le=I-1+4*c,Ve=N-1+4*c,Le=v&255,De=g&255,at=d&255,xe=M&255,Ge=a[Le+a[De+a[at+a[xe]]]]%32,Ke=a[Le+H+a[De+Z+a[at+he+a[xe+X]]]]%32,nt=a[Le+U+a[De+J+a[at+re+a[xe+q]]]]%32,Pe=a[Le+ne+a[De+Te+a[at+Ue+a[xe+et]]]]%32,ft=a[Le+1+a[De+1+a[at+1+a[xe+1]]]]%32;let it=.6-w*w-S*S-I*I-N*N;it<0?h=0:(it*=it,h=it*it*this.dot4(r[Ge],w,S,I,N));let St=.6-ce*ce-ve*ve-D*D-Ne*Ne;St<0?f=0:(St*=St,f=St*St*this.dot4(r[Ke],ce,ve,D,Ne));let j=.6-ge*ge-Ce*Ce-Re*Re-We*We;j<0?u=0:(j*=j,u=j*j*this.dot4(r[nt],ge,Ce,Re,We));let Ie=.6-ke*ke-L*L-T*T-ee*ee;Ie<0?p=0:(Ie*=Ie,p=Ie*Ie*this.dot4(r[Pe],ke,L,T,ee));let ae=.6-ue*ue-de*de-le*le-Ve*Ve;return ae<0?m=0:(ae*=ae,m=ae*ae*this.dot4(r[ft],ue,de,le,Ve)),27*(h+f+u+p+m)}}class Fi extends dr{constructor(e,t,n,i,r,o,a){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ry(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Bn(this.width,this.height,{type:Jn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Bt({defines:Object.assign({},nl.defines),uniforms:Ti.clone(nl.uniforms),vertexShader:nl.vertexShader,fragmentShader:nl.fragmentShader,blending:gn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new WM,this.normalMaterial.blending=gn,this.pdMaterial=new Bt({defines:Object.assign({},sl.defines),uniforms:Ti.clone(sl.uniforms),vertexShader:sl.vertexShader,fragmentShader:sl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Bt({defines:Object.assign({},il.defines),uniforms:Ti.clone(il.uniforms),vertexShader:il.vertexShader,fragmentShader:il.fragmentShader,blending:gn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Bt({uniforms:Ti.clone(jo.uniforms),vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:_h,blendDst:Do,blendEquation:bi,blendSrcAlpha:xh,blendDstAlpha:Do,blendEquationAlpha:bi}),this.blendMaterial=new Bt({uniforms:Ti.clone(Zc.uniforms),vertexShader:Zc.vertexShader,fragmentShader:Zc.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:wp,blendSrc:_h,blendDst:Do,blendEquation:bi,blendSrcAlpha:xh,blendDstAlpha:Do,blendEquationAlpha:bi}),this.fsQuad=new Ql(null),this.originalClearColor=new we,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Uu,this.depthTexture.format=ur,this.depthTexture.type=hr,this.normalRenderTarget=new Bn(this.width,this.height,{minFilter:_n,magFilter:_n,type:Jn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=T0(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Fi.OUTPUT.Off:break;case Fi.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Fi.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Fi.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Fi.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case Fi.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case Fi.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}renderOverride(e,t,n,i,r){e.getClearColor(this.originalClearColor);const o=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const i=t.get(n);n.visible=i}),t.clear()}generateNoise(e=64){const t=new Ly,n=e*e*4,i=new Uint8Array(n);for(let o=0;o<e;o++)for(let a=0;a<e;a++){const l=o,c=a;i[(o*e+a)*4]=(t.noise(l,c)*.5+.5)*255,i[(o*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(o*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(o*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const r=new Yl(i,e,e,Zn,Vi);return r.wrapS=Mn,r.wrapT=Mn,r.needsUpdate=!0,r}}Fi.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function Iy(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count;let o=0;const a=Object.keys(s.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let d=0,M=a.length;d<M;d++){const _=a[d],R=s.attributes[_];l[_]=new R.constructor(new R.array.constructor(R.count*R.itemSize),R.itemSize,R.normalized);const b=s.morphAttributes[_];b&&(c[_]||(c[_]=[]),b.forEach((E,A)=>{const w=new E.array.constructor(E.count*E.itemSize);c[_][A]=new E.constructor(w,E.itemSize,E.normalized)}))}const p=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),v=p*x;for(let d=0;d<r;d++){const M=n?n.getX(d):d;let _="";for(let R=0,b=a.length;R<b;R++){const E=a[R],A=s.getAttribute(E),w=A.itemSize;for(let S=0;S<w;S++)_+=`${~~(A[f[S]](M)*x+v)},`}if(_ in t)h.push(t[_]);else{for(let R=0,b=a.length;R<b;R++){const E=a[R],A=s.getAttribute(E),w=s.morphAttributes[E],S=A.itemSize,I=l[E],N=c[E];for(let z=0;z<S;z++){const B=f[z],O=u[z];if(I[O](o,A[B](M)),w)for(let F=0,G=w.length;F<G;F++)N[F][O](o,w[F][B](M))}}t[_]=o,h.push(o),o++}}const g=s.clone();for(const d in s.attributes){const M=l[d];if(g.setAttribute(d,new M.constructor(M.array.slice(0,o*M.itemSize),M.itemSize,M.normalized)),d in c)for(let _=0;_<c[d].length;_++){const R=c[d][_];g.morphAttributes[d][_]=new R.constructor(R.array.slice(0,o*R.itemSize),R.itemSize,R.normalized)}}return g.setIndex(h),g}function Qd(s,e){if(e===bm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===tu||e===Vp){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===tu)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function E0(s,e=Math.PI/3){const t=Math.cos(e),n=(1+1e-10)*100,i=[new C,new C,new C],r=new C,o=new C,a=new C,l=new C;function c(x){const v=~~(x.x*n),g=~~(x.y*n),d=~~(x.z*n);return`${v},${g},${d}`}const h=s.index?s.toNonIndexed():s,f=h.attributes.position,u={};for(let x=0,v=f.count/3;x<v;x++){const g=3*x,d=i[0].fromBufferAttribute(f,g+0),M=i[1].fromBufferAttribute(f,g+1),_=i[2].fromBufferAttribute(f,g+2);r.subVectors(_,M),o.subVectors(d,M);const R=new C().crossVectors(r,o).normalize();for(let b=0;b<3;b++){const E=i[b],A=c(E);A in u||(u[A]=[]),u[A].push(R)}}const p=new Float32Array(f.count*3),m=new Ct(p,3,!1);for(let x=0,v=f.count/3;x<v;x++){const g=3*x,d=i[0].fromBufferAttribute(f,g+0),M=i[1].fromBufferAttribute(f,g+1),_=i[2].fromBufferAttribute(f,g+2);r.subVectors(_,M),o.subVectors(d,M),a.crossVectors(r,o).normalize();for(let R=0;R<3;R++){const b=i[R],E=c(b),A=u[E];l.set(0,0,0);for(let w=0,S=A.length;w<S;w++){const I=A[w];a.dot(I)>t&&l.add(I)}l.normalize(),m.setXYZ(g+R,l.x,l.y,l.z)}}return h.setAttribute("normal",m),h}class Dy extends ho{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new zy(t)}),this.register(function(t){return new By(t)}),this.register(function(t){return new jy(t)}),this.register(function(t){return new $y(t)}),this.register(function(t){return new Ky(t)}),this.register(function(t){return new Hy(t)}),this.register(function(t){return new Vy(t)}),this.register(function(t){return new Gy(t)}),this.register(function(t){return new Wy(t)}),this.register(function(t){return new Oy(t)}),this.register(function(t){return new Xy(t)}),this.register(function(t){return new ky(t)}),this.register(function(t){return new Yy(t)}),this.register(function(t){return new qy(t)}),this.register(function(t){return new Uy(t)}),this.register(function(t){return new Zy(t)}),this.register(function(t){return new Jy(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Yo.extractUrlBase(e);o=Yo.resolveURL(c,this.path)}else o=Yo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new y0(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===A0){try{o[_t.KHR_BINARY_GLTF]=new Qy(e)}catch(f){i&&i(f);return}r=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new fS(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,o[f.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const f=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(f){case _t.KHR_MATERIALS_UNLIT:o[f]=new Fy;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[f]=new eS(r,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[f]=new tS;break;case _t.KHR_MESH_QUANTIZATION:o[f]=new nS;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Ny(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Uy{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new we(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Nn);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new b0(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new pa(h),c.distance=f;break;case"spot":c=new S0(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,rs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class Fy{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return pn}extendParams(e,t,n){const i=[];e.color=new we(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}}class Oy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class zy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}}class By{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ky{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Hy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Vy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Gy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],Nn),Promise.all(r)}}class Wy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Xy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],Nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Lt)),Promise.all(r)}}class qy{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class Yy{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Yt}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class jy{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class $y{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Ky{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Zy{constructor(e){this.name=_t.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(h*f);return o.decodeGltfBuffer(new Uint8Array(p),h,f,u,i.mode,i.filter),p})})}else return null}}class Jy{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,p=[];for(const m of f){const x=new Qe,v=new C,g=new ui,d=new C(1,1,1),M=new oo(m.geometry,m.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&d.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(v,g,d));for(const _ in l)if(_==="_COLOR_0"){const R=l[_];M.instanceColor=new ru(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);Gt.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const A0="glTF",Ao=12,ep={JSON:1313821514,BIN:5130562};class Qy{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ao),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==A0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ao,r=new DataView(e,Ao);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===ep.JSON){const c=new Uint8Array(e,Ao+o,a);this.content=n.decode(c)}else if(l===ep.BIN){const c=Ao+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class eS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const h in o){const f=hu[h]||h.toLowerCase();a[f]=o[h]}for(const h in e.attributes){const f=hu[h]||h.toLowerCase();if(o[h]!==void 0){const u=n.accessors[e.attributes[h]],p=Wr[u.componentType];c[f]=p.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(p){for(const m in p.attributes){const x=p.attributes[m],v=l[m];v!==void 0&&(x.normalized=v)}f(p)},a,c,Nn,u)})})}}class tS{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class nS{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}}class R0 extends da{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,f=(n-t)/h,u=f*f,p=u*f,m=e*c,x=m-c,v=-2*p+3*u,g=p-u,d=1-v,M=g-u+f;for(let _=0;_!==a;_++){const R=o[x+_+a],b=o[x+_+l]*h,E=o[m+_+a],A=o[m+_]*h;r[_]=d*R+M*b+v*E+g*A}return r}}const iS=new ui;class sS extends R0{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return iS.fromArray(r).normalize().toArray(r),r}}const ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tp={9728:_n,9729:Kn,9984:Ip,9985:ml,9986:No,9987:os},np={33071:As,33648:Rl,10497:Mn},Jc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:ea,STEP:Qo},Qc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new $e({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ds})),s.DefaultMaterial}function Zs(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function rs(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;o.push(u)}if(i){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(u)}if(r){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function lS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cS(s){let e;const t=s.extensions&&s.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+eh(t.attributes):e=s.indices+":"+eh(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+eh(s.targets[n]);return e}function eh(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function uu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const uS=new Qe;class fS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ny,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new sy(this.options.manager):this.textureLoader=new cy(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new y0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Zs(r,a,i),rs(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Yo.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Jc[i.type],a=Wr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ct(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Jc[i.type],c=Wr[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let x,v;if(p&&p!==f){const g=Math.floor(u/p),d="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count;let M=t.cache.get(d);M||(x=new c(a,g*p,i.count*p/h),M=new l0(x,p/h),t.cache.add(d,M)),v=new na(M,l,u%p/h,m)}else a===null?x=new c(i.count*l):x=new c(a,u,i.count*l),v=new Ct(x,l,m);if(i.sparse!==void 0){const g=Jc.SCALAR,d=Wr[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,R=new d(o[1],M,i.sparse.count*g),b=new c(o[2],_,i.sparse.count*l);a!==null&&(v=new Ct(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let E=0,A=R.length;E<A;E++){const w=R[E];if(v.setX(w,b[E*l]),l>=2&&v.setY(w,b[E*l+1]),l>=3&&v.setZ(w,b[E*l+2]),l>=4&&v.setW(w,b[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=m}return v})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(r.samplers||{})[o.sampler]||{};return h.magFilter=tp[u.magFilter]||Kn,h.minFilter=tp[u.minFilter]||os,h.wrapS=np[u.wrapS]||Mn,h.wrapT=np[u.wrapT]||Mn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==_n&&h.minFilter!==Kn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:o.mimeType});return l=a.createObjectURL(u),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(u,p){let m=u;t.isImageBitmapLoader===!0&&(m=function(x){const v=new on(x);v.needsUpdate=!0,u(v)}),t.load(Yo.resolveURL(f,r.path),m,void 0,p)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),rs(f,o),f.userData.mimeType=o.mimeType||hS(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[_t.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ku,ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new jl,ai.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return $e}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[_t.KHR_MATERIALS_UNLIT]){const f=i[_t.KHR_MATERIALS_UNLIT];o=f.getMaterialType(),c.push(f.extendParams(a,r,t))}else{const f=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Nn),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Lt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=vn);const h=r.alphaMode||Qc.OPAQUE;if(h===Qc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Qc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){const f=r.normalTexture.scale;a.normalScale.set(f,f)}if(r.occlusionTexture!==void 0&&o!==pn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==pn){const f=r.emissiveFactor;a.emissive=new we().setRGB(f[0],f[1],f[2],Nn)}return r.emissiveTexture!==void 0&&o!==pn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){const f=new o(a);return r.name&&(f.name=r.name),rs(f,r),t.associations.set(f,{materials:e}),r.extensions&&Zs(i,f,r),f})}createUniqueName(e){const t=zt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return ip(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=cS(c),f=i[h];if(f)o.push(f.promise);else{let u;c.extensions&&c.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=ip(new Dt,c,t),i[h]={primitive:c,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const h=o[l].material===void 0?oS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let p=0,m=h.length;p<m;p++){const x=h[p],v=o[p];let g;const d=c[p];if(v.mode===ni.TRIANGLES||v.mode===ni.TRIANGLE_STRIP||v.mode===ni.TRIANGLE_FAN||v.mode===void 0)g=r.isSkinnedMesh===!0?new lM(x,d):new ye(x,d),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),v.mode===ni.TRIANGLE_STRIP?g.geometry=Qd(g.geometry,Vp):v.mode===ni.TRIANGLE_FAN&&(g.geometry=Qd(g.geometry,tu));else if(v.mode===ni.LINES)g=new Bu(x,d);else if(v.mode===ni.LINE_STRIP)g=new zu(x,d);else if(v.mode===ni.LINE_LOOP)g=new uM(x,d);else if(v.mode===ni.POINTS)g=new ua(x,d);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&lS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),rs(g,r),v.extensions&&Zs(i,g,v),t.assignFinalMaterial(g),f.push(g)}for(let p=0,m=f.length;p<m;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return r.extensions&&Zs(i,f[0],r),f[0];const u=new vt;r.extensions&&Zs(i,u,r),t.associations.set(u,{meshes:e});for(let p=0,m=f.length;p<m;p++)u.add(f[p]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new In(Ri.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Wl(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){const f=o[c];if(f){a.push(f);const u=new Qe;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ou(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){const p=i.channels[f],m=i.samplers[p.sampler],x=p.target,v=x.node,g=i.parameters!==void 0?i.parameters[m.input]:m.input,d=i.parameters!==void 0?i.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",d)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const u=f[0],p=f[1],m=f[2],x=f[3],v=f[4],g=[];for(let d=0,M=u.length;d<M;d++){const _=u[d],R=p[d],b=m[d],E=x[d],A=v[d];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const w=n._createAnimationTracks(_,R,b,E,A);if(w)for(let S=0;S<w.length;S++)g.push(w[S])}return new ZM(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,uS)});for(let p=0,m=f.length;p<m;p++)h.add(f[p]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new h0:c.length>1?h=new vt:c.length===1?h=c[0]:h=new Gt,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(r.name&&(h.userData.name=r.name,h.name=o),rs(h,r),r.extensions&&Zs(n,h,r),r.matrix!==void 0){const f=new Qe;f.fromArray(r.matrix),h.applyMatrix4(f)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new vt;n.name&&(r.name=i.createUniqueName(n.name)),rs(r,n),n.extensions&&Zs(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)r.add(l[h]);const c=h=>{const f=new Map;for(const[u,p]of i.associations)(u instanceof ai||u instanceof on)&&f.set(u,p);return h.traverse(u=>{const p=i.associations.get(u);p!=null&&f.set(u,p)}),f};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];Ss[r.path]===Ss.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Ss[r.path]){case Ss.weights:c=eo;break;case Ss.rotation:c=to;break;case Ss.position:case Ss.scale:c=no;break;default:switch(n.itemSize){case 1:c=eo;break;case 2:case 3:default:c=no;break}break}const h=i.interpolation!==void 0?rS[i.interpolation]:ea,f=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){const m=new c(l[u]+"."+Ss[r.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=uu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof to?sS:R0;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function dS(s,e,t){const n=e.attributes,i=new Wi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=uu(Wr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],p=u.min,m=u.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),u.normalized){const x=uu(Wr[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Xi;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function ip(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=hu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Mt.workingColorSpace!==Nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Mt.workingColorSpace}" not supported.`),rs(s,e),dS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?aS(s,e.targets,t):s})}function Ro(s){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=Math.random;if(s==="smoke"){for(let a=0;a<46;a++){const l=i()*6.283,c=Math.pow(i(),.7)*34,h=64+Math.cos(l)*c,f=64+Math.sin(l)*c,u=14+i()*26,p=n.createRadialGradient(h,f,0,h,f,u),m=200+i()*55|0;p.addColorStop(0,`rgba(${m},${m},${m},${(.16+i()*.14).toFixed(2)})`),p.addColorStop(1,`rgba(${m},${m},${m},0)`),n.fillStyle=p,n.fillRect(0,0,128,128)}const o=n.createRadialGradient(64,64,20,64,64,63);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=o,n.fillRect(0,0,128,128)}else if(s==="fire"){const o=n.createRadialGradient(64,64,0,64,64,62);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.25,"rgba(255,240,200,.85)"),o.addColorStop(.6,"rgba(255,200,120,.3)"),o.addColorStop(1,"rgba(255,160,80,0)"),n.fillStyle=o,n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let a=0;a<30;a++){const l=i()*6.283,c=34+i()*26,h=6+i()*12;n.fillStyle=`rgba(0,0,0,${(.3+i()*.5).toFixed(2)})`,n.beginPath(),n.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,h,0,7),n.fill()}}else if(s==="spark"){const o=n.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.15,"rgba(255,255,255,.8)"),o.addColorStop(.4,"rgba(255,255,255,.15)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}else if(s==="ring"){const o=n.createRadialGradient(64,64,30,64,64,63);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.75,"rgba(255,255,255,.9)"),o.addColorStop(.88,"rgba(255,255,255,.35)"),o.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}else{const o=n.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,250,235,1)"),o.addColorStop(.2,"rgba(255,220,150,.75)"),o.addColorStop(.5,"rgba(255,140,60,.25)"),o.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=o,n.fillRect(0,0,128,128)}const r=new tn(t);return r.colorSpace=Lt,r}class th{constructor(e,t,n){this.n=e,this.head=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e).fill(1),this.max=new Float32Array(e).fill(1),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.rv=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3),this.rot=new Float32Array(e);const i=new Dt;i.setAttribute("position",new Ct(this.pos,3).setUsage(On)),i.setAttribute("aSize",new Ct(this.size,1).setUsage(On)),i.setAttribute("aAlpha",new Ct(this.alpha,1).setUsage(On)),i.setAttribute("aColor",new Ct(this.col,3).setUsage(On)),i.setAttribute("aRot",new Ct(this.rot,1).setUsage(On)),this.mat=new Bt({uniforms:{uMap:{value:t},uScale:{value:600}},vertexShader:`attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,fragmentShader:`uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA; if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,transparent:!0,depthWrite:!1,blending:n?ri:rr}),this.points=new ua(i,this.mat),this.points.frustumCulled=!1,this.geo=i}spawn(e,t,n,i,r,o,a,l,c=0,h=0){const f=this.head,u=f*3;this.head=(this.head+1)%this.n,this.pos[u]=e[0],this.pos[u+1]=e[1],this.pos[u+2]=e[2],this.vel[u]=t[0],this.vel[u+1]=t[1],this.vel[u+2]=t[2],this.life[f]=0,this.max[f]=Math.max(.02,n),this.s0[f]=i,this.s1[f]=r,this.c0[u]=o[0],this.c0[u+1]=o[1],this.c0[u+2]=o[2],this.c1[u]=a[0],this.c1[u+1]=a[1],this.c1[u+2]=a[2],this.a0[f]=l,this.grav[f]=c,this.drag[f]=h,this.rot[f]=Math.random()*6.283,this.rv[f]=(Math.random()-.5)*1.6}update(e,t){this.mat.uniforms.uScale.value=t;for(let i=0;i<this.n;i++){if(this.life[i]>=this.max[i]){this.alpha[i]!==0&&(this.alpha[i]=0,this.size[i]=0);continue}this.life[i]+=e;const r=i*3,o=Math.min(1,this.life[i]/this.max[i]),a=Math.exp(-this.drag[i]*e);this.vel[r+1]-=this.grav[i]*e,this.vel[r]*=a,this.vel[r+1]*=a,this.vel[r+2]*=a,this.pos[r]+=this.vel[r]*e,this.pos[r+1]+=this.vel[r+1]*e,this.pos[r+2]+=this.vel[r+2]*e,this.size[i]=this.s0[i]+(this.s1[i]-this.s0[i])*Math.sqrt(o);for(let l=0;l<3;l++)this.col[r+l]=this.c0[r+l]+(this.c1[r+l]-this.c0[r+l])*o;this.alpha[i]=this.a0[i]*Math.min(1,this.life[i]*12)*Math.pow(1-o,1.4),this.rot[i]+=this.rv[i]*e}const n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=n.aRot.needsUpdate=!0}}function pS(s){const{scene:e,camera:t,isMobile:n}=s,i=n?.55:1,r=new th(n?900:1800,Ro("fire"),!0),o=new th(n?500:1e3,Ro("spark"),!0),a=new th(n?700:1400,Ro("smoke"),!1);r.points.renderOrder=3,o.points.renderOrder=4,a.points.renderOrder=2,e.add(a.points,r.points,o.points);const l=Ro("flash"),c=Ro("ring"),h=[];for(let X=0;X<14;X++){const U=new ql(new ha({map:l,color:16754784,blending:ri,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));U.visible=!1,e.add(U),h.push({s:U,t:1,d:1,r:1})}const f=[];for(let X=0;X<8;X++){const U=new ye(new Bs(2,2),new pn({map:c,transparent:!0,depthWrite:!1,opacity:0,blending:ri,fog:!1}));U.rotation.x=-Math.PI/2,U.visible=!1,e.add(U),f.push({m:U,t:1,d:1,r:1})}const u=n?70:140,p=new $e({color:16777215,roughness:.75,metalness:.25}),m=new oo(new an(1,.22,.45),p,u);m.frustumCulled=!1,m.castShadow=!0;{const X=[5980722,3812386,9212567,7227950,4869973,11052186],U=new we;for(let J=0;J<u;J++)m.setColorAt(J,U.setHex(X[J%X.length]).multiplyScalar(.8+Math.random()*.4))}const x=new Float32Array(u*3),v=new Float32Array(u*3),g=new Float32Array(u*3),d=new Float32Array(u*3),M=new Float32Array(u).fill(9),_=new Float32Array(u);let R=0;const b=new Qe,E=new ui,A=new li,w=new C,S=new C;for(let X=0;X<u;X++)b.makeScale(0,0,0),m.setMatrixAt(X,b);e.add(m);const I=new pa(16751168,0,120,1.6);e.add(I);const N=260,z=new Float32Array(N*6),B=new Float32Array(N*6),O=new Dt;O.setAttribute("position",new Ct(z,3).setUsage(On)),O.setAttribute("color",new Ct(B,3).setUsage(On));const F=new Bu(O,new jl({vertexColors:!0,transparent:!0,blending:ri,depthWrite:!1,fog:!1}));F.frustumCulled=!1,e.add(F);const G=document.createElement("div");G.id="dmgLayer",document.body.appendChild(G);const k=[];for(let X=0;X<26;X++){const U=document.createElement("div");U.className="dmg",U.style.display="none",G.appendChild(U),k.push({d:U,t:9,p:new C})}let Q=0;const H=(X,U)=>X+Math.random()*(U-X),Z=(X,U)=>s.waveH(X,U),he={objects:[r.points,o.points,a.points,F,m,...h.map(X=>X.s),...f.map(X=>X.m)],fire:r,spark:o,smoke:a,explode(X,U=1){const J=Math.round((24+18*U)*i);for(let q=0;q<J;q++){const ne=Math.random()*6.283,Te=Math.random(),Ue=H(4,14)*Math.sqrt(U);r.spawn([X.x,X.y+.5,X.z],[Math.cos(ne)*Ue*Te,H(3,12)*Math.sqrt(U),Math.sin(ne)*Ue*Te],H(.45,1.1),H(2,4)*U,H(5,9)*U,[5,3.2,1.4],[1.2,.25,.05],.95,-2,1.8)}for(let q=0;q<J*.7;q++){const ne=Math.random()*6.283,Te=H(1,5)*Math.sqrt(U);a.spawn([X.x+Math.cos(ne)*U,X.y+H(.5,3),X.z+Math.sin(ne)*U],[Math.cos(ne)*Te,H(2,6),Math.sin(ne)*Te],H(3,6)+U,H(3,6)*U,H(12,22)*U,[.12,.11,.1],[.32,.31,.3],.85,-.6,.6)}for(let q=0;q<J;q++){const ne=Math.random()*6.283,Te=H(10,30);o.spawn([X.x,X.y+1,X.z],[Math.cos(ne)*Te,H(6,22),Math.sin(ne)*Te],H(.5,1.4),.35,.1,[6,4,1.6],[2,.4,.05],1,14,.4)}for(let q=0;q<40*U*i;q++){const ne=Math.random()*6.283,Te=Math.random()*3*U;s.emitW(X.x+Math.cos(ne)*Te,Z(X.x,X.z),X.z+Math.sin(ne)*Te,Math.cos(ne)*H(1,5),H(5,13)*Math.sqrt(U),Math.sin(ne)*H(1,5),H(1.2,2.4),H(.8,1.6)*U)}for(let q=0;q<Math.min(3,1+Math.floor(U));q++){const ne=h.find(Te=>Te.t>=Te.d)||h[0];ne.t=-q*.07,ne.d=.55+.15*U,ne.r=(6+4*q)*U,ne.s.position.set(X.x+H(-1,1)*U,X.y+1.5*U+q,X.z+H(-1,1)*U),ne.s.visible=!0}const re=f.find(q=>q.t>=q.d)||f[0];re.t=0,re.d=1.6+U*.3,re.r=9*U,re.m.position.set(X.x,Z(X.x,X.z)+.15,X.z),re.m.visible=!0;for(let q=0;q<Math.round(8*U*i);q++)he.debris(X,U);I.position.set(X.x,X.y+4,X.z),I.intensity=600*U,I.distance=60+40*U},debris(X,U=1){const J=R,re=J*3,q=Math.random()*6.283,ne=H(5,16)*Math.sqrt(U);R=(R+1)%u,x[re]=X.x,x[re+1]=X.y+1,x[re+2]=X.z,v[re]=Math.cos(q)*ne,v[re+1]=H(6,18),v[re+2]=Math.sin(q)*ne,g[re]=Math.random()*6,g[re+1]=Math.random()*6,g[re+2]=Math.random()*6,d[re]=H(-8,8),d[re+1]=H(-8,8),d[re+2]=H(-8,8),M[J]=0,_[J]=H(.16,.6)*Math.sqrt(U)},sparks(X,U=8){for(let J=0;J<U*i;J++){const re=Math.random()*6.283;o.spawn([X.x,X.y,X.z],[Math.cos(re)*H(3,10),H(2,9),Math.sin(re)*H(3,10)],H(.2,.5),.22,.05,[8,6,2.5],[3,.8,.1],1,12,.5)}r.spawn([X.x,X.y,X.z],[0,.5,0],.09,1.2,.4,[6,4,2],[2,.6,.1],.9)},splash(X,U=1){const J=Z(X.x,X.z);for(let re=0;re<9*U*i;re++)s.emitW(X.x+H(-.4,.4),J,X.z+H(-.4,.4),H(-.8,.8),H(3,7)*Math.sqrt(U),H(-.8,.8),H(.7,1.3),H(.25,.5)*U)},muzzle(X,U,J=1){r.spawn([X.x+U.x*.4,X.y+U.y*.4,X.z+U.z*.4],[U.x*6,U.y*6,U.z*6],.06,1.1*J,.6*J,[9,6.5,3],[4,1.5,.3],1),Math.random()<.5&&a.spawn([X.x,X.y,X.z],[U.x*2,1,U.z*2],.9,.5*J,2.2*J,[.5,.5,.5],[.6,.6,.6],.25,-.3,1)},tracer(X,U,J,re){if(X>=N)return;const q=X*6;z[q]=U.x,z[q+1]=U.y,z[q+2]=U.z,z[q+3]=J.x,z[q+4]=J.y,z[q+5]=J.z,B[q]=re[0],B[q+1]=re[1],B[q+2]=re[2],B[q+3]=re[0]*.15,B[q+4]=re[1]*.15,B[q+5]=re[2]*.15},NTR:N,tracerEnd(X){for(let U=X;U<N;U++){const J=U*6;z[J]===0&&z[J+3]===0||z.fill(0,J,J+6)}O.attributes.position.needsUpdate=O.attributes.color.needsUpdate=!0},burn(X,U,J,re=0,q=0){let ne=34*U*J*i*3;for(;ne>0;)(ne>=1||Math.random()<ne)&&(r.spawn([X.x+H(-.7,.7)*U,X.y+H(0,.4),X.z+H(-.7,.7)*U],[re*.6+H(-.5,.5),H(2.5,5)*U,q*.6+H(-.5,.5)],H(.45,.9),H(.8,1.4)*U,H(.2,.5),[5,2.6,.8],[1.4,.2,.03],.9,-1,.5),Math.random()<.55&&a.spawn([X.x,X.y+1.2*U,X.z],[re*.5+H(-.6,.6),H(2.5,4.5),q*.5+H(-.6,.6)],H(3,5.5),H(1.2,2)*U,H(4.5,8)*U,[.07,.065,.06],[.2,.2,.2],.5,-.3,.3)),ne-=1},blackSmoke(X,U,J,re=0,q=0){Math.random()<14*U*J*i&&a.spawn([X.x+H(-.5,.5),X.y,X.z+H(-.5,.5)],[re*.5+H(-.4,.4),H(2,3.6),q*.5+H(-.4,.4)],H(4,6.5),H(1.5,2.5),H(7,12)*U,[.06,.06,.06],[.22,.22,.22],.5,-.2,.25)},whiteScreen(X,U){if(Math.random()<30*U*i*2){const J=Math.random()*6.283,re=H(6,26);a.spawn([X.x+Math.cos(J)*re,Z(X.x,X.z)+H(.5,3),X.z+Math.sin(J)*re],[H(-1,1),H(.3,1.2),H(-1,1)],H(6,9),H(8,12),H(18,28),[.92,.93,.95],[.85,.86,.88],.8,-.05,.2)}},rocketTrail(X,U,J,re=1){r.spawn([X.x,X.y,X.z],[-U.x*8+H(-1,1),-U.y*8+H(-1,1),-U.z*8+H(-1,1)],.12,.9*re,.3,[8,5,2],[3,.6,.1],1);let q=60*J;for(;q>0;)(q>=1||Math.random()<q)&&a.spawn([X.x,X.y,X.z],[H(-.4,.4),H(.2,.8),H(-.4,.4)],H(1.6,2.6),.5*re,H(3,5)*re,[.75,.74,.72],[.55,.55,.55],.55,-.15,.6),q-=1},glitter(X,U){for(let J=0;J<46*i;J++){const re=Math.random()*6.283,q=H(2,8);o.spawn([X.x,X.y,X.z],[Math.cos(re)*q,H(3,11),Math.sin(re)*q],H(.6,1.3),H(.25,.5),.05,[U[0]*6,U[1]*6,U[2]*6],[U[0]*2,U[1]*2,U[2]*2],1,6,1.2)}},number(X,U,J=""){const re=k[Q];Q=(Q+1)%k.length,re.t=0,re.p.copy(X),re.d.textContent=U,re.d.className="dmg "+J,re.d.style.display="",re.ox=H(-14,14)},update(X,U){r.update(X,U),o.update(X,U),a.update(X,U);for(const q of h){if(q.t>=q.d){q.s.visible&&(q.s.visible=!1);continue}q.t+=X;const ne=Math.max(0,q.t/q.d),Te=Math.max(.01,q.r*(.35+.9*Math.sqrt(ne))),Ue=Ri.smoothstep(q.s.position.distanceTo(t.position),Te*.6,Te*1.6);q.s.material.opacity=q.t<0?0:.8*Math.pow(1-ne,1.6)*Ue,q.s.scale.setScalar(Te),q.s.material.color.setRGB(3.5,2.4-ne*1.4,1.4-ne*1.2)}for(const q of f){if(q.t>=q.d){q.m.visible&&(q.m.visible=!1);continue}q.t+=X;const ne=q.t/q.d;q.m.scale.setScalar(q.r*(.2+ne*1.4)),q.m.material.opacity=.55*(1-ne)*(1-ne)}I.intensity*=Math.exp(-X*9);for(let q=0;q<u;q++){if(M[q]>6)continue;M[q]+=X;const ne=q*3,Te=Z(x[ne],x[ne+2]);x[ne+1]>Te?v[ne+1]-=9.8*X:(v[ne+1]<-4&&Math.random()<.5&&he.splash({x:x[ne],z:x[ne+2]},.6),v[ne]*=.9,v[ne+2]*=.9,v[ne+1]=-.4,d[ne]*=.9,d[ne+1]*=.9),x[ne]+=v[ne]*X,x[ne+1]+=v[ne+1]*X,x[ne+2]+=v[ne+2]*X,g[ne]+=d[ne]*X,g[ne+1]+=d[ne+1]*X,g[ne+2]+=d[ne+2]*X;const Ue=_[q]*(M[q]>4.5?Math.max(0,1-(M[q]-4.5)/1.5):1);E.setFromEuler(A.set(g[ne],g[ne+1],g[ne+2])),S.set(x[ne],x[ne+1],x[ne+2]),w.setScalar(Math.max(1e-4,Ue)),b.compose(S,E,w),m.setMatrixAt(q,b),M[q]<1.2&&x[ne+1]>Te+.5&&Math.random()<.4&&a.spawn([x[ne],x[ne+1],x[ne+2]],[0,.5,0],1.2,.6,2.2,[.1,.1,.1],[.3,.3,.3],.5)}m.instanceMatrix.needsUpdate=!0;const J=innerWidth,re=innerHeight;for(const q of k){if(q.t>1.1){q.d.style.display!=="none"&&(q.d.style.display="none");continue}if(q.t+=X,S.copy(q.p).project(t),S.z>1){q.d.style.display="none";continue}const ne=(S.x*.5+.5)*J+q.ox,Te=(-S.y*.5+.5)*re-q.t*46;q.d.style.transform=`translate(${ne|0}px,${Te|0}px) translate(-50%,-100%) scale(${(1+.4*Math.max(0,.15-q.t)/.15).toFixed(2)})`,q.d.style.opacity=Math.min(1,(1.1-q.t)*3).toFixed(2)}}};return he}const mS=150,gS=3;let Sl=[];function Ju(s,e,t=!1,n=""){Sl.push({el:s,d:e,khoa:t,mau:n})}function vS(){Sl.sort((e,t)=>t.khoa-e.khoa||e.d-t.d);let s=0;for(const e of Sl){const t=s<gS&&(e.khoa||e.d<mS);t&&s++,e.el._chu!==t&&(e.el._chu=t,e.el.classList.toggle("dot",!t)),e.mau&&e.el._mau!==e.mau&&(e.el._mau=e.mau,e.el.style.setProperty("--c",e.mau))}Sl=[]}const Mi=[{id:"thuong",ten:"Thường",col:"#c9d3e0",k:1,w:60},{id:"hiem",ten:"Hiếm",col:"#4fb3ff",k:1.5,w:27},{id:"quy",ten:"Quý",col:"#b46cff",k:2.1,w:10},{id:"ht",ten:"Huyền thoại",col:"#ffb300",k:3,w:3}],sp={troi:[60,27,10,3],haitac:[34,38,21,7],trum:[0,0,62,38]},rl=s=>(Math.round(s*10)/10).toString().replace(".",","),Oi={giap:{ten:"Tấm giáp thép",loai:"nang-cap",w:9,desc:s=>`Giáp +${rl(5*s)} %`,viet:"GIÁP"},"hoa-luc":{ten:"Đạn pháo cải tiến",loai:"nang-cap",w:9,desc:s=>`Hoả lực +${rl(10*s)} %`,viet:"HL"},"dong-co":{ten:"Động cơ tăng áp",loai:"nang-cap",w:8,desc:s=>`Tốc độ +${rl(6*s)} %`,viet:"ĐC"},"banh-lai":{ten:"Bánh lái thuỷ lực",loai:"nang-cap",w:7,desc:s=>`Lái +${rl(12*s)} %`,viet:"LÁI"},"than-tau":{ten:"Gia cố thân tàu",loai:"nang-cap",w:8,desc:s=>`Thân tàu tối đa +${Math.round(20*s)}`,viet:"TT"},radar:{ten:"Radar cải tiến",loai:"nang-cap",w:3,desc:()=>"Radar hiện mọi thùng hàng và hải tặc ở xa",viet:"RD"},"sung-tieu-lien":{ten:"Súng tiểu liên chiến sĩ",loai:"vu-khi",w:6,desc:()=>"Ba chiến sĩ ở mũi tàu bắn · tầm 150 m",viet:"TL"},"sung-may":{ten:"Súng máy 12,7 mm",loai:"vu-khi",w:6,desc:()=>"Tháp súng mũi tàu · tầm 270 m · kèm 200 viên",viet:"12,7"},"phao-nuoc":{ten:"Pháo nước",loai:"vu-khi",w:4,desc:()=>"Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu",viet:"PN"},"ten-lua":{ten:"Tên lửa",loai:"vu-khi",w:6,desc:s=>`+${Math.round(3*s)} quả tên lửa tự dẫn · tầm 500 m`,viet:"TL"},"hop-dan":{ten:"Hộp đạn 12,7 mm",loai:"dan",w:8,desc:s=>`+${Math.round(150*s)} viên đạn súng máy`,viet:"ĐẠN"},"binh-chua-chay":{ten:"Bình chữa cháy",loai:"dung",w:7,desc:()=>"+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)",viet:"CC"},"bo-sua-chua":{ten:"Bộ sửa chữa",loai:"dung",w:8,desc:()=>"+1 bộ · hồi 40 thân tàu (phím X)",viet:"SC"},"man-khoi":{ten:"Lựu đạn khói",loai:"dung",w:5,desc:()=>"+1 quả · 8 giây màn khói, địch bắn trượt (phím V)",viet:"KHÓI"}},xS={"nang-cap":"Nâng cấp","vu-khi":"Vũ khí",dan:"Đạn dược",dung:"Đồ dùng"},Qu={},Fr=new Map,C0=[];function ef(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,54,6,64,64,64);n.addColorStop(0,"#1d3a6b"),n.addColorStop(1,"#081428"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="rgba(242,183,5,.85)",t.lineWidth=4,t.beginPath(),t.arc(64,64,46,0,7),t.stroke();const i=Oi[s]||{viet:s==="co-hai-tac"?"☠":"?"};return t.fillStyle="#ffd54a",t.font='900 30px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i.viet,64,66),e.toDataURL()}function P0(s){const e=Qu[s]||={img:null,ok:!1,tries:0,ph:ef(s)},t=new Image;t.onload=()=>{e.img=t,e.ok=!0;for(const n of Fr.get(s)||[])n.style.backgroundImage=`url("${t.src}")`;C0.forEach(n=>n(s))},t.onerror=()=>{++e.tries<40&&setTimeout(()=>P0(s),12e3)},t.src=`./vat-pham/${s}.webp`+(e.tries?`?r=${Date.now()}`:"")}[...Object.keys(Oi),"co-hai-tac"].forEach(P0);const _S=s=>{const e=Qu[s];return e&&e.ok?e.img.src:e?e.ph:ef(s)};function Oo(s,e){s._ico&&Fr.get(s._ico)&&Fr.get(s._ico).delete(s),s._ico=e,Fr.has(e)||Fr.set(e,new Set),Fr.get(e).add(s),s.style.backgroundImage=`url("${_S(e)}")`}function rp(s,e,t){t=t||document.createElement("canvas"),t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256);const i=Mi[e].col,r=Qu[s],o=n.createRadialGradient(128,128,70,128,128,127);if(o.addColorStop(0,i+"cc"),o.addColorStop(1,i+"00"),n.fillStyle=o,n.fillRect(0,0,256,256),n.fillStyle="#071226",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.save(),n.beginPath(),n.arc(128,128,90,0,7),n.clip(),r&&r.ok)n.drawImage(r.img,38,38,180,180);else{const c=new Image;c.src=r?r.ph:ef(s),c.complete?n.drawImage(c,38,38,180,180):(n.fillStyle="#ffd54a",n.font="900 44px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((Oi[s]||{}).viet||"?",128,130))}const a=n.createLinearGradient(0,38,0,218);a.addColorStop(0,"rgba(255,255,255,.18)"),a.addColorStop(.45,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.restore();const l=n.createLinearGradient(0,30,0,226);l.addColorStop(0,"#ffffff"),l.addColorStop(.25,i),l.addColorStop(.8,i),l.addColorStop(1,"#202838"),n.strokeStyle=l,n.lineWidth=12,n.beginPath(),n.arc(128,128,98,0,7),n.stroke(),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=2,n.beginPath(),n.arc(128,128,91,0,7),n.stroke();for(let c=0;c<=e;c++){const h=128+(c-e/2)*20,f=226;n.fillStyle=i,n.strokeStyle="#071226",n.lineWidth=3,n.beginPath();for(let u=0;u<10;u++){const p=u%2?4:9,m=-Math.PI/2+u*Math.PI/5;n.lineTo(h+Math.cos(m)*p,f+Math.sin(m)*p)}n.closePath(),n.stroke(),n.fill()}return t}function MS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=["#8a5a30","#7a4e28","#956436","#6e4422"];for(let o=0;o<6;o++)t.fillStyle=n[o%4],t.fillRect(o*256/6,0,256/6,256);for(let o=0;o<500;o++){t.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"190,140,90"},${(.08+Math.random()*.14).toFixed(2)})`,t.lineWidth=1;const a=Math.random()*256;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(Math.random()-.5)*8,256*.3,a+(Math.random()-.5)*8,256*.7,a+(Math.random()-.5)*6,256),t.stroke()}for(let o=0;o<=6;o++)t.fillStyle="rgba(20,10,4,.75)",t.fillRect(o*256/6-2,0,4,256);t.fillStyle="rgba(30,20,10,.85)";for(let o=0;o<6;o++)for(const a of[18,238])t.beginPath(),t.arc(o*256/6+256/12,a,3.5,0,7),t.fill();const i=t.createLinearGradient(0,256*.6,0,256);i.addColorStop(0,"rgba(20,30,20,0)"),i.addColorStop(1,"rgba(30,45,25,.55)"),t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="rgba(235,230,215,.85)",t.font='900 34px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.globalAlpha=.75,t.fillText("HÀNG CỨU HỘ",256/2,256/2-14),t.font='800 22px "Be Vietnam Pro", Arial',t.fillText("▲ ▲ ▲",256/2,256/2+22),t.restore();const r=new tn(e);return r.colorSpace=Lt,r.anisotropy=8,r}function yS(s){const{scene:e,camera:t,ship:n,game:i}=s,r=MS(),o={wood:new $e({map:r,bumpMap:r,bumpScale:1.2,roughness:.82}),iron:new $e({color:2830133,roughness:.42,metalness:.8}),rust:new $e({color:6963238,roughness:.7,metalness:.4}),float:new Yt({color:16734740,roughness:.38,clearcoat:.7,clearcoatRoughness:.2}),tape:new $e({color:15921902,roughness:.3,emissive:16777215,emissiveIntensity:.12}),rope:new $e({color:13220234,roughness:.95})},a={crate:new an(1.6,1.1,1.1),band:new an(.1,1.16,1.16),edge:new an(1.66,.08,.08),float:new Os(.27,1.3,6,16),tape:new Vn(.28,.28,.09,16),rope:new hs(.62,.025,6,20),beam:(()=>{const O=new Vn(1,1,80,20,1,!0);return O.translate(0,40,0),O})(),halo:new Bs(1,1),ring:new hs(1.75,.05,8,56),lamp:new yn(.12,10,8)},l=(O,F)=>new Bt({uniforms:{uCol:{value:new we(O)},uA:{value:F},uT:{value:0}},vertexShader:`varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,transparent:!0,depthWrite:!1,blending:ri,side:vn,fog:!1}),c=(()=>{const O=document.createElement("canvas");O.width=O.height=128;const F=O.getContext("2d"),G=F.createRadialGradient(64,64,0,64,64,64);return G.addColorStop(0,"rgba(255,255,255,.55)"),G.addColorStop(.35,"rgba(255,255,255,.15)"),G.addColorStop(.72,"rgba(255,255,255,.75)"),G.addColorStop(.8,"rgba(255,255,255,.2)"),G.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=G,F.fillRect(0,0,128,128),new tn(O)})(),h={},f=(O,F)=>{const G=O+"|"+F;if(h[G])return h[G].tex;const k=rp(O,F),Q=new tn(k);return Q.colorSpace=Lt,Q.anisotropy=4,h[G]={c:k,tex:Q,id:O,ri:F},Q};C0.push(O=>{for(const F of Object.values(h))F.id===O&&(rp(F.id,F.ri,F.c),F.tex.needsUpdate=!0)});const u=[];let p=0,m=!1;const x=(O,F)=>O+Math.random()*(F-O),v=O=>{const F=sp[O]||sp.troi;let G=Math.random()*F.reduce((k,Q)=>k+Q,0);for(let k=0;k<4;k++)if(G-=F[k],G<0)return k;return 0},g=()=>{const O=Object.keys(Oi).filter(k=>s.itemOk(k));let F=0;for(const k of O)F+=Oi[k].w;let G=Math.random()*F;for(const k of O)if(G-=Oi[k].w,G<0)return k;return O[0]};function d(O,F,G,k,Q="troi"){p++,G||(G=!m&&p>=6&&s.itemOk("sung-may")?"sung-may":g()),G==="sung-may"&&(m=!0),k===void 0&&(k=v(Q));const H=new we(Mi[k].col),Z=new vt,he=new vt,X=new vt;Z.add(he,X),Z.position.set(O,0,F),e.add(Z);const U=D=>(D.castShadow=!0,D.receiveShadow=!0,D),J=U(new ye(a.crate,o.wood));J.position.y=.42,he.add(J);for(const D of[-.55,.55]){const Ne=U(new ye(a.band,o.iron));Ne.position.set(D,.42,0),he.add(Ne)}for(const[D,Ne]of[[.97,.55],[.97,-.55],[-.13,.55],[-.13,-.55]]){const ge=new ye(a.edge,o.rust);ge.position.set(0,D,Ne),he.add(ge)}for(const D of[-1,1]){const Ne=U(new ye(a.float,o.float));Ne.rotation.z=Math.PI/2,Ne.position.set(0,.02,D*.82),he.add(Ne);for(const ge of[-.42,.42]){const Ce=new ye(a.tape,o.tape);Ce.rotation.z=Math.PI/2,Ce.position.set(ge,.02,D*.82),he.add(Ce)}for(const ge of[-.2,.2]){const Ce=new ye(a.rope,o.rope);Ce.position.set(ge,.25,D*.5),Ce.scale.set(1,1.1,.75),he.add(Ce)}}const re=new ye(a.lamp,new pn({color:H.clone().multiplyScalar(4)}));re.position.set(0,1.04,0),he.add(re),he.scale.setScalar(1.45);const q=new ye(a.beam,l(H,.55));q.scale.set(1.5,1,1.5);const ne=new ye(a.beam,l(H.clone().lerp(new we(1,1,1),.45),.9));ne.scale.set(.38,1,.38);const Te=new ye(a.halo,new pn({map:c,color:H,transparent:!0,opacity:.8,depthWrite:!1,blending:ri,fog:!1}));Te.rotation.x=-Math.PI/2,Te.scale.setScalar(10);const Ue=new ql(new ha({map:f(G,k),transparent:!0,depthWrite:!1,fog:!1}));Ue.scale.setScalar(3.6),Ue.position.y=5.2,Ue.renderOrder=6;const et=new ye(a.ring,new pn({color:H.clone().multiplyScalar(2.2),transparent:!0,opacity:.85,fog:!1}));et.position.y=5.2;const ce=et.clone();ce.scale.setScalar(.86),q.renderOrder=ne.renderOrder=2,X.add(q,ne,Te,Ue,et,ce);const ve={root:Z,body:he,fxg:X,b1:q,b2:ne,halo:Te,badge:Ue,ring:et,ring2:ce,id:G,ri:k,col:H,spin:x(0,6),drift:x(-.3,.3),pull:0,picked:!1,t:0,src:Q};return u.push(ve),ve}function M(){for(let O=0;O<30;O++){const F=Math.random()<.65,G=n.head+(F?x(-1.6,1.6):x(0,6.283)),k=x(180,700),Q=n.pos.x+Math.cos(G)*k,H=n.pos.z-Math.sin(G)*k;if(!(s.avoid(Q,H)||u.some(Z=>Math.hypot(Z.root.position.x-Q,Z.root.position.z-H)<120)))return d(Q,H)}return null}function _(){const O=Math.cos(n.head),F=-Math.sin(n.head),G=-F,k=O;[["sung-tieu-lien",135,14],["binh-chua-chay",190,-26],["giap",248,8]].forEach(([Q,H,Z],he)=>d(n.pos.x+O*H+G*Z,n.pos.z+F*H+k*Z,Q,he===2?1:0))}const R=document.getElementById("marks"),b=[],E=new C,A=document.createElement("div");A.id="vpCard",A.innerHTML='<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>',document.body.appendChild(A);const w=[];let S=0,I=!1;function N(O,F,G){w.push({id:O,ri:F,txt:G})}function z(){const O=w.shift();if(!O)return;const F=Mi[O.ri],G=Oi[O.id];A.style.setProperty("--rc",F.col),Oo(A.querySelector(".vpi"),O.id),A.querySelector("i").textContent=`${F.ten} · ${xS[G.loai]}`,A.querySelector("b").textContent=G.ten,A.querySelector("span").textContent=O.txt,A.classList.remove("in"),A.offsetWidth,A.classList.add("in"),I=!0,S=0}return{crates:u,drop:d,chapterOne:_,showCard:N,RAR:Mi,ITEMS:Oi,dropFrom(O,F,G){if(G==="trum")for(let k=0;k<3;k++){const Q=k*2.1;d(O+Math.cos(Q)*16,F+Math.sin(Q)*16,void 0,void 0,"trum")}else d(O,F,void 0,void 0,"haitac")},update(O,F){i.started&&u.filter(H=>H.src==="troi").length<6&&M();for(let H=u.length-1;H>=0;H--){const Z=u[H],he=Z.root.position;Z.t+=O;const X=n.pos.x-he.x,U=n.pos.z-he.z,J=Math.hypot(X,U);if(J>1400&&!Z.picked){e.remove(Z.root),u.splice(H,1);continue}const re=Math.cos(n.head),q=-Math.sin(n.head),ne=Math.max(-9,Math.min(9,-(X*re+U*q))),Te=n.pos.x+re*ne,Ue=n.pos.z+q*ne,et=Math.hypot(Te-he.x,Ue-he.z);if(!Z.picked&&i.started&&s.canPick()&&et<26){Z.pull=Math.min(Z.pull+O*30,34);const Ce=Z.pull*O/Math.max(et,.01);if(he.x+=(Te-he.x)*Math.min(1,Ce),he.z+=(Ue-he.z)*Math.min(1,Ce),et<10){Z.picked=!0,Z.t=0;const Re=s.onPickup(Z.id,Z.ri,Mi[Z.ri].k)||Oi[Z.id].desc(Mi[Z.ri].k);N(Z.id,Z.ri,Re),s.sfx("nhat",Z.ri),s.fx.glitter({x:he.x,y:2.5,z:he.z},[Z.col.r,Z.col.g,Z.col.b])}}if(Z.picked){const Ce=Math.min(1,Z.t/.45);Z.root.scale.setScalar(Math.max(.01,1-Ce)),he.y+=O*9,Ce>=1&&(e.remove(Z.root),u.splice(H,1));continue}he.x+=Math.cos(Z.drift)*.25*O,he.z+=Math.sin(Z.drift)*.25*O;const ce=s.waveH(he.x,he.z);he.y=ce-.25,Z.body.rotation.set((s.waveH(he.x,he.z+1.2)-s.waveH(he.x,he.z-1.2))*.5,Z.spin+F*.05,-(s.waveH(he.x+1.2,he.z)-s.waveH(he.x-1.2,he.z))*.5),Z.badge.position.y=5.2+Math.sin(F*1.6+Z.spin)*.35,Z.ring.position.y=Z.ring2.position.y=Z.badge.position.y,Z.ring.rotation.set(Math.PI/2+Math.sin(F*.9+Z.spin)*.25,F*1.6,0),Z.ring2.rotation.set(F*1.3,Math.PI/2,F*.7),Z.halo.position.y=.33;const ve=.5+.5*Math.sin(F*2.4+Z.spin);Z.halo.scale.setScalar(9+ve*2.5),Z.halo.material.opacity=.55+.35*ve;const D=Math.min(1,Math.max(0,(J-60)/600)),Ne=Math.max(1.2+D*3,J*.011),ge=Math.max(.32+D*.8,J*.0035);Z.b1.scale.set(Ne,1,Ne),Z.b2.scale.set(ge,1,ge),Z.b1.material.uniforms.uT.value=Z.b2.material.uniforms.uT.value=F+Z.spin,Z.badge.scale.setScalar(3.6+D*4)}const G=innerWidth,k=innerHeight;let Q=0;for(const H of u){if(H.picked)continue;const Z=H.root.position,he=Math.hypot(Z.x-n.pos.x,Z.z-n.pos.z);if(he>380||(E.set(Z.x,Z.y+8.4,Z.z).project(t),E.z>1||Math.abs(E.x)>1||Math.abs(E.y)>1))continue;let X=b[Q];X||(X=document.createElement("div"),X.className="mk vpk",R.appendChild(X),b.push(X)),Q++;const U=`${Oi[H.id].ten} · ${Math.round(he)} m`;X._t!==U&&(X._t=U,X.textContent=U),X.style.borderLeftColor=Mi[H.ri].col,X.style.color=H.ri?Mi[H.ri].col:"",X.style.display="",X.style.transform=`translate(${(E.x*.5+.5)*G|0}px,${(-E.y*.5+.5)*k|0}px) translate(-50%,-100%)`,Ju(X,he,!1,Mi[H.ri].col)}for(let H=Q;H<b.length;H++)b[H].style.display="none";I?(S+=O,S>2.9&&(A.classList.remove("in"),I=!1,S=0)):w.length&&(S+=O,S>.35&&z())},radar(O,F,G,k,Q){for(const H of u){if(H.picked)continue;const Z=H.root.position,he=Math.hypot(Z.x-n.pos.x,Z.z-n.pos.z);if(!Q&&he>450)continue;let[X,U]=F(Z.x,Z.z);const J=Math.hypot(X-G,U-G)>G-6;if(J){if(!Q)continue;const re=Math.atan2(U-G,X-G);X=G+Math.cos(re)*(G-6),U=G+Math.sin(re)*(G-6)}O.fillStyle=Mi[H.ri].col,O.globalAlpha=J?.6:.95,O.beginPath(),O.moveTo(X,U-4),O.lineTo(X+3.5,U),O.lineTo(X,U+4),O.lineTo(X-3.5,U),O.fill()}O.globalAlpha=1},map(O,F){for(const G of u){if(G.picked)continue;const[k,Q]=F(G.root.position.x,G.root.position.z);O.fillStyle=Mi[G.ri].col,O.beginPath(),O.moveTo(k,Q-6),O.lineTo(k+5,Q),O.lineTo(k,Q+6),O.lineTo(k-5,Q),O.fill()}},objects:()=>u.map(O=>O.fxg)}}const Co=new C;function ti(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Co.copy(e),Co[n]=0,Co.normalize();const c=.5*o/(o+a),h=1-Co.angleTo(s)/l;return Math.sign(Co[t])===1?h*c:a/(o+a)+c+c*(1-h)}class SS extends an{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new C,x=.5/i;for(let v=0,g=0;v<h.length;v+=3,g+=2)switch(a.fromArray(h,v),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[v+0]=c.x*Math.sign(a.x)+l.x*r,h[v+1]=c.y*Math.sign(a.y)+l.y*r,h[v+2]=c.z*Math.sign(a.z)+l.z*r,f[v+0]=l.x,f[v+1]=l.y,f[v+2]=l.z,Math.floor(v/p)){case 0:m.set(1,0,0),u[g+0]=ti(m,l,"z","y",r,n),u[g+1]=1-ti(m,l,"y","z",r,t);break;case 1:m.set(-1,0,0),u[g+0]=1-ti(m,l,"z","y",r,n),u[g+1]=1-ti(m,l,"y","z",r,t);break;case 2:m.set(0,1,0),u[g+0]=1-ti(m,l,"x","z",r,e),u[g+1]=ti(m,l,"z","x",r,n);break;case 3:m.set(0,-1,0),u[g+0]=1-ti(m,l,"x","z",r,e),u[g+1]=1-ti(m,l,"z","x",r,n);break;case 4:m.set(0,0,1),u[g+0]=1-ti(m,l,"x","y",r,e),u[g+1]=1-ti(m,l,"y","x",r,t);break;case 5:m.set(0,0,-1),u[g+0]=ti(m,l,"x","y",r,e),u[g+1]=1-ti(m,l,"y","x",r,t);break}}}function L0(s,e,t,n,i="#f1ece0"){s.save(),s.translate(e,t),s.scale(n/100,n/100),s.fillStyle=i,s.strokeStyle=i,s.lineCap="round",s.lineWidth=14;for(const r of[.7,-.7]){s.save(),s.rotate(r),s.beginPath(),s.moveTo(-62,0),s.lineTo(62,0),s.stroke();for(const o of[-62,62])s.beginPath(),s.arc(o,-7,9,0,7),s.arc(o,7,9,0,7),s.fill();s.restore()}s.beginPath(),s.ellipse(0,-14,36,34,0,0,7),s.fill(),s.fillRect(-20,6,40,26),s.fillStyle="#121316",s.beginPath(),s.ellipse(-14,-14,10,11,0,0,7),s.ellipse(14,-14,10,11,0,0,7),s.fill(),s.beginPath(),s.moveTo(0,-2),s.lineTo(-5,8),s.lineTo(5,8),s.fill();for(let r=-2;r<=2;r++)s.fillRect(r*7-1.5,20,3,12);s.restore()}const nh={};function bS(s){if(nh[s])return nh[s];const e=1024,t=256,n=document.createElement("canvas");n.width=e,n.height=t;const i=n.getContext("2d"),r=t*.62;i.fillStyle="#262a30",i.fillRect(0,0,e,t);for(let a=0;a<e;a+=58)i.fillStyle="rgba(255,255,255,.035)",i.fillRect(a,0,2,r);for(let a=40;a<r;a+=52)i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,a,e,2);for(let a=0;a<70;a++){const l=Math.random()*e,c=20+Math.random()*80,h=i.createLinearGradient(0,22,0,22+c);h.addColorStop(0,`rgba(140,60,30,${(.25+Math.random()*.3).toFixed(2)})`),h.addColorStop(1,"rgba(140,60,30,0)"),i.fillStyle=h,i.fillRect(l,22,1+Math.random()*3,c)}i.fillStyle="#9d0f16",i.fillRect(0,0,e,16),i.fillStyle="#c4141d",i.fillRect(0,30,e,12),i.fillStyle="#5a0a0e",i.fillRect(0,r-6,e,6),i.fillStyle="#0b0c0e",i.fillRect(0,r,e,t),i.fillStyle="#e8e2d2",i.beginPath();for(let a=0;a<6;a++){const l=e*.8+a*30;i.moveTo(l,48),i.lineTo(l+15,48),i.lineTo(l+7.5,74-a*2.5)}if(i.fill(),L0(i,e*.89,112,90),s==="me"){i.fillStyle="#d61a22",i.font='900 54px "Be Vietnam Pro", Arial, sans-serif',i.textBaseline="middle",i.fillText("HẮC LONG",e*.34,96),i.strokeStyle="#d61a22",i.lineWidth=6,i.beginPath();for(let a=e*.12;a<e*.7;a+=4)i.lineTo(a,140+Math.sin(a*.03)*10);i.stroke()}for(let a=0;a<400;a++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${(.015+Math.random()*.03).toFixed(3)})`,i.fillRect(Math.random()*e,Math.random()*t,3+Math.random()*25,2+Math.random()*8);const o=new tn(n);return o.colorSpace=Lt,o.anisotropy=8,nh[s]=o}let ih=null;function wS(){if(ih)return ih;const s=document.createElement("canvas");s.width=256,s.height=170;const e=s.getContext("2d");e.fillStyle="#0c0c0e",e.fillRect(0,0,256,170);for(let n=0;n<200;n++)e.fillStyle=`rgba(255,255,255,${(Math.random()*.03).toFixed(3)})`,e.fillRect(Math.random()*256,Math.random()*170,2+Math.random()*12,1+Math.random()*3);L0(e,128,88,88),e.fillStyle="#b3121b",e.fillRect(0,0,256,8),e.fillRect(0,162,256,8);const t=new tn(s);return t.colorSpace=Lt,ih=t}const Je={dark:new $e({color:3488321,roughness:.5,metalness:.3}),deck:new $e({color:2894375,roughness:.9}),red:new $e({color:11735579,roughness:.45,metalness:.2}),gun:new $e({color:987154,roughness:.35,metalness:.85}),rust:new $e({color:5911072,roughness:.8,metalness:.3}),win:new $e({color:789776,emissive:16726554,emissiveIntensity:.35,roughness:.08,metalness:.6}),raft:new $e({color:15328472,roughness:.55}),tarp:new $e({color:3817258,roughness:.95}),lamp:new pn({color:new we(16722458).multiplyScalar(5)}),tube:new $e({color:2303274,roughness:.7,metalness:.05}),steel:new $e({color:10133670,roughness:.3,metalness:.9}),cloth:new $e({color:2369067,roughness:.95}),skin:new $e({color:10119754,roughness:.8}),band:new $e({color:10687002,roughness:.8})};function is(s,e,t,n,i){const r=new vt;r.position.set(e,t,n),r.rotation.y=i;const o=new ye(new Os(.2,.62,4,10),Je.cloth);o.position.y=.95,o.castShadow=!0,r.add(o);for(const h of[-1,1]){const f=new ye(new Os(.085,.5,3,8),Je.cloth);f.position.set(0,.3,h*.11),r.add(f)}const a=new ye(new yn(.15,14,10),Je.skin);a.position.y=1.55,r.add(a);const l=new ye(new yn(.158,14,8,0,Math.PI*2,0,Math.PI*.5),Je.band);l.position.y=1.57,r.add(l);const c=new ye(new an(.75,.08,.06),Je.gun);return c.position.set(.3,1.08,.16),c.rotation.z=.35,r.add(c),s.add(r),r}function TS(s,e){const t=new vt;t.rotation.order="YXZ";const n=N=>s.shadowy(N),i=(N,z,B,O,F=t)=>(N.position.set(z,B,O),F.add(N),N),r=(N,z,B,O)=>new ye(new an(N,z,B),O),o=(N,z,B,O,F=12)=>new ye(new Vn(N,z,B,F),O),a=(N,z,B,O,F=.14)=>new ye(new SS(N,z,B,3,Math.min(F,N/2-.01,z/2-.01,B/2-.01)),O),l=(N,z,B,O,F=t)=>{const G=new C().subVectors(z,N),k=o(B,B,G.length(),O,8);return k.position.copy(N).addScaledVector(G,.5),k.quaternion.setFromUnitVectors(new C(0,1,0),G.normalize()),F.add(k),k},c=e==="xuong"?12:e==="vutrang"?20:36,h=e==="xuong"?3.4:e==="vutrang"?5.2:8.6,f=n(s.vesselHull(c,h,new $e({map:bS(e),roughness:.5,metalness:.35}),e==="xuong"?.5:.8));e==="xuong"&&(f.scale.y=.7),e==="me"&&(f.scale.y=1.35),t.add(f);const u=e==="xuong"?.92:e==="vutrang"?1.4:1.95;i(r(c*.9,.06,h*.84,Je.deck),0,u,0);const p=[],m=[],x=(N,z,B=1)=>{const O=new vt;i(O,N,z,0),n(i(o(.35*B,.45*B,.5*B,Je.dark),0,.25*B,0,O));const F=n(i(r(.12*B,.75*B,1.2*B,Je.red),.45*B,.75*B,0,O));F.rotation.z=-.15;for(const G of[-.14,.14]){const k=i(o(.05*B,.06*B,1.8*B,Je.gun,8),1.1*B,.72*B,G*B,O);k.rotation.z=Math.PI/2}return n(i(r(.6*B,.35*B,.5*B,Je.gun),.1*B,.7*B,0,O)),p.push({yaw:O,muzzle:new C(2*B,.72*B,0)}),O},v=(N,z,B,O)=>{const F=new vt;i(F,N,z,B),F.rotation.z=.35,n(i(r(1.4,.7,.9,Je.dark),0,0,0,F));for(let G=0;G<O;G++)i(o(.11,.11,.05,Je.red,10),.71,(G%2-.5)*.3,(Math.floor(G/2)-(Math.ceil(O/2)-1)/2)*.28,F).rotation.z=Math.PI/2;m.push(new C(N+.8,z+.4,B))};let g=0,d=4,M=null;if(e==="xuong"){const N=-c*.12;n(i(a(1.5,.95,1.5,Je.dark,.18),N,u+.48,0));const z=i(a(.06,.62,1.4,Je.win,.02),N+.86,u+1.15,0);z.rotation.z=-.55,i(a(.9,.5,1.3,Je.red,.1),N-1,u+.25,0);const B=u+2.35;for(const[O,F]of[[N+.7,.75],[N+.7,-.75],[N-1.3,.75],[N-1.3,-.75]])n(l(new C(O,u+.05,F),new C(O-.1,B,F*.92),.045,Je.steel));n(i(a(2.4,.1,1.85,Je.red,.05),N-.35,B+.04,0));for(const O of[-.45,.45])i(new ye(new yn(.09,8,6),Je.lamp),N+.85,B-.05,O).userData.lamp=!0;for(const O of[-1,1]){const F=[];for(let k=0;k<=10;k++){const Q=k/10,H=-c/2+.3+Q*(c*.86);F.push(new C(H,u-.05+Q*Q*.35,O*(h/2-.05)*(1-Math.pow(Q,3)*.75)))}const G=new ci(new Ci(F),40,.3,10,!1);n(i(new ye(G,Je.tube),0,0,0)),i(new ye(new ci(new Ci(F.map(k=>k.clone().add(new C(0,.02,O*.29)))),40,.035,6,!1),Je.red),0,0,0)}for(const O of[-.7,0,.7])n(i(a(.62,.9,.46,Je.gun,.2),-c/2-.25,u+.3,O)),i(a(.5,.12,.48,Je.red,.05),-c/2-.25,u+.55,O),i(r(.16,1,.1,Je.gun),-c/2-.2,u-.6,O);x(c*.26,u,.85),i(a(1.4,.55,1.2,Je.tarp,.12),N-2.6,u+.28,0),is(t,N-.6,u,.35,0),is(t,c*.16,u,-.7,.4),g=N-1.35,d=2.6}else if(e==="vutrang"){const N=-c*.12;n(i(a(5.2,1.9,h*.78,Je.dark,.2),N,u+.95,0)),n(i(a(3.2,1.3,h*.62,Je.dark,.2),N+.4,u+2.55,0)),i(r(.05,.5,h*.55,Je.win),N+2.02,u+2.65,0);for(const z of[-1,1])i(r(2.4,.4,.05,Je.win),N+.4,u+2.65,z*(h*.31+.03));i(a(5.4,.18,h*.8,Je.red,.08),N,u+1.95,0),i(a(3.5,.12,h*.66,Je.red,.05),N+.4,u+3.25,0);for(const z of[-1,1])for(let B=0;B<5;B++){const O=N+2.8+B*1.55,F=z*h*(.4-B*.018);l(new C(O,u,F),new C(O,u+.9,F),.03,Je.steel)}for(const z of[-1,1])l(new C(N+2.8,u+.9,z*h*.4),new C(N+2.8+6.2,u+.9,z*h*.328),.035,Je.steel);is(t,N+3.4,u,1.3,-.3),is(t,N-2.9,u,-1.2,Math.PI),is(t,N+.4,u+1.9,1.85,.6),x(c*.3,u,1.05),v(N-1.6,u+2.1,0,6),n(i(o(.38,.45,1.6,Je.gun,12),N-2,u+3.6,0)),g=N+.4,d=6.5}else{const N=-c*.16;n(i(a(11,2.6,h*.8,Je.dark,.25),N,u+1.3,0)),n(i(a(7,2.2,h*.66,Je.dark,.25),N+.8,u+3.7,0)),n(i(a(4.2,1.7,h*.52,Je.dark,.22),N+1.4,u+5.65,0));for(const[F,G,k]of[[11.2,u+2.65,.8],[7.2,u+4.85,.66],[4.4,u+6.55,.52]])i(a(F,.2,h*k+.05,Je.red,.08),N+(F>10?0:F>6?.8:1.4),G,0);for(const F of[-1,1])for(let G=0;G<7;G++){const k=N+5.8+G*1.7;l(new C(k,u,F*h*.42),new C(k,u+1,F*h*.42*(1-G*.05)),.035,Je.steel)}for(const F of[-1,1])l(new C(N+5.8,u+1,F*h*.42),new C(N+5.8+10.2,u+1,F*h*.42*.7),.04,Je.steel);for(const[F,G,k,Q]of[[11,u+2.75,.8,0],[7,u+4.95,.66,.8]])for(const H of[-1,1]){const Z=H*(h*k/2-.12),he=N+Q-F/2+.2,X=N+Q+F/2-.2;l(new C(he,G+.75,Z),new C(X,G+.75,Z),.03,Je.steel);for(let U=he;U<=X+.01;U+=(X-he)/6)l(new C(U,G,Z),new C(U,G+.75,Z),.025,Je.steel)}for(const F of[-1,1])for(const G of[N-2.2,N-.6]){const k=n(i(new ye(new Os(.32,.9,4,12),Je.raft),G,u+3.15,F*(h*.4-.35)));k.rotation.z=Math.PI/2}for(const F of[-1,1]){const G=i(o(.22,.16,.36,Je.gun,12),N+3.4,u+6.75,F*.9);G.rotation.z=Math.PI/2,i(new ye(new Wu(.18,12),Je.lamp),N+3.59,u+6.75,F*.9).rotation.y=Math.PI/2}const z=N+.1,B=u+6.5;for(const[F,G]of[[[z-.6,B,-.9],[z,B+3.2,0]],[[z-.6,B,.9],[z,B+3.2,0]],[[z+.7,B,0],[z,B+3.2,0]]])n(l(new C(...F),new C(...G),.06,Je.steel));const O=i(new vt,z,B+3.35,0);M=O,n(i(a(.25,.2,3.2,Je.dark,.06),0,0,0,O)),i(o(.18,.22,.3,Je.gun,10),z,B+3.15,0),is(t,N+7,u,2.2,.3),is(t,N+9.5,u,-2,-.2),is(t,N-6.5,u,1.8,Math.PI),is(t,N+.8,u+2.6,-3.1,.8),i(r(.06,.6,h*.45,Je.win),N+3.52,u+5.8,0);for(const F of[-1,1]){for(let G=0;G<4;G++)i(r(1,.45,.05,Je.win),N-4+G*2.6,u+1.6,F*(h*.4+.03));i(r(5,.45,.05,Je.win),N+.8,u+3.9,F*(h*.33+.03))}x(c*.3,u,1.4),x(N-3.2,u+2.6,1.2),v(N+4.2,u+2.95,-1.4,6),v(N+4.2,u+2.95,1.4,6),v(N-5,u+2.95,0,8);for(const F of[-1.4,1.4])n(i(o(.6,.7,2.6,Je.gun,14),N-1.5,u+6,F));for(let F=0;F<3;F++)i(r(2.4,1,1.6,Je.tarp),c*.06+F*2.6,u+.5,(F%2-.5)*2.2);g=N+1.4,d=11}const _=e==="xuong"?u+2.4:e==="vutrang"?u+3.3:u+6.6;n(i(o(.05,.08,d,Je.gun,8),g,_+d/2,0));const R=e==="me"?4.2:e==="vutrang"?2.6:1.8,b=R*.66,E=new Bs(R,b,16,8);E.translate(-R/2,-b/2,0);const A=i(new ye(E,new $e({map:wS(),side:vn,roughness:.8})),g-.05,_+d,0),w={geo:E,base:E.attributes.position.array.slice(),mesh:A,radar:M};for(const[N,z]of[[g,_+d+.15],[c*.42,u+.4]]){const B=i(new ye(new yn(.12,8,6),Je.lamp),N,z,0);B.userData.lamp=!0}return{g:t,L:c,B:h,guns:p,pods:m,flag:w,hp:e==="xuong"?90:e==="vutrang"?220:1400,vmax:e==="xuong"?14:e==="vutrang"?9.5:7}}function ES(s,e,t){const n=s.geo.attributes.position,i=s.base;for(let r=0;r<n.count;r++){const o=i[r*3],a=i[r*3+1],l=-o;n.setZ(r,Math.sin(l*3.4-e*8*t+a*1.3)*.14*l)}n.needsUpdate=!0,s.geo.computeVertexNormals(),s.radar&&(s.radar.rotation.y=e*2.4)}const gt=(s,e)=>s+Math.random()*(e-s),qn=(s,e,t)=>Math.max(e,Math.min(t,s)),Ur=s=>Math.atan2(Math.sin(s),Math.cos(s)),ws=s=>(Math.round(s*10)/10).toString().replace(".",","),Js=s=>`${ws(s*100)} %`,ol=["","I","II","III"],Po={xuong:{ten:"Xuồng Hắc Long",R:85,turn:1.15,gun:{range:170,dmg:2.5,rate:6,acc:.34,on:1.6,off:1.4},drop:.45,score:120,k:2},vutrang:{ten:"Tàu vũ trang Hắc Long",R:200,turn:.6,gun:{range:220,dmg:2.5,rate:6,acc:.42,on:2,off:1.2},rocket:{every:4.5,range:340,n:1},drop:.8,score:250,k:2.6},me:{ten:"Tàu mẹ Hắc Long",R:270,turn:.28,gun:{range:260,dmg:2.5,rate:5,acc:.36,on:2,off:1.4},rocket:{every:7,range:400,n:3},launch:28,drop:1,score:1500,k:4.2}},Kt={smg:{range:150,rate:6,dmg:1.6,speed:420,acc:.7},mg:{range:270,rate:9,dmg:4.5,speed:600,acc:.8},water:{range:85},missile:{range:500,dmg:120,splash:14}},AS={1:["CHƯƠNG 1","Tay trắng ra khơi","Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu."],2:["CHƯƠNG 2","Tàu lậu có vũ trang","Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng."],3:["CHƯƠNG 3","Hải tặc Hắc Long","Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm."],4:["TRẬN CUỐI","Tàu mẹ Hắc Long","Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!"],5:["TUẦN TRA VÔ TẬN","Tàn quân Hắc Long","Các đợt hải tặc mạnh dần. Giữ vững vùng biển!"]};function RS(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,200,120,.8)"),t.addColorStop(1,"rgba(255,120,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new tn(s)}function CS(s){const{scene:e,camera:t,boat:n,ship:i,game:r,vessels:o,towers:a,cam:l,keys:c,isMobile:h}=s,f=(y,V)=>s.waveH(y,V),u=y=>document.getElementById(y),p=()=>new C,m=p(),x=p(),v=p(),g=pS({scene:e,camera:t,waveH:f,emitW:s.emitW,isMobile:h}),d={hp:100,hpMax:100,armor:0,fire:1,spd:1,lai:1,radar:!1,wp:{smg:0,mg:0,water:0,missile:!1},ammo:0,missiles:0,items:{ext:0,rep:0,smoke:0},burning:0,fireproof:0,smokeT:0,inv:0,dead:!1,deadT:0,firing:!1,btnFire:!1,ups:[],kills:0,picked:0,dealt:0,taken:0,flash:0,hpShow:100,deaths:0},M=s.QS.get("tudong")==="1";let _=0,R=0,b=0,E=!1,A=null,w=0,S=!1;const I={gun:new $e({color:2764597,roughness:.4,metalness:.8}),gunL:new $e({color:599e4,roughness:.5,metalness:.6}),olive:new $e({color:4937014,roughness:.8}),red:new $e({color:12986408,roughness:.45,metalness:.2}),white:new $e({color:15265007,roughness:.4,metalness:.25}),hole:new $e({color:723982,roughness:.9})},N=y=>s.shadowy(y),z=(y,V,Y,W,ie)=>(y.position.set(V,Y,W),ie.add(y),y),B=(y,V,Y,W)=>new ye(new an(y,V,Y),W),O=(y,V,Y,W,ie=12)=>new ye(new Vn(y,V,Y,ie),W),F=y=>(y.rotation.z=-Math.PI/2,y),G=new vt;G.position.set(8.55,s.deckY(8.55)-.02,0),n.add(G),G.visible=!1,N(z(O(.2,.3,.6,I.gun),0,.3,0,G));const k=new vt;k.position.y=.62,G.add(k),N(z(B(.55,.22,.34,I.gun),.05,.15,0,k)),N(z(F(O(.035,.045,1.5,I.gun,10)),.98,.17,0,k)),z(F(O(.06,.06,.2,I.gun,10)),1.66,.17,0,k),N(z(B(.05,.62,.95,I.gunL),.38,.22,0,k)).rotation.z=.12,N(z(B(.3,.2,.18,I.olive),-.04,.06,.27,k)),z(B(.24,.05,.05,I.gun),-.34,.17,0,k);const Q=new C(1.78,.17,0),H=new vt;H.position.set(4.15,s.deckY(4.15),0),n.add(H),H.visible=!1,N(z(O(.11,.17,.95,I.red),0,.47,0,H));const Z=new vt;Z.position.y=1,H.add(Z),N(z(new ye(new yn(.16,14,10),I.red),0,0,0,Z));const he=new vt;he.rotation.z=.22,Z.add(he),N(z(F(O(.05,.1,.9,I.gunL,12)),.45,0,0,he));const X=new C(.92,0,0),U=new vt;U.position.set(-3.05,4.82,-1),n.add(U),U.visible=!1,N(z(B(1.3,.16,.9,I.gun),0,.08,0,U)),N(z(O(.12,.16,.3,I.gun),0,.3,0,U));const J=new vt;J.position.y=.55,J.rotation.z=.32,U.add(J);const re=[];for(const y of[-.15,.15])for(const V of[-.18,.18])N(z(F(O(.13,.13,1.35,I.white,14)),0,y,V,J)),z(F(O(.1,.1,.02,I.hole,12)),.68,y,V,J),re.push(new C(.75,y,V));N(z(B(1.2,.08,.7,I.olive),0,-.3,0,J));const q=s.sailors.map(y=>{const V=new vt;return V.position.set(.22,1.33,-.06),V.visible=!1,y.add(V),z(B(.26,.09,.05,I.olive),.02,-.02,0,V),z(F(O(.018,.018,.5,I.gun,8)),.38,.01,0,V),z(B(.06,.16,.04,I.gun),.22,-.1,0,V),y.userData.ry0=y.rotation.y,V}),ne=()=>{G.visible=d.wp.mg>0,H.visible=d.wp.water>0,U.visible=d.wp.missile,q.forEach(y=>y.visible=d.wp.smg>0)};let Te=null;const Ue={},et={smg:.05,mg:.07,foe:.06,thep:.07,nuoc:.2,no:.05,nhat:.1};function ce(y,V,Y,W,ie,te,be,_e,Me,rt=.002){const ot=y.ctx,mt=ot.createBufferSource();mt.buffer=y.buf,mt.loop=!0,mt.playbackRate.value=.8+Math.random()*.4;const xt=ot.createBiquadFilter();xt.type=Y,xt.frequency.setValueAtTime(W,Me),ie!==W&&xt.frequency.exponentialRampToValueAtTime(ie,Me+_e),xt.Q.value=te;const Wt=ot.createGain();Wt.gain.setValueAtTime(1e-4,Me),Wt.gain.linearRampToValueAtTime(be,Me+rt),Wt.gain.exponentialRampToValueAtTime(1e-4,Me+_e),mt.connect(xt).connect(Wt).connect(V),mt.start(Me,Math.random()*1.5),mt.stop(Me+_e+.05)}function ve(y,V,Y,W,ie,te,be,_e){const Me=y.ctx,rt=Me.createOscillator();rt.type=Y,rt.frequency.setValueAtTime(W,_e),ie!==W&&rt.frequency.exponentialRampToValueAtTime(ie,_e+be);const ot=Me.createGain();ot.gain.setValueAtTime(1e-4,_e),ot.gain.linearRampToValueAtTime(te,_e+.004),ot.gain.exponentialRampToValueAtTime(1e-4,_e+be),rt.connect(ot).connect(V),rt.start(_e),rt.stop(_e+be+.05)}function D(y,V=1){const Y=s.getAudio();if(!Y||!s.soundOn()||V<=.01)return;const W=Y.ctx,ie=W.currentTime;if(et[y]&&(Ue[y]||0)>ie-et[y])return;if(Ue[y]=ie,!Te||Te.c!==W){const be=W.createDynamicsCompressor();be.threshold.value=-16,be.ratio.value=6,be.connect(W.destination);const _e=W.createGain();_e.gain.value=.9,_e.connect(be),Te={c:W,g:_e}}const te=Te.g;if(y==="smg")ce(Y,te,"bandpass",2200,1400,.9,.22,.06,ie),ce(Y,te,"lowpass",700,300,.7,.16,.05,ie);else if(y==="mg")ce(Y,te,"lowpass",1300,380,.8,.42,.13,ie),ve(Y,te,"sine",120,45,.35,.11,ie),ce(Y,te,"bandpass",3200,3200,1,.1,.03,ie);else if(y==="foe")ce(Y,te,"bandpass",1500,900,.9,.2*V,.07,ie);else if(y==="mis")ce(Y,te,"bandpass",420,2600,1.2,.34,.95,ie,.03),ve(Y,te,"sawtooth",190,80,.05,.7,ie);else if(y==="no")ce(Y,te,"lowpass",700,110,.7,.95*V,1.7,ie),ve(Y,te,"sine",75,26,.8*V,.9,ie),ce(Y,te,"bandpass",2600,1200,.8,.3*V,.16,ie);else if(y==="thep")ve(Y,te,"triangle",1250,1180,.12*V,.3,ie),ve(Y,te,"triangle",1810,1700,.08*V,.24,ie),ce(Y,te,"highpass",4e3,4e3,.7,.16*V,.04,ie);else if(y==="nhat"){const be=[0,4,7,12,16,19];for(let _e=0;_e<3+V;_e++)ve(Y,te,"sine",880*Math.pow(2,be[_e]/12),880*Math.pow(2,be[_e]/12),.12,.55,ie+_e*.07),ve(Y,te,"triangle",1760*Math.pow(2,be[_e]/12),1760*Math.pow(2,be[_e]/12),.03,.3,ie+_e*.07)}else if(y==="xit")ce(Y,te,"highpass",2600,1800,.6,.32,1.3,ie,.05);else if(y==="nuoc")ce(Y,te,"bandpass",900,700,.8,.09,.3,ie,.03);else if(y==="canh")for(let be=0;be<3;be++)ve(Y,te,"square",660,660,.05,.16,ie+be*.38),ve(Y,te,"square",880,880,.05,.16,ie+be*.38+.18)}const Ne=y=>qn(1.15-y/450,0,1);function ge(y,V,Y){d.picked++;const W=(te,be)=>d.ups.push({id:y,ten:te,undo:be});let ie="";if(y==="giap"){const te=d.armor;d.armor=Math.min(.6,te+.05*Y);const be=d.armor-te;W("Giáp",()=>d.armor=Math.max(0,d.armor-be)),ie=`Giáp +${Js(be)} → ${Js(d.armor)}`}else if(y==="hoa-luc"){const te=.1*Y;d.fire+=te,W("Hoả lực",()=>d.fire-=te),ie=`Hoả lực +${Js(te)} → ×${ws(d.fire)}`}else if(y==="dong-co"){const te=d.spd;d.spd=Math.min(1.6,te+.06*Y);const be=d.spd-te;W("Tốc độ",()=>d.spd-=be),ie=`Tốc độ +${Js(be)} → ×${ws(d.spd)}`}else if(y==="banh-lai"){const te=.12*Y;d.lai+=te,W("Lái",()=>d.lai-=te),ie=`Lái +${Js(te)} → ×${ws(d.lai)}`}else if(y==="than-tau"){const te=Math.round(20*Y);d.hpMax+=te,d.hp=Math.min(d.hpMax,d.hp+te),W("Thân tàu",()=>{d.hpMax-=te,d.hp=Math.min(d.hp,d.hpMax)}),ie=`Thân tàu tối đa +${te} (hồi ${te})`,g.number(ke(),"+"+te,"heal")}else if(y==="radar")d.radar=!0,W("Radar cải tiến",()=>d.radar=!1),ie="Radar hiện mọi thùng hàng và hải tặc ở xa";else if(y==="sung-tieu-lien")d.wp.smg=Math.min(3,d.wp.smg+1),W("Tiểu liên",()=>d.wp.smg=Math.max(0,d.wp.smg-1)),ie=`Ba chiến sĩ ở mũi tàu · cấp ${ol[d.wp.smg]} · tầm 150 m`;else if(y==="sung-may")d.wp.mg=Math.min(3,d.wp.mg+1),d.ammo+=200,W("Súng máy",()=>d.wp.mg=Math.max(0,d.wp.mg-1)),ie=`Súng máy cấp ${ol[d.wp.mg]} · +200 viên (${d.ammo})`;else if(y==="phao-nuoc")d.wp.water=Math.min(3,d.wp.water+1),W("Pháo nước",()=>d.wp.water=Math.max(0,d.wp.water-1)),ie=`Pháo nước cấp ${ol[d.wp.water]} · tầm ${Kt.water.range} m`;else if(y==="ten-lua"){const te=Math.round(3*Y);d.wp.missile=!0,d.missiles+=te,W("Bệ phóng tên lửa",()=>d.wp.missile=!1),ie=`+${te} quả tên lửa (${d.missiles}) · phím R`}else if(y==="hop-dan"){const te=Math.round(150*Y);d.ammo+=te,ie=`+${te} viên 12,7 mm (${d.ammo})`}else y==="binh-chua-chay"?(d.items.ext++,ie=`Bình chữa cháy: ${d.items.ext} · phím Z`):y==="bo-sua-chua"?(d.items.rep++,ie=`Bộ sửa chữa: ${d.items.rep} · phím X`):y==="man-khoi"&&(d.items.smoke++,ie=`Lựu đạn khói: ${d.items.smoke} · phím V`);return ne(),De=!0,ie}function Ce(y){return y==="giap"?d.armor<.6:y==="dong-co"?d.spd<1.6:y==="radar"?!d.radar:y==="sung-tieu-lien"?d.wp.smg<3:y==="sung-may"?d.wp.mg<3:y==="phao-nuoc"?d.wp.water<3:y==="hop-dan"?d.wp.mg>0:!0}const Re=(y,V,Y)=>a.some(W=>Math.hypot(y-W.grp.position.x-W.ox,V-W.grp.position.z-W.oz)<W.R+Y),We=yS({scene:e,camera:t,ship:i,game:r,towers:a,waveH:f,fx:g,isMobile:h,onPickup:ge,itemOk:Ce,sfx:D,avoid:(y,V)=>Re(y,V,30),canPick:()=>!d.dead}),ke=()=>v.set(i.pos.x,n.position.y+6,i.pos.z).clone(),L=document.createElement("div");L.id="cd",L.innerHTML=`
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
  </div></div>`,document.body.appendChild(L),L.querySelectorAll(".ico[data-i]").forEach(y=>Oo(y,y.dataset.i));const T=u("cdHud"),ee=u("cdFire"),ue=u("cdMis"),de=u("cdBanner"),le=u("cdAim"),Ve=u("cdBoss"),Le={r:L.querySelector("#cdVig .r"),o:L.querySelector("#cdVig .o"),w:L.querySelector("#cdVig .w")};let De=!0,at="";T.addEventListener("click",()=>T.classList.toggle("open")),ee.addEventListener("pointerdown",y=>{ee.setPointerCapture(y.pointerId),d.btnFire=!0});for(const y of["pointerup","pointercancel"])ee.addEventListener(y,()=>d.btnFire=!1);ue.addEventListener("pointerdown",()=>mo()),L.querySelectorAll("#cdItems button").forEach(y=>y.addEventListener("pointerdown",V=>{V.preventDefault(),Vs(y.dataset.k)})),addEventListener("keydown",y=>{y.repeat||(y.code==="KeyR"&&mo(),y.code==="KeyZ"&&Vs("ext"),y.code==="KeyX"&&Vs("rep"),y.code==="KeyV"&&Vs("smoke"))}),u("cdRevive").onclick=fi,u("cdAgain").onclick=()=>location.reload();let xe=0;function Ge(y,V,Y,W){de.querySelector("em").textContent=y,de.querySelector("b").textContent=V,de.querySelector("span").textContent=Y,de.classList.toggle("pir",!!W),de.classList.remove("in"),de.offsetWidth,de.classList.add("in"),xe=4.6}function Ke(y){_=y;const V=AS[y];Ge(V[0],V[1],V[2],y>=3),y>=3&&D("canh"),y===2&&s.toast("Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!","bad"),y===3&&(R=0,se(0),b=70),y===4&&oe(),y===5&&(b=25)}function nt(y){T.classList.toggle("on",r.started),ee.classList.toggle("on",r.started),ue.classList.toggle("on",r.started&&d.wp.missile),u("cdItems").classList.toggle("on",r.started),d.hpShow+=(d.hp-d.hpShow)*(1-Math.exp(-y*2.5));const V=qn(d.hp/d.hpMax,0,1);u("cdHpU").style.width=(V*100).toFixed(1)+"%",u("cdHpS").style.width=(qn(d.hpShow/d.hpMax,0,1)*100).toFixed(1)+"%",u("cdHpU").style.background=V>.5?"":V>.25?"linear-gradient(90deg,#ff9a3c,#ffc24a)":"linear-gradient(90deg,#ff3b30,#ff7a5a)";const Y=[Math.ceil(d.hp),d.hpMax,d.burning>0,d.armor,d.fire,d.spd,d.lai,d.wp.smg,d.wp.mg,d.wp.water,d.wp.missile,d.ammo,d.missiles,d.items.ext,d.items.rep,d.items.smoke].join("|");if(Y===at&&!De)return;at=Y,De=!1,u("cdHpT").textContent=`${Math.max(0,Math.ceil(d.hp))}/${d.hpMax}`,u("cdBurn").style.display=d.burning>0?"block":"none",u("cdA").textContent=Js(d.armor),u("cdF").textContent="×"+ws(d.fire),u("cdS").textContent="×"+ws(d.spd),u("cdL").textContent="×"+ws(d.lai);const W=[];d.wp.smg&&W.push(["sung-tieu-lien","Tiểu liên",d.wp.smg,"∞"]),d.wp.mg&&W.push(["sung-may","Súng máy 12,7",d.wp.mg,`${d.ammo} viên`]),d.wp.water&&W.push(["phao-nuoc","Pháo nước",d.wp.water,"∞"]),(d.wp.missile||d.missiles)&&W.push(["ten-lua","Tên lửa",0,`${d.missiles} quả`]);const ie=u("cdWps");ie.innerHTML=W.length?W.map(Me=>`<div class="wp"><i class="ico" data-i="${Me[0]}"></i><b>${Me[1]}</b>${Me[2]?`<em>${ol[Me[2]]}</em>`:""}<span${Me[0]==="sung-may"&&d.ammo===0?' class="out"':""}>${Me[3]}</span></div>`).join(""):'<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>',ie.querySelectorAll(".ico[data-i]").forEach(Me=>Oo(Me,Me.dataset.i));const te=Me=>Me[0]==="sung-may"?String(d.ammo):Me[0]==="ten-lua"?String(d.missiles):"∞",be=W.map(Me=>`<span title="${Me[1]}"><i class="ico" data-i="${Me[0]}"></i><b${Me[0]==="sung-may"&&d.ammo===0?' class="out"':""}>${te(Me)}</b></span>`);d.armor>0&&be.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${Js(d.armor)}</b></span>`);const _e=u("cdRow");_e.innerHTML=be.length?be.join(""):'<span class="none">Chưa có vũ khí</span>',_e.querySelectorAll(".ico[data-i]").forEach(Me=>Oo(Me,Me.dataset.i)),ue.querySelector("b").textContent=d.missiles;for(const Me of L.querySelectorAll("#cdItems button")){const rt=d.items[Me.dataset.k];Me.querySelector("b").textContent=rt,Me.classList.toggle("none",!rt)}}const Pe=[];function ft(y){let V=null,Y=y;for(const W of Pe)!W.dead&&W.d<Y&&(Y=W.d,V=W);for(const W of o)W.lau&&W.state==="chay"&&W.d<Y&&(Y=W.d,V=W);return V}const it=(y,V)=>V.set(Math.cos(y.head)*y.v,0,-Math.sin(y.head)*y.v),St=()=>Math.max(d.wp.smg?Kt.smg.range:0,d.wp.mg?Kt.mg.range:0,d.wp.water?Kt.water.range:0,d.wp.missile&&d.missiles?Kt.missile.range:0),j=[];function Ie(y,V,Y,W,ie,te,be=0){const _e=!!V,Me=_e?m.set(V.pos.x,V.g.position.y+1.4,V.pos.z):m.set(i.pos.x,n.position.y+2,i.pos.z),rt=y.distanceTo(Me)/W,ot=Math.random()<Y;let mt;if(ot)_e?mt=Me.clone().add(it(V,x).multiplyScalar(rt)).add(x.set(gt(-1.5,1.5),gt(-.6,1.2),gt(-1.5,1.5))):mt=n.localToWorld(x.set(gt(-9,8),gt(1.6,4.2),gt(-1.6,1.6))).clone().addScaledVector(s.shipVel,rt);else{const Ii=Math.random()*6.283,Di=gt(3,11);mt=Me.clone().add(_e?it(V,x).multiplyScalar(rt):x.copy(s.shipVel).multiplyScalar(rt)),mt.x+=Math.cos(Ii)*Di,mt.z+=Math.sin(Ii)*Di,mt.y=f(mt.x,mt.z)}const xt=mt.clone().sub(y),Wt=xt.length();xt.divideScalar(Math.max(Wt,.001));const Un=_e&&Math.random()<.1;return j.push({p:y.clone(),d:xt,sp:W,left:Wt,hit:ot,tgt:V,mine:_e,dmg:Un?ie*1.8:ie,crit:Un,col:te,fireCh:be}),xt}function ae(y){let V=0;for(let Y=j.length-1;Y>=0;Y--){const W=j[Y],ie=W.sp*y;if(ie>=W.left){W.p.addScaledVector(W.d,W.left),W.hit?W.mine?W.tgt.dead?g.splash(W.p,.5):(pe(W.tgt,W.dmg,W.p,W.crit),g.sparks(W.p,5)):lt(W.dmg,W.p,W.fireCh):g.splash(W.p,.55),j.splice(Y,1);continue}W.p.addScaledVector(W.d,ie),W.left-=ie,V<g.NTR&&g.tracer(V++,W.p,m.copy(W.p).addScaledVector(W.d,-Math.min(7,W.sp*.016)),W.col)}g.tracerEnd(V)}function pe(y,V,Y,W){d.dealt+=V,g.number(Y,Math.round(V).toString(),W?"crit":""),y.isFoe?ze(y,V):He(y,V),D("thep",.35*Ne(y.d))}function He(y,V){y.hp===void 0&&(y.hp=y.hpMax=160),y.state==="chay"&&(y.hp=Math.max(y.hpMax*.25,y.hp-V),y.hp<=y.hpMax*.25+.01&&(y.state="dung",y.prog=0,r.score+=50,s.toast(`Tàu ${y.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`,"good")))}function ze(y,V){y.dead||(y.hp-=V,y.hitT=.12,y.hp<=0&&hn(y))}function lt(y,V,Y=0){if(d.dead||d.inv>0||r.over&&!E)return;const W=y*(1-d.armor);d.hp-=W,d.taken+=W,d.flash=Math.min(1,d.flash+.3+W/25),l.shake=Math.max(l.shake,Math.min(.85,.12+W/28)),V&&(g.sparks(V,7),g.number(V,"-"+ws(W),"me")),D("thep"),Y&&d.fireproof<=0&&Math.random()<Y&&Xt(),d.hp<=0&&Et()}function Xt(){d.burning<=0&&s.toast("Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).","bad"),d.burning=30}function hn(y){y.dead=!0,y.sinkT=0,y.hp=0,d.kills++;const V=Po[y.type];r.score+=V.score;const Y=x.set(y.pos.x,y.g.position.y+1,y.pos.z);g.explode(Y,V.k),setTimeout(()=>!y.gone&&g.explode(v.set(y.pos.x+gt(-3,3),y.g.position.y+2,y.pos.z+gt(-3,3)),V.k*.6),280),D("no",Ne(y.d)*(y.type==="me"?1:.8)),l.shake=Math.max(l.shake,qn(V.k/(1+y.d/60),.1,.9)),y.type==="me"?We.dropFrom(y.pos.x,y.pos.z,"trum"):Math.random()<V.drop&&We.dropFrom(y.pos.x,y.pos.z,"haitac"),y.type==="vutrang"&&s.toast("Đã đánh chìm tàu vũ trang Hắc Long!","good"),y===A&&(Ve.hidden=!0,A=null,Pe.forEach(W=>{W.dead||(W.flee=!0)}),setTimeout(()=>s.win("Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…"),2600),_=4.5)}function Et(){d.dead=!0,d.deadT=0,d.hp=0,d.burning=0,d.deaths++,d.btnFire=!1;const y=x.set(i.pos.x,n.position.y+2,i.pos.z);g.explode(y,3.2),setTimeout(()=>g.explode(v.set(i.pos.x+gt(-5,5),n.position.y+3,i.pos.z+gt(-3,3)),2),450),D("no",1),l.shake=1,s.toast("Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!","bad")}function Gn(){const y=performance.now()/1e3-r.t0;u("cdDeadBody").innerHTML=`<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(y/60)).padStart(2,"0")}:${String(Math.floor(y%60)).padStart(2,"0")}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${r.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${d.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(d.dealt)}</b></div></div>
      <p>${d.ups.length?"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.":"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử."}</p>`,u("cdDead").hidden=!1}function fi(){let y="";if(d.ups.length){const V=Math.floor(Math.random()*d.ups.length),Y=d.ups.splice(V,1)[0];Y.undo(),y=Y.ten}d.dead=!1,d.deadShown=!1,d.deadT=0,d.hp=Math.round(d.hpMax*.6),d.hpShow=d.hp,d.inv=5,d.burning=0,d.fireproof=3,n.visible=!0,ne(),De=!0,i.throttle=Math.max(i.throttle,.5),u("cdDead").hidden=!0,s.toast(y?`Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${y}.`:"Tàu HQ 14-01-09 trở lại chiến đấu.","info")}function Vs(y){if(!(!r.started||d.dead||!d.items[y])){if(y==="ext"){d.items.ext--,d.burning=0,d.fireproof=10,D("xit");for(let V=0;V<40;V++){const Y=gt(-8,7),W=gt(-1.8,1.8);n.localToWorld(m.set(Y,3.4,W)),s.emitW(m.x,m.y,m.z,gt(-2,2),gt(1,4),gt(-2,2),gt(.6,1.2),gt(.4,.8))}s.toast("Đã dập lửa! Chống cháy 10 giây.","good")}if(y==="rep"){if(d.hp>=d.hpMax)return;d.items.rep--;const V=Math.min(40,d.hpMax-d.hp);d.hp+=V,g.number(ke(),"+"+Math.round(V),"heal"),D("nhat",0)}y==="smoke"&&(d.items.smoke--,d.smokeT=8,D("xit"),s.toast("Thả màn khói! Địch khó ngắm trong 8 giây.","info")),De=!0}}const xa=RS(),di={body:new Vn(.09,.09,1.1,10),nose:new ao(.09,.3,10),fin:new an(.22,.02,.36)},$i={mine:new $e({color:15265007,roughness:.35,metalness:.4}),foe:new $e({color:3807770,roughness:.5,metalness:.4}),tip:new $e({color:12986408,roughness:.4})};function po(y){const V=new vt,Y=new ye(di.body,y?$i.mine:$i.foe);Y.rotation.z=-Math.PI/2,V.add(Y);const W=new ye(di.nose,$i.tip);W.rotation.z=-Math.PI/2,W.position.x=.7,V.add(W);for(let te=0;te<4;te++){const be=new ye(di.fin,y?$i.mine:$i.foe);be.position.x=-.45,be.rotation.x=te*Math.PI/4*2,V.add(be)}const ie=new ql(new ha({map:xa,color:new we(4,2.4,1),blending:ri,depthWrite:!1,transparent:!0,fog:!1}));return ie.position.x=-.75,ie.scale.setScalar(y?1.6:1.3),V.add(ie),e.add(V),V}const ms=[],Li=[];function mo(){if(!r.started||d.dead||w>0)return;if(!d.wp.missile){r.started&&s.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".',"info");return}if(d.missiles<=0){s.toast("Hết tên lửa.","info");return}let y=null,V=Kt.missile.range;for(const be of Pe)!be.dead&&be.d<V&&(V=be.d,y=be);if(y||(y=ft(Kt.missile.range)),!y){s.toast("Không có mục tiêu trong tầm 500 m.","info");return}d.missiles--,w=.5,De=!0,J.updateMatrixWorld(!0);const Y=re[d.missiles%4],W=J.localToWorld(Y.clone()),ie=J.localToWorld(Y.clone().add(x.set(1,0,0))).sub(W).normalize(),te=po(!0);te.position.copy(W),ms.push({m:te,p:W,v:ie.clone().multiplyScalar(26),t:0,tgt:y}),g.muzzle(W,ie,1.6),D("mis")}function Gs(y,V,Y,W,ie){g.explode(y,V);const te=Math.hypot(y.x-i.pos.x,y.z-i.pos.z);if(D("no",Ne(te)*.85),l.shake=Math.max(l.shake,qn(V*.9/(1+te/50),0,.8)),Y){ie&&pe(ie,W,v.set(y.x,y.y+2,y.z),Math.random()<.15);for(const be of Pe){if(be.dead||be===ie)continue;const _e=Math.hypot(be.pos.x-y.x,be.pos.z-y.z);_e<Kt.missile.splash&&pe(be,W*.5*(1-_e/Kt.missile.splash),v.set(be.pos.x,be.g.position.y+2,be.pos.z),!1)}ie&&ie.isFoe&&!ie.dead&&(ie.burn=6)}}function _a(y){for(let V=ms.length-1;V>=0;V--){const Y=ms[V];Y.t+=y;const W=Y.tgt,ie=W&&!(W.isFoe?W.dead:W.state!=="chay"),te=Math.min(135,26+Y.t*140);if(ie&&Y.t>.25){const _e=m.set(W.pos.x,W.g.position.y+1.2,W.pos.z).sub(Y.p).normalize(),Me=x.copy(Y.v).normalize();Me.lerp(_e,1-Math.exp(-y*5)).normalize(),Y.v.copy(Me).multiplyScalar(te)}else Y.v.setLength(te);Y.p.addScaledVector(Y.v,y),Y.m.position.copy(Y.p),Y.m.quaternion.setFromUnitVectors(m.set(1,0,0),x.copy(Y.v).normalize()),g.rocketTrail(Y.p,x,y,1.1);const be=ie&&Math.hypot(W.pos.x-Y.p.x,W.pos.z-Y.p.z)<(W.isFoe?W.m.L*.45+2:6)&&Y.p.y<W.g.position.y+7;(be||Y.t>7||Y.p.y<f(Y.p.x,Y.p.z)-.3)&&(Gs(Y.p,1.2,!0,Kt.missile.dmg*d.fire,be?W:null),e.remove(Y.m),ms.splice(V,1))}for(let V=Li.length-1;V>=0;V--){const Y=Li[V];Y.u+=Y.sp*y/Y.L;const W=Math.min(1,Y.u);if(m.lerpVectors(Y.a,Y.b,W),m.y+=Math.sin(W*Math.PI)*Y.L*.07,x.copy(m).sub(Y.m.position).normalize(),Y.m.position.copy(m),x.lengthSq()>.5&&Y.m.quaternion.setFromUnitVectors(v.set(1,0,0),x),g.rocketTrail(m,x,y,.8),Y.u>=1){const ie=s.fwd,te=m.x-i.pos.x,be=m.z-i.pos.z,_e=qn(te*ie.x+be*ie.z,-10,10),Me=Math.hypot(te-ie.x*_e,be-ie.z*_e);Gs(m,Me<4.5?1.1:.8,!1),Me<4.5&&lt(16,v.set(m.x,n.position.y+3,m.z),.35),e.remove(Y.m),Li.splice(V,1)}}}function Ma(y,V){const Y=Math.hypot(i.pos.x-V.x,i.pos.z-V.z),W=72,ie=Y/W,te=new C(i.pos.x+s.shipVel.x*ie+gt(-3,3),0,i.pos.z+s.shipVel.z*ie+gt(-3,3));te.y=f(te.x,te.z)+1.2;const be=po(!1);be.position.copy(V),Li.push({m:be,a:V.clone(),b:te,L:Math.max(10,V.distanceTo(te)),u:0,sp:W}),g.muzzle(V,m.copy(te).sub(V).normalize(),1.4),D("mis")}const hc={vesselHull:s.vesselHull,shadowy:s.shadowy};let uc=0;function Ws(y,V,Y){const W=TS(hc,y);e.add(W.g);const ie=document.createElement("div");ie.className="mk foe"+(y==="me"?" boss":""),ie.innerHTML='<i class="ico"></i><span></span><div class="hpb"><u></u></div>',Oo(ie.querySelector(".ico"),"co-hai-tac"),u("marks").appendChild(ie);const te={isFoe:!0,id:++uc,type:y,m:W,g:W.g,pos:new C(V,0,Y),head:Math.atan2(-(i.pos.z-Y),i.pos.x-V),v:W.vmax*.6,hp:W.hp,hpMax:W.hp,vmax:W.vmax,d:1e9,dead:!1,sinkT:0,gone:!1,el:ie,txt:"",orbit:Math.random()<.5?-1:1,gunT:W.guns.map(()=>gt(0,.5)),burst:gt(0,1),burstOn:!1,rocketT:gt(1.5,3),salvo:0,salvoT:0,launchT:Po[y].launch||0,slow:0,burn:0,bumpT:0,flee:!1,hitT:0,wobble:gt(0,100)};return Pe.push(te),te}function P(y,V){for(let Y=0;Y<40;Y++){const W=i.head+gt(-V,V),ie=y+gt(-60,60),te=i.pos.x+Math.cos(W)*ie,be=i.pos.z-Math.sin(W)*ie;if(!Re(te,be,60))return[te,be]}return[i.pos.x+Math.cos(i.head)*y,i.pos.z-Math.sin(i.head)*y]}const $=(y,V)=>{const Y=Ur(Math.atan2(-(V-i.pos.z),y-i.pos.x)-i.head);return Math.abs(Y)<.6?"phía trước mũi tàu":Math.abs(Y)>2.5?"phía sau lái":Y>0?"mạn trái":"mạn phải"};function se(y,V=650){const Y=Pe.filter(Me=>!Me.dead).length,W=Math.max(0,6-Y);let ie=y===0?2:Math.min(4,2+Math.floor(y/2)),te=y===0?0:Math.min(3,Math.floor((y+1)/2));for(;ie+te>W&&ie>1;)ie--;for(;ie+te>W&&te>0;)te--;if(ie+te===0||W===0)return;const[be,_e]=P(V,1.5);for(let Me=0;Me<ie+te;Me++)Ws(Me<te?"vutrang":"xuong",be+gt(-45,45),_e+gt(-45,45));s.toast(`Hải tặc Hắc Long: ${ie} xuồng cao tốc${te?` + ${te} tàu vũ trang`:""} đang lao tới từ ${$(be,_e)}!`,"bad"),y>0&&D("canh")}function oe(y=620){const[V,Y]=P(y,1.2);A=Ws("me",V,Y),Ws("xuong",V+30,Y+25),Ws("xuong",V-30,Y-25),Ve.hidden=!1,s.toast(`Tàu mẹ Hắc Long xuất hiện ${$(V,Y)}! Đánh chìm nó!`,"bad")}function K(y,V,Y){const W=Po[y.type],ie=y.pos.x,te=y.pos.z,be=i.pos.x-ie,_e=i.pos.z-te,Me=Math.hypot(be,_e)||1;if(y.d=Me,y.dead)y.sinkT+=V,y.sinkT<6&&g.burn(m.set(y.pos.x,y.g.position.y+1.5,y.pos.z),y.type==="me"?2:1.2,V),y.v*=Math.exp(-V*.8);else{const sn=be/Me,bn=_e/Me;let En,pi;if(y.flee||r.over&&!E)En=-sn,pi=-bn,Me>950&&(y.gone=!0);else{const An=W.R+Math.sin(Y*.13+y.wobble)*W.R*.2,Ki=qn((Me-An)/60,-1.6,1.6);En=-bn*y.orbit+sn*Ki,pi=sn*y.orbit+bn*Ki}for(const An of Pe){if(An===y||An.dead)continue;const Ki=ie-An.pos.x,mr=te-An.pos.z,Rn=Math.hypot(Ki,mr);Rn<45&&Rn>.1&&(En+=Ki/Rn*(45-Rn)/25,pi+=mr/Rn*(45-Rn)/25)}for(const An of a){const Ki=ie-An.grp.position.x-An.ox,mr=te-An.grp.position.z-An.oz,Rn=Math.hypot(Ki,mr)||1,dc=An.R+70-Rn;dc>0&&(En+=Ki/Rn*dc/28,pi+=mr/Rn*dc/28),Rn<An.R+6&&(y.pos.x+=Ki/Rn*(An.R+6-Rn),y.pos.z+=mr/Rn*(An.R+6-Rn))}const mi=Math.atan2(-pi,En),ya=Ur(mi-y.head);y.head+=qn(ya,-W.turn*V,W.turn*V);const fc=y.vmax*(y.slow>0?.45:1)*(Math.abs(ya)>1.2?.75:1);y.v+=(fc-y.v)*(1-Math.exp(-V*.8))}const rt=Math.cos(y.head),ot=-Math.sin(y.head);y.pos.x+=rt*y.v*V,y.pos.z+=ot*y.v*V;const mt=y.m.L*.45+9;if(!y.dead&&!d.dead&&Me<mt){const sn=-be/Me,bn=-_e/Me,En=mt-Me;if(y.pos.x+=sn*En*.6,y.pos.z+=bn*En*.6,i.pos.x-=sn*En*.4,i.pos.z-=bn*En*.4,y.bumpT<=0){y.bumpT=1.2;const pi=Math.abs(i.v)+y.v*.6,mi=5+pi*1.1;lt(mi,m.set(i.pos.x-sn*6,n.position.y+2,i.pos.z-bn*6)),pe(y,mi*2,x.set(y.pos.x,y.g.position.y+2,y.pos.z),!1)}}y.bumpT-=V,y.slow-=V,y.hitT-=V;const xt=y.pos.x,Wt=y.pos.z,Un=y.m.L*.35,Ii=y.m.B*.45,Di=f(xt+rt*Un,Wt+ot*Un),pr=f(xt-rt*Un,Wt-ot*Un),wf=f(xt-ot*Ii,Wt+rt*Ii),Tf=f(xt+ot*Ii,Wt-rt*Ii),em=y.dead?Math.pow(y.sinkT,1.4)*.55:0;if(y.g.position.set(xt,(Di+pr+wf+Tf)/4-(y.type==="me"?.35:.15)-em,Wt),y.g.rotation.set(-Math.atan2(wf-Tf,Ii*2)*.7+(y.dead?Math.min(.5,y.sinkT*.07):0),y.head,Math.atan2(Di-pr,Un*2)*.8+(y.v>8?.05:0)-(y.dead?Math.min(.35,y.sinkT*.05):0)),y.g.updateMatrixWorld(!0),y.dead){y.sinkT>9&&(y.gone=!0);return}if(Me<800&&y.v>2){const sn=50*Math.min(1,y.v/10)*V;for(let bn=sn;bn>0;bn-=1)if(bn>=1||Math.random()<bn){const En=xt-rt*y.m.L*.48,pi=Wt-ot*y.m.L*.48;if(s.emitW(En+gt(-1,1),y.g.position.y+.1,pi+gt(-1,1),-rt*1.5,.4+Math.random()*1.4,-ot*1.5,2+Math.random()*2,.5+Math.random()*.6*(y.m.B/4)),y.v>7){const mi=Math.random()<.5?-1:1,ya=xt+rt*y.m.L*.38,fc=Wt+ot*y.m.L*.38;s.emitW(ya-ot*mi*y.m.B*.5,y.g.position.y+.2,fc+rt*mi*y.m.B*.5,-ot*mi*2.6,1+Math.random()*2,rt*mi*2.6,.7,.4)}}}if(Me<420&&ES(y.m.flag,Y,1+y.v/10),y.hp/y.hpMax<.4&&g.blackSmoke(m.set(xt,y.g.position.y+2.5,Wt),y.type==="me"?1.6:1,V,rt*y.v,ot*y.v),y.burn>0&&(y.burn-=V,g.burn(m.set(xt+gt(-1,1),y.g.position.y+1.6,Wt+gt(-1,1)),y.type==="me"?1.6:1,V,rt*y.v,ot*y.v),ze(y,4*V),y.dead))return;const tm=Math.atan2(-_e,be);for(const sn of y.m.guns)sn.yaw.rotation.y+=Ur(tm-y.head-sn.yaw.rotation.y)*(1-Math.exp(-V*4));if(!(d.dead||y.flee||r.over&&!E||!r.started)){if(y.burst-=V,y.burst<=0&&(y.burstOn=!y.burstOn,y.burst=y.burstOn?W.gun.on:W.gun.off),y.burstOn&&Me<W.gun.range&&y.m.guns.forEach((sn,bn)=>{for(y.gunT[bn]-=V;y.gunT[bn]<=0;){y.gunT[bn]+=1/W.gun.rate;const En=sn.yaw.localToWorld(sn.muzzle.clone()),pi=W.gun.acc*(d.smokeT>0?.25:1)*(1-.35*Me/W.gun.range)*(1-Math.min(.35,Math.abs(i.v)/40)),mi=Ie(En,null,pi,380,W.gun.dmg,[3.2,.7,.4],.03);g.muzzle(En,mi,y.type==="xuong"?.8:1),D("foe",Ne(Me))}}),W.rocket&&(y.rocketT-=V,y.rocketT<=0&&Me<W.rocket.range&&Me>40&&(y.rocketT=W.rocket.every,y.salvo=W.rocket.n,y.salvoT=0),y.salvo>0&&(y.salvoT-=V,y.salvoT<=0))){y.salvo--,y.salvoT=.28;const sn=y.m.pods[y.salvo%y.m.pods.length];Ma(y,y.g.localToWorld(sn.clone()))}W.launch&&(y.launchT-=V,y.launchT<=0&&(y.launchT=W.launch,Pe.filter(sn=>!sn.dead).length<6&&(Ws("xuong",xt-rt*22,Wt-ot*22),s.toast("Tàu mẹ Hắc Long thả thêm một xuồng cướp!","bad"))))}}let Ae=0,Fe=0,Xe=0,qe=0;const st=(y,V,Y)=>(n.worldToLocal(v.copy(y)),Math.atan2(-(v.z-Y),v.x-V));function ut(y){const V=d.firing&&!d.dead&&r.started,Y=d.wp.smg?ft(Kt.smg.range):null;if(s.sailors.forEach(ie=>{const te=Y?st(m.set(Y.pos.x,Y.g.position.y+1,Y.pos.z),ie.position.x,ie.position.z):ie.userData.ry0;ie.rotation.y+=Ur(te-ie.rotation.y)*(1-Math.exp(-y*8))}),V&&Y)for(Ae-=y;Ae<=0;){Ae+=1/(Kt.smg.rate*(1+.25*(d.wp.smg-1)));const ie=s.sailors[qe++%s.sailors.length];ie.updateMatrixWorld(!0);const te=ie.localToWorld(x.set(.85,1.34,-.06)).clone(),be=Ie(te,Y,Kt.smg.acc,Kt.smg.speed,Kt.smg.dmg*d.fire*(1+.5*(d.wp.smg-1)),[3.2,2.6,1.2]);g.muzzle(te,be,.45),D("smg")}else Ae=Math.max(Ae,0);const W=d.wp.mg?ft(Kt.mg.range):null;if(d.wp.mg){const ie=W?st(m.set(W.pos.x,W.g.position.y+1,W.pos.z),G.position.x,0):0;if(k.rotation.y+=Ur(ie-k.rotation.y)*(1-Math.exp(-y*6)),V&&W&&d.ammo>0)for(Fe-=y;Fe<=0&&d.ammo>0;){Fe+=1/Kt.mg.rate,d.ammo--,k.updateMatrixWorld(!0);const te=k.localToWorld(Q.clone()),be=Ie(te,W,Kt.mg.acc,Kt.mg.speed,Kt.mg.dmg*d.fire*(1+.35*(d.wp.mg-1)),[4,2.6,.9]);g.muzzle(te,be,1.1),D("mg"),l.shake=Math.max(l.shake,.06),d.ammo===0&&s.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".',"bad")}else Fe=Math.max(Fe,0)}if(d.wp.water){const ie=Kt.water.range,te=ft(ie),be=!te&&d.burning>0,_e=te?st(m.set(te.pos.x,0,te.pos.z),H.position.x,0):be?Math.PI:0;if(Z.rotation.y+=Ur(_e-Z.rotation.y)*(1-Math.exp(-y*5)),V&&(te||be)){he.updateMatrixWorld(!0);const Me=he.localToWorld(X.clone()),rt=te?m.set(te.pos.x,te.g.position.y+1.5,te.pos.z):n.localToWorld(m.set(-3,3.5,0)),ot=rt.x-Me.x,mt=rt.z-Me.z,xt=Math.hypot(ot,mt)||1,Wt=34,Un=xt/Wt,Ii=(rt.y-Me.y+4.9*Un*Un)/Un;let Di=120*y*(h?.6:1);for(;Di>0;Di-=1)(Di>=1||Math.random()<Di)&&s.emitW(Me.x,Me.y,Me.z,ot/xt*Wt*gt(.95,1.05)+s.shipVel.x,Ii*gt(.95,1.05),mt/xt*Wt*gt(.95,1.05)+s.shipVel.z,Un+gt(.2,.6),gt(.3,.6));if(Xe-=y,Xe<=0&&(Xe=.25,D("nuoc")),te&&Un<4){const pr=(te.isFoe?4:10)*d.fire*(1+.4*(d.wp.water-1));te.isFoe?(te.slow=1.2,te.burn=0,ze(te,pr*y),d.dealt+=pr*y):He(te,pr*y)}d.burning>0&&(d.burning=Math.max(0,d.burning-y*(be?6:2)))}}w-=y}function Ye(y){for(const V of o)if(V.hp!==void 0&&V.hp<V.hpMax*.5&&V.d<900&&g.blackSmoke(m.set(V.pos.x,V.g.position.y+2.2,V.pos.z),.7,y,Math.cos(V.head)*V.v,-Math.sin(V.head)*V.v),!(_<2||!V.lau||V.state!=="chay"||V.d>150||d.dead||!r.started||r.over)&&(V.gunT=(V.gunT??gt(0,1))-y,V.gunT<=0)){V.gunT=gt(.35,.8);const Y=x.set(V.pos.x-Math.cos(V.head)*2,V.g.position.y+2.2,V.pos.z+Math.sin(V.head)*2).clone(),W=Ie(Y,null,.3*(d.smokeT>0?.25:1),360,1.5,[3,1.6,.6]);g.muzzle(Y,W,.4),D("foe",Ne(V.d)*.7)}}function bt(y,V){const Y=innerWidth,W=innerHeight,ie=St(),te=ie&&!d.dead&&r.started?ft(ie):null;for(const _e of Pe){const Me=_e.el;if(_e.dead||_e.d>1200){Me.style.display="none";continue}if(m.set(_e.pos.x,_e.g.position.y+(_e.type==="me"?15:_e.type==="vutrang"?10:6.5),_e.pos.z).project(t),m.z>1||Math.abs(m.x)>1.05||Math.abs(m.y)>1.05){Me.style.display="none";continue}const rt=`${Po[_e.type].ten} · ${Math.round(_e.d)} m`;rt!==_e.txt&&(_e.txt=rt,Me.querySelector("span").textContent=rt),Me.querySelector("u").style.width=(qn(_e.hp/_e.hpMax,0,1)*100).toFixed(1)+"%",Me.style.display="",Me.classList.toggle("hit",_e.hitT>0);const ot=(Me.offsetWidth||20)/2+4,mt=qn((m.x*.5+.5)*Y,ot,Y-ot);Me.style.transform=`translate(${mt|0}px,${(-m.y*.5+.5)*W|0}px) translate(-50%,-100%)`,Ju(Me,_e.d,_e===te,"#ff3b30")}if(te)if(m.set(te.pos.x,te.g.position.y+2,te.pos.z).project(t),m.z<1){const _e=qn(2600/Math.max(te.d,20),34,110)*(te.isFoe&&te.type==="me"?1.6:1);le.style.display="",le.style.width=le.style.height=_e+"px",le.style.transform=`translate(${(m.x*.5+.5)*Y|0}px,${(-m.y*.5+.5)*W|0}px) translate(-50%,-50%) rotate(${(Math.sin(V*2)*6).toFixed(1)}deg)`,le.classList.toggle("fire",d.firing),le.querySelector("b").textContent=`${Math.round(te.d)} m`}else le.style.display="none";else le.style.display="none";ee.classList.toggle("ready",!!te),ee.classList.toggle("down",d.firing),A&&(Ve.querySelector("u").style.width=(qn(A.hp/A.hpMax,0,1)*100).toFixed(1)+"%",Ve.querySelector("span").textContent=`${Math.max(0,Math.ceil(A.hp))}/${A.hpMax} · ${Math.round(A.d)} m`),d.flash*=Math.exp(-y*3.2);const be=d.dead?0:qn(1-d.hp/(d.hpMax*.3),0,1)*(.55+.45*Math.sin(V*6));Le.r.style.opacity=Math.min(1,d.flash+be*.7).toFixed(3),Le.o.style.opacity=d.burning>0?(.55+.35*Math.sin(V*9)).toFixed(3):0,Le.w.style.opacity=d.inv>0?(.35+.25*Math.sin(V*12)).toFixed(3):0,u("cdItems").querySelector('[data-k="ext"]').classList.toggle("blink",d.burning>0&&d.items.ext>0),xe>0&&(xe-=y,xe<=0&&de.classList.remove("in"))}const Nt=[new C(-1.5,3.45,.8),new C(5.2,s.deckY(5.2)+.1,-.4),new C(-7,s.deckY(-7)+.1,.5)];function Vt(y,V,Y){if(d.firing=!!((c.KeyF||d.btnFire||M)&&r.started),r.started&&!r.over){const W=V-r.t0;_===1&&(r.caught>=1||W>180)&&Ke(2),_===2&&(r.caught>=2||W>330)&&Ke(3),_===3&&r.caught>=3&&Ke(4),(_===3||_===5)&&(b-=y,b<=0&&(b=_===5?60:70,se(++R)))}if(d.dead){if(d.deadT+=y,i.throttle=0,i.v*=Math.exp(-y*1.2),n.position.y-=Math.min(6.5,Math.pow(d.deadT,1.5)*.45),n.rotation.x+=Math.min(.32,d.deadT*.06),n.rotation.z-=Math.min(.2,d.deadT*.03),d.deadT<9)for(let W=0;W<3;W++)g.burn(n.localToWorld(m.copy(Nt[W])),1.5,y);n.updateMatrixWorld(),d.deadT>3.2&&!d.deadShown&&(d.deadShown=!0,Gn())}else{if(d.burning>0){d.burning-=y,d.hp-=2.5*y,d.burning<=0&&s.toast("Thuỷ thủ đã dập được đám cháy.","info");for(let W=0;W<2;W++)g.burn(n.localToWorld(m.copy(Nt[W])),1.1,y,s.shipVel.x,s.shipVel.z);d.hp<=0&&Et()}else d.hp<d.hpMax*.4&&g.blackSmoke(n.localToWorld(m.copy(Nt[0])),1.1,y,s.shipVel.x,s.shipVel.z);d.fireproof-=y,d.smokeT-=y,d.smokeT>0&&g.whiteScreen(i.pos,y),d.inv>0&&(d.inv-=y,n.visible=d.inv<=0||Math.sin(Y*30)>-.3)}for(let W=Pe.length-1;W>=0;W--){const ie=Pe[W];K(ie,y,Y),ie.gone&&(e.remove(ie.g),ie.el.remove(),ie.g.traverse(te=>{te.isMesh&&te.geometry&&te.geometry.dispose()}),Pe.splice(W,1),ie===A&&(A=null,Ve.hidden=!0))}Ye(y),ut(y),ae(y),_a(y),We.update(y,Y),g.update(y,s.renderer.domElement.height/(2*Math.tan(Ri.degToRad(t.fov/2)))),!r.over&&Pe.some(W=>!W.dead&&W.d<600)&&(r.mood="duoi"),s.gaChoi&&!S&&r.started&&Math.hypot(i.pos.x-s.gaChoi.position.x,i.pos.z-s.gaChoi.position.z)<250&&(S=!0,s.toast("Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.","info")),nt(y),bt(y,Y)}function Sn(){Ke(1),We.chapterOne();const y=s.QS;y.get("thu")==="1"&&(Object.assign(d.wp,{smg:2,mg:2,water:1,missile:!0}),d.ammo=800,d.missiles=12,d.items={ext:3,rep:3,smoke:3},d.radar=!0,d.armor=.3,d.hpMax=d.hp=d.hpShow=150,ne(),De=!0),y.get("haitac")==="1"&&(_=3,R=1,b=70,se(1,320)),y.get("trum")==="1"&&(_=4,oe(420))}function At(){_<4.5||(E=!0,r.over=!1,Ke(5))}return{me:d,foes:Pe,fx:g,vp:We,update:Vt,start:Sn,endless:At,radar(y,V,Y,W){We.radar(y,V,Y,W,d.radar);for(const ie of Pe){if(ie.dead)continue;let[te,be]=V(ie.pos.x,ie.pos.z);const _e=Math.hypot(te-Y,be-Y)>Y-6;if(_e){if(!d.radar&&ie.type!=="me")continue;const xt=Math.atan2(be-Y,te-Y);te=Y+Math.cos(xt)*(Y-6),be=Y+Math.sin(xt)*(Y-6)}const[Me,rt]=V(ie.pos.x+Math.cos(ie.head)*10,ie.pos.z-Math.sin(ie.head)*10),ot=Math.atan2(rt-be,Me-te),mt=ie.type==="me"?7:5;y.save(),y.translate(te,be),y.rotate(ot),y.fillStyle="#ff3b30",y.shadowColor="#ff3b30",y.shadowBlur=8,y.globalAlpha=_e?.7:1,y.beginPath(),y.moveTo(mt,0),y.lineTo(-mt*.7,mt*.65),y.lineTo(-mt*.7,-mt*.65),y.closePath(),y.fill(),y.restore()}},map(y,V){We.map(y,V),y.font="700 12px -apple-system,Segoe UI,Roboto,Arial",y.textAlign="center";for(const Y of Pe){if(Y.dead)continue;const[W,ie]=V(Y.pos.x,Y.pos.z);y.fillStyle="#ff3b30",y.beginPath(),y.moveTo(W,ie-7),y.lineTo(W+6,ie+5),y.lineTo(W-6,ie+5),y.fill(),y.fillText(Po[Y.type].ten,W,ie-11)}},obj(){if(!r.started)return"";const y=Pe.filter(V=>!V.dead).length;return A?` · <b>Tàu mẹ ${Math.round(100*A.hp/A.hpMax)} %</b>`:y?` · Hải tặc <b>${y}</b>`:""},endStats:()=>`<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${d.picked}</b></div>`,aoHide:()=>[...g.objects,...We.objects(),...ms.map(y=>y.m),...Li.map(y=>y.m)],snap:()=>({chap:_,hp:Math.round(d.hp),hpMax:d.hpMax,armor:d.armor,fire:d.fire,spd:d.spd,lai:d.lai,burning:d.burning>0,dead:d.dead,wp:{...d.wp},ammo:d.ammo,missiles:d.missiles,items:{...d.items},kills:d.kills,picked:d.picked,foes:Pe.filter(y=>!y.dead).map(y=>[y.type,Math.round(y.d),Math.round(y.hp)]),crates:We.crates.filter(y=>!y.picked).map(y=>[y.id,Math.round(Math.hypot(y.root.position.x-i.pos.x,y.root.position.z-i.pos.z))])})}}const al=[[0,.8],[.035,.58],[.09,.66],[.2,.93],[.33,1],[.46,.9],[.58,.7],[.68,.57],[.76,.6],[.84,.63],[.91,.53],[.96,.36],[.99,.14],[1,0]],PS=s=>{for(let e=1;e<al.length;e++)if(s<=al[e][0]){const[t,n]=al[e-1],[i,r]=al[e],o=(s-t)/(i-t),a=o*o*(3-2*o);return n+(r-n)*a}return 0};function LS(s){const{ROCK_MAT:e,TREE_GEO:t,TREE_MAT:n,fbm3:i,hash3:r,smooth:o,isMobile:a}=s,l=new vt;function c(u,p,m,x){const v=a?56:104,g=a?50:96,d=new Vn(1,1,1,v,g,!1);d.translate(0,.5,0);const M=d.attributes.position,_=new Float32Array(M.count);for(let G=0;G<M.count;G++){const k=M.getX(G),Q=Math.min(1,Math.max(0,M.getY(G))),H=M.getZ(G),Z=Math.atan2(H,k),he=Math.cos(Z),X=Math.sin(Z),U=Math.hypot(k,H),J=i(he*1.7+m,Q*3,X*1.7)-.47,re=1-Math.abs(2*i(he*8+m,Q*1.6,X*8)-1),q=i(he*6+m,Q*14,X*6)-.47;let ne=PS(Q);ne+=.46*Math.exp(-Math.pow((Q-.83)/.032,2))*Math.pow(Math.max(0,he),10),ne+=.1*Math.exp(-Math.pow((Q-.3)/.12,2))*Math.max(0,he),ne+=.2*Math.exp(-Math.pow((Q-.6)/.08,2))*Math.pow(Math.max(0,-he),3),ne+=.06*o(.9,.97,Q)*(1-o(.97,1,Q))*Math.abs(Math.sin(he*9))*(1-Math.abs(X));const Te=1-.16*Math.exp(-Math.pow((Q-.03)/.025,2)),Ue=Math.max(0,ne*Te*(1+J*.32+(re-.7)*.2+q*.09))*U,et=x*Math.pow(o(.3,1,Q),1.25);M.setXYZ(G,(he*Ue+et)*p,Q*u*(1+.04*J),X*Ue*.74*p),_[G]=Q}d.computeVertexNormals();const R=d.attributes.normal,b=[],E=[],A=new we(14866104),w=new we(10392186),S=new we(4012593),I=new we(4871732),N=new we(6064694),z=new we(2837023);for(let G=0;G<M.count;G++){const k=M.getX(G),Q=_[G],H=M.getZ(G),Z=A.clone().lerp(w,i(k*.4,Q*9+m,H*.4)*.95);Q<.07&&Z.lerp(Q<.025?I:S,1-Q/.07);const he=Ri.clamp((R.getY(G)-.3)*2.4+(i(k*.35+m,Q*5,H*.35)-.5)*3,0,1)*o(.5,.7,Q);Z.lerp(N.clone().lerp(z,i(k*.5,Q*7,H*.5+m)),he*.9),b.push(Z.r,Z.g,Z.b),he>.45&&r(k*3.1+m,Q*41,H*2.7)<.08&&E.push(G)}d.setAttribute("color",new ht(b,3));const B=new ye(d,e);B.castShadow=B.receiveShadow=!0;const O=new vt;O.add(B);const F=Math.min(E.length,a?26:48);if(F){const G=new oo(t,n,F),k=new Qe,Q=new ui,H=new C(0,1,0),Z=new C,he=new C,X=new we;for(let U=0;U<F;U++){const J=E[Math.floor(r(U*1.3,m,7.7)*E.length)];Z.set(R.getX(J),R.getY(J),R.getZ(J)),Q.setFromUnitVectors(H,Z.lerp(H,.6).normalize());const re=.7+Math.pow(r(U,m,2.2),2)*1.3;he.set(re*(1+.5*r(U,1,m)),re*.9,re*(1+.5*r(U,2,m))),k.compose(new C(M.getX(J),M.getY(J)+re*.3,M.getZ(J)),Q,he),G.setMatrixAt(U,k),G.setColorAt(U,X.setHex(4024874).lerp(new we(1915415),r(U,m,5.5)).lerp(new we(8034882),r(m,U,1.1)*.4))}G.castShadow=!0,O.add(G)}return O}const h=c(42,8,3.7,.36);h.position.set(0,-1.5,-10.5),h.rotation.y=-Math.PI/2,l.add(h);const f=c(33,6.5,8.3,.36);return f.position.set(0,-1.5,9),f.rotation.y=Math.PI/2,l.add(f),l.userData.model="ga-choi",{grp:l,cols:[{ox:0,oz:-10.5,R:7.4},{ox:0,oz:9,R:6}]}}await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"','800 40px "Be Vietnam Pro"'].map(s=>document.fonts.load(s))),new Promise(s=>setTimeout(s,2500))]).catch(()=>{});const Fn=matchMedia("(pointer: coarse)").matches,ct=s=>document.getElementById(s),nn=new rM({antialias:!1,powerPreference:"high-performance"});nn.setPixelRatio(Math.min(devicePixelRatio,Fn?1.5:1.75));nn.setSize(innerWidth,innerHeight);nn.toneMapping=bu;nn.toneMappingExposure=.6;nn.shadowMap.enabled=!0;nn.shadowMap.type=bp;document.body.prepend(nn.domElement);const $t=new a0;$t.fog=new Fu(12766678,5e-4);const I0=()=>innerWidth<innerHeight?62:42,Ft=new In(I0(),innerWidth/innerHeight,.3,2e4);Ft.position.set(-20,9,25);const tf=s=>{let e=s;return()=>(e=e*16807%2147483647)/2147483647};let wt=tf(12345);const Ze=tf(4242),Dn=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},Hi=new Jl;Hi.scale.setScalar(1e4);$t.add(Hi);const sr=Hi.material.uniforms;sr.mieDirectionalG.value=.8;sr.skyGain={value:.3};Hi.material.fragmentShader=`uniform float skyGain;
`+Hi.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * skyGain, 1.0 );");const Pi=new b0(16777215,3);Pi.castShadow=!0;Pi.shadow.mapSize.set(2048,2048);Object.assign(Pi.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:200});Pi.shadow.bias=-3e-4;Pi.shadow.normalBias=.025;$t.add(Pi,Pi.target);const nf=new ry(12572415,1915460,.4);$t.add(nf);const IS=[[18,52,.11],[38,33,.1],[-12,22,.09],[62,14.5,.08],[4,9.8,.08],[-42,6.6,.07],[82,4.4,.06],[26,3,.05]],D0=IS.map(([s,e,t])=>{const n=Ri.degToRad(s);return new Tt(Math.cos(n),Math.sin(n),2*Math.PI/e,t)});function jn(s,e,t,n){let i=0;for(const r of D0){const o=r.z,a=r.w*n/o;i+=a*Math.sin(o*(r.x*s+r.y*e)-Math.sqrt(9.8*o)*t)}return i}function DS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=[];for(let m=0;m<70;m++){let x=Math.round((wt()*2-1)*26),v=Math.round((wt()*2-1)*26);!x&&!v&&(x=1),i.push([x,v,1/Math.pow(Math.hypot(x,v),1.3),wt()*6.283])}const r=new Float32Array(256*256);for(let m=0;m<256;m++)for(let x=0;x<256;x++){let v=0;for(const g of i)v+=g[2]*Math.sin(6.2832*(g[0]*x+g[1]*m)/256+g[3]);r[m*256+x]=v}const o=2.2;for(let m=0;m<256;m++)for(let x=0;x<256;x++){const v=r[m*256+(x+1)%256]-r[m*256+(x-1+256)%256],g=r[(m+1)%256*256+x]-r[(m-1+256)%256*256+x];let d=-v*o,M=-g*o,_=1;const R=Math.hypot(d,M,_),b=(m*256+x)*4;n.data[b]=(d/R*.5+.5)*255,n.data[b+1]=(M/R*.5+.5)*255,n.data[b+2]=(_/R*.5+.5)*255,n.data[b+3]=255}t.putImageData(n,0,0);const a=new tn(e);a.wrapS=a.wrapT=Mn;let l=1e9,c=-1e9;for(const m of r)l=Math.min(l,m),c=Math.max(c,m);const h=document.createElement("canvas");h.width=h.height=256;const f=h.getContext("2d"),u=f.createImageData(256,256);for(let m=0;m<256*256;m++){const x=(r[m]-l)/(c-l)*255;u.data.set([x,x,x,255],m*4)}f.putImageData(u,0,0);const p=new tn(h);return p.wrapS=p.wrapT=Mn,{normal:a,height:p}}const op=DS();function NS(){const s=Fn?192:256,e=[];for(let r=.35;r<40;r+=Fn?.45:.35)e.push(r);for(let r=40;r<1e4;r*=1.05)e.push(r);const t=[0,0,0],n=[];for(const r of e)for(let o=0;o<s;o++){const a=o/s*Math.PI*2;t.push(Math.cos(a)*r,0,Math.sin(a)*r)}for(let r=0;r<s;r++)n.push(0,1+(r+1)%s,1+r);for(let r=0;r<e.length-1;r++)for(let o=0;o<s;o++){const a=1+r*s+o,l=1+r*s+(o+1)%s,c=a+s,h=l+s;n.push(a,l,c,l,h,c)}const i=new Dt;return i.setAttribute("position",new ht(t,3)),i.setIndex(n),i}const bl=48,Ls=new Bt({uniforms:{uTime:{value:0},uAmp:{value:.45},uW:{value:D0},uEnv:{value:null},uNorm:{value:op.normal},uFoamTex:{value:op.height},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new we},uDeep:{value:new we},uFogC:{value:new we},uFogD:{value:0},uSSS:{value:new we},uFoamCol:{value:new we},uCrest:{value:.2},uBoat:{value:new fe},uFwd:{value:new fe(1,0)},uSpeed:{value:0},uTrail:{value:Array.from({length:bl},()=>new Tt)},uTrailN:{value:0},uSpotPos:{value:new C},uSpotDir:{value:new C(1,0,0)},uSpotI:{value:0}},vertexShader:`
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
    uniform vec4 uTrail[${bl}]; uniform int uTrailN;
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
        for (int i = 0; i < ${bl-1}; i++) {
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
    }`}),ec=new ye(NS(),Ls);ec.frustumCulled=!1;$t.add(ec);const tc=new Bt({uniforms:{uTime:{value:0},uCover:{value:.52},uSun:{value:new C(0,1,0)},uLit:{value:new we},uShade:{value:new we}},side:xn,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
    }`}),Is=new ye(new yn(4e3,48,24),tc);Is.frustumCulled=!1;Is.renderOrder=-2;$t.add(Is);const US=new iu(nn),ap=new a0,fu=new t0(256,{type:Jn}),FS=new Qp(1,3e4,fu);let sh=null;function N0(){Hi.position.set(0,0,0),Is.position.set(0,0,0),ap.add(Hi,Is),FS.update(nn,ap),$t.add(Hi,Is);const s=US.fromCubemap(fu.texture);sh&&sh.dispose(),sh=s,$t.environment=s.texture,Ls.uniforms.uEnv.value=fu.texture}const zn=-11,nc=11,Bi=nc-zn,Dl=-1.3,U0=2.8,Qn=s=>{if(s<=2.5)return 2.9-(s<-9?(-9-s)/2*.12:0);const e=(s-2.5)/(nc-2.5);return 2.9*Math.pow(Math.max(0,1-e*e),.75)},Jt=s=>1.45+1.25*Math.pow((s-zn)/Bi,3.2),OS=s=>s>4?-1.15+1.45*Math.pow((s-4)/7,2):-1.15+(s<-8?.35*((-8-s)/3):0),ll=.55,Nl=(s,e,t)=>{const n=Math.max(Qn(s),.03),i=Jt(s),r=OS(s),o=Dn(-1,10.5,s),a=Math.min(.1+1.15*o*o,i-.3),l=n*(.9-.1*o);if(e<=ll){const h=e/ll;return[i+(a-i)*h,t*(l+(n*1.02-l)*Math.pow(1-h,1.2+1.6*o))]}const c=(e-ll)/(1-ll);return[a+(r-a)*(.82*c+.18*c*c),t*l*(1-Math.pow(c,1.12))]};function zS(s){const n=document.createElement("canvas");n.width=3072,n.height=576;const i=n.getContext("2d"),r=M=>(s>0?(M-zn)/Bi:1-(M-zn)/Bi)*3072,o=M=>(1-(M-Dl)/(U0-Dl))*576,a=3072/Bi,l=Ze,c=i.createLinearGradient(0,0,0,576);c.addColorStop(0,"#f7f8f9"),c.addColorStop(.7,"#e9edf0"),c.addColorStop(1,"#d9dfe4"),i.fillStyle=c,i.fillRect(0,0,3072,576),i.fillStyle="#8e2420",i.fillRect(0,o(-.02),3072,576),i.fillStyle="#0f2552",i.fillRect(0,o(.32),3072,o(-.02)-o(.32)),i.fillStyle="#e9edf0",i.fillRect(0,o(.36),3072,o(.32)-o(.36)),i.strokeStyle="#0f2552",i.lineWidth=10,i.beginPath();for(let M=zn;M<=nc;M+=.1){const _=r(M),R=o(Jt(M)-.06);M===zn?i.moveTo(_,R):i.lineTo(_,R)}i.stroke();const h=(M,_,R)=>{const E=Jt(M)-.14;i.fillStyle=R,i.beginPath(),i.moveTo(r(M),o(.36)),i.lineTo(r(M+_),o(.36)),i.lineTo(r(M+_-1.15),o(E)),i.lineTo(r(M-1.15),o(E)),i.closePath(),i.fill()};h(4.05,1.25,"#0f2552"),h(5.45,.16,"#f2b705"),h(5.75,.5,"#1c5fae");const f=r(3.6),u=o(.95),p=.34*a;i.fillStyle="#e0b43a",i.beginPath(),i.arc(f,u,p,0,7),i.fill(),i.fillStyle="#b71c1c",i.beginPath(),i.arc(f,u,p*.8,0,7),i.fill(),i.fillStyle="#ffd54a",i.beginPath();for(let M=0;M<10;M++){const _=-Math.PI/2+M*Math.PI/5,R=M%2?p*.25:p*.6;i.lineTo(f+Math.cos(_)*R,u+Math.sin(_)*R)}i.closePath(),i.fill(),i.fillStyle="rgba(20,28,40,0.85)";for(let M=-9.6;M<3;M+=2.2){const _=Jt(M)-.3;i.beginPath(),i.roundRect(r(M)-.2*a,o(_+.07),.4*a,.14*a,6),i.fill()}{const M=r(9.25),_=o(Jt(9.25)-.45);i.beginPath(),i.ellipse(M,_,.2*a,.15*a,0,0,7),i.fill(),i.strokeStyle="#8a96a3",i.lineWidth=7,i.stroke()}const m=i.createLinearGradient(0,o(.9),0,o(.36));m.addColorStop(0,"rgba(90,80,60,0)"),m.addColorStop(1,"rgba(90,82,60,0.22)"),i.fillStyle=m,i.fillRect(0,o(.9),3072,o(.36)-o(.9));for(let M=0;M<70;M++){const _=zn+.5+l()*(Bi-1.5),R=o(Jt(_)-.12),b=(.25+l()*.9)*a,E=1+l()*2.5,A=i.createLinearGradient(0,R,0,R+b);A.addColorStop(0,`rgba(${120+l()*40|0},${70+l()*20|0},40,${(.08+l()*.14).toFixed(2)})`),A.addColorStop(1,"rgba(120,70,40,0)"),i.fillStyle=A,i.fillRect(r(_),R,E,b)}for(let M=0;M<1800;M++)i.fillStyle=`rgba(${l()<.5?"255,255,255":"40,50,60"},${(.01+l()*.02).toFixed(3)})`,i.fillRect(l()*3072,l()*576,4+l()*30,2+l()*12);const x=r(8.2),v=o(Jt(8.2)-.55);i.fillStyle="#0f2552",i.font=`900 ${.3*a}px "Be Vietnam Pro", Arial, Helvetica, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("HQ 14-01-09",x,v+2);const g=(M,_,R,b,E)=>{i.font=`bold ${b}px "Arial Black", Arial, Helvetica, sans-serif`;const A=[...M].map(S=>i.measureText(S).width+E);let w=_-A.reduce((S,I)=>S+I,0)/2;i.textAlign="left",[...M].forEach((S,I)=>{i.fillText(S,w,R),w+=A[I]})};i.fillStyle="#0f2552",g("HẢI QUAN VIỆT NAM",r(-4.6),o(1.12),.46*a,.16*a),i.fillStyle="#1c5fae",g("VIETNAM CUSTOMS",r(-4.6),o(.64),.27*a,.11*a);const d=new tn(n);return d.colorSpace=Lt,d.anisotropy=nn.capabilities.getMaxAnisotropy(),d}const BS=(()=>{const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d"),i=n.createImageData(256,128),r=new Float32Array(256*128),o=[];for(let l=0;l<18;l++)o.push([Math.round((wt()*2-1)*3)||1,Math.round((wt()*2-1)*2),wt()*6.28,.3+wt()*.7]);for(let l=0;l<128;l++)for(let c=0;c<256;c++){let h=0;for(const f of o)h+=f[3]*Math.sin(6.2832*(f[0]*c/256+f[1]*l/128)+f[2]);(c<2||c>253)&&(h-=3.5),l<2&&(h-=3.5),r[l*256+c]=h}for(let l=0;l<128;l++)for(let c=0;c<256;c++){const h=r[l*256+(c+1)%256]-r[l*256+(c-1+256)%256],f=r[(l+1)%128*256+c]-r[(l-1+128)%128*256+c],u=-h*.5,p=-f*.5,m=Math.hypot(u,p,1),x=(l*256+c)*4;i.data.set([(u/m*.5+.5)*255,(p/m*.5+.5)*255,(1/m*.5+.5)*255,255],x)}n.putImageData(i,0,0);const a=new tn(t);return a.wrapS=a.wrapT=Mn,a.repeat.set(6,2.2),a})(),ls=(()=>{const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=90+wt()*140|0;e.fillStyle=`rgba(${i},${i},${i},0.25)`,e.beginPath(),e.arc(wt()*256,wt()*256,2+wt()*14,0,7),e.fill()}const t=new tn(s);return t.wrapS=t.wrapT=Mn,t.repeat.set(.35,.35),t})(),Se={frame:new $e({color:2372170,roughness:.4,metalness:.3}),blue:new Yt({color:15856629,roughness:.42,roughnessMap:ls,metalness:.05,clearcoat:.6,clearcoatRoughness:.16}),white:new Yt({color:15659507,roughness:.5,roughnessMap:ls,clearcoat:.5,clearcoatRoughness:.2}),navy:new Yt({color:858684,roughness:.35,metalness:.15,clearcoat:.7,clearcoatRoughness:.12}),deck:new $e({color:7307128,roughness:.9,roughnessMap:ls}),steel:new $e({color:13226972,roughness:.25,metalness:1}),railBlue:new $e({color:14278886,roughness:.28,metalness:.75}),black:new $e({color:1316893,roughness:.7}),roof:new Yt({color:992594,roughness:.45,clearcoat:.5,clearcoatRoughness:.2}),rubber:new $e({color:1053205,roughness:.9}),glass:new Yt({color:659995,roughness:.03,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16761466,emissiveIntensity:0}),win:new Yt({color:726046,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16764810,emissiveIntensity:0}),orange:new Yt({color:16734751,roughness:.35,clearcoat:.6})},Ht=new vt;Ht.rotation.order="YXZ";$t.add(Ht);const qt=s=>(s.castShadow=s.receiveShadow=!0,s),Be=(s,e=0,t=0,n=0,i=Ht)=>(s.position.set(e,t,n),i.add(s),qt(s)),tt=(s,e,t,n)=>new ye(new an(s,e,t),n),It=(s,e,t,n,i=12)=>new ye(new Vn(s,e,t,i),n);function F0(s){const n=[],i=[],r=[];for(let c=0;c<=140;c++){const h=zn+Bi*c/140;for(let f=0;f<=20;f++){const[u,p]=Nl(h,f/20,s);n.push(h,u,p),i.push(s>0?(h-zn)/Bi:1-(h-zn)/Bi,(u-Dl)/(U0-Dl))}}for(let c=0;c<140;c++)for(let h=0;h<20;h++){const f=c*21+h,u=f+20+1,p=f+1,m=u+1;s>0?r.push(f,p,u,p,m,u):r.push(f,u,p,p,u,m)}const o=new Dt;o.setAttribute("position",new ht(n,3)),o.setAttribute("uv",new ht(i,2)),o.setIndex(r);const a=E0(o,.45),l=new Yt({map:zS(s),normalMap:BS,normalScale:new fe(.35,.35),roughness:.42,roughnessMap:ls,metalness:.1,clearcoat:.6,clearcoatRoughness:.15});return Be(new ye(a,l))}F0(1);F0(-1);const O0=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,512,512);for(let i=0;i<26e3;i++){const r=180+Ze()*75|0;t.fillStyle=`rgb(${r},${r},${r})`,t.fillRect(Ze()*512,Ze()*512,1.5,1.5)}t.fillStyle="rgba(40,40,40,0.35)",t.fillRect(0,0,512,3),t.fillRect(0,0,3,512);for(let i=0;i<40;i++)t.fillStyle=`rgba(70,60,50,${(.04+Ze()*.06).toFixed(2)})`,t.beginPath(),t.arc(Ze()*512,Ze()*512,10+Ze()*50,0,7),t.fill();const n=new tn(e);return n.colorSpace=Lt,n.wrapS=n.wrapT=Mn,n.anisotropy=8,n})();Se.deck.map=O0;Se.deck.bumpMap=O0;Se.deck.bumpScale=1.5;{const s=[],e=[],t=[];for(let o=0;o<=140;o++){const a=zn+Bi*o/140,l=Qn(a)*1.03,c=Jt(a)-.03;s.push(a,c,-l,a,c,l),e.push(a/2.2,-l/2.2,a/2.2,l/2.2)}for(let o=0;o<140;o++){const a=o*2;t.push(a,a+1,a+2,a+1,a+3,a+2)}const i=new Dt;i.setAttribute("position",new ht(s,3)),i.setAttribute("uv",new ht(e,2)),i.setIndex(t),i.computeVertexNormals(),Be(new ye(i,Se.deck));const r=new $e({color:15249946,roughness:.6});for(const o of[1,-1]){const a=[];for(let c=-10.5;c<=2.6;c+=.5)a.push(new C(c,Jt(c)-.012,o*Qn(c)*.84));const l=Be(new ye(new ci(new Ci(a),60,.05,3),r));l.scale.y=1,l.castShadow=!1}}{const s=zn,e=[];for(let n=0;n<=16;n++){const[i,r]=Nl(s,n/16,1);e.push(new fe(r*1.01,i))}for(let n=16;n>=0;n--){const[i,r]=Nl(s,n/16,-1);e.push(new fe(r*1.01,i))}const t=new ye(new Yu(new fa(e)),Se.white.clone());t.material.side=vn,t.rotation.y=Math.PI/2,Be(t,s,0,0)}for(const s of[1,-1]){const e=[];for(let t=-10.95;t<=10.4;t+=.3){const[n,i]=Nl(t,.05,s);e.push(new C(t,n,i+s*.03))}Be(new ye(new ci(new Ci(e),220,.06,8),Se.navy))}const Ds=2.4,lp=s=>.95*Dn(Ds,Ds+1.6,s),cl=(s,e)=>{const t=Qn(s)*1.02;return t+e*.16*Dn(Ds,9,s)*Math.min(1,t/.6)};{const s=Se.white.clone();s.side=vn;for(const e of[1,-1]){const t=[],n=[],r=[];for(let c=0;c<=70;c++){const h=Ds+(nc-.02-Ds)*c/70,f=lp(h),u=Jt(h)-.03;t.push(h,u,e*Qn(h)*1.02,h,u+f,e*cl(h,f)),r.push(new C(h,u+f,e*cl(h,f)))}for(let c=0;c<70;c++){const h=c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}const o=new Dt;o.setAttribute("position",new ht(t,3)),o.setIndex(n),o.computeVertexNormals(),Be(new ye(o,s)),Be(new ye(new ci(new Ci(r),120,.055,8),Se.navy));for(let c=Ds+1.2;c<10;c+=.9){const h=lp(c),f=Be(tt(.06,h,.1,Se.white),c,Jt(c)+h/2,e*(cl(c,h/2)-.07));f.rotation.x=-e*.16}const a=8.6,l=Be(new ye(new hs(.16,.045,8,20),Se.steel),a,Jt(a)+.55,e*(cl(a,.55)+.01));l.scale.set(1.5,1,1),l.rotation.x=-e*.16}}{for(const i of[1,-1]){const r=[];for(let o=-10.75;o<=Ds+1.6;o+=.4)r.push(new C(o,Jt(o)+.95,i*Qn(o)*1));Be(new ye(new ci(new Ci(r),140,.035,8),Se.railBlue));for(const o of[.36,.68])Be(new ye(new ci(new Ci(r.map(a=>a.clone().setY(a.y-.95*o))),140,.018,6),Se.railBlue))}for(const i of[1,-1]){const r=i*Qn(-10.75)*1,o=i*.7,a=Jt(-10.75);for(const l of[1,.64,.32]){const c=Be(It(l===1?.035:.018,l===1?.035:.018,Math.abs(r-o),Se.railBlue,8),-10.75,a+.95*l,(r+o)/2);c.rotation.x=Math.PI/2}Be(It(.03,.03,.95,Se.railBlue,6),-10.75,a+.95/2,o)}const e=new oo(new Vn(.028,.034,.95,8),Se.railBlue,40);let t=0;const n=new Qe;for(const i of[1,-1])for(let r=-10.75;r<=Ds+1.5;r+=.8)n.makeTranslation(r,Jt(r)+.95/2,i*Qn(r)*1),e.setMatrixAt(t++,n);e.count=t,Be(e)}function ic(s,e,t,n=.07,i=0,r=0){const o=new fa(s.map(l=>new fe(l[0],l[1]))),a=new Kl(o,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:4});if(a.translate(0,0,-(e-2*n)/2),r){const l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)*(1-r*(l.getY(c)-i)));a.computeVertexNormals()}return Be(new ye(a,t))}const Ln={y0:1.35,half:2.2,tum:.04},oa={y0:3.3,half:1.9,tum:.05},ki=(s,e)=>s.half*(1-s.tum*(e-s.y0));ic([[-6.6,1.35],[2.8,1.35],[2.1,3.3],[-6.6,3.3]],4.4,Se.blue,.07,Ln.y0,Ln.tum);ic([[-3.6,3.3],[2,3.3],[1.2,4.7],[-3.6,4.7]],3.8,Se.blue,.07,oa.y0,oa.tum);ic([[-3.7,4.7],[1.3,4.7],[1.25,4.82],[-3.7,4.82]],2*ki(oa,4.7)+.1,Se.navy,.03);Be(tt(.75,.05,2*ki(oa,4.7)+.2,Se.navy),1.5,4.76,0).rotation.z=-.14;ic([[-6.65,3.3],[2.12,3.3],[2.08,3.38],[-6.65,3.38]],2*ki(Ln,3.3)+.08,Se.navy,.025);for(const s of[1,-1]){const e=-s*Math.atan(Ln.tum*Ln.half);Be(tt(9.25,.16,.02,Se.navy),-1.95,1.66,s*(ki(Ln,1.66)+.075)).rotation.x=e,Be(tt(9.25,.04,.02,new $e({color:15906565,roughness:.4})),-1.95,1.52,s*(ki(Ln,1.52)+.075)).rotation.x=e}const kS=(()=>{const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fb4c4"),t.addColorStop(.35,"#3d5466"),t.addColorStop(1,"#0c151d"),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(30,0),e.lineTo(62,0),e.lineTo(28,128),e.lineTo(-4,128),e.fill(),e.fillStyle="rgba(255,255,255,0.1)",e.beginPath(),e.moveTo(76,0),e.lineTo(86,0),e.lineTo(52,128),e.lineTo(42,128),e.fill();const n=new tn(s);return n.colorSpace=Lt,n})();for(const s of[Se.glass,Se.win])s.map=kS,s.color.set(12109004);Se.buoy=(()=>{const s=document.createElement("canvas");s.width=256,s.height=8;const e=s.getContext("2d");for(let n=0;n<8;n++)e.fillStyle=n%2?"#f4f4f0":"#ff5a1f",e.fillRect(n*32,0,32,8);const t=new tn(s);return t.colorSpace=Lt,new Yt({map:t,roughness:.4,clearcoat:.5})})();function rh(s,e,t,n,i,r,o){const a=Be(tt(s,e,.04,o),t,n,i*(ki(r,n)+.03));return a.rotation.x=-i*Math.atan(r.tum*r.half),a}{const s=Math.atan2(.8,1.4),e=new fe(1.4,.8).normalize(),t=.55,n=2-.8*t+e.x*.09,i=3.3+1.4*t+e.y*.09;for(let c=0;c<5;c++){const h=-1.36+c*.68;Be(tt(.04,.66,.6,Se.glass),n,i,h).rotation.z=s,Be(tt(.015,.5,.025,Se.black),n+e.x*.03,i+e.y*.03,h-.12).rotation.set(.5,0,s)}const r=Math.atan2(.7,1.95),o=new fe(1.95,.7).normalize(),a=2.8-.7*.62+o.x*.09,l=1.35+1.95*.62+o.y*.09;for(let c=0;c<4;c++)Be(tt(.04,.42,.5,Se.win),a,l,-1.2+c*.8).rotation.z=r}for(const s of[1,-1]){for(let o=0;o<5;o++)rh(.7,.5,-5.6+o*1.15,2.6,s,Ln,Se.win);rh(.75,1.45,1.25,2.1,s,Ln,Se.white),Be(tt(.05,.16,.05,Se.steel),.95,2.15,s*(ki(Ln,2.15)+.06));for(let o=0;o<4;o++)rh(.72,.55,-2.9+o*.95,4.08,s,oa,Se.glass);const e=-s*Math.atan(Ln.tum*Ln.half),t=Be(It(.13,.13,.03,Se.win,20),1.25,2.45,s*(ki(Ln,2.45)+.06));t.rotation.x=Math.PI/2+e;const n=Be(new ye(new hs(.135,.025,8,24),Se.steel),1.25,2.45,s*(ki(Ln,2.45)+.07));n.rotation.x=e;const i=Be(new ye(new hs(.3,.075,10,28),Se.buoy),-.35,2.55,s*(ki(Ln,2.55)+.08));i.rotation.x=e;const r=Be(new ye(new Os(.32,.9,6,18),Se.white),-7.6,1.95,s*2.2);r.rotation.z=Math.PI/2;for(const o of[-.38,0,.38])Be(It(.335,.335,.05,Se.navy,18),-7.6+o,1.95,s*2.2).rotation.z=Math.PI/2;for(const o of[-.35,.35])Be(tt(.08,.3,.6,Se.frame),-7.6+o,1.6,s*2.2);for(const o of[-9.9,-4.6])Be(new ye(new hs(.3,.075,10,28),Se.buoy),o,Jt(o)+.55,s*(Qn(o)+.09))}for(const s of[...Ht.children]){if(s.material!==Se.glass&&s.material!==Se.win||s.geometry.type!=="BoxGeometry")continue;const e=s.geometry.parameters,t=[e.width,e.height,e.depth],n=t.indexOf(Math.min(...t)),i=new ye(new an(...t.map((r,o)=>o===n?r*.5:r+.09)),Se.frame);i.position.copy(s.position),i.rotation.copy(s.rotation),Ht.add(qt(i))}for(const s of[.95,1.45])Be(It(.025,.025,2,Se.steel,8),-6.75,2.35,s);for(let s=1.6;s<3.3;s+=.28)Be(It(.018,.018,.5,Se.steel,6),-6.75,s,1.2).rotation.x=Math.PI/2;Be(tt(3.4,.06,3.5,Se.roof),-.8,6.15,0);for(const[s,e]of[[-2.4,1.6],[-2.4,-1.6],[.8,1.6],[.8,-1.6]])Be(It(.04,.04,1.33,Se.steel,8),s,5.48,e);{const s=[[-3.4,1.65],[1.1,1.65],[1.1,-1.65],[-3.4,-1.65],[-3.4,1.65]].map(([e,t])=>new C(e,5.6,t));Be(new ye(new ci(new Ci(s,!1,"catmullrom",.01),80,.03,6),Se.railBlue))}function Ns(s,e,t,n,i=Ht){const r=new C().subVectors(e,s),o=It(t,t,r.length(),n,10);return o.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),Be(o,(s.x+e.x)/2,(s.y+e.y)/2,(s.z+e.z)/2,i)}const fn=(s,e,t)=>new C(s,e,t),us=s=>-.75-.25*(s-4.82)/4.55;Ns(fn(-.75,4.82,0),fn(-1,9.37,0),.085,Se.white);Be(It(.12,.14,.12,Se.white,14),-.75,4.88,0);for(const s of[1,-1])Ns(fn(-2.35,6.18,s*1.05),fn(us(8)-.04,8,s*.08),.055,Se.white),Ns(fn(-2,6.9,s*.83),fn(us(6.9)-.05,6.9,0),.028,Se.white),Be(tt(.22,.05,.22,Se.white),-2.35,6.2,s*1.05);Be(tt(1.15,.05,1.05,Se.frame),.42,7.02,0);Ns(fn(us(6.55),6.55,0),fn(.85,7,0),.035,Se.white);for(const s of[1,-1])Ns(fn(us(7),7,s*.05),fn(.4,7,s*.5),.03,Se.white);{const s=[[-.12,.5],[.97,.5],[.97,-.5],[-.12,-.5]].map(([e,t])=>fn(e,7.42,t));Be(new ye(new ci(new Ci([...s,s[0]],!1,"catmullrom",.01),60,.02,6),Se.railBlue));for(const e of s)Be(It(.018,.018,.4,Se.railBlue,6),e.x,7.22,e.z)}Be(tt(.42,.3,.36,Se.white),.45,7.2,0);Be(It(.09,.12,.16,Se.frame,12),.45,7.42,0);const uo=new vt;uo.position.set(.45,7.56,0);Ht.add(uo);Be(tt(.14,.22,2.3,Se.white),0,.02,0,uo);Be(tt(.03,.18,2.24,Se.navy),.08,.02,0,uo);Be(tt(.2,.06,.3,Se.white),-.02,-.12,0,uo);Be(tt(.12,.1,2.7,Se.white),us(8.3)-.02,8.3,0);for(const s of[1,-1])Be(tt(.14,.2,.14,Se.black),us(8.3)-.02,8.18,s*1.25),Be(It(.012,.025,1.8,Se.white,6),us(8.3)-.02,9.25,s*1.3),Be(new ye(new yn(.13,16,10,0,Math.PI*2,0,Math.PI/2),Se.white),us(8.3)-.02,8.36,s*.65),Be(It(.17,.2,.36,Se.steel,16),.9,5.05,s*1.25).rotation.z=Math.PI/2,Be(It(.21,.21,.04,Se.glass,16),1.09,5.05,s*1.25).rotation.z=Math.PI/2,Be(It(.015,.03,4,Se.white,6),-3.3,6.8,s*1.55).rotation.z=.12;Be(new ye(new yn(.48,24,16),Se.white),-3,5.35,1.05);Be(It(.22,.26,.5,Se.white,14),-3,5,1.05);Be(new ye(new ao(.1,.4,14,1,!0),Se.steel),us(8.7)+.2,8.7,0).rotation.z=-Math.PI/2;Be(It(.04,.04,1.1,Se.white,8),-1.4,7.35,0).rotation.z=Math.PI/2;Be(tt(.9,.45,.7,Se.white),-5.4,3.6,.9);Be(tt(.86,.04,.66,Se.frame),-5.4,3.83,.9);for(const[s,e]of[[-5.6,-1],[-4.6,-1.2]])Be(It(.12,.12,.5,Se.white,12),s,3.62,e),Be(new ye(new hs(.12,.04,8,14,Math.PI),Se.white),s+.12,3.87,e).rotation.y=0;Be(tt(3.6,.06,5.2,Se.roof),-8.7,3.55,0);for(const[s,e]of[[-10.3,2.4],[-10.3,-2.4],[-7.1,2.4],[-7.1,-2.4]])Be(It(.04,.04,2.1,Se.steel,8),s,2.5,e);{const s=new vt;s.position.set(-9,1.95,0),Ht.add(s);const e=new Yt({color:16734751,roughness:.55,clearcoat:.3}),t=[];for(let n=0;n<=40;n++){const i=n/40*Math.PI*2,r=Math.cos(i);t.push(fn(r>0?1.35*Math.pow(r,.6):1.25*r,0,.62*Math.sin(i)))}Be(new ye(new ci(new Ci(t,!0),80,.22,14,!0),e),0,0,0,s),Be(tt(2.3,.08,.95,Se.white),-.05,-.16,0,s),Be(tt(.4,.35,.35,Se.white),.1,.05,0,s),Be(tt(.04,.2,.3,Se.glass),.32,.27,0,s).rotation.z=-.4,Be(tt(.3,.42,.2,Se.black),-1.32,.12,0,s);for(const n of[-.45,.45])Be(tt(.25,.28,.1,Se.frame),0,-.35,n,s);Ns(fn(-6.9,Jt(-6.9),-1.9),fn(-6.9,3.2,-1.9),.07,Se.white),Ns(fn(-6.9,3.2,-1.9),fn(-8.9,3.3,-.2),.055,Se.white),Ns(fn(-8.9,3.3,-.2),fn(-8.9,2.25,-.05),.008,Se.black)}for(const s of[1,-1])for(const e of[-9.8,8.4])Be(It(.1,.12,.35,Se.black),e,Jt(e)+.17,s*Qn(e)*.7);Be(tt(.6,.35,.8,Se.black),9.3,Jt(9.3)+.17,0);const bs={vest:new $e({color:16742938,roughness:.6}),camo:new $e({color:4870710,roughness:.9}),skin:new $e({color:13145204,roughness:.7}),cap:new $e({color:4015152,roughness:.9})};function oh(s,e,t,n){const i=new vt,r=(c,h,f,u,p,m,x=0)=>{const v=new ye(new Os(c,h,4,10),f);return v.position.set(u,p,m),v.rotation.z=x,i.add(qt(v)),v};r(.085,.62,bs.camo,0,.42,.11),r(.085,.62,bs.camo,0,.42,-.11),r(.2,.42,bs.vest,0,1.12,0);for(const c of[1,-1])n?r(.062,.42,bs.camo,.2,1.42,c*.2,-1.25):r(.062,.5,bs.camo,0,1.05,c*.27,.06*c);const o=new ye(new yn(.115,16,12),bs.skin);o.position.set(0,1.56,0),i.add(qt(o));const a=new ye(new Vn(.125,.13,.09,16),bs.cap);a.position.set(0,1.67,0),i.add(qt(a));const l=new ye(new an(.15,.015,.2),bs.cap);if(l.position.set(.13,1.63,0),i.add(l),n){const c=new ye(new an(.12,.08,.18),Se.black);c.position.set(.17,1.55,0),i.add(c)}return i.position.set(s,Jt(s)-.02,e),i.rotation.y=t,Ht.add(i),i}const HS=[oh(7.4,.75,.25,!0),oh(6.6,-.4,-.12,!0),oh(5.6,1,.5,!1)],aa=new Bs(1.5,1,20,10);aa.translate(-.75,-.5,0);const cp=aa.attributes.position.array.slice();{const s=document.createElement("canvas");s.width=300,s.height=200;const e=s.getContext("2d");e.fillStyle="#da251d",e.fillRect(0,0,300,200),e.fillStyle="#ffde00",e.beginPath();for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,r=n%2?26:66;e.lineTo(150+Math.cos(i)*r,104+Math.sin(i)*r)}e.fill();const t=new tn(s);t.colorSpace=Lt,Be(new ye(aa,new $e({map:t,side:vn,roughness:.7})),-1.95,7.4,0)}const VS=Ht.children.slice(),z0=[],sc=(s,e,t,n)=>{const i=new ye(new yn(.09,12,8),new pn({color:s}));i.position.set(e,t,n),Ht.add(i),z0.push({m:i,base:new we(s)})};sc(2293589,1.15,4.5,2);sc(16720418,1.15,4.5,-2);sc(16777215,-.9,9.45,0);sc(16777215,zn-.02,2,0);const sf=new pa(3407718,0,6);sf.position.set(1.4,4.5,2.2);Ht.add(sf);const rf=new pa(16724787,0,6);rf.position.set(1.4,4.5,-2.2);Ht.add(rf);const zs=new S0(16773590,0,90,.22,.6,1.2);zs.position.set(1.1,5.05,1.25);zs.target.position.set(40,-2,3);Ht.add(zs,zs.target);const B0=new ao(5.5,48,32,1,!0);B0.translate(0,-24,0);const GS=new Bt({uniforms:{uOp:{value:0}},transparent:!0,depthWrite:!1,blending:ri,side:vn,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(abs(dot(n,normalize(-mv.xyz))),2.5); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(vUv.y,2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }"}),of=new ye(B0,GS);of.position.copy(zs.position);of.quaternion.setFromUnitVectors(new C(0,-1,0),new C(39,-7,2).normalize());const ji=2600,ii=new Float32Array(ji*3),du=new Float32Array(ji),k0=new Float32Array(ji),Si=new Float32Array(ji*3),Br=new Float32Array(ji),Ul=new Float32Array(ji),af=new Float32Array(ji);let Xr=0;const or=new Dt;or.setAttribute("position",new Ct(ii,3).setUsage(On));or.setAttribute("aAlpha",new Ct(du,1).setUsage(On));or.setAttribute("aSize",new Ct(k0,1).setUsage(On));const Fl=new Bt({uniforms:{uScale:{value:500},uCol:{value:new we(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=min(aSize*uScale/-mv.z, 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`}),lf=new ua(or,Fl);lf.frustumCulled=!1;$t.add(lf);const Zt=new C,hl=new C,cf=new C;function ul(s,e,t,n,i,r,o,a,l){const c=Xr;Xr=(Xr+1)%ji,Zt.set(s,e,t),Ht.localToWorld(Zt),hl.set(n,i,r).applyQuaternion(Ht.quaternion).addScaledVector(cf,l),ii.set([Zt.x,Zt.y,Zt.z],c*3),Si.set([hl.x,hl.y,hl.z],c*3),Br[c]=0,Ul[c]=o,af[c]=a}for(const s of[-1.25,1.25])Be(It(.16,.19,1,Se.navy,14),-5.9,3.8,s),Be(It(.17,.17,.08,Se.black,14),-5.9,4.32,s);const ks=420,$o=new Float32Array(ks*3),tr=new Float32Array(ks*3),zo=new Float32Array(ks),pu=new Float32Array(ks).fill(1),mu=new Float32Array(ks),hf=new Float32Array(ks);let ah=0;const ar=new Dt;ar.setAttribute("position",new Ct($o,3).setUsage(On));ar.setAttribute("aAlpha",new Ct(mu,1).setUsage(On));ar.setAttribute("aSize",new Ct(hf,1).setUsage(On));const uf=new Bt({uniforms:{uScale:{value:500},uCol:{value:new we(.5,.5,.5)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=min(aSize*uScale/-mv.z, 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=smoothstep(.5,.1,d*puff)*vA; if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`}),ff=new ua(ar,uf);ff.frustumCulled=!1;$t.add(ff);function hp(s,e,t,n){const i=ah;ah=(ah+1)%ks,Zt.set(s,e,t),Ht.localToWorld(Zt),$o.set([Zt.x,Zt.y,Zt.z],i*3),tr.set([(Math.random()-.5)*.4,1.2+Math.random()*1.2,(Math.random()-.5)*.4],i*3),zo[i]=0,pu[i]=2.5+Math.random()*2.5+n*1.5,hf[i]=.5}function WS(s,e){let t=(5+e*26)*s;for(;t>0;)(t>=1||Math.random()<t)&&(hp(-5.9,4.45,-1.25,e),hp(-5.9,4.45,1.25,e)),t-=1;for(let n=0;n<ks;n++){if(zo[n]>=pu[n]){mu[n]=0;continue}zo[n]+=s;const i=n*3,r=zo[n]/pu[n];tr[i+1]*=Math.exp(-s*.6),tr[i]+=.35*s,tr[i+2]+=.2*s,$o[i]+=tr[i]*s,$o[i+1]+=tr[i+1]*s,$o[i+2]+=tr[i+2]*s,mu[n]=Math.min(1,zo[n]*5)*Math.pow(1-r,1.6)*(.16+.2*e),hf[n]=.6+r*(3.2+e*2.5)}ar.attributes.position.needsUpdate=ar.attributes.aAlpha.needsUpdate=ar.attributes.aSize.needsUpdate=!0}const XS=(()=>{const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,62,128,4);const n=new tn(s);return n.colorSpace=Lt,n})(),H0=s=>{const e=new ql(new ha({map:XS,color:s,blending:ri,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return e.scale.setScalar(2.4),e},en=(s,e,t)=>{const n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function fl(s,e,t){const n=Math.floor(s),i=Math.floor(e),r=Math.floor(t),o=s-n,a=e-i,l=t-r,c=o*o*(3-2*o),h=a*a*(3-2*a),f=l*l*(3-2*l),u=(m,x,v)=>m+(x-m)*v,p=(m,x,v)=>en(n+m,i+x,r+v);return u(u(u(p(0,0,0),p(1,0,0),c),u(p(0,1,0),p(1,1,0),c),h),u(u(p(0,0,1),p(1,0,1),c),u(p(0,1,1),p(1,1,1),c),h),f)}const Ni=(s,e,t)=>fl(s,e,t)*.5+fl(s*2.1,e*2.1,t*2.1)*.25+fl(s*4.3,e*4.3,t*4.3)*.125+fl(s*8.7,e*8.7,t*8.7)*.0625,up=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#cfc9bb",t.fillRect(0,0,512,512);for(let i=0;i<700;i++){const r=150+Ze()*90|0;t.fillStyle=`rgba(${r},${r-4},${r-12},0.18)`,t.beginPath(),t.arc(Ze()*512,Ze()*512,3+Ze()*22,0,7),t.fill()}for(let i=0;i<26;i++){const r=Ze()*512;t.fillStyle=`rgba(70,64,54,${(.05+Ze()*.08).toFixed(2)})`,t.fillRect(0,r,512,1+Ze()*3)}for(let i=0;i<230;i++){const r=Ze()*512,o=Ze()*512*.9,a=40+Ze()*380,l=1+Ze()*(Ze()<.15?14:5),c=Ze()<.22,h=t.createLinearGradient(0,o,0,o+a);h.addColorStop(0,c?`rgba(150,96,52,${(.12+Ze()*.18).toFixed(2)})`:`rgba(32,30,27,${(.12+Ze()*.35).toFixed(2)})`),h.addColorStop(1,"rgba(32,30,27,0)"),t.fillStyle=h;for(let f=-1;f<=1;f++)t.fillRect(r+f*512,o,l,a);if(o+a>512)for(let f=-1;f<=1;f++)t.fillRect(r+f*512,o-512,l,a)}const n=new tn(e);return n.colorSpace=Lt,n.wrapS=n.wrapT=Mn,n.repeat.set(5,2),n.anisotropy=8,n})(),wl=new $e({vertexColors:!0,map:up,bumpMap:up,bumpScale:3,roughness:.93}),df=new $e({color:16777215,roughness:.95}),pf=(()=>{const s=new qu(1,0),e=s.attributes.position;for(let n=0;n<e.count;n++){const i=.82+.3*en(e.getX(n)*3.1,e.getY(n)*2.7,e.getZ(n)*1.9);e.setXYZ(n,e.getX(n)*i,e.getY(n)*i*.72,e.getZ(n)*i)}s.deleteAttribute("normal");const t=Iy(s);return t.computeVertexNormals(),t})(),kr=2.4,qS=s=>Math.atan2(Math.sin(s),Math.cos(s));function lh(s,e,t,n){const i=new Vn(1,1,1,t,n,!1),r=i.attributes.position;i.translate(0,.5,0);const o=[[en(e,1.1,2.3)*6.28,.2+.16*en(e,3.1,.7),.07+.06*en(e,5.3,1.9)]];en(e,7.7,4.1)<.65&&o.push([o[0][0]+2+2*en(e,2.2,8.8),.12+.1*en(e,6.6,3.3),.045+.04*en(e,9.9,1.2)]);const a=[.27,.45,.62].map((b,E)=>b+.08*(en(e,E,4.4)-.5)),l=new Float32Array(r.count),c=new Float32Array(r.count);for(let b=0;b<r.count;b++){const E=r.getX(b),A=r.getY(b),w=r.getZ(b),S=Math.atan2(w,E),I=Math.cos(S),N=Math.sin(S),z=Ni(I*1.6+e,A*2.2,N*1.6)-.47,B=1-Math.abs(2*Ni(I*9+e,A*1.1,N*9)-1),O=Ni(I*6+e,A*10,N*6)-.47;let F,G=1;if(s===1)F=Math.pow(Math.max(0,1-Math.pow(A,2.4)),.42)*1.15;else{F=1-.07*A,s===2&&(G=.74+.26*Math.pow(Math.abs(Math.cos(S+e)),.7));const X=.8*G;F*=A>X?Math.sqrt(Math.max(0,1-Math.pow((A-X)/(1.02-X),2))):1}const k=Ni(I*2.4+e*1.3,2.7,N*2.4);for(let X=0;X<3;X++)F*=1-.055*Dn(a[X]-.004,a[X]+.02,A)*Dn(.42,.58,k+.06*X);const Q=1-.24*Math.exp(-Math.pow((A-.035)/.03,2));let H=0;for(const[X,U,J]of o){const re=qS(S-X)/U;if(Math.abs(re)>=1)continue;const q=J*Math.sqrt(1-re*re);H=Math.max(H,(1-Dn(q-.014,q+.004,A))*(1-Dn(.72,1,Math.abs(re))))}const Z=Math.max(0,(1+z*.85+(B-.7)*.42+O*.14)*F*Q*(1-.55*H)),he=s===3?A*A*.45:0;r.setXYZ(b,E*Z+he,(Math.min(A,G)-.02)*kr*(1+.1*z),w*Z),l[b]=H,c[b]=Z}i.computeVertexNormals();const h=i.attributes.normal,f=new Float32Array(r.count);for(let b=0;b<r.count;b++){const E=r.getX(b),A=r.getY(b)/kr,w=r.getZ(b);f[b]=Ri.clamp((h.getY(b)-.22)*2.6+(Ni(E*3+e,A*6,w*3)-.46)*2.6+Dn(.78,.95,A)*.9,0,1)*Dn(.08,.15,A)*(1-l[b])}for(let b=0;b<r.count;b++){if(f[b]<.05)continue;const E=r.getX(b),A=r.getY(b),w=r.getZ(b),S=Math.hypot(E,w),I=Math.min(1,S*3)/Math.max(S,1e-4),N=f[b]*(.012+.04*Ni(E*17+e,A*9,w*17)),z=E*I,B=w*I,O=Math.hypot(z,.75,B);r.setXYZ(b,E+z/O*N,A+.75/O*N*kr*.5,w+B/O*N)}i.computeVertexNormals();const u=[],p=[],m=new we(15921128),x=new we(9275260),v=new we(3947059),g=new we(5200442),d=new we(1315343),M=new we(6261306),_=new we(3034914),R=new we(8032069);for(let b=0;b<r.count;b++){const E=r.getX(b),A=r.getY(b)/kr,w=r.getZ(b),S=m.clone().lerp(x,Ni(E*8,A*12+e,w*8)*.9);A<.075&&S.lerp(A<.03?g:v,1-A/.075),S.lerp(d,l[b]*.9);const I=M.clone().lerp(_,Ni(E*5+e,A*7,w*5)).lerp(R,Math.max(0,Ni(E*11,A*13,w*11+e)-.55)*1.5);S.lerp(I,f[b]),u.push(S.r,S.g,S.b),f[b]>.55&&A>.12&&en(E*17.3+e,A*41.1,w*23.7)<.16&&p.push(b)}return i.setAttribute("color",new ht(u,3)),{geo:i,spots:p}}function YS(s,e){const t=lh(s,e,Fn?64:112,Fn?40:72),n=lh(s,e,Fn?40:60,Fn?24:36),i=lh(s,e,Fn?24:32,Fn?14:18),r=t.geo.attributes.position,o=t.geo.attributes.normal,a=t.spots,l=Math.min(a.length,Fn?70:240),c=new oo(pf,df,Math.max(1,l)),h=new Qe,f=new ui,u=new C(0,1,0),p=new C,m=new C,x=new we;for(let v=0;v<l;v++){const g=a[Math.floor(en(v*1.7,e,3.3)*a.length)];p.set(o.getX(g),o.getY(g),o.getZ(g)),f.setFromUnitVectors(u,p.lerp(u,.55).normalize());const d=.03+Math.pow(en(v,e*2.1,9.1),2)*.08;m.set(d*(1+en(v,1,e)),d,d*(1+en(v,2,e))),h.compose(new C(r.getX(g),r.getY(g)+d*.3,r.getZ(g)),f,m),c.setMatrixAt(v,h),c.setColorAt(v,x.setHex(4024874).lerp(new we(1915415),en(v,e,5.5)).lerp(new we(7047738),en(e,v,1.1)*.35).multiplyScalar(.9+en(v,7,e)*.3))}return c.count=l,{hi:t.geo,mid:n.geo,lo:i.geo,trees:c}}const ch=[[0,1.3],[1,4.1],[2,7.7],[3,9.9],[0,13.2]].map(([s,e])=>YS(s,e));function jS(s,e,t){const n=ch[Math.floor(en(s,2.2,7.1)*ch.length)],i=new vt,r=new oM,o=()=>{const c=new oo(pf,df,n.trees.count);return c.instanceMatrix=n.trees.instanceMatrix,c.instanceColor=n.trees.instanceColor,c.count=n.trees.count,c.computeBoundingSphere(),c},a=new vt;a.add(new ye(n.hi,wl),o());const l=new vt;return l.add(new ye(n.mid,wl),o()),r.addLevel(a,0),r.addLevel(l,380+4*e),r.addLevel(new ye(n.lo,wl),1300),i.add(r),i.scale.set(e,t/kr,e),i.userData.model="nui-da-"+(ch.indexOf(n)%3+1),i}wt=tf(777);const rc=[],Ai=[],Ui=4400;for(let s=0;s<22;s++){let e,t;do e=(wt()*2-1)*Ui/2,t=(wt()*2-1)*Ui/2;while(Math.hypot(e,t)<420||e>-150&&e<1500&&Math.abs(t)<260);const n=new vt,i=1+Math.floor(wt()*4);for(let r=0;r<i;r++){const o=30+wt()*60,a=jS(s*3.7+r*1.3,o,70+wt()*160),l=(wt()-.5)*200,c=(wt()-.5)*150;a.position.set(l,-1,c),a.rotation.y=wt()*6.28,n.add(a),Ai.push({grp:n,ox:l,oz:c,R:o*1.25})}n.position.set(e,0,t),$t.add(n),rc.push(n)}const gu=(()=>{const{grp:s,cols:e}=LS({ROCK_MAT:wl,TREE_GEO:pf,TREE_MAT:df,fbm3:Ni,hash3:en,smooth:Dn,isMobile:Fn});s.position.set(600,0,-230);for(let t=Ai.length-1;t>=0;t--){const n=Ai[t];if(Math.hypot(n.grp.position.x+n.ox-600,n.grp.position.z+n.oz+230)<n.R+70){const i=n.grp.children.find(r=>r.position.x===n.ox&&r.position.z===n.oz);i&&(i.visible=!1),Ai.splice(t,1)}}for(const t of e)Ai.push({grp:s,...t});return $t.add(s),rc.push(s),s})(),Ol=[];function $S(s){const e=new vt,t=new Yt({color:s?12986408:3046706,roughness:.45,roughnessMap:ls,clearcoat:.5}),n=It(.6,.72,1.6,t,24);n.position.y=.3,e.add(qt(n));const i=It(.62,.62,.14,Se.white,24);i.position.y=.85,e.add(i);const r=s?It(.38,.38,.6,t,20):new ye(new ao(.45,.7,20),t);r.position.y=1.45,e.add(qt(r));const o=new pn({color:s?16724016:3211104}),a=new ye(new yn(.1,10,8),o);return a.position.y=1.9,e.add(a),e.userData={lm:o,base:new we(s?16724016:3211104),ph:wt()*6},e}for(let s=0;s<8;s++)for(const e of[!0,!1]){const t=$S(e);t.position.set(160+s*140,0,(e?-1:1)*(32+s%3*6)+Math.sin(s)*25),$t.add(t),Ol.push(t)}const oc=(()=>{const e=new Float32Array(4200);for(let i=0;i<1400;i++){const r=wt()*2-1,o=wt()*6.283,a=Math.abs(r)*.95+.05,l=Math.sqrt(1-a*a);e.set([Math.cos(o)*l*3800,a*3800,Math.sin(o)*l*3800],i*3)}const t=new Dt;t.setAttribute("position",new Ct(e,3));const n=new ua(t,new ku({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));return $t.add(n),n})(),KS=3,Ko=7,Ee={started:!1,over:!1,t0:0,tEnd:0,score:0,caught:0,checked:0,act:!1,focus:null,storm:1,stormTo:1,bolt:!0,flash:0,flash2:0,nextBolt:6,siren:!1,mood:"tuan",perf:{acc:0,n:0,pr:nn.getPixelRatio()}},hh=ct("toasts"),lr=ct("act"),fp=lr.querySelector("span"),dp=ct("obj");function Gi(s,e=""){const t=document.createElement("div");for(t.className="toast "+e,t.textContent=s,hh.appendChild(t);hh.children.length>2;)hh.firstChild.remove();setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),600)},Math.min(3800,1800+s.length*20))}function vu(s,e,t,n,i,r,o,a){const l=Xr;Xr=(Xr+1)%ji,ii[l*3]=s,ii[l*3+1]=e,ii[l*3+2]=t,Si[l*3]=n,Si[l*3+1]=i,Si[l*3+2]=r,Br[l]=0,Ul[l]=o,af[l]=a}const kt={cabin:new $e({color:15328470,roughness:.75,roughnessMap:ls}),white:new $e({color:15790314,roughness:.55,roughnessMap:ls}),win:new $e({color:1775378,emissive:16760944,emissiveIntensity:1.4,roughness:.2}),glass:new Yt({color:726560,roughness:.05,transmission:0,clearcoat:1,envMapIntensity:1.5}),tarp:[1920908,3099178,8018474].map(s=>new $e({color:s,roughness:.92})),net:new $e({color:3103290,roughness:1}),pole:new $e({color:6112816,roughness:.8}),steel:new $e({color:9081755,roughness:.45,metalness:.7}),dark:new $e({color:1842979,roughness:.55,metalness:.2}),hatch:new $e({color:3104074,roughness:.7,roughnessMap:ls}),box:[11879724,2781096,13213754].map(s=>new $e({color:s,roughness:.6,roughnessMap:ls}))},ZS={},JS=s=>ZS[s]||=new pn({color:new we(s).multiplyScalar(4)}),mf=new yn(1,8,6);function uh(s,e){const i=document.createElement("canvas");i.width=1024,i.height=256;const r=i.getContext("2d"),o=256*.62;if(s==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<256;c+=22)r.fillStyle=l[(c/22|0)%4],r.fillRect(0,c,1024,22),r.fillStyle="rgba(20,10,4,.55)",r.fillRect(0,c,1024,2);for(let c=0;c<900;c++){const h=Ze()*256;r.strokeStyle=`rgba(${Ze()<.5?"30,16,6":"150,100,60"},${(.08+Ze()*.15).toFixed(2)})`,r.lineWidth=1+Ze()*1.5,r.beginPath(),r.moveTo(Ze()*1024,h),r.bezierCurveTo(Ze()*1024,h+(Ze()-.5)*6,Ze()*1024,h+(Ze()-.5)*6,Ze()*1024,h),r.stroke()}for(let c=30;c<1024;c+=70+Ze()*40)r.fillStyle="rgba(15,8,3,.35)",r.fillRect(c,0,2,256);r.fillStyle="#1f5f9a",r.fillRect(0,0,1024,16),r.fillStyle="#e8e2d0",r.fillRect(0,16,1024,5),r.fillStyle="rgba(25,30,20,.55)",r.fillRect(0,o+10,1024,256)}else if(s==="hang"){r.fillStyle="#20303f",r.fillRect(0,0,1024,256),r.fillStyle="#8a2a22",r.fillRect(0,o,1024,256),r.fillStyle="#e7e7e2",r.fillRect(0,o-5,1024,4),r.fillStyle="#d8d4c8",r.fillRect(0,0,1024,10);for(let l=0;l<1024;l+=64)r.fillStyle="rgba(0,0,0,.25)",r.fillRect(l,10,2,o-15);for(let l=0;l<90;l++){const c=Ze()*1024,h=20+Ze()*90,f=r.createLinearGradient(0,10,0,10+h);f.addColorStop(0,`rgba(150,80,40,${(.2+Ze()*.3).toFixed(2)})`),f.addColorStop(1,"rgba(150,80,40,0)"),r.fillStyle=f,r.fillRect(c,10,1+Ze()*3,h)}}else r.fillStyle="#3a4048",r.fillRect(0,0,1024,256),r.fillStyle="#121417",r.fillRect(0,o-10,1024,256),r.fillStyle="#d0661c",r.fillRect(0,26,1024,7),r.fillStyle="#c9ccd0",r.fillRect(0,0,1024,8);for(let l=0;l<500;l++)r.fillStyle=`rgba(${Ze()<.5?"255,255,255":"0,0,0"},${(.015+Ze()*.03).toFixed(3)})`,r.fillRect(Ze()*1024,Ze()*256,3+Ze()*25,2+Ze()*8);e&&(r.save(),r.font=`800 ${s==="toc"?30:34}px "Be Vietnam Pro", Arial, sans-serif`,r.textBaseline="middle",r.fillStyle=s==="go"?"#f3ecd8":"#f2f2f2",r.fillText(e,1024*.66,256*(s==="go"?.28:.3)),r.restore());const a=new tn(i);return a.colorSpace=Lt,a.anisotropy=8,a}const QS=(()=>{const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.fillStyle="#9c7a4a",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8)e.fillStyle=(i+n)/8%2?"rgba(60,40,15,.35)":"rgba(255,230,180,.12)",e.fillRect(i,n,8,8);const t=new tn(s);return t.colorSpace=Lt,t.wrapS=t.wrapT=Mn,t.repeat.set(6,3),t})();function Tl(s,e,t,n=.75){const i=-s/2,r=s/2,o=28,a=x=>1.3+n*Math.pow(Math.max(0,(x-i)/s),2.2),l=x=>{const v=(x-(r-.38*s))/(.38*s);return v>0?-.75+1.9*Math.pow(v,1.7):-.75+.3*Math.max(0,1-(x-i)/2)},c=[];for(let x=0;x<=o;x++){const v=i+s*x/o;c.push(new fe(v,a(v)))}for(let x=o;x>=0;x--){const v=i+s*x/o;c.push(new fe(v,l(v)))}let h=new Kl(new fa(c),{depth:e,bevelEnabled:!1,steps:1});h.translate(0,0,-e/2);const f=h.attributes.position;for(let x=0;x<f.count;x++){const v=f.getX(x),g=f.getY(x),d=(v-(r-.42*s))/(.42*s),M=d>0?Math.sqrt(Math.max(.0025,1-d*d)):1,_=.86+.14*Dn(i,i+2.5,v),R=Math.min(1,Math.max(0,(g-l(v))/(a(v)-l(v))));f.setZ(x,f.getZ(x)*M*_*(.3+.7*Math.sqrt(R)))}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=E0(h,.7);const u=h.attributes.position,p=new Float32Array(u.count*2),m=1.3+n;for(let x=0;x<u.count;x++)p[x*2]=(u.getX(x)-i)/s,p[x*2+1]=(u.getY(x)+.75)/(m+.75);return h.setAttribute("uv",new Ct(p,2)),new ye(h,t)}function e2(s,e,t){const n=new vt;n.rotation.order="YXZ";const i=(c,h,f,u)=>(c.position.set(h,f,u),n.add(c),c),r=(c,h,f,u,p)=>{const m=i(new ye(mf,JS(c)),f,u,p);return m.scale.setScalar(h),m.userData.lamp=!0,m},o=c=>new $e({roughness:e==="toc"?.35:.8,metalness:e==="hang"?.25:0,...c}),a=(c,h,f,u)=>{for(let p=0;p<h;p++){const m=1.5+Ze(),x=.7+Ze()*.6;qt(i(tt(m,x,f,kt.tarp[Math.floor(Ze()*3)]),c+p*2,u+x/2,(Ze()-.5)*.3)).rotation.y=(Ze()-.5)*.12}};let l;if(e==="toc"){l=11+Ze()*1.5;const c=3.3,h=uh("toc",t),f=qt(Tl(l,c,o({map:h}),.45));f.scale.y=.62,n.add(f),i(tt(l*.9,.06,c*.8,kt.dark),0,.82,0);const u=-l*.08;qt(i(tt(1.3,.9,1.6,kt.white),u,1.25,0));const p=i(tt(.06,.6,1.7,kt.glass),u+.75,1.85,0);p.rotation.z=-.6,i(tt(1.8,.08,2,kt.dark),u-.3,2.5,0);for(const m of[-.9,.9])i(It(.03,.03,.9,kt.steel,6),u-1.1,2.05,m);for(const m of s?[-.75,0,.75]:[-.5,.5])qt(i(tt(.55,.9,.42,kt.dark),-l/2-.1,1.05,m)),i(tt(.2,.9,.12,kt.dark),-l/2-.15,.3,m);s&&a(u+1.6,2,c*.6,.85),r(16722474,.08,u+.4,1.75,-.85),r(2817898,.08,u+.4,1.75,.85),r(16777215,.08,u-1.1,2.6,0)}else if(e==="hang"){l=15+Ze()*2.5;const c=4.6;qt(i(Tl(l,c,o({map:uh("hang",t)}),.6),0,0,0)),i(tt(l*.92,.06,c*.86,kt.hatch),0,1.38,0);const h=-l/2+2;qt(i(tt(3,1.6,c*.8,kt.white),h,2.2,0)),qt(i(tt(2.3,1.1,c*.66,kt.white),h+.2,3.55,0)),i(tt(.05,.45,c*.6,kt.win),h+1.37,3.65,0);for(const m of[-1,1])i(tt(1.8,.4,.05,kt.win),h+.2,3.65,m*(c*.33+.03)),i(tt(2.2,.35,.05,kt.win),h,2.4,m*(c*.4+.03));i(tt(2.6,.1,c*.74,kt.dark),h+.2,4.15,0),qt(i(It(.32,.38,1.4,kt.box[0],12),h-.9,4.6,0)),i(It(.33,.33,.25,kt.dark,12),h-.9,5.25,0);const f=1.2;if(qt(i(tt(l*.42,.75,c*.7,kt.hatch),f,1.75,0)),s)a(f-2.5,3,c*.62,2.1);else for(let m=0;m<2;m++)qt(i(tt(2.6,1.1,1.3,kt.box[Math.floor(Ze()*3)]),f-1.6+m*3,2.68,(Ze()-.5)*1.2));const u=l/2-3.6;qt(i(It(.12,.16,5.2,kt.box[2],10),u,3.9,0));const p=i(It(.07,.09,5,kt.box[2],8),u-2.1,3.4,0);p.rotation.z=-1.2,r(16777215,.13,u,6.6,0),r(16722474,.1,h+1.2,4.25,-c*.37),r(2817898,.1,h+1.2,4.25,c*.37),r(16777215,.09,-l/2+.2,2,0)}else{l=13+Ze()*3.5;const c=4+Ze()*.8;qt(i(Tl(l,c,o({map:uh("go",t),bumpMap:null})),0,0,0)),i(tt(l*.9,.06,c*.82,kt.pole),0,1.35,0);const h=-l/2+2.3,f=c*.7;qt(i(tt(2.6,1.8,f,kt.cabin),h,2.2,0)),i(tt(3,.12,f+.35,kt.pole),h,3.15,0),i(tt(.05,.55,f*.8,kt.win),h+1.32,2.6,0);for(const x of[-1,1])i(tt(1.5,.45,.05,kt.win),h,2.6,x*(f/2+.03));const u=l*.36,p=new ye(new Vn(c*.42,c*.42,u,20,1,!0,0,Math.PI),new $e({map:QS,roughness:.95,side:vn}));p.rotation.z=Math.PI/2,p.scale.set(.7,1,.78),qt(i(p,h+1.3+u/2,1.55,0));const m=l*.14;if(qt(i(It(.07,.1,6.5,kt.pole,8),m,4.4,0)),r(16777215,.14,m,7.7,0),r(16722474,.11,h+1,3.3,-f/2),r(2817898,.11,h+1,3.3,f/2),r(16777215,.09,-l/2+.2,1.9,0),s)a(l*.2,2,c*.55,1.35);else if(i(new ye(new yn(1,12,8),kt.net),l*.3,1.45,0).scale.set(1.4,.45,1),Ze()<.8)for(const[v,g]of[[l/2-.6,2.4],[h-1.4,3.4]])for(let d=1;d<=5;d++){const M=d/6;r(16773320,.13,m+(v-m)*M,7.5+(g-7.5)*M-Math.sin(M*Math.PI)*.5,0)}}return n.userData.kind=e,{g:n,L:l}}const pp=["18.000 bao thuốc lá ngoại không hoá đơn","25.000 lít dầu DO không rõ nguồn gốc","3,2 tấn nội tạng động vật đông lạnh không kiểm dịch","1.200 kg pháo nổ"],t2=[!1,!0,!1,!1,!0,!1,!0],hi=[],mp=["go","hang","go","toc","go","hang","toc"];for(let s=0;s<Ko;s++){const e=t2[s];let t=0,n=0,i=0,r;do{const f=s/Ko*Math.PI*2+wt()*.6,u=380+wt()*1100;t=Math.cos(f)*u,n=Math.sin(f)*u,r=Ai.every(p=>Math.hypot(t-p.grp.position.x-p.ox,n-p.grp.position.z-p.oz)>p.R+70)}while(!r&&++i<60);const o=`QN-${9e4+Math.floor(wt()*9999)}-TS`,a=e&&wt()<.5,{g:l,L:c}=e2(e,mp[s],a?"":o);$t.add(l);const h=document.createElement("div");h.className="mk",ct("marks").appendChild(h),hi.push({g:l,L:c,lau:e,el:h,pos:new C(t,0,n),head:wt()*6.28,v:1,vmax:11.5+wt()*1.5,d:1e9,state:"troi",res:"",prog:0,wander:wt()*100,known:!1,warned:!1,lost:!1,sneaky:e&&s===Ko-1,name:a?"không số hiệu":o,kind:mp[s],cargo:e?pp.splice(Math.floor(wt()*pp.length),1)[0]:"",txt:""})}const ma=new vt;ma.position.set(.5,4.92,0);Ht.add(ma);ma.add(tt(.28,.1,1,Se.black));const ga=new ye(mf,new pn({color:2117887})),va=new ye(mf,new pn({color:16719904}));ga.scale.setScalar(.11);va.scale.setScalar(.11);ga.position.set(0,.1,-.33);va.position.set(0,.1,.33);ma.add(ga,va);const zl=new pa(3170559,0,45,1.6);zl.position.set(.5,5.6,0);Ht.add(zl);const Bl=H0(3828735),kl=H0(16726570);Bl.position.copy(ga.position);kl.position.copy(va.position);ma.add(Bl,kl);const xu=new Bt({uniforms:{uC:{value:new we},uA:{value:0}},side:xn,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`}),ac=new ye(new yn(3e3,32,16),xu);ac.renderOrder=1;$t.add(ac);const lc=Fn?1800:3600,Ts=70,nr=new Float32Array(lc*3),V0=new Float32Array(lc*6);for(let s=0;s<lc;s++)nr.set([(wt()*2-1)*Ts,wt()*55-15,(wt()*2-1)*Ts],s*3);const gf=new Dt;gf.setAttribute("position",new Ct(V0,3).setUsage(On));const G0=new jl({color:11123919,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),qr=new Bu(gf,G0);qr.frustumCulled=!1;$t.add(qr);function n2(s){if(qr.visible=Ee.storm>.03,G0.opacity=.3*Ee.storm,!qr.visible)return;qr.position.copy(Ft.position);const e=-6,t=3,n=24,i=r=>r>Ts?r-2*Ts:r<-Ts?r+2*Ts:r;for(let r=0;r<lc;r++){const o=r*3;let a=nr[o+1]-n*s,l=i(nr[o]+e*s),c=i(nr[o+2]+t*s);a<-15&&(a+=55,l=(Math.random()*2-1)*Ts,c=(Math.random()*2-1)*Ts),nr[o]=l,nr[o+1]=a,nr[o+2]=c,V0.set([l,a,c,l+e*.05,a-1.2,c+t*.05],r*6)}gf.attributes.position.needsUpdate=!0}const Yr=s=>440*Math.pow(2,(s-69)/12),i2={tuan:[[50,53,57,60],[48,52,55,62],[47,50,55,59],[45,50,53,57]],duoi:[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],sang:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]]},W0={tuan:72,duoi:120,sang:80};function s2(s){const e=s.createGain();e.gain.value=0,e.connect(s.destination);const t=s.createBuffer(2,s.sampleRate*2.6,s.sampleRate);for(let p=0;p<2;p++){const m=t.getChannelData(p);for(let x=0;x<m.length;x++)m[x]=(Math.random()*2-1)*Math.pow(1-x/m.length,3)}const n=s.createConvolver();n.buffer=t;const i=s.createGain();i.gain.value=.4,n.connect(i).connect(e);const r=s.createGain();r.connect(e),r.connect(n);const o=s.createGain();o.gain.value=0,o.connect(s.destination);const a=(p,m,x)=>{const v=s.createBufferSource();v.buffer=Pt.buf,v.loop=!0,v.playbackRate.value=.7+Math.random()*.6;const g=s.createBiquadFilter();g.type=p,g.frequency.value=m,g.Q.value=x;const d=s.createGain();return d.gain.value=0,v.connect(g).connect(d).connect(o),v.start(),d},l=a("highpass",1600,.4),c=a("bandpass",380,.8),h=s.createOscillator();h.type="square";const f=s.createBiquadFilter();f.type="lowpass",f.frequency.value=1800;const u=s.createGain();u.gain.value=0,h.connect(f).connect(u).connect(s.destination),h.start(),Pt.mus={out:e,bus:r,next:s.currentTime+.2,step:0},Pt.wx={wout:o,rainG:l,windG:c,so:h,sirG:u},setInterval(r2,60)}function r2(){const s=Pt&&Pt.mus;if(!s)return;const e=Pt.ctx;for(s.next<e.currentTime&&(s.next=e.currentTime+.05);s.next<e.currentTime+.25;)l2(s.step,s.next),s.next+=30/W0[Ee.mood],s.step++}function Us(s,e,t,n){const i=Pt.ctx.createGain();return i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(e,s+t),i.gain.exponentialRampToValueAtTime(1e-4,s+n),i.connect(Pt.mus.bus),i}function jr(s,e,t,n,i,r=0){const o=Pt.ctx.createOscillator();return o.type=s,o.frequency.value=e,o.detune.value=r,o.connect(i),o.start(t),o.stop(t+n+.1),o}function o2(s,e,t,n){const i=Pt.ctx,r=i.createBiquadFilter();r.type="lowpass",r.frequency.value=n,r.connect(Us(e,.026,.9,t+1.2));for(const o of[-7,7])jr("sawtooth",Yr(s),e,t+1.2,r,o)}function fh(s,e,t){const n=Us(e,t,.005,1.1);jr("triangle",Yr(s),e,1.1,n),jr("sine",Yr(s)*2,e,.6,Us(e,t*.35,.005,.6))}function gp(s,e,t,n,i,r){const o=Pt.ctx,a=o.createBufferSource();a.buffer=Pt.buf;const l=o.createBiquadFilter();l.type=s,l.frequency.value=e,l.Q.value=t,a.connect(l).connect(Us(n,i,.002,r)),a.start(n,Math.random()),a.stop(n+r+.05)}function a2(s){const e=Pt.ctx,t=e.createOscillator();t.frequency.setValueAtTime(120,s),t.frequency.exponentialRampToValueAtTime(42,s+.14),t.connect(Us(s,.45,.003,.3)),t.start(s),t.stop(s+.35)}function l2(s,e){const t=Ee.mood,n=s%8,i=i2[t][Math.floor(s/8)%4],r=240/W0[t];n===0&&i.forEach(o=>o2(o,e,r,t==="duoi"?1100:t==="sang"?1600:750)),t==="duoi"?(jr("triangle",Yr(i[0]-12),e,.2,Us(e,.14,.005,.22)),(n===0||n===3||n===4)&&a2(e),(n===2||n===6)&&gp("bandpass",1900,.8,e,.16,.16),gp("highpass",7500,.5,e,n%2?.035:.06,.05),fh(i[s*3%4]+12,e,.04)):t==="tuan"?(n===0&&jr("triangle",Yr(i[0]-12),e,r,Us(e,.1,.05,r)),n%2===0&&Math.random()<.7&&fh(i[(s/2|0)%4]+(Math.random()<.3?24:12),e,.035)):(n===0&&jr("triangle",Yr(i[0]-12),e,r,Us(e,.09,.1,r)),fh(i[n%4]+(n<4?12:24),e,.03))}function c2(s){if(!Pt||!Pt.wx)return;const e=Pt.ctx,t=e.currentTime+s;for(const[n,i,r,o]of[["lowpass",150,.9,4],["bandpass",900,s<1?.35:.08,.5]]){const a=e.createBufferSource();a.buffer=Pt.buf,a.playbackRate.value=.5;const l=e.createBiquadFilter();l.type=n,l.frequency.value=i;const c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(r,t+.06),c.gain.exponentialRampToValueAtTime(1e-4,t+o),a.connect(l).connect(c).connect(Pt.wx.wout),a.start(t),a.stop(t+o+.1)}}const h2=s=>Math.atan2(Math.sin(s),Math.cos(s));function u2(s){let e=!1;for(const t of hi){const n=t.pos.x-me.pos.x,i=t.pos.z-me.pos.z,r=Math.hypot(n,i);t.d=r,r<260&&(t.known=!0),t.state==="troi"&&t.lau&&!t.sneaky&&Ee.started&&!Ee.over&&r<(t.lost?260:170)&&(t.state="chay",t.warned=!1,Gi(`Tàu ${t.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`,"bad"));let o=t.head,a=1.2,l=.12;t.state==="troi"||t.state==="xong"&&t.res==="ok"?o=t.head+Math.sin(yt*.07+t.wander)*.6:t.state==="chay"?(e=!0,l=.5,o=Math.atan2(-i,n)+Math.sin(yt*.45+t.wander)*.55,a=r>700?6:t.vmax,r>1300&&(t.state="troi",t.lost=!0,Gi(`Tàu ${t.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`,"info"))):a=0;let c=Math.cos(o),h=-Math.sin(o);for(const b of Ai){const E=t.pos.x-b.grp.position.x-b.ox,A=t.pos.z-b.grp.position.z-b.oz,w=Math.hypot(E,A),S=b.R+90-w;S>0&&(c+=E/w*S/35,h+=A/w*S/35),w<b.R+8&&(t.pos.x+=E/w*(b.R+8-w),t.pos.z+=A/w*(b.R+8-w))}if(a>0){o=Math.atan2(-h,c);const b=h2(o-t.head);t.head+=Math.max(-l*s,Math.min(l*s,b))}t.v+=(a-t.v)*(1-Math.exp(-s*(a>t.v?.6:t.state==="dung"?.9:.35)));const f=Math.cos(t.head),u=-Math.sin(t.head);if(t.pos.x+=f*t.v*s,t.pos.z+=u*t.v*s,r<13&&r>.01){const b=n/r,E=i/r,A=13-r;t.pos.x+=b*A*.6,t.pos.z+=E*A*.6,me.pos.x-=b*A*.4,me.pos.z-=E*A*.4,Math.abs(me.v)>2&&(Rt.shake=Math.min(1,Math.abs(me.v)/12)),me.v*=.9}const p=t.pos.x,m=t.pos.z,x=je.amp,v=t.L*.35,g=jn(p+f*v,m+u*v,yt,x),d=jn(p-f*v,m-u*v,yt,x),M=jn(p-u*2,m+f*2,yt,x),_=jn(p+u*2,m-f*2,yt,x);t.g.position.set(p,(g+d+M+_)/4-.15,m),t.g.rotation.set(-Math.atan2(M-_,4)*.7,t.head,Math.atan2(g-d,v*2)*.8+(t.v>6?.04:0));const R=Math.min(1,t.v/9);if(r<900&&R>.1){let b=70*R*s;for(;b>0;){if(b>=1||Math.random()<b){const E=Math.random()<.5?-1:1,A=p-f*t.L*.48,w=m-u*t.L*.48;vu(A+(Math.random()-.5)*2,t.g.position.y+.1,w+(Math.random()-.5)*2,-f*1.5,.4+Math.random()*1.2*R,-u*1.5,2.2+Math.random()*2,.5+Math.random()*.6);const S=p+f*t.L*.38,I=m+u*t.L*.38;R>.5&&vu(S-u*E*1.6,t.g.position.y+.2,I+f*E*1.6,-u*E*2.5*R,1+Math.random()*2*R,f*E*2.5*R,.7,.35)}b-=1}}}Ee.over||(Ee.mood=e?"duoi":"tuan")}function f2(s){s.state="dung",Ee.score+=50,Gi(`Tàu ${s.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`,"info")}function d2(s){Ee.checked++,s.state="xong",s.lau?(s.res="giu",Ee.caught++,Ee.score+=300,Gi(`Kiểm tra tàu ${s.name}: phát hiện ${s.cargo}. Tạm giữ tàu, lập biên bản!`,"good")):(s.res="ok",Ee.score+=60,Gi(`Tàu ${s.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`,"info"))}function p2(s){Ee.over=!0,Ee.tEnd=performance.now()/1e3,Ee.mood="sang",Ee.act=!1,dn.w="quang",(dn.t==="dem"||dn.t==="hoanghon")&&(dn.t="binhminh"),fo(16),Gi(s||"Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…","good"),setTimeout(q0,8e3)}const X0=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;function q0(){const s=Ee.tEnd-Ee.t0,e=Math.max(0,Math.round(900-s)),t=Ee.score+e,n=s<420?3:s<720?2:1;ct("endBody").innerHTML=`<p class="stars">${"★".repeat(n)}${"☆".repeat(3-n)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${X0(s)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${Ee.checked}/${Ko}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${Ee.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${e}</b></div>
      ${$n.endStats()}
      <div class="stat total"><i>Tổng điểm</i><b>${t} điểm</b></div>
    </div>`,ct("end").hidden=!1}function m2(s){let e=null,t=1e9;for(const c of hi)if(c.state!=="xong"&&c.d<450){const h=c.d-(c.state==="chay"?300:0);h<t&&(t=h,e=c)}Ee.focus=e;let n="Tìm tàu lạ trên radar",i=!1,r="";const o=Math.abs(me.v)*1.944;e&&(e.state==="chay"?(r="dung",i=e.d<75,n=i?"Giữ: ra lệnh dừng tàu":`Đuổi tới dưới 75 m (còn ${Math.round(e.d)} m)`):(r="kt",e.d>=40?n=`Áp sát dưới 40 m (còn ${Math.round(e.d)} m)`:o>7?n="Giảm tốc dưới 7 hải lý/giờ":(i=!0,n="Giữ: kiểm tra tàu"))),Ee.over&&(i=!1,n="Đã hoàn thành chuyến tuần tra");const a=Ee.act&&i;Ee.siren=a&&r==="dung";for(const c of hi)(c!==e||!a)&&(c.prog=Math.max(0,c.prog-s*.25));a&&(e.prog+=s/(r==="dung"?3.5:2.6),r==="dung"&&!e.warned&&(e.warned=!0,Gi(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${e.name} dừng máy để kiểm tra!”`,"info")),r==="kt"&&e.sneaky&&e.prog>.45?(e.sneaky=!1,e.state="chay",e.prog=0,e.warned=!1,Gi(`Tàu ${e.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`,"bad")):e.prog>=1&&(e.prog=0,r==="dung"?f2(e):d2(e)));const l=!!e&&!Ee.over&&(r==="dung"?e.d<75:e.d<40);lr.classList.toggle("hide",!l&&!(e&&e.prog>0)),lr.classList.toggle("off",!i),lr.style.setProperty("--p",e?Math.min(1,e.prog).toFixed(3):0),fp.textContent!==n&&(fp.textContent=n)}const vf={la:["Tàu lạ","#ffd54a"],troi:["chưa kiểm tra","#ffd54a"],chay:["đang bỏ chạy","#ff5252"],dung:["đã dừng máy","#ffa040"],giu:["đã tạm giữ","#4fc3f7"],ok:["hợp lệ","#3ddc84"]},xf=s=>s.state==="xong"?s.res:s.state==="troi"&&!s.known?"la":s.state;function g2(){const s=innerWidth,e=innerHeight;Ft.updateMatrixWorld();for(const t of hi){const n=t.el,i=t===Ee.focus;if(t.d>1500||t.state==="xong"&&t.d>500){n.style.display="none";continue}Zt.set(t.pos.x,t.g.position.y+9,t.pos.z).project(Ft);let r=(Zt.x*.5+.5)*s,o=(-Zt.y*.5+.5)*e,a="";const l=Zt.z>1;if(l||r<0||r>s||o<0||o>e){if(!i){n.style.display="none";continue}let m=r-s/2,x=o-e/2;l&&(m=-m,x=-x);const v=Math.min((s/2-70)/Math.max(Math.abs(m),.001),(e/2-100)/Math.max(Math.abs(x),.001));r=s/2+m*v,o=e/2+x*v,a=`<b style="display:inline-block;transform:rotate(${Math.atan2(x,m)}rad)">➜</b> `}const c=(n.offsetWidth||160)/2+6;r=Math.max(c,Math.min(s-c,r)),o=Math.max(40,o);const[h,f]=vf[xf(t)],u=t.known?`Tàu ${t.name}`:"",p=a+(u?`${u} · ${h}`:h)+` · ${Math.round(t.d)} m`;p!==t.txt&&(t.txt=p,n.innerHTML=p),n.style.display="",n.style.borderLeftColor=f,Ju(n,t.d,i,f),n.style.transform=`translate(${r|0}px, ${o|0}px) translate(-50%, -100%)`+(i?" scale(1.12)":"")}}const Hr=ct("radar"),v2=Hr.getContext("2d");function x2(){const s=Math.min(devicePixelRatio,2),e=Hr.clientWidth,t=e/2;Hr.width!==e*s&&(Hr.width=Hr.height=e*s);const n=v2;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,t,t-1,0,7),n.clip();const i=n.createRadialGradient(t,t,0,t,t,t);i.addColorStop(0,"rgba(6,40,40,.32)"),i.addColorStop(1,"rgba(2,14,20,.55)"),n.fillStyle=i,n.fill();const r=1e3,o=(t-4)/r,a=Math.cos(me.head),l=-Math.sin(me.head),c=-l,h=a,f=(m,x)=>{const v=m-me.pos.x,g=x-me.pos.z;return[t+(v*c+g*h)*o,t-(v*a+g*l)*o]};n.fillStyle="rgba(170,200,170,.5)";for(const m of Ai){const[x,v]=f(m.grp.position.x+m.ox,m.grp.position.z+m.oz);n.beginPath(),n.arc(x,v,Math.max(1.5,m.R/1.25*o),0,7),n.fill()}n.strokeStyle="rgba(95,224,200,.22)",n.lineWidth=1;for(const m of[1/3,2/3])n.beginPath(),n.arc(t,t,(t-4)*m,0,7),n.stroke();n.beginPath(),n.moveTo(t,4),n.lineTo(t,e-4),n.moveTo(4,t),n.lineTo(e-4,t),n.strokeStyle="rgba(95,224,200,.1)",n.stroke(),n.strokeStyle="rgba(95,224,200,.45)";for(let m=0;m<36;m++){const x=m*Math.PI/18+me.head-Math.PI/2,v=t-2,g=t-(m%9===0?9:5);n.beginPath(),n.moveTo(t+Math.cos(x)*v,t+Math.sin(x)*v),n.lineTo(t+Math.cos(x)*g,t+Math.sin(x)*g),n.stroke()}{const m=me.head-Math.PI/2,x=t-15;n.fillStyle="rgba(255,213,74,.9)",n.font='800 9px "Be Vietnam Pro",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("B",t+Math.cos(m)*x,t+Math.sin(m)*x)}const u=yt*2.4%(Math.PI*2),p=n.createConicGradient?n.createConicGradient(u-Math.PI/2-.9,t,t):null;p&&(p.addColorStop(0,"rgba(95,224,200,0)"),p.addColorStop(.143,"rgba(95,224,200,.32)"),p.addColorStop(.144,"rgba(95,224,200,0)"),n.fillStyle=p,n.fillRect(0,0,e,e));for(const m of hi){let[x,v]=f(m.pos.x,m.pos.z);const g=Math.atan2(x-t,-(v-t)),d=((u-g)%6.283+6.283)%6.283;if(Math.hypot(x-t,v-t)>t-6){if(m!==Ee.focus)continue;const _=Math.atan2(v-t,x-t);x=t+Math.cos(_)*(t-6),v=t+Math.sin(_)*(t-6)}n.globalAlpha=.35+.65*Math.exp(-d*1.3),n.fillStyle=vf[xf(m)][1],n.shadowColor=n.fillStyle,n.shadowBlur=6,n.beginPath(),n.arc(x,v,m===Ee.focus?4:3,0,7),n.fill(),n.shadowBlur=0,m===Ee.focus&&(n.strokeStyle=n.fillStyle,n.globalAlpha=.8,n.beginPath(),n.arc(x,v,7+Math.sin(yt*5)*1.5,0,7),n.stroke())}n.globalAlpha=1,$n.radar(n,f,t,o),n.globalAlpha=1,n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(t,t-6),n.lineTo(t-4,t+5),n.lineTo(t+4,t+5),n.fill(),n.strokeStyle="rgba(95,224,200,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(t,t,t-1,0,7),n.stroke()}const la=ct("map"),Bo=la.querySelector("canvas"),_2=Bo.getContext("2d");function cc(){la.hidden=!la.hidden}function M2(){const s=Math.min(devicePixelRatio,2),e=innerWidth,t=innerHeight;(Bo.width!==e*s||Bo.height!==t*s)&&(Bo.width=e*s,Bo.height=t*s);const n=_2;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,e,t);const i=Math.min(e,t)/2/2e3,r=e/2,o=t/2,a=(m,x)=>[r+(m-me.pos.x)*i,o+(x-me.pos.z)*i];n.strokeStyle="rgba(120,170,220,.12)",n.lineWidth=1;const l=Math.floor((me.pos.x-4e3)/500)*500,c=Math.floor((me.pos.z-4e3)/500)*500;for(let m=0;m<17;m++){const[x]=a(l+m*500,0),[,v]=a(0,c+m*500);n.beginPath(),n.moveTo(x,0),n.lineTo(x,t),n.stroke(),n.beginPath(),n.moveTo(0,v),n.lineTo(e,v),n.stroke()}n.fillStyle="#4f6b4a";for(const m of Ai){const[x,v]=a(m.grp.position.x+m.ox,m.grp.position.z+m.oz);n.beginPath(),n.arc(x,v,m.R/1.25*i,0,7),n.fill()}for(const m of Ol){const[x,v]=a(m.position.x,m.position.z);n.fillStyle=m.userData.base.r>.5?"#e53935":"#43a047",n.fillRect(x-1.5,v-1.5,3,3)}n.font="600 12px -apple-system,Segoe UI,Roboto,Arial",n.textAlign="center";for(const m of hi){const[x,v]=a(m.pos.x,m.pos.z),[g,d]=vf[xf(m)];n.fillStyle=d,n.beginPath(),n.arc(x,v,5,0,7),n.fill(),n.fillText(m.known?`${m.name} · ${g}`:g,x,v-9)}$n.map(n,a);const[h,f]=a(me.pos.x,me.pos.z),u=Math.cos(me.head),p=-Math.sin(me.head);n.fillStyle="#fff",n.beginPath(),n.moveTo(h+u*11,f+p*11),n.lineTo(h-u*7-p*6,f-p*7+u*6),n.lineTo(h-u*7+p*6,f-p*7-u*6),n.fill(),n.fillStyle="rgba(255,255,255,.85)",n.font="700 14px -apple-system,Segoe UI,Roboto,Arial",n.fillText("B",e-30,90),n.fillText("▲",e-30,74),n.textAlign="left",n.font="12px -apple-system,Segoe UI,Roboto,Arial",n.fillStyle="rgba(255,255,255,.7)",n.fillText("Hải đồ vịnh · ô lưới 500 m · Tàu HQ 14-01-09 ở giữa",16,t-60)}function y2(s,e){u2(s),m2(s),Ee.storm+=(Ee.stormTo-Ee.storm)*(1-Math.exp(-s*.45)),Ee.nextBolt-=s,Ee.bolt&&Ee.storm>.3&&Ee.nextBolt<=0&&(Ee.nextBolt=5+Math.random()*11,Ee.flash=1,Ee.flash2=.1+Math.random()*.12,c2(.4+Math.random()*2.4)),Ee.flash2>0&&(Ee.flash2-=s,Ee.flash2<=0&&(Ee.flash=Math.max(Ee.flash,.85))),Ee.flash*=Math.exp(-s*7);const t=Ee.flash*Ee.storm;nn.toneMappingExposure=je.exp+t*1.3,nf.intensity=je.hemi+t*2.5,tc.uniforms.uLit.value.setHex(je.sunCol).multiplyScalar(je.cbr).addScalar(t*.9),oc.material.opacity=Math.max(0,je.night-.3)*1.3*(1-Ee.storm)*je.starF,n2(s),ac.position.copy(Ft.position);const n=yt*3.5%2<1;ga.material.color.setRGB(.12,.3,1).multiplyScalar(Ee.siren&&n?8:.3),va.material.color.setRGB(1,.12,.1).multiplyScalar(Ee.siren&&!n?8:.3),zl.color.setHex(n?3170559:16724e3),zl.intensity=Ee.siren?40:0;const i=Math.pow(Math.max(0,Math.sin(yt*22)),2),r=1.6+je.night*2.2;if(Bl.material.opacity=Ee.siren&&n?.5+.5*i:0,kl.material.opacity=Ee.siren&&!n?.5+.5*i:0,Bl.scale.setScalar(r*(.8+.4*i)),kl.scale.setScalar(r*(.8+.4*i)),Pt&&Pt.wx){const a=Pt.ctx.currentTime,l=Pt.wx,c=Fs?1:0;Pt.mus.out.gain.setTargetAtTime(c*.6,a,.3),l.wout.gain.setTargetAtTime(c,a,.3),l.rainG.gain.setTargetAtTime(.13*Ee.storm,a,.5),l.windG.gain.setTargetAtTime(.09*Ee.storm*(.6+.4*Math.sin(yt*.37)*Math.sin(yt*.11)),a,.5),l.so.frequency.setTargetAtTime(yt%1<.5?960:720,a,.01),l.sirG.gain.setTargetAtTime(Ee.siren&&Fs?.06:0,a,.05)}if(g2(),x2(),la.hidden||M2(),Ee.started){const a=(Ee.over?Ee.tEnd:e)-Ee.t0,l=`Bắt <b>${Ee.caught}/${KS}</b> · Kiểm ${Ee.checked}/${Ko} · ${X0(a)} · ${Ee.score} đ`+$n.obj();dp.innerHTML!==l&&(dp.innerHTML=l)}const o=Ee.perf;if(o.acc+=s,o.n++,o.acc>2.5){const a=o.acc/o.n*1e3;o.acc=0,o.n=0,a>24&&Ee.started&&(kn.enabled?(kn.enabled=!1,ct("bAO").classList.remove("on")):o.pr>.75&&(o.pr=Math.max(.75,o.pr-.2),nn.setPixelRatio(o.pr),ps.setPixelRatio(o.pr)))}}addEventListener("keydown",s=>{(s.code==="Space"||s.code==="KeyE")&&(Ee.act=!0),s.code==="KeyB"&&cc(),s.code==="KeyM"&&ct("bSnd").click()});addEventListener("keyup",s=>{(s.code==="Space"||s.code==="KeyE")&&(Ee.act=!1)});lr.addEventListener("pointerdown",s=>{lr.setPointerCapture(s.pointerId),Ee.act=!0,Hs()});for(const s of["pointerup","pointercancel"])lr.addEventListener(s,()=>Ee.act=!1);la.addEventListener("pointerdown",cc);ct("bMap").onclick=cc;Hr.addEventListener("click",cc);const _u=ct("menu");ct("bMenu").onclick=()=>_u.classList.toggle("open");addEventListener("pointerdown",s=>{_u.contains(s.target)||_u.classList.remove("open")});ct("bAgain").onclick=()=>location.reload();ct("bMore").onclick=()=>{ct("end").hidden=!0,$n.endless()};const ps=new by(nn,new Bn(innerWidth,innerHeight,{type:Jn,samples:4}));ps.addPass(new wy($t,Ft));const kn=new Fi($t,Ft,innerWidth,innerHeight);kn.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:16});kn.blendIntensity=1;{const s=[ec,Is,Hi,oc,lf,ff,of,qr,ac],e=kn.render.bind(kn);kn.render=(...t)=>{const n=s.concat($n.aoHide()),i=n.map(r=>r.visible);n.forEach(r=>r.visible=!1),e(...t),n.forEach((r,o)=>r.visible=i[o])}}kn.enabled=!Fn;ps.addPass(kn);ps.addPass(new Zu({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); if (any(isnan(c)) || any(isinf(c))) c = vec4(0., 0., 0., 1.); gl_FragColor = vec4(min(c.rgb, vec3(40.)), 1.); }`}));const Y0=new io(new fe(innerWidth,innerHeight),.35,.55,.9);ps.addPass(Y0);ps.addPass(new Ay);const _f=new Zu({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmt:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uAmt; varying vec2 vUv;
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
      gl_FragColor=vec4(c,1.); }`});ps.addPass(_f);let ko=!0;const fs={binhminh:{gain:.45,elev:5,azim:95,turb:4,ray:2,mie:.005,sunCol:16757884,sunI:2.6,hemi:.4,fog:14205878,dens:3e-4,exp:.6,night:0,water:734274,bloom:.4,cover:.55,cbr:1.3,cshade:8220538,amp:.32},trua:{gain:.16,elev:58,azim:160,turb:2,ray:1.2,mie:.003,sunCol:16774372,sunI:3.4,hemi:.7,fog:11847375,dens:2e-4,exp:.6,night:0,water:673108,bloom:.22,cover:.5,cbr:2.2,cshade:8885930,amp:.42},chieu:{gain:.22,elev:14,azim:215,turb:2.5,ray:1.5,mie:.004,sunCol:16766632,sunI:3,hemi:.5,fog:12766678,dens:25e-5,exp:.6,night:0,water:670796,bloom:.32,cover:.52,cbr:1.8,cshade:9210520,amp:.45},hoanghon:{gain:.6,elev:1.5,azim:250,turb:8,ray:3,mie:.007,sunCol:16747084,sunI:2.2,hemi:.25,fog:12619900,dens:3e-4,exp:.7,night:.3,water:1190202,bloom:.5,cover:.54,cbr:1.1,cshade:6966876,amp:.38},bao:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.55,hemi:.16,fog:725275,dens:.0011,exp:.8,night:1,water:267807,bloom:.8,cover:.9,cbr:.12,cshade:856608,amp:.68},dem:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.4,hemi:.1,fog:461846,dens:8e-4,exp:.75,night:1,water:202016,bloom:.75,cover:.56,cbr:.05,cshade:658968,amp:.5}};for(const s in fs)fs[s]={veil:0,starF:1,...fs[s]};fs.bao.veil=.4;fs.bao.starF=0;const S2=["binhminh","trua","chieu","hoanghon","dem"],je={...fs.bao},dl=new C,Ho=new C,vp=(s,e,t)=>t.setFromSphericalCoords(1,Ri.degToRad(90-s),Ri.degToRad(e)),Vo=(s,e,t)=>new we(s).lerp(new we(e),t).getHex();function Mf(){vp(je.elev,je.azim,dl),sr.sunPosition.value.copy(dl),sr.skyGain.value=je.gain,sr.turbidity.value=je.turb,sr.rayleigh.value=je.ray,sr.mieCoefficient.value=je.mie,je.elev>1?Ho.copy(dl):vp(32,130,Ho),Pi.color.setHex(je.sunCol),Pi.intensity=je.sunI,nf.intensity=je.hemi,$t.fog.color.setHex(je.fog),$t.fog.density=je.dens,xu.uniforms.uC.value.setHex(je.fog),xu.uniforms.uA.value=je.veil,Ls.uniforms.uFogC.value.setHex(je.fog),Ls.uniforms.uFogD.value=je.dens*Math.min(1,je.veil*2),nn.toneMappingExposure=je.exp;const s=Ls.uniforms,e=Math.max(Ho.y,.05);s.uSunDir.value.copy(Ho),s.uSunCol.value.setHex(je.sunCol).multiplyScalar(je.sunI*(je.night>.9?.25:1)),s.uDeep.value.setHex(je.water).multiplyScalar(.25+je.sunI*e*.35+je.hemi*.5),s.uSSS.value.setHex(3116927).multiplyScalar(je.sunI*.12*(1-je.night)),s.uFoamCol.value.setRGB(1,1,1).multiplyScalar(.12+je.sunI*e*.35+je.hemi*.55),s.uAmp.value=je.amp,s.uCrest.value=.3*je.amp+.02;const t=tc.uniforms;t.uSun.value.copy(dl),t.uCover.value=je.cover,t.uLit.value.setHex(je.sunCol).multiplyScalar(je.cbr),t.uShade.value.setHex(je.cshade).multiplyScalar(je.cbr*.6);const n=je.night;Se.win.emissiveIntensity=n*1.6,Se.glass.emissiveIntensity=n*.35;for(const o of z0)o.m.material.color.copy(o.base).multiplyScalar(.8+n*5);sf.intensity=rf.intensity=n*6,zs.intensity=n*120,s.uSpotI.value=n*3,oc.material.opacity=Math.max(0,n-.3)*1.3;const i=.25+.75*(1-n*.85);Fl.uniforms.uCol.value.setRGB(i,i,i*1.05);const r=.1+je.sunI*e*.16+je.hemi*.35;uf.uniforms.uCol.value.setHex(je.fog).lerp(new we(7040883),.6).multiplyScalar(Math.min(1.2,r*1.6)),Y0.strength=ko?je.bloom:0}let mn=null;function b2(s,e=2.2){mn={from:{...je},to:typeof s=="string"?fs[s]:s,t:0,lastEnv:0,dur:e},document.querySelectorAll("#tod button").forEach(t=>t.classList.toggle("on",t.dataset.p===s))}const yf={giong:{ten:"Giông bão",veil:.55,starF:0,rain:1,bolt:!0,cover:.9,amp:.68,fog:3,fogCol:7305860,fogMix:.7,sun:.35,sky:.45,cbr:.5},mua:{ten:"Mưa",veil:.4,starF:0,rain:.5,bolt:!1,cover:.8,amp:.5,fog:2,fogCol:9082012,fogMix:.5,sun:.6,sky:.65,cbr:.7},suong:{ten:"Sương mù",veil:.93,starF:.05,rain:0,bolt:!1,cover:.9,amp:.3,fog:0,fogCol:12174024,fogMix:.8,sun:.7,sky:.8,cbr:.9},quang:{ten:"Quang đãng",veil:0,starF:1,rain:0,bolt:!1,cover:0,amp:0,fog:1,fogCol:0,fogMix:0,sun:1,sky:1,cbr:1}},j0={dem:"Đêm",binhminh:"Bình minh",trua:"Trưa",chieu:"Chiều",hoanghon:"Hoàng hôn"},dn={w:"giong",t:"dem"};function w2(s,e){if(s==="dem"&&e==="giong")return{...fs.bao};const t=fs[s],n=yf[e],i=1-t.night,r={...t};return r.cover=Math.max(t.cover,n.cover),n.amp&&(r.amp=n.amp),r.dens=e==="suong"?Math.max(t.dens*3,.0032):t.dens*n.fog,e==="suong"?r.fog=Vo(t.fog,Vo(2501942,n.fogCol,i),n.fogMix):n.fogMix&&(r.fog=Vo(t.fog,n.fogCol,n.fogMix*i)),r.veil=n.veil,r.starF=n.starF,r.sunI=t.sunI*(1-(1-n.sun)*i),r.gain=t.gain*(1-(1-n.sky)*i),r.cbr=t.cbr*n.cbr,r.cshade=Vo(t.cshade,3817544,(1-n.cbr)*i),r}function fo(s=3){const e=yf[dn.w];b2(w2(dn.t,dn.w),s),Ee.stormTo=e.rain,Ee.bolt=e.bolt,ct("sub").textContent=`Tàu HQ 14-01-09 · ${j0[dn.t]} · ${e.ten}`,document.querySelectorAll("#wxW button").forEach(t=>t.classList.toggle("on",t.dataset.w===dn.w)),document.querySelectorAll("#wxT button").forEach(t=>t.classList.toggle("on",t.dataset.t===dn.t))}document.querySelectorAll("#wxW button").forEach(s=>s.onclick=()=>{dn.w=s.dataset.w,fo()});document.querySelectorAll("#wxT button").forEach(s=>s.onclick=()=>{dn.t=s.dataset.t,fo()});const Sf=()=>{ct("wxPanel").hidden=!ct("wxPanel").hidden,ct("bWx").classList.toggle("on",!ct("wxPanel").hidden)};ct("bWx").onclick=Sf;ct("wxClose").onclick=Sf;let Pt=null,Fs=!0;function Hs(){if(Pt){Pt.ctx.resume();return}const s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain();e.gain.value=0,e.connect(s.destination);const t=s.createBiquadFilter();t.type="lowpass",t.frequency.value=300,t.Q.value=2;const n=s.createOscillator();n.type="sawtooth";const i=s.createOscillator();i.type="square";const r=s.createGain();r.gain.value=.55,n.connect(t),i.connect(t),t.connect(r).connect(e);const o=s.createBuffer(1,s.sampleRate*2,s.sampleRate),a=o.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;const l=s.createBufferSource();l.buffer=o,l.loop=!0;const c=s.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.5;const h=s.createGain();h.gain.value=0,l.connect(c).connect(h).connect(e),n.start(),i.start(),l.start(),Pt={ctx:s,master:e,o1:n,o2:i,lp:t,ng:h,buf:o},s2(s)}function $0(){if(!Pt||!Fs)return;const{ctx:s,master:e}=Pt,t=s.createGain(),n=s.currentTime;t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.5,n+.08),t.gain.setValueAtTime(.5,n+1.1),t.gain.linearRampToValueAtTime(0,n+1.4);const i=s.createBiquadFilter();i.type="lowpass",i.frequency.value=900;for(const r of[138,174]){const o=s.createOscillator();o.type="sawtooth",o.frequency.value=r,o.connect(i),o.start(n),o.stop(n+1.5)}i.connect(t).connect(Pt.ctx.destination)}const me={pos:new C(0,0,0),head:0,v:8,throttle:.5,rudder:0,yawRate:0},Yn=new C(1,0,0),yi={};let El=0,Al=!1;const T2=["Bám đuôi","Tự do","Nóc buồng lái"],Rt={mode:0,yaw:.45,pitch:.16,dist:innerWidth<innerHeight?44:30,lastDrag:-10,shake:0};function K0(){Rt.mode=(Rt.mode+1)%3,ct("bCam").textContent=T2[Rt.mode]}addEventListener("keydown",s=>{yi[s.code]=!0,Hs(),s.code==="KeyC"&&K0(),s.code==="KeyH"&&$0();const e=/^Digit([1-5])$/.exec(s.code);e&&(dn.t=S2[+e[1]-1],fo()),s.code==="KeyT"&&Sf(),(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()});addEventListener("keyup",s=>{yi[s.code]=!1});ct("bCam").onclick=K0;ct("bHorn").onclick=()=>{Hs(),$0()};ct("bSnd").onclick=()=>{Fs=!Fs,ct("bSnd").classList.toggle("on",Fs),Hs()};ct("bAO").classList.toggle("on",kn.enabled);ct("bAO").onclick=()=>{kn.enabled=!kn.enabled,ct("bAO").classList.toggle("on",kn.enabled)};ct("bPost").onclick=()=>{ko=!ko,ct("bPost").classList.toggle("on",ko),_f.uniforms.uAmt.value=ko?1:0,Mf()};{const s=ct("steer"),e=s.querySelector("i"),t=i=>{const r=s.getBoundingClientRect();El=Math.max(-1,Math.min(1,(i.clientX-(r.left+r.width/2))/(r.width/2-25))),e.style.left=50+El*45+"px"};s.addEventListener("pointerdown",i=>{s.setPointerCapture(i.pointerId),Al=!0,Hs(),t(i)}),s.addEventListener("pointermove",i=>{Al&&t(i)});const n=()=>{Al=!1,El=0,e.style.left="50px"};s.addEventListener("pointerup",n),s.addEventListener("pointercancel",n)}const ca=-.35,Zo=5,Mu=115,Z0=s=>Zo+(1-(s-ca)/(1-ca))*(Mu-Zo);{const s=ct("thr"),e=s.querySelector("i");let t=!1;s.querySelector("b").style.top=Z0(0)+24+"px";const n=i=>{const r=s.getBoundingClientRect();let a=1-(Math.max(Zo,Math.min(Mu,i.clientY-r.top-25))-Zo)/(Mu-Zo);a=ca+a*(1-ca),me.throttle=Math.abs(a)<.05?0:a};s.addEventListener("pointerdown",i=>{s.setPointerCapture(i.pointerId),t=!0,Hs(),n(i)}),s.addEventListener("pointermove",i=>{t&&n(i)}),s.addEventListener("pointerup",()=>t=!1),s.addEventListener("pointercancel",()=>t=!1);var E2=e}{const s=new Map;let e=0;const t=nn.domElement;t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),s.set(i.pointerId,{x:i.clientX,y:i.clientY}),Hs()}),t.addEventListener("pointermove",i=>{const r=s.get(i.pointerId);if(r&&(s.size===1&&(Rt.yaw-=(i.clientX-r.x)*.006,Rt.pitch=Math.max(.02,Math.min(1.2,Rt.pitch+(i.clientY-r.y)*.004)),Rt.lastDrag=performance.now()/1e3),r.x=i.clientX,r.y=i.clientY,s.size===2)){const[o,a]=[...s.values()],l=Math.hypot(o.x-a.x,o.y-a.y);e&&(Rt.dist=Math.max(12,Math.min(140,Rt.dist*e/l))),e=l}});const n=i=>{s.delete(i.pointerId),e=0};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{Rt.dist=Math.max(12,Math.min(140,Rt.dist*(1+i.deltaY*.001)))},{passive:!0})}ct("go").onclick=()=>{Hs(),ct("wxSlot").appendChild(ct("wxBox")),Ee.started=!0,Ee.t0=performance.now()/1e3,$n.start(),setTimeout(()=>Gi("Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!","info"),700);const s=ct("start");s.style.transition="opacity .5s",s.style.opacity=0,setTimeout(()=>s.remove(),500)};Mf();N0();const Hn=new URLSearchParams(location.search),A2=Hn.get("nhin")==="haitac";yf[Hn.get("tt")]&&(dn.w=Hn.get("tt"));j0[Hn.get("buoi")]&&(dn.t=Hn.get("buoi"));(Hn.has("tt")||Hn.has("buoi"))&&(fo(.01),Ee.storm=Ee.stormTo);if(Hn.has("gan")&&hi[+Hn.get("gan")]){const s=hi[+Hn.get("gan")];me.pos.set(s.pos.x-38,0,s.pos.z+22),me.head=Math.atan2(-(s.pos.z-me.pos.z),s.pos.x-me.pos.x),me.v=2,me.throttle=.1}Hn.get("gachoi")==="1"&&(me.pos.set(395,0,-95),me.head=Math.atan2(-(gu.position.z-me.pos.z),gu.position.x-me.pos.x),me.v=0,me.throttle=0);const J0=new w0,_i={y:0,p:0,r:0},Lo=[];let dh=0,xp=0,yt=0,_p=!0;const Mp=new C,Io=new C,R2=new ui().setFromEuler(new li(-.06,-Math.PI/2,0,"YXZ")),ph=17;let yu=60;const C2=ct("gauge"),pl=(s,e)=>{const t=Math.cos(me.head),n=Math.sin(me.head);return jn(me.pos.x+s*t+e*n,me.pos.z-s*n+e*t,yt,je.amp)},$n=CS({scene:$t,camera:Ft,renderer:nn,boat:Ht,ship:me,fwd:Yn,shipVel:cf,game:Ee,vessels:hi,towers:Ai,cam:Rt,keys:yi,isMobile:Fn,QS:Hn,waveH:(s,e)=>jn(s,e,yt,je.amp),emitW:vu,toast:Gi,vesselHull:Tl,shadowy:qt,deckY:Jt,sailors:HS,getAudio:()=>Pt,soundOn:()=>Fs,win:p2,gaChoi:gu});function bf(s){const e=s||J0.getDelta(),t=Math.min(e,.05);yt+=t,yu+=(1/Math.max(e,.001)-yu)*.05;const n=performance.now()/1e3;if(mn){mn.t=Math.min(1,mn.t+t/mn.dur);const d=mn.t*mn.t*(3-2*mn.t);for(const M in mn.to){const _=mn.from[M],R=mn.to[M];je[M]=["sunCol","fog","water","cshade"].includes(M)?Vo(_,R,d):_+(R-_)*d}Mf(),mn.lastEnv+=t,(mn.lastEnv>.25||mn.t>=1)&&(N0(),mn.lastEnv=0),mn.t>=1&&(mn=null)}(yi.KeyW||yi.ArrowUp)&&(me.throttle=Math.min(1,me.throttle+t*.7)),(yi.KeyS||yi.ArrowDown)&&(me.throttle=Math.max(ca,me.throttle-t*.7));const i=Al?-El:(yi.KeyA||yi.ArrowLeft?1:0)-(yi.KeyD||yi.ArrowRight?1:0);me.rudder+=(i-me.rudder)*(1-Math.exp(-t*5*$n.me.lai));const r=me.throttle>=0?me.throttle*2.4:me.throttle*2,o=ph*$n.me.spd,a=2.4*me.v*Math.abs(me.v)/(o*o)+.06*me.v;me.v+=(r-a)*t;const l=Math.min(1,Math.abs(me.v)/5)*(me.v<0?-1:1);me.yawRate+=(me.rudder*.3*l*$n.me.lai-me.yawRate)*(1-Math.exp(-t*1.8)),me.head+=me.yawRate*t,Yn.set(Math.cos(me.head),0,-Math.sin(me.head)),cf.copy(Yn).multiplyScalar(me.v),me.pos.addScaledVector(Yn,me.v*t);for(const d of Ai){const M=d.grp.position.x+d.ox,_=d.grp.position.z+d.oz;for(const R of[9,0,-10]){const b=me.pos.x+Yn.x*R,E=me.pos.z+Yn.z*R,A=b-M,w=E-_,S=Math.hypot(A,w),I=d.R+3-S;if(I>0){me.pos.x+=A/S*I,me.pos.z+=w/S*I,Math.abs(me.v)>1&&(Rt.shake=Math.min(1,Math.abs(me.v)/10)),me.v*=-.25,me.throttle*=.3;break}}}for(const d of Ol)for(const M of[8,0,-9]){const _=me.pos.x+Yn.x*M,R=me.pos.z+Yn.z*M,b=d.position.x-_,E=d.position.z-R,A=Math.hypot(b,E);A<3.4&&A>.01&&(d.position.x+=b/A*(3.4-A),d.position.z+=E/A*(3.4-A),me.v*=.985)}{const d=pl(8,0),M=pl(-9,0),_=pl(0,-2.6),R=pl(0,2.6),b=1-Math.exp(-t*2.5);_i.y+=((d+M+_+R)/4-_i.y)*b,_i.p+=(Math.atan2(d-M,17)-_i.p)*b,_i.r+=(-Math.atan2(R-_,5.2)-_i.r)*b;const E=Math.max(0,me.v),A=.075*Dn(1.5,8,E)-.04*Dn(8,16,E),w=Math.max(-.16,Math.min(.16,me.yawRate*me.v*.03));Ht.position.set(me.pos.x,_i.y-.05-.12*Dn(2,9,E)+.1*Dn(9,16,E),me.pos.z),Ht.rotation.set(_i.r-w,me.head,_i.p+A),Ht.updateMatrixWorld()}const c=Math.max(0,-(_i.p-xp)/Math.max(t,.001))*25;xp=_i.p;const h=me.pos.x-Yn.x*11,f=me.pos.z-Yn.z*11;dh+=t,dh>.35&&(dh=0,Lo.unshift([h,f]),Lo.length>bl-1&&Lo.pop());{const d=Ls.uniforms.uTrail.value;let M=0,_=h,R=f;d[0].set(h,f,0,0),Lo.forEach(([b,E],A)=>{M+=Math.hypot(b-_,E-R),_=b,R=E,d[A+1].set(b,E,M,0)}),Ls.uniforms.uTrailN.value=Lo.length+1}uo.rotation.y+=t*2.4;{const d=aa.attributes.position,M=.5+Math.min(1,Math.abs(me.v)/12);for(let _=0;_<d.count;_++){const R=cp[_*3],b=cp[_*3+1],E=-R;d.setZ(_,Math.sin(E*4.2-yt*9*M+b*1.5)*.12*E),d.setX(_,R+Math.sin(E*3-yt*7)*.02*E)}d.needsUpdate=!0,aa.computeVertexNormals()}const u=Math.min(1.6,Math.abs(me.v)/9),p=(d,M)=>{let _=d*t;for(;_>0;)(_>=1||Math.random()<_)&&M(),_-=1};for(const d of[1,-1])p(150*u*(1+c),()=>{const M=6.2+Math.random()*3.2,_=Qn(M);ul(M,.12,d*_*1.02,1+Math.random(),1.2+Math.random()*2.6*u,d*(1.5+Math.random()*3)*u,.6+Math.random()*.5,.3+Math.random()*.35,.35)}),p(70*u,()=>{const M=-9+Math.random()*14,_=Qn(M);ul(M,.05,d*_*1.05,-.5,.1+Math.random()*.3,d*(.4+Math.random()*1.2),1.6+Math.random()*1.4,.45+Math.random()*.5,.15)});if(u>.7)for(const d of[1,-1])p(90*(u-.6)*(1+c*2),()=>{const M=8.4+Math.random()*1.8,_=Qn(M);ul(M,.4,d*_*1.05,2+Math.random()*2,3+Math.random()*4*u,d*(3+Math.random()*4)*u,.7+Math.random()*.5,.18+Math.random()*.25,.6)});p(150*u,()=>{const d=(Math.random()*2-1)*2.6;ul(zn-.2,.15,d,-1-Math.random()*2,.6+Math.random()*1.6*u,d*.5+(Math.random()-.5),3.5+Math.random()*3,.6+Math.random()*.8,0)});for(let d=0;d<ji;d++){if(Br[d]>=Ul[d]){du[d]=0;continue}Br[d]+=t;const M=d*3,_=jn(ii[M],ii[M+2],yt,je.amp)+.04;ii[M+1]>_?Si[M+1]-=9.8*t:(ii[M+1]=_,Si[M+1]=0,Si[M]*=.96,Si[M+2]*=.96),ii[M]+=Si[M]*t,ii[M+1]+=Si[M+1]*t,ii[M+2]+=Si[M+2]*t;const R=Br[d]/Ul[d];du[d]=Math.min(1,Br[d]*8)*(1-R)*(1-R)*.75,k0[d]=af[d]*(1+R*1.3)}or.attributes.position.needsUpdate=or.attributes.aAlpha.needsUpdate=or.attributes.aSize.needsUpdate=!0,WS(t,Math.max(0,Math.abs(me.throttle)));for(const d of Ol){const M=d.position.x,_=d.position.z;d.position.y=jn(M,_,yt,je.amp)-.25,d.rotation.set((jn(M,_+1,yt,je.amp)-jn(M,_-1,yt,je.amp))*.35,0,-(jn(M+1,_,yt,je.amp)-jn(M-1,_,yt,je.amp))*.35);const R=d.userData,b=Math.sin(yt*2.2+R.ph)>.75;R.lm.color.copy(R.base).multiplyScalar(b?1+je.night*6:.25)}for(const d of rc)d.position.x-me.pos.x>Ui/2?d.position.x-=Ui:d.position.x-me.pos.x<-Ui/2&&(d.position.x+=Ui),d.position.z-me.pos.z>Ui/2?d.position.z-=Ui:d.position.z-me.pos.z<-Ui/2&&(d.position.z+=Ui);if(Rt.mode===2)Ft.position.set(.9,5.7,0),Ht.localToWorld(Ft.position),Ft.quaternion.copy(Ht.quaternion).multiply(R2);else{Rt.mode===1?Rt.yaw+=t*.12:n-Rt.lastDrag>2.5&&(Rt.yaw+=(.45-Rt.yaw)*(1-Math.exp(-t*.7)));const d=me.head+Math.PI+Rt.yaw;Mp.copy(me.pos).addScaledVector(Yn,4).setY(3),Io.set(Math.cos(d)*Math.cos(Rt.pitch),0,-Math.sin(d)*Math.cos(Rt.pitch)).multiplyScalar(Rt.dist).add(me.pos),Io.y=Math.max(Rt.dist*Math.sin(Rt.pitch)+2.5,jn(Io.x,Io.z,yt,je.amp)+1.2);const M=n-Rt.lastDrag<.15;if(Ft.position.lerp(Io,1-Math.exp(-t*(M?14:4))),Ft.lookAt(Mp),A2){const _=b=>b.d-(b.type==="me"?1e3:0);let R=null;for(const b of $n.foes)!b.dead&&b.d<400&&(!R||_(b)<_(R))&&(R=b);if(R){Zt.set(R.pos.x-me.pos.x,0,R.pos.z-me.pos.z).normalize();const b=R.type==="me"?2.4:R.type==="vutrang"?1.5:1;Ft.position.set(R.pos.x+(-Zt.x*15+Zt.z*9)*b,3.5*b,R.pos.z+(-Zt.z*15-Zt.x*9)*b),Ft.lookAt(R.pos.x,1.6*b,R.pos.z)}}}ec.position.set(Ft.position.x,0,Ft.position.z);const m=Ls.uniforms;m.uTime.value=yt,m.uBoat.value.set(me.pos.x,me.pos.z),m.uFwd.value.set(Yn.x,Yn.z),m.uSpeed.value=Math.abs(me.v),zs.getWorldPosition(m.uSpotPos.value),zs.target.getWorldPosition(Zt),m.uSpotDir.value.copy(Zt).sub(m.uSpotPos.value).normalize(),Is.position.copy(Ft.position),tc.uniforms.uTime.value=yt,Hi.position.copy(Ft.position),oc.position.copy(Ft.position),Pi.position.copy(Ht.position).addScaledVector(Ho,80),Pi.target.position.copy(Ht.position),ct("spd").textContent=Math.round(Math.abs(me.v)*1.944),C2.style.setProperty("--p",Math.min(1,Math.abs(me.v)/ph).toFixed(3));const x=((90-Ri.radToDeg(me.head))%360+360)%360;if(ct("hd").textContent=`Hướng ${String(Math.round(x)).padStart(3,"0")}° · Ga ${Math.round(me.throttle*100)}%`,E2.style.top=Z0(me.throttle)+"px",Pt){const d=Pt,M=d.ctx.currentTime,_=Math.abs(me.throttle),R=34+_*62+Math.abs(me.v)*1.6;d.o1.frequency.setTargetAtTime(R,M,.15),d.o2.frequency.setTargetAtTime(R*.502,M,.15),d.lp.frequency.setTargetAtTime(220+_*900,M,.2),d.ng.gain.setTargetAtTime(Math.min(1,Math.abs(me.v)/ph)*.35,M,.3),d.master.gain.setTargetAtTime(Fs?.16:0,M,.1)}y2(t,n),$n.update(t,n,yt),vS(),Fl.uniforms.uScale.value=nn.domElement.height/(2*Math.tan(Ri.degToRad(Ft.fov/2))),uf.uniforms.uScale.value=Fl.uniforms.uScale.value,_f.uniforms.uTime.value=yt%10,Rt.shake*=Math.exp(-t*3);const v=Ft.quaternion.clone(),g=1+Rt.shake*12;Rt.mode!==2&&(Ft.rotateX((Math.sin(yt*1.7)*.0018+Math.sin(yt*4.3)*7e-4)*g+(Math.random()-.5)*Rt.shake*.03),Ft.rotateY((Math.sin(yt*1.3+1)*.002+Math.sin(yt*3.7)*6e-4)*g),Ft.rotateZ(Math.sin(yt*.9)*.003)),ps.render(),Ft.quaternion.copy(v),_p&&(_p=!1,ct("go").disabled=!1,ct("go").textContent="Bắt đầu lái",Hn.get("vao")==="1"&&ct("go").onclick(),Hn.get("ket")==="1"&&(Ee.tEnd=Ee.t0+386,Ee.score=650,Ee.checked=7,Ee.caught=3,q0())),s||requestAnimationFrame(()=>bf())}const Q0=[],yp={go:"thuyen-go",hang:"tau-hang",toc:"xuong-cao-toc"};function mh(s,{len:e,h:t,rotY:n=0,yMin:i=0}){const r=new vt;s.rotation.y=Ri.degToRad(n),r.add(s);const o=new Wi().setFromObject(r),a=o.getSize(new C),l=e?e/Math.max(a.x,.001):Math.min(2/Math.max(a.x,a.z,.001),t/Math.max(a.y,.001));s.scale.multiplyScalar(l),o.setFromObject(r);const c=o.getCenter(new C);return s.position.x-=c.x,s.position.z-=c.z,s.position.y+=i-o.min.y,r.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),r}(async()=>{let s;try{const t=await fetch("./models/manifest.json",{cache:"no-cache"});if(!t.ok)return;s=(await t.json()).models||{}}catch{return}const e=new Dy;for(const[t,n]of Object.entries(s)){let i;try{i=await e.loadAsync("./models/"+n.file)}catch{console.warn("Không nạp được mô hình",t,"— giữ mô hình dựng bằng mã.");continue}const r=i.scene;if(t==="tau-hq")VS.forEach(o=>o.visible=!1),Ht.add(mh(r,{len:Bi,rotY:n.rotY,yMin:n.yMin??-1.2}));else if(t.startsWith("nui-da-")){const o=mh(r,{h:kr,rotY:n.rotY,yMin:-.05});for(const a of rc)for(const l of a.children)l.userData.model===t&&(l.children.forEach(c=>c.visible=!1),l.add(o.clone()))}else{const o=Object.keys(yp).find(a=>yp[a]===t);if(!o)continue;for(const a of hi)a.kind===o&&(a.g.children.forEach(l=>{l.userData.lamp||(l.visible=!1)}),a.g.add(mh(r.clone(),{len:a.L,rotY:n.rotY,yMin:n.yMin??-.75})))}Q0.push(t)}})();window.__g={game:Ee,vessels:hi,ship:me,cam:Rt,choice:dn,applyChoice:fo};globalThis.__OHMYGAME_PLAYTEST__={snapshot:()=>({buoi:dn.t,thoiTiet:dn.w,started:!!Ee.started,over:!!Ee.over,caught:Ee.caught,checked:Ee.checked,score:Ee.score,speedKn:Math.round(Math.abs(me.v)*1.944),pos:[Math.round(me.pos.x),Math.round(me.pos.z)],models:Q0.slice(),pixelRatio:nn.getPixelRatio(),ao:kn.enabled,fps:Math.round(yu),hc:$n.snap()}),step:s=>{Ee.perf.acc=-1e9;for(let e=0;e<Math.round(s/33.3);e++)bf(1/30);J0.getDelta(),Ee.perf.acc=0,Ee.perf.n=0}};bf();addEventListener("resize",()=>{Ft.aspect=innerWidth/innerHeight,Ft.fov=I0(),Ft.updateProjectionMatrix(),nn.setSize(innerWidth,innerHeight),ps.setSize(innerWidth,innerHeight)});
