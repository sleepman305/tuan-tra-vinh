(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wu="170",Um=0,$f=1,Fm=2,Jp=1,Qp=2,Es=3,Fs=0,Xn=1,gn=2,Gn=0,wo=1,yi=2,jf=3,Kf=4,e0=5,Yi=100,zm=101,Om=102,Bm=103,km=104,Jr=200,Hm=201,Vm=202,Gm=203,zh=204,Oh=205,Bh=206,Wm=207,kh=208,Xm=209,qm=210,Ym=211,$m=212,jm=213,Km=214,Hh=0,Vh=1,Gh=2,gr=3,Wh=4,Xh=5,qh=6,Yh=7,t0=0,Zm=1,Jm=2,to=0,n0=1,i0=2,s0=3,Xu=4,Qm=5,o0=6,r0=7,Zf="attached",eg="detached",a0=300,vr=301,xr=302,$h=303,jh=304,cc=306,kn=1e3,Qs=1001,ql=1002,qn=1003,l0=1004,Qr=1005,fi=1006,Nl=1007,Rs=1008,hs=1009,c0=1010,h0=1011,xa=1012,qu=1013,Ro=1014,Ki=1015,Si=1016,Yu=1017,$u=1018,Co=1020,u0=35902,f0=1021,d0=1022,Mi=1023,p0=1024,m0=1025,lr=1026,Po=1027,ju=1028,Ku=1029,g0=1030,Zu=1031,Ju=1033,Ul=33776,Fl=33777,zl=33778,Ol=33779,Kh=35840,Zh=35841,Jh=35842,Qh=35843,eu=36196,tu=37492,nu=37496,iu=37808,su=37809,ou=37810,ru=37811,au=37812,lu=37813,cu=37814,hu=37815,uu=37816,fu=37817,du=37818,pu=37819,mu=37820,gu=37821,Bl=36492,vu=36494,xu=36495,v0=36283,_u=36284,Mu=36285,yu=36286,_a=2300,Ma=2301,Uc=2302,Jf=2400,Qf=2401,ed=2402,tg=2500,ng=0,x0=1,Su=2,ig=3200,sg=3201,Qu=0,og=1,Zs="",Wt="srgb",li="srgb-linear",hc="linear",en="srgb",Fo=7680,td=519,rg=512,ag=513,lg=514,_0=515,cg=516,hg=517,ug=518,fg=519,bu=35044,On=35048,nd="300 es",Cs=2e3,Yl=2001;class Ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let id=1234567;const ca=Math.PI/180,_r=180/Math.PI;function Li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]).toLowerCase()}function Rn(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function dg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pg(i,e,t){return i!==e?(t-i)/(e-i):0}function ha(i,e,t){return(1-t)*i+t*e}function mg(i,e,t,n){return ha(i,e,1-Math.exp(-t*n))}function gg(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function vg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _g(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mg(i,e){return i+Math.random()*(e-i)}function yg(i){return i*(.5-Math.random())}function Sg(i){i!==void 0&&(id=i);let e=id+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bg(i){return i*ca}function wg(i){return i*_r}function Tg(i){return(i&i-1)===0&&i!==0}function Eg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ag(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rg(i,e,t,n,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),u=r((e-n)/2),p=o((n-e)/2),m=r((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function $i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const wi={DEG2RAD:ca,RAD2DEG:_r,generateUUID:Li,clamp:Rn,euclideanModulo:ef,mapLinear:dg,inverseLerp:pg,lerp:ha,damp:mg,pingpong:gg,smoothstep:vg,smootherstep:xg,randInt:_g,randFloat:Mg,randFloatSpread:yg,seededRandom:Sg,degToRad:bg,radToDeg:wg,isPowerOfTwo:Tg,ceilPowerOfTwo:Eg,floorPowerOfTwo:Ag,setQuaternionFromProperEuler:Rg,normalize:tn,denormalize:$i};class we{constructor(e=0,t=0){we.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class At{constructor(e,t,n,s,o,r,a,l,c){At.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],x=s[0],v=s[3],g=s[6],d=s[1],M=s[4],_=s[7],I=s[2],A=s[5],T=s[8];return o[0]=r*x+a*d+l*I,o[3]=r*v+a*M+l*A,o[6]=r*g+a*_+l*T,o[1]=c*x+h*d+f*I,o[4]=c*v+h*M+f*A,o[7]=c*g+h*_+f*T,o[2]=u*x+p*d+m*I,o[5]=u*v+p*M+m*A,o[8]=u*g+p*_+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*r-a*c,u=a*l-h*o,p=c*o-r*l,m=t*f+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*r)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*o-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Fc.makeScale(e,t)),this}rotate(e){return this.premultiply(Fc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Fc=new At;function M0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cg(){const i=ya("canvas");return i.style.display="block",i}const sd={};function ea(i){i in sd||(sd[i]=!0,console.warn(i))}function Pg(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Lg(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ig(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const zt={enabled:!0,workingColorSpace:li,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===en&&(i.r=Is(i.r),i.g=Is(i.g),i.b=Is(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===en&&(i.r=cr(i.r),i.g=cr(i.g),i.b=cr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zs?hc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const od=[.64,.33,.3,.6,.15,.06],rd=[.2126,.7152,.0722],ad=[.3127,.329],ld=new At().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new At().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt.define({[li]:{primaries:od,whitePoint:ad,transfer:hc,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:rd,workingColorSpaceConfig:{unpackColorSpace:Wt},outputColorSpaceConfig:{drawingBufferColorSpace:Wt}},[Wt]:{primaries:od,whitePoint:ad,transfer:en,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:rd,outputColorSpaceConfig:{drawingBufferColorSpace:Wt}}});let zo;class Dg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zo===void 0&&(zo=ya("canvas")),zo.width=e.width,zo.height=e.height;const n=zo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ya("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Is(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Is(t[n]/255)*255):t[n]=Is(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ng=0;class y0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(zc(s[r].image)):o.push(zc(s[r]))}else o=zc(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ug=0;class Ln extends Ar{constructor(e=Ln.DEFAULT_IMAGE,t=Ln.DEFAULT_MAPPING,n=Qs,s=Qs,o=fi,r=Rs,a=Mi,l=hs,c=Ln.DEFAULT_ANISOTROPY,h=Zs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Li(),this.name="",this.source=new y0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new At,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==a0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kn:e.x=e.x-Math.floor(e.x);break;case Qs:e.x=e.x<0?0:1;break;case ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kn:e.y=e.y-Math.floor(e.y);break;case Qs:e.y=e.y<0?0:1;break;case ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=a0;Ln.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,n=0,s=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],x=l[2],v=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(m-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,_=(p+1)/2,I=(g+1)/2,A=(h+u)/4,T=(f+x)/4,E=(m+v)/4;return M>_&&M>I?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=A/n,o=T/n):_>I?_<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(_),n=A/s,o=E/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=T/o,s=E/o),this.set(n,s,o,t),this}let d=Math.sqrt((v-m)*(v-m)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(d)<.001&&(d=1),this.x=(v-m)/d,this.y=(f-x)/d,this.z=(u-h)/d,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fg extends Ar{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new y0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class di extends Fg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class S0 extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zg extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Qs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class mi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=o[r+0],p=o[r+1],m=o[r+2],x=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=x;return}if(f!==x||l!==u||c!==p||h!==m){let v=1-a;const g=l*u+c*p+h*m+f*x,d=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const I=Math.sqrt(M),A=Math.atan2(I,g*d);v=Math.sin(v*A)/I,a=Math.sin(a*A)/I}const _=a*d;if(l=l*v+u*_,c=c*v+p*_,h=h*v+m*_,f=f*v+x*_,v===1-a){const I=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=I,c*=I,h*=I,f*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=o[r],u=o[r+1],p=o[r+2],m=o[r+3];return e[t]=a*m+h*f+l*p-c*u,e[t+1]=l*m+h*u+c*f-a*p,e[t+2]=c*m+h*p+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(o/2),u=l(n/2),p=l(s/2),m=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(n>a&&n>f){const p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-n-f);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-n-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*r+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+l*c+r*f-a*h,this.y=n+l*h+a*c-o*f,this.z=s+l*f+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oc=new C,hd=new mi;class fs{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,ki):ki.fromBufferAttribute(o,r),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),ka.subVectors(this.max,Ur),Oo.subVectors(e.a,Ur),Bo.subVectors(e.b,Ur),ko.subVectors(e.c,Ur),ks.subVectors(Bo,Oo),Hs.subVectors(ko,Bo),ho.subVectors(Oo,ko);let t=[0,-ks.z,ks.y,0,-Hs.z,Hs.y,0,-ho.z,ho.y,ks.z,0,-ks.x,Hs.z,0,-Hs.x,ho.z,0,-ho.x,-ks.y,ks.x,0,-Hs.y,Hs.x,0,-ho.y,ho.x,0];return!Bc(t,Oo,Bo,ko,ka)||(t=[1,0,0,0,1,0,0,0,1],!Bc(t,Oo,Bo,ko,ka))?!1:(Ha.crossVectors(ks,Hs),t=[Ha.x,Ha.y,Ha.z],Bc(t,Oo,Bo,ko,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _s=[new C,new C,new C,new C,new C,new C,new C,new C],ki=new C,Ba=new fs,Oo=new C,Bo=new C,ko=new C,ks=new C,Hs=new C,ho=new C,Ur=new C,ka=new C,Ha=new C,uo=new C;function Bc(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){uo.fromArray(i,o);const a=s.x*Math.abs(uo.x)+s.y*Math.abs(uo.y)+s.z*Math.abs(uo.z),l=e.dot(uo),c=t.dot(uo),h=n.dot(uo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Og=new fs,Fr=new C,kc=new C;class ds{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Og.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);const t=Fr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(kc)),this.expandByPoint(Fr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ms=new C,Hc=new C,Va=new C,Vs=new C,Vc=new C,Ga=new C,Gc=new C;class La{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hc.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Vs.copy(this.origin).sub(Hc);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Va),a=Vs.dot(this.direction),l=-Vs.dot(Va),c=Vs.lengthSq(),h=Math.abs(1-r*r);let f,u,p,m;if(h>0)if(f=r*l-a,u=r*a-l,m=o*h,f>=0)if(u>=-m)if(u<=m){const x=1/h;f*=x,u*=x,p=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),p=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hc).addScaledVector(Va,u),p}intersectSphere(e,t){Ms.subVectors(e.center,this.origin);const n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,s,o){Vc.subVectors(t,e),Ga.subVectors(n,e),Gc.crossVectors(Vc,Ga);let r=this.direction.dot(Gc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Vs.subVectors(this.origin,e);const l=a*this.direction.dot(Ga.crossVectors(Vs,Ga));if(l<0)return null;const c=a*this.direction.dot(Vc.cross(Vs));if(c<0||l+c>r)return null;const h=-a*Vs.dot(Gc);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,s,o,r,a,l,c,h,f,u,p,m,x,v){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,f,u,p,m,x,v)}set(e,t,n,s,o,r,a,l,c,h,f,u,p,m,x,v){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=m,g[11]=x,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/Ho.setFromMatrixColumn(e,0).length(),o=1/Ho.setFromMatrixColumn(e,1).length(),r=1/Ho.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const u=r*h,p=r*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=m+p*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,p=l*f,m=c*h,x=c*f;t[0]=u+x*a,t[4]=m*a-p,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=p*a-m,t[6]=x+u*a,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,p=l*f,m=c*h,x=c*f;t[0]=u-x*a,t[4]=-r*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=r*h,t[9]=x-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,p=r*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*c-p,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,p=r*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=m*f+p,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*f+m,t[10]=u-x*f}else if(e.order==="XZY"){const u=r*l,p=r*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=r*h,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bg,e,kg)}lookAt(e,t,n){const s=this.elements;return vi.subVectors(e,t),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Gs.crossVectors(n,vi),Gs.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Gs.crossVectors(n,vi)),Gs.normalize(),Wa.crossVectors(vi,Gs),s[0]=Gs.x,s[4]=Wa.x,s[8]=vi.x,s[1]=Gs.y,s[5]=Wa.y,s[9]=vi.y,s[2]=Gs.z,s[6]=Wa.z,s[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],x=n[6],v=n[10],g=n[14],d=n[3],M=n[7],_=n[11],I=n[15],A=s[0],T=s[4],E=s[8],b=s[12],y=s[1],D=s[5],N=s[9],k=s[13],H=s[2],z=s[6],U=s[10],G=s[14],O=s[3],ne=s[7],V=s[11],ee=s[15];return o[0]=r*A+a*y+l*H+c*O,o[4]=r*T+a*D+l*z+c*ne,o[8]=r*E+a*N+l*U+c*V,o[12]=r*b+a*k+l*G+c*ee,o[1]=h*A+f*y+u*H+p*O,o[5]=h*T+f*D+u*z+p*ne,o[9]=h*E+f*N+u*U+p*V,o[13]=h*b+f*k+u*G+p*ee,o[2]=m*A+x*y+v*H+g*O,o[6]=m*T+x*D+v*z+g*ne,o[10]=m*E+x*N+v*U+g*V,o[14]=m*b+x*k+v*G+g*ee,o[3]=d*A+M*y+_*H+I*O,o[7]=d*T+M*D+_*z+I*ne,o[11]=d*E+M*N+_*U+I*V,o[15]=d*b+M*k+_*G+I*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],m=e[3],x=e[7],v=e[11],g=e[15];return m*(+o*l*f-s*c*f-o*a*u+n*c*u+s*a*p-n*l*p)+x*(+t*l*p-t*c*u+o*r*u-s*r*p+s*c*h-o*l*h)+v*(+t*c*f-t*a*p-o*r*f+n*r*p+o*a*h-n*c*h)+g*(-s*a*h-t*l*f+t*a*u+s*r*f-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],m=e[12],x=e[13],v=e[14],g=e[15],d=f*v*c-x*u*c+x*l*p-a*v*p-f*l*g+a*u*g,M=m*u*c-h*v*c-m*l*p+r*v*p+h*l*g-r*u*g,_=h*x*c-m*f*c+m*a*p-r*x*p-h*a*g+r*f*g,I=m*f*l-h*x*l-m*a*u+r*x*u+h*a*v-r*f*v,A=t*d+n*M+s*_+o*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=d*T,e[1]=(x*u*o-f*v*o-x*s*p+n*v*p+f*s*g-n*u*g)*T,e[2]=(a*v*o-x*l*o+x*s*c-n*v*c-a*s*g+n*l*g)*T,e[3]=(f*l*o-a*u*o-f*s*c+n*u*c+a*s*p-n*l*p)*T,e[4]=M*T,e[5]=(h*v*o-m*u*o+m*s*p-t*v*p-h*s*g+t*u*g)*T,e[6]=(m*l*o-r*v*o-m*s*c+t*v*c+r*s*g-t*l*g)*T,e[7]=(r*u*o-h*l*o+h*s*c-t*u*c-r*s*p+t*l*p)*T,e[8]=_*T,e[9]=(m*f*o-h*x*o-m*n*p+t*x*p+h*n*g-t*f*g)*T,e[10]=(r*x*o-m*a*o+m*n*c-t*x*c-r*n*g+t*a*g)*T,e[11]=(h*a*o-r*f*o-h*n*c+t*f*c+r*n*p-t*a*p)*T,e[12]=I*T,e[13]=(h*x*s-m*f*s+m*n*u-t*x*u-h*n*v+t*f*v)*T,e[14]=(m*a*s-r*x*s-m*n*l+t*x*l+r*n*v-t*a*v)*T,e[15]=(r*f*s-h*a*s+h*n*l-t*f*l-r*n*u+t*a*u)*T,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,f=a+a,u=o*c,p=o*h,m=o*f,x=r*h,v=r*f,g=a*f,d=l*c,M=l*h,_=l*f,I=n.x,A=n.y,T=n.z;return s[0]=(1-(x+g))*I,s[1]=(p+_)*I,s[2]=(m-M)*I,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(u+g))*A,s[6]=(v+d)*A,s[7]=0,s[8]=(m+M)*T,s[9]=(v-d)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=Ho.set(s[0],s[1],s[2]).length();const r=Ho.set(s[4],s[5],s[6]).length(),a=Ho.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Hi.copy(this);const c=1/o,h=1/r,f=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,t.setFromRotationMatrix(Hi),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Cs){const l=this.elements,c=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let p,m;if(a===Cs)p=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(a===Yl)p=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Cs){const l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(r-o),u=(t+e)*c,p=(n+s)*h;let m,x;if(a===Cs)m=(r+o)*f,x=-2*f;else if(a===Yl)m=o*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ho=new C,Hi=new dt,Bg=new C(0,0,0),kg=new C(1,1,1),Gs=new C,Wa=new C,vi=new C,ud=new dt,fd=new mi;class Ni{constructor(e=0,t=0,n=0,s=Ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Rn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Rn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ni.DEFAULT_ORDER="XYZ";class tf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hg=0;const dd=new C,Vo=new mi,ys=new dt,Xa=new C,zr=new C,Vg=new C,Gg=new mi,pd=new C(1,0,0),md=new C(0,1,0),gd=new C(0,0,1),vd={type:"added"},Wg={type:"removed"},Go={type:"childadded",child:null},Wc={type:"childremoved",child:null};class ln extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new C,t=new Ni,n=new mi,s=new C(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new At}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.multiply(Vo),this}rotateOnWorldAxis(e,t){return Vo.setFromAxisAngle(e,t),this.quaternion.premultiply(Vo),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return dd.copy(e).applyQuaternion(this.quaternion),this.position.add(dd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xa.copy(e):Xa.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(zr,Xa,this.up):ys.lookAt(Xa,zr,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Vo.setFromRotationMatrix(ys),this.quaternion.premultiply(Vo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),Go.child=e,this.dispatchEvent(Go),Go.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wg),Wc.child=e,this.dispatchEvent(Wc),Wc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ys.multiply(e.parent.matrixWorld)),e.applyMatrix4(ys),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),Go.child=e,this.dispatchEvent(Go),Go.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,e,Vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Gg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),p=r(e.animations),m=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}ln.DEFAULT_UP=new C(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Vi=new C,Ss=new C,Xc=new C,bs=new C,Wo=new C,Xo=new C,xd=new C,qc=new C,Yc=new C,$c=new C,jc=new Xt,Kc=new Xt,Zc=new Xt;class Pi{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vi.subVectors(e,t),s.cross(Vi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Vi.subVectors(s,t),Ss.subVectors(n,t),Xc.subVectors(e,t);const r=Vi.dot(Vi),a=Vi.dot(Ss),l=Vi.dot(Xc),c=Ss.dot(Ss),h=Ss.dot(Xc),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,p=(c*l-a*h)*u,m=(r*h-a*l)*u;return o.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,bs.x),l.addScaledVector(r,bs.y),l.addScaledVector(a,bs.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return jc.setScalar(0),Kc.setScalar(0),Zc.setScalar(0),jc.fromBufferAttribute(e,t),Kc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(jc,o.x),r.addScaledVector(Kc,o.y),r.addScaledVector(Zc,o.z),r}static isFrontFacing(e,t,n,s){return Vi.subVectors(n,t),Ss.subVectors(e,t),Vi.cross(Ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Vi.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Pi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Pi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return Pi.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Pi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Pi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;Wo.subVectors(s,n),Xo.subVectors(o,n),qc.subVectors(e,n);const l=Wo.dot(qc),c=Xo.dot(qc);if(l<=0&&c<=0)return t.copy(n);Yc.subVectors(e,s);const h=Wo.dot(Yc),f=Xo.dot(Yc);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Wo,r);$c.subVectors(e,o);const p=Wo.dot($c),m=Xo.dot($c);if(m>=0&&p<=m)return t.copy(o);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Xo,a);const v=h*m-p*f;if(v<=0&&f-h>=0&&p-m>=0)return xd.subVectors(o,s),a=(f-h)/(f-h+(p-m)),t.copy(s).addScaledVector(xd,a);const g=1/(v+x+u);return r=x*g,a=u*g,t.copy(n).addScaledVector(Wo,r).addScaledVector(Xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const b0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ws={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ue{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=ef(e,1),t=Rn(t,0,1),n=Rn(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=Jc(r,o,e+1/3),this.g=Jc(r,o,e),this.b=Jc(r,o,e-1/3)}return zt.toWorkingColorSpace(this,s),this}setStyle(e,t=Wt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wt){const n=b0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wt){return zt.fromWorkingColorSpace(jn.copy(this),e),Math.round(Rn(jn.r*255,0,255))*65536+Math.round(Rn(jn.g*255,0,255))*256+Math.round(Rn(jn.b*255,0,255))}getHexString(e=Wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.fromWorkingColorSpace(jn.copy(this),t);const n=jn.r,s=jn.g,o=jn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.fromWorkingColorSpace(jn.copy(this),t),e.r=jn.r,e.g=jn.g,e.b=jn.b,e}getStyle(e=Wt){zt.fromWorkingColorSpace(jn.copy(this),e);const t=jn.r,n=jn.g,s=jn.b;return e!==Wt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ws),this.setHSL(Ws.h+e,Ws.s+t,Ws.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ws),e.getHSL(qa);const n=ha(Ws.h,qa.h,t),s=ha(Ws.s,qa.s,t),o=ha(Ws.l,qa.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jn=new Ue;Ue.NAMES=b0;let Xg=0;class Ii extends Ar{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Li(),this.name="",this.blending=wo,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=Oh,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wo&&(n.blending=this.blending),this.side!==Fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zh&&(n.blendSrc=this.blendSrc),this.blendDst!==Oh&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pn extends Ii{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=t0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Tn=new C,Ya=new we;class Ut{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=Ki,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=$i(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=$i(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=$i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=$i(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),o=tn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==bu&&(e.usage=this.usage),e}}class w0 extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class T0 extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class xt extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}}let qg=0;const Ti=new dt,Qc=new ln,qo=new C,xi=new fs,Or=new fs,Un=new C;class qt extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M0(e)?T0:w0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new At().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,n){return Ti.makeTranslation(e,t,n),this.applyMatrix4(Ti),this}scale(e,t,n){return Ti.makeScale(e,t,n),this.applyMatrix4(Ti),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qo).negate(),this.translate(qo.x,qo.y,qo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];xi.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(xi.min,Or.min),xi.expandByPoint(Un),Un.addVectors(xi.max,Or.max),xi.expandByPoint(Un)):(xi.expandByPoint(Or.min),xi.expandByPoint(Or.max))}xi.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)Un.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Un));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(qo.fromBufferAttribute(e,c),Un.add(qo)),s=Math.max(s,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new C,l[E]=new C;const c=new C,h=new C,f=new C,u=new we,p=new we,m=new we,x=new C,v=new C;function g(E,b,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,y),u.fromBufferAttribute(o,E),p.fromBufferAttribute(o,b),m.fromBufferAttribute(o,y),h.sub(c),f.sub(c),p.sub(u),m.sub(u);const D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(D),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(D),a[E].add(x),a[b].add(x),a[y].add(x),l[E].add(v),l[b].add(v),l[y].add(v))}let d=this.groups;d.length===0&&(d=[{start:0,count:e.count}]);for(let E=0,b=d.length;E<b;++E){const y=d[E],D=y.start,N=y.count;for(let k=D,H=D+N;k<H;k+=3)g(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const M=new C,_=new C,I=new C,A=new C;function T(E){I.fromBufferAttribute(s,E),A.copy(I);const b=a[E];M.copy(b),M.sub(I.multiplyScalar(I.dot(b))).normalize(),_.crossVectors(A,b);const D=_.dot(l[E])<0?-1:1;r.setXYZW(E,M.x,M.y,M.z,D)}for(let E=0,b=d.length;E<b;++E){const y=d[E],D=y.start,N=y.count;for(let k=D,H=D+N;k<H;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new C,o=new C,r=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),x=e.getX(u+1),v=e.getX(u+2);s.fromBufferAttribute(t,m),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let p=0,m=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let g=0;g<h;g++)u[m++]=c[p++]}return new Ut(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],p=e(u,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],f=o[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _d=new dt,fo=new La,$a=new ds,Md=new C,ja=new C,Ka=new C,Za=new C,eh=new C,Ja=new C,yd=new C,Qa=new C;class Me extends ln{constructor(e=new qt,t=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Ja.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(eh.fromBufferAttribute(f,e),r?Ja.addScaledVector(eh,h):Ja.addScaledVector(eh.sub(t),h))}t.add(Ja)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(o),fo.copy(e.ray).recast(e.near),!($a.containsPoint(fo.origin)===!1&&(fo.intersectSphere($a,Md)===null||fo.origin.distanceToSquared(Md)>(e.far-e.near)**2))&&(_d.copy(o).invert(),fo.copy(e.ray).applyMatrix4(_d),!(n.boundingBox!==null&&fo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fo)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const v=u[m],g=r[v.materialIndex],d=Math.max(v.start,p.start),M=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let _=d,I=M;_<I;_+=3){const A=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);s=el(this,g,e,n,c,h,f,A,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=m,g=x;v<g;v+=3){const d=a.getX(v),M=a.getX(v+1),_=a.getX(v+2);s=el(this,r,e,n,c,h,f,d,M,_),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,x=u.length;m<x;m++){const v=u[m],g=r[v.materialIndex],d=Math.max(v.start,p.start),M=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let _=d,I=M;_<I;_+=3){const A=_,T=_+1,E=_+2;s=el(this,g,e,n,c,h,f,A,T,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=m,g=x;v<g;v+=3){const d=v,M=v+1,_=v+2;s=el(this,r,e,n,c,h,f,d,M,_),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}}function Yg(i,e,t,n,s,o,r,a){let l;if(e.side===Xn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===Fs,a),l===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qa);return c<t.near||c>t.far?null:{distance:c,point:Qa.clone(),object:i}}function el(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,ja),i.getVertexPosition(l,Ka),i.getVertexPosition(c,Za);const h=Yg(i,e,t,n,ja,Ka,Za,yd);if(h){const f=new C;Pi.getBarycoord(yd,ja,Ka,Za,f),s&&(h.uv=Pi.getInterpolatedAttribute(s,a,l,c,f,new we)),o&&(h.uv1=Pi.getInterpolatedAttribute(o,a,l,c,f,new we)),r&&(h.normal=Pi.getInterpolatedAttribute(r,a,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};Pi.getNormal(ja,Ka,Za,u.normal),h.face=u,h.barycoord=f}return h}class Gt extends qt{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,p=0;m("z","y","x",-1,-1,n,t,e,r,o,0),m("z","y","x",1,-1,n,t,-e,r,o,1),m("x","z","y",1,1,e,n,t,s,r,2),m("x","z","y",1,-1,e,n,-t,s,r,3),m("x","y","z",1,-1,e,t,n,s,o,4),m("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(h,3)),this.setAttribute("uv",new xt(f,2));function m(x,v,g,d,M,_,I,A,T,E,b){const y=_/T,D=I/E,N=_/2,k=I/2,H=A/2,z=T+1,U=E+1;let G=0,O=0;const ne=new C;for(let V=0;V<U;V++){const ee=V*D-k;for(let ye=0;ye<z;ye++){const W=ye*y-N;ne[x]=W*d,ne[v]=ee*M,ne[g]=H,c.push(ne.x,ne.y,ne.z),ne[x]=0,ne[v]=0,ne[g]=A>0?1:-1,h.push(ne.x,ne.y,ne.z),f.push(ye/T),f.push(1-V/E),G+=1}}for(let V=0;V<E;V++)for(let ee=0;ee<T;ee++){const ye=u+ee+z*V,W=u+ee+z*(V+1),F=u+(ee+1)+z*(V+1),te=u+(ee+1)+z*V;l.push(ye,W,te),l.push(W,F,te),O+=6}a.addGroup(p,O,b),p+=O,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function si(i){const e={};for(let t=0;t<i.length;t++){const n=Mr(i[t]);for(const s in n)e[s]=n[s]}return e}function $g(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function E0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}const ji={clone:Mr,merge:si};var jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends Ii{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jg,this.fragmentShader=Kg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=$g(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class A0 extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Cs}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xs=new C,Sd=new we,bd=new we;class ri extends A0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=_r*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,bd),t.subVectors(bd,Sd)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ca*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Yo=-90,$o=1;class R0 extends ln{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ri(Yo,$o,e,t);s.layers=this.layers,this.add(s);const o=new ri(Yo,$o,e,t);o.layers=this.layers,this.add(o);const r=new ri(Yo,$o,e,t);r.layers=this.layers,this.add(r);const a=new ri(Yo,$o,e,t);a.layers=this.layers,this.add(a);const l=new ri(Yo,$o,e,t);l.layers=this.layers,this.add(l);const c=new ri(Yo,$o,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===Cs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class C0 extends Ln{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:vr,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class P0 extends di{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new C0(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),o=new Qt({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Gn});o.uniforms.tEquirect.value=t;const r=new Me(s,o),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=fi),new R0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const th=new C,Zg=new C,Jg=new At;class js{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=th.subVectors(n,t).cross(Zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(th),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Jg.getNormalMatrix(e),s=this.coplanarPoint(th).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const po=new ds,tl=new C;class nf{constructor(e=new js,t=new js,n=new js,s=new js,o=new js,r=new js){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cs){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],p=s[8],m=s[9],x=s[10],v=s[11],g=s[12],d=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-o,u-c,v-p,_-g).normalize(),n[1].setComponents(l+o,u+c,v+p,_+g).normalize(),n[2].setComponents(l+r,u+h,v+m,_+d).normalize(),n[3].setComponents(l-r,u-h,v-m,_-d).normalize(),n[4].setComponents(l-a,u-f,v-x,_-M).normalize(),t===Cs)n[5].setComponents(l+a,u+f,v+x,_+M).normalize();else if(t===Yl)n[5].setComponents(a,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),po.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),po.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(po)}intersectsSprite(e){return po.center.set(0,0,0),po.radius=.7071067811865476,po.applyMatrix4(e.matrixWorld),this.intersectsSphere(po)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(tl.x=s.normal.x>0?e.max.x:e.min.x,tl.y=s.normal.y>0?e.max.y:e.min.y,tl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function L0(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Qg(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){const m=f[u],x=f[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){const x=f[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Di extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,p=[],m=[],x=[],v=[];for(let g=0;g<h;g++){const d=g*u-r;for(let M=0;M<c;M++){const _=M*f-o;m.push(_,-d,0),x.push(0,0,1),v.push(M/a),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let d=0;d<a;d++){const M=d+c*g,_=d+c*(g+1),I=d+1+c*(g+1),A=d+1+c*g;p.push(M,_,A),p.push(_,I,A)}this.setIndex(p),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.width,e.height,e.widthSegments,e.heightSegments)}}var ev=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tv=`#ifdef USE_ALPHAHASH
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
#endif`,nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rv=`#ifdef USE_AOMAP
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
#endif`,av=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lv=`#ifdef USE_BATCHING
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
#endif`,cv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dv=`#ifdef USE_IRIDESCENCE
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
#endif`,pv=`#ifdef USE_BUMPMAP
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
#endif`,mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_v=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bv=`#define PI 3.141592653589793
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
} // validated`,wv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Av=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Iv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nv=`#ifdef USE_ENVMAP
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
#endif`,Uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fv=`#ifdef USE_ENVMAP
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
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ov=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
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
}`,Vv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xv=`uniform bool receiveShadow;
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
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,Yv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$v=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zv=`PhysicalMaterial material;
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
#endif`,Jv=`struct PhysicalMaterial {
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
}`,Qv=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ox=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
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
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vx=`#ifdef USE_SKINNING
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
#endif`,Gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e1=`uniform sampler2D t2D;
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,r1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,v1=`#define MATCAP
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
}`,x1=`#define MATCAP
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
}`,_1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,y1=`#define PHONG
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
}`,S1=`#define PHONG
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
}`,b1=`#define STANDARD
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
}`,w1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,E1=`#define TOON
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
}`,A1=`uniform float size;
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
}`,R1=`uniform vec3 diffuse;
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
}`,C1=`#include <common>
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
}`,P1=`uniform vec3 color;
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
}`,L1=`uniform float rotation;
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
}`,I1=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:ev,alphahash_pars_fragment:tv,alphamap_fragment:nv,alphamap_pars_fragment:iv,alphatest_fragment:sv,alphatest_pars_fragment:ov,aomap_fragment:rv,aomap_pars_fragment:av,batching_pars_vertex:lv,batching_vertex:cv,begin_vertex:hv,beginnormal_vertex:uv,bsdfs:fv,iridescence_fragment:dv,bumpmap_pars_fragment:pv,clipping_planes_fragment:mv,clipping_planes_pars_fragment:gv,clipping_planes_pars_vertex:vv,clipping_planes_vertex:xv,color_fragment:_v,color_pars_fragment:Mv,color_pars_vertex:yv,color_vertex:Sv,common:bv,cube_uv_reflection_fragment:wv,defaultnormal_vertex:Tv,displacementmap_pars_vertex:Ev,displacementmap_vertex:Av,emissivemap_fragment:Rv,emissivemap_pars_fragment:Cv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Iv,envmap_common_pars_fragment:Dv,envmap_pars_fragment:Nv,envmap_pars_vertex:Uv,envmap_physical_pars_fragment:qv,envmap_vertex:Fv,fog_vertex:zv,fog_pars_vertex:Ov,fog_fragment:Bv,fog_pars_fragment:kv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Vv,lights_lambert_fragment:Gv,lights_lambert_pars_fragment:Wv,lights_pars_begin:Xv,lights_toon_fragment:Yv,lights_toon_pars_fragment:$v,lights_phong_fragment:jv,lights_phong_pars_fragment:Kv,lights_physical_fragment:Zv,lights_physical_pars_fragment:Jv,lights_fragment_begin:Qv,lights_fragment_maps:ex,lights_fragment_end:tx,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:ox,map_fragment:rx,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:vx,normal_fragment_maps:xx,normal_pars_fragment:_x,normal_pars_vertex:Mx,normal_vertex:yx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ex,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Px,dithering_fragment:Lx,dithering_pars_fragment:Ix,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:zx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:kx,skinning_vertex:Hx,skinnormal_vertex:Vx,specularmap_fragment:Gx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:$x,uv_pars_fragment:jx,uv_pars_vertex:Kx,uv_vertex:Zx,worldpos_vertex:Jx,background_vert:Qx,background_frag:e1,backgroundCube_vert:t1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:o1,depth_frag:r1,distanceRGBA_vert:a1,distanceRGBA_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:f1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:v1,meshmatcap_frag:x1,meshnormal_vert:_1,meshnormal_frag:M1,meshphong_vert:y1,meshphong_frag:S1,meshphysical_vert:b1,meshphysical_frag:w1,meshtoon_vert:T1,meshtoon_frag:E1,points_vert:A1,points_frag:R1,shadow_vert:C1,shadow_frag:P1,sprite_vert:L1,sprite_frag:I1},$e={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new At}},envmap:{envMap:{value:null},envMapRotation:{value:new At},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new At}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new At}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new At},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new At},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new At},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new At}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new At}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new At}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0},uvTransform:{value:new At}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new At},alphaMap:{value:null},alphaMapTransform:{value:new At},alphaTest:{value:0}}},ss={basic:{uniforms:si([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:si([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:si([$e.common,$e.specularmap,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,$e.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:si([$e.common,$e.envmap,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.roughnessmap,$e.metalnessmap,$e.fog,$e.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:si([$e.common,$e.aomap,$e.lightmap,$e.emissivemap,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.gradientmap,$e.fog,$e.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:si([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,$e.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:si([$e.points,$e.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:si([$e.common,$e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:si([$e.common,$e.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:si([$e.common,$e.bumpmap,$e.normalmap,$e.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:si([$e.sprite,$e.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new At},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new At}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distanceRGBA:{uniforms:si([$e.common,$e.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distanceRGBA_vert,fragmentShader:Ct.distanceRGBA_frag},shadow:{uniforms:si([$e.lights,$e.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};ss.physical={uniforms:si([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new At},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new At},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new At},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new At},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new At},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new At},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new At},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new At},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new At},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new At},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new At},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new At}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};const nl={r:0,b:0,g:0},mo=new Ni,D1=new dt;function N1(i,e,t,n,s,o,r){const a=new Ue(0);let l=o===!0?0:1,c,h,f=null,u=0,p=null;function m(d){let M=d.isScene===!0?d.background:null;return M&&M.isTexture&&(M=(d.backgroundBlurriness>0?t:e).get(M)),M}function x(d){let M=!1;const _=m(d);_===null?g(a,l):_&&_.isColor&&(g(_,1),M=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(d,M){const _=m(M);_&&(_.isCubeTexture||_.mapping===cc)?(h===void 0&&(h=new Me(new Gt(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Mr(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),mo.copy(M.backgroundRotation),mo.x*=-1,mo.y*=-1,mo.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mo.y*=-1,mo.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D1.makeRotationFromEuler(mo)),h.material.toneMapped=zt.getTransfer(_.colorSpace)!==en,(f!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Me(new Di(2,2),new Qt({name:"BackgroundMaterial",uniforms:Mr(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=zt.getTransfer(_.colorSpace)!==en,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function g(d,M){d.getRGB(nl,E0(i)),n.buffers.color.setClear(nl.r,nl.g,nl.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(d,M=1){a.set(d),l=M,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,g(a,l)},render:x,addToRenderList:v}}function U1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(y,D,N,k,H){let z=!1;const U=f(k,N,D);o!==U&&(o=U,c(o.object)),z=p(y,k,N,H),z&&m(y,k,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,_(y,D,N,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,D,N){const k=N.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let z=H[D.id];z===void 0&&(z={},H[D.id]=z);let U=z[k];return U===void 0&&(U=u(l()),z[k]=U),U}function u(y){const D=[],N=[],k=[];for(let H=0;H<t;H++)D[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,D,N,k){const H=o.attributes,z=D.attributes;let U=0;const G=N.getAttributes();for(const O in G)if(G[O].location>=0){const V=H[O];let ee=z[O];if(ee===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),V===void 0||V.attribute!==ee||ee&&V.data!==ee.data)return!0;U++}return o.attributesNum!==U||o.index!==k}function m(y,D,N,k){const H={},z=D.attributes;let U=0;const G=N.getAttributes();for(const O in G)if(G[O].location>=0){let V=z[O];V===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const ee={};ee.attribute=V,V&&V.data&&(ee.data=V.data),H[O]=ee,U++}o.attributes=H,o.attributesNum=U,o.index=k}function x(){const y=o.newAttributes;for(let D=0,N=y.length;D<N;D++)y[D]=0}function v(y){g(y,0)}function g(y,D){const N=o.newAttributes,k=o.enabledAttributes,H=o.attributeDivisors;N[y]=1,k[y]===0&&(i.enableVertexAttribArray(y),k[y]=1),H[y]!==D&&(i.vertexAttribDivisor(y,D),H[y]=D)}function d(){const y=o.newAttributes,D=o.enabledAttributes;for(let N=0,k=D.length;N<k;N++)D[N]!==y[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function M(y,D,N,k,H,z,U){U===!0?i.vertexAttribIPointer(y,D,N,H,z):i.vertexAttribPointer(y,D,N,k,H,z)}function _(y,D,N,k){x();const H=k.attributes,z=N.getAttributes(),U=D.defaultAttributeValues;for(const G in z){const O=z[G];if(O.location>=0){let ne=H[G];if(ne===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const V=ne.normalized,ee=ne.itemSize,ye=e.get(ne);if(ye===void 0)continue;const W=ye.buffer,F=ye.type,te=ye.bytesPerElement,ue=F===i.INT||F===i.UNSIGNED_INT||ne.gpuType===qu;if(ne.isInterleavedBufferAttribute){const X=ne.data,le=X.stride,De=ne.offset;if(X.isInstancedInterleavedBuffer){for(let Fe=0;Fe<O.locationSize;Fe++)g(O.location+Fe,X.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)v(O.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Fe=0;Fe<O.locationSize;Fe++)M(O.location+Fe,ee/O.locationSize,F,V,le*te,(De+ee/O.locationSize*Fe)*te,ue)}else{if(ne.isInstancedBufferAttribute){for(let X=0;X<O.locationSize;X++)g(O.location+X,ne.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let X=0;X<O.locationSize;X++)v(O.location+X);i.bindBuffer(i.ARRAY_BUFFER,W);for(let X=0;X<O.locationSize;X++)M(O.location+X,ee/O.locationSize,F,V,ee*te,ee/O.locationSize*X*te,ue)}}else if(U!==void 0){const V=U[G];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}d()}function I(){E();for(const y in n){const D=n[y];for(const N in D){const k=D[N];for(const H in k)h(k[H].object),delete k[H];delete D[N]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const D=n[y.id];for(const N in D){const k=D[N];for(const H in k)h(k[H].object),delete k[H];delete D[N]}delete n[y.id]}function T(y){for(const D in n){const N=n[D];if(N[y.id]===void 0)continue;const k=N[y.id];for(const H in k)h(k[H].object),delete k[H];delete N[y.id]}}function E(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:v,disableUnusedAttributes:d}}function F1(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];t.update(p,n,1)}function l(c,h,f,u){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)r(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let m=0;for(let x=0;x<f;x++)m+=h[x]*u[x];t.update(m,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function z1(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(T){return!(T!==Mi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===Si&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==hs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ki&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:d,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:I,maxSamples:A}}function O1(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new js,a=new At,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){const m=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||o&&!v)o?h(null):c();else{const d=o?0:n,M=d*4;let _=g.clippingState||null;l.value=_,_=h(m,u,M,p);for(let I=0;I!==M;++I)_[I]=t[I];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=d}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,p,m){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,m!==!0||v===null){const g=p+x*4,d=u.matrixWorldInverse;a.getNormalMatrix(d),(v===null||v.length<g)&&(v=new Float32Array(g));for(let M=0,_=p;M!==x;++M,_+=4)r.copy(f[M]).applyMatrix4(d,a),r.normal.toArray(v,_),v[_+3]=r.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function B1(i){let e=new WeakMap;function t(r,a){return a===$h?r.mapping=vr:a===jh&&(r.mapping=xr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===$h||a===jh)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new P0(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class uc extends A0{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ir=4,wd=[.125,.215,.35,.446,.526,.582],So=20,nh=new uc,Td=new Ue;let ih=null,sh=0,oh=0,rh=!1;const _o=(1+Math.sqrt(5))/2,jo=1/_o,Ed=[new C(-_o,jo,0),new C(_o,jo,0),new C(-jo,0,_o),new C(jo,0,_o),new C(0,_o,-jo),new C(0,_o,jo),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class wu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ih,sh,oh),this._renderer.xr.enabled=rh,e.scissorTest=!1,il(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vr||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ih=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),rh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Si,format:Mi,colorSpace:li,depthBuffer:!1},s=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=k1(o)),this._blurMaterial=H1(o,e,t)}return s}_compileMaterial(e){const t=new Me(this._lodPlanes[0],e);this._renderer.compile(t,nh)}_sceneToCubeUV(e,t,n,s){const a=new ri(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Td),h.toneMapping=to,h.autoClear=!1;const p=new Pn({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),m=new Me(new Gt,p);let x=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,x=!0):(p.color.copy(Td),x=!0);for(let g=0;g<6;g++){const d=g%3;d===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):d===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const M=this._cubeSize;il(s,d*M,g>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===vr||e.mapping===xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new Me(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;il(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,nh)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Ed[(s-o-1)%Ed.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Me(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[n]-1,m=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*So-1),x=o/m,v=isFinite(o)?1+Math.floor(h*x):So;v>So&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${So}`);const g=[];let d=0;for(let T=0;T<So;++T){const E=T/x,b=Math.exp(-E*E/2);g.push(b),T===0?d+=b:T<v&&(d+=2*b)}for(let T=0;T<g.length;T++)g[T]=g[T]/d;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=g,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=m,u.mipInt.value=M-n;const _=this._sizeLods[s],I=3*_*(s>M-ir?s-M+ir:0),A=4*(this._cubeSize-_);il(t,I,A,3*_,2*_),l.setRenderTarget(t),l.render(f,nh)}}function k1(i){const e=[],t=[],n=[];let s=i;const o=i-ir+1+wd.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let l=1/a;r>i-ir?l=wd[r-i+ir-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,x=3,v=2,g=1,d=new Float32Array(x*m*p),M=new Float32Array(v*m*p),_=new Float32Array(g*m*p);for(let A=0;A<p;A++){const T=A%3*2/3-1,E=A>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];d.set(b,x*m*A),M.set(u,v*m*A);const y=[A,A,A,A,A,A];_.set(y,g*m*A)}const I=new qt;I.setAttribute("position",new Ut(d,x)),I.setAttribute("uv",new Ut(M,v)),I.setAttribute("faceIndex",new Ut(_,g)),e.push(I),s>ir&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ad(i,e,t){const n=new di(i,e,t);return n.texture.mapping=cc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function il(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function H1(i,e,t){const n=new Float32Array(So),s=new C(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:So,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Rd(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Cd(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}function V1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===$h||l===jh,h=l===vr||l===xr;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new wu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new wu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function G1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ea("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function W1(i,e,t,n){const s={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const x=u.morphAttributes[m];for(let v=0,g=x.length;v<g;v++)e.remove(x[v])}u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(e.remove(p),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const p=f.morphAttributes;for(const m in p){const x=p[m];for(let v=0,g=x.length;v<g;v++)e.update(x[v],i.ARRAY_BUFFER)}}function c(f){const u=[],p=f.index,m=f.attributes.position;let x=0;if(p!==null){const d=p.array;x=p.version;for(let M=0,_=d.length;M<_;M+=3){const I=d[M+0],A=d[M+1],T=d[M+2];u.push(I,A,A,T,T,I)}}else if(m!==void 0){const d=m.array;x=m.version;for(let M=0,_=d.length/3-1;M<_;M+=3){const I=M+0,A=M+1,T=M+2;u.push(I,A,A,T,T,I)}}else return;const v=new(M0(u)?T0:w0)(u,1);v.version=x;const g=o.get(f);g&&e.remove(g),o.set(f,v)}function h(f){const u=o.get(f);if(u){const p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function X1(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,p){i.drawElements(n,p,o,u*r),t.update(p,n,1)}function c(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,o,u*r,m),t.update(p,n,m))}function h(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,u,0,m);let v=0;for(let g=0;g<m;g++)v+=p[g];t.update(v,n,1)}function f(u,p,m,x){if(m===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<u.length;g++)c(u[g]/r,p[g],x[g]);else{v.multiDrawElementsInstancedWEBGL(n,p,0,o,u,0,x,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d]*x[d];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function q1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y1(i,e,t){const n=new WeakMap,s=new Xt;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],d=a.morphAttributes.color||[];let M=0;p===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=a.attributes.position.count*M,I=1;_>e.maxTextureSize&&(I=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*I*4*f),T=new S0(A,_,I,f);T.type=Ki,T.needsUpdate=!0;const E=M*4;for(let y=0;y<f;y++){const D=v[y],N=g[y],k=d[y],H=_*I*4*y;for(let z=0;z<D.count;z++){const U=z*E;p===!0&&(s.fromBufferAttribute(D,z),A[H+U+0]=s.x,A[H+U+1]=s.y,A[H+U+2]=s.z,A[H+U+3]=0),m===!0&&(s.fromBufferAttribute(N,z),A[H+U+4]=s.x,A[H+U+5]=s.y,A[H+U+6]=s.z,A[H+U+7]=0),x===!0&&(s.fromBufferAttribute(k,z),A[H+U+8]=s.x,A[H+U+9]=s.y,A[H+U+10]=s.z,A[H+U+11]=k.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new we(_,I)},n.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function $1(i,e,t,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}class of extends Ln{constructor(e,t,n,s,o,r,a,l,c,h=lr){if(h!==lr&&h!==Po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===lr&&(n=Ro),n===void 0&&h===Po&&(n=Co),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:qn,this.minFilter=l!==void 0?l:qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const I0=new Ln,Pd=new of(1,1),D0=new S0,N0=new zg,U0=new C0,Ld=[],Id=[],Dd=new Float32Array(16),Nd=new Float32Array(9),Ud=new Float32Array(4);function Rr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Ld[s];if(o===void 0&&(o=new Float32Array(s),Ld[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fc(i,e){let t=Id[e];t===void 0&&(t=new Int32Array(e),Id[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function j1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function K1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Dn(t,e)}}function Z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Dn(t,e)}}function J1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Dn(t,e)}}function Q1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),Dn(t,n)}}function e_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Nd.set(n),i.uniformMatrix3fv(this.addr,!1,Nd),Dn(t,n)}}function t_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;Dd.set(n),i.uniformMatrix4fv(this.addr,!1,Dd),Dn(t,n)}}function n_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Dn(t,e)}}function s_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Dn(t,e)}}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Dn(t,e)}}function r_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Dn(t,e)}}function l_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Dn(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Dn(t,e)}}function h_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=_0,o=Pd):o=I0,t.setTexture2D(e||o,s)}function u_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||N0,s)}function f_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||U0,s)}function d_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||D0,s)}function p_(i){switch(i){case 5126:return j1;case 35664:return K1;case 35665:return Z1;case 35666:return J1;case 35674:return Q1;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return o_;case 5125:return r_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return d_}}function m_(i,e){i.uniform1fv(this.addr,e)}function g_(i,e){const t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function v_(i,e){const t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function x_(i,e){const t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function __(i,e){const t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function M_(i,e){const t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function y_(i,e){const t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function S_(i,e){i.uniform1iv(this.addr,e)}function b_(i,e){i.uniform2iv(this.addr,e)}function w_(i,e){i.uniform3iv(this.addr,e)}function T_(i,e){i.uniform4iv(this.addr,e)}function E_(i,e){i.uniform1uiv(this.addr,e)}function A_(i,e){i.uniform2uiv(this.addr,e)}function R_(i,e){i.uniform3uiv(this.addr,e)}function C_(i,e){i.uniform4uiv(this.addr,e)}function P_(i,e,t){const n=this.cache,s=e.length,o=fc(t,s);In(n,o)||(i.uniform1iv(this.addr,o),Dn(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||I0,o[r])}function L_(i,e,t){const n=this.cache,s=e.length,o=fc(t,s);In(n,o)||(i.uniform1iv(this.addr,o),Dn(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||N0,o[r])}function I_(i,e,t){const n=this.cache,s=e.length,o=fc(t,s);In(n,o)||(i.uniform1iv(this.addr,o),Dn(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||U0,o[r])}function D_(i,e,t){const n=this.cache,s=e.length,o=fc(t,s);In(n,o)||(i.uniform1iv(this.addr,o),Dn(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||D0,o[r])}function N_(i){switch(i){case 5126:return m_;case 35664:return g_;case 35665:return v_;case 35666:return x_;case 35674:return __;case 35675:return M_;case 35676:return y_;case 5124:case 35670:return S_;case 35667:case 35671:return b_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return A_;case 36295:return R_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return D_}}class U_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p_(t.type)}}class F_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const ah=/(\w+)(\])?(\[|\.)?/g;function Fd(i,e){i.seq.push(e),i.map[e.id]=e}function O_(i,e,t){const n=i.name,s=n.length;for(ah.lastIndex=0;;){const o=ah.exec(n),r=ah.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Fd(t,c===void 0?new U_(a,i,e):new F_(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new z_(a),Fd(t,f)),t=f}}}class kl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);O_(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function zd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const B_=37297;let k_=0;function H_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Od=new At;function V_(i){zt._getMatrix(Od,zt.workingColorSpace,i);const e=`mat3( ${Od.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case hc:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Bd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+H_(i.getShaderSource(e),r)}else return s}function G_(i,e){const t=V_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function W_(i,e){let t;switch(e){case n0:t="Linear";break;case i0:t="Reinhard";break;case s0:t="Cineon";break;case Xu:t="ACESFilmic";break;case o0:t="AgX";break;case r0:t="Neutral";break;case Qm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const sl=new C;function X_(){zt.getLuminanceCoefficients(sl);const i=sl.x.toFixed(4),e=sl.y.toFixed(4),t=sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Y_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function ta(i){return i!==""}function kd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Tu(i){return i.replace(j_,Z_)}const K_=new Map;function Z_(i,e){let t=Ct[e];if(t===void 0){const n=K_.get(e);if(n!==void 0)t=Ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Tu(t)}const J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vd(i){return i.replace(J_,Q_)}function Q_(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Gd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function eM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jp?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Es&&(e="SHADOWMAP_TYPE_VSM"),e}function tM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vr:case xr:e="ENVMAP_TYPE_CUBE";break;case cc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xr:e="ENVMAP_MODE_REFRACTION";break}return e}function iM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case t0:e="ENVMAP_BLENDING_MULTIPLY";break;case Zm:e="ENVMAP_BLENDING_MIX";break;case Jm:e="ENVMAP_BLENDING_ADD";break}return e}function sM(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function oM(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=eM(t),c=tM(t),h=nM(t),f=iM(t),u=sM(t),p=q_(t),m=Y_(o),x=s.createProgram();let v,g,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ta).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ta).join(`
`),g.length>0&&(g+=`
`)):(v=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),g=[Gd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==to?"#define TONE_MAPPING":"",t.toneMapping!==to?Ct.tonemapping_pars_fragment:"",t.toneMapping!==to?W_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,G_("linearToOutputTexel",t.outputColorSpace),X_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),r=Tu(r),r=kd(r,t),r=Hd(r,t),a=Tu(a),a=kd(a,t),a=Hd(a,t),r=Vd(r),a=Vd(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=d+v+r,_=d+g+a,I=zd(s,s.VERTEX_SHADER,M),A=zd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(D){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(I).trim(),H=s.getShaderInfoLog(A).trim();let z=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,A);else{const G=Bd(s,I,"vertex"),O=Bd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+G+`
`+O)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(U=!1);U&&(D.diagnostics={runnable:z,programLog:N,vertexShader:{log:k,prefix:v},fragmentShader:{log:H,prefix:g}})}s.deleteShader(I),s.deleteShader(A),E=new kl(s,x),b=$_(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,B_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}let rM=0;class aM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new lM(e),t.set(e,n)),n}}class lM{constructor(e){this.id=rM++,this.code=e,this.usedTimes=0}}function cM(i,e,t,n,s,o,r){const a=new tf,l=new aM,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,y,D,N,k){const H=N.fog,z=k.geometry,U=b.isMeshStandardMaterial?N.environment:null,G=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),O=G&&G.mapping===cc?G.image.height:null,ne=m[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));const V=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=V!==void 0?V.length:0;let ye=0;z.morphAttributes.position!==void 0&&(ye=1),z.morphAttributes.normal!==void 0&&(ye=2),z.morphAttributes.color!==void 0&&(ye=3);let W,F,te,ue;if(ne){const Re=ss[ne];W=Re.vertexShader,F=Re.fragmentShader}else W=b.vertexShader,F=b.fragmentShader,l.update(b),te=l.getVertexShaderID(b),ue=l.getFragmentShaderID(b);const X=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),De=k.isInstancedMesh===!0,Fe=k.isBatchedMesh===!0,at=!!b.map,_e=!!b.matcap,Q=!!G,R=!!b.aoMap,fe=!!b.lightMap,se=!!b.bumpMap,Z=!!b.normalMap,oe=!!b.displacementMap,Te=!!b.emissiveMap,xe=!!b.metalnessMap,L=!!b.roughnessMap,w=b.anisotropy>0,K=b.clearcoat>0,ae=b.dispersion>0,ge=b.iridescence>0,pe=b.sheen>0,He=b.transmission>0,Ee=w&&!!b.anisotropyMap,Pe=K&&!!b.clearcoatMap,Qe=K&&!!b.clearcoatNormalMap,Se=K&&!!b.clearcoatRoughnessMap,Ge=ge&&!!b.iridescenceMap,Oe=ge&&!!b.iridescenceThicknessMap,tt=pe&&!!b.sheenColorMap,Ze=pe&&!!b.sheenRoughnessMap,Mt=!!b.specularMap,gt=!!b.specularColorMap,Et=!!b.specularIntensityMap,$=He&&!!b.transmissionMap,Ne=He&&!!b.thicknessMap,ve=!!b.gradientMap,Ae=!!b.alphaMap,je=b.alphaTest>0,Xe=!!b.alphaHash,j=!!b.extensions;let be=to;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(be=i.toneMapping);const Ve={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:F,defines:b.defines,customVertexShaderID:te,customFragmentShaderID:ue,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&k._colorsTexture!==null,instancing:De,instancingColor:De&&k.instanceColor!==null,instancingMorph:De&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:li,alphaToCoverage:!!b.alphaToCoverage,map:at,matcap:_e,envMap:Q,envMapMode:Q&&G.mapping,envMapCubeUVHeight:O,aoMap:R,lightMap:fe,bumpMap:se,normalMap:Z,displacementMap:u&&oe,emissiveMap:Te,normalMapObjectSpace:Z&&b.normalMapType===og,normalMapTangentSpace:Z&&b.normalMapType===Qu,metalnessMap:xe,roughnessMap:L,anisotropy:w,anisotropyMap:Ee,clearcoat:K,clearcoatMap:Pe,clearcoatNormalMap:Qe,clearcoatRoughnessMap:Se,dispersion:ae,iridescence:ge,iridescenceMap:Ge,iridescenceThicknessMap:Oe,sheen:pe,sheenColorMap:tt,sheenRoughnessMap:Ze,specularMap:Mt,specularColorMap:gt,specularIntensityMap:Et,transmission:He,transmissionMap:$,thicknessMap:Ne,gradientMap:ve,opaque:b.transparent===!1&&b.blending===wo&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Xe,combine:b.combine,mapUv:at&&x(b.map.channel),aoMapUv:R&&x(b.aoMap.channel),lightMapUv:fe&&x(b.lightMap.channel),bumpMapUv:se&&x(b.bumpMap.channel),normalMapUv:Z&&x(b.normalMap.channel),displacementMapUv:oe&&x(b.displacementMap.channel),emissiveMapUv:Te&&x(b.emissiveMap.channel),metalnessMapUv:xe&&x(b.metalnessMap.channel),roughnessMapUv:L&&x(b.roughnessMap.channel),anisotropyMapUv:Ee&&x(b.anisotropyMap.channel),clearcoatMapUv:Pe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(b.sheenRoughnessMap.channel),specularMapUv:Mt&&x(b.specularMap.channel),specularColorMapUv:gt&&x(b.specularColorMap.channel),specularIntensityMapUv:Et&&x(b.specularIntensityMap.channel),transmissionMapUv:$&&x(b.transmissionMap.channel),thicknessMapUv:Ne&&x(b.thicknessMap.channel),alphaMapUv:Ae&&x(b.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Z||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!z.attributes.uv&&(at||Ae),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:le,skinning:k.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ye,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:at&&b.map.isVideoTexture===!0&&zt.getTransfer(b.map.colorSpace)===en,decodeVideoTextureEmissive:Te&&b.emissiveMap.isVideoTexture===!0&&zt.getTransfer(b.emissiveMap.colorSpace)===en,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===gn,flipSided:b.side===Xn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:j&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(j&&b.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function g(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)y.push(D),y.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(d(y,b),M(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function d(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function M(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const y=m[b.type];let D;if(y){const N=ss[y];D=ji.clone(N.uniforms)}else D=b.uniforms;return D}function I(b,y){let D;for(let N=0,k=h.length;N<k;N++){const H=h[N];if(H.cacheKey===y){D=H,++D.usedTimes;break}}return D===void 0&&(D=new oM(i,y,b,o),h.push(D)),D}function A(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function E(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:_,acquireProgram:I,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:E}}function hM(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function uM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,u,p,m,x,v){let g=i[e];return g===void 0?(g={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:x,group:v},i[e]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=p,g.groupOrder=m,g.renderOrder=f.renderOrder,g.z=x,g.group=v),e++,g}function a(f,u,p,m,x,v){const g=r(f,u,p,m,x,v);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):t.push(g)}function l(f,u,p,m,x,v){const g=r(f,u,p,m,x,v);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function c(f,u){t.length>1&&t.sort(f||uM),n.length>1&&n.sort(u||Wd),s.length>1&&s.sort(u||Wd)}function h(){for(let f=e,u=i.length;f<u;f++){const p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function fM(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new Xd,i.set(n,[r])):s>=o.length?(r=new Xd,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function dM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ue};break;case"SpotLight":t={position:new C,direction:new C,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function pM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let mM=0;function gM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vM(i){const e=new dM,t=pM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,o=new dt,r=new dt;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,m=0,x=0,v=0,g=0,d=0,M=0,_=0,I=0,A=0,T=0;c.sort(gM);for(let b=0,y=c.length;b<y;b++){const D=c[b],N=D.color,k=D.intensity,H=D.distance,z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*k,f+=N.g*k,u+=N.b*k;else if(D.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(D.sh.coefficients[U],k);T++}else if(D.isDirectionalLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const G=D.shadow,O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=D.shadow.matrix,d++}n.directional[p]=U,p++}else if(D.isSpotLight){const U=e.get(D);U.position.setFromMatrixPosition(D.matrixWorld),U.color.copy(N).multiplyScalar(k),U.distance=H,U.coneCos=Math.cos(D.angle),U.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),U.decay=D.decay,n.spot[x]=U;const G=D.shadow;if(D.map&&(n.spotLightMap[I]=D.map,I++,G.updateMatrices(D),D.castShadow&&A++),n.spotLightMatrix[x]=G.matrix,D.castShadow){const O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=z,_++}x++}else if(D.isRectAreaLight){const U=e.get(D);U.color.copy(N).multiplyScalar(k),U.halfWidth.set(D.width*.5,0,0),U.halfHeight.set(0,D.height*.5,0),n.rectArea[v]=U,v++}else if(D.isPointLight){const U=e.get(D);if(U.color.copy(D.color).multiplyScalar(D.intensity),U.distance=D.distance,U.decay=D.decay,D.castShadow){const G=D.shadow,O=t.get(D);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=D.shadow.matrix,M++}n.point[m]=U,m++}else if(D.isHemisphereLight){const U=e.get(D);U.skyColor.copy(D.color).multiplyScalar(k),U.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[g]=U,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=$e.LTC_FLOAT_1,n.rectAreaLTC2=$e.LTC_FLOAT_2):(n.rectAreaLTC1=$e.LTC_HALF_1,n.rectAreaLTC2=$e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==v||E.hemiLength!==g||E.numDirectionalShadows!==d||E.numPointShadows!==M||E.numSpotShadows!==_||E.numSpotMaps!==I||E.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=d,n.directionalShadowMap.length=d,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=d,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.directionalLength=p,E.pointLength=m,E.spotLength=x,E.rectAreaLength=v,E.hemiLength=g,E.numDirectionalShadows=d,E.numPointShadows=M,E.numSpotShadows=_,E.numSpotMaps=I,E.numLightProbes=T,n.version=mM++)}function l(c,h){let f=0,u=0,p=0,m=0,x=0;const v=h.matrixWorldInverse;for(let g=0,d=c.length;g<d;g++){const M=c[g];if(M.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),f++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),p++}else if(M.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),r.identity(),o.copy(M.matrixWorld),o.premultiply(v),r.extractRotation(o),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(v),u++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function qd(i){const e=new vM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function xM(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new qd(i),e.set(s,[a])):o>=r.length?(a=new qd(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class _M extends Ii{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ig,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class MM extends Ii{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const yM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SM=`uniform sampler2D shadow_pass;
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
}`;function bM(i,e,t){let n=new nf;const s=new we,o=new we,r=new Xt,a=new _M({depthPacking:sg}),l=new MM,c={},h=t.maxTextureSize,f={[Fs]:Xn,[Xn]:Fs,[gn]:gn},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:yM,fragmentShader:SM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new qt;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Me(m,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let g=this.type;this.render=function(A,T,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Gn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=g!==Es&&this.type===Es,H=g===Es&&this.type!==Es;for(let z=0,U=A.length;z<U;z++){const G=A[z],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const ne=O.getFrameExtents();if(s.multiply(ne),o.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/ne.x),s.x=o.x*ne.x,O.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/ne.y),s.y=o.y*ne.y,O.mapSize.y=o.y)),O.map===null||k===!0||H===!0){const ee=this.type!==Es?{minFilter:qn,magFilter:qn}:{};O.map!==null&&O.map.dispose(),O.map=new di(s.x,s.y,ee),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();const V=O.getViewportCount();for(let ee=0;ee<V;ee++){const ye=O.getViewport(ee);r.set(o.x*ye.x,o.y*ye.y,o.x*ye.z,o.y*ye.w),N.viewport(r),O.updateMatrices(G,ee),n=O.getFrustum(),_(T,E,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===Es&&d(O,E),O.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(b,y,D)};function d(A,T){const E=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new di(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,E,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,E,p,x,null)}function M(A,T,E,b){let y=null;const D=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(D!==void 0)y=D;else if(y=E.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const N=y.uuid,k=T.uuid;let H=c[N];H===void 0&&(H={},c[N]=H);let z=H[k];z===void 0&&(z=y.clone(),H[k]=z,T.addEventListener("dispose",I)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,b===Es?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=i.properties.get(y);N.light=E}return y}function _(A,T,E,b,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Es)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const k=e.update(A),H=A.material;if(Array.isArray(H)){const z=k.groups;for(let U=0,G=z.length;U<G;U++){const O=z[U],ne=H[O.materialIndex];if(ne&&ne.visible){const V=M(A,ne,b,y);A.onBeforeShadow(i,A,T,E,k,V,O),i.renderBufferDirect(E,null,k,V,A,O),A.onAfterShadow(i,A,T,E,k,V,O)}}}else if(H.visible){const z=M(A,H,b,y);A.onBeforeShadow(i,A,T,E,k,z,null),i.renderBufferDirect(E,null,k,z,A,null),A.onAfterShadow(i,A,T,E,k,z,null)}}const N=A.children;for(let k=0,H=N.length;k<H;k++)_(N[k],T,E,b,y)}function I(A){A.target.removeEventListener("dispose",I);for(const E in c){const b=c[E],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const wM={[Hh]:Vh,[Gh]:qh,[Wh]:Yh,[gr]:Xh,[Vh]:Hh,[qh]:Gh,[Yh]:Wh,[Xh]:gr};function TM(i,e){function t(){let $=!1;const Ne=new Xt;let ve=null;const Ae=new Xt(0,0,0,0);return{setMask:function(je){ve!==je&&!$&&(i.colorMask(je,je,je,je),ve=je)},setLocked:function(je){$=je},setClear:function(je,Xe,j,be,Ve){Ve===!0&&(je*=be,Xe*=be,j*=be),Ne.set(je,Xe,j,be),Ae.equals(Ne)===!1&&(i.clearColor(je,Xe,j,be),Ae.copy(Ne))},reset:function(){$=!1,ve=null,Ae.set(-1,0,0,0)}}}function n(){let $=!1,Ne=!1,ve=null,Ae=null,je=null;return{setReversed:function(Xe){if(Ne!==Xe){const j=e.get("EXT_clip_control");Ne?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT);const be=je;je=null,this.setClear(be)}Ne=Xe},getReversed:function(){return Ne},setTest:function(Xe){Xe?X(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Xe){ve!==Xe&&!$&&(i.depthMask(Xe),ve=Xe)},setFunc:function(Xe){if(Ne&&(Xe=wM[Xe]),Ae!==Xe){switch(Xe){case Hh:i.depthFunc(i.NEVER);break;case Vh:i.depthFunc(i.ALWAYS);break;case Gh:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case Wh:i.depthFunc(i.EQUAL);break;case Xh:i.depthFunc(i.GEQUAL);break;case qh:i.depthFunc(i.GREATER);break;case Yh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Xe}},setLocked:function(Xe){$=Xe},setClear:function(Xe){je!==Xe&&(Ne&&(Xe=1-Xe),i.clearDepth(Xe),je=Xe)},reset:function(){$=!1,ve=null,Ae=null,je=null,Ne=!1}}}function s(){let $=!1,Ne=null,ve=null,Ae=null,je=null,Xe=null,j=null,be=null,Ve=null;return{setTest:function(Re){$||(Re?X(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Re){Ne!==Re&&!$&&(i.stencilMask(Re),Ne=Re)},setFunc:function(Re,qe,it){(ve!==Re||Ae!==qe||je!==it)&&(i.stencilFunc(Re,qe,it),ve=Re,Ae=qe,je=it)},setOp:function(Re,qe,it){(Xe!==Re||j!==qe||be!==it)&&(i.stencilOp(Re,qe,it),Xe=Re,j=qe,be=it)},setLocked:function(Re){$=Re},setClear:function(Re){Ve!==Re&&(i.clearStencil(Re),Ve=Re)},reset:function(){$=!1,Ne=null,ve=null,Ae=null,je=null,Xe=null,j=null,be=null,Ve=null}}}const o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,p=[],m=null,x=!1,v=null,g=null,d=null,M=null,_=null,I=null,A=null,T=new Ue(0,0,0),E=0,b=!1,y=null,D=null,N=null,k=null,H=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=G>=2);let ne=null,V={};const ee=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),W=new Xt().fromArray(ee),F=new Xt().fromArray(ye);function te($,Ne,ve,Ae){const je=new Uint8Array(4),Xe=i.createTexture();i.bindTexture($,Xe),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let j=0;j<ve;j++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Ne,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,je):i.texImage2D(Ne+j,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,je);return Xe}const ue={};ue[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),X(i.DEPTH_TEST),r.setFunc(gr),se(!1),Z($f),X(i.CULL_FACE),R(Gn);function X($){h[$]!==!0&&(i.enable($),h[$]=!0)}function le($){h[$]!==!1&&(i.disable($),h[$]=!1)}function De($,Ne){return f[$]!==Ne?(i.bindFramebuffer($,Ne),f[$]=Ne,$===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ne),$===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ne),!0):!1}function Fe($,Ne){let ve=p,Ae=!1;if($){ve=u.get(Ne),ve===void 0&&(ve=[],u.set(Ne,ve));const je=$.textures;if(ve.length!==je.length||ve[0]!==i.COLOR_ATTACHMENT0){for(let Xe=0,j=je.length;Xe<j;Xe++)ve[Xe]=i.COLOR_ATTACHMENT0+Xe;ve.length=je.length,Ae=!0}}else ve[0]!==i.BACK&&(ve[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ve)}function at($){return m!==$?(i.useProgram($),m=$,!0):!1}const _e={[Yi]:i.FUNC_ADD,[zm]:i.FUNC_SUBTRACT,[Om]:i.FUNC_REVERSE_SUBTRACT};_e[Bm]=i.MIN,_e[km]=i.MAX;const Q={[Jr]:i.ZERO,[Hm]:i.ONE,[Vm]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[qm]:i.SRC_ALPHA_SATURATE,[kh]:i.DST_COLOR,[Bh]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[Xm]:i.ONE_MINUS_DST_COLOR,[Wm]:i.ONE_MINUS_DST_ALPHA,[Ym]:i.CONSTANT_COLOR,[$m]:i.ONE_MINUS_CONSTANT_COLOR,[jm]:i.CONSTANT_ALPHA,[Km]:i.ONE_MINUS_CONSTANT_ALPHA};function R($,Ne,ve,Ae,je,Xe,j,be,Ve,Re){if($===Gn){x===!0&&(le(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),$!==e0){if($!==v||Re!==b){if((g!==Yi||_!==Yi)&&(i.blendEquation(i.FUNC_ADD),g=Yi,_=Yi),Re)switch($){case wo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case wo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case jf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}d=null,M=null,I=null,A=null,T.set(0,0,0),E=0,v=$,b=Re}return}je=je||Ne,Xe=Xe||ve,j=j||Ae,(Ne!==g||je!==_)&&(i.blendEquationSeparate(_e[Ne],_e[je]),g=Ne,_=je),(ve!==d||Ae!==M||Xe!==I||j!==A)&&(i.blendFuncSeparate(Q[ve],Q[Ae],Q[Xe],Q[j]),d=ve,M=Ae,I=Xe,A=j),(be.equals(T)===!1||Ve!==E)&&(i.blendColor(be.r,be.g,be.b,Ve),T.copy(be),E=Ve),v=$,b=!1}function fe($,Ne){$.side===gn?le(i.CULL_FACE):X(i.CULL_FACE);let ve=$.side===Xn;Ne&&(ve=!ve),se(ve),$.blending===wo&&$.transparent===!1?R(Gn):R($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),r.setFunc($.depthFunc),r.setTest($.depthTest),r.setMask($.depthWrite),o.setMask($.colorWrite);const Ae=$.stencilWrite;a.setTest(Ae),Ae&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Te($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function se($){y!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),y=$)}function Z($){$!==Um?(X(i.CULL_FACE),$!==D&&($===$f?i.cullFace(i.BACK):$===Fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),D=$}function oe($){$!==N&&(U&&i.lineWidth($),N=$)}function Te($,Ne,ve){$?(X(i.POLYGON_OFFSET_FILL),(k!==Ne||H!==ve)&&(i.polygonOffset(Ne,ve),k=Ne,H=ve)):le(i.POLYGON_OFFSET_FILL)}function xe($){$?X(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function L($){$===void 0&&($=i.TEXTURE0+z-1),ne!==$&&(i.activeTexture($),ne=$)}function w($,Ne,ve){ve===void 0&&(ne===null?ve=i.TEXTURE0+z-1:ve=ne);let Ae=V[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},V[ve]=Ae),(Ae.type!==$||Ae.texture!==Ne)&&(ne!==ve&&(i.activeTexture(ve),ne=ve),i.bindTexture($,Ne||ue[$]),Ae.type=$,Ae.texture=Ne)}function K(){const $=V[ne];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function pe(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function He(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ee(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Qe(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ge(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt($){W.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),W.copy($))}function Ze($){F.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),F.copy($))}function Mt($,Ne){let ve=c.get(Ne);ve===void 0&&(ve=new WeakMap,c.set(Ne,ve));let Ae=ve.get($);Ae===void 0&&(Ae=i.getUniformBlockIndex(Ne,$.name),ve.set($,Ae))}function gt($,Ne){const Ae=c.get(Ne).get($);l.get(Ne)!==Ae&&(i.uniformBlockBinding(Ne,Ae,$.__bindingPointIndex),l.set(Ne,Ae))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,V={},f={},u=new WeakMap,p=[],m=null,x=!1,v=null,g=null,d=null,M=null,_=null,I=null,A=null,T=new Ue(0,0,0),E=0,b=!1,y=null,D=null,N=null,k=null,H=null,W.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:X,disable:le,bindFramebuffer:De,drawBuffers:Fe,useProgram:at,setBlending:R,setMaterial:fe,setFlipSided:se,setCullFace:Z,setLineWidth:oe,setPolygonOffset:Te,setScissorTest:xe,activeTexture:L,bindTexture:w,unbindTexture:K,compressedTexImage2D:ae,compressedTexImage3D:ge,texImage2D:Ge,texImage3D:Oe,updateUBOMapping:Mt,uniformBlockBinding:gt,texStorage2D:Qe,texStorage3D:Se,texSubImage2D:pe,texSubImage3D:He,compressedTexSubImage2D:Ee,compressedTexSubImage3D:Pe,scissor:tt,viewport:Ze,reset:Et}}function Yd(i,e,t,n){const s=EM(n);switch(t){case f0:return i*e;case p0:return i*e;case m0:return i*e*2;case ju:return i*e/s.components*s.byteLength;case Ku:return i*e/s.components*s.byteLength;case g0:return i*e*2/s.components*s.byteLength;case Zu:return i*e*2/s.components*s.byteLength;case d0:return i*e*3/s.components*s.byteLength;case Mi:return i*e*4/s.components*s.byteLength;case Ju:return i*e*4/s.components*s.byteLength;case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zl:case Ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zh:case Qh:return Math.max(i,16)*Math.max(e,8)/4;case Kh:case Jh:return Math.max(i,8)*Math.max(e,8)/2;case eu:case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Bl:case vu:case xu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case v0:case _u:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mu:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function EM(i){switch(i){case hs:case c0:return{byteLength:1,components:1};case xa:case h0:case Si:return{byteLength:2,components:1};case Yu:case $u:return{byteLength:2,components:4};case Ro:case qu:case Ki:return{byteLength:4,components:1};case u0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function AM(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap;let f;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return p?new OffscreenCanvas(L,w):ya("canvas")}function x(L,w,K){let ae=1;const ge=xe(L);if((ge.width>K||ge.height>K)&&(ae=K/Math.max(ge.width,ge.height)),ae<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const pe=Math.floor(ae*ge.width),He=Math.floor(ae*ge.height);f===void 0&&(f=m(pe,He));const Ee=w?m(pe,He):f;return Ee.width=pe,Ee.height=He,Ee.getContext("2d").drawImage(L,0,0,pe,He),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+pe+"x"+He+")."),Ee}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function v(L){return L.generateMipmaps}function g(L){i.generateMipmap(L)}function d(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(L,w,K,ae,ge=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let pe=w;if(w===i.RED&&(K===i.FLOAT&&(pe=i.R32F),K===i.HALF_FLOAT&&(pe=i.R16F),K===i.UNSIGNED_BYTE&&(pe=i.R8)),w===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(pe=i.R8UI),K===i.UNSIGNED_SHORT&&(pe=i.R16UI),K===i.UNSIGNED_INT&&(pe=i.R32UI),K===i.BYTE&&(pe=i.R8I),K===i.SHORT&&(pe=i.R16I),K===i.INT&&(pe=i.R32I)),w===i.RG&&(K===i.FLOAT&&(pe=i.RG32F),K===i.HALF_FLOAT&&(pe=i.RG16F),K===i.UNSIGNED_BYTE&&(pe=i.RG8)),w===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(pe=i.RG8UI),K===i.UNSIGNED_SHORT&&(pe=i.RG16UI),K===i.UNSIGNED_INT&&(pe=i.RG32UI),K===i.BYTE&&(pe=i.RG8I),K===i.SHORT&&(pe=i.RG16I),K===i.INT&&(pe=i.RG32I)),w===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),K===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),K===i.UNSIGNED_INT&&(pe=i.RGB32UI),K===i.BYTE&&(pe=i.RGB8I),K===i.SHORT&&(pe=i.RGB16I),K===i.INT&&(pe=i.RGB32I)),w===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),K===i.UNSIGNED_INT&&(pe=i.RGBA32UI),K===i.BYTE&&(pe=i.RGBA8I),K===i.SHORT&&(pe=i.RGBA16I),K===i.INT&&(pe=i.RGBA32I)),w===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),w===i.RGBA){const He=ge?hc:zt.getTransfer(ae);K===i.FLOAT&&(pe=i.RGBA32F),K===i.HALF_FLOAT&&(pe=i.RGBA16F),K===i.UNSIGNED_BYTE&&(pe=He===en?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(L,w){let K;return L?w===null||w===Ro||w===Co?K=i.DEPTH24_STENCIL8:w===Ki?K=i.DEPTH32F_STENCIL8:w===xa&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ro||w===Co?K=i.DEPTH_COMPONENT24:w===Ki?K=i.DEPTH_COMPONENT32F:w===xa&&(K=i.DEPTH_COMPONENT16),K}function I(L,w){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==qn&&L.minFilter!==fi?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function A(L){const w=L.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w)}function T(L){const w=L.target;w.removeEventListener("dispose",T),y(w)}function E(L){const w=n.get(L);if(w.__webglInit===void 0)return;const K=L.source,ae=u.get(K);if(ae){const ge=ae[w.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&b(L),Object.keys(ae).length===0&&u.delete(K)}n.remove(L)}function b(L){const w=n.get(L);i.deleteTexture(w.__webglTexture);const K=L.source,ae=u.get(K);delete ae[w.__cacheKey],r.memory.textures--}function y(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let ge=0;ge<w.__webglFramebuffer[ae].length;ge++)i.deleteFramebuffer(w.__webglFramebuffer[ae][ge]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const K=L.textures;for(let ae=0,ge=K.length;ae<ge;ae++){const pe=n.get(K[ae]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),r.memory.textures--),n.remove(K[ae])}n.remove(L)}let D=0;function N(){D=0}function k(){const L=D;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),D+=1,L}function H(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function z(L,w){const K=n.get(L);if(L.isVideoTexture&&oe(L),L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){const ae=L.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(K,L,w);return}}t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+w)}function U(L,w){const K=n.get(L);if(L.version>0&&K.__version!==L.version){F(K,L,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+w)}function G(L,w){const K=n.get(L);if(L.version>0&&K.__version!==L.version){F(K,L,w);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+w)}function O(L,w){const K=n.get(L);if(L.version>0&&K.__version!==L.version){te(K,L,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+w)}const ne={[kn]:i.REPEAT,[Qs]:i.CLAMP_TO_EDGE,[ql]:i.MIRRORED_REPEAT},V={[qn]:i.NEAREST,[l0]:i.NEAREST_MIPMAP_NEAREST,[Qr]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[Nl]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},ee={[rg]:i.NEVER,[fg]:i.ALWAYS,[ag]:i.LESS,[_0]:i.LEQUAL,[lg]:i.EQUAL,[ug]:i.GEQUAL,[cg]:i.GREATER,[hg]:i.NOTEQUAL};function ye(L,w){if(w.type===Ki&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fi||w.magFilter===Nl||w.magFilter===Qr||w.magFilter===Rs||w.minFilter===fi||w.minFilter===Nl||w.minFilter===Qr||w.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ne[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ne[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ne[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===qn||w.minFilter!==Qr&&w.minFilter!==Rs||w.type===Ki&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function W(L,w){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",A));const ae=w.source;let ge=u.get(ae);ge===void 0&&(ge={},u.set(ae,ge));const pe=H(w);if(pe!==L.__cacheKey){ge[pe]===void 0&&(ge[pe]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),ge[pe].usedTimes++;const He=ge[L.__cacheKey];He!==void 0&&(ge[L.__cacheKey].usedTimes--,He.usedTimes===0&&b(w)),L.__cacheKey=pe,L.__webglTexture=ge[pe].texture}return K}function F(L,w,K){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);const ge=W(L,w),pe=w.source;t.bindTexture(ae,L.__webglTexture,i.TEXTURE0+K);const He=n.get(pe);if(pe.version!==He.__version||ge===!0){t.activeTexture(i.TEXTURE0+K);const Ee=zt.getPrimaries(zt.workingColorSpace),Pe=w.colorSpace===Zs?null:zt.getPrimaries(w.colorSpace),Qe=w.colorSpace===Zs||Ee===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let Se=x(w.image,!1,s.maxTextureSize);Se=Te(w,Se);const Ge=o.convert(w.format,w.colorSpace),Oe=o.convert(w.type);let tt=M(w.internalFormat,Ge,Oe,w.colorSpace,w.isVideoTexture);ye(ae,w);let Ze;const Mt=w.mipmaps,gt=w.isVideoTexture!==!0,Et=He.__version===void 0||ge===!0,$=pe.dataReady,Ne=I(w,Se);if(w.isDepthTexture)tt=_(w.format===Po,w.type),Et&&(gt?t.texStorage2D(i.TEXTURE_2D,1,tt,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,tt,Se.width,Se.height,0,Ge,Oe,null));else if(w.isDataTexture)if(Mt.length>0){gt&&Et&&t.texStorage2D(i.TEXTURE_2D,Ne,tt,Mt[0].width,Mt[0].height);for(let ve=0,Ae=Mt.length;ve<Ae;ve++)Ze=Mt[ve],gt?$&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ze.width,Ze.height,Ge,Oe,Ze.data):t.texImage2D(i.TEXTURE_2D,ve,tt,Ze.width,Ze.height,0,Ge,Oe,Ze.data);w.generateMipmaps=!1}else gt?(Et&&t.texStorage2D(i.TEXTURE_2D,Ne,tt,Se.width,Se.height),$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se.width,Se.height,Ge,Oe,Se.data)):t.texImage2D(i.TEXTURE_2D,0,tt,Se.width,Se.height,0,Ge,Oe,Se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){gt&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,tt,Mt[0].width,Mt[0].height,Se.depth);for(let ve=0,Ae=Mt.length;ve<Ae;ve++)if(Ze=Mt[ve],w.format!==Mi)if(Ge!==null)if(gt){if($)if(w.layerUpdates.size>0){const je=Yd(Ze.width,Ze.height,w.format,w.type);for(const Xe of w.layerUpdates){const j=Ze.data.subarray(Xe*je/Ze.data.BYTES_PER_ELEMENT,(Xe+1)*je/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Xe,Ze.width,Ze.height,1,Ge,j)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Ze.width,Ze.height,Se.depth,Ge,Ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,tt,Ze.width,Ze.height,Se.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,Ze.width,Ze.height,Se.depth,Ge,Oe,Ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,tt,Ze.width,Ze.height,Se.depth,0,Ge,Oe,Ze.data)}else{gt&&Et&&t.texStorage2D(i.TEXTURE_2D,Ne,tt,Mt[0].width,Mt[0].height);for(let ve=0,Ae=Mt.length;ve<Ae;ve++)Ze=Mt[ve],w.format!==Mi?Ge!==null?gt?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,Ze.width,Ze.height,Ge,Ze.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,tt,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?$&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ze.width,Ze.height,Ge,Oe,Ze.data):t.texImage2D(i.TEXTURE_2D,ve,tt,Ze.width,Ze.height,0,Ge,Oe,Ze.data)}else if(w.isDataArrayTexture)if(gt){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,tt,Se.width,Se.height,Se.depth),$)if(w.layerUpdates.size>0){const ve=Yd(Se.width,Se.height,w.format,w.type);for(const Ae of w.layerUpdates){const je=Se.data.subarray(Ae*ve/Se.data.BYTES_PER_ELEMENT,(Ae+1)*ve/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,Se.width,Se.height,1,Ge,Oe,je)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ge,Oe,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,tt,Se.width,Se.height,Se.depth,0,Ge,Oe,Se.data);else if(w.isData3DTexture)gt?(Et&&t.texStorage3D(i.TEXTURE_3D,Ne,tt,Se.width,Se.height,Se.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ge,Oe,Se.data)):t.texImage3D(i.TEXTURE_3D,0,tt,Se.width,Se.height,Se.depth,0,Ge,Oe,Se.data);else if(w.isFramebufferTexture){if(Et)if(gt)t.texStorage2D(i.TEXTURE_2D,Ne,tt,Se.width,Se.height);else{let ve=Se.width,Ae=Se.height;for(let je=0;je<Ne;je++)t.texImage2D(i.TEXTURE_2D,je,tt,ve,Ae,0,Ge,Oe,null),ve>>=1,Ae>>=1}}else if(Mt.length>0){if(gt&&Et){const ve=xe(Mt[0]);t.texStorage2D(i.TEXTURE_2D,Ne,tt,ve.width,ve.height)}for(let ve=0,Ae=Mt.length;ve<Ae;ve++)Ze=Mt[ve],gt?$&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ge,Oe,Ze):t.texImage2D(i.TEXTURE_2D,ve,tt,Ge,Oe,Ze);w.generateMipmaps=!1}else if(gt){if(Et){const ve=xe(Se);t.texStorage2D(i.TEXTURE_2D,Ne,tt,ve.width,ve.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ge,Oe,Se)}else t.texImage2D(i.TEXTURE_2D,0,tt,Ge,Oe,Se);v(w)&&g(ae),He.__version=pe.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function te(L,w,K){if(w.image.length!==6)return;const ae=W(L,w),ge=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);const pe=n.get(ge);if(ge.version!==pe.__version||ae===!0){t.activeTexture(i.TEXTURE0+K);const He=zt.getPrimaries(zt.workingColorSpace),Ee=w.colorSpace===Zs?null:zt.getPrimaries(w.colorSpace),Pe=w.colorSpace===Zs||He===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Qe=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,Ge=[];for(let Ae=0;Ae<6;Ae++)!Qe&&!Se?Ge[Ae]=x(w.image[Ae],!0,s.maxCubemapSize):Ge[Ae]=Se?w.image[Ae].image:w.image[Ae],Ge[Ae]=Te(w,Ge[Ae]);const Oe=Ge[0],tt=o.convert(w.format,w.colorSpace),Ze=o.convert(w.type),Mt=M(w.internalFormat,tt,Ze,w.colorSpace),gt=w.isVideoTexture!==!0,Et=pe.__version===void 0||ae===!0,$=ge.dataReady;let Ne=I(w,Oe);ye(i.TEXTURE_CUBE_MAP,w);let ve;if(Qe){gt&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Mt,Oe.width,Oe.height);for(let Ae=0;Ae<6;Ae++){ve=Ge[Ae].mipmaps;for(let je=0;je<ve.length;je++){const Xe=ve[je];w.format!==Mi?tt!==null?gt?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je,0,0,Xe.width,Xe.height,tt,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je,Mt,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je,0,0,Xe.width,Xe.height,tt,Ze,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je,Mt,Xe.width,Xe.height,0,tt,Ze,Xe.data)}}}else{if(ve=w.mipmaps,gt&&Et){ve.length>0&&Ne++;const Ae=xe(Ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Mt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Se){gt?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Ge[Ae].width,Ge[Ae].height,tt,Ze,Ge[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Mt,Ge[Ae].width,Ge[Ae].height,0,tt,Ze,Ge[Ae].data);for(let je=0;je<ve.length;je++){const j=ve[je].image[Ae].image;gt?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je+1,0,0,j.width,j.height,tt,Ze,j.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je+1,Mt,j.width,j.height,0,tt,Ze,j.data)}}else{gt?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,tt,Ze,Ge[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Mt,tt,Ze,Ge[Ae]);for(let je=0;je<ve.length;je++){const Xe=ve[je];gt?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je+1,0,0,tt,Ze,Xe.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,je+1,Mt,tt,Ze,Xe.image[Ae])}}}v(w)&&g(i.TEXTURE_CUBE_MAP),pe.__version=ge.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ue(L,w,K,ae,ge,pe){const He=o.convert(K.format,K.colorSpace),Ee=o.convert(K.type),Pe=M(K.internalFormat,He,Ee,K.colorSpace),Qe=n.get(w),Se=n.get(K);if(Se.__renderTarget=w,!Qe.__hasExternalTextures){const Ge=Math.max(1,w.width>>pe),Oe=Math.max(1,w.height>>pe);ge===i.TEXTURE_3D||ge===i.TEXTURE_2D_ARRAY?t.texImage3D(ge,pe,Pe,Ge,Oe,w.depth,0,He,Ee,null):t.texImage2D(ge,pe,Pe,Ge,Oe,0,He,Ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ge,Se.__webglTexture,0,se(w)):(ge===i.TEXTURE_2D||ge>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ge,Se.__webglTexture,pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function X(L,w,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){const ae=w.depthTexture,ge=ae&&ae.isDepthTexture?ae.type:null,pe=_(w.stencilBuffer,ge),He=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=se(w);Z(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ee,pe,w.width,w.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ee,pe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pe,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,He,i.RENDERBUFFER,L)}else{const ae=w.textures;for(let ge=0;ge<ae.length;ge++){const pe=ae[ge],He=o.convert(pe.format,pe.colorSpace),Ee=o.convert(pe.type),Pe=M(pe.internalFormat,He,Ee,pe.colorSpace),Qe=se(w);K&&Z(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Pe,w.width,w.height):Z(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qe,Pe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=n.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const ge=ae.__webglTexture,pe=se(w);if(w.depthTexture.format===lr)Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ge,0);else if(w.depthTexture.format===Po)Z(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ge,0);else throw new Error("Unknown depthTexture format")}function De(L){const w=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const ae=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){const ge=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",ge)};ae.addEventListener("dispose",ge),w.__depthDisposeCallback=ge}w.__boundDepthTexture=ae}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");le(w.__webglFramebuffer,L)}else if(K){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),X(w.__webglDepthbuffer[ae],L,!1);else{const ge=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),X(w.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(L,w,K){const ae=n.get(L);w!==void 0&&ue(ae.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&De(L)}function at(L){const w=L.texture,K=n.get(L),ae=n.get(w);L.addEventListener("dispose",T);const ge=L.textures,pe=L.isWebGLCubeRenderTarget===!0,He=ge.length>1;if(He||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,r.memory.textures++),pe){K.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[Ee]=[];for(let Pe=0;Pe<w.mipmaps.length;Pe++)K.__webglFramebuffer[Ee][Pe]=i.createFramebuffer()}else K.__webglFramebuffer[Ee]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)K.__webglFramebuffer[Ee]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(He)for(let Ee=0,Pe=ge.length;Ee<Pe;Ee++){const Qe=n.get(ge[Ee]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&Z(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Ee=0;Ee<ge.length;Ee++){const Pe=ge[Ee];K.__webglColorRenderbuffer[Ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[Ee]);const Qe=o.convert(Pe.format,Pe.colorSpace),Se=o.convert(Pe.type),Ge=M(Pe.internalFormat,Qe,Se,Pe.colorSpace,L.isXRRenderTarget===!0),Oe=se(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,Ge,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,K.__webglColorRenderbuffer[Ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),X(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ye(i.TEXTURE_CUBE_MAP,w);for(let Ee=0;Ee<6;Ee++)if(w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)ue(K.__webglFramebuffer[Ee][Pe],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe);else ue(K.__webglFramebuffer[Ee],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);v(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(He){for(let Ee=0,Pe=ge.length;Ee<Pe;Ee++){const Qe=ge[Ee],Se=n.get(Qe);t.bindTexture(i.TEXTURE_2D,Se.__webglTexture),ye(i.TEXTURE_2D,Qe),ue(K.__webglFramebuffer,L,Qe,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,0),v(Qe)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Ee=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ee,ae.__webglTexture),ye(Ee,w),w.mipmaps&&w.mipmaps.length>0)for(let Pe=0;Pe<w.mipmaps.length;Pe++)ue(K.__webglFramebuffer[Pe],L,w,i.COLOR_ATTACHMENT0,Ee,Pe);else ue(K.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,Ee,0);v(w)&&g(Ee),t.unbindTexture()}L.depthBuffer&&De(L)}function _e(L){const w=L.textures;for(let K=0,ae=w.length;K<ae;K++){const ge=w[K];if(v(ge)){const pe=d(L),He=n.get(ge).__webglTexture;t.bindTexture(pe,He),g(pe),t.unbindTexture()}}}const Q=[],R=[];function fe(L){if(L.samples>0){if(Z(L)===!1){const w=L.textures,K=L.width,ae=L.height;let ge=i.COLOR_BUFFER_BIT;const pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,He=n.get(L),Ee=w.length>1;if(Ee)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,He.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=i.STENCIL_BUFFER_BIT)),Ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);const Qe=n.get(w[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,K,ae,0,0,K,ae,ge,i.NEAREST),l===!0&&(Q.length=0,R.length=0,Q.push(i.COLOR_ATTACHMENT0+Pe),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(pe),R.push(pe),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ee)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,He.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,He.__webglColorRenderbuffer[Pe]);const Qe=n.get(w[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,He.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,He.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function se(L){return Math.min(s.maxSamples,L.samples)}function Z(L){const w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function oe(L){const w=r.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Te(L,w){const K=L.colorSpace,ae=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==li&&K!==Zs&&(zt.getTransfer(K)===en?(ae!==Mi||ge!==hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}function xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=Fe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Z}function RM(i,e){function t(n,s=Zs){let o;const r=zt.getTransfer(s);if(n===hs)return i.UNSIGNED_BYTE;if(n===Yu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$u)return i.UNSIGNED_SHORT_5_5_5_1;if(n===u0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===c0)return i.BYTE;if(n===h0)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===qu)return i.INT;if(n===Ro)return i.UNSIGNED_INT;if(n===Ki)return i.FLOAT;if(n===Si)return i.HALF_FLOAT;if(n===f0)return i.ALPHA;if(n===d0)return i.RGB;if(n===Mi)return i.RGBA;if(n===p0)return i.LUMINANCE;if(n===m0)return i.LUMINANCE_ALPHA;if(n===lr)return i.DEPTH_COMPONENT;if(n===Po)return i.DEPTH_STENCIL;if(n===ju)return i.RED;if(n===Ku)return i.RED_INTEGER;if(n===g0)return i.RG;if(n===Zu)return i.RG_INTEGER;if(n===Ju)return i.RGBA_INTEGER;if(n===Ul||n===Fl||n===zl||n===Ol)if(r===en)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ul)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ol)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ul)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ol)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kh||n===Zh||n===Jh||n===Qh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Kh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eu||n===tu||n===nu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===eu||n===tu)return r===en?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===nu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===iu||n===su||n===ou||n===ru||n===au||n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu||n===gu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===iu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===su)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ou)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ru)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===au)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===du)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===vu||n===xu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Bl)return r===en?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===v0||n===_u||n===Mu||n===yu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Bl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===_u)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class CM extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class yt extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const PM={type:"move"};class lh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,n),g=this._getHandJoint(c,x);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const LM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IM=`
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

}`;class DM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ln,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Qt({vertexShader:LM,fragmentShader:IM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Me(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NM extends Ar{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null;const x=new DM,v=t.getContextAttributes();let g=null,d=null;const M=[],_=[],I=new we;let A=null;const T=new ri;T.viewport=new Xt;const E=new ri;E.viewport=new Xt;const b=[T,E],y=new CM;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let te=M[F];return te===void 0&&(te=new lh,M[F]=te),te.getTargetRaySpace()},this.getControllerGrip=function(F){let te=M[F];return te===void 0&&(te=new lh,M[F]=te),te.getGripSpace()},this.getHand=function(F){let te=M[F];return te===void 0&&(te=new lh,M[F]=te),te.getHandSpace()};function k(F){const te=_.indexOf(F.inputSource);if(te===-1)return;const ue=M[te];ue!==void 0&&(ue.update(F.inputSource,F.frame,c||r),ue.dispatchEvent({type:F.type,data:F.inputSource}))}function H(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",z);for(let F=0;F<M.length;F++){const te=_[F];te!==null&&(_[F]=null,M[F].disconnect(te))}D=null,N=null,x.reset(),e.setRenderTarget(g),p=null,u=null,f=null,s=null,d=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",H),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new di(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:hs,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let te=null,ue=null,X=null;v.depth&&(X=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?Po:lr,ue=v.stencil?Co:Ro);const le={colorFormat:t.RGBA8,depthFormat:X,scaleFactor:o};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(le),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new di(u.textureWidth,u.textureHeight,{format:Mi,type:hs,depthTexture:new of(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),W.setContext(s),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(F){for(let te=0;te<F.removed.length;te++){const ue=F.removed[te],X=_.indexOf(ue);X>=0&&(_[X]=null,M[X].disconnect(ue))}for(let te=0;te<F.added.length;te++){const ue=F.added[te];let X=_.indexOf(ue);if(X===-1){for(let De=0;De<M.length;De++)if(De>=_.length){_.push(ue),X=De;break}else if(_[De]===null){_[De]=ue,X=De;break}if(X===-1)break}const le=M[X];le&&le.connect(ue)}}const U=new C,G=new C;function O(F,te,ue){U.setFromMatrixPosition(te.matrixWorld),G.setFromMatrixPosition(ue.matrixWorld);const X=U.distanceTo(G),le=te.projectionMatrix.elements,De=ue.projectionMatrix.elements,Fe=le[14]/(le[10]-1),at=le[14]/(le[10]+1),_e=(le[9]+1)/le[5],Q=(le[9]-1)/le[5],R=(le[8]-1)/le[0],fe=(De[8]+1)/De[0],se=Fe*R,Z=Fe*fe,oe=X/(-R+fe),Te=oe*-R;if(te.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Te),F.translateZ(oe),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),le[10]===-1)F.projectionMatrix.copy(te.projectionMatrix),F.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const xe=Fe+oe,L=at+oe,w=se-Te,K=Z+(X-Te),ae=_e*at/L*xe,ge=Q*at/L*xe;F.projectionMatrix.makePerspective(w,K,ae,ge,xe,L),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function ne(F,te){te===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(te.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let te=F.near,ue=F.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(ue=x.depthFar)),y.near=E.near=T.near=te,y.far=E.far=T.far=ue,(D!==y.near||N!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,N=y.far),T.layers.mask=F.layers.mask|2,E.layers.mask=F.layers.mask|4,y.layers.mask=T.layers.mask|E.layers.mask;const X=F.parent,le=y.cameras;ne(y,X);for(let De=0;De<le.length;De++)ne(le[De],X);le.length===2?O(y,T,E):y.projectionMatrix.copy(T.projectionMatrix),V(F,y,X)};function V(F,te,ue){ue===null?F.matrix.copy(te.matrixWorld):(F.matrix.copy(ue.matrixWorld),F.matrix.invert(),F.matrix.multiply(te.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(te.projectionMatrix),F.projectionMatrixInverse.copy(te.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=_r*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ee=null;function ye(F,te){if(h=te.getViewerPose(c||r),m=te,h!==null){const ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let X=!1;ue.length!==y.cameras.length&&(y.cameras.length=0,X=!0);for(let De=0;De<ue.length;De++){const Fe=ue[De];let at=null;if(p!==null)at=p.getViewport(Fe);else{const Q=f.getViewSubImage(u,Fe);at=Q.viewport,De===0&&(e.setRenderTargetTextures(d,Q.colorTexture,u.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(d))}let _e=b[De];_e===void 0&&(_e=new ri,_e.layers.enable(De),_e.viewport=new Xt,b[De]=_e),_e.matrix.fromArray(Fe.transform.matrix),_e.matrix.decompose(_e.position,_e.quaternion,_e.scale),_e.projectionMatrix.fromArray(Fe.projectionMatrix),_e.projectionMatrixInverse.copy(_e.projectionMatrix).invert(),_e.viewport.set(at.x,at.y,at.width,at.height),De===0&&(y.matrix.copy(_e.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),X===!0&&y.cameras.push(_e)}const le=s.enabledFeatures;if(le&&le.includes("depth-sensing")){const De=f.getDepthInformation(ue[0]);De&&De.isValid&&De.texture&&x.init(e,De,s.renderState)}}for(let ue=0;ue<M.length;ue++){const X=_[ue],le=M[ue];X!==null&&le!==void 0&&le.update(X,te,c||r)}ee&&ee(F,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const W=new L0;W.setAnimationLoop(ye),this.setAnimationLoop=function(F){ee=F},this.dispose=function(){}}}const go=new Ni,UM=new dt;function FM(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,E0(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,d,M,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(v,g):g.isMeshToonMaterial?(o(v,g),f(v,g)):g.isMeshPhongMaterial?(o(v,g),h(v,g)):g.isMeshStandardMaterial?(o(v,g),u(v,g),g.isMeshPhysicalMaterial&&p(v,g,_)):g.isMeshMatcapMaterial?(o(v,g),m(v,g)):g.isMeshDepthMaterial?o(v,g):g.isMeshDistanceMaterial?(o(v,g),x(v,g)):g.isMeshNormalMaterial?o(v,g):g.isLineBasicMaterial?(r(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?l(v,g,d,M):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===Xn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===Xn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const d=e.get(g),M=d.envMap,_=d.envMapRotation;M&&(v.envMap.value=M,go.copy(_),go.x*=-1,go.y*=-1,go.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(go.y*=-1,go.z*=-1),v.envMapRotation.value.setFromMatrix4(UM.makeRotationFromEuler(go)),v.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function r(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,d,M){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*d,v.scale.value=M*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function f(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function u(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,d){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Xn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=d.texture,v.transmissionSamplerSize.value.set(d.width,d.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function x(v,g){const d=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(d.matrixWorld),v.nearDistance.value=d.shadow.camera.near,v.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zM(i,e,t,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,M){const _=M.program;n.uniformBlockBinding(d,_)}function c(d,M){let _=s[d.id];_===void 0&&(m(d),_=h(d),s[d.id]=_,d.addEventListener("dispose",v));const I=M.program;n.updateUBOMapping(d,I);const A=e.render.frame;o[d.id]!==A&&(u(d),o[d.id]=A)}function h(d){const M=f();d.__bindingPointIndex=M;const _=i.createBuffer(),I=d.__size,A=d.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function f(){for(let d=0;d<a;d++)if(r.indexOf(d)===-1)return r.push(d),d;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(d){const M=s[d.id],_=d.uniforms,I=d.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,T=_.length;A<T;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,y=E.length;b<y;b++){const D=E[b];if(p(D,A,b,I)===!0){const N=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let H=0;for(let z=0;z<k.length;z++){const U=k[z],G=x(U);typeof U=="number"||typeof U=="boolean"?(D.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,N+H,D.__data)):U.isMatrix3?(D.__data[0]=U.elements[0],D.__data[1]=U.elements[1],D.__data[2]=U.elements[2],D.__data[3]=0,D.__data[4]=U.elements[3],D.__data[5]=U.elements[4],D.__data[6]=U.elements[5],D.__data[7]=0,D.__data[8]=U.elements[6],D.__data[9]=U.elements[7],D.__data[10]=U.elements[8],D.__data[11]=0):(U.toArray(D.__data,H),H+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(d,M,_,I){const A=d.value,T=M+"_"+_;if(I[T]===void 0)return typeof A=="number"||typeof A=="boolean"?I[T]=A:I[T]=A.clone(),!0;{const E=I[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return I[T]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function m(d){const M=d.uniforms;let _=0;const I=16;for(let T=0,E=M.length;T<E;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,D=b.length;y<D;y++){const N=b[y],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,z=k.length;H<z;H++){const U=k[H],G=x(U),O=_%I,ne=O%G.boundary,V=O+ne;_+=ne,V!==0&&I-V<G.storage&&(_+=I-V),N.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=G.storage}}}const A=_%I;return A>0&&(_+=I-A),d.__size=_,d.__cache={},this}function x(d){const M={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(M.boundary=4,M.storage=4):d.isVector2?(M.boundary=8,M.storage=8):d.isVector3||d.isColor?(M.boundary=16,M.storage=12):d.isVector4?(M.boundary=16,M.storage=16):d.isMatrix3?(M.boundary=48,M.storage=48):d.isMatrix4?(M.boundary=64,M.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),M}function v(d){const M=d.target;M.removeEventListener("dispose",v);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function g(){for(const d in s)i.deleteBuffer(s[d]);r=[],s={},o={}}return{bind:l,update:c,dispose:g}}class OM{constructor(e={}){const{canvas:t=Cg(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const m=new Uint32Array(4),x=new Int32Array(4);let v=null,g=null;const d=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Wt,this.toneMapping=to,this.toneMappingExposure=1;const _=this;let I=!1,A=0,T=0,E=null,b=-1,y=null;const D=new Xt,N=new Xt;let k=null;const H=new Ue(0);let z=0,U=t.width,G=t.height,O=1,ne=null,V=null;const ee=new Xt(0,0,U,G),ye=new Xt(0,0,U,G);let W=!1;const F=new nf;let te=!1,ue=!1;const X=new dt,le=new dt,De=new C,Fe=new Xt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function Q(){return E===null?O:1}let R=n;function fe(P,J){return t.getContext(P,J)}try{const P={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wu}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),R===null){const J="webgl2";if(R=fe(J,P),R===null)throw fe(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let se,Z,oe,Te,xe,L,w,K,ae,ge,pe,He,Ee,Pe,Qe,Se,Ge,Oe,tt,Ze,Mt,gt,Et,$;function Ne(){se=new G1(R),se.init(),gt=new RM(R,se),Z=new z1(R,se,e,gt),oe=new TM(R,se),Z.reverseDepthBuffer&&u&&oe.buffers.depth.setReversed(!0),Te=new q1(R),xe=new hM,L=new AM(R,se,oe,xe,Z,gt,Te),w=new B1(_),K=new V1(_),ae=new Qg(R),Et=new U1(R,ae),ge=new W1(R,ae,Te,Et),pe=new $1(R,ge,ae,Te),tt=new Y1(R,Z,L),Se=new O1(xe),He=new cM(_,w,K,se,Z,Et,Se),Ee=new FM(_,xe),Pe=new fM,Qe=new xM(se),Oe=new N1(_,w,K,oe,pe,p,l),Ge=new bM(_,pe,Z),$=new zM(R,Te,Z,oe),Ze=new F1(R,se,Te),Mt=new X1(R,se,Te),Te.programs=He.programs,_.capabilities=Z,_.extensions=se,_.properties=xe,_.renderLists=Pe,_.shadowMap=Ge,_.state=oe,_.info=Te}Ne();const ve=new NM(_,R);this.xr=ve,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const P=se.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=se.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(U,G,!1))},this.getSize=function(P){return P.set(U,G)},this.setSize=function(P,J,me=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,G=J,t.width=Math.floor(P*O),t.height=Math.floor(J*O),me===!0&&(t.style.width=P+"px",t.style.height=J+"px"),this.setViewport(0,0,P,J)},this.getDrawingBufferSize=function(P){return P.set(U*O,G*O).floor()},this.setDrawingBufferSize=function(P,J,me){U=P,G=J,O=me,t.width=Math.floor(P*me),t.height=Math.floor(J*me),this.setViewport(0,0,P,J)},this.getCurrentViewport=function(P){return P.copy(D)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,J,me,de){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,J,me,de),oe.viewport(D.copy(ee).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(ye)},this.setScissor=function(P,J,me,de){P.isVector4?ye.set(P.x,P.y,P.z,P.w):ye.set(P,J,me,de),oe.scissor(N.copy(ye).multiplyScalar(O).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(P){oe.setScissorTest(W=P)},this.setOpaqueSort=function(P){ne=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(P=!0,J=!0,me=!0){let de=0;if(P){let ie=!1;if(E!==null){const Be=E.texture.format;ie=Be===Ju||Be===Zu||Be===Ku}if(ie){const Be=E.texture.type,Ye=Be===hs||Be===Ro||Be===xa||Be===Co||Be===Yu||Be===$u,rt=Oe.getClearColor(),st=Oe.getClearAlpha(),_t=rt.r,wt=rt.g,nt=rt.b;Ye?(m[0]=_t,m[1]=wt,m[2]=nt,m[3]=st,R.clearBufferuiv(R.COLOR,0,m)):(x[0]=_t,x[1]=wt,x[2]=nt,x[3]=st,R.clearBufferiv(R.COLOR,0,x))}else de|=R.COLOR_BUFFER_BIT}J&&(de|=R.DEPTH_BUFFER_BIT),me&&(de|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),Pe.dispose(),Qe.dispose(),xe.dispose(),w.dispose(),K.dispose(),pe.dispose(),Et.dispose(),$.dispose(),He.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",lt),ve.removeEventListener("sessionend",Je),pt.stop()};function Ae(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function je(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const P=Te.autoReset,J=Ge.enabled,me=Ge.autoUpdate,de=Ge.needsUpdate,ie=Ge.type;Ne(),Te.autoReset=P,Ge.enabled=J,Ge.autoUpdate=me,Ge.needsUpdate=de,Ge.type=ie}function Xe(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function j(P){const J=P.target;J.removeEventListener("dispose",j),be(J)}function be(P){Ve(P),xe.remove(P)}function Ve(P){const J=xe.get(P).programs;J!==void 0&&(J.forEach(function(me){He.releaseProgram(me)}),P.isShaderMaterial&&He.releaseShaderCache(P))}this.renderBufferDirect=function(P,J,me,de,ie,Be){J===null&&(J=at);const Ye=ie.isMesh&&ie.matrixWorld.determinant()<0,rt=hn(P,J,me,de,ie);oe.setMaterial(de,Ye);let st=me.index,_t=1;if(de.wireframe===!0){if(st=ge.getWireframeAttribute(me),st===void 0)return;_t=2}const wt=me.drawRange,nt=me.attributes.position;let It=wt.start*_t,Zt=(wt.start+wt.count)*_t;Be!==null&&(It=Math.max(It,Be.start*_t),Zt=Math.min(Zt,(Be.start+Be.count)*_t)),st!==null?(It=Math.max(It,0),Zt=Math.min(Zt,st.count)):nt!=null&&(It=Math.max(It,0),Zt=Math.min(Zt,nt.count));const an=Zt-It;if(an<0||an===1/0)return;Et.setup(ie,de,rt,me,st);let Nn,Yt=Ze;if(st!==null&&(Nn=ae.get(st),Yt=Mt,Yt.setIndex(Nn)),ie.isMesh)de.wireframe===!0?(oe.setLineWidth(de.wireframeLinewidth*Q()),Yt.setMode(R.LINES)):Yt.setMode(R.TRIANGLES);else if(ie.isLine){let ct=de.linewidth;ct===void 0&&(ct=1),oe.setLineWidth(ct*Q()),ie.isLineSegments?Yt.setMode(R.LINES):ie.isLineLoop?Yt.setMode(R.LINE_LOOP):Yt.setMode(R.LINE_STRIP)}else ie.isPoints?Yt.setMode(R.POINTS):ie.isSprite&&Yt.setMode(R.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Yt.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Yt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const ct=ie._multiDrawStarts,zi=ie._multiDrawCounts,Bt=ie._multiDrawCount,gi=st?ae.get(st).bytesPerElement:1,Bs=xe.get(de).currentProgram.getUniforms();for(let Qn=0;Qn<Bt;Qn++)Bs.setValue(R,"_gl_DrawID",Qn),Yt.render(ct[Qn]/gi,zi[Qn])}else if(ie.isInstancedMesh)Yt.renderInstances(It,an,ie.count);else if(me.isInstancedBufferGeometry){const ct=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,zi=Math.min(me.instanceCount,ct);Yt.renderInstances(It,an,zi)}else Yt.render(It,an)};function Re(P,J,me){P.transparent===!0&&P.side===gn&&P.forceSinglePass===!1?(P.side=Xn,P.needsUpdate=!0,Mn(P,J,me),P.side=Fs,P.needsUpdate=!0,Mn(P,J,me),P.side=gn):Mn(P,J,me)}this.compile=function(P,J,me=null){me===null&&(me=P),g=Qe.get(me),g.init(J),M.push(g),me.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))}),P!==me&&P.traverseVisible(function(ie){ie.isLight&&ie.layers.test(J.layers)&&(g.pushLight(ie),ie.castShadow&&g.pushShadow(ie))}),g.setupLights();const de=new Set;return P.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Be=ie.material;if(Be)if(Array.isArray(Be))for(let Ye=0;Ye<Be.length;Ye++){const rt=Be[Ye];Re(rt,me,ie),de.add(rt)}else Re(Be,me,ie),de.add(Be)}),M.pop(),g=null,de},this.compileAsync=function(P,J,me=null){const de=this.compile(P,J,me);return new Promise(ie=>{function Be(){if(de.forEach(function(Ye){xe.get(Ye).currentProgram.isReady()&&de.delete(Ye)}),de.size===0){ie(P);return}setTimeout(Be,10)}se.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let qe=null;function it(P){qe&&qe(P)}function lt(){pt.stop()}function Je(){pt.start()}const pt=new L0;pt.setAnimationLoop(it),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(P){qe=P,ve.setAnimationLoop(P),P===null?pt.stop():pt.start()},ve.addEventListener("sessionstart",lt),ve.addEventListener("sessionend",Je),this.render=function(P,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(J),J=ve.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,J,E),g=Qe.get(P,M.length),g.init(J),M.push(g),le.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F.setFromProjectionMatrix(le),ue=this.localClippingEnabled,te=Se.init(this.clippingPlanes,ue),v=Pe.get(P,d.length),v.init(),d.push(v),ve.enabled===!0&&ve.isPresenting===!0){const Be=_.xr.getDepthSensingMesh();Be!==null&&ut(Be,J,-1/0,_.sortObjects)}ut(P,J,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(ne,V),_e=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,_e&&Oe.addToRenderList(v,P),this.info.render.frame++,te===!0&&Se.beginShadows();const me=g.state.shadowsArray;Ge.render(me,P,J),te===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();const de=v.opaque,ie=v.transmissive;if(g.setupLights(),J.isArrayCamera){const Be=J.cameras;if(ie.length>0)for(let Ye=0,rt=Be.length;Ye<rt;Ye++){const st=Be[Ye];ft(de,ie,P,st)}_e&&Oe.render(P);for(let Ye=0,rt=Be.length;Ye<rt;Ye++){const st=Be[Ye];Dt(v,P,st,st.viewport)}}else ie.length>0&&ft(de,ie,P,J),_e&&Oe.render(P),Dt(v,P,J);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(_,P,J),Et.resetDefaultState(),b=-1,y=null,M.pop(),M.length>0?(g=M[M.length-1],te===!0&&Se.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,d.pop(),d.length>0?v=d[d.length-1]:v=null};function ut(P,J,me,de){if(P.visible===!1)return;if(P.layers.test(J.layers)){if(P.isGroup)me=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(J);else if(P.isLight)g.pushLight(P),P.castShadow&&g.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||F.intersectsSprite(P)){de&&Fe.setFromMatrixPosition(P.matrixWorld).applyMatrix4(le);const Ye=pe.update(P),rt=P.material;rt.visible&&v.push(P,Ye,rt,me,Fe.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||F.intersectsObject(P))){const Ye=pe.update(P),rt=P.material;if(de&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Fe.copy(P.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Fe.copy(Ye.boundingSphere.center)),Fe.applyMatrix4(P.matrixWorld).applyMatrix4(le)),Array.isArray(rt)){const st=Ye.groups;for(let _t=0,wt=st.length;_t<wt;_t++){const nt=st[_t],It=rt[nt.materialIndex];It&&It.visible&&v.push(P,Ye,It,me,Fe.z,nt)}}else rt.visible&&v.push(P,Ye,rt,me,Fe.z,null)}}const Be=P.children;for(let Ye=0,rt=Be.length;Ye<rt;Ye++)ut(Be[Ye],J,me,de)}function Dt(P,J,me,de){const ie=P.opaque,Be=P.transmissive,Ye=P.transparent;g.setupLightsView(me),te===!0&&Se.setGlobalState(_.clippingPlanes,me),de&&oe.viewport(D.copy(de)),ie.length>0&&Kt(ie,J,me),Be.length>0&&Kt(Be,J,me),Ye.length>0&&Kt(Ye,J,me),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function ft(P,J,me,de){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[de.id]===void 0&&(g.state.transmissionRenderTarget[de.id]=new di(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Si:hs,minFilter:Rs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));const Be=g.state.transmissionRenderTarget[de.id],Ye=de.viewport||D;Be.setSize(Ye.z,Ye.w);const rt=_.getRenderTarget();_.setRenderTarget(Be),_.getClearColor(H),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),_e&&Oe.render(me);const st=_.toneMapping;_.toneMapping=to;const _t=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),g.setupLightsView(de),te===!0&&Se.setGlobalState(_.clippingPlanes,de),Kt(P,me,de),L.updateMultisampleRenderTarget(Be),L.updateRenderTargetMipmap(Be),se.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let nt=0,It=J.length;nt<It;nt++){const Zt=J[nt],an=Zt.object,Nn=Zt.geometry,Yt=Zt.material,ct=Zt.group;if(Yt.side===gn&&an.layers.test(de.layers)){const zi=Yt.side;Yt.side=Xn,Yt.needsUpdate=!0,un(an,me,de,Nn,Yt,ct),Yt.side=zi,Yt.needsUpdate=!0,wt=!0}}wt===!0&&(L.updateMultisampleRenderTarget(Be),L.updateRenderTargetMipmap(Be))}_.setRenderTarget(rt),_.setClearColor(H,z),_t!==void 0&&(de.viewport=_t),_.toneMapping=st}function Kt(P,J,me){const de=J.isScene===!0?J.overrideMaterial:null;for(let ie=0,Be=P.length;ie<Be;ie++){const Ye=P[ie],rt=Ye.object,st=Ye.geometry,_t=de===null?Ye.material:de,wt=Ye.group;rt.layers.test(me.layers)&&un(rt,J,me,st,_t,wt)}}function un(P,J,me,de,ie,Be){P.onBeforeRender(_,J,me,de,ie,Be),P.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ie.onBeforeRender(_,J,me,de,P,Be),ie.transparent===!0&&ie.side===gn&&ie.forceSinglePass===!1?(ie.side=Xn,ie.needsUpdate=!0,_.renderBufferDirect(me,J,de,ie,P,Be),ie.side=Fs,ie.needsUpdate=!0,_.renderBufferDirect(me,J,de,ie,P,Be),ie.side=gn):_.renderBufferDirect(me,J,de,ie,P,Be),P.onAfterRender(_,J,me,de,ie,Be)}function Mn(P,J,me){J.isScene!==!0&&(J=at);const de=xe.get(P),ie=g.state.lights,Be=g.state.shadowsArray,Ye=ie.state.version,rt=He.getParameters(P,ie.state,Be,J,me),st=He.getProgramCacheKey(rt);let _t=de.programs;de.environment=P.isMeshStandardMaterial?J.environment:null,de.fog=J.fog,de.envMap=(P.isMeshStandardMaterial?K:w).get(P.envMap||de.environment),de.envMapRotation=de.environment!==null&&P.envMap===null?J.environmentRotation:P.envMapRotation,_t===void 0&&(P.addEventListener("dispose",j),_t=new Map,de.programs=_t);let wt=_t.get(st);if(wt!==void 0){if(de.currentProgram===wt&&de.lightsStateVersion===Ye)return Ht(P,rt),wt}else rt.uniforms=He.getUniforms(P),P.onBeforeCompile(rt,_),wt=He.acquireProgram(rt,st),_t.set(st,wt),de.uniforms=rt.uniforms;const nt=de.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(nt.clippingPlanes=Se.uniform),Ht(P,rt),de.needsLights=Hn(P),de.lightsStateVersion=Ye,de.needsLights&&(nt.ambientLightColor.value=ie.state.ambient,nt.lightProbe.value=ie.state.probe,nt.directionalLights.value=ie.state.directional,nt.directionalLightShadows.value=ie.state.directionalShadow,nt.spotLights.value=ie.state.spot,nt.spotLightShadows.value=ie.state.spotShadow,nt.rectAreaLights.value=ie.state.rectArea,nt.ltc_1.value=ie.state.rectAreaLTC1,nt.ltc_2.value=ie.state.rectAreaLTC2,nt.pointLights.value=ie.state.point,nt.pointLightShadows.value=ie.state.pointShadow,nt.hemisphereLights.value=ie.state.hemi,nt.directionalShadowMap.value=ie.state.directionalShadowMap,nt.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,nt.spotShadowMap.value=ie.state.spotShadowMap,nt.spotLightMatrix.value=ie.state.spotLightMatrix,nt.spotLightMap.value=ie.state.spotLightMap,nt.pointShadowMap.value=ie.state.pointShadowMap,nt.pointShadowMatrix.value=ie.state.pointShadowMatrix),de.currentProgram=wt,de.uniformsList=null,wt}function Ft(P){if(P.uniformsList===null){const J=P.currentProgram.getUniforms();P.uniformsList=kl.seqWithValue(J.seq,P.uniforms)}return P.uniformsList}function Ht(P,J){const me=xe.get(P);me.outputColorSpace=J.outputColorSpace,me.batching=J.batching,me.batchingColor=J.batchingColor,me.instancing=J.instancing,me.instancingColor=J.instancingColor,me.instancingMorph=J.instancingMorph,me.skinning=J.skinning,me.morphTargets=J.morphTargets,me.morphNormals=J.morphNormals,me.morphColors=J.morphColors,me.morphTargetsCount=J.morphTargetsCount,me.numClippingPlanes=J.numClippingPlanes,me.numIntersection=J.numClipIntersection,me.vertexAlphas=J.vertexAlphas,me.vertexTangents=J.vertexTangents,me.toneMapping=J.toneMapping}function hn(P,J,me,de,ie){J.isScene!==!0&&(J=at),L.resetTextureUnits();const Be=J.fog,Ye=de.isMeshStandardMaterial?J.environment:null,rt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:li,st=(de.isMeshStandardMaterial?K:w).get(de.envMap||Ye),_t=de.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,wt=!!me.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),nt=!!me.morphAttributes.position,It=!!me.morphAttributes.normal,Zt=!!me.morphAttributes.color;let an=to;de.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(an=_.toneMapping);const Nn=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Yt=Nn!==void 0?Nn.length:0,ct=xe.get(de),zi=g.state.lights;if(te===!0&&(ue===!0||P!==y)){const ce=P===y&&de.id===b;Se.setState(de,P,ce)}let Bt=!1;de.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==zi.state.version||ct.outputColorSpace!==rt||ie.isBatchedMesh&&ct.batching===!1||!ie.isBatchedMesh&&ct.batching===!0||ie.isBatchedMesh&&ct.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&ct.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&ct.instancing===!1||!ie.isInstancedMesh&&ct.instancing===!0||ie.isSkinnedMesh&&ct.skinning===!1||!ie.isSkinnedMesh&&ct.skinning===!0||ie.isInstancedMesh&&ct.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&ct.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&ct.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&ct.instancingMorph===!1&&ie.morphTexture!==null||ct.envMap!==st||de.fog===!0&&ct.fog!==Be||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Se.numPlanes||ct.numIntersection!==Se.numIntersection)||ct.vertexAlphas!==_t||ct.vertexTangents!==wt||ct.morphTargets!==nt||ct.morphNormals!==It||ct.morphColors!==Zt||ct.toneMapping!==an||ct.morphTargetsCount!==Yt)&&(Bt=!0):(Bt=!0,ct.__version=de.version);let gi=ct.currentProgram;Bt===!0&&(gi=Mn(de,J,ie));let Bs=!1,Qn=!1,S=!1;const B=gi.getUniforms(),Y=ct.uniforms;if(oe.useProgram(gi.program)&&(Bs=!0,Qn=!0,S=!0),de.id!==b&&(b=de.id,Qn=!0),Bs||y!==P){oe.buffers.depth.getReversed()?(X.copy(P.projectionMatrix),Lg(X),Ig(X),B.setValue(R,"projectionMatrix",X)):B.setValue(R,"projectionMatrix",P.projectionMatrix),B.setValue(R,"viewMatrix",P.matrixWorldInverse);const he=B.map.cameraPosition;he!==void 0&&he.setValue(R,De.setFromMatrixPosition(P.matrixWorld)),Z.logarithmicDepthBuffer&&B.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&B.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),y!==P&&(y=P,Qn=!0,S=!0)}if(ie.isSkinnedMesh){B.setOptional(R,ie,"bindMatrix"),B.setOptional(R,ie,"bindMatrixInverse");const ce=ie.skeleton;ce&&(ce.boneTexture===null&&ce.computeBoneTexture(),B.setValue(R,"boneTexture",ce.boneTexture,L))}ie.isBatchedMesh&&(B.setOptional(R,ie,"batchingTexture"),B.setValue(R,"batchingTexture",ie._matricesTexture,L),B.setOptional(R,ie,"batchingIdTexture"),B.setValue(R,"batchingIdTexture",ie._indirectTexture,L),B.setOptional(R,ie,"batchingColorTexture"),ie._colorsTexture!==null&&B.setValue(R,"batchingColorTexture",ie._colorsTexture,L));const q=me.morphAttributes;if((q.position!==void 0||q.normal!==void 0||q.color!==void 0)&&tt.update(ie,me,gi),(Qn||ct.receiveShadow!==ie.receiveShadow)&&(ct.receiveShadow=ie.receiveShadow,B.setValue(R,"receiveShadow",ie.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Y.envMap.value=st,Y.flipEnvMap.value=st.isCubeTexture&&st.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&J.environment!==null&&(Y.envMapIntensity.value=J.environmentIntensity),Qn&&(B.setValue(R,"toneMappingExposure",_.toneMappingExposure),ct.needsLights&&Os(Y,S),Be&&de.fog===!0&&Ee.refreshFogUniforms(Y,Be),Ee.refreshMaterialUniforms(Y,de,O,G,g.state.transmissionRenderTarget[P.id]),kl.upload(R,Ft(ct),Y,L)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(kl.upload(R,Ft(ct),Y,L),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&B.setValue(R,"center",ie.center),B.setValue(R,"modelViewMatrix",ie.modelViewMatrix),B.setValue(R,"normalMatrix",ie.normalMatrix),B.setValue(R,"modelMatrix",ie.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){const ce=de.uniformsGroups;for(let he=0,Le=ce.length;he<Le;he++){const We=ce[he];$.update(We,gi),$.bind(We,gi)}}return gi}function Os(P,J){P.ambientLightColor.needsUpdate=J,P.lightProbe.needsUpdate=J,P.directionalLights.needsUpdate=J,P.directionalLightShadows.needsUpdate=J,P.pointLights.needsUpdate=J,P.pointLightShadows.needsUpdate=J,P.spotLights.needsUpdate=J,P.spotLightShadows.needsUpdate=J,P.rectAreaLights.needsUpdate=J,P.hemisphereLights.needsUpdate=J}function Hn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,J,me){xe.get(P.texture).__webglTexture=J,xe.get(P.depthTexture).__webglTexture=me;const de=xe.get(P);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=me===void 0,de.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(P,J){const me=xe.get(P);me.__webglFramebuffer=J,me.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(P,J=0,me=0){E=P,A=J,T=me;let de=!0,ie=null,Be=!1,Ye=!1;if(P){const st=xe.get(P);if(st.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(R.FRAMEBUFFER,null),de=!1;else if(st.__webglFramebuffer===void 0)L.setupRenderTarget(P);else if(st.__hasExternalTextures)L.rebindTextures(P,xe.get(P.texture).__webglTexture,xe.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const nt=P.depthTexture;if(st.__boundDepthTexture!==nt){if(nt!==null&&xe.has(nt)&&(P.width!==nt.image.width||P.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(P)}}const _t=P.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(Ye=!0);const wt=xe.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(wt[J])?ie=wt[J][me]:ie=wt[J],Be=!0):P.samples>0&&L.useMultisampledRTT(P)===!1?ie=xe.get(P).__webglMultisampledFramebuffer:Array.isArray(wt)?ie=wt[me]:ie=wt,D.copy(P.viewport),N.copy(P.scissor),k=P.scissorTest}else D.copy(ee).multiplyScalar(O).floor(),N.copy(ye).multiplyScalar(O).floor(),k=W;if(oe.bindFramebuffer(R.FRAMEBUFFER,ie)&&de&&oe.drawBuffers(P,ie),oe.viewport(D),oe.scissor(N),oe.setScissorTest(k),Be){const st=xe.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,st.__webglTexture,me)}else if(Ye){const st=xe.get(P.texture),_t=J||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,st.__webglTexture,me||0,_t)}b=-1},this.readRenderTargetPixels=function(P,J,me,de,ie,Be,Ye){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let rt=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ye!==void 0&&(rt=rt[Ye]),rt){oe.bindFramebuffer(R.FRAMEBUFFER,rt);try{const st=P.texture,_t=st.format,wt=st.type;if(!Z.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Z.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=P.width-de&&me>=0&&me<=P.height-ie&&R.readPixels(J,me,de,ie,gt.convert(_t),gt.convert(wt),Be)}finally{const st=E!==null?xe.get(E).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,st)}}},this.readRenderTargetPixelsAsync=async function(P,J,me,de,ie,Be,Ye){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let rt=xe.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ye!==void 0&&(rt=rt[Ye]),rt){const st=P.texture,_t=st.format,wt=st.type;if(!Z.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Z.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=P.width-de&&me>=0&&me<=P.height-ie){oe.bindFramebuffer(R.FRAMEBUFFER,rt);const nt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.bufferData(R.PIXEL_PACK_BUFFER,Be.byteLength,R.STREAM_READ),R.readPixels(J,me,de,ie,gt.convert(_t),gt.convert(wt),0);const It=E!==null?xe.get(E).__webglFramebuffer:null;oe.bindFramebuffer(R.FRAMEBUFFER,It);const Zt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Pg(R,Zt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,nt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Be),R.deleteBuffer(nt),R.deleteSync(Zt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(P,J=null,me=0){P.isTexture!==!0&&(ea("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,P=arguments[1]);const de=Math.pow(2,-me),ie=Math.floor(P.image.width*de),Be=Math.floor(P.image.height*de),Ye=J!==null?J.x:0,rt=J!==null?J.y:0;L.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,me,0,0,Ye,rt,ie,Be),oe.unbindTexture()},this.copyTextureToTexture=function(P,J,me=null,de=null,ie=0){P.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,P=arguments[1],J=arguments[2],ie=arguments[3]||0,me=null);let Be,Ye,rt,st,_t,wt,nt,It,Zt;const an=P.isCompressedTexture?P.mipmaps[ie]:P.image;me!==null?(Be=me.max.x-me.min.x,Ye=me.max.y-me.min.y,rt=me.isBox3?me.max.z-me.min.z:1,st=me.min.x,_t=me.min.y,wt=me.isBox3?me.min.z:0):(Be=an.width,Ye=an.height,rt=an.depth||1,st=0,_t=0,wt=0),de!==null?(nt=de.x,It=de.y,Zt=de.z):(nt=0,It=0,Zt=0);const Nn=gt.convert(J.format),Yt=gt.convert(J.type);let ct;J.isData3DTexture?(L.setTexture3D(J,0),ct=R.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(L.setTexture2DArray(J,0),ct=R.TEXTURE_2D_ARRAY):(L.setTexture2D(J,0),ct=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,J.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,J.unpackAlignment);const zi=R.getParameter(R.UNPACK_ROW_LENGTH),Bt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),gi=R.getParameter(R.UNPACK_SKIP_PIXELS),Bs=R.getParameter(R.UNPACK_SKIP_ROWS),Qn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,an.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,an.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,st),R.pixelStorei(R.UNPACK_SKIP_ROWS,_t),R.pixelStorei(R.UNPACK_SKIP_IMAGES,wt);const S=P.isDataArrayTexture||P.isData3DTexture,B=J.isDataArrayTexture||J.isData3DTexture;if(P.isRenderTargetTexture||P.isDepthTexture){const Y=xe.get(P),q=xe.get(J),ce=xe.get(Y.__renderTarget),he=xe.get(q.__renderTarget);oe.bindFramebuffer(R.READ_FRAMEBUFFER,ce.__webglFramebuffer),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Le=0;Le<rt;Le++)S&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(P).__webglTexture,ie,wt+Le),P.isDepthTexture?(B&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xe.get(J).__webglTexture,ie,Zt+Le),R.blitFramebuffer(st,_t,Be,Ye,nt,It,Be,Ye,R.DEPTH_BUFFER_BIT,R.NEAREST)):B?R.copyTexSubImage3D(ct,ie,nt,It,Zt+Le,st,_t,Be,Ye):R.copyTexSubImage2D(ct,ie,nt,It,Zt+Le,st,_t,Be,Ye);oe.bindFramebuffer(R.READ_FRAMEBUFFER,null),oe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else B?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(ct,ie,nt,It,Zt,Be,Ye,rt,Nn,Yt,an.data):J.isCompressedArrayTexture?R.compressedTexSubImage3D(ct,ie,nt,It,Zt,Be,Ye,rt,Nn,an.data):R.texSubImage3D(ct,ie,nt,It,Zt,Be,Ye,rt,Nn,Yt,an):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ie,nt,It,Be,Ye,Nn,Yt,an.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ie,nt,It,an.width,an.height,Nn,an.data):R.texSubImage2D(R.TEXTURE_2D,ie,nt,It,Be,Ye,Nn,Yt,an);R.pixelStorei(R.UNPACK_ROW_LENGTH,zi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,gi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Bs),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qn),ie===0&&J.generateMipmaps&&R.generateMipmap(ct),oe.unbindTexture()},this.copyTextureToTexture3D=function(P,J,me=null,de=null,ie=0){return P.isTexture!==!0&&(ea("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,de=arguments[1]||null,P=arguments[2],J=arguments[3],ie=arguments[4]||0),ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,J,me,de,ie)},this.initRenderTarget=function(P){xe.get(P).__webglFramebuffer===void 0&&L.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?L.setTextureCube(P,0):P.isData3DTexture?L.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?L.setTexture2DArray(P,0):L.setTexture2D(P,0),oe.unbindTexture()},this.resetState=function(){A=0,T=0,E=null,oe.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}class rf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new rf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class F0 extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class z0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ii=new C;class Sa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=$i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=$i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=$i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=$i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=$i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),s=tn(s,this.array),o=tn(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Sa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ia extends Ii{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ko;const Br=new C,Zo=new C,Jo=new C,Qo=new we,kr=new we,O0=new dt,ol=new C,Hr=new C,rl=new C,$d=new we,ch=new we,jd=new we;class dc extends ln{constructor(e=new Ia){if(super(),this.isSprite=!0,this.type="Sprite",Ko===void 0){Ko=new qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new z0(t,5);Ko.setIndex([0,1,2,0,2,3]),Ko.setAttribute("position",new Sa(n,3,0,!1)),Ko.setAttribute("uv",new Sa(n,2,3,!1))}this.geometry=Ko,this.material=e,this.center=new we(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zo.setFromMatrixScale(this.matrixWorld),O0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Jo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zo.multiplyScalar(-Jo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;al(ol.set(-.5,-.5,0),Jo,r,Zo,s,o),al(Hr.set(.5,-.5,0),Jo,r,Zo,s,o),al(rl.set(.5,.5,0),Jo,r,Zo,s,o),$d.set(0,0),ch.set(1,0),jd.set(1,1);let a=e.ray.intersectTriangle(ol,Hr,rl,!1,Br);if(a===null&&(al(Hr.set(-.5,.5,0),Jo,r,Zo,s,o),ch.set(0,1),a=e.ray.intersectTriangle(ol,rl,Hr,!1,Br),a===null))return;const l=e.ray.origin.distanceTo(Br);l<e.near||l>e.far||t.push({distance:l,point:Br.clone(),uv:Pi.getInterpolation(Br,ol,Hr,rl,$d,ch,jd,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function al(i,e,t,n,s,o){Qo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(kr.x=o*Qo.x-s*Qo.y,kr.y=s*Qo.x+o*Qo.y):kr.copy(Qo),i.copy(e),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(O0)}const ll=new C,Kd=new C;class BM extends ln{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,s=t.length;n<s;n++){const o=t[n];this.addLevel(o.object.clone(),o.distance,o.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const s=this.levels;let o;for(o=0;o<s.length&&!(t<s[o].distance);o++);return s.splice(o,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let o=t[n].distance;if(t[n].object.visible&&(o-=o*t[n].hysteresis),e<o)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){ll.setFromMatrixPosition(this.matrixWorld);const s=e.ray.origin.distanceTo(ll);this.getObjectForDistance(s).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){ll.setFromMatrixPosition(e.matrixWorld),Kd.setFromMatrixPosition(this.matrixWorld);const n=ll.distanceTo(Kd)/e.zoom;t[0].object.visible=!0;let s,o;for(s=1,o=t.length;s<o;s++){let r=t[s].distance;if(t[s].object.visible&&(r-=r*t[s].hysteresis),n>=r)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<o;s++)t[s].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let s=0,o=n.length;s<o;s++){const r=n[s];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}}const Zd=new C,Jd=new Xt,Qd=new Xt,kM=new C,ep=new dt,cl=new C,hh=new ds,tp=new dt,uh=new La;class HM extends Me{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Zf,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new fs),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cl),this.boundingBox.expandByPoint(cl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ds),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,cl),this.boundingSphere.expandByPoint(cl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hh.copy(this.boundingSphere),hh.applyMatrix4(s),e.ray.intersectsSphere(hh)!==!1&&(tp.copy(s).invert(),uh.copy(e.ray).applyMatrix4(tp),!(this.boundingBox!==null&&uh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,uh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Zf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===eg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Jd.fromBufferAttribute(s.attributes.skinIndex,e),Qd.fromBufferAttribute(s.attributes.skinWeight,e),Zd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){const r=Qd.getComponent(o);if(r!==0){const a=Jd.getComponent(o);ep.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(kM.copy(Zd).applyMatrix4(ep),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class B0 extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}}class pc extends Ln{constructor(e=null,t=1,n=1,s,o,r,a,l,c=qn,h=qn,f,u){super(null,r,a,l,c,h,s,o,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const np=new dt,VM=new dt;class af{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){const a=e[o]?e[o].matrixWorld:VM;np.multiplyMatrices(a,t[o]),np.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new af(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new pc(t,e,e,Mi,Ki);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const o=e.bones[n];let r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new B0),this.bones.push(r),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){const r=t[s];e.bones.push(r.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Eu extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const er=new dt,ip=new dt,hl=[],sp=new fs,GM=new dt,Vr=new Me,Gr=new ds;class os extends Me{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,GM)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),sp.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(sp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Gr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Gr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),e.ray.intersectsSphere(Gr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,er),ip.multiplyMatrices(n,er),Vr.matrixWorld=ip,Vr.raycast(e,hl);for(let r=0,a=hl.length;r<a;r++){const l=hl[r];l.instanceId=o,l.object=this,t.push(l)}hl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Eu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pc(new Float32Array(s*this.count),s,this.count,ju,Ki));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class mc extends Ii{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $l=new C,jl=new C,op=new dt,Wr=new La,ul=new ds,fh=new C,rp=new C;class lf extends ln{constructor(e=new qt,t=new mc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)$l.fromBufferAttribute(t,s-1),jl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$l.distanceTo(jl);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(s),ul.radius+=o,e.ray.intersectsSphere(ul)===!1)return;op.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(op);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const p=Math.max(0,r.start),m=Math.min(h.count,r.start+r.count);for(let x=p,v=m-1;x<v;x+=c){const g=h.getX(x),d=h.getX(x+1),M=fl(this,e,Wr,l,g,d);M&&t.push(M)}if(this.isLineLoop){const x=h.getX(m-1),v=h.getX(p),g=fl(this,e,Wr,l,x,v);g&&t.push(g)}}else{const p=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let x=p,v=m-1;x<v;x+=c){const g=fl(this,e,Wr,l,x,x+1);g&&t.push(g)}if(this.isLineLoop){const x=fl(this,e,Wr,l,m-1,p);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function fl(i,e,t,n,s,o){const r=i.geometry.attributes.position;if($l.fromBufferAttribute(r,s),jl.fromBufferAttribute(r,o),t.distanceSqToSegment($l,jl,fh,rp)>n)return;fh.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(fh);if(!(l<e.near||l>e.far))return{distance:l,point:rp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const ap=new C,lp=new C;class cf extends lf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)ap.fromBufferAttribute(t,s),lp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ap.distanceTo(lp);e.setAttribute("lineDistance",new xt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class WM extends lf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class hf extends Ii{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const cp=new dt,Au=new La,dl=new ds,pl=new C;class Cr extends ln{constructor(e=new qt,t=new hf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(s),dl.radius+=o,e.ray.intersectsSphere(dl)===!1)return;cp.copy(s).invert(),Au.copy(e.ray).applyMatrix4(cp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let m=u,x=p;m<x;m++){const v=c.getX(m);pl.fromBufferAttribute(f,v),hp(pl,v,l,s,e,t,this)}}else{const u=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let m=u,x=p;m<x;m++)pl.fromBufferAttribute(f,m),hp(pl,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function hp(i,e,t,n,s,o,r){const a=Au.distanceSqToPoint(i);if(a<t){const l=new C;Au.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class xn extends Ln{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,p=(r-h)/u;return(s+p)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new we:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,s=[],o=[],r=[],a=new C,l=new dt;for(let p=0;p<=e;p++){const m=p/e;s[p]=this.getTangentAt(m,new C)}o[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=e;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Rn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,m))}r[p].crossVectors(s[p],o[p])}if(t===!0){let p=Math.acos(Rn(o[0].dot(o[e]),-1,1));p/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(p=-p);for(let m=1;m<=e;m++)o[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),r[m].crossVectors(s[m],o[m])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class uf extends ps{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){const n=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*f+this.aX,c=u*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class XM extends uf{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ff(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,p*=h,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return i+e*o+t*r+n*a}}}const ml=new C,dh=new ff,ph=new ff,mh=new ff;class Zi extends ps{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){const n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(ml.subVectors(s[0],s[1]).add(s[0]),c=ml);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(ml.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=ml),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),v<1e-4&&(v=x),dh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,x,v),ph.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,x,v),mh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,x,v)}else this.curveType==="catmullrom"&&(dh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),ph.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),mh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(dh.calc(l),ph.calc(l),mh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function up(i,e,t,n,s){const o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function qM(i,e){const t=1-i;return t*t*e}function YM(i,e){return 2*(1-i)*i*e}function $M(i,e){return i*i*e}function ua(i,e,t,n){return qM(i,e)+YM(i,t)+$M(i,n)}function jM(i,e){const t=1-i;return t*t*t*e}function KM(i,e){const t=1-i;return 3*t*t*i*e}function ZM(i,e){return 3*(1-i)*i*i*e}function JM(i,e){return i*i*i*e}function fa(i,e,t,n,s){return jM(i,e)+KM(i,t)+ZM(i,n)+JM(i,s)}class k0 extends ps{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fa(e,s.x,o.x,r.x,a.x),fa(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class QM extends ps{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(fa(e,s.x,o.x,r.x,a.x),fa(e,s.y,o.y,r.y,a.y),fa(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class H0 extends ps{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ey extends ps{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class V0 extends ps{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ua(e,s.x,o.x,r.x),ua(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class G0 extends ps{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(ua(e,s.x,o.x,r.x),ua(e,s.y,o.y,r.y),ua(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class W0 extends ps{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){const n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(up(a,l.x,c.x,h.x,f.x),up(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new we().fromArray(s))}return this}}var Kl=Object.freeze({__proto__:null,ArcCurve:XM,CatmullRomCurve3:Zi,CubicBezierCurve:k0,CubicBezierCurve3:QM,EllipseCurve:uf,LineCurve:H0,LineCurve3:ey,QuadraticBezierCurve:V0,QuadraticBezierCurve3:G0,SplineCurve:W0});class ty extends ps{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new Kl[s.type]().fromJSON(s))}return this}}class Ru extends ty{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new H0(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const o=new V0(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){const a=new k0(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new W0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,o,r,a,l),this}absellipse(e,t,n,s,o,r,a,l){const c=new uf(e,t,n,s,o,r,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class df extends qt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Rn(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/t,f=new C,u=new we,p=new C,m=new C,x=new C;let v=0,g=0;for(let d=0;d<=e.length-1;d++)switch(d){case 0:v=e[d+1].x-e[d].x,g=e[d+1].y-e[d].y,p.x=g*1,p.y=-v,p.z=g*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[d+1].x-e[d].x,g=e[d+1].y-e[d].y,p.x=g*1,p.y=-v,p.z=g*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let d=0;d<=t;d++){const M=n+d*h*s,_=Math.sin(M),I=Math.cos(M);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*_,f.y=e[A].y,f.z=e[A].x*I,r.push(f.x,f.y,f.z),u.x=d/t,u.y=A/(e.length-1),a.push(u.x,u.y);const T=l[3*A+0]*_,E=l[3*A+1],b=l[3*A+0]*I;c.push(T,E,b)}}for(let d=0;d<t;d++)for(let M=0;M<e.length-1;M++){const _=M+d*e.length,I=_,A=_+e.length,T=_+e.length+1,E=_+1;o.push(I,A,E),o.push(T,E,A)}this.setIndex(o),this.setAttribute("position",new xt(r,3)),this.setAttribute("uv",new xt(a,2)),this.setAttribute("normal",new xt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new df(e.points,e.segments,e.phiStart,e.phiLength)}}class us extends df{constructor(e=1,t=1,n=4,s=8){const o=new Ru;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new us(e.radius,e.length,e.capSegments,e.radialSegments)}}class gc extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new C,h=new we;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new xt(r,3)),this.setAttribute("normal",new xt(a,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class vn extends qt{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],u=[],p=[];let m=0;const x=[],v=n/2;let g=0;d(),r===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(p,2));function d(){const _=new C,I=new C;let A=0;const T=(t-e)/n;for(let E=0;E<=o;E++){const b=[],y=E/o,D=y*(t-e)+e;for(let N=0;N<=s;N++){const k=N/s,H=k*l+a,z=Math.sin(H),U=Math.cos(H);I.x=D*z,I.y=-y*n+v,I.z=D*U,f.push(I.x,I.y,I.z),_.set(z,T,U).normalize(),u.push(_.x,_.y,_.z),p.push(k,1-y),b.push(m++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<o;b++){const y=x[b][E],D=x[b+1][E],N=x[b+1][E+1],k=x[b][E+1];(e>0||b!==0)&&(h.push(y,D,k),A+=3),(t>0||b!==o-1)&&(h.push(D,N,k),A+=3)}c.addGroup(g,A,0),g+=A}function M(_){const I=m,A=new we,T=new C;let E=0;const b=_===!0?e:t,y=_===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,v*y,0),u.push(0,y,0),p.push(.5,.5),m++;const D=m;for(let N=0;N<=s;N++){const H=N/s*l+a,z=Math.cos(H),U=Math.sin(H);T.x=b*U,T.y=v*y,T.z=b*z,f.push(T.x,T.y,T.z),u.push(0,y,0),A.x=z*.5+.5,A.y=U*.5*y+.5,p.push(A.x,A.y),m++}for(let N=0;N<s;N++){const k=I+N,H=D+N;_===!0?h.push(H,H+1,k):h.push(H+1,H,k),E+=3}c.addGroup(g,E,_===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Io extends vn{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Io(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pf extends qt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(o.slice(),3)),this.setAttribute("uv",new xt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(d){const M=new C,_=new C,I=new C;for(let A=0;A<t.length;A+=3)p(t[A+0],M),p(t[A+1],_),p(t[A+2],I),l(M,_,I,d)}function l(d,M,_,I){const A=I+1,T=[];for(let E=0;E<=A;E++){T[E]=[];const b=d.clone().lerp(_,E/A),y=M.clone().lerp(_,E/A),D=A-E;for(let N=0;N<=D;N++)N===0&&E===A?T[E][N]=b:T[E][N]=b.clone().lerp(y,N/D)}for(let E=0;E<A;E++)for(let b=0;b<2*(A-E)-1;b++){const y=Math.floor(b/2);b%2===0?(u(T[E][y+1]),u(T[E+1][y]),u(T[E][y])):(u(T[E][y+1]),u(T[E+1][y+1]),u(T[E+1][y]))}}function c(d){const M=new C;for(let _=0;_<o.length;_+=3)M.x=o[_+0],M.y=o[_+1],M.z=o[_+2],M.normalize().multiplyScalar(d),o[_+0]=M.x,o[_+1]=M.y,o[_+2]=M.z}function h(){const d=new C;for(let M=0;M<o.length;M+=3){d.x=o[M+0],d.y=o[M+1],d.z=o[M+2];const _=v(d)/2/Math.PI+.5,I=g(d)/Math.PI+.5;r.push(_,1-I)}m(),f()}function f(){for(let d=0;d<r.length;d+=6){const M=r[d+0],_=r[d+2],I=r[d+4],A=Math.max(M,_,I),T=Math.min(M,_,I);A>.9&&T<.1&&(M<.2&&(r[d+0]+=1),_<.2&&(r[d+2]+=1),I<.2&&(r[d+4]+=1))}}function u(d){o.push(d.x,d.y,d.z)}function p(d,M){const _=d*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function m(){const d=new C,M=new C,_=new C,I=new C,A=new we,T=new we,E=new we;for(let b=0,y=0;b<o.length;b+=9,y+=6){d.set(o[b+0],o[b+1],o[b+2]),M.set(o[b+3],o[b+4],o[b+5]),_.set(o[b+6],o[b+7],o[b+8]),A.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),E.set(r[y+4],r[y+5]),I.copy(d).add(M).add(_).divideScalar(3);const D=v(I);x(A,y+0,d,D),x(T,y+2,M,D),x(E,y+4,_,D)}}function x(d,M,_,I){I<0&&d.x===1&&(r[M]=d.x-1),_.x===0&&_.z===0&&(r[M]=I/2/Math.PI+.5)}function v(d){return Math.atan2(d.z,-d.x)}function g(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pf(e.vertices,e.indices,e.radius,e.details)}}class Ps extends Ru{constructor(e){super(e),this.uuid=Li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new Ru().fromJSON(s))}return this}}const ny={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let o=X0(i,0,s,t,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,f,u,p;if(n&&(o=ay(i,e,o,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let m=t;m<s;m+=t)f=i[m],u=i[m+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return ba(o,r,t,a,l,p,0),r}};function X0(i,e,t,n,s){let o,r;if(s===xy(i,e,t,n)>0)for(o=e;o<t;o+=n)r=fp(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=fp(o,i[o],i[o+1],r);return r&&vc(r,r.next)&&(Ta(r),r=r.next),r}function Lo(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vc(t,t.next)||pn(t.prev,t,t.next)===0)){if(Ta(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ba(i,e,t,n,s,o,r){if(!i)return;!r&&o&&fy(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?sy(i,n,s,o):iy(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ta(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=oy(Lo(i),e,t),ba(i,e,t,n,s,o,2)):r===2&&ry(i,e,t,n,s,o):ba(Lo(i),e,t,n,s,o,1);break}}}function iy(i){const e=i.prev,t=i,n=i.next;if(pn(e,t,n)>=0)return!1;const s=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c;let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=p&&sr(s,a,o,l,r,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function sy(i,e,t,n){const s=i.prev,o=i,r=i.next;if(pn(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,f=o.y,u=r.y,p=a<l?a<c?a:c:l<c?l:c,m=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,v=h>f?h>u?h:u:f>u?f:u,g=Cu(p,m,e,t,n),d=Cu(x,v,e,t,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=g&&_&&_.z<=d;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=v&&M!==s&&M!==r&&sr(a,h,l,f,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=m&&_.y<=v&&_!==s&&_!==r&&sr(a,h,l,f,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=v&&M!==s&&M!==r&&sr(a,h,l,f,c,u,M.x,M.y)&&pn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=d;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=v&&_!==s&&_!==r&&sr(a,h,l,f,c,u,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function oy(i,e,t){let n=i;do{const s=n.prev,o=n.next.next;!vc(s,o)&&q0(s,n,n.next,o)&&wa(s,o)&&wa(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Ta(n),Ta(n.next),n=i=o),n=n.next}while(n!==i);return Lo(n)}function ry(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&my(r,a)){let l=Y0(r,a);r=Lo(r,r.next),l=Lo(l,l.next),ba(r,e,t,n,s,o,0),ba(l,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function ay(i,e,t,n){const s=[];let o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:i.length,c=X0(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(py(c));for(s.sort(ly),o=0;o<s.length;o++)t=cy(s[o],t);return t}function ly(i,e){return i.x-e.x}function cy(i,e){const t=hy(i,e);if(!t)return e;const n=Y0(t,i);return Lo(n,n.next),Lo(t,t.next)}function hy(i,e){let t=e,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,f;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&sr(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),wa(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&uy(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function uy(i,e){return pn(i.prev,i,e.prev)<0&&pn(e.next,i,i.next)<0}function fy(i,e,t,n){let s=i;do s.z===0&&(s.z=Cu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dy(s)}function dy(i){let e,t,n,s,o,r,a,l,c=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,c*=2}while(r>1);return i}function Cu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function py(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sr(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function my(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!gy(i,e)&&(wa(i,e)&&wa(e,i)&&vy(i,e)&&(pn(i.prev,i,e.prev)||pn(i,e.prev,e))||vc(i,e)&&pn(i.prev,i,i.next)>0&&pn(e.prev,e,e.next)>0)}function pn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vc(i,e){return i.x===e.x&&i.y===e.y}function q0(i,e,t,n){const s=vl(pn(i,e,t)),o=vl(pn(i,e,n)),r=vl(pn(t,n,i)),a=vl(pn(t,n,e));return!!(s!==o&&r!==a||s===0&&gl(i,t,e)||o===0&&gl(i,n,e)||r===0&&gl(t,i,n)||a===0&&gl(t,e,n))}function gl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vl(i){return i>0?1:i<0?-1:0}function gy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&q0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return pn(i.prev,i,i.next)<0?pn(i,e,i.next)>=0&&pn(i,i.prev,e)>=0:pn(i,e,i.prev)<0||pn(i,i.next,e)<0}function vy(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Y0(i,e){const t=new Pu(i.i,i.x,i.y),n=new Pu(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function fp(i,e,t,n){const s=new Pu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ta(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function xy(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class no{static area(e){const t=e.length;let n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return no.area(e)<0}static triangulateShape(e,t){const n=[],s=[],o=[];dp(e),pp(n,e);let r=e.length;t.forEach(dp);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,pp(n,t[l]);const a=ny.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function dp(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function pp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class yr extends qt{constructor(e=new Ps([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new xt(s,3)),this.setAttribute("uv",new xt(o,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,d=t.UVGenerator!==void 0?t.UVGenerator:_y;let M,_=!1,I,A,T,E;g&&(M=g.getSpacedPoints(h),_=!0,u=!1,I=g.computeFrenetFrames(h,!1),A=new C,T=new C,E=new C),u||(v=0,p=0,m=0,x=0);const b=a.extractPoints(c);let y=b.shape;const D=b.holes;if(!no.isClockWise(y)){y=y.reverse();for(let _e=0,Q=D.length;_e<Q;_e++){const R=D[_e];no.isClockWise(R)&&(D[_e]=R.reverse())}}const k=no.triangulateShape(y,D),H=y;for(let _e=0,Q=D.length;_e<Q;_e++){const R=D[_e];y=y.concat(R)}function z(_e,Q,R){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Q,R)}const U=y.length,G=k.length;function O(_e,Q,R){let fe,se,Z;const oe=_e.x-Q.x,Te=_e.y-Q.y,xe=R.x-_e.x,L=R.y-_e.y,w=oe*oe+Te*Te,K=oe*L-Te*xe;if(Math.abs(K)>Number.EPSILON){const ae=Math.sqrt(w),ge=Math.sqrt(xe*xe+L*L),pe=Q.x-Te/ae,He=Q.y+oe/ae,Ee=R.x-L/ge,Pe=R.y+xe/ge,Qe=((Ee-pe)*L-(Pe-He)*xe)/(oe*L-Te*xe);fe=pe+oe*Qe-_e.x,se=He+Te*Qe-_e.y;const Se=fe*fe+se*se;if(Se<=2)return new we(fe,se);Z=Math.sqrt(Se/2)}else{let ae=!1;oe>Number.EPSILON?xe>Number.EPSILON&&(ae=!0):oe<-Number.EPSILON?xe<-Number.EPSILON&&(ae=!0):Math.sign(Te)===Math.sign(L)&&(ae=!0),ae?(fe=-Te,se=oe,Z=Math.sqrt(w)):(fe=oe,se=Te,Z=Math.sqrt(w/2))}return new we(fe/Z,se/Z)}const ne=[];for(let _e=0,Q=H.length,R=Q-1,fe=_e+1;_e<Q;_e++,R++,fe++)R===Q&&(R=0),fe===Q&&(fe=0),ne[_e]=O(H[_e],H[R],H[fe]);const V=[];let ee,ye=ne.concat();for(let _e=0,Q=D.length;_e<Q;_e++){const R=D[_e];ee=[];for(let fe=0,se=R.length,Z=se-1,oe=fe+1;fe<se;fe++,Z++,oe++)Z===se&&(Z=0),oe===se&&(oe=0),ee[fe]=O(R[fe],R[Z],R[oe]);V.push(ee),ye=ye.concat(ee)}for(let _e=0;_e<v;_e++){const Q=_e/v,R=p*Math.cos(Q*Math.PI/2),fe=m*Math.sin(Q*Math.PI/2)+x;for(let se=0,Z=H.length;se<Z;se++){const oe=z(H[se],ne[se],fe);X(oe.x,oe.y,-R)}for(let se=0,Z=D.length;se<Z;se++){const oe=D[se];ee=V[se];for(let Te=0,xe=oe.length;Te<xe;Te++){const L=z(oe[Te],ee[Te],fe);X(L.x,L.y,-R)}}}const W=m+x;for(let _e=0;_e<U;_e++){const Q=u?z(y[_e],ye[_e],W):y[_e];_?(T.copy(I.normals[0]).multiplyScalar(Q.x),A.copy(I.binormals[0]).multiplyScalar(Q.y),E.copy(M[0]).add(T).add(A),X(E.x,E.y,E.z)):X(Q.x,Q.y,0)}for(let _e=1;_e<=h;_e++)for(let Q=0;Q<U;Q++){const R=u?z(y[Q],ye[Q],W):y[Q];_?(T.copy(I.normals[_e]).multiplyScalar(R.x),A.copy(I.binormals[_e]).multiplyScalar(R.y),E.copy(M[_e]).add(T).add(A),X(E.x,E.y,E.z)):X(R.x,R.y,f/h*_e)}for(let _e=v-1;_e>=0;_e--){const Q=_e/v,R=p*Math.cos(Q*Math.PI/2),fe=m*Math.sin(Q*Math.PI/2)+x;for(let se=0,Z=H.length;se<Z;se++){const oe=z(H[se],ne[se],fe);X(oe.x,oe.y,f+R)}for(let se=0,Z=D.length;se<Z;se++){const oe=D[se];ee=V[se];for(let Te=0,xe=oe.length;Te<xe;Te++){const L=z(oe[Te],ee[Te],fe);_?X(L.x,L.y+M[h-1].y,M[h-1].x+R):X(L.x,L.y,f+R)}}}F(),te();function F(){const _e=s.length/3;if(u){let Q=0,R=U*Q;for(let fe=0;fe<G;fe++){const se=k[fe];le(se[2]+R,se[1]+R,se[0]+R)}Q=h+v*2,R=U*Q;for(let fe=0;fe<G;fe++){const se=k[fe];le(se[0]+R,se[1]+R,se[2]+R)}}else{for(let Q=0;Q<G;Q++){const R=k[Q];le(R[2],R[1],R[0])}for(let Q=0;Q<G;Q++){const R=k[Q];le(R[0]+U*h,R[1]+U*h,R[2]+U*h)}}n.addGroup(_e,s.length/3-_e,0)}function te(){const _e=s.length/3;let Q=0;ue(H,Q),Q+=H.length;for(let R=0,fe=D.length;R<fe;R++){const se=D[R];ue(se,Q),Q+=se.length}n.addGroup(_e,s.length/3-_e,1)}function ue(_e,Q){let R=_e.length;for(;--R>=0;){const fe=R;let se=R-1;se<0&&(se=_e.length-1);for(let Z=0,oe=h+v*2;Z<oe;Z++){const Te=U*Z,xe=U*(Z+1),L=Q+fe+Te,w=Q+se+Te,K=Q+se+xe,ae=Q+fe+xe;De(L,w,K,ae)}}}function X(_e,Q,R){l.push(_e),l.push(Q),l.push(R)}function le(_e,Q,R){Fe(_e),Fe(Q),Fe(R);const fe=s.length/3,se=d.generateTopUV(n,s,fe-3,fe-2,fe-1);at(se[0]),at(se[1]),at(se[2])}function De(_e,Q,R,fe){Fe(_e),Fe(Q),Fe(fe),Fe(Q),Fe(R),Fe(fe);const se=s.length/3,Z=d.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);at(Z[0]),at(Z[1]),at(Z[3]),at(Z[1]),at(Z[2]),at(Z[3])}function Fe(_e){s.push(l[_e*3+0]),s.push(l[_e*3+1]),s.push(l[_e*3+2])}function at(_e){o.push(_e.x),o.push(_e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return My(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,r=e.shapes.length;o<r;o++){const a=t[e.shapes[o]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Kl[s.type]().fromJSON(s)),new yr(n,e.options)}}const _y={generateTopUV:function(i,e,t,n,s){const o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new we(o,r),new we(a,l),new we(c,h)]},generateSideWallUV:function(i,e,t,n,s,o){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[o*3],v=e[o*3+1],g=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new we(r,1-l),new we(c,1-f),new we(u,1-m),new we(x,1-g)]:[new we(a,1-l),new we(h,1-f),new we(p,1-m),new we(v,1-g)]}};function My(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class xc extends pf{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new xc(e.radius,e.detail)}}class mf extends qt{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/s,p=new C,m=new we;for(let x=0;x<=s;x++){for(let v=0;v<=n;v++){const g=o+v/n*r;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}f+=u}for(let x=0;x<s;x++){const v=x*(n+1);for(let g=0;g<n;g++){const d=g+v,M=d,_=d+n+1,I=d+n+2,A=d+1;a.push(M,_,A),a.push(_,I,A)}}this.setIndex(a),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ea extends qt{constructor(e=new Ps([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(r,2));function c(h){const f=s.length/3,u=h.extractPoints(t);let p=u.shape;const m=u.holes;no.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,g=m.length;v<g;v++){const d=m[v];no.isClockWise(d)===!0&&(m[v]=d.reverse())}const x=no.triangulateShape(p,m);for(let v=0,g=m.length;v<g;v++){const d=m[v];p=p.concat(d)}for(let v=0,g=p.length;v<g;v++){const d=p[v];s.push(d.x,d.y,0),o.push(0,0,1),r.push(d.x,d.y)}for(let v=0,g=x.length;v<g;v++){const d=x[v],M=d[0]+f,_=d[1]+f,I=d[2]+f;n.push(M,_,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return yy(t,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const r=t[e.shapes[s]];n.push(r)}return new Ea(n,e.curveSegments)}}function yy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class wn extends qt{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],f=new C,u=new C,p=[],m=[],x=[],v=[];for(let g=0;g<=n;g++){const d=[],M=g/n;let _=0;g===0&&r===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let I=0;I<=t;I++){const A=I/t;f.x=-e*Math.cos(s+A*o)*Math.sin(r+M*a),f.y=e*Math.cos(r+M*a),f.z=e*Math.sin(s+A*o)*Math.sin(r+M*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),v.push(A+_,1-M),d.push(c++)}h.push(d)}for(let g=0;g<n;g++)for(let d=0;d<t;d++){const M=h[g][d+1],_=h[g][d],I=h[g+1][d],A=h[g+1][d+1];(g!==0||r>0)&&p.push(M,_,A),(g!==n-1||l<Math.PI)&&p.push(_,I,A)}this.setIndex(p),this.setAttribute("position",new xt(m,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ds extends qt{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new C,f=new C,u=new C;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){const x=m/s*o,v=p/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(x),f.y=(e+t*Math.cos(v))*Math.sin(x),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){const x=(s+1)*p+m-1,v=(s+1)*(p-1)+m-1,g=(s+1)*(p-1)+m,d=(s+1)*p+m;r.push(x,v,d),r.push(v,g,d)}this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ui extends qt{constructor(e=new G0(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,l=new C,c=new we;let h=new C;const f=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new xt(f,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(p,2));function x(){for(let M=0;M<t;M++)v(M);v(o===!1?t:0),d(),g()}function v(M){h=e.getPointAt(M/t,h);const _=r.normals[M],I=r.binormals[M];for(let A=0;A<=s;A++){const T=A/s*Math.PI*2,E=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+E*I.x,l.y=b*_.y+E*I.y,l.z=b*_.z+E*I.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let _=1;_<=s;_++){const I=(s+1)*(M-1)+(_-1),A=(s+1)*M+(_-1),T=(s+1)*M+_,E=(s+1)*(M-1)+_;m.push(I,A,E),m.push(A,T,E)}}function d(){for(let M=0;M<=t;M++)for(let _=0;_<=s;_++)c.x=M/t,c.y=_/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ui(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Sy extends Qt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ce extends Ii{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dn extends Ce{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class by extends Ii{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function xl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ty(i){function e(s,o){return i[s]-i[o]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function mp(i,e,t){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=t[o]*e;for(let l=0;l!==e;++l)s[r++]=i[a+l]}return s}function $0(i,e,t,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=i[s++];while(o!==void 0)}class Da{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){const a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ey extends Da{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(e,t,n){const s=this.parameterPositions;let o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Qf:o=e,a=2*t-n;break;case ed:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qf:r=e,l=2*n-t;break;case ed:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,v=x*m,g=-u*v+2*u*x-u*m,d=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*m+1,M=(-1-p)*v+(1.5+p)*x+.5*m,_=p*v-p*x;for(let I=0;I!==a;++I)o[I]=g*r[h+I]+d*r[c+I]+M*r[l+I]+_*r[f+I];return o}}class Ay extends Da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*f+r[l+u]*h;return o}}class Ry extends Da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ms{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xl(t,this.TimeBufferType),this.values=xl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xl(e.times,Array),values:xl(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ry(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ay(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ey(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case _a:t=this.InterpolantFactoryMethodDiscrete;break;case Ma:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&wy(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,o=e.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){const x=t[f+m];if(x!==t[u+m]||x!==t[p+m]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const f=a*n,u=r*n;for(let p=0;p!==n;++p)t[u+p]=t[f+p]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ms.prototype.TimeBufferType=Float32Array;ms.prototype.ValueBufferType=Float32Array;ms.prototype.DefaultInterpolation=Ma;class Pr extends ms{constructor(e,t,n){super(e,t,n)}}Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=_a;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class j0 extends ms{}j0.prototype.ValueTypeName="color";class Sr extends ms{}Sr.prototype.ValueTypeName="number";class Cy extends Da{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)mi.slerpFlat(o,0,r,c-a,r,c,l);return o}}class br extends ms{InterpolantFactoryMethodLinear(e){return new Cy(this.times,this.values,this.getValueSize(),e)}}br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends ms{constructor(e,t,n){super(e,t,n)}}Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=_a;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class wr extends ms{}wr.prototype.ValueTypeName="vector";class Py{constructor(e="",t=-1,n=[],s=tg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Iy(n[r]).scale(s));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(ms.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=Ty(l);l=mp(l,1,h),c=mp(c,1,h),!s&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Sr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(o);if(h&&h.length>1){const f=h[1];let u=s[f];u||(s[f]=u=[]),u.push(c)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,p,m,x){if(p.length!==0){const v=[],g=[];$0(p,v,g,m),v.length!==0&&x.push(new f(u,v,g))}},s=[],o=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let f=0;f<c.length;f++){const u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let m;for(m=0;m<u.length;m++)if(u[m].morphTargets)for(let x=0;x<u[m].morphTargets.length;x++)p[u[m].morphTargets[x]]=-1;for(const x in p){const v=[],g=[];for(let d=0;d!==u[m].morphTargets.length;++d){const M=u[m];v.push(M.time),g.push(M.morphTarget===x?1:0)}s.push(new Sr(".morphTargetInfluence["+x+"]",v,g))}l=p.length*r}else{const p=".bones["+t[f].name+"]";n(wr,p+".position",u,"pos",s),n(br,p+".quaternion",u,"rot",s),n(wr,p+".scale",u,"scl",s)}}return s.length===0?null:new this(o,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ly(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sr;case"vector":case"vector2":case"vector3":case"vector4":return wr;case"color":return j0;case"quaternion":return br;case"bool":case"boolean":return Pr;case"string":return Lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Iy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Ly(i.type);if(i.times===void 0){const t=[],n=[];$0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const eo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dy{constructor(e,t,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}}const Ny=new Dy;class Ir{constructor(e){this.manager=e!==void 0?e:Ny,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ir.DEFAULT_MATERIAL_NAME="__DEFAULT";const ws={};class Uy extends Error{constructor(e,t){super(e),this.response=t}}class K0 extends Ir{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=eo.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(ws[e]!==void 0){ws[e].push({onLoad:t,onProgress:n,onError:s});return}ws[e]=[],ws[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ws[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=u?parseInt(u):0,m=p!==0;let x=0;const v=new ReadableStream({start(g){d();function d(){f.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;const I=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:p});for(let A=0,T=h.length;A<T;A++){const E=h[A];E.onProgress&&E.onProgress(I)}g.enqueue(_),d()}},M=>{g.error(M)})}}});return new Response(v)}else throw new Uy(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,p=new TextDecoder(u);return c.arrayBuffer().then(m=>p.decode(m))}}}).then(c=>{eo.add(e,c);const h=ws[e];delete ws[e];for(let f=0,u=h.length;f<u;f++){const p=h[f];p.onLoad&&p.onLoad(c)}}).catch(c=>{const h=ws[e];if(h===void 0)throw this.manager.itemError(e),c;delete ws[e];for(let f=0,u=h.length;f<u;f++){const p=h[f];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Fy extends Ir{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=eo.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;const a=ya("img");function l(){h(),eo.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(f){h(),s&&s(f),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}}class zy extends Ir{constructor(e){super(e)}load(e,t,n,s){const o=new Ln,r=new Fy(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}}class _c extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Oy extends _c{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const gh=new dt,gp=new C,vp=new C;class gf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nf,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gp.setFromMatrixPosition(e.matrixWorld),t.position.copy(gp),vp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vp),t.updateMatrixWorld(),gh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class By extends gf{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=_r*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Z0 extends _c{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new By}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const xp=new dt,Xr=new C,vh=new C;class ky extends gf{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xr),vh.copy(n.position),vh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vh),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),xp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xp)}}class Na extends _c{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ky}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Hy extends gf{constructor(){super(new uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class J0 extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Hy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class da{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Vy extends Ir{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=eo.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return eo.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){s&&s(c),eo.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});eo.add(e,l),o.manager.itemStart(e)}}class Q0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=_p(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=_p();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function _p(){return performance.now()}const vf="\\[\\]\\.:\\/",Gy=new RegExp("["+vf+"]","g"),xf="[^"+vf+"]",Wy="[^"+vf.replace("\\.","")+"]",Xy=/((?:WC+[\/:])*)/.source.replace("WC",xf),qy=/(WCOD+)?/.source.replace("WCOD",Wy),Yy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),$y=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),jy=new RegExp("^"+Xy+qy+Yy+$y+"$"),Ky=["material","materials","bones","map"];class Zy{constructor(e,t,n){const s=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class nn{constructor(e,t,n){this.path=t,this.parsedPath=n||nn.parseTrackName(t),this.node=nn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new nn.Composite(e,t,n):new nn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Gy,"")}static parseTrackName(e){const t=jy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);Ky.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let o=t.propertyIndex;if(e||(e=nn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}nn.Composite=Zy;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Mp=new dt;class Jy{constructor(e,t,n=0,s=1/0){this.ray=new La(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new tf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Mp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mp),this}intersectObject(e,t=!0,n=[]){return Lu(e,this,n,t),n.sort(yp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)Lu(e[s],this,n,t);return n.sort(yp),n}}function yp(i,e){return i.distance-e.distance}function Lu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Lu(o[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wu);class Mc extends Me{constructor(){const e=Mc.SkyShader,t=new Qt({name:e.name,uniforms:ji.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Xn,depthWrite:!1});super(new Gt(1,1,1),t),this.isSky=!0}}Mc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};const pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Do{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Qy=new uc(-1,1,1,-1,0,1);class e2 extends qt{constructor(){super(),this.setAttribute("position",new xt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new xt([0,2,0,0,2,0],2))}}const t2=new e2;class yc{constructor(e){this._mesh=new Me(t2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class _f extends Do{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ji.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new yc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Sp extends Do{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class n2 extends Do{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class i2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new di(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _f(pa),this.copyPass.material.blending=Gn,this.clock=new Q0}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sp!==void 0&&(r instanceof Sp?n=!0:r instanceof n2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class s2 extends Do{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const o2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Tr extends Do{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new di(o,r,{type:Si}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new di(o,r,{type:Si});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const p=new di(o,r,{type:Si});p.texture.name="UnrealBloomPass.v"+f,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),o=Math.round(o/2),r=Math.round(r/2)}const a=o2;this.highPassUniforms=ji.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new we(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=pa;this.copyUniforms=ji.clone(h.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new Pn,this.fsQuad=new yc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new we(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Tr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Tr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Tr.BlurDirectionX=new we(1,0);Tr.BlurDirectionY=new we(0,1);const r2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class a2 extends Do{constructor(){super();const e=r2;this.uniforms=ji.clone(e.uniforms),this.material=new Sy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new yc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===n0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===i0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===s0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===o0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===r0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const _l={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new dt},cameraProjectionMatrixInverse:{value:new dt},cameraWorldMatrix:{value:new dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},Ml={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},xh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function l2(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=c2(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=t[r],l=2*Math.PI*a/n,c=new C(Math.cos(l),Math.sin(l),0).normalize();s[r*4]=(c.x*.5+.5)*255,s[r*4+1]=(c.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const o=new pc(s,e,e);return o.wrapS=kn,o.wrapT=kn,o.needsUpdate=!0,o}function c2(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),n[s*e+o]!==0){o-=2,s++;continue}else n[s*e+o]=r++;o++,s--}return n}const yl={defines:{SAMPLES:16,SAMPLE_VECTORS:em(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraProjectionMatrixInverse:{value:new dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function em(i,e,t){const n=h2(i,e,t);let s="vec3[SAMPLES](";for(let o=0;o<i;o++){const r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function h2(i,e,t){const n=[];for(let s=0;s<i;s++){const o=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new C(Math.cos(o),Math.sin(o),r))}return n}class u2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(e+t)*r,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,p=c-f,m=e-u,x=t-p;let v,g;m>x?(v=1,g=0):(v=0,g=1);const d=m-v+h,M=x-g+h,_=m-1+2*h,I=x-1+2*h,A=l&255,T=c&255,E=this.perm[A+this.perm[T]]%12,b=this.perm[A+v+this.perm[T+g]]%12,y=this.perm[A+1+this.perm[T+1]]%12;let D=.5-m*m-x*x;D<0?n=0:(D*=D,n=D*D*this.dot(this.grad3[E],m,x));let N=.5-d*d-M*M;N<0?s=0:(N*=N,s=N*N*this.dot(this.grad3[b],d,M));let k=.5-_*_-I*I;return k<0?o=0:(k*=k,o=k*k*this.dot(this.grad3[y],_,I)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),p=1/6,m=(h+f+u)*p,x=h-m,v=f-m,g=u-m,d=e-x,M=t-v,_=n-g;let I,A,T,E,b,y;d>=M?M>=_?(I=1,A=0,T=0,E=1,b=1,y=0):d>=_?(I=1,A=0,T=0,E=1,b=0,y=1):(I=0,A=0,T=1,E=1,b=0,y=1):M<_?(I=0,A=0,T=1,E=0,b=1,y=1):d<_?(I=0,A=1,T=0,E=0,b=1,y=1):(I=0,A=1,T=0,E=1,b=1,y=0);const D=d-I+p,N=M-A+p,k=_-T+p,H=d-E+2*p,z=M-b+2*p,U=_-y+2*p,G=d-1+3*p,O=M-1+3*p,ne=_-1+3*p,V=h&255,ee=f&255,ye=u&255,W=this.perm[V+this.perm[ee+this.perm[ye]]]%12,F=this.perm[V+I+this.perm[ee+A+this.perm[ye+T]]]%12,te=this.perm[V+E+this.perm[ee+b+this.perm[ye+y]]]%12,ue=this.perm[V+1+this.perm[ee+1+this.perm[ye+1]]]%12;let X=.6-d*d-M*M-_*_;X<0?s=0:(X*=X,s=X*X*this.dot3(this.grad3[W],d,M,_));let le=.6-D*D-N*N-k*k;le<0?o=0:(le*=le,o=le*le*this.dot3(this.grad3[F],D,N,k));let De=.6-H*H-z*z-U*U;De<0?r=0:(De*=De,r=De*De*this.dot3(this.grad3[te],H,z,U));let Fe=.6-G*G-O*O-ne*ne;return Fe<0?a=0:(Fe*=Fe,a=Fe*Fe*this.dot3(this.grad3[ue],G,O,ne)),32*(s+o+r+a)}noise4d(e,t,n,s){const o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,u,p,m;const x=(e+t+n+s)*l,v=Math.floor(e+x),g=Math.floor(t+x),d=Math.floor(n+x),M=Math.floor(s+x),_=(v+g+d+M)*c,I=v-_,A=g-_,T=d-_,E=M-_,b=e-I,y=t-A,D=n-T,N=s-E,k=b>y?32:0,H=b>D?16:0,z=y>D?8:0,U=b>N?4:0,G=y>N?2:0,O=D>N?1:0,ne=k+H+z+U+G+O,V=r[ne][0]>=3?1:0,ee=r[ne][1]>=3?1:0,ye=r[ne][2]>=3?1:0,W=r[ne][3]>=3?1:0,F=r[ne][0]>=2?1:0,te=r[ne][1]>=2?1:0,ue=r[ne][2]>=2?1:0,X=r[ne][3]>=2?1:0,le=r[ne][0]>=1?1:0,De=r[ne][1]>=1?1:0,Fe=r[ne][2]>=1?1:0,at=r[ne][3]>=1?1:0,_e=b-V+c,Q=y-ee+c,R=D-ye+c,fe=N-W+c,se=b-F+2*c,Z=y-te+2*c,oe=D-ue+2*c,Te=N-X+2*c,xe=b-le+3*c,L=y-De+3*c,w=D-Fe+3*c,K=N-at+3*c,ae=b-1+4*c,ge=y-1+4*c,pe=D-1+4*c,He=N-1+4*c,Ee=v&255,Pe=g&255,Qe=d&255,Se=M&255,Ge=a[Ee+a[Pe+a[Qe+a[Se]]]]%32,Oe=a[Ee+V+a[Pe+ee+a[Qe+ye+a[Se+W]]]]%32,tt=a[Ee+F+a[Pe+te+a[Qe+ue+a[Se+X]]]]%32,Ze=a[Ee+le+a[Pe+De+a[Qe+Fe+a[Se+at]]]]%32,Mt=a[Ee+1+a[Pe+1+a[Qe+1+a[Se+1]]]]%32;let gt=.6-b*b-y*y-D*D-N*N;gt<0?h=0:(gt*=gt,h=gt*gt*this.dot4(o[Ge],b,y,D,N));let Et=.6-_e*_e-Q*Q-R*R-fe*fe;Et<0?f=0:(Et*=Et,f=Et*Et*this.dot4(o[Oe],_e,Q,R,fe));let $=.6-se*se-Z*Z-oe*oe-Te*Te;$<0?u=0:($*=$,u=$*$*this.dot4(o[tt],se,Z,oe,Te));let Ne=.6-xe*xe-L*L-w*w-K*K;Ne<0?p=0:(Ne*=Ne,p=Ne*Ne*this.dot4(o[Ze],xe,L,w,K));let ve=.6-ae*ae-ge*ge-pe*pe-He*He;return ve<0?m=0:(ve*=ve,m=ve*ve*this.dot4(o[Mt],ae,ge,pe,He)),27*(h+f+u+p+m)}}class is extends Do{constructor(e,t,n,s,o,r,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=l2(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new di(this.width,this.height,{type:Si}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Qt({defines:Object.assign({},_l.defines),uniforms:ji.clone(_l.uniforms),vertexShader:_l.vertexShader,fragmentShader:_l.fragmentShader,blending:Gn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new by,this.normalMaterial.blending=Gn,this.pdMaterial=new Qt({defines:Object.assign({},yl.defines),uniforms:ji.clone(yl.uniforms),vertexShader:yl.vertexShader,fragmentShader:yl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Qt({defines:Object.assign({},Ml.defines),uniforms:ji.clone(Ml.uniforms),vertexShader:Ml.vertexShader,fragmentShader:Ml.fragmentShader,blending:Gn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Qt({uniforms:ji.clone(pa.uniforms),vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:kh,blendDst:Jr,blendEquation:Yi,blendSrcAlpha:Bh,blendDstAlpha:Jr,blendEquationAlpha:Yi}),this.blendMaterial=new Qt({uniforms:ji.clone(xh.uniforms),vertexShader:xh.vertexShader,fragmentShader:xh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:e0,blendSrc:kh,blendDst:Jr,blendEquation:Yi,blendSrcAlpha:Bh,blendDstAlpha:Jr,blendEquationAlpha:Yi}),this.fsQuad=new yc(null),this.originalClearColor=new Ue,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new of,this.depthTexture.format=Po,this.depthTexture.type=Co,this.normalRenderTarget=new di(this.width,this.height,{minFilter:qn,magFilter:qn,type:Si,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=em(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case is.OUTPUT.Off:break;case is.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case is.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case is.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case is.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case is.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case is.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Gn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,o){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,n,s,o){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){const t=new u2,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){const l=r,c=a;s[(r*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(r*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(r*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(r*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const o=new pc(s,e,e,Mi,hs);return o.wrapS=kn,o.wrapT=kn,o.needsUpdate=!0,o}}is.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function f2(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),o=n?n.count:s.count;let r=0;const a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let d=0,M=a.length;d<M;d++){const _=a[d],I=i.attributes[_];l[_]=new I.constructor(new I.array.constructor(I.count*I.itemSize),I.itemSize,I.normalized);const A=i.morphAttributes[_];A&&(c[_]||(c[_]=[]),A.forEach((T,E)=>{const b=new T.array.constructor(T.count*T.itemSize);c[_][E]=new T.constructor(b,T.itemSize,T.normalized)}))}const p=e*.5,m=Math.log10(1/e),x=Math.pow(10,m),v=p*x;for(let d=0;d<o;d++){const M=n?n.getX(d):d;let _="";for(let I=0,A=a.length;I<A;I++){const T=a[I],E=i.getAttribute(T),b=E.itemSize;for(let y=0;y<b;y++)_+=`${~~(E[f[y]](M)*x+v)},`}if(_ in t)h.push(t[_]);else{for(let I=0,A=a.length;I<A;I++){const T=a[I],E=i.getAttribute(T),b=i.morphAttributes[T],y=E.itemSize,D=l[T],N=c[T];for(let k=0;k<y;k++){const H=f[k],z=u[k];if(D[z](r,E[H](M)),b)for(let U=0,G=b.length;U<G;U++)N[U][z](r,b[U][H](M))}}t[_]=r,h.push(r),r++}}const g=i.clone();for(const d in i.attributes){const M=l[d];if(g.setAttribute(d,new M.constructor(M.array.slice(0,r*M.itemSize),M.itemSize,M.normalized)),d in c)for(let _=0;_<c[d].length;_++){const I=c[d][_];g.morphAttributes[d][_]=new I.constructor(I.array.slice(0,r*I.itemSize),I.itemSize,I.normalized)}}return g.setIndex(h),g}function bp(i,e){if(e===ng)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Su||e===x0){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Su)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=i.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function tm(i,e=Math.PI/3){const t=Math.cos(e),n=(1+1e-10)*100,s=[new C,new C,new C],o=new C,r=new C,a=new C,l=new C;function c(x){const v=~~(x.x*n),g=~~(x.y*n),d=~~(x.z*n);return`${v},${g},${d}`}const h=i.index?i.toNonIndexed():i,f=h.attributes.position,u={};for(let x=0,v=f.count/3;x<v;x++){const g=3*x,d=s[0].fromBufferAttribute(f,g+0),M=s[1].fromBufferAttribute(f,g+1),_=s[2].fromBufferAttribute(f,g+2);o.subVectors(_,M),r.subVectors(d,M);const I=new C().crossVectors(o,r).normalize();for(let A=0;A<3;A++){const T=s[A],E=c(T);E in u||(u[E]=[]),u[E].push(I)}}const p=new Float32Array(f.count*3),m=new Ut(p,3,!1);for(let x=0,v=f.count/3;x<v;x++){const g=3*x,d=s[0].fromBufferAttribute(f,g+0),M=s[1].fromBufferAttribute(f,g+1),_=s[2].fromBufferAttribute(f,g+2);o.subVectors(_,M),r.subVectors(d,M),a.crossVectors(o,r).normalize();for(let I=0;I<3;I++){const A=s[I],T=c(A),E=u[T];l.set(0,0,0);for(let b=0,y=E.length;b<y;b++){const D=E[b];a.dot(D)>t&&l.add(D)}l.normalize(),m.setXYZ(g+I,l.x,l.y,l.z)}}return h.setAttribute("normal",m),h}class d2 extends Ir{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new x2(t)}),this.register(function(t){return new _2(t)}),this.register(function(t){return new R2(t)}),this.register(function(t){return new C2(t)}),this.register(function(t){return new P2(t)}),this.register(function(t){return new y2(t)}),this.register(function(t){return new S2(t)}),this.register(function(t){return new b2(t)}),this.register(function(t){return new w2(t)}),this.register(function(t){return new v2(t)}),this.register(function(t){return new T2(t)}),this.register(function(t){return new M2(t)}),this.register(function(t){return new A2(t)}),this.register(function(t){return new E2(t)}),this.register(function(t){return new m2(t)}),this.register(function(t){return new L2(t)}),this.register(function(t){return new I2(t)})}load(e,t,n,s){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=da.extractUrlBase(e);r=da.resolveURL(c,this.path)}else r=da.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new K0(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let o;const r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===nm){try{r[Nt.KHR_BINARY_GLTF]=new D2(e)}catch(f){s&&s(f);return}o=JSON.parse(r[Nt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new q2(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,r[f.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const f=o.extensionsUsed[h],u=o.extensionsRequired||[];switch(f){case Nt.KHR_MATERIALS_UNLIT:r[f]=new g2;break;case Nt.KHR_DRACO_MESH_COMPRESSION:r[f]=new N2(o,this.dracoLoader);break;case Nt.KHR_TEXTURE_TRANSFORM:r[f]=new U2;break;case Nt.KHR_MESH_QUANTIZATION:r[f]=new F2;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,o){n.parse(e,t,s,o)})}}function p2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class m2{constructor(e){this.parser=e,this.name=Nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],li);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new J0(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Na(h),c.distance=f;break;case"spot":c=new Z0(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,As(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class g2{constructor(){this.name=Nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Pn}extendParams(e,t,n){const s=[];e.color=new Ue(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],li),e.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",o.baseColorTexture,Wt))}return Promise.all(s)}}class v2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class x2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(a,a)}return Promise.all(o)}}class _2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class M2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class y2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],li)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Wt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class S2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class b2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],li),Promise.all(o)}}class w2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class T2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],li),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Wt)),Promise.all(o)}}class E2{constructor(e){this.parser=e,this.name=Nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}}class A2{constructor(e){this.parser=e,this.name=Nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:dn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class R2{constructor(e){this.parser=e,this.name=Nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const o=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}}class C2{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=s.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class P2{constructor(e){this.parser=e,this.name=Nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=s.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class L2{constructor(e){this.name=Nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(p){return p.buffer}):r.ready.then(function(){const p=new ArrayBuffer(h*f);return r.decodeGltfBuffer(new Uint8Array(p),h,f,u,s.mode,s.filter),p})})}else return null}}class I2{constructor(e){this.name=Nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Ai.TRIANGLES&&c.mode!==Ai.TRIANGLE_STRIP&&c.mode!==Ai.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,p=[];for(const m of f){const x=new dt,v=new C,g=new mi,d=new C(1,1,1),M=new os(m.geometry,m.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&d.fromBufferAttribute(l.SCALE,_),M.setMatrixAt(_,x.compose(v,g,d));for(const _ in l)if(_==="_COLOR_0"){const I=l[_];M.instanceColor=new Eu(I.array,I.itemSize,I.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);ln.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),p.push(M)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}}const nm="glTF",qr=12,wp={JSON:1313821514,BIN:5130562};class D2{constructor(e){this.name=Nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==nm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-qr,o=new DataView(e,qr);let r=0;for(;r<s;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===wp.JSON){const c=new Uint8Array(e,qr+r,a);this.content=n.decode(c)}else if(l===wp.BIN){const c=qr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class N2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const f=Iu[h]||h.toLowerCase();a[f]=r[h]}for(const h in e.attributes){const f=Iu[h]||h.toLowerCase();if(r[h]!==void 0){const u=n.accessors[e.attributes[h]],p=hr[u.componentType];c[f]=p.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(p){for(const m in p.attributes){const x=p.attributes[m],v=l[m];v!==void 0&&(x.normalized=v)}f(p)},a,c,li,u)})})}}class U2{constructor(){this.name=Nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class F2{constructor(){this.name=Nt.KHR_MESH_QUANTIZATION}}class im extends Da{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,p=u*f,m=e*c,x=m-c,v=-2*p+3*u,g=p-u,d=1-v,M=g-u+f;for(let _=0;_!==a;_++){const I=r[x+_+a],A=r[x+_+l]*h,T=r[m+_+a],E=r[m+_]*h;o[_]=d*I+M*A+v*T+g*E}return o}}const z2=new mi;class O2 extends im{interpolate_(e,t,n,s){const o=super.interpolate_(e,t,n,s);return z2.fromArray(o).normalize().toArray(o),o}}const Ai={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},hr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tp={9728:qn,9729:fi,9984:l0,9985:Nl,9986:Qr,9987:Rs},Ep={33071:Qs,33648:ql,10497:kn},_h={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Iu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},B2={CUBICSPLINE:void 0,LINEAR:Ma,STEP:_a},Mh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function k2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ce({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Fs})),i.DefaultMaterial}function vo(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function As(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function H2(i,e,t){let n=!1,s=!1,o=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(o=!0),n&&s&&o)break}if(!n&&!s&&!o)return Promise.resolve(i);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;r.push(u)}if(s){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(o){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),o&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function V2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function G2(i){let e;const t=i.extensions&&i.extensions[Nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yh(t.attributes):e=i.indices+":"+yh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+yh(i.targets[n]);return e}function yh(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Du(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function W2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const X2=new dt;class q2{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new p2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||o&&r<98?this.textureLoader=new zy(this.options.manager):this.textureLoader=new Vy(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new K0(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return vo(o,a,s),As(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){const r=t[s].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let s=0,o=e.length;s<o;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const o=e(t[s]);o&&n.push(o)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Nt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(o,r){n.load(da.resolveURL(t.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=_h[s.type],a=hr[s.componentType],l=s.normalized===!0,c=new a(s.count*r);return Promise.resolve(new Ut(c,r,l))}const o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=_h[s.type],c=hr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0;let x,v;if(p&&p!==f){const g=Math.floor(u/p),d="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let M=t.cache.get(d);M||(x=new c(a,g*p,s.count*p/h),M=new z0(x,p/h),t.cache.add(d,M)),v=new Sa(M,l,u%p/h,m)}else a===null?x=new c(s.count*l):x=new c(a,u,s.count*l),v=new Ut(x,l,m);if(s.sparse!==void 0){const g=_h.SCALAR,d=hr[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,I=new d(r[1],M,s.sparse.count*g),A=new c(r[2],_,s.sparse.count*l);a!==null&&(v=new Ut(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let T=0,E=I.length;T<E;T++){const b=I[T];if(v.setX(b,A[T*l]),l>=2&&v.setY(b,A[T*l+1]),l>=3&&v.setZ(b,A[T*l+2]),l>=4&&v.setW(b,A[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=m}return v})}loadTexture(e){const t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){const s=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(o.samplers||{})[r.sampler]||{};return h.magFilter=Tp[u.magFilter]||fi,h.minFilter=Tp[u.minFilter]||Rs,h.wrapS=Ep[u.wrapS]||kn,h.wrapT=Ep[u.wrapT]||kn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==qn&&h.minFilter!==fi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const r=s.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:r.mimeType});return l=a.createObjectURL(u),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(u,p){let m=u;t.isImageBitmapLoader===!0&&(m=function(x){const v=new Ln(x);v.needsUpdate=!0,u(v)}),t.load(da.resolveURL(f,o.path),m,void 0,p)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),As(f,r),f.userData.mimeType=r.mimeType||W2(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Nt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Nt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new hf,Ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new mc,Ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||o||r){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ce}loadMaterial(e){const t=this,n=this.json,s=this.extensions,o=n.materials[e];let r;const a={},l=o.extensions||{},c=[];if(l[Nt.KHR_MATERIALS_UNLIT]){const f=s[Nt.KHR_MATERIALS_UNLIT];r=f.getMaterialType(),c.push(f.extendParams(a,o,t))}else{const f=o.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],li),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Wt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=gn);const h=o.alphaMode||Mh.OPAQUE;if(h===Mh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Mh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==Pn&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new we(1,1),o.normalTexture.scale!==void 0)){const f=o.normalTexture.scale;a.normalScale.set(f,f)}if(o.occlusionTexture!==void 0&&r!==Pn&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==Pn){const f=o.emissiveFactor;a.emissive=new Ue().setRGB(f[0],f[1],f[2],li)}return o.emissiveTexture!==void 0&&r!==Pn&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,Wt)),Promise.all(c).then(function(){const f=new r(a);return o.name&&(f.name=o.name),As(f,o),t.associations.set(f,{materials:e}),o.extensions&&vo(s,f,o),f})}createUniqueName(e){const t=nn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function o(a){return n[Nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Ap(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=G2(c),f=s[h];if(f)r.push(f.promise);else{let u;c.extensions&&c.extensions[Nt.KHR_DRACO_MESH_COMPRESSION]?u=o(c):u=Ap(new qt,c,t),s[h]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?k2(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let p=0,m=h.length;p<m;p++){const x=h[p],v=r[p];let g;const d=c[p];if(v.mode===Ai.TRIANGLES||v.mode===Ai.TRIANGLE_STRIP||v.mode===Ai.TRIANGLE_FAN||v.mode===void 0)g=o.isSkinnedMesh===!0?new HM(x,d):new Me(x,d),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),v.mode===Ai.TRIANGLE_STRIP?g.geometry=bp(g.geometry,x0):v.mode===Ai.TRIANGLE_FAN&&(g.geometry=bp(g.geometry,Su));else if(v.mode===Ai.LINES)g=new cf(x,d);else if(v.mode===Ai.LINE_STRIP)g=new lf(x,d);else if(v.mode===Ai.LINE_LOOP)g=new WM(x,d);else if(v.mode===Ai.POINTS)g=new Cr(x,d);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&V2(g,o),g.name=t.createUniqueName(o.name||"mesh_"+e),As(g,o),v.extensions&&vo(s,g,v),t.assignFinalMaterial(g),f.push(g)}for(let p=0,m=f.length;p<m;p++)t.associations.set(f[p],{meshes:e,primitives:p});if(f.length===1)return o.extensions&&vo(s,f[0],o),f[0];const u=new yt;o.extensions&&vo(s,u,o),t.associations.set(u,{meshes:e});for(let p=0,m=f.length;p<m;p++)u.add(f[p]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new ri(wi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new uc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),As(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,o=t.joints.length;s<o;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const o=s.pop(),r=s,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f){a.push(f);const u=new dt;o!==null&&u.fromArray(o.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new af(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){const p=s.channels[f],m=s.samplers[p.sampler],x=p.target,v=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,d=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(r.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",d)),c.push(m),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const u=f[0],p=f[1],m=f[2],x=f[3],v=f[4],g=[];for(let d=0,M=u.length;d<M;d++){const _=u[d],I=p[d],A=m[d],T=x[d],E=v[d];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const b=n._createAnimationTracks(_,I,A,T,E);if(b)for(let y=0;y<b.length;y++)g.push(b[y])}return new Py(o,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(u,X2)});for(let p=0,m=f.length;p<m;p++)h.add(f[p]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],r=o.name?s.createUniqueName(o.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(c){return s._getNodeRef(s.cameraCache,o.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new B0:c.length>1?h=new yt:c.length===1?h=c[0]:h=new ln,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(o.name&&(h.userData.name=o.name,h.name=r),As(h,o),o.extensions&&vo(n,h,o),o.matrix!==void 0){const f=new dt;f.fromArray(o.matrix),h.applyMatrix4(f)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,o=new yt;n.name&&(o.name=s.createUniqueName(n.name)),As(o,n),n.extensions&&vo(t,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(s.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)o.add(l[h]);const c=h=>{const f=new Map;for(const[u,p]of s.associations)(u instanceof Ii||u instanceof Ln)&&f.set(u,p);return h.traverse(u=>{const p=s.associations.get(u);p!=null&&f.set(u,p)}),f};return s.associations=c(o),o})}_createAnimationTracks(e,t,n,s,o){const r=[],a=e.name?e.name:e.uuid,l=[];qs[o.path]===qs.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(qs[o.path]){case qs.weights:c=Sr;break;case qs.rotation:c=br;break;case qs.position:case qs.scale:c=wr;break;default:switch(n.itemSize){case 1:c=Sr;break;case 2:case 3:default:c=wr;break}break}const h=s.interpolation!==void 0?B2[s.interpolation]:Ma,f=this._getArrayFromAccessor(n);for(let u=0,p=l.length;u<p;u++){const m=new c(l[u]+"."+qs[o.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),r.push(m)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Du(t.constructor),s=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)s[o]=t[o]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof br?O2:im;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Y2(i,e,t){const n=e.attributes,s=new fs;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=Du(hr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const a=new C,l=new C;for(let c=0,h=o.length;c<h;c++){const f=o[c];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],p=u.min,m=u.max;if(p!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(m[2]))),u.normalized){const x=Du(hr[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const r=new ds;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function Ap(i,e,t){const n=e.attributes,s=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(const r in n){const a=Iu[r]||r.toLowerCase();a in i.attributes||s.push(o(n[r],a))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(r)}return zt.workingColorSpace!==li&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${zt.workingColorSpace}" not supported.`),As(i,e),Y2(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?H2(i,e.targets,t):i})}function Yr(i){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=Math.random;if(i==="smoke"){for(let a=0;a<46;a++){const l=s()*6.283,c=Math.pow(s(),.7)*34,h=64+Math.cos(l)*c,f=64+Math.sin(l)*c,u=14+s()*26,p=n.createRadialGradient(h,f,0,h,f,u),m=200+s()*55|0;p.addColorStop(0,`rgba(${m},${m},${m},${(.16+s()*.14).toFixed(2)})`),p.addColorStop(1,`rgba(${m},${m},${m},0)`),n.fillStyle=p,n.fillRect(0,0,128,128)}const r=n.createRadialGradient(64,64,20,64,64,63);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,128,128)}else if(i==="fire"){const r=n.createRadialGradient(64,64,0,64,64,62);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,240,200,.85)"),r.addColorStop(.6,"rgba(255,200,120,.3)"),r.addColorStop(1,"rgba(255,160,80,0)"),n.fillStyle=r,n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let a=0;a<30;a++){const l=s()*6.283,c=34+s()*26,h=6+s()*12;n.fillStyle=`rgba(0,0,0,${(.3+s()*.5).toFixed(2)})`,n.beginPath(),n.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,h,0,7),n.fill()}}else if(i==="spark"){const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.15,"rgba(255,255,255,.8)"),r.addColorStop(.4,"rgba(255,255,255,.15)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else if(i==="ring"){const r=n.createRadialGradient(64,64,30,64,64,63);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,.9)"),r.addColorStop(.88,"rgba(255,255,255,.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else{const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,250,235,1)"),r.addColorStop(.2,"rgba(255,220,150,.75)"),r.addColorStop(.5,"rgba(255,140,60,.25)"),r.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}const o=new xn(t);return o.colorSpace=Wt,o.generateMipmaps=!1,o.minFilter=fi,o}class Sh{constructor(e,t,n){this.n=e,this.head=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e).fill(1),this.max=new Float32Array(e).fill(1),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.rv=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3),this.rot=new Float32Array(e);const s=new qt;s.setAttribute("position",new Ut(this.pos,3).setUsage(On)),s.setAttribute("aSize",new Ut(this.size,1).setUsage(On)),s.setAttribute("aAlpha",new Ut(this.alpha,1).setUsage(On)),s.setAttribute("aColor",new Ut(this.col,3).setUsage(On)),s.setAttribute("aRot",new Ut(this.rot,1).setUsage(On)),this.mat=new Qt({uniforms:{uMap:{value:t},uScale:{value:600}},vertexShader:`attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,fragmentShader:`uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA * smoothstep(.5, .36, length(gl_PointCoord - .5)); if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,transparent:!0,depthWrite:!1,blending:n?yi:wo}),this.points=new Cr(s,this.mat),this.points.frustumCulled=!1,this.geo=s}spawn(e,t,n,s,o,r,a,l,c=0,h=0){const f=this.head,u=f*3;this.head=(this.head+1)%this.n,this.pos[u]=e[0],this.pos[u+1]=e[1],this.pos[u+2]=e[2],this.vel[u]=t[0],this.vel[u+1]=t[1],this.vel[u+2]=t[2],this.life[f]=0,this.max[f]=Math.max(.02,n),this.s0[f]=s,this.s1[f]=o,this.c0[u]=r[0],this.c0[u+1]=r[1],this.c0[u+2]=r[2],this.c1[u]=a[0],this.c1[u+1]=a[1],this.c1[u+2]=a[2],this.a0[f]=l,this.grav[f]=c,this.drag[f]=h,this.rot[f]=Math.random()*6.283,this.rv[f]=(Math.random()-.5)*1.6}update(e,t){this.mat.uniforms.uScale.value=t;for(let s=0;s<this.n;s++){if(this.life[s]>=this.max[s]){this.alpha[s]!==0&&(this.alpha[s]=0,this.size[s]=0);continue}this.life[s]+=e;const o=s*3,r=Math.min(1,this.life[s]/this.max[s]),a=Math.exp(-this.drag[s]*e);this.vel[o+1]-=this.grav[s]*e,this.vel[o]*=a,this.vel[o+1]*=a,this.vel[o+2]*=a,this.pos[o]+=this.vel[o]*e,this.pos[o+1]+=this.vel[o+1]*e,this.pos[o+2]+=this.vel[o+2]*e,this.size[s]=this.s0[s]+(this.s1[s]-this.s0[s])*Math.sqrt(r);for(let l=0;l<3;l++)this.col[o+l]=this.c0[o+l]+(this.c1[o+l]-this.c0[o+l])*r;this.alpha[s]=this.a0[s]*Math.min(1,this.life[s]*12)*Math.pow(1-r,1.4),this.rot[s]+=this.rv[s]*e}const n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=n.aRot.needsUpdate=!0}}function $2(i){const{scene:e,camera:t,isMobile:n}=i,s=n?.55:1,o=new Sh(n?900:1800,Yr("fire"),!0),r=new Sh(n?500:1e3,Yr("spark"),!0),a=new Sh(n?700:1400,Yr("smoke"),!1);o.points.renderOrder=3,r.points.renderOrder=4,a.points.renderOrder=2,e.add(a.points,o.points,r.points);const l=Yr("flash"),c=Yr("ring"),h=[];for(let W=0;W<14;W++){const F=new dc(new Ia({map:l,color:16754784,blending:yi,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));F.visible=!1,e.add(F),h.push({s:F,t:1,d:1,r:1})}const f=[];for(let W=0;W<8;W++){const F=new Me(new Di(2,2),new Pn({map:c,transparent:!0,depthWrite:!1,opacity:0,blending:yi,fog:!1}));F.rotation.x=-Math.PI/2,F.visible=!1,e.add(F),f.push({m:F,t:1,d:1,r:1})}const u=n?70:140,p=new Ce({color:16777215,roughness:.75,metalness:.25}),m=new os(new Gt(1,.22,.45),p,u);m.frustumCulled=!1,m.castShadow=!0;{const W=[5980722,3812386,9212567,7227950,4869973,11052186],F=new Ue;for(let te=0;te<u;te++)m.setColorAt(te,F.setHex(W[te%W.length]).multiplyScalar(.8+Math.random()*.4))}const x=new Float32Array(u*3),v=new Float32Array(u*3),g=new Float32Array(u*3),d=new Float32Array(u*3),M=new Float32Array(u).fill(9),_=new Float32Array(u);let I=0;const A=new dt,T=new mi,E=new Ni,b=new C,y=new C;for(let W=0;W<u;W++)A.makeScale(0,0,0),m.setMatrixAt(W,A);e.add(m);const D=new Na(16751168,0,120,1.6);e.add(D);const N=260,k=new Float32Array(N*6),H=new Float32Array(N*6),z=new qt;z.setAttribute("position",new Ut(k,3).setUsage(On)),z.setAttribute("color",new Ut(H,3).setUsage(On));const U=new cf(z,new mc({vertexColors:!0,transparent:!0,blending:yi,depthWrite:!1,fog:!1}));U.frustumCulled=!1,e.add(U);const G=document.createElement("div");G.id="dmgLayer",document.body.appendChild(G);const O=[];for(let W=0;W<26;W++){const F=document.createElement("div");F.className="dmg",F.style.display="none",G.appendChild(F),O.push({d:F,t:9,p:new C})}let ne=0;const V=(W,F)=>W+Math.random()*(F-W),ee=(W,F)=>i.waveH(W,F),ye={objects:[o.points,r.points,a.points,U,m,...h.map(W=>W.s),...f.map(W=>W.m)],fire:o,spark:r,smoke:a,explode(W,F=1){const te=Math.round((24+18*F)*s);for(let X=0;X<te;X++){const le=Math.random()*6.283,De=Math.random(),Fe=V(4,14)*Math.sqrt(F);o.spawn([W.x,W.y+.5,W.z],[Math.cos(le)*Fe*De,V(3,12)*Math.sqrt(F),Math.sin(le)*Fe*De],V(.45,1.1),V(2,4)*F,V(5,9)*F,[5,3.2,1.4],[1.2,.25,.05],.95,-2,1.8)}for(let X=0;X<te*.7;X++){const le=Math.random()*6.283,De=V(1,5)*Math.sqrt(F);a.spawn([W.x+Math.cos(le)*F,W.y+V(.5,3),W.z+Math.sin(le)*F],[Math.cos(le)*De,V(2,6),Math.sin(le)*De],V(3,6)+F,V(3,6)*F,V(12,22)*F,[.12,.11,.1],[.32,.31,.3],.85,-.6,.6)}for(let X=0;X<te;X++){const le=Math.random()*6.283,De=V(10,30);r.spawn([W.x,W.y+1,W.z],[Math.cos(le)*De,V(6,22),Math.sin(le)*De],V(.5,1.4),.35,.1,[6,4,1.6],[2,.4,.05],1,14,.4)}for(let X=0;X<40*F*s;X++){const le=Math.random()*6.283,De=Math.random()*3*F;i.emitW(W.x+Math.cos(le)*De,ee(W.x,W.z),W.z+Math.sin(le)*De,Math.cos(le)*V(1,5),V(5,13)*Math.sqrt(F),Math.sin(le)*V(1,5),V(1.2,2.4),V(.8,1.6)*F)}for(let X=0;X<Math.min(3,1+Math.floor(F));X++){const le=h.find(De=>De.t>=De.d)||h[0];le.t=-X*.07,le.d=.55+.15*F,le.r=(6+4*X)*F,le.s.position.set(W.x+V(-1,1)*F,W.y+1.5*F+X,W.z+V(-1,1)*F),le.s.visible=!0}const ue=f.find(X=>X.t>=X.d)||f[0];ue.t=0,ue.d=1.6+F*.3,ue.r=9*F,ue.m.position.set(W.x,ee(W.x,W.z)+.15,W.z),ue.m.visible=!0;for(let X=0;X<Math.round(8*F*s);X++)ye.debris(W,F);D.position.set(W.x,W.y+4,W.z),D.intensity=600*F,D.distance=60+40*F},debris(W,F=1){const te=I,ue=te*3,X=Math.random()*6.283,le=V(5,16)*Math.sqrt(F);I=(I+1)%u,x[ue]=W.x,x[ue+1]=W.y+1,x[ue+2]=W.z,v[ue]=Math.cos(X)*le,v[ue+1]=V(6,18),v[ue+2]=Math.sin(X)*le,g[ue]=Math.random()*6,g[ue+1]=Math.random()*6,g[ue+2]=Math.random()*6,d[ue]=V(-8,8),d[ue+1]=V(-8,8),d[ue+2]=V(-8,8),M[te]=0,_[te]=V(.16,.6)*Math.sqrt(F)},sparks(W,F=8){for(let te=0;te<F*s;te++){const ue=Math.random()*6.283;r.spawn([W.x,W.y,W.z],[Math.cos(ue)*V(3,10),V(2,9),Math.sin(ue)*V(3,10)],V(.2,.5),.22,.05,[8,6,2.5],[3,.8,.1],1,12,.5)}o.spawn([W.x,W.y,W.z],[0,.5,0],.09,1.2,.4,[6,4,2],[2,.6,.1],.9)},splash(W,F=1){const te=ee(W.x,W.z);for(let ue=0;ue<9*F*s;ue++)i.emitW(W.x+V(-.4,.4),te,W.z+V(-.4,.4),V(-.8,.8),V(3,7)*Math.sqrt(F),V(-.8,.8),V(.7,1.3),V(.25,.5)*F)},muzzle(W,F,te=1){o.spawn([W.x+F.x*.4,W.y+F.y*.4,W.z+F.z*.4],[F.x*6,F.y*6,F.z*6],.06,1.1*te,.6*te,[9,6.5,3],[4,1.5,.3],1),Math.random()<.5&&a.spawn([W.x,W.y,W.z],[F.x*2,1,F.z*2],.9,.5*te,2.2*te,[.5,.5,.5],[.6,.6,.6],.25,-.3,1)},tracer(W,F,te,ue){if(W>=N)return;const X=W*6;k[X]=F.x,k[X+1]=F.y,k[X+2]=F.z,k[X+3]=te.x,k[X+4]=te.y,k[X+5]=te.z,H[X]=ue[0],H[X+1]=ue[1],H[X+2]=ue[2],H[X+3]=ue[0]*.15,H[X+4]=ue[1]*.15,H[X+5]=ue[2]*.15},NTR:N,tracerEnd(W){for(let F=W;F<N;F++){const te=F*6;k[te]===0&&k[te+3]===0||k.fill(0,te,te+6)}z.attributes.position.needsUpdate=z.attributes.color.needsUpdate=!0},burn(W,F,te,ue=0,X=0){let le=34*F*te*s*3;for(;le>0;)(le>=1||Math.random()<le)&&(o.spawn([W.x+V(-.7,.7)*F,W.y+V(0,.4),W.z+V(-.7,.7)*F],[ue*.6+V(-.5,.5),V(2.5,5)*F,X*.6+V(-.5,.5)],V(.45,.9),V(.8,1.4)*F,V(.2,.5),[5,2.6,.8],[1.4,.2,.03],.9,-1,.5),Math.random()<.55&&a.spawn([W.x,W.y+1.2*F,W.z],[ue*.5+V(-.6,.6),V(2.5,4.5),X*.5+V(-.6,.6)],V(3,5.5),V(1.2,2)*F,V(4.5,8)*F,[.07,.065,.06],[.2,.2,.2],.5,-.3,.3)),le-=1},blackSmoke(W,F,te,ue=0,X=0){Math.random()<14*F*te*s&&a.spawn([W.x+V(-.5,.5),W.y,W.z+V(-.5,.5)],[ue*.5+V(-.4,.4),V(2,3.6),X*.5+V(-.4,.4)],V(4,6.5),V(1.5,2.5),V(7,12)*F,[.06,.06,.06],[.22,.22,.22],.5,-.2,.25)},whiteScreen(W,F){if(Math.random()<30*F*s*2){const te=Math.random()*6.283,ue=V(6,26);a.spawn([W.x+Math.cos(te)*ue,ee(W.x,W.z)+V(.5,3),W.z+Math.sin(te)*ue],[V(-1,1),V(.3,1.2),V(-1,1)],V(6,9),V(8,12),V(18,28),[.92,.93,.95],[.85,.86,.88],.8,-.05,.2)}},rocketTrail(W,F,te,ue=1){o.spawn([W.x,W.y,W.z],[-F.x*8+V(-1,1),-F.y*8+V(-1,1),-F.z*8+V(-1,1)],.12,.9*ue,.3,[8,5,2],[3,.6,.1],1);let X=60*te;for(;X>0;)(X>=1||Math.random()<X)&&a.spawn([W.x,W.y,W.z],[V(-.4,.4),V(.2,.8),V(-.4,.4)],V(1.6,2.6),.5*ue,V(3,5)*ue,[.75,.74,.72],[.55,.55,.55],.55,-.15,.6),X-=1},glitter(W,F){for(let te=0;te<46*s;te++){const ue=Math.random()*6.283,X=V(2,8);r.spawn([W.x,W.y,W.z],[Math.cos(ue)*X,V(3,11),Math.sin(ue)*X],V(.6,1.3),V(.25,.5),.05,[F[0]*6,F[1]*6,F[2]*6],[F[0]*2,F[1]*2,F[2]*2],1,6,1.2)}},number(W,F,te=""){const ue=O[ne];ne=(ne+1)%O.length,ue.t=0,ue.p.copy(W),ue.d.textContent=F,ue.d.className="dmg "+te,ue.d.style.display="",ue.ox=V(-14,14)},update(W,F){o.update(W,F),r.update(W,F),a.update(W,F);for(const X of h){if(X.t>=X.d){X.s.visible&&(X.s.visible=!1);continue}X.t+=W;const le=Math.max(0,X.t/X.d),De=Math.max(.01,X.r*(.35+.9*Math.sqrt(le))),Fe=wi.smoothstep(X.s.position.distanceTo(t.position),De*.6,De*1.6);X.s.material.opacity=X.t<0?0:.8*Math.pow(1-le,1.6)*Fe,X.s.scale.setScalar(De),X.s.material.color.setRGB(3.5,2.4-le*1.4,1.4-le*1.2)}for(const X of f){if(X.t>=X.d){X.m.visible&&(X.m.visible=!1);continue}X.t+=W;const le=X.t/X.d;X.m.scale.setScalar(X.r*(.2+le*1.4)),X.m.material.opacity=.55*(1-le)*(1-le)}D.intensity*=Math.exp(-W*9);for(let X=0;X<u;X++){if(M[X]>6)continue;M[X]+=W;const le=X*3,De=ee(x[le],x[le+2]);x[le+1]>De?v[le+1]-=9.8*W:(v[le+1]<-4&&Math.random()<.5&&ye.splash({x:x[le],z:x[le+2]},.6),v[le]*=.9,v[le+2]*=.9,v[le+1]=-.4,d[le]*=.9,d[le+1]*=.9),x[le]+=v[le]*W,x[le+1]+=v[le+1]*W,x[le+2]+=v[le+2]*W,g[le]+=d[le]*W,g[le+1]+=d[le+1]*W,g[le+2]+=d[le+2]*W;const Fe=_[X]*(M[X]>4.5?Math.max(0,1-(M[X]-4.5)/1.5):1);T.setFromEuler(E.set(g[le],g[le+1],g[le+2])),y.set(x[le],x[le+1],x[le+2]),b.setScalar(Math.max(1e-4,Fe)),A.compose(y,T,b),m.setMatrixAt(X,A),M[X]<1.2&&x[le+1]>De+.5&&Math.random()<.4&&a.spawn([x[le],x[le+1],x[le+2]],[0,.5,0],1.2,.6,2.2,[.1,.1,.1],[.3,.3,.3],.5)}m.instanceMatrix.needsUpdate=!0;const te=innerWidth,ue=innerHeight;for(const X of O){if(X.t>1.1){X.d.style.display!=="none"&&(X.d.style.display="none");continue}if(X.t+=W,y.copy(X.p).project(t),y.z>1){X.d.style.display="none";continue}const le=(y.x*.5+.5)*te+X.ox,De=(-y.y*.5+.5)*ue-X.t*46;X.d.style.transform=`translate(${le|0}px,${De|0}px) translate(-50%,-100%) scale(${(1+.4*Math.max(0,.15-X.t)/.15).toFixed(2)})`,X.d.style.opacity=Math.min(1,(1.1-X.t)*3).toFixed(2)}}};return ye}const j2=150,K2=3;let Hl=[];function Mf(i,e,t=!1,n=""){Hl.push({el:i,d:e,khoa:t,mau:n})}function Z2(){Hl.sort((e,t)=>t.khoa-e.khoa||e.d-t.d);let i=0;for(const e of Hl){const t=i<K2&&(e.khoa||e.d<j2);t&&i++,e.el._chu!==t&&(e.el._chu=t,e.el.classList.toggle("dot",!t)),e.mau&&e.el._mau!==e.mau&&(e.el._mau=e.mau,e.el.style.setProperty("--c",e.mau))}Hl=[]}const Wi=[{id:"thuong",ten:"Thường",col:"#c9d3e0",k:1,w:60},{id:"hiem",ten:"Hiếm",col:"#4fb3ff",k:1.5,w:27},{id:"quy",ten:"Quý",col:"#b46cff",k:2.1,w:10},{id:"ht",ten:"Huyền thoại",col:"#ffb300",k:3,w:3}],Rp={troi:[60,27,10,3],haitac:[34,38,21,7],trum:[0,0,62,38]},Sl=i=>(Math.round(i*10)/10).toString().replace(".",","),Ri={giap:{ten:"Tấm giáp thép",loai:"nang-cap",w:9,desc:i=>`Giáp +${Sl(5*i)} %`,viet:"GIÁP"},"hoa-luc":{ten:"Đạn pháo cải tiến",loai:"nang-cap",w:9,desc:i=>`Hoả lực +${Sl(10*i)} %`,viet:"HL"},"dong-co":{ten:"Động cơ tăng áp",loai:"nang-cap",w:8,desc:i=>`Tốc độ +${Sl(6*i)} %`,viet:"ĐC"},"banh-lai":{ten:"Bánh lái thuỷ lực",loai:"nang-cap",w:7,desc:i=>`Lái +${Sl(12*i)} %`,viet:"LÁI"},"than-tau":{ten:"Gia cố thân tàu",loai:"nang-cap",w:8,desc:i=>`Thân tàu tối đa +${Math.round(20*i)}`,viet:"TT"},radar:{ten:"Radar cải tiến",loai:"nang-cap",w:3,desc:()=>"Radar hiện mọi thùng hàng và hải tặc ở xa",viet:"RD"},"sung-tieu-lien":{ten:"Súng tiểu liên chiến sĩ",loai:"vu-khi",w:6,desc:()=>"Ba chiến sĩ ở mũi tàu bắn · tầm 150 m",viet:"TL"},"sung-may":{ten:"Súng máy 12,7 mm",loai:"vu-khi",w:6,desc:()=>"Tháp súng mũi tàu · tầm 270 m · kèm 200 viên",viet:"12,7"},"phao-nuoc":{ten:"Pháo nước",loai:"vu-khi",w:4,desc:()=>"Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu",viet:"PN"},"ten-lua":{ten:"Tên lửa",loai:"vu-khi",w:6,desc:i=>`+${Math.round(3*i)} quả tên lửa tự dẫn · tầm 500 m`,viet:"TL"},"hop-dan":{ten:"Hộp đạn 12,7 mm",loai:"dan",w:8,desc:i=>`+${Math.round(150*i)} viên đạn súng máy`,viet:"ĐẠN"},"binh-chua-chay":{ten:"Bình chữa cháy",loai:"dung",w:7,desc:()=>"+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)",viet:"CC"},"bo-sua-chua":{ten:"Bộ sửa chữa",loai:"dung",w:8,desc:()=>"+1 bộ · hồi 40 thân tàu (phím X)",viet:"SC"},"man-khoi":{ten:"Lựu đạn khói",loai:"dung",w:5,desc:()=>"+1 quả · 8 giây màn khói, địch bắn trượt (phím V)",viet:"KHÓI"}},J2={"nang-cap":"Nâng cấp","vu-khi":"Vũ khí",dan:"Đạn dược",dung:"Đồ dùng"},yf={},nr=new Map,sm=[];function Sf(i){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,54,6,64,64,64);n.addColorStop(0,"#1d3a6b"),n.addColorStop(1,"#081428"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="rgba(242,183,5,.85)",t.lineWidth=4,t.beginPath(),t.arc(64,64,46,0,7),t.stroke();const s=Ri[i]||{viet:i==="co-hai-tac"?"☠":"?"};return t.fillStyle="#ffd54a",t.font='900 30px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(s.viet,64,66),e.toDataURL()}function om(i){const e=yf[i]||={img:null,ok:!1,tries:0,ph:Sf(i)},t=new Image;t.onload=()=>{e.img=t,e.ok=!0;for(const n of nr.get(i)||[])n.style.backgroundImage=`url("${t.src}")`;sm.forEach(n=>n(i))},t.onerror=()=>{++e.tries<40&&setTimeout(()=>om(i),12e3)},t.src=`./vat-pham/${i}.webp`+(e.tries?`?r=${Date.now()}`:"")}[...Object.keys(Ri),"co-hai-tac"].forEach(om);const Q2=i=>{const e=yf[i];return e&&e.ok?e.img.src:e?e.ph:Sf(i)};function na(i,e){i._ico&&nr.get(i._ico)&&nr.get(i._ico).delete(i),i._ico=e,nr.has(e)||nr.set(e,new Set),nr.get(e).add(i),i.style.backgroundImage=`url("${Q2(e)}")`}function Cp(i,e,t){t=t||document.createElement("canvas"),t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256);const s=Wi[e].col,o=yf[i],r=n.createRadialGradient(128,128,70,128,128,127);if(r.addColorStop(0,s+"cc"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(0,0,256,256),n.fillStyle="#071226",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.save(),n.beginPath(),n.arc(128,128,90,0,7),n.clip(),o&&o.ok)n.drawImage(o.img,38,38,180,180);else{const c=new Image;c.src=o?o.ph:Sf(i),c.complete?n.drawImage(c,38,38,180,180):(n.fillStyle="#ffd54a",n.font="900 44px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((Ri[i]||{}).viet||"?",128,130))}const a=n.createLinearGradient(0,38,0,218);a.addColorStop(0,"rgba(255,255,255,.18)"),a.addColorStop(.45,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.restore();const l=n.createLinearGradient(0,30,0,226);l.addColorStop(0,"#ffffff"),l.addColorStop(.25,s),l.addColorStop(.8,s),l.addColorStop(1,"#202838"),n.strokeStyle=l,n.lineWidth=12,n.beginPath(),n.arc(128,128,98,0,7),n.stroke(),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=2,n.beginPath(),n.arc(128,128,91,0,7),n.stroke();for(let c=0;c<=e;c++){const h=128+(c-e/2)*20,f=226;n.fillStyle=s,n.strokeStyle="#071226",n.lineWidth=3,n.beginPath();for(let u=0;u<10;u++){const p=u%2?4:9,m=-Math.PI/2+u*Math.PI/5;n.lineTo(h+Math.cos(m)*p,f+Math.sin(m)*p)}n.closePath(),n.stroke(),n.fill()}return t}function eS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=["#8a5a30","#7a4e28","#956436","#6e4422"];for(let r=0;r<6;r++)t.fillStyle=n[r%4],t.fillRect(r*256/6,0,256/6,256);for(let r=0;r<500;r++){t.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"190,140,90"},${(.08+Math.random()*.14).toFixed(2)})`,t.lineWidth=1;const a=Math.random()*256;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(Math.random()-.5)*8,256*.3,a+(Math.random()-.5)*8,256*.7,a+(Math.random()-.5)*6,256),t.stroke()}for(let r=0;r<=6;r++)t.fillStyle="rgba(20,10,4,.75)",t.fillRect(r*256/6-2,0,4,256);t.fillStyle="rgba(30,20,10,.85)";for(let r=0;r<6;r++)for(const a of[18,238])t.beginPath(),t.arc(r*256/6+256/12,a,3.5,0,7),t.fill();const s=t.createLinearGradient(0,256*.6,0,256);s.addColorStop(0,"rgba(20,30,20,0)"),s.addColorStop(1,"rgba(30,45,25,.55)"),t.fillStyle=s,t.fillRect(0,0,256,256),t.fillStyle="rgba(235,230,215,.85)",t.font='900 34px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.globalAlpha=.75,t.fillText("HÀNG CỨU HỘ",256/2,256/2-14),t.font='800 22px "Be Vietnam Pro", Arial',t.fillText("▲ ▲ ▲",256/2,256/2+22),t.restore();const o=new xn(e);return o.colorSpace=Wt,o.anisotropy=8,o}function tS(i){const{scene:e,camera:t,ship:n,game:s}=i,o=eS(),r={wood:new Ce({map:o,bumpMap:o,bumpScale:1.2,roughness:.82}),iron:new Ce({color:2830133,roughness:.42,metalness:.8}),rust:new Ce({color:6963238,roughness:.7,metalness:.4}),float:new dn({color:16734740,roughness:.38,clearcoat:.7,clearcoatRoughness:.2}),tape:new Ce({color:15921902,roughness:.3,emissive:16777215,emissiveIntensity:.12}),rope:new Ce({color:13220234,roughness:.95})},a={crate:new Gt(1.6,1.1,1.1),band:new Gt(.1,1.16,1.16),edge:new Gt(1.66,.08,.08),float:new us(.27,1.3,6,16),tape:new vn(.28,.28,.09,16),rope:new Ds(.62,.025,6,20),beam:(()=>{const z=new vn(1,1,80,20,1,!0);return z.translate(0,40,0),z})(),halo:new Di(1,1),ring:new Ds(1.75,.05,8,56),lamp:new wn(.12,10,8)},l=(z,U)=>new Qt({uniforms:{uCol:{value:new Ue(z)},uA:{value:U},uT:{value:0}},vertexShader:`varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,transparent:!0,depthWrite:!1,blending:yi,side:gn,fog:!1}),c=(()=>{const z=document.createElement("canvas");z.width=z.height=128;const U=z.getContext("2d"),G=U.createRadialGradient(64,64,0,64,64,64);return G.addColorStop(0,"rgba(255,255,255,.55)"),G.addColorStop(.35,"rgba(255,255,255,.15)"),G.addColorStop(.72,"rgba(255,255,255,.75)"),G.addColorStop(.8,"rgba(255,255,255,.2)"),G.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=G,U.fillRect(0,0,128,128),new xn(z)})(),h={},f=(z,U)=>{const G=z+"|"+U;if(h[G])return h[G].tex;const O=Cp(z,U),ne=new xn(O);return ne.colorSpace=Wt,ne.anisotropy=4,h[G]={c:O,tex:ne,id:z,ri:U},ne};sm.push(z=>{for(const U of Object.values(h))U.id===z&&(Cp(U.id,U.ri,U.c),U.tex.needsUpdate=!0)});const u=[];let p=0,m=!1;const x=(z,U)=>z+Math.random()*(U-z),v=z=>{const U=Rp[z]||Rp.troi;let G=Math.random()*U.reduce((O,ne)=>O+ne,0);for(let O=0;O<4;O++)if(G-=U[O],G<0)return O;return 0},g=()=>{const z=Object.keys(Ri).filter(O=>i.itemOk(O));let U=0;for(const O of z)U+=Ri[O].w;let G=Math.random()*U;for(const O of z)if(G-=Ri[O].w,G<0)return O;return z[0]};function d(z,U,G,O,ne="troi"){p++,G||(G=!m&&p>=6&&i.itemOk("sung-may")?"sung-may":g()),G==="sung-may"&&(m=!0),O===void 0&&(O=v(ne));const V=new Ue(Wi[O].col),ee=new yt,ye=new yt,W=new yt;ee.add(ye,W),ee.position.set(z,0,U),e.add(ee);const F=R=>(R.castShadow=!0,R.receiveShadow=!0,R),te=F(new Me(a.crate,r.wood));te.position.y=.42,ye.add(te);for(const R of[-.55,.55]){const fe=F(new Me(a.band,r.iron));fe.position.set(R,.42,0),ye.add(fe)}for(const[R,fe]of[[.97,.55],[.97,-.55],[-.13,.55],[-.13,-.55]]){const se=new Me(a.edge,r.rust);se.position.set(0,R,fe),ye.add(se)}for(const R of[-1,1]){const fe=F(new Me(a.float,r.float));fe.rotation.z=Math.PI/2,fe.position.set(0,.02,R*.82),ye.add(fe);for(const se of[-.42,.42]){const Z=new Me(a.tape,r.tape);Z.rotation.z=Math.PI/2,Z.position.set(se,.02,R*.82),ye.add(Z)}for(const se of[-.2,.2]){const Z=new Me(a.rope,r.rope);Z.position.set(se,.25,R*.5),Z.scale.set(1,1.1,.75),ye.add(Z)}}const ue=new Me(a.lamp,new Pn({color:V.clone().multiplyScalar(4)}));ue.position.set(0,1.04,0),ye.add(ue),ye.scale.setScalar(1.45);const X=new Me(a.beam,l(V,.55));X.scale.set(1.5,1,1.5);const le=new Me(a.beam,l(V.clone().lerp(new Ue(1,1,1),.45),.9));le.scale.set(.38,1,.38);const De=new Me(a.halo,new Pn({map:c,color:V,transparent:!0,opacity:.8,depthWrite:!1,blending:yi,fog:!1}));De.rotation.x=-Math.PI/2,De.scale.setScalar(10);const Fe=new dc(new Ia({map:f(G,O),transparent:!0,depthWrite:!1,fog:!1}));Fe.scale.setScalar(3.6),Fe.position.y=5.2,Fe.renderOrder=6;const at=new Me(a.ring,new Pn({color:V.clone().multiplyScalar(2.2),transparent:!0,opacity:.85,fog:!1}));at.position.y=5.2;const _e=at.clone();_e.scale.setScalar(.86),X.renderOrder=le.renderOrder=2,W.add(X,le,De,Fe,at,_e);const Q={root:ee,body:ye,fxg:W,b1:X,b2:le,halo:De,badge:Fe,ring:at,ring2:_e,id:G,ri:O,col:V,spin:x(0,6),drift:x(-.3,.3),pull:0,picked:!1,t:0,src:ne};return u.push(Q),Q}function M(){for(let z=0;z<30;z++){const U=Math.random()<.65,G=n.head+(U?x(-1.6,1.6):x(0,6.283)),O=x(180,700),ne=n.pos.x+Math.cos(G)*O,V=n.pos.z-Math.sin(G)*O;if(!(i.avoid(ne,V)||u.some(ee=>Math.hypot(ee.root.position.x-ne,ee.root.position.z-V)<120)))return d(ne,V)}return null}function _(){const z=Math.cos(n.head),U=-Math.sin(n.head),G=-U,O=z;[["sung-tieu-lien",135,14],["binh-chua-chay",190,-26],["giap",248,8]].forEach(([ne,V,ee],ye)=>d(n.pos.x+z*V+G*ee,n.pos.z+U*V+O*ee,ne,ye===2?1:0))}const I=document.getElementById("marks"),A=[],T=new C,E=document.createElement("div");E.id="vpCard",E.innerHTML='<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>',document.body.appendChild(E);const b=[];let y=0,D=!1;function N(z,U,G){b.push({id:z,ri:U,txt:G})}function k(){const z=b.shift();if(!z)return;const U=Wi[z.ri],G=Ri[z.id];E.style.setProperty("--rc",U.col),na(E.querySelector(".vpi"),z.id),E.querySelector("i").textContent=`${U.ten} · ${J2[G.loai]}`,E.querySelector("b").textContent=G.ten,E.querySelector("span").textContent=z.txt,E.classList.remove("in"),E.offsetWidth,E.classList.add("in"),D=!0,y=0}return{crates:u,drop:d,chapterOne:_,showCard:N,RAR:Wi,ITEMS:Ri,dropFrom(z,U,G){if(G==="trum")for(let O=0;O<3;O++){const ne=O*2.1;d(z+Math.cos(ne)*16,U+Math.sin(ne)*16,void 0,void 0,"trum")}else d(z,U,void 0,void 0,"haitac")},update(z,U){s.started&&u.filter(V=>V.src==="troi").length<6&&M();for(let V=u.length-1;V>=0;V--){const ee=u[V],ye=ee.root.position;ee.t+=z;const W=n.pos.x-ye.x,F=n.pos.z-ye.z,te=Math.hypot(W,F);if(te>1400&&!ee.picked){e.remove(ee.root),u.splice(V,1);continue}const ue=Math.cos(n.head),X=-Math.sin(n.head),le=Math.max(-9,Math.min(9,-(W*ue+F*X))),De=n.pos.x+ue*le,Fe=n.pos.z+X*le,at=Math.hypot(De-ye.x,Fe-ye.z);if(!ee.picked&&s.started&&i.canPick()&&at<26){ee.pull=Math.min(ee.pull+z*30,34);const Z=ee.pull*z/Math.max(at,.01);if(ye.x+=(De-ye.x)*Math.min(1,Z),ye.z+=(Fe-ye.z)*Math.min(1,Z),at<10){ee.picked=!0,ee.t=0;const oe=i.onPickup(ee.id,ee.ri,Wi[ee.ri].k)||Ri[ee.id].desc(Wi[ee.ri].k);N(ee.id,ee.ri,oe),i.sfx("nhat",ee.ri),i.fx.glitter({x:ye.x,y:2.5,z:ye.z},[ee.col.r,ee.col.g,ee.col.b])}}if(ee.picked){const Z=Math.min(1,ee.t/.45);ee.root.scale.setScalar(Math.max(.01,1-Z)),ye.y+=z*9,Z>=1&&(e.remove(ee.root),u.splice(V,1));continue}ye.x+=Math.cos(ee.drift)*.25*z,ye.z+=Math.sin(ee.drift)*.25*z;const _e=i.waveH(ye.x,ye.z);ye.y=_e-.25,ee.body.rotation.set((i.waveH(ye.x,ye.z+1.2)-i.waveH(ye.x,ye.z-1.2))*.5,ee.spin+U*.05,-(i.waveH(ye.x+1.2,ye.z)-i.waveH(ye.x-1.2,ye.z))*.5),ee.badge.position.y=5.2+Math.sin(U*1.6+ee.spin)*.35,ee.ring.position.y=ee.ring2.position.y=ee.badge.position.y,ee.ring.rotation.set(Math.PI/2+Math.sin(U*.9+ee.spin)*.25,U*1.6,0),ee.ring2.rotation.set(U*1.3,Math.PI/2,U*.7),ee.halo.position.y=.33;const Q=.5+.5*Math.sin(U*2.4+ee.spin);ee.halo.scale.setScalar(9+Q*2.5),ee.halo.material.opacity=.55+.35*Q;const R=Math.min(1,Math.max(0,(te-60)/600)),fe=Math.max(1.2+R*3,te*.011),se=Math.max(.32+R*.8,te*.0035);ee.b1.scale.set(fe,1,fe),ee.b2.scale.set(se,1,se),ee.b1.material.uniforms.uT.value=ee.b2.material.uniforms.uT.value=U+ee.spin,ee.badge.scale.setScalar(3.6+R*4)}const G=innerWidth,O=innerHeight;let ne=0;for(const V of u){if(V.picked)continue;const ee=V.root.position,ye=Math.hypot(ee.x-n.pos.x,ee.z-n.pos.z);if(ye>380||(T.set(ee.x,ee.y+8.4,ee.z).project(t),T.z>1||Math.abs(T.x)>1||Math.abs(T.y)>1))continue;let W=A[ne];W||(W=document.createElement("div"),W.className="mk vpk",I.appendChild(W),A.push(W)),ne++;const F=`${Ri[V.id].ten} · ${Math.round(ye)} m`;W._t!==F&&(W._t=F,W.textContent=F),W.style.borderLeftColor=Wi[V.ri].col,W.style.color=V.ri?Wi[V.ri].col:"",W.style.display="",W.style.transform=`translate(${(T.x*.5+.5)*G|0}px,${(-T.y*.5+.5)*O|0}px) translate(-50%,-100%)`,Mf(W,ye,!1,Wi[V.ri].col)}for(let V=ne;V<A.length;V++)A[V].style.display="none";D?(y+=z,y>2.9&&(E.classList.remove("in"),D=!1,y=0)):b.length&&(y+=z,y>.35&&k())},radar(z,U,G,O,ne){for(const V of u){if(V.picked)continue;const ee=V.root.position,ye=Math.hypot(ee.x-n.pos.x,ee.z-n.pos.z);if(!ne&&ye>450)continue;let[W,F]=U(ee.x,ee.z);const te=Math.hypot(W-G,F-G)>G-6;if(te){if(!ne)continue;const ue=Math.atan2(F-G,W-G);W=G+Math.cos(ue)*(G-6),F=G+Math.sin(ue)*(G-6)}z.fillStyle=Wi[V.ri].col,z.globalAlpha=te?.6:.95,z.beginPath(),z.moveTo(W,F-4),z.lineTo(W+3.5,F),z.lineTo(W,F+4),z.lineTo(W-3.5,F),z.fill()}z.globalAlpha=1},map(z,U){for(const G of u){if(G.picked)continue;const[O,ne]=U(G.root.position.x,G.root.position.z);z.fillStyle=Wi[G.ri].col,z.beginPath(),z.moveTo(O,ne-6),z.lineTo(O+5,ne),z.lineTo(O,ne+6),z.lineTo(O-5,ne),z.fill()}},objects:()=>u.map(z=>z.fxg)}}const $r=new C;function Ei(i,e,t,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;$r.copy(e),$r[n]=0,$r.normalize();const c=.5*r/(r+a),h=1-$r.angleTo(i)/l;return Math.sign($r[t])===1?h*c:a/(r+a)+c+c*(1-h)}class nS extends Gt{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,m=new C,x=.5/s;for(let v=0,g=0;v<h.length;v+=3,g+=2)switch(a.fromArray(h,v),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[v+0]=c.x*Math.sign(a.x)+l.x*o,h[v+1]=c.y*Math.sign(a.y)+l.y*o,h[v+2]=c.z*Math.sign(a.z)+l.z*o,f[v+0]=l.x,f[v+1]=l.y,f[v+2]=l.z,Math.floor(v/p)){case 0:m.set(1,0,0),u[g+0]=Ei(m,l,"z","y",o,n),u[g+1]=1-Ei(m,l,"y","z",o,t);break;case 1:m.set(-1,0,0),u[g+0]=1-Ei(m,l,"z","y",o,n),u[g+1]=1-Ei(m,l,"y","z",o,t);break;case 2:m.set(0,1,0),u[g+0]=1-Ei(m,l,"x","z",o,e),u[g+1]=Ei(m,l,"z","x",o,n);break;case 3:m.set(0,-1,0),u[g+0]=1-Ei(m,l,"x","z",o,e),u[g+1]=1-Ei(m,l,"z","x",o,n);break;case 4:m.set(0,0,1),u[g+0]=1-Ei(m,l,"x","y",o,e),u[g+1]=1-Ei(m,l,"y","x",o,t);break;case 5:m.set(0,0,-1),u[g+0]=Ei(m,l,"x","y",o,e),u[g+1]=1-Ei(m,l,"y","x",o,t);break}}}function rm(i,e,t,n,s="#f1ece0"){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.fillStyle=s,i.strokeStyle=s,i.lineCap="round",i.lineWidth=14;for(const o of[.7,-.7]){i.save(),i.rotate(o),i.beginPath(),i.moveTo(-62,0),i.lineTo(62,0),i.stroke();for(const r of[-62,62])i.beginPath(),i.arc(r,-7,9,0,7),i.arc(r,7,9,0,7),i.fill();i.restore()}i.beginPath(),i.ellipse(0,-14,36,34,0,0,7),i.fill(),i.fillRect(-20,6,40,26),i.fillStyle="#121316",i.beginPath(),i.ellipse(-14,-14,10,11,0,0,7),i.ellipse(14,-14,10,11,0,0,7),i.fill(),i.beginPath(),i.moveTo(0,-2),i.lineTo(-5,8),i.lineTo(5,8),i.fill();for(let o=-2;o<=2;o++)i.fillRect(o*7-1.5,20,3,12);i.restore()}const bh={};function iS(i){if(bh[i])return bh[i];const e=1024,t=256,n=document.createElement("canvas");n.width=e,n.height=t;const s=n.getContext("2d"),o=t*.62;s.fillStyle="#262a30",s.fillRect(0,0,e,t);for(let a=0;a<e;a+=58)s.fillStyle="rgba(255,255,255,.035)",s.fillRect(a,0,2,o);for(let a=40;a<o;a+=52)s.fillStyle="rgba(0,0,0,.35)",s.fillRect(0,a,e,2);for(let a=0;a<70;a++){const l=Math.random()*e,c=20+Math.random()*80,h=s.createLinearGradient(0,22,0,22+c);h.addColorStop(0,`rgba(140,60,30,${(.25+Math.random()*.3).toFixed(2)})`),h.addColorStop(1,"rgba(140,60,30,0)"),s.fillStyle=h,s.fillRect(l,22,1+Math.random()*3,c)}s.fillStyle="#9d0f16",s.fillRect(0,0,e,16),s.fillStyle="#c4141d",s.fillRect(0,30,e,12),s.fillStyle="#5a0a0e",s.fillRect(0,o-6,e,6),s.fillStyle="#0b0c0e",s.fillRect(0,o,e,t),s.fillStyle="#e8e2d2",s.beginPath();for(let a=0;a<6;a++){const l=e*.8+a*30;s.moveTo(l,48),s.lineTo(l+15,48),s.lineTo(l+7.5,74-a*2.5)}if(s.fill(),rm(s,e*.89,112,90),i==="me"){s.fillStyle="#d61a22",s.font='900 54px "Be Vietnam Pro", Arial, sans-serif',s.textBaseline="middle",s.fillText("HẮC LONG",e*.34,96),s.strokeStyle="#d61a22",s.lineWidth=6,s.beginPath();for(let a=e*.12;a<e*.7;a+=4)s.lineTo(a,140+Math.sin(a*.03)*10);s.stroke()}for(let a=0;a<400;a++)s.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${(.015+Math.random()*.03).toFixed(3)})`,s.fillRect(Math.random()*e,Math.random()*t,3+Math.random()*25,2+Math.random()*8);const r=new xn(n);return r.colorSpace=Wt,r.anisotropy=8,bh[i]=r}let wh=null;function sS(){if(wh)return wh;const i=document.createElement("canvas");i.width=256,i.height=170;const e=i.getContext("2d");e.fillStyle="#0c0c0e",e.fillRect(0,0,256,170);for(let n=0;n<200;n++)e.fillStyle=`rgba(255,255,255,${(Math.random()*.03).toFixed(3)})`,e.fillRect(Math.random()*256,Math.random()*170,2+Math.random()*12,1+Math.random()*3);rm(e,128,88,88),e.fillStyle="#b3121b",e.fillRect(0,0,256,8),e.fillRect(0,162,256,8);const t=new xn(i);return t.colorSpace=Wt,wh=t}const mt={dark:new Ce({color:3488321,roughness:.5,metalness:.3}),deck:new Ce({color:2894375,roughness:.9}),red:new Ce({color:11735579,roughness:.45,metalness:.2}),gun:new Ce({color:987154,roughness:.35,metalness:.85}),rust:new Ce({color:5911072,roughness:.8,metalness:.3}),win:new Ce({color:789776,emissive:16726554,emissiveIntensity:.35,roughness:.08,metalness:.6}),raft:new Ce({color:15328472,roughness:.55}),tarp:new Ce({color:3817258,roughness:.95}),lamp:new Pn({color:new Ue(16722458).multiplyScalar(5)}),tube:new Ce({color:2303274,roughness:.7,metalness:.05}),steel:new Ce({color:10133670,roughness:.3,metalness:.9}),cloth:new Ce({color:2369067,roughness:.95}),skin:new Ce({color:10119754,roughness:.8}),band:new Ce({color:10687002,roughness:.8})};function Ts(i,e,t,n,s){const o=new yt;o.position.set(e,t,n),o.rotation.y=s;const r=new Me(new us(.2,.62,4,10),mt.cloth);r.position.y=.95,r.castShadow=!0,o.add(r);for(const h of[-1,1]){const f=new Me(new us(.085,.5,3,8),mt.cloth);f.position.set(0,.3,h*.11),o.add(f)}const a=new Me(new wn(.15,14,10),mt.skin);a.position.y=1.55,o.add(a);const l=new Me(new wn(.158,14,8,0,Math.PI*2,0,Math.PI*.5),mt.band);l.position.y=1.57,o.add(l);const c=new Me(new Gt(.75,.08,.06),mt.gun);return c.position.set(.3,1.08,.16),c.rotation.z=.35,o.add(c),i.add(o),o}function oS(i,e){const t=new yt;t.rotation.order="YXZ";const n=N=>i.shadowy(N),s=(N,k,H,z,U=t)=>(N.position.set(k,H,z),U.add(N),N),o=(N,k,H,z)=>new Me(new Gt(N,k,H),z),r=(N,k,H,z,U=12)=>new Me(new vn(N,k,H,U),z),a=(N,k,H,z,U=.14)=>new Me(new nS(N,k,H,3,Math.min(U,N/2-.01,k/2-.01,H/2-.01)),z),l=(N,k,H,z,U=t)=>{const G=new C().subVectors(k,N),O=r(H,H,G.length(),z,8);return O.position.copy(N).addScaledVector(G,.5),O.quaternion.setFromUnitVectors(new C(0,1,0),G.normalize()),U.add(O),O},c=e==="xuong"?12:e==="vutrang"?20:36,h=e==="xuong"?3.4:e==="vutrang"?5.2:8.6,f=n(i.vesselHull(c,h,new Ce({map:iS(e),roughness:.5,metalness:.35}),e==="xuong"?.5:.8));e==="xuong"&&(f.scale.y=.7),e==="me"&&(f.scale.y=1.35),t.add(f);const u=e==="xuong"?.92:e==="vutrang"?1.4:1.95;s(o(c*.9,.06,h*.84,mt.deck),0,u,0);const p=[],m=[],x=(N,k,H=1)=>{const z=new yt;s(z,N,k,0),n(s(r(.35*H,.45*H,.5*H,mt.dark),0,.25*H,0,z));const U=n(s(o(.12*H,.75*H,1.2*H,mt.red),.45*H,.75*H,0,z));U.rotation.z=-.15;for(const G of[-.14,.14]){const O=s(r(.05*H,.06*H,1.8*H,mt.gun,8),1.1*H,.72*H,G*H,z);O.rotation.z=Math.PI/2}return n(s(o(.6*H,.35*H,.5*H,mt.gun),.1*H,.7*H,0,z)),p.push({yaw:z,muzzle:new C(2*H,.72*H,0)}),z},v=(N,k,H,z)=>{const U=new yt;s(U,N,k,H),U.rotation.z=.35,n(s(o(1.4,.7,.9,mt.dark),0,0,0,U));for(let G=0;G<z;G++)s(r(.11,.11,.05,mt.red,10),.71,(G%2-.5)*.3,(Math.floor(G/2)-(Math.ceil(z/2)-1)/2)*.28,U).rotation.z=Math.PI/2;m.push(new C(N+.8,k+.4,H))};let g=0,d=4,M=null;if(e==="xuong"){const N=-c*.12;n(s(a(1.5,.95,1.5,mt.dark,.18),N,u+.48,0));const k=s(a(.06,.62,1.4,mt.win,.02),N+.86,u+1.15,0);k.rotation.z=-.55,s(a(.9,.5,1.3,mt.red,.1),N-1,u+.25,0);const H=u+2.35;for(const[z,U]of[[N+.7,.75],[N+.7,-.75],[N-1.3,.75],[N-1.3,-.75]])n(l(new C(z,u+.05,U),new C(z-.1,H,U*.92),.045,mt.steel));n(s(a(2.4,.1,1.85,mt.red,.05),N-.35,H+.04,0));for(const z of[-.45,.45])s(new Me(new wn(.09,8,6),mt.lamp),N+.85,H-.05,z).userData.lamp=!0;for(const z of[-1,1]){const U=[];for(let O=0;O<=10;O++){const ne=O/10,V=-c/2+.3+ne*(c*.86);U.push(new C(V,u-.05+ne*ne*.35,z*(h/2-.05)*(1-Math.pow(ne,3)*.75)))}const G=new Ui(new Zi(U),40,.3,10,!1);n(s(new Me(G,mt.tube),0,0,0)),s(new Me(new Ui(new Zi(U.map(O=>O.clone().add(new C(0,.02,z*.29)))),40,.035,6,!1),mt.red),0,0,0)}for(const z of[-.7,0,.7])n(s(a(.62,.9,.46,mt.gun,.2),-c/2-.25,u+.3,z)),s(a(.5,.12,.48,mt.red,.05),-c/2-.25,u+.55,z),s(o(.16,1,.1,mt.gun),-c/2-.2,u-.6,z);x(c*.26,u,.85),s(a(1.4,.55,1.2,mt.tarp,.12),N-2.6,u+.28,0),Ts(t,N-.6,u,.35,0),Ts(t,c*.16,u,-.7,.4),g=N-1.35,d=2.6}else if(e==="vutrang"){const N=-c*.12;n(s(a(5.2,1.9,h*.78,mt.dark,.2),N,u+.95,0)),n(s(a(3.2,1.3,h*.62,mt.dark,.2),N+.4,u+2.55,0)),s(o(.05,.5,h*.55,mt.win),N+2.02,u+2.65,0);for(const k of[-1,1])s(o(2.4,.4,.05,mt.win),N+.4,u+2.65,k*(h*.31+.03));s(a(5.4,.18,h*.8,mt.red,.08),N,u+1.95,0),s(a(3.5,.12,h*.66,mt.red,.05),N+.4,u+3.25,0);for(const k of[-1,1])for(let H=0;H<5;H++){const z=N+2.8+H*1.55,U=k*h*(.4-H*.018);l(new C(z,u,U),new C(z,u+.9,U),.03,mt.steel)}for(const k of[-1,1])l(new C(N+2.8,u+.9,k*h*.4),new C(N+2.8+6.2,u+.9,k*h*.328),.035,mt.steel);Ts(t,N+3.4,u,1.3,-.3),Ts(t,N-2.9,u,-1.2,Math.PI),Ts(t,N+.4,u+1.9,1.85,.6),x(c*.3,u,1.05),v(N-1.6,u+2.1,0,6),n(s(r(.38,.45,1.6,mt.gun,12),N-2,u+3.6,0)),g=N+.4,d=6.5}else{const N=-c*.16;n(s(a(11,2.6,h*.8,mt.dark,.25),N,u+1.3,0)),n(s(a(7,2.2,h*.66,mt.dark,.25),N+.8,u+3.7,0)),n(s(a(4.2,1.7,h*.52,mt.dark,.22),N+1.4,u+5.65,0));for(const[U,G,O]of[[11.2,u+2.65,.8],[7.2,u+4.85,.66],[4.4,u+6.55,.52]])s(a(U,.2,h*O+.05,mt.red,.08),N+(U>10?0:U>6?.8:1.4),G,0);for(const U of[-1,1])for(let G=0;G<7;G++){const O=N+5.8+G*1.7;l(new C(O,u,U*h*.42),new C(O,u+1,U*h*.42*(1-G*.05)),.035,mt.steel)}for(const U of[-1,1])l(new C(N+5.8,u+1,U*h*.42),new C(N+5.8+10.2,u+1,U*h*.42*.7),.04,mt.steel);for(const[U,G,O,ne]of[[11,u+2.75,.8,0],[7,u+4.95,.66,.8]])for(const V of[-1,1]){const ee=V*(h*O/2-.12),ye=N+ne-U/2+.2,W=N+ne+U/2-.2;l(new C(ye,G+.75,ee),new C(W,G+.75,ee),.03,mt.steel);for(let F=ye;F<=W+.01;F+=(W-ye)/6)l(new C(F,G,ee),new C(F,G+.75,ee),.025,mt.steel)}for(const U of[-1,1])for(const G of[N-2.2,N-.6]){const O=n(s(new Me(new us(.32,.9,4,12),mt.raft),G,u+3.15,U*(h*.4-.35)));O.rotation.z=Math.PI/2}for(const U of[-1,1]){const G=s(r(.22,.16,.36,mt.gun,12),N+3.4,u+6.75,U*.9);G.rotation.z=Math.PI/2,s(new Me(new gc(.18,12),mt.lamp),N+3.59,u+6.75,U*.9).rotation.y=Math.PI/2}const k=N+.1,H=u+6.5;for(const[U,G]of[[[k-.6,H,-.9],[k,H+3.2,0]],[[k-.6,H,.9],[k,H+3.2,0]],[[k+.7,H,0],[k,H+3.2,0]]])n(l(new C(...U),new C(...G),.06,mt.steel));const z=s(new yt,k,H+3.35,0);M=z,n(s(a(.25,.2,3.2,mt.dark,.06),0,0,0,z)),s(r(.18,.22,.3,mt.gun,10),k,H+3.15,0),Ts(t,N+7,u,2.2,.3),Ts(t,N+9.5,u,-2,-.2),Ts(t,N-6.5,u,1.8,Math.PI),Ts(t,N+.8,u+2.6,-3.1,.8),s(o(.06,.6,h*.45,mt.win),N+3.52,u+5.8,0);for(const U of[-1,1]){for(let G=0;G<4;G++)s(o(1,.45,.05,mt.win),N-4+G*2.6,u+1.6,U*(h*.4+.03));s(o(5,.45,.05,mt.win),N+.8,u+3.9,U*(h*.33+.03))}x(c*.3,u,1.4),x(N-3.2,u+2.6,1.2),v(N+4.2,u+2.95,-1.4,6),v(N+4.2,u+2.95,1.4,6),v(N-5,u+2.95,0,8);for(const U of[-1.4,1.4])n(s(r(.6,.7,2.6,mt.gun,14),N-1.5,u+6,U));for(let U=0;U<3;U++)s(o(2.4,1,1.6,mt.tarp),c*.06+U*2.6,u+.5,(U%2-.5)*2.2);g=N+1.4,d=11}const _=e==="xuong"?u+2.4:e==="vutrang"?u+3.3:u+6.6;n(s(r(.05,.08,d,mt.gun,8),g,_+d/2,0));const I=e==="me"?4.2:e==="vutrang"?2.6:1.8,A=I*.66,T=new Di(I,A,16,8);T.translate(-I/2,-A/2,0);const E=s(new Me(T,new Ce({map:sS(),side:gn,roughness:.8})),g-.05,_+d,0),b={geo:T,base:T.attributes.position.array.slice(),mesh:E,radar:M};for(const[N,k]of[[g,_+d+.15],[c*.42,u+.4]]){const H=s(new Me(new wn(.12,8,6),mt.lamp),N,k,0);H.userData.lamp=!0}return{g:t,L:c,B:h,guns:p,pods:m,flag:b,hp:e==="xuong"?90:e==="vutrang"?220:1400,vmax:e==="xuong"?14:e==="vutrang"?9.5:7}}function rS(i,e,t){const n=i.geo.attributes.position,s=i.base;for(let o=0;o<n.count;o++){const r=s[o*3],a=s[o*3+1],l=-r;n.setZ(o,Math.sin(l*3.4-e*8*t+a*1.3)*.14*l)}n.needsUpdate=!0,i.geo.computeVertexNormals(),i.radar&&(i.radar.rotation.y=e*2.4)}const Lt=(i,e)=>i+Math.random()*(e-i),_i=(i,e,t)=>Math.max(e,Math.min(t,i)),tr=i=>Math.atan2(Math.sin(i),Math.cos(i)),$s=i=>(Math.round(i*10)/10).toString().replace(".",","),xo=i=>`${$s(i*100)} %`,bl=["","I","II","III"],jr={xuong:{ten:"Xuồng Hắc Long",R:85,turn:1.15,gun:{range:170,dmg:2.5,rate:6,acc:.34,on:1.6,off:1.4},drop:.45,score:120,k:2},vutrang:{ten:"Tàu vũ trang Hắc Long",R:200,turn:.6,gun:{range:220,dmg:2.5,rate:6,acc:.42,on:2,off:1.2},rocket:{every:4.5,range:340,n:1},drop:.8,score:250,k:2.6},me:{ten:"Tàu mẹ Hắc Long",R:270,turn:.28,gun:{range:260,dmg:2.5,rate:5,acc:.36,on:2,off:1.4},rocket:{every:7,range:400,n:3},launch:28,drop:1,score:1500,k:4.2}},yn={smg:{range:150,rate:6,dmg:1.6,speed:420,acc:.7},mg:{range:270,rate:9,dmg:4.5,speed:600,acc:.8},water:{range:85},missile:{range:500,dmg:120,splash:14}},aS={1:["CHƯƠNG 1","Tay trắng ra khơi","Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu."],2:["CHƯƠNG 2","Tàu lậu có vũ trang","Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng."],3:["CHƯƠNG 3","Hải tặc Hắc Long","Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm."],4:["TRẬN CUỐI","Tàu mẹ Hắc Long","Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!"],5:["TUẦN TRA VÔ TẬN","Tàn quân Hắc Long","Các đợt hải tặc mạnh dần. Giữ vững vùng biển!"]};function lS(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,200,120,.8)"),t.addColorStop(1,"rgba(255,120,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new xn(i)}function cS(i){const{scene:e,camera:t,boat:n,ship:s,game:o,vessels:r,towers:a,cam:l,keys:c,isMobile:h}=i,f=(S,B)=>i.waveH(S,B),u=S=>document.getElementById(S),p=()=>new C,m=p(),x=p(),v=p(),g=$2({scene:e,camera:t,waveH:f,emitW:i.emitW,isMobile:h}),d={hp:100,hpMax:100,armor:0,fire:1,spd:1,lai:1,radar:!1,wp:{smg:0,mg:0,water:0,missile:!1},ammo:0,missiles:0,items:{ext:0,rep:0,smoke:0},burning:0,fireproof:0,smokeT:0,inv:0,dead:!1,deadT:0,firing:!1,btnFire:!1,ups:[],kills:0,picked:0,dealt:0,taken:0,flash:0,hpShow:100,deaths:0},M=i.QS.get("tudong")==="1";let _=0,I=0,A=0,T=!1,E=null,b=0,y=!1,D="truyen",N=3,k=0;const H="tuantravinh.votan.kyluc",z=()=>{try{return JSON.parse(localStorage.getItem(H))||{diem:0,dot:0}}catch{return{diem:0,dot:0}}},U={gun:new Ce({color:2764597,roughness:.4,metalness:.8}),gunL:new Ce({color:599e4,roughness:.5,metalness:.6}),olive:new Ce({color:4937014,roughness:.8}),red:new Ce({color:12986408,roughness:.45,metalness:.2}),white:new Ce({color:15265007,roughness:.4,metalness:.25}),hole:new Ce({color:723982,roughness:.9})},G=S=>i.shadowy(S),O=(S,B,Y,q,ce)=>(S.position.set(B,Y,q),ce.add(S),S),ne=(S,B,Y,q)=>new Me(new Gt(S,B,Y),q),V=(S,B,Y,q,ce=12)=>new Me(new vn(S,B,Y,ce),q),ee=S=>(S.rotation.z=-Math.PI/2,S),ye=new yt;ye.position.set(8.55,i.deckY(8.55)-.02,0),n.add(ye),ye.visible=!1,G(O(V(.2,.3,.6,U.gun),0,.3,0,ye));const W=new yt;W.position.y=.62,ye.add(W),G(O(ne(.55,.22,.34,U.gun),.05,.15,0,W)),G(O(ee(V(.035,.045,1.5,U.gun,10)),.98,.17,0,W)),O(ee(V(.06,.06,.2,U.gun,10)),1.66,.17,0,W),G(O(ne(.05,.62,.95,U.gunL),.38,.22,0,W)).rotation.z=.12,G(O(ne(.3,.2,.18,U.olive),-.04,.06,.27,W)),O(ne(.24,.05,.05,U.gun),-.34,.17,0,W);const F=new C(1.78,.17,0),te=new yt;te.position.set(4.15,i.deckY(4.15),0),n.add(te),te.visible=!1,G(O(V(.11,.17,.95,U.red),0,.47,0,te));const ue=new yt;ue.position.y=1,te.add(ue),G(O(new Me(new wn(.16,14,10),U.red),0,0,0,ue));const X=new yt;X.rotation.z=.22,ue.add(X),G(O(ee(V(.05,.1,.9,U.gunL,12)),.45,0,0,X));const le=new C(.92,0,0),De=new yt;De.position.set(-3.05,4.82,-1),n.add(De),De.visible=!1,G(O(ne(1.3,.16,.9,U.gun),0,.08,0,De)),G(O(V(.12,.16,.3,U.gun),0,.3,0,De));const Fe=new yt;Fe.position.y=.55,Fe.rotation.z=.32,De.add(Fe);const at=[];for(const S of[-.15,.15])for(const B of[-.18,.18])G(O(ee(V(.13,.13,1.35,U.white,14)),0,S,B,Fe)),O(ee(V(.1,.1,.02,U.hole,12)),.68,S,B,Fe),at.push(new C(.75,S,B));G(O(ne(1.2,.08,.7,U.olive),0,-.3,0,Fe));const _e=i.sailors.map(S=>{const B=new yt;return B.position.set(.22,1.33,-.06),B.visible=!1,S.add(B),O(ne(.26,.09,.05,U.olive),.02,-.02,0,B),O(ee(V(.018,.018,.5,U.gun,8)),.38,.01,0,B),O(ne(.06,.16,.04,U.gun),.22,-.1,0,B),S.userData.ry0=S.rotation.y,B}),Q=()=>{ye.visible=d.wp.mg>0,te.visible=d.wp.water>0,De.visible=d.wp.missile,_e.forEach(S=>S.visible=d.wp.smg>0)};let R=null;const fe={},se={smg:.05,mg:.07,foe:.06,thep:.07,nuoc:.2,no:.05,nhat:.1};function Z(S,B,Y,q,ce,he,Le,We,ke,Rt=.002){const Vt=S.ctx,Jt=Vt.createBufferSource();Jt.buffer=S.buf,Jt.loop=!0,Jt.playbackRate.value=.8+Math.random()*.4;const on=Vt.createBiquadFilter();on.type=Y,on.frequency.setValueAtTime(q,ke),ce!==q&&on.frequency.exponentialRampToValueAtTime(ce,ke+We),on.Q.value=he;const mn=Vt.createGain();mn.gain.setValueAtTime(1e-4,ke),mn.gain.linearRampToValueAtTime(Le,ke+Rt),mn.gain.exponentialRampToValueAtTime(1e-4,ke+We),Jt.connect(on).connect(mn).connect(B),Jt.start(ke,Math.random()*1.5),Jt.stop(ke+We+.05)}function oe(S,B,Y,q,ce,he,Le,We){const ke=S.ctx,Rt=ke.createOscillator();Rt.type=Y,Rt.frequency.setValueAtTime(q,We),ce!==q&&Rt.frequency.exponentialRampToValueAtTime(ce,We+Le);const Vt=ke.createGain();Vt.gain.setValueAtTime(1e-4,We),Vt.gain.linearRampToValueAtTime(he,We+.004),Vt.gain.exponentialRampToValueAtTime(1e-4,We+Le),Rt.connect(Vt).connect(B),Rt.start(We),Rt.stop(We+Le+.05)}function Te(S,B=1){const Y=i.getAudio();if(!Y||!i.soundOn()||B<=.01)return;const q=Y.ctx,ce=q.currentTime;if(se[S]&&(fe[S]||0)>ce-se[S])return;if(fe[S]=ce,!R||R.c!==q){const Le=q.createDynamicsCompressor();Le.threshold.value=-16,Le.ratio.value=6,Le.connect(q.destination);const We=q.createGain();We.gain.value=.9,We.connect(Le),R={c:q,g:We}}const he=R.g;if(S==="smg")Z(Y,he,"bandpass",2200,1400,.9,.22,.06,ce),Z(Y,he,"lowpass",700,300,.7,.16,.05,ce);else if(S==="mg")Z(Y,he,"lowpass",1300,380,.8,.42,.13,ce),oe(Y,he,"sine",120,45,.35,.11,ce),Z(Y,he,"bandpass",3200,3200,1,.1,.03,ce);else if(S==="foe")Z(Y,he,"bandpass",1500,900,.9,.2*B,.07,ce);else if(S==="mis")Z(Y,he,"bandpass",420,2600,1.2,.34,.95,ce,.03),oe(Y,he,"sawtooth",190,80,.05,.7,ce);else if(S==="no")Z(Y,he,"lowpass",700,110,.7,.95*B,1.7,ce),oe(Y,he,"sine",75,26,.8*B,.9,ce),Z(Y,he,"bandpass",2600,1200,.8,.3*B,.16,ce);else if(S==="thep")oe(Y,he,"triangle",1250,1180,.12*B,.3,ce),oe(Y,he,"triangle",1810,1700,.08*B,.24,ce),Z(Y,he,"highpass",4e3,4e3,.7,.16*B,.04,ce);else if(S==="nhat"){const Le=[0,4,7,12,16,19];for(let We=0;We<3+B;We++)oe(Y,he,"sine",880*Math.pow(2,Le[We]/12),880*Math.pow(2,Le[We]/12),.12,.55,ce+We*.07),oe(Y,he,"triangle",1760*Math.pow(2,Le[We]/12),1760*Math.pow(2,Le[We]/12),.03,.3,ce+We*.07)}else if(S==="xit")Z(Y,he,"highpass",2600,1800,.6,.32,1.3,ce,.05);else if(S==="nuoc")Z(Y,he,"bandpass",900,700,.8,.09,.3,ce,.03);else if(S==="canh")for(let Le=0;Le<3;Le++)oe(Y,he,"square",660,660,.05,.16,ce+Le*.38),oe(Y,he,"square",880,880,.05,.16,ce+Le*.38+.18)}const xe=S=>_i(1.15-S/450,0,1);function L(S,B,Y){d.picked++;const q=(he,Le)=>d.ups.push({id:S,ten:he,undo:Le});let ce="";if(S==="giap"){const he=d.armor;d.armor=Math.min(.6,he+.05*Y);const Le=d.armor-he;q("Giáp",()=>d.armor=Math.max(0,d.armor-Le)),ce=`Giáp +${xo(Le)} → ${xo(d.armor)}`}else if(S==="hoa-luc"){const he=.1*Y;d.fire+=he,q("Hoả lực",()=>d.fire-=he),ce=`Hoả lực +${xo(he)} → ×${$s(d.fire)}`}else if(S==="dong-co"){const he=d.spd;d.spd=Math.min(1.6,he+.06*Y);const Le=d.spd-he;q("Tốc độ",()=>d.spd-=Le),ce=`Tốc độ +${xo(Le)} → ×${$s(d.spd)}`}else if(S==="banh-lai"){const he=.12*Y;d.lai+=he,q("Lái",()=>d.lai-=he),ce=`Lái +${xo(he)} → ×${$s(d.lai)}`}else if(S==="than-tau"){const he=Math.round(20*Y);d.hpMax+=he,d.hp=Math.min(d.hpMax,d.hp+he),q("Thân tàu",()=>{d.hpMax-=he,d.hp=Math.min(d.hp,d.hpMax)}),ce=`Thân tàu tối đa +${he} (hồi ${he})`,g.number(ge(),"+"+he,"heal")}else if(S==="radar")d.radar=!0,q("Radar cải tiến",()=>d.radar=!1),ce="Radar hiện mọi thùng hàng và hải tặc ở xa";else if(S==="sung-tieu-lien")d.wp.smg=Math.min(3,d.wp.smg+1),q("Tiểu liên",()=>d.wp.smg=Math.max(0,d.wp.smg-1)),ce=`Ba chiến sĩ ở mũi tàu · cấp ${bl[d.wp.smg]} · tầm 150 m`;else if(S==="sung-may")d.wp.mg=Math.min(3,d.wp.mg+1),d.ammo+=200,q("Súng máy",()=>d.wp.mg=Math.max(0,d.wp.mg-1)),ce=`Súng máy cấp ${bl[d.wp.mg]} · +200 viên (${d.ammo})`;else if(S==="phao-nuoc")d.wp.water=Math.min(3,d.wp.water+1),q("Pháo nước",()=>d.wp.water=Math.max(0,d.wp.water-1)),ce=`Pháo nước cấp ${bl[d.wp.water]} · tầm ${yn.water.range} m`;else if(S==="ten-lua"){const he=Math.round(3*Y);d.wp.missile=!0,d.missiles+=he,q("Bệ phóng tên lửa",()=>d.wp.missile=!1),ce=`+${he} quả tên lửa (${d.missiles}) · phím R`}else if(S==="hop-dan"){const he=Math.round(150*Y);d.ammo+=he,ce=`+${he} viên 12,7 mm (${d.ammo})`}else S==="binh-chua-chay"?(d.items.ext++,ce=`Bình chữa cháy: ${d.items.ext} · phím Z`):S==="bo-sua-chua"?(d.items.rep++,ce=`Bộ sửa chữa: ${d.items.rep} · phím X`):S==="man-khoi"&&(d.items.smoke++,ce=`Lựu đạn khói: ${d.items.smoke} · phím V`);return Q(),tt=!0,ce}function w(S){return S==="giap"?d.armor<.6:S==="dong-co"?d.spd<1.6:S==="radar"?!d.radar:S==="sung-tieu-lien"?d.wp.smg<3:S==="sung-may"?d.wp.mg<3:S==="phao-nuoc"?d.wp.water<3:S==="hop-dan"?d.wp.mg>0:!0}const K=(S,B,Y)=>a.some(q=>Math.hypot(S-q.grp.position.x-q.ox,B-q.grp.position.z-q.oz)<q.R+Y),ae=tS({scene:e,camera:t,ship:s,game:o,towers:a,waveH:f,fx:g,isMobile:h,onPickup:L,itemOk:w,sfx:Te,avoid:(S,B)=>K(S,B,30),canPick:()=>!d.dead}),ge=()=>v.set(s.pos.x,n.position.y+6,s.pos.z).clone(),pe=document.createElement("div");pe.id="cd",pe.innerHTML=`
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
  </div></div>`,document.body.appendChild(pe),pe.querySelectorAll(".ico[data-i]").forEach(S=>na(S,S.dataset.i));const He=u("cdHud"),Ee=u("cdFire"),Pe=u("cdMis"),Qe=u("cdBanner"),Se=u("cdAim"),Ge=u("cdBoss"),Oe={r:pe.querySelector("#cdVig .r"),o:pe.querySelector("#cdVig .o"),w:pe.querySelector("#cdVig .w")};let tt=!0,Ze="";He.addEventListener("click",()=>He.classList.toggle("open")),Ee.addEventListener("pointerdown",S=>{Ee.setPointerCapture(S.pointerId),d.btnFire=!0});for(const S of["pointerup","pointercancel"])Ee.addEventListener(S,()=>d.btnFire=!1);Pe.addEventListener("pointerdown",()=>Hn()),pe.querySelectorAll("#cdItems button").forEach(S=>S.addEventListener("pointerdown",B=>{B.preventDefault(),ft(S.dataset.k)})),addEventListener("keydown",S=>{S.repeat||(S.code==="KeyR"&&Hn(),S.code==="KeyZ"&&ft("ext"),S.code==="KeyX"&&ft("rep"),S.code==="KeyV"&&ft("smoke"))}),u("cdRevive").onclick=Dt,u("cdAgain").onclick=()=>location.reload();let Mt=0;function gt(S,B,Y,q){Qe.querySelector("em").textContent=S,Qe.querySelector("b").textContent=B,Qe.querySelector("span").textContent=Y,Qe.classList.toggle("pir",!!q),Qe.classList.remove("in"),Qe.offsetWidth,Qe.classList.add("in"),Mt=4.6}function Et(S){_=S;const B=aS[S];gt(B[0],B[1],B[2],S>=3),S>=3&&Te("canh"),S===2&&i.toast("Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!","bad"),S===3&&(I=0,st(0),A=70),S===4&&_t(),S===5&&(A=25)}function $(S){He.classList.toggle("on",o.started),Ee.classList.toggle("on",o.started),Pe.classList.toggle("on",o.started&&d.wp.missile),u("cdItems").classList.toggle("on",o.started),d.hpShow+=(d.hp-d.hpShow)*(1-Math.exp(-S*2.5));const B=_i(d.hp/d.hpMax,0,1);u("cdHpU").style.width=(B*100).toFixed(1)+"%",u("cdHpS").style.width=(_i(d.hpShow/d.hpMax,0,1)*100).toFixed(1)+"%",u("cdHpU").style.background=B>.5?"":B>.25?"linear-gradient(90deg,#ff9a3c,#ffc24a)":"linear-gradient(90deg,#ff3b30,#ff7a5a)";const Y=[Math.ceil(d.hp),d.hpMax,d.burning>0,d.armor,d.fire,d.spd,d.lai,d.wp.smg,d.wp.mg,d.wp.water,d.wp.missile,d.ammo,d.missiles,d.items.ext,d.items.rep,d.items.smoke].join("|");if(Y===Ze&&!tt)return;Ze=Y,tt=!1,u("cdHpT").textContent=`${Math.max(0,Math.ceil(d.hp))}/${d.hpMax}`,u("cdBurn").style.display=d.burning>0?"block":"none",u("cdA").textContent=xo(d.armor),u("cdF").textContent="×"+$s(d.fire),u("cdS").textContent="×"+$s(d.spd),u("cdL").textContent="×"+$s(d.lai);const q=[];d.wp.smg&&q.push(["sung-tieu-lien","Tiểu liên",d.wp.smg,"∞"]),d.wp.mg&&q.push(["sung-may","Súng máy 12,7",d.wp.mg,`${d.ammo} viên`]),d.wp.water&&q.push(["phao-nuoc","Pháo nước",d.wp.water,"∞"]),(d.wp.missile||d.missiles)&&q.push(["ten-lua","Tên lửa",0,`${d.missiles} quả`]);const ce=u("cdWps");ce.innerHTML=q.length?q.map(ke=>`<div class="wp"><i class="ico" data-i="${ke[0]}"></i><b>${ke[1]}</b>${ke[2]?`<em>${bl[ke[2]]}</em>`:""}<span${ke[0]==="sung-may"&&d.ammo===0?' class="out"':""}>${ke[3]}</span></div>`).join(""):'<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>',ce.querySelectorAll(".ico[data-i]").forEach(ke=>na(ke,ke.dataset.i));const he=ke=>ke[0]==="sung-may"?String(d.ammo):ke[0]==="ten-lua"?String(d.missiles):"∞",Le=q.map(ke=>`<span title="${ke[1]}"><i class="ico" data-i="${ke[0]}"></i><b${ke[0]==="sung-may"&&d.ammo===0?' class="out"':""}>${he(ke)}</b></span>`);d.armor>0&&Le.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${xo(d.armor)}</b></span>`);const We=u("cdRow");We.innerHTML=Le.length?Le.join(""):'<span class="none">Chưa có vũ khí</span>',We.querySelectorAll(".ico[data-i]").forEach(ke=>na(ke,ke.dataset.i)),Pe.querySelector("b").textContent=d.missiles;for(const ke of pe.querySelectorAll("#cdItems button")){const Rt=d.items[ke.dataset.k];ke.querySelector("b").textContent=Rt,ke.classList.toggle("none",!Rt)}}const Ne=[];function ve(S){let B=null,Y=S;for(const q of Ne)!q.dead&&q.d<Y&&(Y=q.d,B=q);for(const q of r)q.lau&&q.state==="chay"&&q.d<Y&&(Y=q.d,B=q);return B}const Ae=(S,B)=>B.set(Math.cos(S.head)*S.v,0,-Math.sin(S.head)*S.v),je=()=>Math.max(d.wp.smg?yn.smg.range:0,d.wp.mg?yn.mg.range:0,d.wp.water?yn.water.range:0,d.wp.missile&&d.missiles?yn.missile.range:0),Xe=[];function j(S,B,Y,q,ce,he,Le=0){const We=!!B,ke=We?m.set(B.pos.x,B.g.position.y+1.4,B.pos.z):m.set(s.pos.x,n.position.y+2,s.pos.z),Rt=S.distanceTo(ke)/q,Vt=Math.random()<Y;let Jt;if(Vt)We?Jt=ke.clone().add(Ae(B,x).multiplyScalar(Rt)).add(x.set(Lt(-1.5,1.5),Lt(-.6,1.2),Lt(-1.5,1.5))):Jt=n.localToWorld(x.set(Lt(-9,8),Lt(1.6,4.2),Lt(-1.6,1.6))).clone().addScaledVector(i.shipVel,Rt);else{const Qi=Math.random()*6.283,es=Lt(3,11);Jt=ke.clone().add(We?Ae(B,x).multiplyScalar(Rt):x.copy(i.shipVel).multiplyScalar(Rt)),Jt.x+=Math.cos(Qi)*es,Jt.z+=Math.sin(Qi)*es,Jt.y=f(Jt.x,Jt.z)}const on=Jt.clone().sub(S),mn=on.length();on.divideScalar(Math.max(mn,.001));const ci=We&&Math.random()<.1;return Xe.push({p:S.clone(),d:on,sp:q,left:mn,hit:Vt,tgt:B,mine:We,dmg:ci?ce*1.8:ce,crit:ci,col:he,fireCh:Le}),on}function be(S){let B=0;for(let Y=Xe.length-1;Y>=0;Y--){const q=Xe[Y],ce=q.sp*S;if(ce>=q.left){q.p.addScaledVector(q.d,q.left),q.hit?q.mine?q.tgt.dead?g.splash(q.p,.5):(Ve(q.tgt,q.dmg,q.p,q.crit),g.sparks(q.p,5)):it(q.dmg,q.p,q.fireCh):g.splash(q.p,.55),Xe.splice(Y,1);continue}q.p.addScaledVector(q.d,ce),q.left-=ce,B<g.NTR&&g.tracer(B++,q.p,m.copy(q.p).addScaledVector(q.d,-Math.min(7,q.sp*.016)),q.col)}g.tracerEnd(B)}function Ve(S,B,Y,q){d.dealt+=B,g.number(Y,Math.round(B).toString(),q?"crit":""),S.isFoe?qe(S,B):Re(S,B),Te("thep",.35*xe(S.d))}function Re(S,B){S.hp===void 0&&(S.hp=S.hpMax=160),S.state==="chay"&&(S.hp=Math.max(S.hpMax*.25,S.hp-B),S.hp<=S.hpMax*.25+.01&&(S.state="dung",S.prog=0,o.score+=50,i.toast(`Tàu ${S.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`,"good")))}function qe(S,B){S.dead||(S.hp-=B,S.hitT=.12,S.hp<=0&&Je(S))}function it(S,B,Y=0){if(d.dead||d.inv>0||o.over&&!T)return;const q=S*(1-d.armor);d.hp-=q,d.taken+=q,d.flash=Math.min(1,d.flash+.3+q/25),l.shake=Math.max(l.shake,Math.min(.85,.12+q/28)),B&&(g.sparks(B,7),g.number(B,"-"+$s(q),"me")),Te("thep"),Y&&d.fireproof<=0&&Math.random()<Y&&lt(),d.hp<=0&&pt()}function lt(){d.burning<=0&&i.toast("Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).","bad"),d.burning=30}function Je(S){S.dead=!0,S.sinkT=0,S.hp=0,d.kills++;const B=jr[S.type];o.score+=B.score;const Y=x.set(S.pos.x,S.g.position.y+1,S.pos.z);g.explode(Y,B.k),setTimeout(()=>!S.gone&&g.explode(v.set(S.pos.x+Lt(-3,3),S.g.position.y+2,S.pos.z+Lt(-3,3)),B.k*.6),280),Te("no",xe(S.d)*(S.type==="me"?1:.8)),l.shake=Math.max(l.shake,_i(B.k/(1+S.d/60),.1,.9)),S.type==="me"?ae.dropFrom(S.pos.x,S.pos.z,"trum"):Math.random()<B.drop&&ae.dropFrom(S.pos.x,S.pos.z,"haitac"),S.type==="vutrang"&&i.toast("Đã đánh chìm tàu vũ trang Hắc Long!","good"),S===E&&T?(Ge.hidden=!0,E=null,o.score+=1e3,i.toast("Đã đánh chìm tàu mẹ Hắc Long! +1000 điểm. Đợt sau còn mạnh hơn…","good")):S===E&&(Ge.hidden=!0,E=null,Ne.forEach(q=>{q.dead||(q.flee=!0)}),setTimeout(()=>i.win("Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…"),2600),_=4.5)}function pt(){d.dead=!0,d.deadT=0,d.hp=0,d.burning=0,d.deaths++,d.btnFire=!1,D==="votan"&&N--;const S=x.set(s.pos.x,n.position.y+2,s.pos.z);g.explode(S,3.2),setTimeout(()=>g.explode(v.set(s.pos.x+Lt(-5,5),n.position.y+3,s.pos.z+Lt(-3,3)),2),450),Te("no",1),l.shake=1,i.toast("Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!","bad")}function ut(){const S=performance.now()/1e3-o.t0;if(u("cdDeadBody").innerHTML=`<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(S/60)).padStart(2,"0")}:${String(Math.floor(S%60)).padStart(2,"0")}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${o.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${d.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(d.dealt)}</b></div></div>
      <p>${d.ups.length?"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.":"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử."}</p>`,D==="votan"){const B=z(),Y=o.score>B.diem||I>B.dot;if(N<=0){const q={diem:Math.max(B.diem,o.score),dot:Math.max(B.dot,I)};try{localStorage.setItem(H,JSON.stringify(q))}catch{}u("cdDeadBody").innerHTML=`<div class="stats">
          <div class="stat"><i>Đợt trụ được</i><b>${I}</b></div>
          <div class="stat"><i>Thời gian</i><b>${String(Math.floor(S/60)).padStart(2,"0")}:${String(Math.floor(S%60)).padStart(2,"0")}</b></div>
          <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div>
          <div class="stat"><i>Tàu mẹ bị đánh chìm</i><b>${k-(E?1:0)}</b></div>
          <div class="stat total"><i>Điểm</i><b>${o.score}${Y?" · KỶ LỤC MỚI!":""}</b></div>
          <div class="stat"><i>Kỷ lục</i><b>${q.dot} đợt · ${q.diem} đ</b></div></div>
          <p>Hết 3 mạng. Chế độ vô tận kết thúc.</p>`,u("cdRevive").hidden=!0}else u("cdDeadBody").innerHTML+=`<p><b>Còn ${N} mạng.</b> Tàu được kéo về cầu cảng trụ sở Chi cục, sửa đầy thân tàu.</p>`,u("cdRevive").textContent=`Hồi sinh tại trụ sở (còn ${N} mạng)`}u("cdDead").hidden=!1}function Dt(){let S="";if(D==="votan"){d.dead=!1,d.deadShown=!1,d.deadT=0,d.hp=d.hpShow=d.hpMax,d.inv=5,d.burning=0,d.fireproof=3,n.visible=!0,Q(),tt=!0,u("cdDead").hidden=!0,i.toBase&&i.toBase(),i.toast(`Tàu HQ 14-01-09 đã sửa xong tại cầu cảng trụ sở. Còn ${N} mạng.`,"info");return}if(d.ups.length){const B=Math.floor(Math.random()*d.ups.length),Y=d.ups.splice(B,1)[0];Y.undo(),S=Y.ten}d.dead=!1,d.deadShown=!1,d.deadT=0,d.hp=Math.round(d.hpMax*.6),d.hpShow=d.hp,d.inv=5,d.burning=0,d.fireproof=3,n.visible=!0,Q(),tt=!0,s.throttle=Math.max(s.throttle,.5),u("cdDead").hidden=!0,i.toast(S?`Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${S}.`:"Tàu HQ 14-01-09 trở lại chiến đấu.","info")}function ft(S){if(!(!o.started||d.dead||!d.items[S])){if(S==="ext"){d.items.ext--,d.burning=0,d.fireproof=10,Te("xit");for(let B=0;B<40;B++){const Y=Lt(-8,7),q=Lt(-1.8,1.8);n.localToWorld(m.set(Y,3.4,q)),i.emitW(m.x,m.y,m.z,Lt(-2,2),Lt(1,4),Lt(-2,2),Lt(.6,1.2),Lt(.4,.8))}i.toast("Đã dập lửa! Chống cháy 10 giây.","good")}if(S==="rep"){if(d.hp>=d.hpMax)return;d.items.rep--;const B=Math.min(40,d.hpMax-d.hp);d.hp+=B,g.number(ge(),"+"+Math.round(B),"heal"),Te("nhat",0)}S==="smoke"&&(d.items.smoke--,d.smokeT=8,Te("xit"),i.toast("Thả màn khói! Địch khó ngắm trong 8 giây.","info")),tt=!0}}const Kt=lS(),un={body:new vn(.09,.09,1.1,10),nose:new Io(.09,.3,10),fin:new Gt(.22,.02,.36)},Mn={mine:new Ce({color:15265007,roughness:.35,metalness:.4}),foe:new Ce({color:3807770,roughness:.5,metalness:.4}),tip:new Ce({color:12986408,roughness:.4})};function Ft(S){const B=new yt,Y=new Me(un.body,S?Mn.mine:Mn.foe);Y.rotation.z=-Math.PI/2,B.add(Y);const q=new Me(un.nose,Mn.tip);q.rotation.z=-Math.PI/2,q.position.x=.7,B.add(q);for(let he=0;he<4;he++){const Le=new Me(un.fin,S?Mn.mine:Mn.foe);Le.position.x=-.45,Le.rotation.x=he*Math.PI/4*2,B.add(Le)}const ce=new dc(new Ia({map:Kt,color:new Ue(4,2.4,1),blending:yi,depthWrite:!1,transparent:!0,fog:!1}));return ce.position.x=-.75,ce.scale.setScalar(S?1.6:1.3),B.add(ce),e.add(B),B}const Ht=[],hn=[];function Os(){const S=yn.missile.range;if(E&&!E.dead&&E.d<S)return E;const B=Le=>Ht.reduce((We,ke)=>We+(ke.tgt===Le?yn.missile.dmg*d.fire:0),0);let Y=null,q=S,ce=null,he=S;for(const Le of Ne)Le.dead||Le.d>=S||(Le.d<he&&(he=Le.d,ce=Le),Le.d<q&&B(Le)<Le.hp&&(q=Le.d,Y=Le));return Y||ce||ve(S)}function Hn(){if(!o.started||d.dead||b>0)return;if(!d.wp.missile){o.started&&i.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".',"info");return}if(d.missiles<=0){i.toast("Hết tên lửa.","info");return}const S=Os();if(!S){i.toast("Không có mục tiêu trong tầm 500 m.","info");return}d.missiles--,b=.5,tt=!0,Fe.updateMatrixWorld(!0);const B=at[d.missiles%4],Y=Fe.localToWorld(B.clone()),q=Fe.localToWorld(B.clone().add(x.set(1,0,0))).sub(Y).normalize(),ce=Ft(!0);ce.position.copy(Y),Ht.push({m:ce,p:Y,v:q.clone().multiplyScalar(26),t:0,tgt:S}),g.muzzle(Y,q,1.6),Te("mis")}function P(S,B,Y,q,ce){g.explode(S,B);const he=Math.hypot(S.x-s.pos.x,S.z-s.pos.z);if(Te("no",xe(he)*.85),l.shake=Math.max(l.shake,_i(B*.9/(1+he/50),0,.8)),Y){ce&&Ve(ce,q,v.set(S.x,S.y+2,S.z),Math.random()<.15);for(const Le of Ne){if(Le.dead||Le===ce)continue;const We=Math.hypot(Le.pos.x-S.x,Le.pos.z-S.z);We<yn.missile.splash&&Ve(Le,q*.5*(1-We/yn.missile.splash),v.set(Le.pos.x,Le.g.position.y+2,Le.pos.z),!1)}ce&&ce.isFoe&&!ce.dead&&(ce.burn=6)}}function J(S){for(let B=Ht.length-1;B>=0;B--){const Y=Ht[B];Y.t+=S;const q=Y.tgt,ce=q&&!(q.isFoe?q.dead:q.state!=="chay"),he=Math.min(135,26+Y.t*140);if(ce&&Y.t>.25){const We=m.set(q.pos.x,q.g.position.y+1.2,q.pos.z).sub(Y.p).normalize(),ke=x.copy(Y.v).normalize();ke.lerp(We,1-Math.exp(-S*5)).normalize(),Y.v.copy(ke).multiplyScalar(he)}else Y.v.setLength(he);Y.p.addScaledVector(Y.v,S),Y.m.position.copy(Y.p),Y.m.quaternion.setFromUnitVectors(m.set(1,0,0),x.copy(Y.v).normalize()),g.rocketTrail(Y.p,x,S,1.1);const Le=ce&&Math.hypot(q.pos.x-Y.p.x,q.pos.z-Y.p.z)<(q.isFoe?q.m.L*.45+2:6)&&Y.p.y<q.g.position.y+7;(Le||Y.t>7||Y.p.y<f(Y.p.x,Y.p.z)-.3)&&(P(Y.p,1.2,!0,yn.missile.dmg*d.fire,Le?q:null),e.remove(Y.m),Ht.splice(B,1))}for(let B=hn.length-1;B>=0;B--){const Y=hn[B];Y.u+=Y.sp*S/Y.L;const q=Math.min(1,Y.u);if(m.lerpVectors(Y.a,Y.b,q),m.y+=Math.sin(q*Math.PI)*Y.L*.07,x.copy(m).sub(Y.m.position).normalize(),Y.m.position.copy(m),x.lengthSq()>.5&&Y.m.quaternion.setFromUnitVectors(v.set(1,0,0),x),g.rocketTrail(m,x,S,.8),Y.u>=1){const ce=i.fwd,he=m.x-s.pos.x,Le=m.z-s.pos.z,We=_i(he*ce.x+Le*ce.z,-10,10),ke=Math.hypot(he-ce.x*We,Le-ce.z*We);P(m,ke<4.5?1.1:.8,!1),ke<4.5&&it(16,v.set(m.x,n.position.y+3,m.z),.35),e.remove(Y.m),hn.splice(B,1)}}}function me(S,B){const Y=Math.hypot(s.pos.x-B.x,s.pos.z-B.z),q=72,ce=Y/q,he=new C(s.pos.x+i.shipVel.x*ce+Lt(-3,3),0,s.pos.z+i.shipVel.z*ce+Lt(-3,3));he.y=f(he.x,he.z)+1.2;const Le=Ft(!1);Le.position.copy(B),hn.push({m:Le,a:B.clone(),b:he,L:Math.max(10,B.distanceTo(he)),u:0,sp:q}),g.muzzle(B,m.copy(he).sub(B).normalize(),1.4),Te("mis")}const de={vesselHull:i.vesselHull,shadowy:i.shadowy};let ie=0;function Be(S,B,Y){const q=oS(de,S);e.add(q.g);const ce=document.createElement("div");ce.className="mk foe"+(S==="me"?" boss":""),ce.innerHTML='<i class="ico"></i><span></span><div class="hpb"><u></u></div>',na(ce.querySelector(".ico"),"co-hai-tac"),u("marks").appendChild(ce);const he={isFoe:!0,id:++ie,type:S,m:q,g:q.g,pos:new C(B,0,Y),head:Math.atan2(-(s.pos.z-Y),s.pos.x-B),v:q.vmax*.6,hp:q.hp,hpMax:q.hp,vmax:q.vmax,d:1e9,dead:!1,sinkT:0,gone:!1,el:ce,txt:"",orbit:Math.random()<.5?-1:1,gunT:q.guns.map(()=>Lt(0,.5)),burst:Lt(0,1),burstOn:!1,rocketT:Lt(1.5,3),salvo:0,salvoT:0,launchT:jr[S].launch||0,slow:0,burn:0,bumpT:0,flee:!1,hitT:0,wobble:Lt(0,100)};return Ne.push(he),he}function Ye(S,B){for(let Y=0;Y<40;Y++){const q=s.head+Lt(-B,B),ce=S+Lt(-60,60),he=s.pos.x+Math.cos(q)*ce,Le=s.pos.z-Math.sin(q)*ce;if(!K(he,Le,60))return[he,Le]}return[s.pos.x+Math.cos(s.head)*S,s.pos.z-Math.sin(s.head)*S]}const rt=(S,B)=>{const Y=tr(Math.atan2(-(B-s.pos.z),S-s.pos.x)-s.head);return Math.abs(Y)<.6?"phía trước mũi tàu":Math.abs(Y)>2.5?"phía sau lái":Y>0?"mạn trái":"mạn phải"};function st(S,B=650){const Y=Ne.filter(ke=>!ke.dead).length,q=Math.max(0,6-Y);let ce=S===0?2:Math.min(4,2+Math.floor(S/2)),he=S===0?0:Math.min(3,Math.floor((S+1)/2));for(;ce+he>q&&ce>1;)ce--;for(;ce+he>q&&he>0;)he--;if(ce+he===0||q===0)return;const[Le,We]=Ye(B,1.5);for(let ke=0;ke<ce+he;ke++)Be(ke<he?"vutrang":"xuong",Le+Lt(-45,45),We+Lt(-45,45));i.toast(`Hải tặc Hắc Long: ${ce} xuồng cao tốc${he?` + ${he} tàu vũ trang`:""} đang lao tới từ ${rt(Le,We)}!`,"bad"),S>0&&Te("canh")}function _t(S=620){const[B,Y]=Ye(S,1.2);E=Be("me",B,Y),Be("xuong",B+30,Y+25),Be("xuong",B-30,Y-25),Ge.hidden=!1,i.toast(`Tàu mẹ Hắc Long xuất hiện ${rt(B,Y)}! Đánh chìm nó!`,"bad")}function wt(S,B,Y){const q=jr[S.type],ce=S.pos.x,he=S.pos.z,Le=s.pos.x-ce,We=s.pos.z-he,ke=Math.hypot(Le,We)||1;if(S.d=ke,S.dead)S.sinkT+=B,S.sinkT<6&&g.burn(m.set(S.pos.x,S.g.position.y+1.5,S.pos.z),S.type==="me"?2:1.2,B),S.v*=Math.exp(-B*.8);else{const An=Le/ke,Yn=We/ke;let ei,Oi;if(S.flee||o.over&&!T)ei=-An,Oi=-Yn,ke>950&&(S.gone=!0);else{const ti=q.R+Math.sin(Y*.13+S.wobble)*q.R*.2,xs=_i((ke-ti)/60,-1.6,1.6);ei=-Yn*S.orbit+An*xs,Oi=An*S.orbit+Yn*xs}for(const ti of Ne){if(ti===S||ti.dead)continue;const xs=ce-ti.pos.x,Uo=he-ti.pos.z,ni=Math.hypot(xs,Uo);ni<45&&ni>.1&&(ei+=xs/ni*(45-ni)/25,Oi+=Uo/ni*(45-ni)/25)}for(const ti of a){const xs=ce-ti.grp.position.x-ti.ox,Uo=he-ti.grp.position.z-ti.oz,ni=Math.hypot(xs,Uo)||1,Nc=ti.R+70-ni;Nc>0&&(ei+=xs/ni*Nc/28,Oi+=Uo/ni*Nc/28),ni<ti.R+6&&(S.pos.x+=xs/ni*(ti.R+6-ni),S.pos.z+=Uo/ni*(ti.R+6-ni))}const Bi=Math.atan2(-Oi,ei),Oa=tr(Bi-S.head);S.head+=_i(Oa,-q.turn*B,q.turn*B);const Dc=S.vmax*(S.slow>0?.45:1)*(Math.abs(Oa)>1.2?.75:1);S.v+=(Dc-S.v)*(1-Math.exp(-B*.8))}const Rt=Math.cos(S.head),Vt=-Math.sin(S.head);S.pos.x+=Rt*S.v*B,S.pos.z+=Vt*S.v*B;const Jt=S.m.L*.45+9;if(!S.dead&&!d.dead&&ke<Jt){const An=-Le/ke,Yn=-We/ke,ei=Jt-ke;if(S.pos.x+=An*ei*.6,S.pos.z+=Yn*ei*.6,s.pos.x-=An*ei*.4,s.pos.z-=Yn*ei*.4,S.bumpT<=0){S.bumpT=1.2;const Oi=Math.abs(s.v)+S.v*.6,Bi=5+Oi*1.1;it(Bi,m.set(s.pos.x-An*6,n.position.y+2,s.pos.z-Yn*6)),Ve(S,Bi*2,x.set(S.pos.x,S.g.position.y+2,S.pos.z),!1)}}S.bumpT-=B,S.slow-=B,S.hitT-=B;const on=S.pos.x,mn=S.pos.z,ci=S.m.L*.35,Qi=S.m.B*.45,es=f(on+Rt*ci,mn+Vt*ci),No=f(on-Rt*ci,mn-Vt*ci),qf=f(on-Vt*Qi,mn+Rt*Qi),Yf=f(on+Vt*Qi,mn-Rt*Qi),Dm=S.dead?Math.pow(S.sinkT,1.4)*.55:0;if(S.g.position.set(on,(es+No+qf+Yf)/4-(S.type==="me"?.35:.15)-Dm,mn),S.g.rotation.set(-Math.atan2(qf-Yf,Qi*2)*.7+(S.dead?Math.min(.5,S.sinkT*.07):0),S.head,Math.atan2(es-No,ci*2)*.8+(S.v>8?.05:0)-(S.dead?Math.min(.35,S.sinkT*.05):0)),S.g.updateMatrixWorld(!0),S.dead){S.sinkT>9&&(S.gone=!0);return}if(ke<800&&S.v>2){const An=50*Math.min(1,S.v/10)*B;for(let Yn=An;Yn>0;Yn-=1)if(Yn>=1||Math.random()<Yn){const ei=on-Rt*S.m.L*.48,Oi=mn-Vt*S.m.L*.48;if(i.emitW(ei+Lt(-1,1),S.g.position.y+.1,Oi+Lt(-1,1),-Rt*1.5,.4+Math.random()*1.4,-Vt*1.5,2+Math.random()*2,.5+Math.random()*.6*(S.m.B/4)),S.v>7){const Bi=Math.random()<.5?-1:1,Oa=on+Rt*S.m.L*.38,Dc=mn+Vt*S.m.L*.38;i.emitW(Oa-Vt*Bi*S.m.B*.5,S.g.position.y+.2,Dc+Rt*Bi*S.m.B*.5,-Vt*Bi*2.6,1+Math.random()*2,Rt*Bi*2.6,.7,.4)}}}if(ke<420&&rS(S.m.flag,Y,1+S.v/10),S.hp/S.hpMax<.4&&g.blackSmoke(m.set(on,S.g.position.y+2.5,mn),S.type==="me"?1.6:1,B,Rt*S.v,Vt*S.v),S.burn>0&&(S.burn-=B,g.burn(m.set(on+Lt(-1,1),S.g.position.y+1.6,mn+Lt(-1,1)),S.type==="me"?1.6:1,B,Rt*S.v,Vt*S.v),qe(S,4*B),S.dead))return;const Nm=Math.atan2(-We,Le);for(const An of S.m.guns)An.yaw.rotation.y+=tr(Nm-S.head-An.yaw.rotation.y)*(1-Math.exp(-B*4));if(!(d.dead||S.flee||o.over&&!T||!o.started)){if(S.burst-=B,S.burst<=0&&(S.burstOn=!S.burstOn,S.burst=S.burstOn?q.gun.on:q.gun.off),S.burstOn&&ke<q.gun.range&&S.m.guns.forEach((An,Yn)=>{for(S.gunT[Yn]-=B;S.gunT[Yn]<=0;){S.gunT[Yn]+=1/q.gun.rate;const ei=An.yaw.localToWorld(An.muzzle.clone()),Oi=q.gun.acc*(d.smokeT>0?.25:1)*(1-.35*ke/q.gun.range)*(1-Math.min(.35,Math.abs(s.v)/40)),Bi=j(ei,null,Oi,380,q.gun.dmg,[3.2,.7,.4],.03);g.muzzle(ei,Bi,S.type==="xuong"?.8:1),Te("foe",xe(ke))}}),q.rocket&&(S.rocketT-=B,S.rocketT<=0&&ke<q.rocket.range&&ke>40&&(S.rocketT=q.rocket.every,S.salvo=q.rocket.n,S.salvoT=0),S.salvo>0&&(S.salvoT-=B,S.salvoT<=0))){S.salvo--,S.salvoT=.28;const An=S.m.pods[S.salvo%S.m.pods.length];me(S,S.g.localToWorld(An.clone()))}q.launch&&(S.launchT-=B,S.launchT<=0&&(S.launchT=q.launch,Ne.filter(An=>!An.dead).length<6&&(Be("xuong",on-Rt*22,mn-Vt*22),i.toast("Tàu mẹ Hắc Long thả thêm một xuồng cướp!","bad"))))}}let nt=0,It=0,Zt=0,an=0;const Nn=(S,B,Y)=>(n.worldToLocal(v.copy(S)),Math.atan2(-(v.z-Y),v.x-B));function Yt(S){const B=d.firing&&!d.dead&&o.started,Y=d.wp.smg?ve(yn.smg.range):null;if(i.sailors.forEach(ce=>{const he=Y?Nn(m.set(Y.pos.x,Y.g.position.y+1,Y.pos.z),ce.position.x,ce.position.z):ce.userData.ry0;ce.rotation.y+=tr(he-ce.rotation.y)*(1-Math.exp(-S*8))}),B&&Y)for(nt-=S;nt<=0;){nt+=1/(yn.smg.rate*(1+.25*(d.wp.smg-1)));const ce=i.sailors[an++%i.sailors.length];ce.updateMatrixWorld(!0);const he=ce.localToWorld(x.set(.85,1.34,-.06)).clone(),Le=j(he,Y,yn.smg.acc,yn.smg.speed,yn.smg.dmg*d.fire*(1+.5*(d.wp.smg-1)),[3.2,2.6,1.2]);g.muzzle(he,Le,.45),Te("smg")}else nt=Math.max(nt,0);const q=d.wp.mg?ve(yn.mg.range):null;if(d.wp.mg){const ce=q?Nn(m.set(q.pos.x,q.g.position.y+1,q.pos.z),ye.position.x,0):0;if(W.rotation.y+=tr(ce-W.rotation.y)*(1-Math.exp(-S*6)),B&&q&&d.ammo>0)for(It-=S;It<=0&&d.ammo>0;){It+=1/yn.mg.rate,d.ammo--,W.updateMatrixWorld(!0);const he=W.localToWorld(F.clone()),Le=j(he,q,yn.mg.acc,yn.mg.speed,yn.mg.dmg*d.fire*(1+.35*(d.wp.mg-1)),[4,2.6,.9]);g.muzzle(he,Le,1.1),Te("mg"),l.shake=Math.max(l.shake,.06),d.ammo===0&&i.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".',"bad")}else It=Math.max(It,0)}if(d.wp.water){const ce=yn.water.range,he=ve(ce),Le=!he&&d.burning>0,We=he?Nn(m.set(he.pos.x,0,he.pos.z),te.position.x,0):Le?Math.PI:0;if(ue.rotation.y+=tr(We-ue.rotation.y)*(1-Math.exp(-S*5)),B&&(he||Le)){X.updateMatrixWorld(!0);const ke=X.localToWorld(le.clone()),Rt=he?m.set(he.pos.x,he.g.position.y+1.5,he.pos.z):n.localToWorld(m.set(-3,3.5,0)),Vt=Rt.x-ke.x,Jt=Rt.z-ke.z,on=Math.hypot(Vt,Jt)||1,mn=34,ci=on/mn,Qi=(Rt.y-ke.y+4.9*ci*ci)/ci;let es=120*S*(h?.6:1);for(;es>0;es-=1)(es>=1||Math.random()<es)&&i.emitW(ke.x,ke.y,ke.z,Vt/on*mn*Lt(.95,1.05)+i.shipVel.x,Qi*Lt(.95,1.05),Jt/on*mn*Lt(.95,1.05)+i.shipVel.z,ci+Lt(.2,.6),Lt(.3,.6));if(Zt-=S,Zt<=0&&(Zt=.25,Te("nuoc")),he&&ci<4){const No=(he.isFoe?4:10)*d.fire*(1+.4*(d.wp.water-1));he.isFoe?(he.slow=1.2,he.burn=0,qe(he,No*S),d.dealt+=No*S):Re(he,No*S)}d.burning>0&&(d.burning=Math.max(0,d.burning-S*(Le?6:2)))}}b-=S}function ct(S){for(const B of r)if(B.hp!==void 0&&B.hp<B.hpMax*.5&&B.d<900&&g.blackSmoke(m.set(B.pos.x,B.g.position.y+2.2,B.pos.z),.7,S,Math.cos(B.head)*B.v,-Math.sin(B.head)*B.v),!(_<2||!B.lau||B.state!=="chay"||B.d>150||d.dead||!o.started||o.over)&&(B.gunT=(B.gunT??Lt(0,1))-S,B.gunT<=0)){B.gunT=Lt(.35,.8);const Y=x.set(B.pos.x-Math.cos(B.head)*2,B.g.position.y+2.2,B.pos.z+Math.sin(B.head)*2).clone(),q=j(Y,null,.3*(d.smokeT>0?.25:1),360,1.5,[3,1.6,.6]);g.muzzle(Y,q,.4),Te("foe",xe(B.d)*.7)}}function zi(S,B){const Y=innerWidth,q=innerHeight,ce=je(),he=ce&&!d.dead&&o.started?ve(ce):null;for(const We of Ne){const ke=We.el;if(We.dead||We.d>1200){ke.style.display="none";continue}if(m.set(We.pos.x,We.g.position.y+(We.type==="me"?15:We.type==="vutrang"?10:6.5),We.pos.z).project(t),m.z>1||Math.abs(m.x)>1.05||Math.abs(m.y)>1.05){ke.style.display="none";continue}const Rt=`${jr[We.type].ten} · ${Math.round(We.d)} m`;Rt!==We.txt&&(We.txt=Rt,ke.querySelector("span").textContent=Rt),ke.querySelector("u").style.width=(_i(We.hp/We.hpMax,0,1)*100).toFixed(1)+"%",ke.style.display="",ke.classList.toggle("hit",We.hitT>0);const Vt=(ke.offsetWidth||20)/2+4,Jt=_i((m.x*.5+.5)*Y,Vt,Y-Vt);ke.style.transform=`translate(${Jt|0}px,${(-m.y*.5+.5)*q|0}px) translate(-50%,-100%)`,Mf(ke,We.d,We===he,"#ff3b30")}if(he)if(m.set(he.pos.x,he.g.position.y+2,he.pos.z).project(t),m.z<1){const We=_i(2600/Math.max(he.d,20),34,110)*(he.isFoe&&he.type==="me"?1.6:1);Se.style.display="",Se.style.width=Se.style.height=We+"px",Se.style.transform=`translate(${(m.x*.5+.5)*Y|0}px,${(-m.y*.5+.5)*q|0}px) translate(-50%,-50%) rotate(${(Math.sin(B*2)*6).toFixed(1)}deg)`,Se.classList.toggle("fire",d.firing),Se.querySelector("b").textContent=`${Math.round(he.d)} m`}else Se.style.display="none";else Se.style.display="none";Ee.classList.toggle("ready",!!he),Ee.classList.toggle("down",d.firing),E&&(Ge.querySelector("u").style.width=(_i(E.hp/E.hpMax,0,1)*100).toFixed(1)+"%",Ge.querySelector("span").textContent=`${Math.max(0,Math.ceil(E.hp))}/${E.hpMax} · ${Math.round(E.d)} m`),d.flash*=Math.exp(-S*3.2);const Le=d.dead?0:_i(1-d.hp/(d.hpMax*.3),0,1)*(.55+.45*Math.sin(B*6));Oe.r.style.opacity=Math.min(1,d.flash+Le*.7).toFixed(3),Oe.o.style.opacity=d.burning>0?(.55+.35*Math.sin(B*9)).toFixed(3):0,Oe.w.style.opacity=d.inv>0?(.35+.25*Math.sin(B*12)).toFixed(3):0,u("cdItems").querySelector('[data-k="ext"]').classList.toggle("blink",d.burning>0&&d.items.ext>0),Mt>0&&(Mt-=S,Mt<=0&&Qe.classList.remove("in"))}const Bt=[new C(-1.5,3.45,.8),new C(5.2,i.deckY(5.2)+.1,-.4),new C(-7,i.deckY(-7)+.1,.5)];function gi(S,B,Y){if(d.firing=!!((c.KeyF||d.btnFire||M)&&o.started),o.started&&!o.over){const q=B-o.t0;_===1&&(o.caught>=1||q>180)&&Et(2),_===2&&(o.caught>=2||q>330)&&Et(3),_===3&&o.caught>=3&&Et(4),(_===3||_===5)&&(A-=S,A<=0&&(I++,A=_===5?Math.max(32,60-I*2):70,_===5&&I%5===0&&!E?(k++,_t(650),i.toast(`Đợt ${I}: tàu mẹ Hắc Long thứ ${k} kéo tới!`,"bad")):st(I),_===5&&gt(`ĐỢT ${I}`,I%5===0?"Tàu mẹ Hắc Long":"Hải tặc Hắc Long",D==="votan"?`Còn ${N} mạng · kỷ lục ${z().dot} đợt`:"Các đợt hải tặc mạnh dần. Giữ vững vùng biển!",!0)))}if(o.started&&!d.dead&&i.baseDist&&i.baseDist()<46&&Math.abs(s.v)<6?(d.hp<d.hpMax-.5||d.burning>0)&&(d.healing||(d.healing=!0,i.toast("Cập cầu cảng trụ sở: tổ kỹ thuật đang sửa tàu…","info")),d.burning=0,d.hp=Math.min(d.hpMax,d.hp+d.hpMax*.34*S),tt=!0,d.hp>=d.hpMax-.5&&(d.hp=d.hpMax,d.healing=!1,i.toast("Đã sửa đầy thân tàu. Ra khơi!","good"),Te("nhat",0))):d.healing&&(d.healing=!1),o.started&&!d.dead&&d.hp<d.hpMax*.3&&i.baseDist&&i.baseDist()>120&&Y-(d.hintT||-99)>45&&(d.hintT=Y,i.toast("Thân tàu yếu! Về cầu cảng trụ sở (⌂ trên radar, hải đồ) để sửa đầy.","bad")),d.dead){if(d.deadT+=S,s.throttle=0,s.v*=Math.exp(-S*1.2),n.position.y-=Math.min(6.5,Math.pow(d.deadT,1.5)*.45),n.rotation.x+=Math.min(.32,d.deadT*.06),n.rotation.z-=Math.min(.2,d.deadT*.03),d.deadT<9)for(let q=0;q<3;q++)g.burn(n.localToWorld(m.copy(Bt[q])),1.5,S);n.updateMatrixWorld(),d.deadT>3.2&&!d.deadShown&&(d.deadShown=!0,ut())}else{if(d.burning>0){d.burning-=S,d.hp-=2.5*S,d.burning<=0&&i.toast("Thuỷ thủ đã dập được đám cháy.","info");for(let q=0;q<2;q++)g.burn(n.localToWorld(m.copy(Bt[q])),1.1,S,i.shipVel.x,i.shipVel.z);d.hp<=0&&pt()}else d.hp<d.hpMax*.4&&g.blackSmoke(n.localToWorld(m.copy(Bt[0])),1.1,S,i.shipVel.x,i.shipVel.z);d.fireproof-=S,d.smokeT-=S,d.smokeT>0&&g.whiteScreen(s.pos,S),d.inv>0&&(d.inv-=S,n.visible=d.inv<=0||Math.sin(Y*30)>-.3)}for(let q=Ne.length-1;q>=0;q--){const ce=Ne[q];wt(ce,S,Y),ce.gone&&(e.remove(ce.g),ce.el.remove(),ce.g.traverse(he=>{he.isMesh&&he.geometry&&he.geometry.dispose()}),Ne.splice(q,1),ce===E&&(E=null,Ge.hidden=!0))}ct(S),Yt(S),be(S),J(S),ae.update(S,Y),g.update(S,i.renderer.domElement.height/(2*Math.tan(wi.degToRad(t.fov/2)))),!o.over&&Ne.some(q=>!q.dead&&q.d<600)&&(o.mood="duoi"),i.gaChoi&&!y&&o.started&&Math.hypot(s.pos.x-i.gaChoi.position.x,s.pos.z-i.gaChoi.position.z)<250&&(y=!0,i.toast("Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.","info")),$(S),zi(S,Y)}function Bs(S="truyen"){if(D=S,D==="votan"){T=!0,ae.chapterOne(),Et(5),A=30,gt("VÔ TẬN","Tàn quân Hắc Long",`3 mạng · kỷ lục ${z().dot} đợt · ${z().diem} điểm`,!0);return}Et(1),ae.chapterOne();const B=i.QS;B.get("thu")==="1"&&(Object.assign(d.wp,{smg:2,mg:2,water:1,missile:!0}),d.ammo=800,d.missiles=12,d.items={ext:3,rep:3,smoke:3},d.radar=!0,d.armor=.3,d.hpMax=d.hp=d.hpShow=150,Q(),tt=!0),B.get("haitac")==="1"&&(_=3,I=1,A=70,st(1,320)),B.get("trum")==="1"&&(_=4,_t(420))}function Qn(){_<4.5||(T=!0,o.over=!1,Et(5))}return{me:d,foes:Ne,fx:g,vp:ae,update:gi,start:Bs,endless:Qn,mode:()=>D,radar(S,B,Y,q){ae.radar(S,B,Y,q,d.radar);for(const ce of Ne){if(ce.dead)continue;let[he,Le]=B(ce.pos.x,ce.pos.z);const We=Math.hypot(he-Y,Le-Y)>Y-6;if(We){if(!d.radar&&ce.type!=="me")continue;const on=Math.atan2(Le-Y,he-Y);he=Y+Math.cos(on)*(Y-6),Le=Y+Math.sin(on)*(Y-6)}const[ke,Rt]=B(ce.pos.x+Math.cos(ce.head)*10,ce.pos.z-Math.sin(ce.head)*10),Vt=Math.atan2(Rt-Le,ke-he),Jt=ce.type==="me"?7:5;S.save(),S.translate(he,Le),S.rotate(Vt),S.fillStyle="#ff3b30",S.shadowColor="#ff3b30",S.shadowBlur=8,S.globalAlpha=We?.7:1,S.beginPath(),S.moveTo(Jt,0),S.lineTo(-Jt*.7,Jt*.65),S.lineTo(-Jt*.7,-Jt*.65),S.closePath(),S.fill(),S.restore()}},map(S,B){ae.map(S,B),S.font="700 12px -apple-system,Segoe UI,Roboto,Arial",S.textAlign="center";for(const Y of Ne){if(Y.dead)continue;const[q,ce]=B(Y.pos.x,Y.pos.z);S.fillStyle="#ff3b30",S.beginPath(),S.moveTo(q,ce-7),S.lineTo(q+6,ce+5),S.lineTo(q-6,ce+5),S.fill(),S.fillText(jr[Y.type].ten,q,ce-11)}},obj(){if(!o.started)return"";const S=Ne.filter(B=>!B.dead).length;return D==="votan"?`Đợt <b>${I}</b> · ${"♥".repeat(Math.max(0,N))}${E?` · <b>Tàu mẹ ${Math.round(100*E.hp/E.hpMax)} %</b>`:S?` · Hải tặc <b>${S}</b>`:""}`:E?` · <b>Tàu mẹ ${Math.round(100*E.hp/E.hpMax)} %</b>`:S?` · Hải tặc <b>${S}</b>`:""},endStats:()=>`<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${d.picked}</b></div>`,aoHide:()=>[...g.objects,...ae.objects(),...Ht.map(S=>S.m),...hn.map(S=>S.m)],snap:()=>({chap:_,hp:Math.round(d.hp),hpMax:d.hpMax,armor:d.armor,fire:d.fire,spd:d.spd,lai:d.lai,burning:d.burning>0,dead:d.dead,wp:{...d.wp},ammo:d.ammo,missiles:d.missiles,items:{...d.items},kills:d.kills,picked:d.picked,foes:Ne.filter(S=>!S.dead).map(S=>[S.type,Math.round(S.d),Math.round(S.hp)]),crates:ae.crates.filter(S=>!S.picked).map(S=>[S.id,Math.round(Math.hypot(S.root.position.x-s.pos.x,S.root.position.z-s.pos.z))])})}}const hS={caheo:["🐬","Bạn đồng hành của vịnh","Đàn cá heo chạy theo mũi tàu"],buom:["⛵","Cánh buồm nâu","Gặp thuyền buồm truyền thống trên vịnh"],dulich:["📣","Thân thiện với du khách","Kéo còi chào tàu du lịch"],phaohoa:["🎆","Bình yên cho vịnh","Đánh chìm tàu mẹ Hắc Long"],gachoi:["🐓","Qua Hòn Gà Chọi","Đi ngang biểu tượng của vịnh Hạ Long"],diet10:["⚓","Lá chắn vùng biển","Đánh chìm 10 tàu hải tặc"]},Pp="tuantravinh.thanhtich";function uS(i){const{scene:e,boat:t,ship:n,game:s,CD:o}=i,r=(j,be)=>i.waveH(j,be),a=Math.random,l=i.QS.get("batngo");let c=0;const h=()=>{const j=i.getAudio();return j&&i.soundOn()?j:null};function f(j,be,Ve,Re="sine",qe=.06,it=0,lt=0){const Je=h();if(!Je)return;const pt=Je.ctx,ut=pt.currentTime+it,Dt=pt.createOscillator(),ft=pt.createGain();if(Dt.type=Re,Dt.frequency.setValueAtTime(j,ut),be!==j&&Dt.frequency.exponentialRampToValueAtTime(be,ut+Ve),lt){const Kt=pt.createOscillator(),un=pt.createGain();Kt.frequency.value=5.5,un.gain.value=lt,Kt.connect(un).connect(Dt.frequency),Kt.start(ut),Kt.stop(ut+Ve+.05)}ft.gain.setValueAtTime(1e-4,ut),ft.gain.exponentialRampToValueAtTime(qe,ut+Math.min(.06,Ve*.3)),ft.gain.exponentialRampToValueAtTime(1e-4,ut+Ve),Dt.connect(ft).connect(pt.destination),Dt.start(ut),Dt.stop(ut+Ve+.05)}function u(j,be,Ve,Re,qe=0,it=.8,lt=.005){const Je=h();if(!Je)return;const pt=Je.ctx,ut=pt.currentTime+qe,Dt=pt.createBufferSource();Dt.buffer=Je.buf,Dt.loop=!0;const ft=pt.createBiquadFilter();ft.type=be,ft.frequency.value=Ve,ft.Q.value=it;const Kt=pt.createGain();Kt.gain.setValueAtTime(1e-4,ut),Kt.gain.exponentialRampToValueAtTime(Re,ut+lt),Kt.gain.exponentialRampToValueAtTime(1e-4,ut+j),Dt.connect(ft).connect(Kt).connect(pt.destination),Dt.start(ut,a()*1.5),Dt.stop(ut+j+.05)}const p=(j,be,Ve=400)=>Math.max(.12,Math.min(1,1-Math.hypot(j-n.pos.x,be-n.pos.z)/Ve)),m=(j,be,Ve)=>(be.position.y=Ve,j.add(be),be),x=(j,be,Ve)=>i.towers.every(Re=>Math.hypot(j-Re.grp.position.x-Re.ox,be-Re.grp.position.z-Re.oz)>Re.R+Ve);let v={};try{v=JSON.parse(localStorage.getItem(Pp)||"{}")}catch{v={}}const g=document.createElement("div");g.id="bnBadge",g.innerHTML="<i></i><div><em>Thành tích mới</em><b></b><span></span></div>",document.body.appendChild(g);const d=[];let M=0,_=!1;function I(j){if(!(v[j]&&l!==j)){v[j]=Date.now();try{localStorage.setItem(Pp,JSON.stringify(v))}catch{}d.push(j)}}function A(j){const[be,Ve,Re]=hS[j];g.querySelector("i").textContent=be,g.querySelector("b").textContent=Ve,g.querySelector("span").textContent=Re,g.classList.remove("in"),g.offsetWidth,g.classList.add("in"),_=!0,M=0,[784,988,1175,1568].forEach((qe,it)=>f(qe,qe,.5,"triangle",.05,it*.09))}const T=5e3,E=new Float32Array(T*3),b=new Float32Array(T*3),y=new Float32Array(T),D=new Float32Array(T),N=new Float32Array(T*3),k=new Float32Array(T),H=new Float32Array(T),z=new Float32Array(T),U=new Float32Array(T);let G=0;const O=new qt;O.setAttribute("position",new Ut(E,3).setUsage(On)),O.setAttribute("aCol",new Ut(b,3).setUsage(On)),O.setAttribute("aA",new Ut(y,1).setUsage(On)),O.setAttribute("aS",new Ut(D,1).setUsage(On));const ne=new Qt({uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec3 aCol; attribute float aA, aS; uniform float uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aS * uScale / max(-mv.z, 1.), 0., 48.); vC = aCol; vA = aA; }`,fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; float d2 = dot(q, q) * 4.; float a = exp(-d2 * 3.) * vA; if (a < .01) discard;
        gl_FragColor = vec4(vC * (1. + 2.5 * exp(-d2 * 14.)), a); }`}),V=new Cr(O,ne);V.frustumCulled=!1,V.renderOrder=4,e.add(V);function ee(j,be,Ve,Re,qe,it,lt,Je,pt,ut=.985,Dt=6){const ft=G;G=(G+1)%T,E[ft*3]=j,E[ft*3+1]=be,E[ft*3+2]=Ve,N[ft*3]=Re,N[ft*3+1]=qe,N[ft*3+2]=it,k[ft]=0,H[ft]=lt,D[ft]=Je,b[ft*3]=pt.r,b[ft*3+1]=pt.g,b[ft*3+2]=pt.b,z[ft]=ut,U[ft]=Dt}function ye(j){for(let be=0;be<T;be++){if(k[be]>=H[be]){y[be]=0;continue}k[be]+=j;const Ve=k[be]/H[be],Re=Math.pow(z[be],j*60);N[be*3]*=Re,N[be*3+1]=N[be*3+1]*Re-U[be]*j,N[be*3+2]*=Re,E[be*3]+=N[be*3]*j,E[be*3+1]+=N[be*3+1]*j,E[be*3+2]+=N[be*3+2]*j,y[be]=(1-Ve)*(Ve>.6?.65+.35*Math.sin(k[be]*38+be):1)}O.attributes.position.needsUpdate=O.attributes.aA.needsUpdate=O.attributes.aS.needsUpdate=O.attributes.aCol.needsUpdate=!0,ne.uniforms.uScale.value=i.renderer.domElement.height/(2*Math.tan(wi.degToRad(i.camera.fov/2)))}function W(){const j=new wn(1,28,16),be=j.attributes.position,Ve=[],Re=new Ue(5664906),qe=new Ue(13489886),it=new Ue;for(let lt=0;lt<be.count;lt++){let Je=be.getX(lt),pt=be.getY(lt),ut=be.getZ(lt);const Dt=Je<0?1-.8*Math.pow(-Je,1.25):1-.3*Je*Je;let ft=1.2;Je>.8&&(ft=1.2+(Je-.8)*.9,pt*=.6,ut*=.6),pt*=.36*Dt,ut*=.32*Dt,Je*=ft,be.setXYZ(lt,Je,pt+(Je>.85?-.05:0),ut),it.copy(qe).lerp(Re,wi.smoothstep(pt,-.12,.06)),Ve.push(it.r,it.g,it.b)}return j.setAttribute("color",new xt(Ve,3)),j.computeVertexNormals(),j}const F=new Ce({vertexColors:!0,roughness:.22,metalness:.05,emissive:1713712,emissiveIntensity:.4}),te=new Ce({color:6980246,roughness:.3,side:gn}),ue=W(),X=new Ps;X.moveTo(-.28,0),X.quadraticCurveTo(-.2,.32,-.42,.46),X.quadraticCurveTo(.02,.2,.2,0),X.lineTo(-.28,0);const le=new yr(X,{depth:.05,bevelEnabled:!1});le.translate(0,0,-.025);const De=new Ps;De.moveTo(0,0),De.quadraticCurveTo(-.25,.42,-.42,.5),De.quadraticCurveTo(-.22,.1,-.3,0),De.quadraticCurveTo(-.22,-.1,-.42,-.5),De.quadraticCurveTo(-.25,-.42,0,0);const Fe=new Ea(De);Fe.rotateX(Math.PI/2);const at=[];for(let j=0;j<6;j++){const be=new yt,Ve=new Me(ue,F);be.add(Ve);const Re=new Me(le,te);Re.position.set(-.05,.28,0),be.add(Re);const qe=new Me(Fe,te);qe.position.set(-1.12,0,0),be.add(qe);for(const lt of[-1,1]){const Je=new Me(le,te);Je.scale.setScalar(.55),Je.position.set(.35,-.16,.2*lt),Je.rotation.set(lt*1.2,0,-.5),be.add(Je)}be.traverse(lt=>{lt.isMesh&&(lt.castShadow=!0)});const it=.95+a()*.3;be.scale.setScalar(it*2.3),be.visible=!1,e.add(be),at.push({g:be,fl:qe,side:j%2?1:-1,ahead:4+j*4.2+a()*2,lat:9+a()*6,per:2.3,ph:j%3*.22+a()*.1,H:4+a()*1.5,wasUp:!1})}const _e={on:!1,t:0,life:26,next:75+a()*40};function Q(){_e.on=!0,_e.t=0;for(const j of at)j.g.visible=!0;i.toast("Cá heo! Cả đàn đang nhảy theo mũi tàu.","good"),I("caheo"),f(2600,4200,.2,"sine",.025),f(3e3,4800,.18,"sine",.02,.3)}function R(j){if(!_e.on){_e.next-=j,_e.next<0&&s.started&&!s.over&&n.v>6&&!o.foes.some(Je=>!Je.dead&&Je.d<450)&&x(n.pos.x+i.fwd.x*40,n.pos.z+i.fwd.z*40,40)&&(Q(),_e.next=220+a()*120);return}_e.t+=j;const be=i.fwd.x,Ve=i.fwd.z,Re=Ve,qe=-be,it=Math.min(1,_e.t/3),lt=Math.max(0,(_e.t-(_e.life-4))/4);for(const Je of at){const pt=(c+Je.ph)%Je.per/Je.per,ut=pt<.55&&lt<.5,Dt=pt/.55,ft=Je.side*(Je.lat+(1-it)*30+lt*40),Kt=Je.ahead+Math.sin(c*.7+Je.ph)*1.5,un=n.pos.x+be*Kt+Re*ft,Mn=n.pos.z+Ve*Kt+qe*ft,Ft=r(un,Mn),Ht=ut?Ft+Je.H*Math.sin(Math.PI*Dt)-.2:Ft-.9-lt*3;if(Je.g.position.set(un,Ht,Mn),Je.g.rotation.set(0,n.head+Je.side*.55+Math.sin(c*1.3+Je.ph)*.06,ut?Math.cos(Math.PI*Dt)*.7:0,"YXZ"),Je.fl.rotation.z=Math.sin(c*9+Je.ph)*.25,ut!==Je.wasUp){Je.wasUp=ut;for(let hn=0;hn<22;hn++)i.emitW(un+(a()-.5)*1.6,Ft,Mn+(a()-.5)*1.6,(a()-.5)*3+be*n.v,3+a()*4,(a()-.5)*3+Ve*n.v,1+a()*.6,.8+a()*.7);a()<.6&&u(.35,"bandpass",1300+a()*500,.1*p(un,Mn,150),0,.7),ut&&a()<.25&&f(2400+a()*600,4200,.16,"sine",.02)}}if(_e.t>_e.life){_e.on=!1;for(const Je of at)Je.g.visible=!1}}function fe(){const j=new yt,be=new Ce({color:4860953,roughness:.85}),Ve=new Ce({color:2299405,roughness:.9}),Re=new Ps;Re.moveTo(-11,2.9),Re.quadraticCurveTo(-10,.2,-7,-1.1),Re.lineTo(8,-1.1),Re.quadraticCurveTo(10.6,-.4,11.4,2.2),Re.lineTo(10,1.2),Re.quadraticCurveTo(0,.8,-9.6,1.7),Re.lineTo(-11,2.9);const qe=new yr(Re,{depth:5.4,bevelEnabled:!0,bevelSize:.2,bevelThickness:.2,bevelSegments:2,steps:1,curveSegments:10});qe.translate(0,0,-2.7);const it=qe.attributes.position;for(let Ft=0;Ft<it.count;Ft++){const Ht=it.getX(Ft);it.setZ(Ft,it.getZ(Ft)*(1-.62*Math.pow(Math.min(1,Math.abs(Ht)/11.4),2.2)))}qe.computeVertexNormals();const lt=new Me(qe,be);j.add(lt);const Je=new Me(new Gt(5,1.7,3.4),Ve);Je.position.set(-6.2,2.2,0),j.add(Je);const pt=new Me(new vn(1.9,1.9,5.4,12,1,!1,0,Math.PI),new Ce({color:8084018,roughness:.95}));pt.rotation.z=Math.PI/2,pt.scale.set(.45,1,1),pt.position.set(-6.2,3.05,0),j.add(pt);const ut=new Ce({color:10175522,roughness:.92,side:gn,emissive:5904904,emissiveIntensity:.35}),Dt=new Ce({color:2824976,roughness:.9}),ft=[];for(const[Ft,Ht,hn]of[[2,15,8.4],[7.4,11.5,6.2],[-4.2,9.5,5.2]]){const Os=new Me(new vn(.11,.16,Ht+2,8),Dt);Os.position.set(Ft,1+(Ht+2)/2,0),j.add(Os);const Hn=new Ps;Hn.moveTo(0,0),Hn.lineTo(hn*.95,0),Hn.quadraticCurveTo(hn*1.12,Ht*.45,hn*.88,Ht*.85),Hn.lineTo(hn*.42,Ht),Hn.lineTo(0,Ht*.92),Hn.lineTo(0,0);const P=new Ea(Hn,12);P.translate(-hn*.72,0,0);const J=new yt;J.position.set(Ft,2.2,0),j.add(J);const me=new Me(P,ut);J.add(me);for(let de=0;de<=6;de++){const ie=Ht*de/6.6,Be=hn*(de<4?1:1-(de-3)*.17),Ye=new Me(new Gt(Be,.09,.09),Dt);Ye.position.set(-hn*.72+Be/2,ie,.06),J.add(Ye)}J.rotation.y=.32,ft.push(J)}const Kt=new yt;Kt.position.set(-9.4,2.4,.6),j.add(Kt),m(Kt,new Me(new us(.22,.6,4,8),new Ce({color:3885658,roughness:.9})),.5);const un=new Me(new Io(.5,.32,16),new Ce({color:14205066,roughness:.8}));un.position.y=1.18,Kt.add(un);const Mn=new Me(new wn(.28,12,8),new Ce({color:16726554,emissive:16723984,emissiveIntensity:2.2}));return Mn.position.set(-10.6,3.7,0),j.add(Mn),j.traverse(Ft=>{Ft.isMesh&&(Ft.castShadow=!0,Ft.receiveShadow=!0)}),j.visible=!1,e.add(j),{g:j,sails:ft}}const se=fe(),Z={on:!1,x:0,z:0,h:0,v:2.6,met:!1,next:50+a()*30};function oe(j=300,be=!1){for(let Ve=0;Ve<8;Ve++){const Re=a()<.5?1:-1,qe=n.head+Re*(.14+a()*.18),it=n.pos.x+Math.cos(qe)*j,lt=n.pos.z-Math.sin(qe)*j,Je=n.head-Re*Math.PI/2;if([0,60,120,180].every(ut=>x(it+Math.cos(Je)*ut,lt-Math.sin(Je)*ut,25))||be)return Object.assign(Z,{on:!0,x:it,z:lt,h:Je,met:!1}),se.g.visible=!0,!0}return!1}function Te(j){if(!Z.on){Z.next-=j;const Re=i.buoi(),qe=Re==="chieu"||Re==="hoanghon"||Re==="binhminh";Z.next<0&&s.started&&((qe||a()<.3)&&oe()?Z.next=320+a()*120:Z.next=40);return}Z.x+=Math.cos(Z.h)*Z.v*j,Z.z-=Math.sin(Z.h)*Z.v*j;const be=r(Z.x,Z.z);se.g.position.set(Z.x,be-.15,Z.z),se.g.rotation.set(Math.sin(c*.8)*.035,Z.h,Math.sin(c*.6+1)*.025,"YXZ"),se.sails.forEach((Re,qe)=>{Re.rotation.y=.32+Math.sin(c*.5+qe)*.04});const Ve=Math.hypot(Z.x-n.pos.x,Z.z-n.pos.z);if(!Z.met&&Ve<140){Z.met=!0,i.toast("Thuyền buồm nâu trôi ngang — dáng xưa của vịnh Hạ Long.","info"),I("buom");const Re=[[587,.5],[659,.35],[784,.7],[880,.4],[784,.4],[659,.6],[587,.9],[523,.5],[587,1.2]];let qe=.1;for(const[it,lt]of Re)f(it,it,lt*1.1,"sine",.055,qe,7),u(lt,"highpass",5e3,.006,qe,.5,.05),qe+=lt}Ve>1100&&(Z.on=!1,se.g.visible=!1)}function xe(){const j=new yt,be=new Ce({color:15920870,roughness:.5}),Ve=new Ce({color:2047339,roughness:.5}),Re=new Ce({color:1384492,roughness:.15,metalness:.6}),qe=new Ce({color:9329457,roughness:.75}),it=new Me(new Gt(24,2.2,6.4),be);it.position.y=.4,j.add(it);const lt=new Me(new vn(3.2,3.2,2.2,3,1),be);lt.rotation.y=Math.PI/6,lt.scale.set(1.3,1,1),lt.position.set(12,.4,0),j.add(lt);const Je=new Me(new Gt(24.2,.35,6.5),Ve);Je.position.y=.1,j.add(Je);const pt=new Me(new Gt(18,2.4,5.6),be);pt.position.set(-1.5,2.7,0),j.add(pt);const ut=new Me(new Gt(18.1,1,5.7),Re);ut.position.set(-1.5,2.9,0),j.add(ut);const Dt=new Me(new Gt(18.6,.2,6),qe);Dt.position.set(-1.5,4,0),j.add(Dt);const ft=new Me(new Gt(12,.18,6.1),new Ce({color:12010284,roughness:.7}));ft.position.set(-4,6.6,0),j.add(ft);for(const Ft of[-9.6,-4,1.6])for(const Ht of[-2.8,2.8]){const hn=new Me(new vn(.07,.07,2.5,6),qe);hn.position.set(Ft,5.3,Ht),j.add(hn)}for(const Ft of[-3,3]){const Ht=new Me(new Gt(18.6,.06,.06),be);Ht.position.set(-1.5,4.9,Ft),j.add(Ht)}const Kt=[16734810,16763210,5227511,8315018,16777215,16747224,16752704],un=new Ce({color:14726284,roughness:.8}),Mn=[];for(let Ft=0;Ft<12;Ft++){const Ht=new yt,hn=Ft%2?1:-1;Ht.position.set(-9.5+(Ft>>1)*3.1+a()*.6,4.1,hn*(2.3+a()*.3)),j.add(Ht);const Os=new Ce({color:Kt[Ft%Kt.length],roughness:.8});m(Ht,new Me(new us(.22,.55,4,8),Os),.55),m(Ht,new Me(new wn(.17,10,8),un),1.2);const Hn=new yt;Hn.position.set(0,.95,hn*.24),Ht.add(Hn),m(Hn,new Me(new Gt(.09,.62,.09),un),.3),Mn.push({p:Ht,arm:Hn,ph:a()*6,side:hn})}return j.traverse(Ft=>{Ft.isMesh&&(Ft.castShadow=!0,Ft.receiveShadow=!0)}),j.visible=!1,e.add(j),{g:j,people:Mn}}const L=xe(),w={on:!1,x:0,z:0,h:0,v:4,honked:!1,cheer:0,next:120+a()*60,seen:!1};function K(j=320,be=!1){for(let Ve=0;Ve<8;Ve++){const qe=Math.sin(n.head),it=Math.cos(n.head),lt=1*(30+a()*14),Je=n.pos.x+i.fwd.x*j-qe*lt,pt=n.pos.z+i.fwd.z*j-it*lt,ut=n.head+Math.PI;if([0,100,200,300].every(ft=>x(Je+Math.cos(ut)*ft,pt-Math.sin(ut)*ft,30))||be)return Object.assign(w,{on:!0,x:Je,z:pt,h:ut,honked:!1,cheer:0,seen:!1}),L.g.visible=!0,!0}return!1}function ae(){for(let j=0;j<5;j++)u(1.6+a(),"bandpass",700+a()*900,.07,j*.22,1.2,.25);for(let j=0;j<7;j++){const be=420+a()*300;f(be,be*1.8,.45,"triangle",.025,.1+a()*1.4,12)}for(let j=0;j<34;j++)u(.05,"highpass",1800+a()*1500,.08,.15+a()*2.2,.6,.002)}function ge(j){if(!w.on){w.next-=j,w.next<0&&s.started&&!s.over&&!o.foes.some(qe=>!qe.dead&&qe.d<500)&&(K()?w.next=300+a()*120:w.next=30);return}w.x+=Math.cos(w.h)*w.v*j,w.z-=Math.sin(w.h)*w.v*j;const be=r(w.x,w.z),Ve=Math.hypot(w.x-n.pos.x,w.z-n.pos.z);L.g.position.set(w.x,be-.3,w.z),L.g.rotation.set(Math.sin(c*.7)*.02,w.h,Math.sin(c*.5)*.015,"YXZ"),w.cheer=Math.max(0,w.cheer-j);const Re=w.cheer>0;for(const qe of L.people)qe.arm.rotation.x=qe.side*(Ve<220||Re?.35+Math.sin(c*(Re?14:6)+qe.ph)*.45:2.9),qe.p.position.y=4.1+(Re?Math.abs(Math.sin(c*9+qe.ph))*.35:0);if(Re&&a()<j*30){const qe=[16730698,16766282,5227511,8315018,16747224].map(it=>new Ue(it));for(let it=0;it<6;it++)ee(w.x+(a()-.5)*14,be+5.5,w.z+(a()-.5)*5,(a()-.5)*4,5+a()*4,(a()-.5)*4,2.6,.32,qe[it%5],.95,3.5)}Ve>1200&&(w.on=!1,L.g.visible=!1)}function pe(){!w.on||w.honked||Math.hypot(w.x-n.pos.x,w.z-n.pos.z)>170||(w.honked=!0,w.cheer=5,setTimeout(ae,500),s.score+=100,o.me.items.rep+=1,i.toast("Du khách hò reo chào tàu Hải quan! +100 điểm, +1 bộ sửa chữa","good"),I("dulich"))}const He=new yt;He.position.set(-9.3,1.45,0),He.visible=!1,t.add(He);const Ee=new Me(new vn(.06,.08,8,8),new Ce({color:14278114,metalness:.7,roughness:.3}));Ee.position.y=4,He.add(Ee);const Pe=new Di(3.6,2.4,24,10);Pe.translate(-1.8,-1.2,0);const Qe=Pe.attributes.position.array.slice(),Se=(()=>{const j=document.createElement("canvas");j.width=360,j.height=240;const be=j.getContext("2d");be.fillStyle="#da251d",be.fillRect(0,0,360,240),be.fillStyle="#ffde00",be.beginPath();for(let Re=0;Re<10;Re++){const qe=-Math.PI/2+Re*Math.PI/5,it=Re%2?31:80;be.lineTo(180+Math.cos(qe)*it,126+Math.sin(qe)*it)}be.fill();const Ve=new xn(j);return Ve.colorSpace=Wt,Ve})(),Ge=new Me(Pe,new Ce({map:Se,side:gn,roughness:.65,emissive:16777215,emissiveMap:Se,emissiveIntensity:.25}));Ge.castShadow=!0,He.add(Ge);const Oe={on:!1,t:0,next:0,rockets:[],flagT:0,n:0};let tt=null,Ze={phaohoa:!1};const Mt=[16726832,16766282,16777215,16738874,16770688].map(j=>new Ue(j).multiplyScalar(1.6));function gt(){Oe.on=!0,Oe.t=0,Oe.next=0,Oe.n=0,He.visible=!0,Oe.flagT=0,i.toast("Pháo hoa rực sáng trên vịnh — cờ đỏ sao vàng tung bay!","good"),I("phaohoa")}const Et=new C;function $(){const j=i.camera,be=j.getWorldDirection(Et),Ve=Math.atan2(-be.z,be.x)+(a()-.5)*.38,Re=120+a()*100,qe=j.position.x+Math.cos(Ve)*Re,it=j.position.z-Math.sin(Ve)*Re;Oe.rockets.push({x:qe,y:2,z:it,vy:30+a()*9,t:0,burst:1.15+a()*.4,col:Mt[a()*Mt.length|0],col2:Mt[a()*Mt.length|0]}),f(500,1500,1.1,"sine",.018*p(qe,it,300))}function Ne(j){const be=i.isMobile?140:220,Ve=20+a()*8,Re=a()<.3;for(let lt=0;lt<be;lt++){let Je,pt,ut;if(Re){const ft=lt/be*Math.PI*2;Je=Math.cos(ft),pt=Math.sin(ft)*.3,ut=Math.sin(ft)}else{const ft=a()*2-1,Kt=a()*Math.PI*2,un=Math.sqrt(1-ft*ft);Je=un*Math.cos(Kt),pt=ft,ut=un*Math.sin(Kt)}const Dt=Ve*(.85+a()*.3);ee(j.x,j.y,j.z,Je*Dt,pt*Dt,ut*Dt,1.8+a()*.9,1.5,lt%3?j.col:j.col2,.955,7)}const qe=Math.hypot(j.x-n.pos.x,j.z-n.pos.z)/340,it=p(j.x,j.z,500);u(1.4,"lowpass",260,.32*it,qe,.7,.01);for(let lt=0;lt<14;lt++)u(.03,"highpass",4500,.05*it,qe+.4+a()*1.2,.5,.002)}function ve(j){if(tt)tt.dead&&!Ze.phaohoa&&(Ze.phaohoa=!0,setTimeout(gt,1800));else{const Ve=o.foes.find(Re=>Re.type==="me"&&!Re.dead);Ve&&(tt=Ve)}if(He.visible){Oe.flagT+=j;const Ve=Math.min(1,Oe.flagT/3.2),Re=Ve*Ve*(3-2*Ve);Ge.position.y=2.6+Re*5.3;const qe=Pe.attributes.position,it=.6+Math.min(1,Math.abs(n.v)/12);for(let lt=0;lt<qe.count;lt++){const Je=Qe[lt*3],pt=Qe[lt*3+1],ut=-Je;qe.setZ(lt,Math.sin(ut*1.9-c*7.5*it)*.2*ut*.5+Math.sin(ut*3.1-c*11+pt)*.05*ut),qe.setY(lt,pt-ut*ut*.012)}qe.needsUpdate=!0,Pe.computeVertexNormals()}if(!Oe.on)return;Oe.t+=j,Oe.next-=j;const be=l==="phaohoa"?60:20;Oe.next<0&&Oe.t<be&&($(),a()<.4&&$(),Oe.next=.45+a()*.6);for(let Ve=Oe.rockets.length-1;Ve>=0;Ve--){const Re=Oe.rockets[Ve];Re.t+=j,Re.vy-=9*j,Re.y+=Re.vy*j,ee(Re.x+(a()-.5)*.3,Re.y,Re.z+(a()-.5)*.3,0,-2,0,.5,.7,Mt[1],.95,2),Re.t>Re.burst&&(Ne(Re),Oe.rockets.splice(Ve,1))}Oe.t>be+3&&!Oe.rockets.length&&(Oe.on=!1)}function Ae(){s.started&&(i.gaChoi&&!v.gachoi&&Math.hypot(n.pos.x-i.gaChoi.position.x,n.pos.z-i.gaChoi.position.z)<250&&I("gachoi"),!v.diet10&&o.me.kills>=10&&I("diet10"))}function je(j){j==="caheo"?Q():j==="buom"?(oe(110,!0),Z.v=3.2):j==="dulich"?K(150,!0):j==="phaohoa"&&gt()}let Xe=!l;return{onHorn:pe,trigger:je,snap:()=>({test:l,caheo:_e.on,buom:Z.on,dulich:w.on,phaohoa:Oe.on,co:He.visible,huyhieu:_?g.querySelector("b").textContent:"",chao:w.honked,tauDL:w.on?[Math.round(w.x-n.pos.x),Math.round(w.z-n.pos.z),L.g.visible]:null,ca:at[0].g.visible?at.map(j=>[Math.round(j.g.position.x-n.pos.x),Math.round(j.g.position.y*10)/10,Math.round(j.g.position.z-n.pos.z)]).slice(0,2):[]}),update(j,be){c=be,!Xe&&s.started&&c>1.5&&(Xe=!0,je(l)),R(j),Te(j),ge(j),ve(j),Ae(),ye(j),!_&&d.length&&A(d.shift()),_&&(M+=j,M>(l?12:3.4)&&(g.classList.remove("in"),_=!1))}}}const wl=[[0,.8],[.035,.58],[.09,.66],[.2,.93],[.33,1],[.46,.9],[.58,.7],[.68,.57],[.76,.6],[.84,.63],[.91,.53],[.96,.36],[.99,.14],[1,0]],fS=i=>{for(let e=1;e<wl.length;e++)if(i<=wl[e][0]){const[t,n]=wl[e-1],[s,o]=wl[e],r=(i-t)/(s-t),a=r*r*(3-2*r);return n+(o-n)*a}return 0};function dS(i){const{ROCK_MAT:e,TREE_GEO:t,TREE_MAT:n,fbm3:s,hash3:o,smooth:r,isMobile:a}=i,l=new yt;function c(u,p,m,x){const v=a?56:104,g=a?50:96,d=new vn(1,1,1,v,g,!1);d.translate(0,.5,0);const M=d.attributes.position,_=new Float32Array(M.count);for(let G=0;G<M.count;G++){const O=M.getX(G),ne=Math.min(1,Math.max(0,M.getY(G))),V=M.getZ(G),ee=Math.atan2(V,O),ye=Math.cos(ee),W=Math.sin(ee),F=Math.hypot(O,V),te=s(ye*1.7+m,ne*3,W*1.7)-.47,ue=1-Math.abs(2*s(ye*8+m,ne*1.6,W*8)-1),X=s(ye*6+m,ne*14,W*6)-.47;let le=fS(ne);le+=.46*Math.exp(-Math.pow((ne-.83)/.032,2))*Math.pow(Math.max(0,ye),10),le+=.1*Math.exp(-Math.pow((ne-.3)/.12,2))*Math.max(0,ye),le+=.2*Math.exp(-Math.pow((ne-.6)/.08,2))*Math.pow(Math.max(0,-ye),3),le+=.06*r(.9,.97,ne)*(1-r(.97,1,ne))*Math.abs(Math.sin(ye*9))*(1-Math.abs(W));const De=1-.16*Math.exp(-Math.pow((ne-.03)/.025,2)),Fe=Math.max(0,le*De*(1+te*.32+(ue-.7)*.2+X*.09))*F,at=x*Math.pow(r(.3,1,ne),1.25);M.setXYZ(G,(ye*Fe+at)*p,ne*u*(1+.04*te),W*Fe*.74*p),_[G]=ne}d.computeVertexNormals();const I=d.attributes.normal,A=[],T=[],E=new Ue(14866104),b=new Ue(10392186),y=new Ue(4012593),D=new Ue(4871732),N=new Ue(6064694),k=new Ue(2837023);for(let G=0;G<M.count;G++){const O=M.getX(G),ne=_[G],V=M.getZ(G),ee=E.clone().lerp(b,s(O*.4,ne*9+m,V*.4)*.95);ne<.07&&ee.lerp(ne<.025?D:y,1-ne/.07);const ye=wi.clamp((I.getY(G)-.3)*2.4+(s(O*.35+m,ne*5,V*.35)-.5)*3,0,1)*r(.5,.7,ne);ee.lerp(N.clone().lerp(k,s(O*.5,ne*7,V*.5+m)),ye*.9),A.push(ee.r,ee.g,ee.b),ye>.45&&o(O*3.1+m,ne*41,V*2.7)<.08&&T.push(G)}d.setAttribute("color",new xt(A,3));const H=new Me(d,e);H.castShadow=H.receiveShadow=!0;const z=new yt;z.add(H);const U=Math.min(T.length,a?26:48);if(U){const G=new os(t,n,U),O=new dt,ne=new mi,V=new C(0,1,0),ee=new C,ye=new C,W=new Ue;for(let F=0;F<U;F++){const te=T[Math.floor(o(F*1.3,m,7.7)*T.length)];ee.set(I.getX(te),I.getY(te),I.getZ(te)),ne.setFromUnitVectors(V,ee.lerp(V,.6).normalize());const ue=.7+Math.pow(o(F,m,2.2),2)*1.3;ye.set(ue*(1+.5*o(F,1,m)),ue*.9,ue*(1+.5*o(F,2,m))),O.compose(new C(M.getX(te),M.getY(te)+ue*.3,M.getZ(te)),ne,ye),G.setMatrixAt(F,O),G.setColorAt(F,W.setHex(4024874).lerp(new Ue(1915415),o(F,m,5.5)).lerp(new Ue(8034882),o(m,F,1.1)*.4))}G.castShadow=!0,z.add(G)}return z}const h=c(42,8,3.7,.36);h.position.set(0,-1.5,-10.5),h.rotation.y=-Math.PI/2,l.add(h);const f=c(33,6.5,8.3,.36);return f.position.set(0,-1.5,9),f.rotation.y=Math.PI/2,l.add(f),l.userData.model="ga-choi",{grp:l,cols:[{ox:0,oz:-10.5,R:7.4},{ox:0,oz:9,R:6}]}}const bt={x:0,z:0,quayZ:-4.5,x0:-450,x1:150},pS="./";function mS(i){return new Promise(e=>{const t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i})}function gS(i){const{scene:e,towers:t,renderer:n,isMobile:s}=i,o=i.vr||Math.random,r=new yt;r.name="tru-so",e.add(r);const a=n.capabilities.getMaxAnisotropy(),l=Q=>(Q.castShadow=Q.receiveShadow=!0,Q),c=(Q,R,fe,se,Z=r)=>(Q.position.set(R,fe,se),Z.add(l(Q)),Q),h=(Q,R,fe,se)=>new Me(new Gt(Q,R,fe),se),f=(Q,R,fe,se,Z=16)=>new Me(new vn(Q,R,fe,Z),se),u=(Q,R=!0,fe)=>{const se=new xn(Q);return R&&(se.colorSpace=Wt),se.anisotropy=a,fe&&(se.wrapS=se.wrapT=kn,se.repeat.set(fe[0],fe[1])),se},p=(Q,R)=>{const fe=document.createElement("canvas");return fe.width=Q,fe.height=R,[fe,fe.getContext("2d")]},m=(()=>{const[Q,R]=p(512,512);R.fillStyle="#b9b6ad",R.fillRect(0,0,512,512);for(let fe=0;fe<9e3;fe++){const se=150+o()*70|0;R.fillStyle=`rgba(${se},${se-2},${se-8},0.35)`,R.fillRect(o()*512,o()*512,2,2)}for(let fe=0;fe<60;fe++)R.fillStyle=`rgba(70,66,58,${(.03+o()*.06).toFixed(2)})`,R.beginPath(),R.arc(o()*512,o()*512,10+o()*60,0,7),R.fill();R.strokeStyle="rgba(60,58,52,0.45)",R.lineWidth=2;for(let fe=0;fe<=512;fe+=128)R.beginPath(),R.moveTo(fe,0),R.lineTo(fe,512),R.moveTo(0,fe),R.lineTo(512,fe),R.stroke();return u(Q,!0,[1,1])})(),x=2.2;{const Q=bt.x1-bt.x0,R=230,fe=m.clone();fe.repeat.set(Q/16,R/16),fe.needsUpdate=!0;const se=new Ce({map:fe,roughness:.92,bumpMap:fe,bumpScale:.6}),Z=c(h(Q,8,R,se),(bt.x0+bt.x1)/2,x-4,bt.quayZ-R/2);Z.castShadow=!1;const[oe,Te]=p(1024,128),xe=Te.createLinearGradient(0,0,0,128);xe.addColorStop(0,"#a9a69c"),xe.addColorStop(.45,"#8e8b80"),xe.addColorStop(.62,"#4d5a49"),xe.addColorStop(1,"#1e2a24"),Te.fillStyle=xe,Te.fillRect(0,0,1024,128);for(let Oe=0;Oe<260;Oe++){Te.fillStyle=`rgba(30,40,32,${(.1+o()*.2).toFixed(2)})`;const tt=o()*1024;Te.fillRect(tt,60+o()*20,1+o()*3,20+o()*48)}const L=u(oe,!0,[Q/24,1]),w=c(new Me(new Di(Q,7),new Ce({map:L,roughness:.95})),(bt.x0+bt.x1)/2,x-3.5,bt.quayZ+.02);w.castShadow=!1,c(h(Q,.03,.35,new Ce({color:15184918,roughness:.6})),(bt.x0+bt.x1)/2,x+.016,bt.quayZ-.4).castShadow=!1;const K=new vn(.42,.42,2.6,14,1,!1,0,Math.PI),ae=new Ce({color:1382170,roughness:.85}),ge=Math.floor(Q/7),pe=new os(K,ae,ge),He=new vn(.22,.28,.7,14),Ee=new Ce({color:2830133,roughness:.55,metalness:.6}),Pe=new os(He,Ee,Math.ceil(ge/2)),Qe=new dt,Se=new mi().setFromAxisAngle(new C(0,1,0),-Math.PI/2);let Ge=0;for(let Oe=0;Oe<ge;Oe++){const tt=bt.x0+4+Oe*7;Qe.compose(new C(tt,x-1.6,bt.quayZ),Se,new C(1,1,1)),pe.setMatrixAt(Oe,Qe),Oe%2===0&&(Qe.makeTranslation(tt+3.5,x+.35,bt.quayZ-.9),Pe.setMatrixAt(Ge++,Qe))}Pe.count=Ge,r.add(l(pe),l(Pe))}{const Q=new Di(1400,900,120,80);Q.rotateX(-Math.PI/2);const R=Q.attributes.position,fe=new Float32Array(R.count*3);for(let Z=0;Z<R.count;Z++){const oe=R.getX(Z),Te=R.getZ(Z)-450,xe=-Te,L=Math.sin(oe*.011)*.5+Math.sin(oe*.027+1.3)*.3+Math.sin(oe*.004-.7)*.6,w=Math.max(0,Math.min(1,xe/260))*(38+70*(.5+.5*L))+Math.sin(oe*.06+Te*.05)*2.5;R.setY(Z,w),R.setZ(Z,Te);const K=.75+o()*.25,ae=w>4?1:.6;fe.set([.13*K*ae+(1-ae)*.45,.24*K*ae+(1-ae)*.43,.11*K*ae+(1-ae)*.38],Z*3)}Q.setAttribute("color",new Ut(fe,3)),Q.computeVertexNormals();const se=new Me(Q,new Ce({vertexColors:!0,roughness:1}));if(se.position.set((bt.x0+bt.x1)/2,x-.3,bt.quayZ-226),se.receiveShadow=!0,r.add(se),i.TREE_GEO){const Z=s?500:1400,oe=new os(i.TREE_GEO,i.TREE_MAT,Z),Te=new Ue;let xe=0;for(let L=0;L<Z*3&&xe<Z;L++){const w=(o()-.5)*1380,K=-o()*880+450,ae=Math.round((w+700)/1400*120)+Math.round((K+450)/900*80)*121,ge=R.getY(Math.max(0,Math.min(R.count-1,ae)));if(ge<5)continue;const pe=5+o()*6;Lp.compose(Ip(se.position.x+w,se.position.y+ge-1,se.position.z+R.getZ(Math.max(0,Math.min(R.count-1,ae)))),vS,Ip(pe,pe*(.9+o()*.6),pe)),oe.setMatrixAt(xe,Lp),oe.setColorAt(xe,Te.setRGB(.16+o()*.08,.3+o()*.12,.12+o()*.05)),xe++}oe.count=xe,oe.castShadow=!1,r.add(oe)}}const v=-12,g=-56,d=52,M=18,_=3.7,I=6,A=I*_+1.2,T=g+M/2;function E(Q,R,fe){const Z=Math.round(Q*40),oe=Math.round(A*40),[Te,xe]=p(Z,oe),[L,w]=p(Z,oe),[K,ae]=p(Z,oe),ge=Ee=>oe-Ee*40;xe.fillStyle="#e8dcb9",xe.fillRect(0,0,Z,oe);for(let Ee=0;Ee<Z*oe/60;Ee++){const Pe=o()<.5?255:120;xe.fillStyle=`rgba(${Pe},${Pe},${Pe-20},0.03)`,xe.fillRect(o()*Z,o()*oe,3,3)}w.fillStyle="rgb(0,235,0)",w.fillRect(0,0,Z,oe),ae.fillStyle="#000",ae.fillRect(0,0,Z,oe);const pe=(Ee,Pe,Qe,Se)=>{const Ge=xe.createLinearGradient(0,ge(Pe+Se),0,ge(Pe));Ge.addColorStop(0,"#8ea7b8"),Ge.addColorStop(.5,"#4b6476"),Ge.addColorStop(1,"#2b3c4a"),xe.fillStyle=Ge,xe.fillRect(Ee*40,ge(Pe+Se),Qe*40,Se*40),w.fillStyle="rgb(0,18,150)",w.fillRect(Ee*40,ge(Pe+Se),Qe*40,Se*40);for(let Oe=Ee;Oe<Ee+Qe-.1;Oe+=1.3)o()<.55&&(ae.fillStyle=`rgba(255,${200+o()*40|0},${130+o()*50|0},${(.55+o()*.45).toFixed(2)})`,ae.fillRect(Oe*40,ge(Pe+Se),1.3*40,Se*40));xe.fillStyle="#d9d5cc",w.fillStyle="rgb(0,120,60)";for(let Oe=Ee;Oe<=Ee+Qe+.01;Oe+=1.3)xe.fillRect(Oe*40-2,ge(Pe+Se),4,Se*40),w.fillRect(Oe*40-2,ge(Pe+Se),4,Se*40);xe.fillRect(Ee*40,ge(Pe+Se*.72)-2,Qe*40,4)},He=R?[[1.2,R[0]-.6],[R[1]+.6,Q-1.2]]:[[1.2,Q-1.2]];fe&&(He[0][0]=5.2);for(let Ee=1;Ee<I;Ee++){const Pe=Ee*_;for(const[Qe,Se]of He)pe(Qe,Pe+.9,Se-Qe,1.9);xe.fillStyle="#6f513c",xe.fillRect(0,ge(Pe+.75),Z,.38*40),xe.fillStyle="rgba(40,28,20,0.5)",xe.fillRect(0,ge(Pe+.38),Z,3)}for(const[Ee,Pe]of He)pe(Ee,.4,Pe-Ee,2.9);if(fe){xe.fillStyle="#373c43",xe.fillRect(0,ge(A-.6),4.6*40,(A-.6-_)*40),w.fillStyle="rgb(0,90,90)",w.fillRect(0,ge(A-.6),4.6*40,(A-.6-_)*40);for(let Ee=0;Ee<4.6;Ee+=.55)xe.fillStyle="rgba(0,0,0,0.35)",xe.fillRect(Ee*40,ge(A-.6),3,(A-.6-_)*40)}return xe.fillStyle="#d6c9a6",xe.fillRect(0,0,Z,.6*40),[u(Te),u(L,!1),u(K)]}const b=[],y=([Q,R,fe])=>{const se=new Ce({map:Q,roughnessMap:R,metalnessMap:R,roughness:1,metalness:1,emissiveMap:fe,emissive:16777215,emissiveIntensity:0,envMapIntensity:1.2});return b.push(se),se},D=[d/2-4.6,d/2+4.6],N=y(E(d,D,!0)),k=y(E(d,null,!1)),H=y(E(M,null,!1)),z=new Ce({color:14866099,roughness:.85});c(new Me(new Gt(d,A,M),[H,H,z,z,N,k]),v,x+A/2,g);const U=new Ce({color:7032120,roughness:.6,metalness:.2});for(let Q=1;Q<I;Q++){const R=x+Q*_+.56;c(h(d+.6,.18,.7,U),v,R,T+.32),c(h(d+.6,.06,.5,U),v,R+2.95,T+.24);for(const fe of[-1,1])c(h(.7,.18,M+.6,U),v+fe*(d/2+.32),R,g)}const G=(()=>{const[Q,R]=p(256,512);R.fillStyle="#2c3036",R.fillRect(0,0,256,512);for(let fe=0;fe<256;fe+=16)R.fillStyle="#4a5058",R.fillRect(fe,0,6,512),R.fillStyle="rgba(0,0,0,0.45)",R.fillRect(fe+6,0,3,512);return u(Q,!0,[3,6])})(),O=9.2,ne=A+2.4;c(h(O,ne,2.2,new Ce({map:G,roughness:.5,metalness:.5})),v,x+ne/2,T+.6);const V=c(h(5.2,5.2,.3,new Ce({color:16052972,roughness:.4})),v,x+A-3.6,T+1.8),ee=new Ce({transparent:!0,roughness:.35,metalness:.25,alphaTest:.1}),ye=c(new Me(new gc(2.15,48),ee),v,V.position.y,T+1.97);ye.castShadow=!1;const W=new Ce({color:13148750,roughness:.28,metalness:.85});for(let Q=-3;Q<=3;Q++)Q!==0&&c(f(.42,.42,_-.1,W,24),v+Q*7.2,x+(_-.1)/2,T+1.6);c(h(O+4,.5,6,new Ce({color:15525590,roughness:.5})),v,x+_+.1,T+3.2);const F=(()=>{const[Q,R]=p(2048,256);return R.fillStyle="#1b2d57",R.fillRect(0,0,2048,256),R.fillStyle="#f3cf6a",R.textAlign="center",R.textBaseline="middle",R.font='900 92px "Be Vietnam Pro", Arial, sans-serif',R.fillText("CHI CỤC HẢI QUAN KHU VỰC VIII",1024,96),R.font='800 62px "Be Vietnam Pro", Arial, sans-serif',R.fillStyle="#ffffff",R.fillText("ĐỘI KIỂM SOÁT HẢI QUAN",1024,196),u(Q)})();c(h(O+4,1.3,.12,new Ce({map:F,roughness:.4,metalness:.2})),v,x+_-.45,T+6.22);for(const Q of[-1,1])c(f(.18,.18,_,W),v+Q*(O/2+1.6),x+_/2,T+5.9);const te=x+A;c(h(8,3,6,z),v-14,te+1.5,g-2);for(let Q=0;Q<6;Q++)c(h(1.6,1.2,1.1,new Ce({color:14211804,roughness:.5,metalness:.4})),v+6+Q*2.4,te+.6,g-4);c(h(d,1.1,.25,z),v,te+.55,T-.1);const ue=[];function X(Q,R,fe,se=9){c(f(.09,.12,se,new Ce({color:15265007,roughness:.25,metalness:.9}),12),R,te+se/2,fe),c(new Me(new wn(.18,12,8),W),R,te+se+.1,fe);const Z=new Di(4.5,3,24,14);Z.translate(2.25,-1.5,0);const oe=c(new Me(Z,new Ce({map:Q,side:gn,roughness:.75})),R+.1,te+se-.2,fe);ue.push({geo:Z,base:Z.attributes.position.array.slice(),mesh:oe,ph:o()*6})}const le=(()=>{const[Q,R]=p(450,300);R.fillStyle="#da251d",R.fillRect(0,0,450,300),R.fillStyle="#ffde00",R.beginPath();for(let fe=0;fe<10;fe++){const se=-Math.PI/2+fe*Math.PI/5,Z=fe%2?39:99;R.lineTo(225+Math.cos(se)*Z,156+Math.sin(se)*Z)}return R.fill(),u(Q)})(),[De,Fe]=p(450,300),at=u(De),_e=Q=>{const R=Fe.createLinearGradient(0,0,0,300);R.addColorStop(0,"#1f56b0"),R.addColorStop(1,"#173f86"),Fe.fillStyle=R,Fe.fillRect(0,0,450,300),Q&&Fe.drawImage(Q,130,22,190,190),Fe.fillStyle="#ffd64a",Fe.textAlign="center",Fe.font='900 34px "Be Vietnam Pro", Arial, sans-serif',Fe.fillText("HẢI QUAN VIỆT NAM",225,262),at.needsUpdate=!0};_e(null),X(le,v-3.2,T-1.2),X(at,v+3.2,T-1.2),mS(pS+"tex/huy-hieu-hq.png").then(Q=>{if(!Q)return;_e(Q);const[R,fe]=p(512,512);fe.drawImage(Q,0,0,512,512),ee.map=u(R),ee.needsUpdate=!0});{const Q=new Ce({color:4014664,roughness:.5,metalness:.6}),R=bt.quayZ-22;for(const[oe,Te]of[[v-40,v-6],[v+6,v+40]]){c(h(Te-oe,.6,.35,new Ce({color:13617336,roughness:.8})),(oe+Te)/2,x+.3,R);const xe=Math.round((Te-oe)/.25),L=new os(new Gt(.05,1.6,.05),Q,xe),w=new dt;for(let K=0;K<xe;K++)w.makeTranslation(oe+K*.25,x+1.4,R),L.setMatrixAt(K,w);r.add(l(L)),c(h(Te-oe,.08,.08,Q),(oe+Te)/2,x+2.2,R)}for(const oe of[-1,1])c(h(1.1,3.2,1.1,new Ce({color:5916214,roughness:.6})),v+oe*6.6,x+1.6,R);const fe=new Ce({color:3832368,roughness:.85}),se=new Ce({color:4863526,roughness:.9});for(let oe=0;oe<9;oe++){const Te=v-44+oe*11+(o()-.5)*3;if(Math.abs(Te-v)<9)continue;const xe=R+4+o()*3,L=2.6+o()*1.4;c(f(.22,.3,3.2,se,8),Te,x+1.6,xe);for(let w=0;w<4;w++){const K=L*(w?.62+o()*.2:.85),ae=w*2.1+o(),ge=c(new Me(new xc(K,3),fe),Te+(w?Math.cos(ae)*L*.55:0),x+3.4+L*.6+(w?o()*L*.5:0),xe+(w?Math.sin(ae)*L*.55:0));ge.scale.y=.82}}const Z=new Ce({color:16773583,emissive:16767370,emissiveIntensity:0});b.push({lamp:Z});for(let oe=bt.x0+30;oe<bt.x1-10;oe+=32)c(f(.09,.12,7,new Ce({color:10134443,roughness:.3,metalness:.9}),8),oe,x+3.5,bt.quayZ-3),c(h(.9,.16,.4,Z),oe+.35,x+7,bt.quayZ-3)}{const R=["#b23a2e","#1f5aa6","#2f7d4f","#d08a22","#6d6f73","#8a3d6a","#e2e2dc"].map(xe=>{const[L,w]=p(256,128);w.fillStyle=xe,w.fillRect(0,0,256,128);for(let K=0;K<256;K+=8)w.fillStyle="rgba(0,0,0,0.22)",w.fillRect(K,0,3,128),w.fillStyle="rgba(255,255,255,0.12)",w.fillRect(K+3,0,2,128);w.strokeStyle="rgba(0,0,0,0.5)",w.lineWidth=6,w.strokeRect(0,0,256,128);for(let K=0;K<40;K++)w.fillStyle=`rgba(110,60,30,${(.05+o()*.12).toFixed(2)})`,w.fillRect(o()*256,o()*128,2+o()*10,2+o()*20);return new Ce({map:u(L),roughness:.6,metalness:.3})}),fe=new Gt(12.2,2.6,2.45);for(const[xe,L,w,K,ae]of[[62,-40,4,3,3],[-200,-45,5,3,2],[-320,-60,4,4,3]])for(let ge=0;ge<w;ge++)for(let pe=0;pe<K;pe++){const He=1+Math.floor(o()*ae);for(let Ee=0;Ee<He;Ee++)c(new Me(fe,R[Math.floor(o()*R.length)]),xe+pe*12.8,x+1.3+Ee*2.6,L-ge*2.7)}const se=new Ce({color:14706204,roughness:.45,metalness:.4}),Z=new Ce({color:15330543,roughness:.5,metalness:.3}),oe=-128,Te=bt.quayZ-14;for(const[xe,L]of[[-8,-9],[8,-9],[-8,9],[8,9]])c(h(1.2,34,1.2,se),oe+xe,x+17,Te+L);for(const xe of[-8,8])c(h(1.1,1.4,70,Z),oe+xe,x+33,Te+18),c(h(1.1,1.1,20,se),oe+xe,x+12,Te);c(h(17.2,1.2,1.2,se),oe,x+33,Te-9),c(h(17.2,1.2,1.2,se),oe,x+33,Te+9),c(h(5,3.4,4,Z),oe,x+30,Te+24);for(const xe of[-8,8]){const L=new C(oe+xe,x+34,Te-9),w=new C(oe+xe,x+46,Te-2),K=new C(oe+xe,x+34,Te+50);for(const[ae,ge]of[[L,w],[w,K]]){const pe=ge.clone().sub(ae),He=f(.08,.08,pe.length(),Z,6);He.quaternion.setFromUnitVectors(new C(0,1,0),pe.normalize()),c(He,(ae.x+ge.x)/2,(ae.y+ge.y)/2,(ae.z+ge.z)/2)}}c(h(1.2,12,1.2,se),oe-8,x+40,Te-4),c(h(1.2,12,1.2,se),oe+8,x+40,Te-4)}{const Q=r;for(let se=t.length-1;se>=0;se--){const Z=t[se],oe=Z.grp.position.x+Z.ox,Te=Z.grp.position.z+Z.oz;if(oe>bt.x0-Z.R-60&&oe<bt.x1+Z.R+60&&Te<bt.quayZ+Z.R+60){const xe=Z.grp.children.find(L=>L.position.x===Z.ox&&L.position.z===Z.oz);xe&&(xe.visible=!1),t.splice(se,1)}}const R=40;for(let se=bt.x0+R;se<=bt.x1-R+.1;se+=20)t.push({grp:Q,ox:se,oz:bt.quayZ+2.9-R-3,R,land:!0});const fe=60;for(let se=bt.quayZ-fe;se>-1100;se-=40)for(const Z of[bt.x0+fe,bt.x1-fe])t.push({grp:Q,ox:Z,oz:se,R:fe,land:!0})}return new C,{group:r,update(Q,R,fe=.7){for(const Z of ue){const oe=Z.geo.attributes.position;for(let Te=0;Te<oe.count;Te++){const xe=Z.base[Te*3],L=Z.base[Te*3+1],w=xe/4.5;oe.setZ(Te,Math.sin(xe*1.6-Q*(3.2+fe*2)+Z.ph)*.32*w*(.6+fe*.5)+Math.sin(L*2.1-Q*2.3)*.08*w),oe.setY(Te,L-w*w*.25*(1.2-Math.min(1,fe)))}oe.needsUpdate=!0,Z.geo.computeVertexNormals()}const se=Math.max(0,R-.35)/.65;for(const Z of b)Z.lamp?Z.lamp.emissiveIntensity=se*6:Z.emissiveIntensity=se*1.6},dist:(Q,R)=>Math.hypot(Q-bt.x,R-bt.z)}}const Lp=new dt,vS=new mi,Ip=(i,e,t)=>new C(i,e,t);await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"','800 40px "Be Vietnam Pro"'].map(i=>document.fonts.load(i))),new Promise(i=>setTimeout(i,2500))]).catch(()=>{});const Wn=matchMedia("(pointer: coarse)").matches,St=i=>document.getElementById(i),_n=new OM({antialias:!1,powerPreference:"high-performance"});_n.setPixelRatio(Math.min(devicePixelRatio,Wn?1.5:1.75));_n.setSize(innerWidth,innerHeight);_n.toneMapping=Xu;_n.toneMappingExposure=.6;_n.shadowMap.enabled=!0;_n.shadowMap.type=Qp;document.body.prepend(_n.domElement);const cn=new F0;cn.fog=new rf(12766678,5e-4);const am=()=>innerWidth<innerHeight?62:42,Tt=new ri(am(),innerWidth/innerHeight,.3,2e4);Tt.position.set(-20,9,25);const bf=i=>{let e=i;return()=>(e=e*16807%2147483647)/2147483647};let kt=bf(12345);const ht=bf(4242),Kn=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},ls=new Mc;ls.scale.setScalar(1e4);cn.add(ls);const bo=ls.material.uniforms;bo.mieDirectionalG.value=.8;bo.skyGain={value:.3};ls.material.fragmentShader=`uniform float skyGain;
`+ls.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * skyGain, 1.0 );");const Ji=new J0(16777215,3);Ji.castShadow=!0;Ji.shadow.mapSize.set(2048,2048);Object.assign(Ji.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:200});Ji.shadow.bias=-3e-4;Ji.shadow.normalBias=.025;cn.add(Ji,Ji.target);const wf=new Oy(12572415,1915460,.4);cn.add(wf);const xS=[[18,52,.11],[38,33,.1],[-12,22,.09],[62,14.5,.08],[4,9.8,.08],[-42,6.6,.07],[82,4.4,.06],[26,3,.05]],lm=xS.map(([i,e,t])=>{const n=wi.degToRad(i);return new Xt(Math.cos(n),Math.sin(n),2*Math.PI/e,t)});function hi(i,e,t,n){let s=0;for(const o of lm){const r=o.z,a=o.w*n/r;s+=a*Math.sin(r*(o.x*i+o.y*e)-Math.sqrt(9.8*r)*t)}return s}function _S(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),s=[];for(let m=0;m<70;m++){let x=Math.round((kt()*2-1)*26),v=Math.round((kt()*2-1)*26);!x&&!v&&(x=1),s.push([x,v,1/Math.pow(Math.hypot(x,v),1.3),kt()*6.283])}const o=new Float32Array(256*256);for(let m=0;m<256;m++)for(let x=0;x<256;x++){let v=0;for(const g of s)v+=g[2]*Math.sin(6.2832*(g[0]*x+g[1]*m)/256+g[3]);o[m*256+x]=v}const r=2.2;for(let m=0;m<256;m++)for(let x=0;x<256;x++){const v=o[m*256+(x+1)%256]-o[m*256+(x-1+256)%256],g=o[(m+1)%256*256+x]-o[(m-1+256)%256*256+x];let d=-v*r,M=-g*r,_=1;const I=Math.hypot(d,M,_),A=(m*256+x)*4;n.data[A]=(d/I*.5+.5)*255,n.data[A+1]=(M/I*.5+.5)*255,n.data[A+2]=(_/I*.5+.5)*255,n.data[A+3]=255}t.putImageData(n,0,0);const a=new xn(e);a.wrapS=a.wrapT=kn;let l=1e9,c=-1e9;for(const m of o)l=Math.min(l,m),c=Math.max(c,m);const h=document.createElement("canvas");h.width=h.height=256;const f=h.getContext("2d"),u=f.createImageData(256,256);for(let m=0;m<256*256;m++){const x=(o[m]-l)/(c-l)*255;u.data.set([x,x,x,255],m*4)}f.putImageData(u,0,0);const p=new xn(h);return p.wrapS=p.wrapT=kn,{normal:a,height:p}}const Dp=_S();function MS(){const i=Wn?192:256,e=[];for(let o=.35;o<40;o+=Wn?.45:.35)e.push(o);for(let o=40;o<1e4;o*=1.05)e.push(o);const t=[0,0,0],n=[];for(const o of e)for(let r=0;r<i;r++){const a=r/i*Math.PI*2;t.push(Math.cos(a)*o,0,Math.sin(a)*o)}for(let o=0;o<i;o++)n.push(0,1+(o+1)%i,1+o);for(let o=0;o<e.length-1;o++)for(let r=0;r<i;r++){const a=1+o*i+r,l=1+o*i+(r+1)%i,c=a+i,h=l+i;n.push(a,l,c,l,h,c)}const s=new qt;return s.setAttribute("position",new xt(t,3)),s.setIndex(n),s}const Vl=48,io=new Qt({uniforms:{uTime:{value:0},uAmp:{value:.45},uW:{value:lm},uEnv:{value:null},uNorm:{value:Dp.normal},uFoamTex:{value:Dp.height},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Ue},uDeep:{value:new Ue},uFogC:{value:new Ue},uFogD:{value:0},uSSS:{value:new Ue},uFoamCol:{value:new Ue},uCrest:{value:.2},uBoat:{value:new we},uFwd:{value:new we(1,0)},uSpeed:{value:0},uTrail:{value:Array.from({length:Vl},()=>new Xt)},uTrailN:{value:0},uSpotPos:{value:new C},uSpotDir:{value:new C(1,0,0)},uSpotI:{value:0}},vertexShader:`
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
    uniform vec4 uTrail[${Vl}]; uniform int uTrailN;
    varying vec3 vP, vN; varying float vCrest;
    float sq(float x){ return x * x; }
    float halfW(float x){ if (x <= 2.5) return 2.9; float s = (x - 2.5) / 8.5; return 2.9 * pow(max(1e-4, 1. - s * s), .75); }
    // Bọt do tàu tạo ra. Vệt sau lái bám theo đường chạy đã lưu (uốn cong khi tàu cua):
    // dải trắng chân vịt + hai cánh sóng chữ V nở theo góc Kelvin ~19,5 độ (tan = 0,36).
    float wakeMask(vec2 p){
      float sp = clamp(uSpeed / 10., 0., 1.4), m = 0.;
      if (sp < 0.02) return 0.;
      vec2 d = p - uBoat;
      if (dot(d, d) < 160000.) {
        float best = 1e9, bb = 0.;
        for (int i = 0; i < ${Vl-1}; i++) {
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
      float F = 0.02 + 0.98 * pow(clamp(1. - NdV, 1e-4, 1.), 5.);
      vec3 R = reflect(-V, N); R.y = abs(R.y);
      vec3 refl = textureCube(uEnv, R).rgb;
      vec3 L = normalize(uSunDir);
      float wrap = clamp(dot(N, L) * 0.5 + 0.5, 0., 1.);
      vec3 body = uDeep * (0.55 + 0.45 * wrap);
      float toward = pow(clamp(dot(-V, normalize(vec3(L.x, 0.001, L.z))) * 0.5 + 0.5, 1e-4, 1.), 3.);
      vec3 sss = uSSS * toward * clamp(vCrest * 4. + 0.25, 0., 1.6) * fd;
      vec3 water = mix(body + sss, refl, F);
      float rl = max(dot(R, L), 0.);
      water += uSunCol * (pow(max(rl, 1e-4), 1400.) * 30. + pow(max(rl, 1e-4), 160.) * 0.5) * smoothstep(-0.03, 0.06, L.y);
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
    }`}),Sc=new Me(MS(),io);Sc.frustumCulled=!1;cn.add(Sc);const bc=new Qt({uniforms:{uTime:{value:0},uCover:{value:.52},uSun:{value:new C(0,1,0)},uLit:{value:new Ue},uShade:{value:new Ue}},side:Xn,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
      vec3 col = mix(uShade, uLit, shade) + uLit * pow(max(mu, 1e-4), 10.) * (1. - dens) * 1.8;
      gl_FragColor = vec4(col, dens * smoothstep(0.004, 0.14, d.y) * 0.97);
    }`}),so=new Me(new wn(4e3,48,24),bc);so.frustumCulled=!1;so.renderOrder=-2;cn.add(so);const yS=new wu(_n),Np=new F0,Nu=new P0(256,{type:Si}),SS=new R0(1,3e4,Nu);let Th=null;function cm(){ls.position.set(0,0,0),so.position.set(0,0,0),Np.add(ls,so),SS.update(_n,Np),cn.add(ls,so);const i=yS.fromCubemap(Nu.texture);Th&&Th.dispose(),Th=i,cn.environment=i.texture,io.uniforms.uEnv.value=Nu.texture}const ui=-11,wc=11,rs=wc-ui,Zl=-1.3,hm=2.8,bi=i=>{if(i<=2.5)return 2.9-(i<-9?(-9-i)/2*.12:0);const e=(i-2.5)/(wc-2.5);return 2.9*Math.pow(Math.max(0,1-e*e),.75)},bn=i=>1.45+1.25*Math.pow((i-ui)/rs,3.2),bS=i=>i>4?-1.15+1.45*Math.pow((i-4)/7,2):-1.15+(i<-8?.35*((-8-i)/3):0),Tl=.55,Jl=(i,e,t)=>{const n=Math.max(bi(i),.03),s=bn(i),o=bS(i),r=Kn(-1,10.5,i),a=Math.min(.1+1.15*r*r,s-.3),l=n*(.9-.1*r);if(e<=Tl){const h=e/Tl;return[s+(a-s)*h,t*(l+(n*1.02-l)*Math.pow(1-h,1.2+1.6*r))]}const c=(e-Tl)/(1-Tl);return[a+(o-a)*(.82*c+.18*c*c),t*l*(1-Math.pow(c,1.12))]};function wS(i){const n=document.createElement("canvas");n.width=3072,n.height=576;const s=n.getContext("2d"),o=M=>(i>0?(M-ui)/rs:1-(M-ui)/rs)*3072,r=M=>(1-(M-Zl)/(hm-Zl))*576,a=3072/rs,l=ht,c=s.createLinearGradient(0,0,0,576);c.addColorStop(0,"#f7f8f9"),c.addColorStop(.7,"#e9edf0"),c.addColorStop(1,"#d9dfe4"),s.fillStyle=c,s.fillRect(0,0,3072,576),s.fillStyle="#8e2420",s.fillRect(0,r(-.02),3072,576),s.fillStyle="#0f2552",s.fillRect(0,r(.32),3072,r(-.02)-r(.32)),s.fillStyle="#e9edf0",s.fillRect(0,r(.36),3072,r(.32)-r(.36)),s.strokeStyle="#0f2552",s.lineWidth=10,s.beginPath();for(let M=ui;M<=wc;M+=.1){const _=o(M),I=r(bn(M)-.06);M===ui?s.moveTo(_,I):s.lineTo(_,I)}s.stroke();const h=(M,_,I)=>{const T=bn(M)-.14;s.fillStyle=I,s.beginPath(),s.moveTo(o(M),r(.36)),s.lineTo(o(M+_),r(.36)),s.lineTo(o(M+_-1.15),r(T)),s.lineTo(o(M-1.15),r(T)),s.closePath(),s.fill()};h(4.05,1.25,"#0f2552"),h(5.45,.16,"#f2b705"),h(5.75,.5,"#1c5fae");const f=o(3.6),u=r(.95),p=.34*a;s.fillStyle="#e0b43a",s.beginPath(),s.arc(f,u,p,0,7),s.fill(),s.fillStyle="#b71c1c",s.beginPath(),s.arc(f,u,p*.8,0,7),s.fill(),s.fillStyle="#ffd54a",s.beginPath();for(let M=0;M<10;M++){const _=-Math.PI/2+M*Math.PI/5,I=M%2?p*.25:p*.6;s.lineTo(f+Math.cos(_)*I,u+Math.sin(_)*I)}s.closePath(),s.fill(),s.fillStyle="rgba(20,28,40,0.85)";for(let M=-9.6;M<3;M+=2.2){const _=bn(M)-.3;s.beginPath(),s.roundRect(o(M)-.2*a,r(_+.07),.4*a,.14*a,6),s.fill()}{const M=o(9.25),_=r(bn(9.25)-.45);s.beginPath(),s.ellipse(M,_,.2*a,.15*a,0,0,7),s.fill(),s.strokeStyle="#8a96a3",s.lineWidth=7,s.stroke()}const m=s.createLinearGradient(0,r(.9),0,r(.36));m.addColorStop(0,"rgba(90,80,60,0)"),m.addColorStop(1,"rgba(90,82,60,0.22)"),s.fillStyle=m,s.fillRect(0,r(.9),3072,r(.36)-r(.9));for(let M=0;M<70;M++){const _=ui+.5+l()*(rs-1.5),I=r(bn(_)-.12),A=(.25+l()*.9)*a,T=1+l()*2.5,E=s.createLinearGradient(0,I,0,I+A);E.addColorStop(0,`rgba(${120+l()*40|0},${70+l()*20|0},40,${(.08+l()*.14).toFixed(2)})`),E.addColorStop(1,"rgba(120,70,40,0)"),s.fillStyle=E,s.fillRect(o(_),I,T,A)}for(let M=0;M<1800;M++)s.fillStyle=`rgba(${l()<.5?"255,255,255":"40,50,60"},${(.01+l()*.02).toFixed(3)})`,s.fillRect(l()*3072,l()*576,4+l()*30,2+l()*12);const x=o(8.2),v=r(bn(8.2)-.55);s.fillStyle="#0f2552",s.font=`900 ${.3*a}px "Be Vietnam Pro", Arial, Helvetica, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("HQ 14-01-09",x,v+2);const g=(M,_,I,A,T)=>{s.font=`bold ${A}px "Arial Black", Arial, Helvetica, sans-serif`;const E=[...M].map(y=>s.measureText(y).width+T);let b=_-E.reduce((y,D)=>y+D,0)/2;s.textAlign="left",[...M].forEach((y,D)=>{s.fillText(y,b,I),b+=E[D]})};s.fillStyle="#0f2552",g("HẢI QUAN VIỆT NAM",o(-4.6),r(1.12),.46*a,.16*a),s.fillStyle="#1c5fae",g("VIETNAM CUSTOMS",o(-4.6),r(.64),.27*a,.11*a);const d=new xn(n);return d.colorSpace=Wt,d.anisotropy=_n.capabilities.getMaxAnisotropy(),d}const TS=(()=>{const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d"),s=n.createImageData(256,128),o=new Float32Array(256*128),r=[];for(let l=0;l<18;l++)r.push([Math.round((kt()*2-1)*3)||1,Math.round((kt()*2-1)*2),kt()*6.28,.3+kt()*.7]);for(let l=0;l<128;l++)for(let c=0;c<256;c++){let h=0;for(const f of r)h+=f[3]*Math.sin(6.2832*(f[0]*c/256+f[1]*l/128)+f[2]);(c<2||c>253)&&(h-=3.5),l<2&&(h-=3.5),o[l*256+c]=h}for(let l=0;l<128;l++)for(let c=0;c<256;c++){const h=o[l*256+(c+1)%256]-o[l*256+(c-1+256)%256],f=o[(l+1)%128*256+c]-o[(l-1+128)%128*256+c],u=-h*.5,p=-f*.5,m=Math.hypot(u,p,1),x=(l*256+c)*4;s.data.set([(u/m*.5+.5)*255,(p/m*.5+.5)*255,(1/m*.5+.5)*255,255],x)}n.putImageData(s,0,0);const a=new xn(t);return a.wrapS=a.wrapT=kn,a.repeat.set(6,2.2),a})(),Ls=(()=>{const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let n=0;n<900;n++){const s=90+kt()*140|0;e.fillStyle=`rgba(${s},${s},${s},0.25)`,e.beginPath(),e.arc(kt()*256,kt()*256,2+kt()*14,0,7),e.fill()}const t=new xn(i);return t.wrapS=t.wrapT=kn,t.repeat.set(.35,.35),t})(),ze={frame:new Ce({color:2372170,roughness:.4,metalness:.3}),blue:new dn({color:15856629,roughness:.42,roughnessMap:Ls,metalness:.05,clearcoat:.6,clearcoatRoughness:.16}),white:new dn({color:15659507,roughness:.5,roughnessMap:Ls,clearcoat:.5,clearcoatRoughness:.2}),navy:new dn({color:858684,roughness:.35,metalness:.15,clearcoat:.7,clearcoatRoughness:.12}),deck:new Ce({color:7307128,roughness:.9,roughnessMap:Ls}),steel:new Ce({color:13226972,roughness:.25,metalness:1}),railBlue:new Ce({color:14278886,roughness:.28,metalness:.75}),black:new Ce({color:1316893,roughness:.7}),roof:new dn({color:992594,roughness:.45,clearcoat:.5,clearcoatRoughness:.2}),rubber:new Ce({color:1053205,roughness:.9}),glass:new dn({color:659995,roughness:.03,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16761466,emissiveIntensity:0}),win:new dn({color:726046,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16764810,emissiveIntensity:0}),orange:new dn({color:16734751,roughness:.35,clearcoat:.6})},sn=new yt;sn.rotation.order="YXZ";cn.add(sn);const fn=i=>(i.castShadow=i.receiveShadow=!0,i),Ke=(i,e=0,t=0,n=0,s=sn)=>(i.position.set(e,t,n),s.add(i),fn(i)),vt=(i,e,t,n)=>new Me(new Gt(i,e,t),n),jt=(i,e,t,n,s=12)=>new Me(new vn(i,e,t,s),n);function um(i){const n=[],s=[],o=[];for(let c=0;c<=140;c++){const h=ui+rs*c/140;for(let f=0;f<=20;f++){const[u,p]=Jl(h,f/20,i);n.push(h,u,p),s.push(i>0?(h-ui)/rs:1-(h-ui)/rs,(u-Zl)/(hm-Zl))}}for(let c=0;c<140;c++)for(let h=0;h<20;h++){const f=c*21+h,u=f+20+1,p=f+1,m=u+1;i>0?o.push(f,p,u,p,m,u):o.push(f,u,p,p,u,m)}const r=new qt;r.setAttribute("position",new xt(n,3)),r.setAttribute("uv",new xt(s,2)),r.setIndex(o);const a=tm(r,.45),l=new dn({map:wS(i),normalMap:TS,normalScale:new we(.35,.35),roughness:.42,roughnessMap:Ls,metalness:.1,clearcoat:.6,clearcoatRoughness:.15});return Ke(new Me(a,l))}um(1);um(-1);const fm=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,512,512);for(let s=0;s<26e3;s++){const o=180+ht()*75|0;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(ht()*512,ht()*512,1.5,1.5)}t.fillStyle="rgba(40,40,40,0.35)",t.fillRect(0,0,512,3),t.fillRect(0,0,3,512);for(let s=0;s<40;s++)t.fillStyle=`rgba(70,60,50,${(.04+ht()*.06).toFixed(2)})`,t.beginPath(),t.arc(ht()*512,ht()*512,10+ht()*50,0,7),t.fill();const n=new xn(e);return n.colorSpace=Wt,n.wrapS=n.wrapT=kn,n.anisotropy=8,n})();ze.deck.map=fm;ze.deck.bumpMap=fm;ze.deck.bumpScale=1.5;{const i=[],e=[],t=[];for(let r=0;r<=140;r++){const a=ui+rs*r/140,l=bi(a)*1.03,c=bn(a)-.03;i.push(a,c,-l,a,c,l),e.push(a/2.2,-l/2.2,a/2.2,l/2.2)}for(let r=0;r<140;r++){const a=r*2;t.push(a,a+1,a+2,a+1,a+3,a+2)}const s=new qt;s.setAttribute("position",new xt(i,3)),s.setAttribute("uv",new xt(e,2)),s.setIndex(t),s.computeVertexNormals(),Ke(new Me(s,ze.deck));const o=new Ce({color:15249946,roughness:.6});for(const r of[1,-1]){const a=[];for(let c=-10.5;c<=2.6;c+=.5)a.push(new C(c,bn(c)-.012,r*bi(c)*.84));const l=Ke(new Me(new Ui(new Zi(a),60,.05,3),o));l.scale.y=1,l.castShadow=!1}}{const i=ui,e=[];for(let n=0;n<=16;n++){const[s,o]=Jl(i,n/16,1);e.push(new we(o*1.01,s))}for(let n=16;n>=0;n--){const[s,o]=Jl(i,n/16,-1);e.push(new we(o*1.01,s))}const t=new Me(new Ea(new Ps(e)),ze.white.clone());t.material.side=gn,t.rotation.y=Math.PI/2,Ke(t,i,0,0)}for(const i of[1,-1]){const e=[];for(let t=-10.95;t<=10.4;t+=.3){const[n,s]=Jl(t,.05,i);e.push(new C(t,n,s+i*.03))}Ke(new Me(new Ui(new Zi(e),220,.06,8),ze.navy))}const oo=2.4,Up=i=>.95*Kn(oo,oo+1.6,i),El=(i,e)=>{const t=bi(i)*1.02;return t+e*.16*Kn(oo,9,i)*Math.min(1,t/.6)};{const i=ze.white.clone();i.side=gn;for(const e of[1,-1]){const t=[],n=[],o=[];for(let c=0;c<=70;c++){const h=oo+(wc-.02-oo)*c/70,f=Up(h),u=bn(h)-.03;t.push(h,u,e*bi(h)*1.02,h,u+f,e*El(h,f)),o.push(new C(h,u+f,e*El(h,f)))}for(let c=0;c<70;c++){const h=c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}const r=new qt;r.setAttribute("position",new xt(t,3)),r.setIndex(n),r.computeVertexNormals(),Ke(new Me(r,i)),Ke(new Me(new Ui(new Zi(o),120,.055,8),ze.navy));for(let c=oo+1.2;c<10;c+=.9){const h=Up(c),f=Ke(vt(.06,h,.1,ze.white),c,bn(c)+h/2,e*(El(c,h/2)-.07));f.rotation.x=-e*.16}const a=8.6,l=Ke(new Me(new Ds(.16,.045,8,20),ze.steel),a,bn(a)+.55,e*(El(a,.55)+.01));l.scale.set(1.5,1,1),l.rotation.x=-e*.16}}{for(const s of[1,-1]){const o=[];for(let r=-10.75;r<=oo+1.6;r+=.4)o.push(new C(r,bn(r)+.95,s*bi(r)*1));Ke(new Me(new Ui(new Zi(o),140,.035,8),ze.railBlue));for(const r of[.36,.68])Ke(new Me(new Ui(new Zi(o.map(a=>a.clone().setY(a.y-.95*r))),140,.018,6),ze.railBlue))}for(const s of[1,-1]){const o=s*bi(-10.75)*1,r=s*.7,a=bn(-10.75);for(const l of[1,.64,.32]){const c=Ke(jt(l===1?.035:.018,l===1?.035:.018,Math.abs(o-r),ze.railBlue,8),-10.75,a+.95*l,(o+r)/2);c.rotation.x=Math.PI/2}Ke(jt(.03,.03,.95,ze.railBlue,6),-10.75,a+.95/2,r)}const e=new os(new vn(.028,.034,.95,8),ze.railBlue,40);let t=0;const n=new dt;for(const s of[1,-1])for(let o=-10.75;o<=oo+1.5;o+=.8)n.makeTranslation(o,bn(o)+.95/2,s*bi(o)*1),e.setMatrixAt(t++,n);e.count=t,Ke(e)}function Tc(i,e,t,n=.07,s=0,o=0){const r=new Ps(i.map(l=>new we(l[0],l[1]))),a=new yr(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:4});if(a.translate(0,0,-(e-2*n)/2),o){const l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)*(1-o*(l.getY(c)-s)));a.computeVertexNormals()}return Ke(new Me(a,t))}const oi={y0:1.35,half:2.2,tum:.04},Aa={y0:3.3,half:1.9,tum:.05},as=(i,e)=>i.half*(1-i.tum*(e-i.y0));Tc([[-6.6,1.35],[2.8,1.35],[2.1,3.3],[-6.6,3.3]],4.4,ze.blue,.07,oi.y0,oi.tum);Tc([[-3.6,3.3],[2,3.3],[1.2,4.7],[-3.6,4.7]],3.8,ze.blue,.07,Aa.y0,Aa.tum);Tc([[-3.7,4.7],[1.3,4.7],[1.25,4.82],[-3.7,4.82]],2*as(Aa,4.7)+.1,ze.navy,.03);Ke(vt(.75,.05,2*as(Aa,4.7)+.2,ze.navy),1.5,4.76,0).rotation.z=-.14;Tc([[-6.65,3.3],[2.12,3.3],[2.08,3.38],[-6.65,3.38]],2*as(oi,3.3)+.08,ze.navy,.025);for(const i of[1,-1]){const e=-i*Math.atan(oi.tum*oi.half);Ke(vt(9.25,.16,.02,ze.navy),-1.95,1.66,i*(as(oi,1.66)+.075)).rotation.x=e,Ke(vt(9.25,.04,.02,new Ce({color:15906565,roughness:.4})),-1.95,1.52,i*(as(oi,1.52)+.075)).rotation.x=e}const ES=(()=>{const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fb4c4"),t.addColorStop(.35,"#3d5466"),t.addColorStop(1,"#0c151d"),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(30,0),e.lineTo(62,0),e.lineTo(28,128),e.lineTo(-4,128),e.fill(),e.fillStyle="rgba(255,255,255,0.1)",e.beginPath(),e.moveTo(76,0),e.lineTo(86,0),e.lineTo(52,128),e.lineTo(42,128),e.fill();const n=new xn(i);return n.colorSpace=Wt,n})();for(const i of[ze.glass,ze.win])i.map=ES,i.color.set(12109004);ze.buoy=(()=>{const i=document.createElement("canvas");i.width=256,i.height=8;const e=i.getContext("2d");for(let n=0;n<8;n++)e.fillStyle=n%2?"#f4f4f0":"#ff5a1f",e.fillRect(n*32,0,32,8);const t=new xn(i);return t.colorSpace=Wt,new dn({map:t,roughness:.4,clearcoat:.5})})();function Eh(i,e,t,n,s,o,r){const a=Ke(vt(i,e,.04,r),t,n,s*(as(o,n)+.03));return a.rotation.x=-s*Math.atan(o.tum*o.half),a}{const i=Math.atan2(.8,1.4),e=new we(1.4,.8).normalize(),t=.55,n=2-.8*t+e.x*.09,s=3.3+1.4*t+e.y*.09;for(let c=0;c<5;c++){const h=-1.36+c*.68;Ke(vt(.04,.66,.6,ze.glass),n,s,h).rotation.z=i,Ke(vt(.015,.5,.025,ze.black),n+e.x*.03,s+e.y*.03,h-.12).rotation.set(.5,0,i)}const o=Math.atan2(.7,1.95),r=new we(1.95,.7).normalize(),a=2.8-.7*.62+r.x*.09,l=1.35+1.95*.62+r.y*.09;for(let c=0;c<4;c++)Ke(vt(.04,.42,.5,ze.win),a,l,-1.2+c*.8).rotation.z=o}for(const i of[1,-1]){for(let r=0;r<5;r++)Eh(.7,.5,-5.6+r*1.15,2.6,i,oi,ze.win);Eh(.75,1.45,1.25,2.1,i,oi,ze.white),Ke(vt(.05,.16,.05,ze.steel),.95,2.15,i*(as(oi,2.15)+.06));for(let r=0;r<4;r++)Eh(.72,.55,-2.9+r*.95,4.08,i,Aa,ze.glass);const e=-i*Math.atan(oi.tum*oi.half),t=Ke(jt(.13,.13,.03,ze.win,20),1.25,2.45,i*(as(oi,2.45)+.06));t.rotation.x=Math.PI/2+e;const n=Ke(new Me(new Ds(.135,.025,8,24),ze.steel),1.25,2.45,i*(as(oi,2.45)+.07));n.rotation.x=e;const s=Ke(new Me(new Ds(.3,.075,10,28),ze.buoy),-.35,2.55,i*(as(oi,2.55)+.08));s.rotation.x=e;const o=Ke(new Me(new us(.32,.9,6,18),ze.white),-7.6,1.95,i*2.2);o.rotation.z=Math.PI/2;for(const r of[-.38,0,.38])Ke(jt(.335,.335,.05,ze.navy,18),-7.6+r,1.95,i*2.2).rotation.z=Math.PI/2;for(const r of[-.35,.35])Ke(vt(.08,.3,.6,ze.frame),-7.6+r,1.6,i*2.2);for(const r of[-9.9,-4.6])Ke(new Me(new Ds(.3,.075,10,28),ze.buoy),r,bn(r)+.55,i*(bi(r)+.09))}for(const i of[...sn.children]){if(i.material!==ze.glass&&i.material!==ze.win||i.geometry.type!=="BoxGeometry")continue;const e=i.geometry.parameters,t=[e.width,e.height,e.depth],n=t.indexOf(Math.min(...t)),s=new Me(new Gt(...t.map((o,r)=>r===n?o*.5:o+.09)),ze.frame);s.position.copy(i.position),s.rotation.copy(i.rotation),sn.add(fn(s))}for(const i of[.95,1.45])Ke(jt(.025,.025,2,ze.steel,8),-6.75,2.35,i);for(let i=1.6;i<3.3;i+=.28)Ke(jt(.018,.018,.5,ze.steel,6),-6.75,i,1.2).rotation.x=Math.PI/2;Ke(vt(3.4,.06,3.5,ze.roof),-.8,6.15,0);for(const[i,e]of[[-2.4,1.6],[-2.4,-1.6],[.8,1.6],[.8,-1.6]])Ke(jt(.04,.04,1.33,ze.steel,8),i,5.48,e);{const i=[[-3.4,1.65],[1.1,1.65],[1.1,-1.65],[-3.4,-1.65],[-3.4,1.65]].map(([e,t])=>new C(e,5.6,t));Ke(new Me(new Ui(new Zi(i,!1,"catmullrom",.01),80,.03,6),ze.railBlue))}function ro(i,e,t,n,s=sn){const o=new C().subVectors(e,i),r=jt(t,t,o.length(),n,10);return r.quaternion.setFromUnitVectors(new C(0,1,0),o.normalize()),Ke(r,(i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2,s)}const zn=(i,e,t)=>new C(i,e,t),Ns=i=>-.75-.25*(i-4.82)/4.55;ro(zn(-.75,4.82,0),zn(-1,9.37,0),.085,ze.white);Ke(jt(.12,.14,.12,ze.white,14),-.75,4.88,0);for(const i of[1,-1])ro(zn(-2.35,6.18,i*1.05),zn(Ns(8)-.04,8,i*.08),.055,ze.white),ro(zn(-2,6.9,i*.83),zn(Ns(6.9)-.05,6.9,0),.028,ze.white),Ke(vt(.22,.05,.22,ze.white),-2.35,6.2,i*1.05);Ke(vt(1.15,.05,1.05,ze.frame),.42,7.02,0);ro(zn(Ns(6.55),6.55,0),zn(.85,7,0),.035,ze.white);for(const i of[1,-1])ro(zn(Ns(7),7,i*.05),zn(.4,7,i*.5),.03,ze.white);{const i=[[-.12,.5],[.97,.5],[.97,-.5],[-.12,-.5]].map(([e,t])=>zn(e,7.42,t));Ke(new Me(new Ui(new Zi([...i,i[0]],!1,"catmullrom",.01),60,.02,6),ze.railBlue));for(const e of i)Ke(jt(.018,.018,.4,ze.railBlue,6),e.x,7.22,e.z)}Ke(vt(.42,.3,.36,ze.white),.45,7.2,0);Ke(jt(.09,.12,.16,ze.frame,12),.45,7.42,0);const Dr=new yt;Dr.position.set(.45,7.56,0);sn.add(Dr);Ke(vt(.14,.22,2.3,ze.white),0,.02,0,Dr);Ke(vt(.03,.18,2.24,ze.navy),.08,.02,0,Dr);Ke(vt(.2,.06,.3,ze.white),-.02,-.12,0,Dr);Ke(vt(.12,.1,2.7,ze.white),Ns(8.3)-.02,8.3,0);for(const i of[1,-1])Ke(vt(.14,.2,.14,ze.black),Ns(8.3)-.02,8.18,i*1.25),Ke(jt(.012,.025,1.8,ze.white,6),Ns(8.3)-.02,9.25,i*1.3),Ke(new Me(new wn(.13,16,10,0,Math.PI*2,0,Math.PI/2),ze.white),Ns(8.3)-.02,8.36,i*.65),Ke(jt(.17,.2,.36,ze.steel,16),.9,5.05,i*1.25).rotation.z=Math.PI/2,Ke(jt(.21,.21,.04,ze.glass,16),1.09,5.05,i*1.25).rotation.z=Math.PI/2,Ke(jt(.015,.03,4,ze.white,6),-3.3,6.8,i*1.55).rotation.z=.12;Ke(new Me(new wn(.48,24,16),ze.white),-3,5.35,1.05);Ke(jt(.22,.26,.5,ze.white,14),-3,5,1.05);Ke(new Me(new Io(.1,.4,14,1,!0),ze.steel),Ns(8.7)+.2,8.7,0).rotation.z=-Math.PI/2;Ke(jt(.04,.04,1.1,ze.white,8),-1.4,7.35,0).rotation.z=Math.PI/2;Ke(vt(.9,.45,.7,ze.white),-5.4,3.6,.9);Ke(vt(.86,.04,.66,ze.frame),-5.4,3.83,.9);for(const[i,e]of[[-5.6,-1],[-4.6,-1.2]])Ke(jt(.12,.12,.5,ze.white,12),i,3.62,e),Ke(new Me(new Ds(.12,.04,8,14,Math.PI),ze.white),i+.12,3.87,e).rotation.y=0;Ke(vt(3.6,.06,5.2,ze.roof),-8.7,3.55,0);for(const[i,e]of[[-10.3,2.4],[-10.3,-2.4],[-7.1,2.4],[-7.1,-2.4]])Ke(jt(.04,.04,2.1,ze.steel,8),i,2.5,e);{const i=new yt;i.position.set(-9,1.95,0),sn.add(i);const e=new dn({color:16734751,roughness:.55,clearcoat:.3}),t=[];for(let n=0;n<=40;n++){const s=n/40*Math.PI*2,o=Math.cos(s);t.push(zn(o>0?1.35*Math.pow(o,.6):1.25*o,0,.62*Math.sin(s)))}Ke(new Me(new Ui(new Zi(t,!0),80,.22,14,!0),e),0,0,0,i),Ke(vt(2.3,.08,.95,ze.white),-.05,-.16,0,i),Ke(vt(.4,.35,.35,ze.white),.1,.05,0,i),Ke(vt(.04,.2,.3,ze.glass),.32,.27,0,i).rotation.z=-.4,Ke(vt(.3,.42,.2,ze.black),-1.32,.12,0,i);for(const n of[-.45,.45])Ke(vt(.25,.28,.1,ze.frame),0,-.35,n,i);ro(zn(-6.9,bn(-6.9),-1.9),zn(-6.9,3.2,-1.9),.07,ze.white),ro(zn(-6.9,3.2,-1.9),zn(-8.9,3.3,-.2),.055,ze.white),ro(zn(-8.9,3.3,-.2),zn(-8.9,2.25,-.05),.008,ze.black)}for(const i of[1,-1])for(const e of[-9.8,8.4])Ke(jt(.1,.12,.35,ze.black),e,bn(e)+.17,i*bi(e)*.7);Ke(vt(.6,.35,.8,ze.black),9.3,bn(9.3)+.17,0);const Ys={vest:new Ce({color:16742938,roughness:.6}),camo:new Ce({color:4870710,roughness:.9}),skin:new Ce({color:13145204,roughness:.7}),cap:new Ce({color:4015152,roughness:.9})};function Ah(i,e,t,n){const s=new yt,o=(c,h,f,u,p,m,x=0)=>{const v=new Me(new us(c,h,4,10),f);return v.position.set(u,p,m),v.rotation.z=x,s.add(fn(v)),v};o(.085,.62,Ys.camo,0,.42,.11),o(.085,.62,Ys.camo,0,.42,-.11),o(.2,.42,Ys.vest,0,1.12,0);for(const c of[1,-1])n?o(.062,.42,Ys.camo,.2,1.42,c*.2,-1.25):o(.062,.5,Ys.camo,0,1.05,c*.27,.06*c);const r=new Me(new wn(.115,16,12),Ys.skin);r.position.set(0,1.56,0),s.add(fn(r));const a=new Me(new vn(.125,.13,.09,16),Ys.cap);a.position.set(0,1.67,0),s.add(fn(a));const l=new Me(new Gt(.15,.015,.2),Ys.cap);if(l.position.set(.13,1.63,0),s.add(l),n){const c=new Me(new Gt(.12,.08,.18),ze.black);c.position.set(.17,1.55,0),s.add(c)}return s.position.set(i,bn(i)-.02,e),s.rotation.y=t,sn.add(s),s}const AS=[Ah(7.4,.75,.25,!0),Ah(6.6,-.4,-.12,!0),Ah(5.6,1,.5,!1)],Ra=new Di(1.5,1,20,10);Ra.translate(-.75,-.5,0);const Fp=Ra.attributes.position.array.slice();{const i=document.createElement("canvas");i.width=300,i.height=200;const e=i.getContext("2d");e.fillStyle="#da251d",e.fillRect(0,0,300,200),e.fillStyle="#ffde00",e.beginPath();for(let n=0;n<10;n++){const s=-Math.PI/2+n*Math.PI/5,o=n%2?26:66;e.lineTo(150+Math.cos(s)*o,104+Math.sin(s)*o)}e.fill();const t=new xn(i);t.colorSpace=Wt,Ke(new Me(Ra,new Ce({map:t,side:gn,roughness:.7})),-1.95,7.4,0)}const RS=sn.children.slice(),dm=[],Ec=(i,e,t,n)=>{const s=new Me(new wn(.09,12,8),new Pn({color:i}));s.position.set(e,t,n),sn.add(s),dm.push({m:s,base:new Ue(i)})};Ec(2293589,1.15,4.5,2);Ec(16720418,1.15,4.5,-2);Ec(16777215,-.9,9.45,0);Ec(16777215,ui-.02,2,0);const Tf=new Na(3407718,0,6);Tf.position.set(1.4,4.5,2.2);sn.add(Tf);const Ef=new Na(16724787,0,6);Ef.position.set(1.4,4.5,-2.2);sn.add(Ef);const lo=new Z0(16773590,0,90,.22,.6,1.2);lo.position.set(1.1,5.05,1.25);lo.target.position.set(40,-2,3);sn.add(lo,lo.target);const pm=new Io(5.5,48,32,1,!0);pm.translate(0,-24,0);const CS=new Qt({uniforms:{uOp:{value:0}},transparent:!0,depthWrite:!1,blending:yi,side:gn,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(max(abs(dot(n,normalize(-mv.xyz))),1e-4),2.5); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(max(vUv.y,1e-4),2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }"}),Af=new Me(pm,CS);Af.position.copy(lo.position);Af.quaternion.setFromUnitVectors(new C(0,-1,0),new C(39,-7,2).normalize());const gs=2600,Ci=new Float32Array(gs*3),Uu=new Float32Array(gs),mm=new Float32Array(gs),qi=new Float32Array(gs*3),or=new Float32Array(gs),Ql=new Float32Array(gs),Rf=new Float32Array(gs);let ur=0;const To=new qt;To.setAttribute("position",new Ut(Ci,3).setUsage(On));To.setAttribute("aAlpha",new Ut(Uu,1).setUsage(On));To.setAttribute("aSize",new Ut(mm,1).setUsage(On));const ec=new Qt({uniforms:{uScale:{value:500},uCol:{value:new Ue(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`}),Cf=new Cr(To,ec);Cf.frustumCulled=!1;cn.add(Cf);const Sn=new C,Al=new C,Pf=new C;function Rl(i,e,t,n,s,o,r,a,l){const c=ur;ur=(ur+1)%gs,Sn.set(i,e,t),sn.localToWorld(Sn),Al.set(n,s,o).applyQuaternion(sn.quaternion).addScaledVector(Pf,l),Ci.set([Sn.x,Sn.y,Sn.z],c*3),qi.set([Al.x,Al.y,Al.z],c*3),or[c]=0,Ql[c]=r,Rf[c]=a}for(const i of[-1.25,1.25])Ke(jt(.16,.19,1,ze.navy,14),-5.9,3.8,i),Ke(jt(.17,.17,.08,ze.black,14),-5.9,4.32,i);const co=420,ma=new Float32Array(co*3),Mo=new Float32Array(co*3),ia=new Float32Array(co),Fu=new Float32Array(co).fill(1),zu=new Float32Array(co),Lf=new Float32Array(co);let Rh=0;const Eo=new qt;Eo.setAttribute("position",new Ut(ma,3).setUsage(On));Eo.setAttribute("aAlpha",new Ut(zu,1).setUsage(On));Eo.setAttribute("aSize",new Ut(Lf,1).setUsage(On));const If=new Qt({uniforms:{uScale:{value:500},uCol:{value:new Ue(.5,.5,.5)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=smoothstep(.5,.1,d*puff)*vA; if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`}),Df=new Cr(Eo,If);Df.frustumCulled=!1;cn.add(Df);function zp(i,e,t,n){const s=Rh;Rh=(Rh+1)%co,Sn.set(i,e,t),sn.localToWorld(Sn),ma.set([Sn.x,Sn.y,Sn.z],s*3),Mo.set([(Math.random()-.5)*.4,1.2+Math.random()*1.2,(Math.random()-.5)*.4],s*3),ia[s]=0,Fu[s]=2.5+Math.random()*2.5+n*1.5,Lf[s]=.5}function PS(i,e){let t=(5+e*26)*i;for(;t>0;)(t>=1||Math.random()<t)&&(zp(-5.9,4.45,-1.25,e),zp(-5.9,4.45,1.25,e)),t-=1;for(let n=0;n<co;n++){if(ia[n]>=Fu[n]){zu[n]=0;continue}ia[n]+=i;const s=n*3,o=ia[n]/Fu[n];Mo[s+1]*=Math.exp(-i*.6),Mo[s]+=.35*i,Mo[s+2]+=.2*i,ma[s]+=Mo[s]*i,ma[s+1]+=Mo[s+1]*i,ma[s+2]+=Mo[s+2]*i,zu[n]=Math.min(1,ia[n]*5)*Math.pow(1-o,1.6)*(.16+.2*e),Lf[n]=.6+o*(3.2+e*2.5)}Eo.attributes.position.needsUpdate=Eo.attributes.aAlpha.needsUpdate=Eo.attributes.aSize.needsUpdate=!0}const LS=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,62,128,4);const n=new xn(i);return n.colorSpace=Wt,n})(),gm=i=>{const e=new dc(new Ia({map:LS,color:i,blending:yi,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return e.scale.setScalar(2.4),e},En=(i,e,t)=>{const n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function Cl(i,e,t){const n=Math.floor(i),s=Math.floor(e),o=Math.floor(t),r=i-n,a=e-s,l=t-o,c=r*r*(3-2*r),h=a*a*(3-2*a),f=l*l*(3-2*l),u=(m,x,v)=>m+(x-m)*v,p=(m,x,v)=>En(n+m,s+x,o+v);return u(u(u(p(0,0,0),p(1,0,0),c),u(p(0,1,0),p(1,1,0),c),h),u(u(p(0,0,1),p(1,0,1),c),u(p(0,1,1),p(1,1,1),c),h),f)}const ts=(i,e,t)=>Cl(i,e,t)*.5+Cl(i*2.1,e*2.1,t*2.1)*.25+Cl(i*4.3,e*4.3,t*4.3)*.125+Cl(i*8.7,e*8.7,t*8.7)*.0625,Op=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#cfc9bb",t.fillRect(0,0,512,512);for(let s=0;s<700;s++){const o=150+ht()*90|0;t.fillStyle=`rgba(${o},${o-4},${o-12},0.18)`,t.beginPath(),t.arc(ht()*512,ht()*512,3+ht()*22,0,7),t.fill()}for(let s=0;s<26;s++){const o=ht()*512;t.fillStyle=`rgba(70,64,54,${(.05+ht()*.08).toFixed(2)})`,t.fillRect(0,o,512,1+ht()*3)}for(let s=0;s<230;s++){const o=ht()*512,r=ht()*512*.9,a=40+ht()*380,l=1+ht()*(ht()<.15?14:5),c=ht()<.22,h=t.createLinearGradient(0,r,0,r+a);h.addColorStop(0,c?`rgba(150,96,52,${(.12+ht()*.18).toFixed(2)})`:`rgba(32,30,27,${(.12+ht()*.35).toFixed(2)})`),h.addColorStop(1,"rgba(32,30,27,0)"),t.fillStyle=h;for(let f=-1;f<=1;f++)t.fillRect(o+f*512,r,l,a);if(r+a>512)for(let f=-1;f<=1;f++)t.fillRect(o+f*512,r-512,l,a)}const n=new xn(e);return n.colorSpace=Wt,n.wrapS=n.wrapT=kn,n.repeat.set(5,2),n.anisotropy=8,n})(),Gl=new Ce({vertexColors:!0,map:Op,bumpMap:Op,bumpScale:3,roughness:.93}),Ac=new Ce({color:16777215,roughness:.95}),Rc=(()=>{const i=new xc(1,0),e=i.attributes.position;for(let n=0;n<e.count;n++){const s=.82+.3*En(e.getX(n)*3.1,e.getY(n)*2.7,e.getZ(n)*1.9);e.setXYZ(n,e.getX(n)*s,e.getY(n)*s*.72,e.getZ(n)*s)}i.deleteAttribute("normal");const t=f2(i);return t.computeVertexNormals(),t})(),rr=2.4,IS=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ch(i,e,t,n){const s=new vn(1,1,1,t,n,!1),o=s.attributes.position;s.translate(0,.5,0);const r=[[En(e,1.1,2.3)*6.28,.2+.16*En(e,3.1,.7),.07+.06*En(e,5.3,1.9)]];En(e,7.7,4.1)<.65&&r.push([r[0][0]+2+2*En(e,2.2,8.8),.12+.1*En(e,6.6,3.3),.045+.04*En(e,9.9,1.2)]);const a=[.27,.45,.62].map((A,T)=>A+.08*(En(e,T,4.4)-.5)),l=new Float32Array(o.count),c=new Float32Array(o.count);for(let A=0;A<o.count;A++){const T=o.getX(A),E=o.getY(A),b=o.getZ(A),y=Math.atan2(b,T),D=Math.cos(y),N=Math.sin(y),k=ts(D*1.6+e,E*2.2,N*1.6)-.47,H=1-Math.abs(2*ts(D*9+e,E*1.1,N*9)-1),z=ts(D*6+e,E*10,N*6)-.47;let U,G=1;if(i===1)U=Math.pow(Math.max(0,1-Math.pow(E,2.4)),.42)*1.15;else{U=1-.07*E,i===2&&(G=.74+.26*Math.pow(Math.abs(Math.cos(y+e)),.7));const W=.8*G;U*=E>W?Math.sqrt(Math.max(0,1-Math.pow((E-W)/(1.02-W),2))):1}const O=ts(D*2.4+e*1.3,2.7,N*2.4);for(let W=0;W<3;W++)U*=1-.055*Kn(a[W]-.004,a[W]+.02,E)*Kn(.42,.58,O+.06*W);const ne=1-.24*Math.exp(-Math.pow((E-.035)/.03,2));let V=0;for(const[W,F,te]of r){const ue=IS(y-W)/F;if(Math.abs(ue)>=1)continue;const X=te*Math.sqrt(1-ue*ue);V=Math.max(V,(1-Kn(X-.014,X+.004,E))*(1-Kn(.72,1,Math.abs(ue))))}const ee=Math.max(0,(1+k*.85+(H-.7)*.42+z*.14)*U*ne*(1-.55*V)),ye=i===3?E*E*.45:0;o.setXYZ(A,T*ee+ye,(Math.min(E,G)-.02)*rr*(1+.1*k),b*ee),l[A]=V,c[A]=ee}s.computeVertexNormals();const h=s.attributes.normal,f=new Float32Array(o.count);for(let A=0;A<o.count;A++){const T=o.getX(A),E=o.getY(A)/rr,b=o.getZ(A);f[A]=wi.clamp((h.getY(A)-.22)*2.6+(ts(T*3+e,E*6,b*3)-.46)*2.6+Kn(.78,.95,E)*.9,0,1)*Kn(.08,.15,E)*(1-l[A])}for(let A=0;A<o.count;A++){if(f[A]<.05)continue;const T=o.getX(A),E=o.getY(A),b=o.getZ(A),y=Math.hypot(T,b),D=Math.min(1,y*3)/Math.max(y,1e-4),N=f[A]*(.012+.04*ts(T*17+e,E*9,b*17)),k=T*D,H=b*D,z=Math.hypot(k,.75,H);o.setXYZ(A,T+k/z*N,E+.75/z*N*rr*.5,b+H/z*N)}s.computeVertexNormals();const u=[],p=[],m=new Ue(15921128),x=new Ue(9275260),v=new Ue(3947059),g=new Ue(5200442),d=new Ue(1315343),M=new Ue(6261306),_=new Ue(3034914),I=new Ue(8032069);for(let A=0;A<o.count;A++){const T=o.getX(A),E=o.getY(A)/rr,b=o.getZ(A),y=m.clone().lerp(x,ts(T*8,E*12+e,b*8)*.9);E<.075&&y.lerp(E<.03?g:v,1-E/.075),y.lerp(d,l[A]*.9);const D=M.clone().lerp(_,ts(T*5+e,E*7,b*5)).lerp(I,Math.max(0,ts(T*11,E*13,b*11+e)-.55)*1.5);y.lerp(D,f[A]),u.push(y.r,y.g,y.b),f[A]>.55&&E>.12&&En(T*17.3+e,E*41.1,b*23.7)<.16&&p.push(A)}return s.setAttribute("color",new xt(u,3)),{geo:s,spots:p}}function DS(i,e){const t=Ch(i,e,Wn?64:112,Wn?40:72),n=Ch(i,e,Wn?40:60,Wn?24:36),s=Ch(i,e,Wn?24:32,Wn?14:18),o=t.geo.attributes.position,r=t.geo.attributes.normal,a=t.spots,l=Math.min(a.length,Wn?70:240),c=new os(Rc,Ac,Math.max(1,l)),h=new dt,f=new mi,u=new C(0,1,0),p=new C,m=new C,x=new Ue;for(let v=0;v<l;v++){const g=a[Math.floor(En(v*1.7,e,3.3)*a.length)];p.set(r.getX(g),r.getY(g),r.getZ(g)),f.setFromUnitVectors(u,p.lerp(u,.55).normalize());const d=.03+Math.pow(En(v,e*2.1,9.1),2)*.08;m.set(d*(1+En(v,1,e)),d,d*(1+En(v,2,e))),h.compose(new C(o.getX(g),o.getY(g)+d*.3,o.getZ(g)),f,m),c.setMatrixAt(v,h),c.setColorAt(v,x.setHex(4024874).lerp(new Ue(1915415),En(v,e,5.5)).lerp(new Ue(7047738),En(e,v,1.1)*.35).multiplyScalar(.9+En(v,7,e)*.3))}return c.count=l,{hi:t.geo,mid:n.geo,lo:s.geo,trees:c}}const Ph=[[0,1.3],[1,4.1],[2,7.7],[3,9.9],[0,13.2]].map(([i,e])=>DS(i,e));function NS(i,e,t){const n=Ph[Math.floor(En(i,2.2,7.1)*Ph.length)],s=new yt,o=new BM,r=()=>{const c=new os(Rc,Ac,n.trees.count);return c.instanceMatrix=n.trees.instanceMatrix,c.instanceColor=n.trees.instanceColor,c.count=n.trees.count,c.computeBoundingSphere(),c},a=new yt;a.add(new Me(n.hi,Gl),r());const l=new yt;return l.add(new Me(n.mid,Gl),r()),o.addLevel(a,0),o.addLevel(l,380+4*e),o.addLevel(new Me(n.lo,Gl),1300),s.add(o),s.scale.set(e,t/rr,e),s.userData.model="nui-da-"+(Ph.indexOf(n)%3+1),s}kt=bf(777);const Cc=[],ai=[],ns=4400;for(let i=0;i<22;i++){let e,t;do e=(kt()*2-1)*ns/2,t=(kt()*2-1)*ns/2;while(Math.hypot(e,t)<420||e>-150&&e<1500&&Math.abs(t)<260);const n=new yt,s=1+Math.floor(kt()*4);for(let o=0;o<s;o++){const r=30+kt()*60,a=NS(i*3.7+o*1.3,r,70+kt()*160),l=(kt()-.5)*200,c=(kt()-.5)*150;a.position.set(l,-1,c),a.rotation.y=kt()*6.28,n.add(a),ai.push({grp:n,ox:l,oz:c,R:r*1.25})}n.position.set(e,0,t),cn.add(n),Cc.push(n)}const tc=(()=>{const{grp:i,cols:e}=dS({ROCK_MAT:Gl,TREE_GEO:Rc,TREE_MAT:Ac,fbm3:ts,hash3:En,smooth:Kn,isMobile:Wn});i.position.set(600,0,-230);for(let t=ai.length-1;t>=0;t--){const n=ai[t];if(Math.hypot(n.grp.position.x+n.ox-600,n.grp.position.z+n.oz+230)<n.R+70){const s=n.grp.children.find(o=>o.position.x===n.ox&&o.position.z===n.oz);s&&(s.visible=!1),ai.splice(t,1)}}for(const t of e)ai.push({grp:i,...t});return cn.add(i),Cc.push(i),i})(),vm=gS({scene:cn,towers:ai,renderer:_n,isMobile:Wn,TREE_GEO:Rc,TREE_MAT:Ac,vr:ht}),nc=[];function US(i){const e=new yt,t=new dn({color:i?12986408:3046706,roughness:.45,roughnessMap:Ls,clearcoat:.5}),n=jt(.6,.72,1.6,t,24);n.position.y=.3,e.add(fn(n));const s=jt(.62,.62,.14,ze.white,24);s.position.y=.85,e.add(s);const o=i?jt(.38,.38,.6,t,20):new Me(new Io(.45,.7,20),t);o.position.y=1.45,e.add(fn(o));const r=new Pn({color:i?16724016:3211104}),a=new Me(new wn(.1,10,8),r);return a.position.y=1.9,e.add(a),e.userData={lm:r,base:new Ue(i?16724016:3211104),ph:kt()*6},e}for(let i=0;i<8;i++)for(const e of[!0,!1]){const t=US(e);t.position.set(160+i*140,0,(e?-1:1)*(32+i%3*6)+Math.sin(i)*25),cn.add(t),nc.push(t)}const Pc=(()=>{const e=new Float32Array(4200);for(let s=0;s<1400;s++){const o=kt()*2-1,r=kt()*6.283,a=Math.abs(o)*.95+.05,l=Math.sqrt(1-a*a);e.set([Math.cos(r)*l*3800,a*3800,Math.sin(r)*l*3800],s*3)}const t=new qt;t.setAttribute("position",new Ut(e,3));const n=new Cr(t,new hf({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));return cn.add(n),n})(),FS=3,ga=7,Ie={mode:"truyen",started:!1,over:!1,t0:0,tEnd:0,score:0,caught:0,checked:0,act:!1,focus:null,storm:1,stormTo:1,bolt:!0,flash:0,flash2:0,nextBolt:6,siren:!1,mood:"tuan",perf:{acc:0,n:0,pr:_n.getPixelRatio()}},Lh=St("toasts"),Ao=St("act"),Bp=Ao.querySelector("span"),kp=St("obj");function Jn(i,e=""){const t=document.createElement("div");for(t.className="toast "+e,t.textContent=i,Lh.appendChild(t);Lh.children.length>2;)Lh.firstChild.remove();setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),600)},Math.min(3800,1800+i.length*20))}function ic(i,e,t,n,s,o,r,a){const l=ur;ur=(ur+1)%gs,Ci[l*3]=i,Ci[l*3+1]=e,Ci[l*3+2]=t,qi[l*3]=n,qi[l*3+1]=s,qi[l*3+2]=o,or[l]=0,Ql[l]=r,Rf[l]=a}const rn={cabin:new Ce({color:15328470,roughness:.75,roughnessMap:Ls}),white:new Ce({color:15790314,roughness:.55,roughnessMap:Ls}),win:new Ce({color:1775378,emissive:16760944,emissiveIntensity:1.4,roughness:.2}),glass:new dn({color:726560,roughness:.05,transmission:0,clearcoat:1,envMapIntensity:1.5}),tarp:[1920908,3099178,8018474].map(i=>new Ce({color:i,roughness:.92})),net:new Ce({color:3103290,roughness:1}),pole:new Ce({color:6112816,roughness:.8}),steel:new Ce({color:9081755,roughness:.45,metalness:.7}),dark:new Ce({color:1842979,roughness:.55,metalness:.2}),hatch:new Ce({color:3104074,roughness:.7,roughnessMap:Ls}),box:[11879724,2781096,13213754].map(i=>new Ce({color:i,roughness:.6,roughnessMap:Ls}))},zS={},OS=i=>zS[i]||=new Pn({color:new Ue(i).multiplyScalar(4)}),Nf=new wn(1,8,6);function Ih(i,e){const s=document.createElement("canvas");s.width=1024,s.height=256;const o=s.getContext("2d"),r=256*.62;if(i==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<256;c+=22)o.fillStyle=l[(c/22|0)%4],o.fillRect(0,c,1024,22),o.fillStyle="rgba(20,10,4,.55)",o.fillRect(0,c,1024,2);for(let c=0;c<900;c++){const h=ht()*256;o.strokeStyle=`rgba(${ht()<.5?"30,16,6":"150,100,60"},${(.08+ht()*.15).toFixed(2)})`,o.lineWidth=1+ht()*1.5,o.beginPath(),o.moveTo(ht()*1024,h),o.bezierCurveTo(ht()*1024,h+(ht()-.5)*6,ht()*1024,h+(ht()-.5)*6,ht()*1024,h),o.stroke()}for(let c=30;c<1024;c+=70+ht()*40)o.fillStyle="rgba(15,8,3,.35)",o.fillRect(c,0,2,256);o.fillStyle="#1f5f9a",o.fillRect(0,0,1024,16),o.fillStyle="#e8e2d0",o.fillRect(0,16,1024,5),o.fillStyle="rgba(25,30,20,.55)",o.fillRect(0,r+10,1024,256)}else if(i==="hang"){o.fillStyle="#20303f",o.fillRect(0,0,1024,256),o.fillStyle="#8a2a22",o.fillRect(0,r,1024,256),o.fillStyle="#e7e7e2",o.fillRect(0,r-5,1024,4),o.fillStyle="#d8d4c8",o.fillRect(0,0,1024,10);for(let l=0;l<1024;l+=64)o.fillStyle="rgba(0,0,0,.25)",o.fillRect(l,10,2,r-15);for(let l=0;l<90;l++){const c=ht()*1024,h=20+ht()*90,f=o.createLinearGradient(0,10,0,10+h);f.addColorStop(0,`rgba(150,80,40,${(.2+ht()*.3).toFixed(2)})`),f.addColorStop(1,"rgba(150,80,40,0)"),o.fillStyle=f,o.fillRect(c,10,1+ht()*3,h)}}else o.fillStyle="#3a4048",o.fillRect(0,0,1024,256),o.fillStyle="#121417",o.fillRect(0,r-10,1024,256),o.fillStyle="#d0661c",o.fillRect(0,26,1024,7),o.fillStyle="#c9ccd0",o.fillRect(0,0,1024,8);for(let l=0;l<500;l++)o.fillStyle=`rgba(${ht()<.5?"255,255,255":"0,0,0"},${(.015+ht()*.03).toFixed(3)})`,o.fillRect(ht()*1024,ht()*256,3+ht()*25,2+ht()*8);e&&(o.save(),o.font=`800 ${i==="toc"?30:34}px "Be Vietnam Pro", Arial, sans-serif`,o.textBaseline="middle",o.fillStyle=i==="go"?"#f3ecd8":"#f2f2f2",o.fillText(e,1024*.66,256*(i==="go"?.28:.3)),o.restore());const a=new xn(s);return a.colorSpace=Wt,a.anisotropy=8,a}const BS=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#9c7a4a",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let s=0;s<128;s+=8)e.fillStyle=(s+n)/8%2?"rgba(60,40,15,.35)":"rgba(255,230,180,.12)",e.fillRect(s,n,8,8);const t=new xn(i);return t.colorSpace=Wt,t.wrapS=t.wrapT=kn,t.repeat.set(6,3),t})();function Wl(i,e,t,n=.75){const s=-i/2,o=i/2,r=28,a=x=>1.3+n*Math.pow(Math.max(0,(x-s)/i),2.2),l=x=>{const v=(x-(o-.38*i))/(.38*i);return v>0?-.75+1.9*Math.pow(v,1.7):-.75+.3*Math.max(0,1-(x-s)/2)},c=[];for(let x=0;x<=r;x++){const v=s+i*x/r;c.push(new we(v,a(v)))}for(let x=r;x>=0;x--){const v=s+i*x/r;c.push(new we(v,l(v)))}let h=new yr(new Ps(c),{depth:e,bevelEnabled:!1,steps:1});h.translate(0,0,-e/2);const f=h.attributes.position;for(let x=0;x<f.count;x++){const v=f.getX(x),g=f.getY(x),d=(v-(o-.42*i))/(.42*i),M=d>0?Math.sqrt(Math.max(.0025,1-d*d)):1,_=.86+.14*Kn(s,s+2.5,v),I=Math.min(1,Math.max(0,(g-l(v))/(a(v)-l(v))));f.setZ(x,f.getZ(x)*M*_*(.3+.7*Math.sqrt(I)))}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=tm(h,.7);const u=h.attributes.position,p=new Float32Array(u.count*2),m=1.3+n;for(let x=0;x<u.count;x++)p[x*2]=(u.getX(x)-s)/i,p[x*2+1]=(u.getY(x)+.75)/(m+.75);return h.setAttribute("uv",new Ut(p,2)),new Me(h,t)}function kS(i,e,t){const n=new yt;n.rotation.order="YXZ";const s=(c,h,f,u)=>(c.position.set(h,f,u),n.add(c),c),o=(c,h,f,u,p)=>{const m=s(new Me(Nf,OS(c)),f,u,p);return m.scale.setScalar(h),m.userData.lamp=!0,m},r=c=>new Ce({roughness:e==="toc"?.35:.8,metalness:e==="hang"?.25:0,...c}),a=(c,h,f,u)=>{for(let p=0;p<h;p++){const m=1.5+ht(),x=.7+ht()*.6;fn(s(vt(m,x,f,rn.tarp[Math.floor(ht()*3)]),c+p*2,u+x/2,(ht()-.5)*.3)).rotation.y=(ht()-.5)*.12}};let l;if(e==="toc"){l=11+ht()*1.5;const c=3.3,h=Ih("toc",t),f=fn(Wl(l,c,r({map:h}),.45));f.scale.y=.62,n.add(f),s(vt(l*.9,.06,c*.8,rn.dark),0,.82,0);const u=-l*.08;fn(s(vt(1.3,.9,1.6,rn.white),u,1.25,0));const p=s(vt(.06,.6,1.7,rn.glass),u+.75,1.85,0);p.rotation.z=-.6,s(vt(1.8,.08,2,rn.dark),u-.3,2.5,0);for(const m of[-.9,.9])s(jt(.03,.03,.9,rn.steel,6),u-1.1,2.05,m);for(const m of i?[-.75,0,.75]:[-.5,.5])fn(s(vt(.55,.9,.42,rn.dark),-l/2-.1,1.05,m)),s(vt(.2,.9,.12,rn.dark),-l/2-.15,.3,m);i&&a(u+1.6,2,c*.6,.85),o(16722474,.08,u+.4,1.75,-.85),o(2817898,.08,u+.4,1.75,.85),o(16777215,.08,u-1.1,2.6,0)}else if(e==="hang"){l=15+ht()*2.5;const c=4.6;fn(s(Wl(l,c,r({map:Ih("hang",t)}),.6),0,0,0)),s(vt(l*.92,.06,c*.86,rn.hatch),0,1.38,0);const h=-l/2+2;fn(s(vt(3,1.6,c*.8,rn.white),h,2.2,0)),fn(s(vt(2.3,1.1,c*.66,rn.white),h+.2,3.55,0)),s(vt(.05,.45,c*.6,rn.win),h+1.37,3.65,0);for(const m of[-1,1])s(vt(1.8,.4,.05,rn.win),h+.2,3.65,m*(c*.33+.03)),s(vt(2.2,.35,.05,rn.win),h,2.4,m*(c*.4+.03));s(vt(2.6,.1,c*.74,rn.dark),h+.2,4.15,0),fn(s(jt(.32,.38,1.4,rn.box[0],12),h-.9,4.6,0)),s(jt(.33,.33,.25,rn.dark,12),h-.9,5.25,0);const f=1.2;if(fn(s(vt(l*.42,.75,c*.7,rn.hatch),f,1.75,0)),i)a(f-2.5,3,c*.62,2.1);else for(let m=0;m<2;m++)fn(s(vt(2.6,1.1,1.3,rn.box[Math.floor(ht()*3)]),f-1.6+m*3,2.68,(ht()-.5)*1.2));const u=l/2-3.6;fn(s(jt(.12,.16,5.2,rn.box[2],10),u,3.9,0));const p=s(jt(.07,.09,5,rn.box[2],8),u-2.1,3.4,0);p.rotation.z=-1.2,o(16777215,.13,u,6.6,0),o(16722474,.1,h+1.2,4.25,-c*.37),o(2817898,.1,h+1.2,4.25,c*.37),o(16777215,.09,-l/2+.2,2,0)}else{l=13+ht()*3.5;const c=4+ht()*.8;fn(s(Wl(l,c,r({map:Ih("go",t),bumpMap:null})),0,0,0)),s(vt(l*.9,.06,c*.82,rn.pole),0,1.35,0);const h=-l/2+2.3,f=c*.7;fn(s(vt(2.6,1.8,f,rn.cabin),h,2.2,0)),s(vt(3,.12,f+.35,rn.pole),h,3.15,0),s(vt(.05,.55,f*.8,rn.win),h+1.32,2.6,0);for(const x of[-1,1])s(vt(1.5,.45,.05,rn.win),h,2.6,x*(f/2+.03));const u=l*.36,p=new Me(new vn(c*.42,c*.42,u,20,1,!0,0,Math.PI),new Ce({map:BS,roughness:.95,side:gn}));p.rotation.z=Math.PI/2,p.scale.set(.7,1,.78),fn(s(p,h+1.3+u/2,1.55,0));const m=l*.14;if(fn(s(jt(.07,.1,6.5,rn.pole,8),m,4.4,0)),o(16777215,.14,m,7.7,0),o(16722474,.11,h+1,3.3,-f/2),o(2817898,.11,h+1,3.3,f/2),o(16777215,.09,-l/2+.2,1.9,0),i)a(l*.2,2,c*.55,1.35);else if(s(new Me(new wn(1,12,8),rn.net),l*.3,1.45,0).scale.set(1.4,.45,1),ht()<.8)for(const[v,g]of[[l/2-.6,2.4],[h-1.4,3.4]])for(let d=1;d<=5;d++){const M=d/6;o(16773320,.13,m+(v-m)*M,7.5+(g-7.5)*M-Math.sin(M*Math.PI)*.5,0)}}return n.userData.kind=e,{g:n,L:l}}const Hp=["18.000 bao thuốc lá ngoại không hoá đơn","25.000 lít dầu DO không rõ nguồn gốc","3,2 tấn nội tạng động vật đông lạnh không kiểm dịch","1.200 kg pháo nổ"],HS=[!1,!0,!1,!1,!0,!1,!0],Fi=[],Vp=["go","hang","go","toc","go","hang","toc"];for(let i=0;i<ga;i++){const e=HS[i];let t=0,n=0,s=0,o;do{const f=i/ga*Math.PI*2+kt()*.6,u=380+kt()*1100;t=Math.cos(f)*u,n=Math.sin(f)*u,o=ai.every(p=>Math.hypot(t-p.grp.position.x-p.ox,n-p.grp.position.z-p.oz)>p.R+70)}while(!o&&++s<60);const r=`QN-${9e4+Math.floor(kt()*9999)}-TS`,a=e&&kt()<.5,{g:l,L:c}=kS(e,Vp[i],a?"":r);cn.add(l);const h=document.createElement("div");h.className="mk",St("marks").appendChild(h),Fi.push({g:l,L:c,lau:e,el:h,pos:new C(t,0,n),head:kt()*6.28,v:1,vmax:11.5+kt()*1.5,d:1e9,state:"troi",res:"",prog:0,wander:kt()*100,known:!1,warned:!1,lost:!1,sneaky:e&&i===ga-1,name:a?"không số hiệu":r,kind:Vp[i],cargo:e?Hp.splice(Math.floor(kt()*Hp.length),1)[0]:"",txt:""})}const Ua=new yt;Ua.position.set(.5,4.92,0);sn.add(Ua);Ua.add(vt(.28,.1,1,ze.black));const Fa=new Me(Nf,new Pn({color:2117887})),za=new Me(Nf,new Pn({color:16719904}));Fa.scale.setScalar(.11);za.scale.setScalar(.11);Fa.position.set(0,.1,-.33);za.position.set(0,.1,.33);Ua.add(Fa,za);const sc=new Na(3170559,0,45,1.6);sc.position.set(.5,5.6,0);sn.add(sc);const oc=gm(3828735),rc=gm(16726570);oc.position.copy(Fa.position);rc.position.copy(za.position);Ua.add(oc,rc);const Ou=new Qt({uniforms:{uC:{value:new Ue},uA:{value:0}},side:Xn,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`}),Lc=new Me(new wn(3e3,32,16),Ou);Lc.renderOrder=1;cn.add(Lc);const Ic=Wn?1800:3600,Ks=70,yo=new Float32Array(Ic*3),xm=new Float32Array(Ic*6);for(let i=0;i<Ic;i++)yo.set([(kt()*2-1)*Ks,kt()*55-15,(kt()*2-1)*Ks],i*3);const Uf=new qt;Uf.setAttribute("position",new Ut(xm,3).setUsage(On));const _m=new mc({color:11123919,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),fr=new cf(Uf,_m);fr.frustumCulled=!1;cn.add(fr);function VS(i){if(fr.visible=Ie.storm>.03,_m.opacity=.3*Ie.storm,!fr.visible)return;fr.position.copy(Tt.position);const e=-6,t=3,n=24,s=o=>o>Ks?o-2*Ks:o<-Ks?o+2*Ks:o;for(let o=0;o<Ic;o++){const r=o*3;let a=yo[r+1]-n*i,l=s(yo[r]+e*i),c=s(yo[r+2]+t*i);a<-15&&(a+=55,l=(Math.random()*2-1)*Ks,c=(Math.random()*2-1)*Ks),yo[r]=l,yo[r+1]=a,yo[r+2]=c,xm.set([l,a,c,l+e*.05,a-1.2,c+t*.05],o*6)}Uf.attributes.position.needsUpdate=!0}const dr=i=>440*Math.pow(2,(i-69)/12),GS={tuan:[[50,53,57,60],[48,52,55,62],[47,50,55,59],[45,50,53,57]],duoi:[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],sang:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]]},Mm={tuan:72,duoi:120,sang:80};function WS(i){const e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=i.createBuffer(2,i.sampleRate*2.6,i.sampleRate);for(let p=0;p<2;p++){const m=t.getChannelData(p);for(let x=0;x<m.length;x++)m[x]=(Math.random()*2-1)*Math.pow(1-x/m.length,3)}const n=i.createConvolver();n.buffer=t;const s=i.createGain();s.gain.value=.4,n.connect(s).connect(e);const o=i.createGain();o.connect(e),o.connect(n);const r=i.createGain();r.gain.value=0,r.connect(i.destination);const a=(p,m,x)=>{const v=i.createBufferSource();v.buffer=Ot.buf,v.loop=!0,v.playbackRate.value=.7+Math.random()*.6;const g=i.createBiquadFilter();g.type=p,g.frequency.value=m,g.Q.value=x;const d=i.createGain();return d.gain.value=0,v.connect(g).connect(d).connect(r),v.start(),d},l=a("highpass",1600,.4),c=a("bandpass",380,.8),h=i.createOscillator();h.type="square";const f=i.createBiquadFilter();f.type="lowpass",f.frequency.value=1800;const u=i.createGain();u.gain.value=0,h.connect(f).connect(u).connect(i.destination),h.start(),Ot.mus={out:e,bus:o,next:i.currentTime+.2,step:0},Ot.wx={wout:r,rainG:l,windG:c,so:h,sirG:u},setInterval(XS,60)}function XS(){const i=Ot&&Ot.mus;if(!i)return;const e=Ot.ctx;for(i.next<e.currentTime&&(i.next=e.currentTime+.05);i.next<e.currentTime+.25;)$S(i.step,i.next),i.next+=30/Mm[Ie.mood],i.step++}function ao(i,e,t,n){const s=Ot.ctx.createGain();return s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(e,i+t),s.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(Ot.mus.bus),s}function pr(i,e,t,n,s,o=0){const r=Ot.ctx.createOscillator();return r.type=i,r.frequency.value=e,r.detune.value=o,r.connect(s),r.start(t),r.stop(t+n+.1),r}function qS(i,e,t,n){const s=Ot.ctx,o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=n,o.connect(ao(e,.026,.9,t+1.2));for(const r of[-7,7])pr("sawtooth",dr(i),e,t+1.2,o,r)}function Dh(i,e,t){const n=ao(e,t,.005,1.1);pr("triangle",dr(i),e,1.1,n),pr("sine",dr(i)*2,e,.6,ao(e,t*.35,.005,.6))}function Gp(i,e,t,n,s,o){const r=Ot.ctx,a=r.createBufferSource();a.buffer=Ot.buf;const l=r.createBiquadFilter();l.type=i,l.frequency.value=e,l.Q.value=t,a.connect(l).connect(ao(n,s,.002,o)),a.start(n,Math.random()),a.stop(n+o+.05)}function YS(i){const e=Ot.ctx,t=e.createOscillator();t.frequency.setValueAtTime(120,i),t.frequency.exponentialRampToValueAtTime(42,i+.14),t.connect(ao(i,.45,.003,.3)),t.start(i),t.stop(i+.35)}function $S(i,e){const t=Ie.mood,n=i%8,s=GS[t][Math.floor(i/8)%4],o=240/Mm[t];n===0&&s.forEach(r=>qS(r,e,o,t==="duoi"?1100:t==="sang"?1600:750)),t==="duoi"?(pr("triangle",dr(s[0]-12),e,.2,ao(e,.14,.005,.22)),(n===0||n===3||n===4)&&YS(e),(n===2||n===6)&&Gp("bandpass",1900,.8,e,.16,.16),Gp("highpass",7500,.5,e,n%2?.035:.06,.05),Dh(s[i*3%4]+12,e,.04)):t==="tuan"?(n===0&&pr("triangle",dr(s[0]-12),e,o,ao(e,.1,.05,o)),n%2===0&&Math.random()<.7&&Dh(s[(i/2|0)%4]+(Math.random()<.3?24:12),e,.035)):(n===0&&pr("triangle",dr(s[0]-12),e,o,ao(e,.09,.1,o)),Dh(s[n%4]+(n<4?12:24),e,.03))}function jS(i){if(!Ot||!Ot.wx)return;const e=Ot.ctx,t=e.currentTime+i;for(const[n,s,o,r]of[["lowpass",150,.9,4],["bandpass",900,i<1?.35:.08,.5]]){const a=e.createBufferSource();a.buffer=Ot.buf,a.playbackRate.value=.5;const l=e.createBiquadFilter();l.type=n,l.frequency.value=s;const c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(o,t+.06),c.gain.exponentialRampToValueAtTime(1e-4,t+r),a.connect(l).connect(c).connect(Ot.wx.wout),a.start(t),a.stop(t+r+.1)}}const KS=i=>Math.atan2(Math.sin(i),Math.cos(i));function ZS(i){let e=!1;for(const t of Fi){const n=t.pos.x-re.pos.x,s=t.pos.z-re.pos.z,o=Math.hypot(n,s);t.d=o,o<260&&(t.known=!0),t.state==="troi"&&t.lau&&!t.sneaky&&Ie.started&&!Ie.over&&o<(t.lost?260:170)&&(t.state="chay",t.warned=!1,Jn(`Tàu ${t.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`,"bad"));let r=t.head,a=1.2,l=.12;t.state==="troi"||t.state==="xong"&&t.res==="ok"?r=t.head+Math.sin(Pt*.07+t.wander)*.6:t.state==="chay"?(e=!0,l=.5,r=Math.atan2(-s,n)+Math.sin(Pt*.45+t.wander)*.55,a=o>700?6:t.vmax,o>1300&&(t.state="troi",t.lost=!0,Jn(`Tàu ${t.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`,"info"))):a=0;let c=Math.cos(r),h=-Math.sin(r);for(const A of ai){const T=t.pos.x-A.grp.position.x-A.ox,E=t.pos.z-A.grp.position.z-A.oz,b=Math.hypot(T,E),y=A.R+90-b;y>0&&(c+=T/b*y/35,h+=E/b*y/35),b<A.R+8&&(t.pos.x+=T/b*(A.R+8-b),t.pos.z+=E/b*(A.R+8-b))}if(a>0){r=Math.atan2(-h,c);const A=KS(r-t.head);t.head+=Math.max(-l*i,Math.min(l*i,A))}t.v+=(a-t.v)*(1-Math.exp(-i*(a>t.v?.6:t.state==="dung"?.9:.35)));const f=Math.cos(t.head),u=-Math.sin(t.head);if(t.pos.x+=f*t.v*i,t.pos.z+=u*t.v*i,o<13&&o>.01){const A=n/o,T=s/o,E=13-o;t.pos.x+=A*E*.6,t.pos.z+=T*E*.6,re.pos.x-=A*E*.4,re.pos.z-=T*E*.4,Math.abs(re.v)>2&&($t.shake=Math.min(1,Math.abs(re.v)/12)),re.v*=.9}const p=t.pos.x,m=t.pos.z,x=ot.amp,v=t.L*.35,g=hi(p+f*v,m+u*v,Pt,x),d=hi(p-f*v,m-u*v,Pt,x),M=hi(p-u*2,m+f*2,Pt,x),_=hi(p+u*2,m-f*2,Pt,x);t.g.position.set(p,(g+d+M+_)/4-.15,m),t.g.rotation.set(-Math.atan2(M-_,4)*.7,t.head,Math.atan2(g-d,v*2)*.8+(t.v>6?.04:0));const I=Math.min(1,t.v/9);if(o<900&&I>.1){let A=70*I*i;for(;A>0;){if(A>=1||Math.random()<A){const T=Math.random()<.5?-1:1,E=p-f*t.L*.48,b=m-u*t.L*.48;ic(E+(Math.random()-.5)*2,t.g.position.y+.1,b+(Math.random()-.5)*2,-f*1.5,.4+Math.random()*1.2*I,-u*1.5,2.2+Math.random()*2,.5+Math.random()*.6);const y=p+f*t.L*.38,D=m+u*t.L*.38;I>.5&&ic(y-u*T*1.6,t.g.position.y+.2,D+f*T*1.6,-u*T*2.5*I,1+Math.random()*2*I,f*T*2.5*I,.7,.35)}A-=1}}}Ie.over||(Ie.mood=e?"duoi":"tuan")}function JS(i){i.state="dung",Ie.score+=50,Jn(`Tàu ${i.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`,"info")}function QS(i){Ie.checked++,i.state="xong",i.lau?(i.res="giu",Ie.caught++,Ie.score+=300,Jn(`Kiểm tra tàu ${i.name}: phát hiện ${i.cargo}. Tạm giữ tàu, lập biên bản!`,"good")):(i.res="ok",Ie.score+=60,Jn(`Tàu ${i.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`,"info"))}function eb(i){Ie.over=!0,Ie.tEnd=performance.now()/1e3,Ie.mood="sang",Ie.act=!1,Cn.w="quang",(Cn.t==="dem"||Cn.t==="hoanghon")&&(Cn.t="binhminh"),Nr(16),Jn(i||"Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…","good"),setTimeout(ym,8e3)}const Bu=i=>`${String(Math.floor(i/60)).padStart(2,"0")}:${String(Math.floor(i%60)).padStart(2,"0")}`;function ym(){const i=Ie.tEnd-Ie.t0,e=Math.max(0,Math.round(900-i)),t=Ie.score+e,n=i<420?3:i<720?2:1;St("endBody").innerHTML=`<p class="stars">${"★".repeat(n)}${"☆".repeat(3-n)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${Bu(i)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${Ie.checked}/${ga}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${Ie.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${e}</b></div>
      ${Bn.endStats()}
      <div class="stat total"><i>Tổng điểm</i><b>${t} điểm</b></div>
    </div>`,St("end").hidden=!1}function tb(i){let e=null,t=1e9;for(const c of Fi)if(c.state!=="xong"&&c.d<450){const h=c.d-(c.state==="chay"?300:0);h<t&&(t=h,e=c)}Ie.focus=e;let n="Tìm tàu lạ trên radar",s=!1,o="";const r=Math.abs(re.v)*1.944;e&&(e.state==="chay"?(o="dung",s=e.d<75,n=s?"Giữ: ra lệnh dừng tàu":`Đuổi tới dưới 75 m (còn ${Math.round(e.d)} m)`):(o="kt",e.d>=40?n=`Áp sát dưới 40 m (còn ${Math.round(e.d)} m)`:r>7?n="Giảm tốc dưới 7 hải lý/giờ":(s=!0,n="Giữ: kiểm tra tàu"))),Ie.over&&(s=!1,n="Đã hoàn thành chuyến tuần tra");const a=Ie.act&&s;Ie.siren=a&&o==="dung";for(const c of Fi)(c!==e||!a)&&(c.prog=Math.max(0,c.prog-i*.25));a&&(e.prog+=i/(o==="dung"?3.5:2.6),o==="dung"&&!e.warned&&(e.warned=!0,Jn(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${e.name} dừng máy để kiểm tra!”`,"info")),o==="kt"&&e.sneaky&&e.prog>.45?(e.sneaky=!1,e.state="chay",e.prog=0,e.warned=!1,Jn(`Tàu ${e.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`,"bad")):e.prog>=1&&(e.prog=0,o==="dung"?JS(e):QS(e)));const l=!!e&&!Ie.over&&(o==="dung"?e.d<75:e.d<40);Ao.classList.toggle("hide",!l&&!(e&&e.prog>0)),Ao.classList.toggle("off",!s),Ao.style.setProperty("--p",e?Math.min(1,e.prog).toFixed(3):0),Bp.textContent!==n&&(Bp.textContent=n)}const Ff={la:["Tàu lạ","#ffd54a"],troi:["chưa kiểm tra","#ffd54a"],chay:["đang bỏ chạy","#ff5252"],dung:["đã dừng máy","#ffa040"],giu:["đã tạm giữ","#4fc3f7"],ok:["hợp lệ","#3ddc84"]},zf=i=>i.state==="xong"?i.res:i.state==="troi"&&!i.known?"la":i.state;function nb(){const i=innerWidth,e=innerHeight;Tt.updateMatrixWorld();for(const t of Fi){const n=t.el,s=t===Ie.focus;if(t.d>1500||t.state==="xong"&&t.d>500){n.style.display="none";continue}Sn.set(t.pos.x,t.g.position.y+9,t.pos.z).project(Tt);let o=(Sn.x*.5+.5)*i,r=(-Sn.y*.5+.5)*e,a="";const l=Sn.z>1;if(l||o<0||o>i||r<0||r>e){if(!s){n.style.display="none";continue}let m=o-i/2,x=r-e/2;l&&(m=-m,x=-x);const v=Math.min((i/2-70)/Math.max(Math.abs(m),.001),(e/2-100)/Math.max(Math.abs(x),.001));o=i/2+m*v,r=e/2+x*v,a=`<b style="display:inline-block;transform:rotate(${Math.atan2(x,m)}rad)">➜</b> `}const c=(n.offsetWidth||160)/2+6;o=Math.max(c,Math.min(i-c,o)),r=Math.max(40,r);const[h,f]=Ff[zf(t)],u=t.known?`Tàu ${t.name}`:"",p=a+(u?`${u} · ${h}`:h)+` · ${Math.round(t.d)} m`;p!==t.txt&&(t.txt=p,n.innerHTML=p),n.style.display="",n.style.borderLeftColor=f,Mf(n,t.d,s,f),n.style.transform=`translate(${o|0}px, ${r|0}px) translate(-50%, -100%)`+(s?" scale(1.12)":"")}}const ar=St("radar"),ib=ar.getContext("2d");function sb(){const i=Math.min(devicePixelRatio,2),e=ar.clientWidth,t=e/2;ar.width!==e*i&&(ar.width=ar.height=e*i);const n=ib;n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,t,t-1,0,7),n.clip();const s=n.createRadialGradient(t,t,0,t,t,t);s.addColorStop(0,"rgba(6,40,40,.32)"),s.addColorStop(1,"rgba(2,14,20,.55)"),n.fillStyle=s,n.fill();const o=1e3,r=(t-4)/o,a=Math.cos(re.head),l=-Math.sin(re.head),c=-l,h=a,f=(m,x)=>{const v=m-re.pos.x,g=x-re.pos.z;return[t+(v*c+g*h)*r,t-(v*a+g*l)*r]};n.fillStyle="rgba(170,200,170,.5)";for(const m of ai){if(m.land)continue;const[x,v]=f(m.grp.position.x+m.ox,m.grp.position.z+m.oz);n.beginPath(),n.arc(x,v,Math.max(1.5,m.R/1.25*r),0,7),n.fill()}n.beginPath(),[[bt.x0,bt.quayZ],[bt.x1,bt.quayZ],[bt.x1,-6e3],[bt.x0,-6e3]].forEach(([m,x],v)=>{const[g,d]=f(m,x);v?n.lineTo(g,d):n.moveTo(g,d)}),n.fill(),n.strokeStyle="rgba(95,224,200,.22)",n.lineWidth=1;for(const m of[1/3,2/3])n.beginPath(),n.arc(t,t,(t-4)*m,0,7),n.stroke();n.beginPath(),n.moveTo(t,4),n.lineTo(t,e-4),n.moveTo(4,t),n.lineTo(e-4,t),n.strokeStyle="rgba(95,224,200,.1)",n.stroke(),n.strokeStyle="rgba(95,224,200,.45)";for(let m=0;m<36;m++){const x=m*Math.PI/18+re.head-Math.PI/2,v=t-2,g=t-(m%9===0?9:5);n.beginPath(),n.moveTo(t+Math.cos(x)*v,t+Math.sin(x)*v),n.lineTo(t+Math.cos(x)*g,t+Math.sin(x)*g),n.stroke()}{const m=re.head-Math.PI/2,x=t-15;n.fillStyle="rgba(255,213,74,.9)",n.font='800 9px "Be Vietnam Pro",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("B",t+Math.cos(m)*x,t+Math.sin(m)*x)}const u=Pt*2.4%(Math.PI*2),p=n.createConicGradient?n.createConicGradient(u-Math.PI/2-.9,t,t):null;p&&(p.addColorStop(0,"rgba(95,224,200,0)"),p.addColorStop(.143,"rgba(95,224,200,.32)"),p.addColorStop(.144,"rgba(95,224,200,0)"),n.fillStyle=p,n.fillRect(0,0,e,e));for(const m of Fi){let[x,v]=f(m.pos.x,m.pos.z);const g=Math.atan2(x-t,-(v-t)),d=((u-g)%6.283+6.283)%6.283;if(Math.hypot(x-t,v-t)>t-6){if(m!==Ie.focus)continue;const _=Math.atan2(v-t,x-t);x=t+Math.cos(_)*(t-6),v=t+Math.sin(_)*(t-6)}n.globalAlpha=.35+.65*Math.exp(-d*1.3),n.fillStyle=Ff[zf(m)][1],n.shadowColor=n.fillStyle,n.shadowBlur=6,n.beginPath(),n.arc(x,v,m===Ie.focus?4:3,0,7),n.fill(),n.shadowBlur=0,m===Ie.focus&&(n.strokeStyle=n.fillStyle,n.globalAlpha=.8,n.beginPath(),n.arc(x,v,7+Math.sin(Pt*5)*1.5,0,7),n.stroke())}{let[m,x]=f(0,0);if(Math.hypot(m-t,x-t)>t-8){const g=Math.atan2(x-t,m-t);m=t+Math.cos(g)*(t-8),x=t+Math.sin(g)*(t-8)}n.globalAlpha=1,n.fillStyle="#ffd54a",n.font="900 10px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("⌂",m,x)}n.globalAlpha=1,Bn.radar(n,f,t,r),n.globalAlpha=1,n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(t,t-6),n.lineTo(t-4,t+5),n.lineTo(t+4,t+5),n.fill(),n.strokeStyle="rgba(95,224,200,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(t,t,t-1,0,7),n.stroke()}const Ca=St("map"),sa=Ca.querySelector("canvas"),ob=sa.getContext("2d");function mr(){Ca.hidden=!Ca.hidden}function rb(){const i=Math.min(devicePixelRatio,2),e=innerWidth,t=innerHeight;(sa.width!==e*i||sa.height!==t*i)&&(sa.width=e*i,sa.height=t*i);const n=ob;n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,e,t);const s=Math.min(e,t)/2/2e3,o=e/2,r=t/2,a=(m,x)=>[o+(m-re.pos.x)*s,r+(x-re.pos.z)*s];n.strokeStyle="rgba(120,170,220,.12)",n.lineWidth=1;const l=Math.floor((re.pos.x-4e3)/500)*500,c=Math.floor((re.pos.z-4e3)/500)*500;for(let m=0;m<17;m++){const[x]=a(l+m*500,0),[,v]=a(0,c+m*500);n.beginPath(),n.moveTo(x,0),n.lineTo(x,t),n.stroke(),n.beginPath(),n.moveTo(0,v),n.lineTo(e,v),n.stroke()}n.fillStyle="#4f6b4a";for(const m of ai){if(m.land)continue;const[x,v]=a(m.grp.position.x+m.ox,m.grp.position.z+m.oz);n.beginPath(),n.arc(x,v,m.R/1.25*s,0,7),n.fill()}{const[m,x]=a(bt.x0,-6e3),[v,g]=a(bt.x1,bt.quayZ);n.fillStyle="#5b6f4f",n.fillRect(m,x,v-m,g-x)}for(const m of nc){const[x,v]=a(m.position.x,m.position.z);n.fillStyle=m.userData.base.r>.5?"#e53935":"#43a047",n.fillRect(x-1.5,v-1.5,3,3)}n.font="600 12px -apple-system,Segoe UI,Roboto,Arial",n.textAlign="center";for(const m of Fi){const[x,v]=a(m.pos.x,m.pos.z),[g,d]=Ff[zf(m)];n.fillStyle=d,n.beginPath(),n.arc(x,v,5,0,7),n.fill(),n.fillText(m.known?`${m.name} · ${g}`:g,x,v-9)}Bn.map(n,a);{const[m,x]=a(0,0);n.fillStyle="#ffd54a",n.font="800 13px -apple-system,Segoe UI,Roboto,Arial",n.fillText("⌂ Trụ sở · sửa tàu",m,x-14),n.beginPath(),n.arc(m,x,5,0,7),n.fill()}if(et.follow&&et.follow.kind==="diem"){const[m,x]=a(et.follow.ref.x,et.follow.ref.z),[v,g]=a(re.pos.x,re.pos.z);n.strokeStyle="rgba(255,213,74,.8)",n.setLineDash([6,6]),n.beginPath(),n.moveTo(v,g),n.lineTo(m,x),n.stroke(),n.setLineDash([]),n.beginPath(),n.arc(m,x,9,0,7),n.stroke()}const[h,f]=a(re.pos.x,re.pos.z),u=Math.cos(re.head),p=-Math.sin(re.head);n.fillStyle="#fff",n.beginPath(),n.moveTo(h+u*11,f+p*11),n.lineTo(h-u*7-p*6,f-p*7+u*6),n.lineTo(h-u*7+p*6,f-p*7-u*6),n.fill(),n.fillStyle="rgba(255,255,255,.85)",n.font="700 14px -apple-system,Segoe UI,Roboto,Arial",n.fillText("B",e-30,90),n.fillText("▲",e-30,74),n.textAlign="left",n.font="12px -apple-system,Segoe UI,Roboto,Arial",n.fillStyle="rgba(255,255,255,.7)",n.fillText("Hải đồ vịnh · ô lưới 500 m · chạm mặt biển để tàu tự chạy tới · ✕ để đóng",16,t-60)}function ab(i,e){ZS(i),tb(i),Ie.storm+=(Ie.stormTo-Ie.storm)*(1-Math.exp(-i*.45)),Ie.nextBolt-=i,Ie.bolt&&Ie.storm>.3&&Ie.nextBolt<=0&&(Ie.nextBolt=5+Math.random()*11,Ie.flash=1,Ie.flash2=.1+Math.random()*.12,jS(.4+Math.random()*2.4)),Ie.flash2>0&&(Ie.flash2-=i,Ie.flash2<=0&&(Ie.flash=Math.max(Ie.flash,.85))),Ie.flash*=Math.exp(-i*7);const t=Ie.flash*Ie.storm;_n.toneMappingExposure=ot.exp+t*1.3,wf.intensity=ot.hemi+t*2.5,bc.uniforms.uLit.value.setHex(ot.sunCol).multiplyScalar(ot.cbr).addScalar(t*.9),Pc.material.opacity=Math.max(0,ot.night-.3)*1.3*(1-Ie.storm)*ot.starF,VS(i),Lc.position.copy(Tt.position);const n=Pt*3.5%2<1;Fa.material.color.setRGB(.12,.3,1).multiplyScalar(Ie.siren&&n?8:.3),za.material.color.setRGB(1,.12,.1).multiplyScalar(Ie.siren&&!n?8:.3),sc.color.setHex(n?3170559:16724e3),sc.intensity=Ie.siren?40:0;const s=Math.pow(Math.max(0,Math.sin(Pt*22)),2),o=1.6+ot.night*2.2;if(oc.material.opacity=Ie.siren&&n?.5+.5*s:0,rc.material.opacity=Ie.siren&&!n?.5+.5*s:0,oc.scale.setScalar(o*(.8+.4*s)),rc.scale.setScalar(o*(.8+.4*s)),Ot&&Ot.wx){const a=Ot.ctx.currentTime,l=Ot.wx,c=cs?1:0;Ot.mus.out.gain.setTargetAtTime(c*.6,a,.3),l.wout.gain.setTargetAtTime(c,a,.3),l.rainG.gain.setTargetAtTime(.13*Ie.storm,a,.5),l.windG.gain.setTargetAtTime(.09*Ie.storm*(.6+.4*Math.sin(Pt*.37)*Math.sin(Pt*.11)),a,.5),l.so.frequency.setTargetAtTime(Pt%1<.5?960:720,a,.01),l.sirG.gain.setTargetAtTime(Ie.siren&&cs?.06:0,a,.05)}if(nb(),sb(),Ca.hidden||rb(),Ie.started){const a=(Ie.over?Ie.tEnd:e)-Ie.t0,l=Bn.mode()==="votan"?`Vô tận · ${Bn.obj()} · ${Bu(a)} · ${Ie.score} đ`:`Bắt <b>${Ie.caught}/${FS}</b> · Kiểm ${Ie.checked}/${ga} · ${Bu(a)} · ${Ie.score} đ`+Bn.obj();kp.innerHTML!==l&&(kp.innerHTML=l)}const r=Ie.perf;if(r.acc+=i,r.n++,r.acc>2.5){const a=r.acc/r.n*1e3;r.acc=0,r.n=0,a>24&&Ie.started&&(pi.enabled?(pi.enabled=!1,St("bAO").classList.remove("on")):r.pr>.75&&(r.pr=Math.max(.75,r.pr-.2),_n.setPixelRatio(r.pr),zs.setPixelRatio(r.pr)))}}addEventListener("keydown",i=>{(i.code==="Space"||i.code==="KeyE")&&(Ie.act=!0),i.code==="KeyB"&&mr(),i.code==="KeyM"&&St("bSnd").click()});addEventListener("keyup",i=>{(i.code==="Space"||i.code==="KeyE")&&(Ie.act=!1)});Ao.addEventListener("pointerdown",i=>{Ao.setPointerCapture(i.pointerId),Ie.act=!0,vs()});for(const i of["pointerup","pointercancel"])Ao.addEventListener(i,()=>Ie.act=!1);Ca.addEventListener("pointerdown",i=>{if(i.target.closest("#mapClose")){mr();return}if(!Ie.started){mr();return}const e=Math.min(innerWidth,innerHeight)/2/2e3,t=re.pos.x+(i.clientX-innerWidth/2)/e,n=re.pos.z+(i.clientY-innerHeight/2)/e;if(ai.some(s=>Math.hypot(t-s.grp.position.x-s.ox,n-s.grp.position.z-s.oz)<s.R+8)){Jn("Điểm đó là đất liền hoặc núi đá — chọn điểm trên mặt biển.","bad");return}et.follow={kind:"diem",ref:{x:t,z:n},name:"Điểm đã chọn trên hải đồ"},et.tapHead=null,et.holdHead=null,vs(),lc(660,.08),mr(),Jn(`Tự chạy tới điểm đã chọn · ${Math.round(Math.hypot(t-re.pos.x,n-re.pos.z))} m. Chạm bánh lái hoặc ga để thôi.`,"info")});const lb="#cdFire, #cdMis, #cdItems button, #act, .pad, canvas:not(#radar)";document.addEventListener("touchstart",i=>{i.target.closest&&i.target.closest(lb)&&i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());St("bMap").onclick=mr;ar.addEventListener("click",mr);const ku=St("menu");St("bMenu").onclick=()=>ku.classList.toggle("open");addEventListener("pointerdown",i=>{ku.contains(i.target)||ku.classList.remove("open")});St("bAgain").onclick=()=>location.reload();St("bMore").onclick=()=>{St("end").hidden=!0,Bn.endless()};const zs=new i2(_n,new di(innerWidth,innerHeight,{type:Si,samples:4}));zs.addPass(new s2(cn,Tt));const pi=new is(cn,Tt,innerWidth,innerHeight);pi.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:16});pi.blendIntensity=1;{const i=[Sc,so,ls,Pc,Cf,Df,Af,fr,Lc],e=pi.render.bind(pi);pi.render=(...t)=>{const n=i.concat(Bn.aoHide()),s=n.map(o=>o.visible);n.forEach(o=>o.visible=!1),e(...t),n.forEach((o,r)=>o.visible=s[r])}}pi.enabled=!Wn;zs.addPass(pi);const Sm=new _f({uniforms:{tDiffuse:{value:null},uPx:{value:new we(1/innerWidth,1/innerHeight)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    uniform vec2 uPx;
    bool bad(vec4 c){ return any(isnan(c)) || any(isinf(c)); }
    // điểm lỗi (NaN/vô cực) → mượn màu điểm lành gần nhất (tìm xa dần tới 12 điểm ảnh) thay vì tô đen: không còn chấm/ô đen nhấp nháy
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (bad(c)) { c = vec4(0., 0., 0., 1.);
        for (int k = 1; k <= 4; k++) { float r = float(k * k) * .75; vec4 a = texture2D(tDiffuse, vUv + vec2(r, 0.) * uPx), b = texture2D(tDiffuse, vUv - vec2(r, 0.) * uPx), d = texture2D(tDiffuse, vUv + vec2(0., r) * uPx), e = texture2D(tDiffuse, vUv - vec2(0., r) * uPx);
          if (!bad(a)) { c = a; break; } if (!bad(b)) { c = b; break; } if (!bad(d)) { c = d; break; } if (!bad(e)) { c = e; break; } } }
      gl_FragColor = vec4(min(max(c.rgb, vec3(0.)), vec3(40.)), 1.); }`});zs.addPass(Sm);const bm=new Tr(new we(innerWidth,innerHeight),.35,.55,.9);zs.addPass(bm);zs.addPass(new a2);const Of=new _f({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmt:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uAmt; varying vec2 vUv;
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
      gl_FragColor=vec4(c,1.); }`});zs.addPass(Of);let oa=!0;const Us={binhminh:{gain:.45,elev:5,azim:95,turb:4,ray:2,mie:.005,sunCol:16757884,sunI:2.6,hemi:.4,fog:14205878,dens:3e-4,exp:.6,night:0,water:734274,bloom:.4,cover:.55,cbr:1.3,cshade:8220538,amp:.32},trua:{gain:.16,elev:58,azim:160,turb:2,ray:1.2,mie:.003,sunCol:16774372,sunI:3.4,hemi:.7,fog:11847375,dens:2e-4,exp:.6,night:0,water:673108,bloom:.22,cover:.5,cbr:2.2,cshade:8885930,amp:.42},chieu:{gain:.22,elev:14,azim:215,turb:2.5,ray:1.5,mie:.004,sunCol:16766632,sunI:3,hemi:.5,fog:12766678,dens:25e-5,exp:.6,night:0,water:670796,bloom:.32,cover:.52,cbr:1.8,cshade:9210520,amp:.45},hoanghon:{gain:.6,elev:1.5,azim:250,turb:8,ray:3,mie:.007,sunCol:16747084,sunI:2.2,hemi:.25,fog:12619900,dens:3e-4,exp:.7,night:.3,water:1190202,bloom:.5,cover:.54,cbr:1.1,cshade:6966876,amp:.38},bao:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.55,hemi:.16,fog:725275,dens:.0011,exp:.8,night:1,water:267807,bloom:.8,cover:.9,cbr:.12,cshade:856608,amp:.68},dem:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.4,hemi:.1,fog:461846,dens:8e-4,exp:.75,night:1,water:202016,bloom:.75,cover:.56,cbr:.05,cshade:658968,amp:.5}};for(const i in Us)Us[i]={veil:0,starF:1,...Us[i]};Us.bao.veil=.4;Us.bao.starF=0;const cb=["binhminh","trua","chieu","hoanghon","dem"],ot={...Us.bao},Pl=new C,ra=new C,Wp=(i,e,t)=>t.setFromSphericalCoords(1,wi.degToRad(90-i),wi.degToRad(e)),aa=(i,e,t)=>new Ue(i).lerp(new Ue(e),t).getHex();function Bf(){Wp(ot.elev,ot.azim,Pl),bo.sunPosition.value.copy(Pl),bo.skyGain.value=ot.gain,bo.turbidity.value=ot.turb,bo.rayleigh.value=ot.ray,bo.mieCoefficient.value=ot.mie,ot.elev>1?ra.copy(Pl):Wp(32,130,ra),Ji.color.setHex(ot.sunCol),Ji.intensity=ot.sunI,wf.intensity=ot.hemi,cn.fog.color.setHex(ot.fog),cn.fog.density=ot.dens,Ou.uniforms.uC.value.setHex(ot.fog),Ou.uniforms.uA.value=ot.veil,io.uniforms.uFogC.value.setHex(ot.fog),io.uniforms.uFogD.value=ot.dens*Math.min(1,ot.veil*2),_n.toneMappingExposure=ot.exp;const i=io.uniforms,e=Math.max(ra.y,.05);i.uSunDir.value.copy(ra),i.uSunCol.value.setHex(ot.sunCol).multiplyScalar(ot.sunI*(ot.night>.9?.25:1)),i.uDeep.value.setHex(ot.water).multiplyScalar(.25+ot.sunI*e*.35+ot.hemi*.5),i.uSSS.value.setHex(3116927).multiplyScalar(ot.sunI*.12*(1-ot.night)),i.uFoamCol.value.setRGB(1,1,1).multiplyScalar(.12+ot.sunI*e*.35+ot.hemi*.55),i.uAmp.value=ot.amp,i.uCrest.value=.3*ot.amp+.02;const t=bc.uniforms;t.uSun.value.copy(Pl),t.uCover.value=ot.cover,t.uLit.value.setHex(ot.sunCol).multiplyScalar(ot.cbr),t.uShade.value.setHex(ot.cshade).multiplyScalar(ot.cbr*.6);const n=ot.night;ze.win.emissiveIntensity=n*1.6,ze.glass.emissiveIntensity=n*.35;for(const r of dm)r.m.material.color.copy(r.base).multiplyScalar(.8+n*5);Tf.intensity=Ef.intensity=n*6,lo.intensity=n*120,i.uSpotI.value=n*3,Pc.material.opacity=Math.max(0,n-.3)*1.3;const s=.25+.75*(1-n*.85);ec.uniforms.uCol.value.setRGB(s,s,s*1.05);const o=.1+ot.sunI*e*.16+ot.hemi*.35;If.uniforms.uCol.value.setHex(ot.fog).lerp(new Ue(7040883),.6).multiplyScalar(Math.min(1.2,o*1.6)),bm.strength=oa?ot.bloom:0}let Vn=null;function hb(i,e=2.2){Vn={from:{...ot},to:typeof i=="string"?Us[i]:i,t:0,lastEnv:0,dur:e},document.querySelectorAll("#tod button").forEach(t=>t.classList.toggle("on",t.dataset.p===i))}const kf={giong:{ten:"Giông bão",veil:.55,starF:0,rain:1,bolt:!0,cover:.9,amp:.68,fog:3,fogCol:7305860,fogMix:.7,sun:.35,sky:.45,cbr:.5},mua:{ten:"Mưa",veil:.4,starF:0,rain:.5,bolt:!1,cover:.8,amp:.5,fog:2,fogCol:9082012,fogMix:.5,sun:.6,sky:.65,cbr:.7},suong:{ten:"Sương mù",veil:.93,starF:.05,rain:0,bolt:!1,cover:.9,amp:.3,fog:0,fogCol:12174024,fogMix:.8,sun:.7,sky:.8,cbr:.9},quang:{ten:"Quang đãng",veil:0,starF:1,rain:0,bolt:!1,cover:0,amp:0,fog:1,fogCol:0,fogMix:0,sun:1,sky:1,cbr:1}},wm={dem:"Đêm",binhminh:"Bình minh",trua:"Trưa",chieu:"Chiều",hoanghon:"Hoàng hôn"},Cn={w:"giong",t:"dem"};function ub(i,e){if(i==="dem"&&e==="giong")return{...Us.bao};const t=Us[i],n=kf[e],s=1-t.night,o={...t};return o.cover=Math.max(t.cover,n.cover),n.amp&&(o.amp=n.amp),o.dens=e==="suong"?Math.max(t.dens*3,.0032):t.dens*n.fog,e==="suong"?o.fog=aa(t.fog,aa(2501942,n.fogCol,s),n.fogMix):n.fogMix&&(o.fog=aa(t.fog,n.fogCol,n.fogMix*s)),o.veil=n.veil,o.starF=n.starF,o.sunI=t.sunI*(1-(1-n.sun)*s),o.gain=t.gain*(1-(1-n.sky)*s),o.cbr=t.cbr*n.cbr,o.cshade=aa(t.cshade,3817544,(1-n.cbr)*s),o}function Nr(i=3){const e=kf[Cn.w];hb(ub(Cn.t,Cn.w),i),Ie.stormTo=e.rain,Ie.bolt=e.bolt,St("sub").textContent=`Tàu HQ 14-01-09 · ${wm[Cn.t]} · ${e.ten}`,document.querySelectorAll("#wxW button").forEach(t=>t.classList.toggle("on",t.dataset.w===Cn.w)),document.querySelectorAll("#wxT button").forEach(t=>t.classList.toggle("on",t.dataset.t===Cn.t))}document.querySelectorAll("#wxW button").forEach(i=>i.onclick=()=>{Cn.w=i.dataset.w,Nr()});document.querySelectorAll("#modeSel button").forEach(i=>i.onclick=()=>{Ie.mode=i.dataset.m,document.querySelectorAll("#modeSel button").forEach(e=>e.classList.toggle("on",e===i))});document.querySelectorAll("#wxT button").forEach(i=>i.onclick=()=>{Cn.t=i.dataset.t,Nr()});const Hf=()=>{St("wxPanel").hidden=!St("wxPanel").hidden,St("bWx").classList.toggle("on",!St("wxPanel").hidden)};St("bWx").onclick=Hf;St("wxClose").onclick=Hf;let Ot=null,cs=!0;function vs(){if(Ot){Ot.ctx.resume();return}const i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=i.createBiquadFilter();t.type="lowpass",t.frequency.value=300,t.Q.value=2;const n=i.createOscillator();n.type="sawtooth";const s=i.createOscillator();s.type="square";const o=i.createGain();o.gain.value=.55,n.connect(t),s.connect(t),t.connect(o).connect(e);const r=i.createBuffer(1,i.sampleRate*2,i.sampleRate),a=r.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;const l=i.createBufferSource();l.buffer=r,l.loop=!0;const c=i.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.5;const h=i.createGain();h.gain.value=0,l.connect(c).connect(h).connect(e),n.start(),s.start(),l.start(),Ot={ctx:i,master:e,o1:n,o2:s,lp:t,ng:h,buf:r},WS(i)}function Tm(){if(Gf.onHorn(),!Ot||!cs)return;const{ctx:i,master:e}=Ot,t=i.createGain(),n=i.currentTime;t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.5,n+.08),t.gain.setValueAtTime(.5,n+1.1),t.gain.linearRampToValueAtTime(0,n+1.4);const s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=900;for(const o of[138,174]){const r=i.createOscillator();r.type="sawtooth",r.frequency.value=o,r.connect(s),r.start(n),r.stop(n+1.5)}s.connect(t).connect(Ot.ctx.destination)}const re={pos:new C(0,0,0),head:0,v:0,throttle:0,rudder:0,yawRate:0},Fn=new C(1,0,0),Xi={};let Hu=0,Js=!1;const fb=["Bám đuôi","Tự do","Nóc buồng lái"],$t={mode:0,yaw:.45,pitch:.16,dist:innerWidth<innerHeight?44:30,lastDrag:-10,shake:0};function Em(){$t.mode=($t.mode+1)%3,St("bCam").textContent=fb[$t.mode]}addEventListener("keydown",i=>{Xi[i.code]=!0,vs(),i.code==="KeyC"&&Em(),i.code==="KeyH"&&Tm();const e=/^Digit([1-5])$/.exec(i.code);e&&(Cn.t=cb[+e[1]-1],Nr()),i.code==="KeyT"&&Hf(),(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault()});addEventListener("keyup",i=>{Xi[i.code]=!1});St("bCam").onclick=Em;St("bHorn").onclick=()=>{vs(),Tm()};St("bSnd").onclick=()=>{cs=!cs,St("bSnd").classList.toggle("on",cs),vs()};St("bAO").classList.toggle("on",pi.enabled);St("bAO").onclick=()=>{pi.enabled=!pi.enabled,St("bAO").classList.toggle("on",pi.enabled)};St("bPost").onclick=()=>{oa=!oa,St("bPost").classList.toggle("on",oa),Of.uniforms.uAmt.value=oa?1:0,Bf()};const et={tapOn:Wn||new URLSearchParams(location.search).get("laicham")==="1",tapHead:null,tapping:null,follow:null,holdHead:null,avoid:0,warnT:-99,auto:!1};function Vf(){et.tapHead=null,et.follow=null,et.holdHead=null}let Am=null,Rm=null;{const i=St("steer"),e=i.querySelector("i");Am=e,Rm=i;const t=.12,n=o=>{const r=i.getBoundingClientRect(),a=Math.max(-1,Math.min(1,(o.clientX-(r.left+r.width/2))/(r.width/2-25)));Hu=Math.abs(a)<t?0:Math.sign(a)*(Math.abs(a)-t)/(1-t),e.style.left=50+a*45+"px"};i.addEventListener("pointerdown",o=>{i.setPointerCapture(o.pointerId),Js=!0,i.classList.add("drag"),Vf(),vs(),n(o)}),i.addEventListener("pointermove",o=>{Js&&n(o)});const s=()=>{Js=!1,Hu=0,i.classList.remove("drag"),e.style.left="50px"};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)}const Pa=-.35,va=5,Vu=115,Cm=i=>va+(1-(i-Pa)/(1-Pa))*(Vu-va);{const i=St("thr"),e=i.querySelector("i");let t=!1;i.querySelector("b").style.top=Cm(0)+24+"px";const n=s=>{const o=i.getBoundingClientRect();let a=1-(Math.max(va,Math.min(Vu,s.clientY-o.top-25))-va)/(Vu-va);a=Pa+a*(1-Pa),re.throttle=Math.abs(a)<.05?0:a};i.addEventListener("pointerdown",s=>{i.setPointerCapture(s.pointerId),t=!0,et.follow=null,vs(),n(s)}),i.addEventListener("pointermove",s=>{t&&n(s)}),i.addEventListener("pointerup",()=>t=!1),i.addEventListener("pointercancel",()=>t=!1);var db=e}const Er=new Me(new mf(3,4.2,48),new Pn({color:16766282,transparent:!0,opacity:0,depthWrite:!1,blending:yi,side:gn,fog:!1}));Er.rotation.x=-Math.PI/2;Er.renderOrder=3;cn.add(Er);let Xl=9,Pm=1;const Ll=new Jy,Xp=new we,pb=new js(new C(0,1,0),0),Il=new C;function qp(i){Xp.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),Ll.setFromCamera(Xp,Tt);let e,t;Ll.ray.intersectPlane(pb,Il)&&Il.distanceTo(Tt.position)<3e3?(e=Il.x,t=Il.z):(e=re.pos.x+Ll.ray.direction.x*500,t=re.pos.z+Ll.ray.direction.z*500),!(Math.hypot(e-re.pos.x,t-re.pos.z)<6)&&(et.tapHead=Math.atan2(-(t-re.pos.z),e-re.pos.x),et.follow=null,et.holdHead=null,Er.position.set(e,.35,t),Xl=0,Pm=Math.min(8,Math.max(1,Math.hypot(e-Tt.position.x,t-Tt.position.z)/45)))}{const i=new Map;let e=0;const t=_n.domElement;t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),i.set(s.pointerId,{x:s.clientX,y:s.clientY}),vs(),et.tapOn&&Ie.started&&i.size===1?(et.tapping=s.pointerId,qp(s)):i.size>1&&(et.tapping=null)}),t.addEventListener("pointermove",s=>{const o=i.get(s.pointerId);if(o&&(et.tapping===s.pointerId&&i.size===1?qp(s):i.size===1&&!et.tapOn&&($t.yaw-=(s.clientX-o.x)*.006,$t.pitch=Math.max(.02,Math.min(1.2,$t.pitch+(s.clientY-o.y)*.004)),$t.lastDrag=performance.now()/1e3),o.x=s.clientX,o.y=s.clientY,i.size===2)){const[r,a]=[...i.values()],l=Math.hypot(r.x-a.x,r.y-a.y);e&&($t.dist=Math.max(12,Math.min(140,$t.dist*e/l))),e=l}});const n=s=>{i.delete(s.pointerId),e=0,et.tapping===s.pointerId&&(et.tapping=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",s=>{$t.dist=Math.max(12,Math.min(140,$t.dist*(1+s.deltaY*.001)))},{passive:!0})}St("go").onclick=()=>{vs(),St("wxSlot").appendChild(St("wxBox")),Ie.started=!0,Ie.t0=performance.now()/1e3,re.throttle=Math.max(re.throttle,.35),Bn.start(Ie.mode),setTimeout(()=>Jn(Ie.mode==="votan"?"Chế độ vô tận: vớt thùng để trang bị, hải tặc kéo tới sau 30 giây. Thân tàu yếu thì quay về cầu cảng trụ sở để sửa đầy.":"Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!","info"),700);const i=St("start");i.style.transition="opacity .5s",i.style.opacity=0,setTimeout(()=>i.remove(),500)};Bf();cm();const Zn=new URLSearchParams(location.search);Zn.get("chedo")==="votan"&&(Ie.mode="votan");const la=Zn.get("nhin"),mb=la==="haitac";kf[Zn.get("tt")]&&(Cn.w=Zn.get("tt"));wm[Zn.get("buoi")]&&(Cn.t=Zn.get("buoi"));(Zn.has("tt")||Zn.has("buoi"))&&(Nr(.01),Ie.storm=Ie.stormTo);if(Zn.has("gan")&&Fi[+Zn.get("gan")]){const i=Fi[+Zn.get("gan")];re.pos.set(i.pos.x-38,0,i.pos.z+22),re.head=Math.atan2(-(i.pos.z-re.pos.z),i.pos.x-re.pos.x),re.v=2,re.throttle=.1}Zn.get("gachoi")==="1"&&(re.pos.set(395,0,-95),re.head=Math.atan2(-(tc.position.z-re.pos.z),tc.position.x-re.pos.x),re.v=0,re.throttle=0);const Lm=new Q0,Gi={y:0,p:0,r:0},Kr=[];let Nh=0,Yp=0,Pt=0,$p=!0;const jp=new C,Zr=new C,gb=new mi().setFromEuler(new Ni(-.06,-Math.PI/2,0,"YXZ")),Uh=17;let Gu=60;const vb=St("gauge"),Dl=(i,e)=>{const t=Math.cos(re.head),n=Math.sin(re.head);return hi(re.pos.x+i*t+e*n,re.pos.z-i*n+e*t,Pt,ot.amp)},Bn=cS({scene:cn,camera:Tt,renderer:_n,boat:sn,ship:re,fwd:Fn,shipVel:Pf,game:Ie,vessels:Fi,towers:ai,cam:$t,keys:Xi,isMobile:Wn,QS:Zn,waveH:(i,e)=>hi(i,e,Pt,ot.amp),emitW:ic,toast:Jn,vesselHull:Wl,shadowy:fn,deckY:bn,sailors:AS,getAudio:()=>Ot,soundOn:()=>cs,win:eb,gaChoi:tc,baseDist:()=>vm.dist(re.pos.x,re.pos.z),toBase:()=>{re.pos.set(bt.x,0,bt.z),re.head=0,re.v=0,re.throttle=.2,re.rudder=0,re.yawRate=0,Vf()}}),Gf=uS({scene:cn,boat:sn,ship:re,fwd:Fn,game:Ie,toast:Jn,emitW:ic,waveH:(i,e)=>hi(i,e,Pt,ot.amp),getAudio:()=>Ot,soundOn:()=>cs,buoi:()=>Cn.t,QS:Zn,CD:Bn,towers:ai,renderer:_n,camera:Tt,gaChoi:tc,isMobile:Wn}),Wf=(i,e)=>{let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function ac(i){const e=re.v<-.3?-1:1;return Math.max(-1,Math.min(1,(Wf(i,re.head)*2.4-re.yawRate*1.6)*e))}const xb={xuong:"Xuồng hải tặc",vutrang:"Tàu vũ trang",me:"Tàu mẹ Hắc Long"};function Kp(){let i=null,e=600;for(const n of Bn.foes)!n.dead&&n.d<e&&(e=n.d,i={kind:"foe",ref:n,name:xb[n.type]||"Hải tặc"});if(i)return i;const t=Ie.focus;e=500,t&&t.state!=="xong"&&(i={kind:"tau",ref:t,name:t.known?`Tàu ${t.name}`:"Tàu lạ"},e=Math.min(e,t.d));for(const n of Bn.vp.crates){if(n.picked)continue;const s=Math.hypot(n.root.position.x-re.pos.x,n.root.position.z-re.pos.z);s<e&&(e=s,i={kind:"thung",ref:n,name:Ri[n.id]&&Ri[n.id].ten||"Thùng hàng"})}return i}function _b(){const i=et.follow,e=i.ref;let t,n,s=0,o=!1;if(i.kind==="foe"){if(e.dead)return null;t=e.pos.x,n=e.pos.z,s=e.type==="me"?160:70}else if(i.kind==="tau"){if(e.state==="xong")return null;t=e.pos.x,n=e.pos.z,o=e.state==="chay",s=24}else if(i.kind==="diem")t=e.x,n=e.z;else{if(e.picked)return null;t=e.root.position.x,n=e.root.position.z}const r=t-re.pos.x,a=n-re.pos.z,l=Math.hypot(r,a);if(i.kind==="diem")return l<25?(re.throttle=.15,Jn("Đã tới điểm chọn trên hải đồ.","good"),null):(re.throttle=Math.max(.25,Math.min(1,l/120)),ac(Math.atan2(-a,r)));let c=Math.atan2(-a,r);return i.kind==="foe"&&l<s&&(c+=Math.PI/2*(Wf(c,re.head)>=0?-1:1)),re.throttle=o?1:i.kind==="thung"?Math.max(.45,Math.min(1,l/60)):Math.max(i.kind==="tau"?.05:.3,Math.min(1,(l-s)/90)),ac(c)}function Mb(i,e){const t=Math.max(0,re.v);let n=0;if(t>1.5){const o=30+t*4;for(const r of ai){const a=r.grp.position.x+r.ox-re.pos.x,l=r.grp.position.z+r.oz-re.pos.z,c=a*Fn.x+l*Fn.z;if(c<=0||c>o+r.R)continue;const h=a*Fn.z-l*Fn.x,f=r.R+(r.land?1:9);Math.abs(h)>f||(n+=(h>=0?-1:1)*(1-Math.max(0,c-r.R)/o)*(1-Math.abs(h)/f)*2.2)}}et.avoid+=(n-et.avoid)*(1-Math.exp(-e*4));const s=Math.abs(et.avoid)>.2;return Rm.classList.toggle("warn",s),s&&Pt-et.warnT>6&&Ie.started&&(et.warnT=Pt,Jn("Trợ lái: núi đá phía trước — tự bẻ lái tránh","bad"),lc(880,.12),setTimeout(()=>lc(880,.12),180)),Math.max(-1,Math.min(1,i+et.avoid))}function lc(i,e){if(!Ot||!cs)return;const t=Ot.ctx,n=t.createOscillator(),s=t.createGain(),o=t.currentTime;n.type="square",n.frequency.value=i,s.gain.setValueAtTime(.05,o),s.gain.exponentialRampToValueAtTime(.001,o+e),n.connect(s).connect(t.destination),n.start(o),n.stop(o+e+.02)}{const i=St("bFollow"),e=St("bTap");e.classList.toggle("on",et.tapOn),e.onclick=()=>{et.tapOn=!et.tapOn,e.classList.toggle("on",et.tapOn),Jn(et.tapOn?"Lái chạm: chạm lên mặt biển để quay mũi tàu về đó.":"Đã tắt lái chạm: vuốt để xoay góc nhìn.","info")},i.onclick=()=>{if(et.follow){et.follow=null,et.holdHead=null;return}const s=Kp();s&&(et.follow=s,et.tapHead=null,et.holdHead=null,vs(),lc(660,.08))};let t=0,n=null;var yb=s=>{if(t+=s,t<.25)return;t=0,n=Ie.started&&!Ie.over?Kp():null;const o=!!et.follow,r=o||!!n;i.classList.toggle("hide",!r),i.classList.toggle("on",o);const a=o?`ĐANG BÁM<small>${et.follow.name}</small>`:`TỰ BÁM<small>${n?n.name:""}</small>`;i.innerHTML!==a&&(i.innerHTML=a)}}function Xf(i){const e=i||Lm.getDelta(),t=Math.min(e,.05);Pt+=t,Gu+=(1/Math.max(e,.001)-Gu)*.05;const n=performance.now()/1e3;if(Vn){Vn.t=Math.min(1,Vn.t+t/Vn.dur);const T=Vn.t*Vn.t*(3-2*Vn.t);for(const E in Vn.to){const b=Vn.from[E],y=Vn.to[E];ot[E]=["sunCol","fog","water","cshade"].includes(E)?aa(b,y,T):b+(y-b)*T}Bf(),Vn.lastEnv+=t,(Vn.lastEnv>.25||Vn.t>=1)&&(cm(),Vn.lastEnv=0),Vn.t>=1&&(Vn=null)}(Xi.KeyW||Xi.ArrowUp)&&(re.throttle=Math.min(1,re.throttle+t*.7)),(Xi.KeyS||Xi.ArrowDown)&&(re.throttle=Math.max(Pa,re.throttle-t*.7));const s=(Xi.KeyA||Xi.ArrowLeft?1:0)-(Xi.KeyD||Xi.ArrowRight?1:0);let o=0;if(et.auto=!1,Js||s)s&&Vf(),o=Js?-Hu:s;else if(et.tapHead!==null)o=ac(et.tapHead),et.auto=!0,et.tapping===null&&Math.abs(Wf(et.tapHead,re.head))<.03&&(et.holdHead=et.tapHead,et.tapHead=null);else if(et.follow){const T=_b();T===null?(et.follow=null,et.holdHead=null):(o=T,et.auto=!0)}else et.holdHead===null&&Math.abs(re.yawRate)<.03&&(et.holdHead=re.head),et.holdHead!==null&&(o=ac(et.holdHead));o=Mb(o,t),Math.abs(et.avoid)>.06&&!Js&&!s&&(et.holdHead=null);const r=Bn.me.lai;re.rudder+=(o-re.rudder)*(1-Math.exp(-t*9*r));const a=re.throttle>=0?re.throttle*2.4:re.throttle*2,l=Uh*Bn.me.spd,c=2.4*re.v*Math.abs(re.v)/(l*l)+.06*re.v;re.v+=(a-c)*t;const h=Math.abs(re.v),f=Math.min(1,h/2.5)*(re.v<0?-1:1),u=.42-.16*Kn(6,14,h),p=!Js&&!s&&!et.auto;re.yawRate+=(re.rudder*u*f*r-re.yawRate)*(1-Math.exp(-t*(p?4.5:3))),re.head+=re.yawRate*t,Js||(Am.style.left=50-Math.max(-1,Math.min(1,re.rudder))*40+"px"),yb(t),Xl+=t,Er.material.opacity=Math.max(0,.95-Xl*.45),Er.scale.setScalar(Pm*(1+Xl*.35)),Fn.set(Math.cos(re.head),0,-Math.sin(re.head)),Pf.copy(Fn).multiplyScalar(re.v),re.pos.addScaledVector(Fn,re.v*t);for(const T of ai){const E=T.grp.position.x+T.ox,b=T.grp.position.z+T.oz;for(const y of[9,0,-10]){const D=re.pos.x+Fn.x*y,N=re.pos.z+Fn.z*y,k=D-E,H=N-b,z=Math.hypot(k,H),U=T.R+3-z;if(U>0){re.pos.x+=k/z*U,re.pos.z+=H/z*U,Math.abs(re.v)>1&&($t.shake=Math.min(1,Math.abs(re.v)/10)),re.v*=-.25,re.throttle*=.3;break}}}for(const T of nc)for(const E of[8,0,-9]){const b=re.pos.x+Fn.x*E,y=re.pos.z+Fn.z*E,D=T.position.x-b,N=T.position.z-y,k=Math.hypot(D,N);k<3.4&&k>.01&&(T.position.x+=D/k*(3.4-k),T.position.z+=N/k*(3.4-k),re.v*=.985)}{const T=Dl(8,0),E=Dl(-9,0),b=Dl(0,-2.6),y=Dl(0,2.6),D=1-Math.exp(-t*2.5);Gi.y+=((T+E+b+y)/4-Gi.y)*D,Gi.p+=(Math.atan2(T-E,17)-Gi.p)*D,Gi.r+=(-Math.atan2(y-b,5.2)-Gi.r)*D;const N=Math.max(0,re.v),k=.075*Kn(1.5,8,N)-.04*Kn(8,16,N),H=Math.max(-.16,Math.min(.16,re.yawRate*re.v*.03));sn.position.set(re.pos.x,Gi.y-.05-.12*Kn(2,9,N)+.1*Kn(9,16,N),re.pos.z),sn.rotation.set(Gi.r-H,re.head,Gi.p+k),sn.updateMatrixWorld()}const m=Math.max(0,-(Gi.p-Yp)/Math.max(t,.001))*25;Yp=Gi.p;const x=re.pos.x-Fn.x*11,v=re.pos.z-Fn.z*11;Nh+=t,Nh>.35&&(Nh=0,Kr.unshift([x,v]),Kr.length>Vl-1&&Kr.pop());{const T=io.uniforms.uTrail.value;let E=0,b=x,y=v;T[0].set(x,v,0,0),Kr.forEach(([D,N],k)=>{E+=Math.hypot(D-b,N-y),b=D,y=N,T[k+1].set(D,N,E,0)}),io.uniforms.uTrailN.value=Kr.length+1}Dr.rotation.y+=t*2.4,vm.update(Pt,ot.night,.5+Ie.storm*.8);{const T=Ra.attributes.position,E=.5+Math.min(1,Math.abs(re.v)/12);for(let b=0;b<T.count;b++){const y=Fp[b*3],D=Fp[b*3+1],N=-y;T.setZ(b,Math.sin(N*4.2-Pt*9*E+D*1.5)*.12*N),T.setX(b,y+Math.sin(N*3-Pt*7)*.02*N)}T.needsUpdate=!0,Ra.computeVertexNormals()}const g=Math.min(1.6,Math.abs(re.v)/9),d=(T,E)=>{let b=T*t;for(;b>0;)(b>=1||Math.random()<b)&&E(),b-=1};for(const T of[1,-1])d(150*g*(1+m),()=>{const E=6.2+Math.random()*3.2,b=bi(E);Rl(E,.12,T*b*1.02,1+Math.random(),1.2+Math.random()*2.6*g,T*(1.5+Math.random()*3)*g,.6+Math.random()*.5,.3+Math.random()*.35,.35)}),d(70*g,()=>{const E=-9+Math.random()*14,b=bi(E);Rl(E,.05,T*b*1.05,-.5,.1+Math.random()*.3,T*(.4+Math.random()*1.2),1.6+Math.random()*1.4,.45+Math.random()*.5,.15)});if(g>.7)for(const T of[1,-1])d(90*(g-.6)*(1+m*2),()=>{const E=8.4+Math.random()*1.8,b=bi(E);Rl(E,.4,T*b*1.05,2+Math.random()*2,3+Math.random()*4*g,T*(3+Math.random()*4)*g,.7+Math.random()*.5,.18+Math.random()*.25,.6)});d(150*g,()=>{const T=(Math.random()*2-1)*2.6;Rl(ui-.2,.15,T,-1-Math.random()*2,.6+Math.random()*1.6*g,T*.5+(Math.random()-.5),3.5+Math.random()*3,.6+Math.random()*.8,0)});for(let T=0;T<gs;T++){if(or[T]>=Ql[T]){Uu[T]=0;continue}or[T]+=t;const E=T*3,b=hi(Ci[E],Ci[E+2],Pt,ot.amp)+.04;Ci[E+1]>b?qi[E+1]-=9.8*t:(Ci[E+1]=b,qi[E+1]=0,qi[E]*=.96,qi[E+2]*=.96),Ci[E]+=qi[E]*t,Ci[E+1]+=qi[E+1]*t,Ci[E+2]+=qi[E+2]*t;const y=or[T]/Ql[T];Uu[T]=Math.min(1,or[T]*8)*(1-y)*(1-y)*.75,mm[T]=Rf[T]*(1+y*1.3)}To.attributes.position.needsUpdate=To.attributes.aAlpha.needsUpdate=To.attributes.aSize.needsUpdate=!0,PS(t,Math.max(0,Math.abs(re.throttle)));for(const T of nc){const E=T.position.x,b=T.position.z;T.position.y=hi(E,b,Pt,ot.amp)-.25,T.rotation.set((hi(E,b+1,Pt,ot.amp)-hi(E,b-1,Pt,ot.amp))*.35,0,-(hi(E+1,b,Pt,ot.amp)-hi(E-1,b,Pt,ot.amp))*.35);const y=T.userData,D=Math.sin(Pt*2.2+y.ph)>.75;y.lm.color.copy(y.base).multiplyScalar(D?1+ot.night*6:.25)}for(const T of Cc)T.position.x-re.pos.x>ns/2?T.position.x-=ns:T.position.x-re.pos.x<-ns/2&&(T.position.x+=ns),T.position.z-re.pos.z>ns/2?T.position.z-=ns:T.position.z-re.pos.z<-ns/2&&(T.position.z+=ns);if($t.mode===2)Tt.position.set(.9,5.7,0),sn.localToWorld(Tt.position),Tt.quaternion.copy(sn.quaternion).multiply(gb);else{$t.mode===1?$t.yaw+=t*.12:n-$t.lastDrag>2.5&&($t.yaw+=(.45-$t.yaw)*(1-Math.exp(-t*.7)));const T=re.head+Math.PI+$t.yaw;jp.copy(re.pos).addScaledVector(Fn,4).setY(3),Zr.set(Math.cos(T)*Math.cos($t.pitch),0,-Math.sin(T)*Math.cos($t.pitch)).multiplyScalar($t.dist).add(re.pos),Zr.y=Math.max($t.dist*Math.sin($t.pitch)+2.5,hi(Zr.x,Zr.z,Pt,ot.amp)+1.2);const E=n-$t.lastDrag<.15;if(Tt.position.lerp(Zr,1-Math.exp(-t*(E?14:4))),Tt.lookAt(jp),mb){const b=D=>D.d-(D.type==="me"?1e3:0);let y=null;for(const D of Bn.foes)!D.dead&&D.d<400&&(!y||b(D)<b(y))&&(y=D);if(y){Sn.set(y.pos.x-re.pos.x,0,y.pos.z-re.pos.z).normalize();const D=y.type==="me"?2.4:y.type==="vutrang"?1.5:1;Tt.position.set(y.pos.x+(-Sn.x*15+Sn.z*9)*D,3.5*D,y.pos.z+(-Sn.z*15-Sn.x*9)*D),Tt.lookAt(y.pos.x,1.6*D,y.pos.z)}}la==="truso"&&(Tt.position.set(-12,14,40),Tt.lookAt(-12,14,-70)),la==="truso2"&&(Tt.position.set(70,9,70),Tt.lookAt(-15,10,-60)),la==="tau"&&(Tt.position.set(re.pos.x+13,4.2,re.pos.z+17),Tt.lookAt(re.pos.x-1,3,re.pos.z)),la==="tau2"&&(Tt.position.set(re.pos.x-16,7,re.pos.z+12),Tt.lookAt(re.pos.x,3,re.pos.z))}Sc.position.set(Tt.position.x,0,Tt.position.z);const M=io.uniforms;M.uTime.value=Pt,M.uBoat.value.set(re.pos.x,re.pos.z),M.uFwd.value.set(Fn.x,Fn.z),M.uSpeed.value=Math.abs(re.v),lo.getWorldPosition(M.uSpotPos.value),lo.target.getWorldPosition(Sn),M.uSpotDir.value.copy(Sn).sub(M.uSpotPos.value).normalize(),so.position.copy(Tt.position),bc.uniforms.uTime.value=Pt,ls.position.copy(Tt.position),Pc.position.copy(Tt.position),Ji.position.copy(sn.position).addScaledVector(ra,80),Ji.target.position.copy(sn.position),St("spd").textContent=Math.round(Math.abs(re.v)*1.944),vb.style.setProperty("--p",Math.min(1,Math.abs(re.v)/Uh).toFixed(3));const _=((90-wi.radToDeg(re.head))%360+360)%360;if(St("hd").textContent=`Hướng ${String(Math.round(_)).padStart(3,"0")}° · Ga ${Math.round(re.throttle*100)}%`,db.style.top=Cm(re.throttle)+"px",Ot){const T=Ot,E=T.ctx.currentTime,b=Math.abs(re.throttle),y=34+b*62+Math.abs(re.v)*1.6;T.o1.frequency.setTargetAtTime(y,E,.15),T.o2.frequency.setTargetAtTime(y*.502,E,.15),T.lp.frequency.setTargetAtTime(220+b*900,E,.2),T.ng.gain.setTargetAtTime(Math.min(1,Math.abs(re.v)/Uh)*.35,E,.3),T.master.gain.setTargetAtTime(cs?.16:0,E,.1)}ab(t,n),Bn.update(t,n,Pt),Gf.update(t,Pt),Z2(),ec.uniforms.uScale.value=_n.domElement.height/(2*Math.tan(wi.degToRad(Tt.fov/2))),If.uniforms.uScale.value=ec.uniforms.uScale.value,Of.uniforms.uTime.value=Pt%10,$t.shake*=Math.exp(-t*3);const I=Tt.quaternion.clone(),A=1+$t.shake*12;$t.mode!==2&&(Tt.rotateX((Math.sin(Pt*1.7)*.0018+Math.sin(Pt*4.3)*7e-4)*A+(Math.random()-.5)*$t.shake*.03),Tt.rotateY((Math.sin(Pt*1.3+1)*.002+Math.sin(Pt*3.7)*6e-4)*A),Tt.rotateZ(Math.sin(Pt*.9)*.003)),zs.render(),Tt.quaternion.copy(I),$p&&($p=!1,St("go").disabled=!1,St("go").textContent="Bắt đầu lái",Zn.get("vao")==="1"&&St("go").onclick(),Zn.get("ket")==="1"&&(Ie.tEnd=Ie.t0+386,Ie.score=650,Ie.checked=7,Ie.caught=3,ym())),i||requestAnimationFrame(()=>Xf())}const Im=[],Zp={go:"thuyen-go",hang:"tau-hang",toc:"xuong-cao-toc"};function Fh(i,{len:e,h:t,rotY:n=0,yMin:s=0}){const o=new yt;i.rotation.y=wi.degToRad(n),o.add(i);const r=new fs().setFromObject(o),a=r.getSize(new C),l=e?e/Math.max(a.x,.001):Math.min(2/Math.max(a.x,a.z,.001),t/Math.max(a.y,.001));i.scale.multiplyScalar(l),r.setFromObject(o);const c=r.getCenter(new C);return i.position.x-=c.x,i.position.z-=c.z,i.position.y+=s-r.min.y,o.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),o}(async()=>{let i;try{const t=await fetch("./models/manifest.json",{cache:"no-cache"});if(!t.ok)return;i=(await t.json()).models||{}}catch{return}const e=new d2;for(const[t,n]of Object.entries(i)){let s;try{s=await e.loadAsync("./models/"+n.file)}catch{console.warn("Không nạp được mô hình",t,"— giữ mô hình dựng bằng mã.");continue}const o=s.scene;if(t==="tau-hq")RS.forEach(r=>r.visible=!1),sn.add(Fh(o,{len:rs,rotY:n.rotY,yMin:n.yMin??-1.2}));else if(t.startsWith("nui-da-")){const r=Fh(o,{h:rr,rotY:n.rotY,yMin:-.05});for(const a of Cc)for(const l of a.children)l.userData.model===t&&(l.children.forEach(c=>c.visible=!1),l.add(r.clone()))}else{const r=Object.keys(Zp).find(a=>Zp[a]===t);if(!r)continue;for(const a of Fi)a.kind===r&&(a.g.children.forEach(l=>{l.userData.lamp||(l.visible=!1)}),a.g.add(Fh(o.clone(),{len:a.L,rotY:n.rotY,yMin:n.yMin??-.75})))}Im.push(t)}})();window.__g={game:Ie,vessels:Fi,ship:re,cam:$t,choice:Cn,applyChoice:Nr,CD:Bn,pilot:et};globalThis.__OHMYGAME_PLAYTEST__={snapshot:()=>({buoi:Cn.t,thoiTiet:Cn.w,started:!!Ie.started,over:!!Ie.over,caught:Ie.caught,checked:Ie.checked,score:Ie.score,speedKn:Math.round(Math.abs(re.v)*1.944),pos:[Math.round(re.pos.x),Math.round(re.pos.z)],models:Im.slice(),pixelRatio:_n.getPixelRatio(),ao:pi.enabled,fps:Math.round(Gu),hc:Bn.snap(),bn:Gf.snap(),lai:{tap:et.tapOn,theo:et.follow?et.follow.name:"",giu:et.holdHead!==null,ne:Math.round(et.avoid*100)/100,banhLai:Math.round(re.rudder*100)/100}}),step:i=>{Ie.perf.acc=-1e9;for(let e=0;e<Math.round(i/33.3);e++)Xf(1/30);Lm.getDelta(),Ie.perf.acc=0,Ie.perf.n=0}};Xf();addEventListener("resize",()=>{Tt.aspect=innerWidth/innerHeight,Tt.fov=am(),Tt.updateProjectionMatrix(),_n.setSize(innerWidth,innerHeight),zs.setSize(innerWidth,innerHeight),Sm.uniforms.uPx.value.set(1/innerWidth,1/innerHeight)});
