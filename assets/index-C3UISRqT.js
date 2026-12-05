(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cf="170",fg=0,fd=1,dg=2,S0=1,b0=2,Ns=3,qs=0,Jn=1,vn=2,Zn=0,Fo=1,Pi=2,dd=3,pd=4,w0=5,is=100,pg=101,mg=102,gg=103,vg=104,pa=200,xg=201,_g=202,Mg=203,tu=204,nu=205,iu=206,yg=207,su=208,Sg=209,bg=210,wg=211,Tg=212,Eg=213,Ag=214,ou=0,ru=1,au=2,Pr=3,lu=4,cu=5,hu=6,uu=7,T0=0,Rg=1,Cg=2,uo=0,E0=1,A0=2,R0=3,hf=4,Pg=5,C0=6,P0=7,md="attached",Lg="detached",L0=300,Lr=301,Ir=302,fu=303,du=304,Ec=306,Wn=1e3,co=1001,lc=1002,Qn=1003,I0=1004,ma=1005,xi=1006,Kl=1007,zs=1008,_s=1009,D0=1010,N0=1011,Da=1012,uf=1013,Bo=1014,rs=1015,Li=1016,ff=1017,df=1018,Ho=1020,U0=35902,F0=1021,z0=1022,Ci=1023,O0=1024,k0=1025,Sr=1026,Vo=1027,pf=1028,mf=1029,B0=1030,gf=1031,vf=1033,Zl=33776,Jl=33777,Ql=33778,ec=33779,pu=35840,mu=35841,gu=35842,vu=35843,xu=36196,_u=37492,Mu=37496,yu=37808,Su=37809,bu=37810,wu=37811,Tu=37812,Eu=37813,Au=37814,Ru=37815,Cu=37816,Pu=37817,Lu=37818,Iu=37819,Du=37820,Nu=37821,tc=36492,Uu=36494,Fu=36495,H0=36283,zu=36284,Ou=36285,ku=36286,Na=2300,Ua=2301,Jc=2302,gd=2400,vd=2401,xd=2402,Ig=2500,Dg=0,V0=1,Bu=2,Ng=3200,Ug=3201,xf=0,Fg=1,ao="",kt="srgb",fi="srgb-linear",Ac="linear",nn="srgb",jo=7680,_d=519,zg=512,Og=513,kg=514,G0=515,Bg=516,Hg=517,Vg=518,Gg=519,Hu=35044,Gn=35048,Md="300 es",Os=2e3,cc=2001;class Vr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const ti=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let yd=1234567;const wa=Math.PI/180,Dr=180/Math.PI;function Wi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ti[i&255]+ti[i>>8&255]+ti[i>>16&255]+ti[i>>24&255]+"-"+ti[e&255]+ti[e>>8&255]+"-"+ti[e>>16&15|64]+ti[e>>24&255]+"-"+ti[t&63|128]+ti[t>>8&255]+"-"+ti[t>>16&255]+ti[t>>24&255]+ti[n&255]+ti[n>>8&255]+ti[n>>16&255]+ti[n>>24&255]).toLowerCase()}function Pn(i,e,t){return Math.max(e,Math.min(t,i))}function _f(i,e){return(i%e+e)%e}function Wg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Xg(i,e,t){return i!==e?(t-i)/(e-i):0}function Ta(i,e,t){return(1-t)*i+t*e}function qg(i,e,t,n){return Ta(i,e,1-Math.exp(-t*n))}function $g(i,e=1){return e-Math.abs(_f(i,e*2)-e)}function Yg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Kg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zg(i,e){return i+Math.random()*(e-i)}function Jg(i){return i*(.5-Math.random())}function Qg(i){i!==void 0&&(yd=i);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ev(i){return i*wa}function tv(i){return i*Dr}function nv(i){return(i&i-1)===0&&i!==0}function iv(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sv(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ov(i,e,t,n,s){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),u=r((e-n)/2),v=o((n-e)/2),g=r((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*v,a*c);break;case"YXY":i.set(l*v,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*v,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ss(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Di={DEG2RAD:wa,RAD2DEG:Dr,generateUUID:Wi,clamp:Pn,euclideanModulo:_f,mapLinear:Wg,inverseLerp:Xg,lerp:Ta,damp:qg,pingpong:$g,smoothstep:Yg,smootherstep:jg,randInt:Kg,randFloat:Zg,randFloatSpread:Jg,seededRandom:Qg,degToRad:ev,radToDeg:tv,isPowerOfTwo:nv,ceilPowerOfTwo:iv,floorPowerOfTwo:sv,setQuaternionFromProperEuler:ov,normalize:sn,denormalize:ss};class Te{constructor(e=0,t=0){Te.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ct{constructor(e,t,n,s,o,r,a,l,c){Ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c)}set(e,t,n,s,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],v=n[5],g=n[8],x=s[0],p=s[3],m=s[6],d=s[1],S=s[4],M=s[7],N=s[2],A=s[5],w=s[8];return o[0]=r*x+a*d+l*N,o[3]=r*p+a*S+l*A,o[6]=r*m+a*M+l*w,o[1]=c*x+h*d+f*N,o[4]=c*p+h*S+f*A,o[7]=c*m+h*M+f*w,o[2]=u*x+v*d+g*N,o[5]=u*p+v*S+g*A,o[8]=u*m+v*M+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*r-a*c,u=a*l-h*o,v=c*o-r*l,g=t*f+n*u+s*v;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*r)*x,e[3]=u*x,e[4]=(h*t-s*l)*x,e[5]=(s*o-a*t)*x,e[6]=v*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-s*c,s*l,-s*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Qc.makeScale(e,t)),this}rotate(e){return this.premultiply(Qc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Qc=new Ct;function W0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rv(){const i=Fa("canvas");return i.style.display="block",i}const Sd={};function ga(i){i in Sd||(Sd[i]=!0,console.warn(i))}function av(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function lv(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cv(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const zt={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===nn&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===nn&&(i.r=br(i.r),i.g=br(i.g),i.b=br(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ao?Ac:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const bd=[.64,.33,.3,.6,.15,.06],wd=[.2126,.7152,.0722],Td=[.3127,.329],Ed=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);zt.define({[fi]:{primaries:bd,whitePoint:Td,transfer:Ac,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:wd,workingColorSpaceConfig:{unpackColorSpace:kt},outputColorSpaceConfig:{drawingBufferColorSpace:kt}},[kt]:{primaries:bd,whitePoint:Td,transfer:nn,toXYZ:Ed,fromXYZ:Ad,luminanceCoefficients:wd,outputColorSpaceConfig:{drawingBufferColorSpace:kt}}});let Ko;class hv{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ko===void 0&&(Ko=Fa("canvas")),Ko.width=e.width,Ko.height=e.height;const n=Ko.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ko}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fa("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Vs(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vs(t[n]/255)*255):t[n]=Vs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uv=0;class X0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uv++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(eh(s[r].image)):o.push(eh(s[r]))}else o=eh(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hv.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fv=0;class Dn extends Vr{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,n=co,s=co,o=xi,r=zs,a=Ci,l=_s,c=Dn.DEFAULT_ANISOTROPY,h=ao){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=Wi(),this.name="",this.source=new X0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==L0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wn:e.x=e.x-Math.floor(e.x);break;case co:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wn:e.y=e.y-Math.floor(e.y);break;case co:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=L0;Dn.DEFAULT_ANISOTROPY=1;class qt{constructor(e=0,t=0,n=0,s=1){qt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],v=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+v+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(v+1)/2,N=(m+1)/2,A=(h+u)/4,w=(f+x)/4,E=(g+p)/4;return S>M&&S>N?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=A/n,o=w/n):M>N?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=A/s,o=E/s):N<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),n=w/o,s=E/o),this.set(n,s,o,t),this}let d=Math.sqrt((p-g)*(p-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(d)<.001&&(d=1),this.x=(p-g)/d,this.y=(f-x)/d,this.z=(u-h)/d,this.w=Math.acos((c+v+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dv extends Vr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new X0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _i extends dv{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class q0 extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=co,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pv extends Dn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=co,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3];const u=o[r+0],v=o[r+1],g=o[r+2],x=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=v,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==u||c!==v||h!==g){let p=1-a;const m=l*u+c*v+h*g+f*x,d=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const N=Math.sqrt(S),A=Math.atan2(N,m*d);p=Math.sin(p*A)/N,a=Math.sin(a*A)/N}const M=a*d;if(l=l*p+u*M,c=c*p+v*M,h=h*p+g*M,f=f*p+x*M,p===1-a){const N=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=N,c*=N,h*=N,f*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=o[r],u=o[r+1],v=o[r+2],g=o[r+3];return e[t]=a*g+h*f+l*v-c*u,e[t+1]=l*g+h*u+c*f-a*v,e[t+2]=c*g+h*v+a*u-l*f,e[t+3]=h*g-a*f-l*u-c*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(o/2),u=l(n/2),v=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*v*g,this._y=c*v*f-u*h*g,this._z=c*h*g+u*v*f,this._w=c*h*f-u*v*g;break;case"YXZ":this._x=u*h*f+c*v*g,this._y=c*v*f-u*h*g,this._z=c*h*g-u*v*f,this._w=c*h*f+u*v*g;break;case"ZXY":this._x=u*h*f-c*v*g,this._y=c*v*f+u*h*g,this._z=c*h*g+u*v*f,this._w=c*h*f-u*v*g;break;case"ZYX":this._x=u*h*f-c*v*g,this._y=c*v*f+u*h*g,this._z=c*h*g-u*v*f,this._w=c*h*f+u*v*g;break;case"YZX":this._x=u*h*f+c*v*g,this._y=c*v*f+u*h*g,this._z=c*h*g-u*v*f,this._w=c*h*f-u*v*g;break;case"XZY":this._x=u*h*f-c*v*g,this._y=c*v*f-u*h*g,this._z=c*h*g+u*v*f,this._w=c*h*f+u*v*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){const v=.5/Math.sqrt(u+1);this._w=.25/v,this._x=(h-l)*v,this._y=(o-c)*v,this._z=(r-s)*v}else if(n>a&&n>f){const v=2*Math.sqrt(1+n-a-f);this._w=(h-l)/v,this._x=.25*v,this._y=(s+r)/v,this._z=(o+c)/v}else if(a>f){const v=2*Math.sqrt(1+a-n-f);this._w=(o-c)/v,this._x=(s+r)/v,this._y=.25*v,this._z=(l+h)/v}else{const v=2*Math.sqrt(1+f-n-a);this._w=(r-s)/v,this._x=(o+c)/v,this._y=(l+h)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const v=1-t;return this._w=v*r+t*this._w,this._x=v*n+t*this._x,this._y=v*s+t*this._y,this._z=v*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*s-a*n),h=2*(a*t-o*s),f=2*(o*n-r*t);return this.x=t+l*c+r*f-a*h,this.y=n+l*h+a*c-o*f,this.z=s+l*f+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Pn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const th=new C,Rd=new bi;class Ms{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Zi):Zi.fromBufferAttribute(o,r),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),nl.subVectors(this.max,Zr),Zo.subVectors(e.a,Zr),Jo.subVectors(e.b,Zr),Qo.subVectors(e.c,Zr),js.subVectors(Jo,Zo),Ks.subVectors(Qo,Jo),bo.subVectors(Zo,Qo);let t=[0,-js.z,js.y,0,-Ks.z,Ks.y,0,-bo.z,bo.y,js.z,0,-js.x,Ks.z,0,-Ks.x,bo.z,0,-bo.x,-js.y,js.x,0,-Ks.y,Ks.x,0,-bo.y,bo.x,0];return!nh(t,Zo,Jo,Qo,nl)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,Zo,Jo,Qo,nl))?!1:(il.crossVectors(js,Ks),t=[il.x,il.y,il.z],nh(t,Zo,Jo,Qo,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const As=[new C,new C,new C,new C,new C,new C,new C,new C],Zi=new C,tl=new Ms,Zo=new C,Jo=new C,Qo=new C,js=new C,Ks=new C,bo=new C,Zr=new C,nl=new C,il=new C,wo=new C;function nh(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){wo.fromArray(i,o);const a=s.x*Math.abs(wo.x)+s.y*Math.abs(wo.y)+s.z*Math.abs(wo.z),l=e.dot(wo),c=t.dot(wo),h=n.dot(wo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const mv=new Ms,Jr=new C,ih=new C;class ys{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):mv.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);const t=Jr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(ih)),this.expandByPoint(Jr.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rs=new C,sh=new C,sl=new C,Zs=new C,oh=new C,ol=new C,rh=new C;class qa{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rs.copy(this.origin).addScaledVector(this.direction,t),Rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),sl.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(sh);const o=e.distanceTo(t)*.5,r=-this.direction.dot(sl),a=Zs.dot(this.direction),l=-Zs.dot(sl),c=Zs.lengthSq(),h=Math.abs(1-r*r);let f,u,v,g;if(h>0)if(f=r*l-a,u=r*a-l,g=o*h,f>=0)if(u>=-g)if(u<=g){const x=1/h;f*=x,u*=x,v=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),v=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),v=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),v=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-o,-l),o),v=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),v=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),v=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(sh).addScaledVector(sl,u),v}intersectSphere(e,t){Rs.subVectors(e.center,this.origin);const n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Rs)!==null}intersectTriangle(e,t,n,s,o){oh.subVectors(t,e),ol.subVectors(n,e),rh.crossVectors(oh,ol);let r=this.direction.dot(rh),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Zs.subVectors(this.origin,e);const l=a*this.direction.dot(ol.crossVectors(Zs,ol));if(l<0)return null;const c=a*this.direction.dot(oh.cross(Zs));if(c<0||l+c>r)return null;const h=-a*Zs.dot(rh);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,s,o,r,a,l,c,h,f,u,v,g,x,p){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,l,c,h,f,u,v,g,x,p)}set(e,t,n,s,o,r,a,l,c,h,f,u,v,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=v,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/er.setFromMatrixColumn(e,0).length(),o=1/er.setFromMatrixColumn(e,1).length(),r=1/er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const u=r*h,v=r*f,g=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=v+g*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=g+v*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,v=l*f,g=c*h,x=c*f;t[0]=u+x*a,t[4]=g*a-v,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=v*a-g,t[6]=x+u*a,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,v=l*f,g=c*h,x=c*f;t[0]=u-x*a,t[4]=-r*f,t[8]=g+v*a,t[1]=v+g*a,t[5]=r*h,t[9]=x-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,v=r*f,g=a*h,x=a*f;t[0]=l*h,t[4]=g*c-v,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=v*c-g,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,v=r*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=g*f+v,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=v*f+g,t[10]=u-x*f}else if(e.order==="XZY"){const u=r*l,v=r*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=r*h,t[9]=v*f-g,t[2]=g*f-v,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gv,e,vv)}lookAt(e,t,n){const s=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),Js.crossVectors(n,Ei),Js.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),Js.crossVectors(n,Ei)),Js.normalize(),rl.crossVectors(Ei,Js),s[0]=Js.x,s[4]=rl.x,s[8]=Ei.x,s[1]=Js.y,s[5]=rl.y,s[9]=Ei.y,s[2]=Js.z,s[6]=rl.z,s[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],v=n[13],g=n[2],x=n[6],p=n[10],m=n[14],d=n[3],S=n[7],M=n[11],N=n[15],A=s[0],w=s[4],E=s[8],b=s[12],y=s[1],L=s[5],P=s[9],F=s[13],H=s[2],O=s[6],U=s[10],V=s[14],z=s[3],K=s[7],X=s[11],ee=s[15];return o[0]=r*A+a*y+l*H+c*z,o[4]=r*w+a*L+l*O+c*K,o[8]=r*E+a*P+l*U+c*X,o[12]=r*b+a*F+l*V+c*ee,o[1]=h*A+f*y+u*H+v*z,o[5]=h*w+f*L+u*O+v*K,o[9]=h*E+f*P+u*U+v*X,o[13]=h*b+f*F+u*V+v*ee,o[2]=g*A+x*y+p*H+m*z,o[6]=g*w+x*L+p*O+m*K,o[10]=g*E+x*P+p*U+m*X,o[14]=g*b+x*F+p*V+m*ee,o[3]=d*A+S*y+M*H+N*z,o[7]=d*w+S*L+M*O+N*K,o[11]=d*E+S*P+M*U+N*X,o[15]=d*b+S*F+M*V+N*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],v=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+o*l*f-s*c*f-o*a*u+n*c*u+s*a*v-n*l*v)+x*(+t*l*v-t*c*u+o*r*u-s*r*v+s*c*h-o*l*h)+p*(+t*c*f-t*a*v-o*r*f+n*r*v+o*a*h-n*c*h)+m*(-s*a*h-t*l*f+t*a*u+s*r*f-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],v=e[11],g=e[12],x=e[13],p=e[14],m=e[15],d=f*p*c-x*u*c+x*l*v-a*p*v-f*l*m+a*u*m,S=g*u*c-h*p*c-g*l*v+r*p*v+h*l*m-r*u*m,M=h*x*c-g*f*c+g*a*v-r*x*v-h*a*m+r*f*m,N=g*f*l-h*x*l-g*a*u+r*x*u+h*a*p-r*f*p,A=t*d+n*S+s*M+o*N;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=d*w,e[1]=(x*u*o-f*p*o-x*s*v+n*p*v+f*s*m-n*u*m)*w,e[2]=(a*p*o-x*l*o+x*s*c-n*p*c-a*s*m+n*l*m)*w,e[3]=(f*l*o-a*u*o-f*s*c+n*u*c+a*s*v-n*l*v)*w,e[4]=S*w,e[5]=(h*p*o-g*u*o+g*s*v-t*p*v-h*s*m+t*u*m)*w,e[6]=(g*l*o-r*p*o-g*s*c+t*p*c+r*s*m-t*l*m)*w,e[7]=(r*u*o-h*l*o+h*s*c-t*u*c-r*s*v+t*l*v)*w,e[8]=M*w,e[9]=(g*f*o-h*x*o-g*n*v+t*x*v+h*n*m-t*f*m)*w,e[10]=(r*x*o-g*a*o+g*n*c-t*x*c-r*n*m+t*a*m)*w,e[11]=(h*a*o-r*f*o-h*n*c+t*f*c+r*n*v-t*a*v)*w,e[12]=N*w,e[13]=(h*x*s-g*f*s+g*n*u-t*x*u-h*n*p+t*f*p)*w,e[14]=(g*a*s-r*x*s-g*n*l+t*x*l+r*n*p-t*a*p)*w,e[15]=(r*f*s-h*a*s+h*n*l-t*f*l-r*n*u+t*a*u)*w,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,f=a+a,u=o*c,v=o*h,g=o*f,x=r*h,p=r*f,m=a*f,d=l*c,S=l*h,M=l*f,N=n.x,A=n.y,w=n.z;return s[0]=(1-(x+m))*N,s[1]=(v+M)*N,s[2]=(g-S)*N,s[3]=0,s[4]=(v-M)*A,s[5]=(1-(u+m))*A,s[6]=(p+d)*A,s[7]=0,s[8]=(g+S)*w,s[9]=(p-d)*w,s[10]=(1-(u+x))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=er.set(s[0],s[1],s[2]).length();const r=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Ji.copy(this);const c=1/o,h=1/r,f=1/a;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=f,Ji.elements[9]*=f,Ji.elements[10]*=f,t.setFromRotationMatrix(Ji),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=Os){const l=this.elements,c=2*o/(t-e),h=2*o/(n-s),f=(t+e)/(t-e),u=(n+s)/(n-s);let v,g;if(a===Os)v=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===cc)v=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=Os){const l=this.elements,c=1/(t-e),h=1/(n-s),f=1/(r-o),u=(t+e)*c,v=(n+s)*h;let g,x;if(a===Os)g=(r+o)*f,x=-2*f;else if(a===cc)g=o*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-v,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const er=new C,Ji=new dt,gv=new C(0,0,0),vv=new C(1,1,1),Js=new C,rl=new C,Ei=new C,Cd=new dt,Pd=new bi;class $i{constructor(e=0,t=0,n=0,s=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,v),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,v),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,v),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Pn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-Pn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,v),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Cd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class Mf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xv=0;const Ld=new C,tr=new bi,Cs=new dt,al=new C,Qr=new C,_v=new C,Mv=new bi,Id=new C(1,0,0),Dd=new C(0,1,0),Nd=new C(0,0,1),Ud={type:"added"},yv={type:"removed"},nr={type:"childadded",child:null},ah={type:"childremoved",child:null};class pn extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xv++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new C,t=new $i,n=new bi,s=new C(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ct}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.multiply(tr),this}rotateOnWorldAxis(e,t){return tr.setFromAxisAngle(e,t),this.quaternion.premultiply(tr),this}rotateX(e){return this.rotateOnAxis(Id,e)}rotateY(e){return this.rotateOnAxis(Dd,e)}rotateZ(e){return this.rotateOnAxis(Nd,e)}translateOnAxis(e,t){return Ld.copy(e).applyQuaternion(this.quaternion),this.position.add(Ld.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Id,e)}translateY(e){return this.translateOnAxis(Dd,e)}translateZ(e){return this.translateOnAxis(Nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?al.copy(e):al.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(Qr,al,this.up):Cs.lookAt(al,Qr,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Cs),this.quaternion.premultiply(tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ud),nr.child=e,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yv),ah.child=e,this.dispatchEvent(ah),ah.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ud),nr.child=e,this.dispatchEvent(nr),nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,_v),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,Mv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),v=r(e.animations),g=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),v.length>0&&(n.animations=v),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}pn.DEFAULT_UP=new C(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qi=new C,Ps=new C,lh=new C,Ls=new C,ir=new C,sr=new C,Fd=new C,ch=new C,hh=new C,uh=new C,fh=new qt,dh=new qt,ph=new qt;class Gi{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qi.subVectors(e,t),s.cross(Qi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Qi.subVectors(s,t),Ps.subVectors(n,t),lh.subVectors(e,t);const r=Qi.dot(Qi),a=Qi.dot(Ps),l=Qi.dot(lh),c=Ps.dot(Ps),h=Ps.dot(lh),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,v=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-v-g,g,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ls)===null?!1:Ls.x>=0&&Ls.y>=0&&Ls.x+Ls.y<=1}static getInterpolation(e,t,n,s,o,r,a,l){return this.getBarycoord(e,t,n,s,Ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Ls.x),l.addScaledVector(r,Ls.y),l.addScaledVector(a,Ls.z),l)}static getInterpolatedAttribute(e,t,n,s,o,r){return fh.setScalar(0),dh.setScalar(0),ph.setScalar(0),fh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),ph.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(fh,o.x),r.addScaledVector(dh,o.y),r.addScaledVector(ph,o.z),r}static isFrontFacing(e,t,n,s){return Qi.subVectors(n,t),Ps.subVectors(e,t),Qi.cross(Ps).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Ps.subVectors(this.a,this.b),Qi.cross(Ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return Gi.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return Gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;ir.subVectors(s,n),sr.subVectors(o,n),ch.subVectors(e,n);const l=ir.dot(ch),c=sr.dot(ch);if(l<=0&&c<=0)return t.copy(n);hh.subVectors(e,s);const h=ir.dot(hh),f=sr.dot(hh);if(h>=0&&f<=h)return t.copy(s);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(ir,r);uh.subVectors(e,o);const v=ir.dot(uh),g=sr.dot(uh);if(g>=0&&v<=g)return t.copy(o);const x=v*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(sr,a);const p=h*g-v*f;if(p<=0&&f-h>=0&&v-g>=0)return Fd.subVectors(o,s),a=(f-h)/(f-h+(v-g)),t.copy(s).addScaledVector(Fd,a);const m=1/(p+x+u);return r=x*m,a=u*m,t.copy(n).addScaledVector(ir,r).addScaledVector(sr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},ll={h:0,s:0,l:0};function mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=_f(e,1),t=Pn(t,0,1),n=Pn(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=mh(r,o,e+1/3),this.g=mh(r,o,e),this.b=mh(r,o,e-1/3)}return zt.toWorkingColorSpace(this,s),this}setStyle(e,t=kt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=kt){const n=$0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}copyLinearToSRGB(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=kt){return zt.fromWorkingColorSpace(ni.copy(this),e),Math.round(Pn(ni.r*255,0,255))*65536+Math.round(Pn(ni.g*255,0,255))*256+Math.round(Pn(ni.b*255,0,255))}getHexString(e=kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.fromWorkingColorSpace(ni.copy(this),t);const n=ni.r,s=ni.g,o=ni.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case n:l=(s-o)/f+(s<o?6:0);break;case s:l=(o-n)/f+2;break;case o:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=zt.workingColorSpace){return zt.fromWorkingColorSpace(ni.copy(this),t),e.r=ni.r,e.g=ni.g,e.b=ni.b,e}getStyle(e=kt){zt.fromWorkingColorSpace(ni.copy(this),e);const t=ni.r,n=ni.g,s=ni.b;return e!==kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(ll);const n=Ta(Qs.h,ll.h,t),s=Ta(Qs.s,ll.s,t),o=Ta(Qs.l,ll.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ni=new Fe;Fe.NAMES=$0;let Sv=0;class Xi extends Vr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sv++}),this.uuid=Wi(),this.name="",this.blending=Fo,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fo&&(n.blending=this.blending),this.side!==qs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tu&&(n.blendSrc=this.blendSrc),this.blendDst!==nu&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_d&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Tn extends Xi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=T0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new C,cl=new Te;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hu,this.updateRanges=[],this.gpuType=rs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)cl.fromBufferAttribute(this,t),cl.applyMatrix3(e),this.setXY(t,cl.x,cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ss(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ss(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ss(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ss(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),o=sn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hu&&(e.usage=this.usage),e}}class Y0 extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class j0 extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let bv=0;const Oi=new dt,gh=new pn,or=new C,Ai=new Ms,ea=new Ms,On=new C;class $t extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W0(e)?j0:Y0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Ct().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,n){return Oi.makeTranslation(e,t,n),this.applyMatrix4(Oi),this}scale(e,t,n){return Oi.makeScale(e,t,n),this.applyMatrix4(Oi),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,s=t.count;n<s;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];Ai.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(Ai.min,ea.min),Ai.expandByPoint(On),On.addVectors(Ai.max,ea.max),Ai.expandByPoint(On)):(Ai.expandByPoint(ea.min),Ai.expandByPoint(ea.max))}Ai.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)On.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(On));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(e,c),On.add(or)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new C,l[E]=new C;const c=new C,h=new C,f=new C,u=new Te,v=new Te,g=new Te,x=new C,p=new C;function m(E,b,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,y),u.fromBufferAttribute(o,E),v.fromBufferAttribute(o,b),g.fromBufferAttribute(o,y),h.sub(c),f.sub(c),v.sub(u),g.sub(u);const L=1/(v.x*g.y-g.x*v.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-v.y).multiplyScalar(L),p.copy(f).multiplyScalar(v.x).addScaledVector(h,-g.x).multiplyScalar(L),a[E].add(x),a[b].add(x),a[y].add(x),l[E].add(p),l[b].add(p),l[y].add(p))}let d=this.groups;d.length===0&&(d=[{start:0,count:e.count}]);for(let E=0,b=d.length;E<b;++E){const y=d[E],L=y.start,P=y.count;for(let F=L,H=L+P;F<H;F+=3)m(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new C,M=new C,N=new C,A=new C;function w(E){N.fromBufferAttribute(s,E),A.copy(N);const b=a[E];S.copy(b),S.sub(N.multiplyScalar(N.dot(b))).normalize(),M.crossVectors(A,b);const L=M.dot(l[E])<0?-1:1;r.setXYZW(E,S.x,S.y,S.z,L)}for(let E=0,b=d.length;E<b;++E){const y=d[E],L=y.start,P=y.count;for(let F=L,H=L+P;F<H;F+=3)w(e.getX(F+0)),w(e.getX(F+1)),w(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,v=n.count;u<v;u++)n.setXYZ(u,0,0,0);const s=new C,o=new C,r=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,v=e.count;u<v;u+=3){const g=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,v=t.count;u<v;u+=3)s.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(s,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let v=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?v=l[x]*a.data.stride+a.offset:v=l[x]*h;for(let m=0;m<h;m++)u[g++]=c[v++]}return new Nt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $t,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],v=e(u,n);l.push(v)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const v=c[f];h.push(v.toJSON(e.data))}h.length>0&&(s[l]=h,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],f=o[c];for(let u=0,v=f.length;u<v;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zd=new dt,To=new qa,hl=new ys,Od=new C,ul=new C,fl=new C,dl=new C,vh=new C,pl=new C,kd=new C,ml=new C;class ce extends pn{constructor(e=new $t,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){pl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(vh.fromBufferAttribute(f,e),r?pl.addScaledVector(vh,h):pl.addScaledVector(vh.sub(t),h))}t.add(pl)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(o),To.copy(e.ray).recast(e.near),!(hl.containsPoint(To.origin)===!1&&(To.intersectSphere(hl,Od)===null||To.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(zd.copy(o).invert(),To.copy(e.ray).applyMatrix4(zd),!(n.boundingBox!==null&&To.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,To)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,v=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=r[p.materialIndex],d=Math.max(p.start,v.start),S=Math.min(a.count,Math.min(p.start+p.count,v.start+v.count));for(let M=d,N=S;M<N;M+=3){const A=a.getX(M),w=a.getX(M+1),E=a.getX(M+2);s=gl(this,m,e,n,c,h,f,A,w,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,v.start),x=Math.min(a.count,v.start+v.count);for(let p=g,m=x;p<m;p+=3){const d=a.getX(p),S=a.getX(p+1),M=a.getX(p+2);s=gl(this,r,e,n,c,h,f,d,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){const p=u[g],m=r[p.materialIndex],d=Math.max(p.start,v.start),S=Math.min(l.count,Math.min(p.start+p.count,v.start+v.count));for(let M=d,N=S;M<N;M+=3){const A=M,w=M+1,E=M+2;s=gl(this,m,e,n,c,h,f,A,w,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,v.start),x=Math.min(l.count,v.start+v.count);for(let p=g,m=x;p<m;p+=3){const d=p,S=p+1,M=p+2;s=gl(this,r,e,n,c,h,f,d,S,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function wv(i,e,t,n,s,o,r,a){let l;if(e.side===Jn?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,e.side===qs,a),l===null)return null;ml.copy(a),ml.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ml);return c<t.near||c>t.far?null:{distance:c,point:ml.clone(),object:i}}function gl(i,e,t,n,s,o,r,a,l,c){i.getVertexPosition(a,ul),i.getVertexPosition(l,fl),i.getVertexPosition(c,dl);const h=wv(i,e,t,n,ul,fl,dl,kd);if(h){const f=new C;Gi.getBarycoord(kd,ul,fl,dl,f),s&&(h.uv=Gi.getInterpolatedAttribute(s,a,l,c,f,new Te)),o&&(h.uv1=Gi.getInterpolatedAttribute(o,a,l,c,f,new Te)),r&&(h.normal=Gi.getInterpolatedAttribute(r,a,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};Gi.getNormal(ul,fl,dl,u.normal),h.face=u,h.barycoord=f}return h}class Ot extends $t{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,v=0;g("z","y","x",-1,-1,n,t,e,r,o,0),g("z","y","x",1,-1,n,t,-e,r,o,1),g("x","z","y",1,1,e,n,t,s,r,2),g("x","z","y",1,-1,e,n,-t,s,r,3),g("x","y","z",1,-1,e,t,n,s,o,4),g("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2));function g(x,p,m,d,S,M,N,A,w,E,b){const y=M/w,L=N/E,P=M/2,F=N/2,H=A/2,O=w+1,U=E+1;let V=0,z=0;const K=new C;for(let X=0;X<U;X++){const ee=X*L-F;for(let Me=0;Me<O;Me++){const q=Me*y-P;K[x]=q*d,K[p]=ee*S,K[m]=H,c.push(K.x,K.y,K.z),K[x]=0,K[p]=0,K[m]=A>0?1:-1,h.push(K.x,K.y,K.z),f.push(Me/w),f.push(1-X/E),V+=1}}for(let X=0;X<E;X++)for(let ee=0;ee<w;ee++){const Me=u+ee+O*X,q=u+ee+O*(X+1),k=u+(ee+1)+O*(X+1),ie=u+(ee+1)+O*X;l.push(Me,q,ie),l.push(q,k,ie),z+=6}a.addGroup(v,z,b),v+=z,u+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Nr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function ci(i){const e={};for(let t=0;t<i.length;t++){const n=Nr(i[t]);for(const s in n)e[s]=n[s]}return e}function Tv(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function K0(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}const os={clone:Nr,merge:ci};var Ev=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class en extends Xi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ev,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Nr(e.uniforms),this.uniformsGroups=Tv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Z0 extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Os}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const eo=new C,Bd=new Te,Hd=new Te;class hi extends Z0{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Dr*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){eo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(eo.x,eo.y).multiplyScalar(-e/eo.z),eo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(eo.x,eo.y).multiplyScalar(-e/eo.z)}getViewSize(e,t){return this.getViewBounds(e,Bd,Hd),t.subVectors(Hd,Bd)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const rr=-90,ar=1;class J0 extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hi(rr,ar,e,t);s.layers=this.layers,this.add(s);const o=new hi(rr,ar,e,t);o.layers=this.layers,this.add(o);const r=new hi(rr,ar,e,t);r.layers=this.layers,this.add(r);const a=new hi(rr,ar,e,t);a.layers=this.layers,this.add(a);const l=new hi(rr,ar,e,t);l.layers=this.layers,this.add(l);const c=new hi(rr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===Os)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===cc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(f,u,v),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Q0 extends Dn{constructor(e,t,n,s,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Lr,super(e,t,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class em extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Q0(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:xi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),o=new en({name:"CubemapFromEquirect",uniforms:Nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Zn});o.uniforms.tEquirect.value=t;const r=new ce(s,o),a=t.minFilter;return t.minFilter===zs&&(t.minFilter=xi),new J0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}const xh=new C,Rv=new C,Cv=new Ct;class oo{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=xh.subVectors(n,t).cross(Rv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(xh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Cv.getNormalMatrix(e),s=this.coplanarPoint(xh).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Eo=new ys,vl=new C;class yf{constructor(e=new oo,t=new oo,n=new oo,s=new oo,o=new oo,r=new oo){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Os){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],v=s[8],g=s[9],x=s[10],p=s[11],m=s[12],d=s[13],S=s[14],M=s[15];if(n[0].setComponents(l-o,u-c,p-v,M-m).normalize(),n[1].setComponents(l+o,u+c,p+v,M+m).normalize(),n[2].setComponents(l+r,u+h,p+g,M+d).normalize(),n[3].setComponents(l-r,u-h,p-g,M-d).normalize(),n[4].setComponents(l-a,u-f,p-x,M-S).normalize(),t===Os)n[5].setComponents(l+a,u+f,p+x,M+S).normalize();else if(t===cc)n[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eo)}intersectsSprite(e){return Eo.center.set(0,0,0),Eo.radius=.7071067811865476,Eo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eo)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(vl.x=s.normal.x>0?e.max.x:e.min.x,vl.y=s.normal.y>0?e.max.y:e.min.y,vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function tm(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function Pv(i){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let v;if(c instanceof Float32Array)v=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?v=i.HALF_FLOAT:v=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=i.SHORT;else if(c instanceof Uint32Array)v=i.UNSIGNED_INT;else if(c instanceof Int32Array)v=i.INT;else if(c instanceof Int8Array)v=i.BYTE;else if(c instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((v,g)=>v.start-g.start);let u=0;for(let v=1;v<f.length;v++){const g=f[u],x=f[v];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let v=0,g=f.length;v<g;v++){const x=f[v];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class Mi extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,v=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const d=m*u-r;for(let S=0;S<c;S++){const M=S*f-o;g.push(M,-d,0),x.push(0,0,1),p.push(S/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let d=0;d<a;d++){const S=d+c*m,M=d+c*(m+1),N=d+1+c*(m+1),A=d+1+c*m;v.push(S,M,A),v.push(M,N,A)}this.setIndex(v),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.width,e.height,e.widthSegments,e.heightSegments)}}var Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iv=`#ifdef USE_ALPHAHASH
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
#endif`,Dv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,Ov=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kv=`#ifdef USE_BATCHING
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
#endif`,Bv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wv=`#ifdef USE_IRIDESCENCE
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
#endif`,Xv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e1=`#define PI 3.141592653589793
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
} // validated`,t1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n1=`vec3 transformedNormal = objectNormal;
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
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,r1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a1="gl_FragColor = linearToOutputTexel( gl_FragColor );",l1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,p1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,x1=`#ifdef USE_GRADIENTMAP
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
}`,_1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,C1=`struct PhysicalMaterial {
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
}`,P1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,I1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,N1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,O1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q1=`#ifdef USE_NORMALMAP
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
#endif`,ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,nx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mx=`float getShadowMask() {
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
}`,gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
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
}`,Ix=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,Ox=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vx=`uniform float scale;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#include <common>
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#define LAMBERT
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
}`,$x=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Kx=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,Jx=`#define PHONG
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
}`,Qx=`#define PHONG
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
}`,e_=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,n_=`#define TOON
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
}`,i_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,c_=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Lv,alphahash_pars_fragment:Iv,alphamap_fragment:Dv,alphamap_pars_fragment:Nv,alphatest_fragment:Uv,alphatest_pars_fragment:Fv,aomap_fragment:zv,aomap_pars_fragment:Ov,batching_pars_vertex:kv,batching_vertex:Bv,begin_vertex:Hv,beginnormal_vertex:Vv,bsdfs:Gv,iridescence_fragment:Wv,bumpmap_pars_fragment:Xv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:$v,clipping_planes_pars_vertex:Yv,clipping_planes_vertex:jv,color_fragment:Kv,color_pars_fragment:Zv,color_pars_vertex:Jv,color_vertex:Qv,common:e1,cube_uv_reflection_fragment:t1,defaultnormal_vertex:n1,displacementmap_pars_vertex:i1,displacementmap_vertex:s1,emissivemap_fragment:o1,emissivemap_pars_fragment:r1,colorspace_fragment:a1,colorspace_pars_fragment:l1,envmap_fragment:c1,envmap_common_pars_fragment:h1,envmap_pars_fragment:u1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:b1,envmap_vertex:d1,fog_vertex:p1,fog_pars_vertex:m1,fog_fragment:g1,fog_pars_fragment:v1,gradientmap_pars_fragment:x1,lightmap_pars_fragment:_1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:y1,lights_pars_begin:S1,lights_toon_fragment:w1,lights_toon_pars_fragment:T1,lights_phong_fragment:E1,lights_phong_pars_fragment:A1,lights_physical_fragment:R1,lights_physical_pars_fragment:C1,lights_fragment_begin:P1,lights_fragment_maps:L1,lights_fragment_end:I1,logdepthbuf_fragment:D1,logdepthbuf_pars_fragment:N1,logdepthbuf_pars_vertex:U1,logdepthbuf_vertex:F1,map_fragment:z1,map_pars_fragment:O1,map_particle_fragment:k1,map_particle_pars_fragment:B1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:V1,morphinstance_vertex:G1,morphcolor_vertex:W1,morphnormal_vertex:X1,morphtarget_pars_vertex:q1,morphtarget_vertex:$1,normal_fragment_begin:Y1,normal_fragment_maps:j1,normal_pars_fragment:K1,normal_pars_vertex:Z1,normal_vertex:J1,normalmap_pars_fragment:Q1,clearcoat_normal_fragment_begin:ex,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:nx,iridescence_pars_fragment:ix,opaque_fragment:sx,packing:ox,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:lx,dithering_pars_fragment:cx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:ux,shadowmap_pars_fragment:fx,shadowmap_pars_vertex:dx,shadowmap_vertex:px,shadowmask_pars_fragment:mx,skinbase_vertex:gx,skinning_pars_vertex:vx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:Mx,specularmap_pars_fragment:yx,tonemapping_fragment:Sx,tonemapping_pars_fragment:bx,transmission_fragment:wx,transmission_pars_fragment:Tx,uv_pars_fragment:Ex,uv_pars_vertex:Ax,uv_vertex:Rx,worldpos_vertex:Cx,background_vert:Px,background_frag:Lx,backgroundCube_vert:Ix,backgroundCube_frag:Dx,cube_vert:Nx,cube_frag:Ux,depth_vert:Fx,depth_frag:zx,distanceRGBA_vert:Ox,distanceRGBA_frag:kx,equirect_vert:Bx,equirect_frag:Hx,linedashed_vert:Vx,linedashed_frag:Gx,meshbasic_vert:Wx,meshbasic_frag:Xx,meshlambert_vert:qx,meshlambert_frag:$x,meshmatcap_vert:Yx,meshmatcap_frag:jx,meshnormal_vert:Kx,meshnormal_frag:Zx,meshphong_vert:Jx,meshphong_frag:Qx,meshphysical_vert:e_,meshphysical_frag:t_,meshtoon_vert:n_,meshtoon_frag:i_,points_vert:s_,points_frag:o_,shadow_vert:r_,shadow_frag:a_,sprite_vert:l_,sprite_frag:c_},je={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},ps={basic:{uniforms:ci([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:ci([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Fe(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:ci([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:ci([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:ci([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Fe(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:ci([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:ci([je.points,je.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:ci([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:ci([je.common,je.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:ci([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:ci([je.sprite,je.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:ci([je.common,je.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:ci([je.lights,je.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};ps.physical={uniforms:ci([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};const xl={r:0,b:0,g:0},Ao=new $i,h_=new dt;function u_(i,e,t,n,s,o,r){const a=new Fe(0);let l=o===!0?0:1,c,h,f=null,u=0,v=null;function g(d){let S=d.isScene===!0?d.background:null;return S&&S.isTexture&&(S=(d.backgroundBlurriness>0?t:e).get(S)),S}function x(d){let S=!1;const M=g(d);M===null?m(a,l):M&&M.isColor&&(m(M,1),S=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(d,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===Ec)?(h===void 0&&(h=new ce(new Ot(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:Nr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ao.copy(S.backgroundRotation),Ao.x*=-1,Ao.y*=-1,Ao.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ao.y*=-1,Ao.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Ao)),h.material.toneMapped=zt.getTransfer(M.colorSpace)!==nn,(f!==M||u!==M.version||v!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,v=i.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new ce(new Mi(2,2),new en({name:"BackgroundMaterial",uniforms:Nr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=zt.getTransfer(M.colorSpace)!==nn,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||v!==i.toneMapping)&&(c.material.needsUpdate=!0,f=M,u=M.version,v=i.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function m(d,S){d.getRGB(xl,K0(i)),n.buffers.color.setClear(xl.r,xl.g,xl.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(d,S=1){a.set(d),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,m(a,l)},render:x,addToRenderList:p}}function f_(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(y,L,P,F,H){let O=!1;const U=f(F,P,L);o!==U&&(o=U,c(o.object)),O=v(y,F,P,H),O&&g(y,F,P,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,M(y,L,P,F),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,L,P){const F=P.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let O=H[L.id];O===void 0&&(O={},H[L.id]=O);let U=O[F];return U===void 0&&(U=u(l()),O[F]=U),U}function u(y){const L=[],P=[],F=[];for(let H=0;H<t;H++)L[H]=0,P[H]=0,F[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:F,object:y,attributes:{},index:null}}function v(y,L,P,F){const H=o.attributes,O=L.attributes;let U=0;const V=P.getAttributes();for(const z in V)if(V[z].location>=0){const X=H[z];let ee=O[z];if(ee===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),X===void 0||X.attribute!==ee||ee&&X.data!==ee.data)return!0;U++}return o.attributesNum!==U||o.index!==F}function g(y,L,P,F){const H={},O=L.attributes;let U=0;const V=P.getAttributes();for(const z in V)if(V[z].location>=0){let X=O[z];X===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(X=y.instanceColor));const ee={};ee.attribute=X,X&&X.data&&(ee.data=X.data),H[z]=ee,U++}o.attributes=H,o.attributesNum=U,o.index=F}function x(){const y=o.newAttributes;for(let L=0,P=y.length;L<P;L++)y[L]=0}function p(y){m(y,0)}function m(y,L){const P=o.newAttributes,F=o.enabledAttributes,H=o.attributeDivisors;P[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),H[y]!==L&&(i.vertexAttribDivisor(y,L),H[y]=L)}function d(){const y=o.newAttributes,L=o.enabledAttributes;for(let P=0,F=L.length;P<F;P++)L[P]!==y[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function S(y,L,P,F,H,O,U){U===!0?i.vertexAttribIPointer(y,L,P,H,O):i.vertexAttribPointer(y,L,P,F,H,O)}function M(y,L,P,F){x();const H=F.attributes,O=P.getAttributes(),U=L.defaultAttributeValues;for(const V in O){const z=O[V];if(z.location>=0){let K=H[V];if(K===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(K=y.instanceColor)),K!==void 0){const X=K.normalized,ee=K.itemSize,Me=e.get(K);if(Me===void 0)continue;const q=Me.buffer,k=Me.type,ie=Me.bytesPerElement,Y=k===i.INT||k===i.UNSIGNED_INT||K.gpuType===uf;if(K.isInterleavedBufferAttribute){const W=K.data,te=W.stride,be=K.offset;if(W.isInstancedInterleavedBuffer){for(let Ue=0;Ue<z.locationSize;Ue++)m(z.location+Ue,W.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ue=0;Ue<z.locationSize;Ue++)p(z.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Ue=0;Ue<z.locationSize;Ue++)S(z.location+Ue,ee/z.locationSize,k,X,te*ie,(be+ee/z.locationSize*Ue)*ie,Y)}else{if(K.isInstancedBufferAttribute){for(let W=0;W<z.locationSize;W++)m(z.location+W,K.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let W=0;W<z.locationSize;W++)p(z.location+W);i.bindBuffer(i.ARRAY_BUFFER,q);for(let W=0;W<z.locationSize;W++)S(z.location+W,ee/z.locationSize,k,X,ee*ie,ee/z.locationSize*W*ie,Y)}}else if(U!==void 0){const X=U[V];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(z.location,X);break;case 3:i.vertexAttrib3fv(z.location,X);break;case 4:i.vertexAttrib4fv(z.location,X);break;default:i.vertexAttrib1fv(z.location,X)}}}}d()}function N(){E();for(const y in n){const L=n[y];for(const P in L){const F=L[P];for(const H in F)h(F[H].object),delete F[H];delete L[P]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const P in L){const F=L[P];for(const H in F)h(F[H].object),delete F[H];delete L[P]}delete n[y.id]}function w(y){for(const L in n){const P=n[L];if(P[y.id]===void 0)continue;const F=P[y.id];for(const H in F)h(F[H].object),delete F[H];delete P[y.id]}}function E(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:N,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:p,disableUnusedAttributes:d}}function d_(i,e,t){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g];t.update(v,n,1)}function l(c,h,f,u){if(f===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{v.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];t.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function p_(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Ci&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const E=w===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==_s&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==rs&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:v,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:d,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:N,maxSamples:A}}function m_(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new oo,a=new Ct,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const v=f.length!==0||u||n!==0||s;return s=u,n=f.length,v},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,v){const g=f.clippingPlanes,x=f.clipIntersection,p=f.clipShadows,m=i.get(f);if(!s||g===null||g.length===0||o&&!p)o?h(null):c();else{const d=o?0:n,S=d*4;let M=m.clippingState||null;l.value=M,M=h(g,u,S,v);for(let N=0;N!==S;++N)M[N]=t[N];m.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=d}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,v,g){const x=f!==null?f.length:0;let p=null;if(x!==0){if(p=l.value,g!==!0||p===null){const m=v+x*4,d=u.matrixWorldInverse;a.getNormalMatrix(d),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,M=v;S!==x;++S,M+=4)r.copy(f[S]).applyMatrix4(d,a),r.normal.toArray(p,M),p[M+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function g_(i){let e=new WeakMap;function t(r,a){return a===fu?r.mapping=Lr:a===du&&(r.mapping=Ir),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===fu||a===du)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new em(l.height);return c.fromEquirectangularTexture(i,r),e.set(r,c),r.addEventListener("dispose",s),t(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class Rc extends Z0{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const gr=4,Vd=[.125,.215,.35,.446,.526,.582],No=20,_h=new Rc,Gd=new Fe;let Mh=null,yh=0,Sh=0,bh=!1;const Lo=(1+Math.sqrt(5))/2,lr=1/Lo,Wd=[new C(-Lo,lr,0),new C(Lo,lr,0),new C(-lr,0,Lo),new C(lr,0,Lo),new C(0,Lo,-lr),new C(0,Lo,lr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Vu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Mh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Mh,yh,Sh),this._renderer.xr.enabled=bh,e.scissorTest=!1,_l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Lr||e.mapping===Ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Mh=this._renderer.getRenderTarget(),yh=this._renderer.getActiveCubeFace(),Sh=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:Li,format:Ci,colorSpace:fi,depthBuffer:!1},s=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v_(o)),this._blurMaterial=x_(o,e,t)}return s}_compileMaterial(e){const t=new ce(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,s){const a=new hi(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Gd),h.toneMapping=uo,h.autoClear=!1;const v=new Tn({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),g=new ce(new Ot,v);let x=!1;const p=e.background;p?p.isColor&&(v.color.copy(p),e.background=null,x=!0):(v.color.copy(Gd),x=!0);for(let m=0;m<6;m++){const d=m%3;d===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):d===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const S=this._cubeSize;_l(s,d*S,m>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Lr||e.mapping===Ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ce(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;_l(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,_h)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Wd[(s-o-1)%Wd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ce(this._lodPlanes[s],c),u=c.uniforms,v=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*v):2*Math.PI/(2*No-1),x=o/g,p=isFinite(o)?1+Math.floor(h*x):No;p>No&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${No}`);const m=[];let d=0;for(let w=0;w<No;++w){const E=w/x,b=Math.exp(-E*E/2);m.push(b),w===0?d+=b:w<p&&(d+=2*b)}for(let w=0;w<m.length;w++)m[w]=m[w]/d;u.envMap.value=e.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-n;const M=this._sizeLods[s],N=3*M*(s>S-gr?s-S+gr:0),A=4*(this._cubeSize-M);_l(t,N,A,3*M,2*M),l.setRenderTarget(t),l.render(f,_h)}}function v_(i){const e=[],t=[],n=[];let s=i;const o=i-gr+1+Vd.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let l=1/a;r>i-gr?l=Vd[r-i+gr-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],v=6,g=6,x=3,p=2,m=1,d=new Float32Array(x*g*v),S=new Float32Array(p*g*v),M=new Float32Array(m*g*v);for(let A=0;A<v;A++){const w=A%3*2/3-1,E=A>2?0:-1,b=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];d.set(b,x*g*A),S.set(u,p*g*A);const y=[A,A,A,A,A,A];M.set(y,m*g*A)}const N=new $t;N.setAttribute("position",new Nt(d,x)),N.setAttribute("uv",new Nt(S,p)),N.setAttribute("faceIndex",new Nt(M,m)),e.push(N),s>gr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Xd(i,e,t){const n=new _i(i,e,t);return n.texture.mapping=Ec,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _l(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function x_(i,e,t){const n=new Float32Array(No),s=new C(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:No,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sf(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function qd(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sf(),fragmentShader:`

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
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function $d(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zn,depthTest:!1,depthWrite:!1})}function Sf(){return`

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
	`}function __(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===fu||l===du,h=l===Lr||l===Ir;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Vu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const v=a.image;return c&&v&&v.height>0||h&&v&&s(v)?(t===null&&(t=new Vu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function M_(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ga("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function y_(i,e,t,n){const s={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);for(const g in u.morphAttributes){const x=u.morphAttributes[g];for(let p=0,m=x.length;p<m;p++)e.remove(x[p])}u.removeEventListener("dispose",r),delete s[u.id];const v=o.get(u);v&&(e.remove(v),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const g in u)e.update(u[g],i.ARRAY_BUFFER);const v=f.morphAttributes;for(const g in v){const x=v[g];for(let p=0,m=x.length;p<m;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(f){const u=[],v=f.index,g=f.attributes.position;let x=0;if(v!==null){const d=v.array;x=v.version;for(let S=0,M=d.length;S<M;S+=3){const N=d[S+0],A=d[S+1],w=d[S+2];u.push(N,A,A,w,w,N)}}else if(g!==void 0){const d=g.array;x=g.version;for(let S=0,M=d.length/3-1;S<M;S+=3){const N=S+0,A=S+1,w=S+2;u.push(N,A,A,w,w,N)}}else return;const p=new(W0(u)?j0:Y0)(u,1);p.version=x;const m=o.get(f);m&&e.remove(m),o.set(f,p)}function h(f){const u=o.get(f);if(u){const v=f.index;v!==null&&u.version<v.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function S_(i,e,t){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,v){i.drawElements(n,v,o,u*r),t.update(v,n,1)}function c(u,v,g){g!==0&&(i.drawElementsInstanced(n,v,o,u*r,g),t.update(v,n,g))}function h(u,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,v,0,o,u,0,g);let p=0;for(let m=0;m<g;m++)p+=v[m];t.update(p,n,1)}function f(u,v,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)c(u[m]/r,v[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,v,0,o,u,0,x,0,g);let m=0;for(let d=0;d<g;d++)m+=v[d]*x[d];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function b_(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function w_(i,e,t){const n=new WeakMap,s=new qt;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const v=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],d=a.morphAttributes.color||[];let S=0;v===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=a.attributes.position.count*S,N=1;M>e.maxTextureSize&&(N=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*N*4*f),w=new q0(A,M,N,f);w.type=rs,w.needsUpdate=!0;const E=S*4;for(let y=0;y<f;y++){const L=p[y],P=m[y],F=d[y],H=M*N*4*y;for(let O=0;O<L.count;O++){const U=O*E;v===!0&&(s.fromBufferAttribute(L,O),A[H+U+0]=s.x,A[H+U+1]=s.y,A[H+U+2]=s.z,A[H+U+3]=0),g===!0&&(s.fromBufferAttribute(P,O),A[H+U+4]=s.x,A[H+U+5]=s.y,A[H+U+6]=s.z,A[H+U+7]=0),x===!0&&(s.fromBufferAttribute(F,O),A[H+U+8]=s.x,A[H+U+9]=s.y,A[H+U+10]=s.z,A[H+U+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:w,size:new Te(M,N)},n.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let v=0;for(let x=0;x<c.length;x++)v+=c[x];const g=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function T_(i,e,t,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}class bf extends Dn{constructor(e,t,n,s,o,r,a,l,c,h=Sr){if(h!==Sr&&h!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Sr&&(n=Bo),n===void 0&&h===Vo&&(n=Ho),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qn,this.minFilter=l!==void 0?l:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const nm=new Dn,Yd=new bf(1,1),im=new q0,sm=new pv,om=new Q0,jd=[],Kd=[],Zd=new Float32Array(16),Jd=new Float32Array(9),Qd=new Float32Array(4);function Gr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=jd[s];if(o===void 0&&(o=new Float32Array(s),jd[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Un(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=Kd[e];t===void 0&&(t=new Int32Array(e),Kd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function E_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function A_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2fv(this.addr,e),Un(t,e)}}function R_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nn(t,e))return;i.uniform3fv(this.addr,e),Un(t,e)}}function C_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4fv(this.addr,e),Un(t,e)}}function P_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),Un(t,n)}}function L_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;Jd.set(n),i.uniformMatrix3fv(this.addr,!1,Jd),Un(t,n)}}function I_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Nn(t,n))return;Zd.set(n),i.uniformMatrix4fv(this.addr,!1,Zd),Un(t,n)}}function D_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function N_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2iv(this.addr,e),Un(t,e)}}function U_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3iv(this.addr,e),Un(t,e)}}function F_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4iv(this.addr,e),Un(t,e)}}function z_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function O_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nn(t,e))return;i.uniform2uiv(this.addr,e),Un(t,e)}}function k_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nn(t,e))return;i.uniform3uiv(this.addr,e),Un(t,e)}}function B_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nn(t,e))return;i.uniform4uiv(this.addr,e),Un(t,e)}}function H_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Yd.compareFunction=G0,o=Yd):o=nm,t.setTexture2D(e||o,s)}function V_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sm,s)}function G_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||om,s)}function W_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||im,s)}function X_(i){switch(i){case 5126:return E_;case 35664:return A_;case 35665:return R_;case 35666:return C_;case 35674:return P_;case 35675:return L_;case 35676:return I_;case 5124:case 35670:return D_;case 35667:case 35671:return N_;case 35668:case 35672:return U_;case 35669:case 35673:return F_;case 5125:return z_;case 36294:return O_;case 36295:return k_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return H_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return W_}}function q_(i,e){i.uniform1fv(this.addr,e)}function $_(i,e){const t=Gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Y_(i,e){const t=Gr(e,this.size,3);i.uniform3fv(this.addr,t)}function j_(i,e){const t=Gr(e,this.size,4);i.uniform4fv(this.addr,t)}function K_(i,e){const t=Gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z_(i,e){const t=Gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function J_(i,e){const t=Gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q_(i,e){i.uniform1iv(this.addr,e)}function eM(i,e){i.uniform2iv(this.addr,e)}function tM(i,e){i.uniform3iv(this.addr,e)}function nM(i,e){i.uniform4iv(this.addr,e)}function iM(i,e){i.uniform1uiv(this.addr,e)}function sM(i,e){i.uniform2uiv(this.addr,e)}function oM(i,e){i.uniform3uiv(this.addr,e)}function rM(i,e){i.uniform4uiv(this.addr,e)}function aM(i,e,t){const n=this.cache,s=e.length,o=Cc(t,s);Nn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||nm,o[r])}function lM(i,e,t){const n=this.cache,s=e.length,o=Cc(t,s);Nn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||sm,o[r])}function cM(i,e,t){const n=this.cache,s=e.length,o=Cc(t,s);Nn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||om,o[r])}function hM(i,e,t){const n=this.cache,s=e.length,o=Cc(t,s);Nn(n,o)||(i.uniform1iv(this.addr,o),Un(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||im,o[r])}function uM(i){switch(i){case 5126:return q_;case 35664:return $_;case 35665:return Y_;case 35666:return j_;case 35674:return K_;case 35675:return Z_;case 35676:return J_;case 5124:case 35670:return Q_;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return oM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return aM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return hM}}class fM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=X_(t.type)}}class dM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=uM(t.type)}}class pM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const wh=/(\w+)(\])?(\[|\.)?/g;function ep(i,e){i.seq.push(e),i.map[e.id]=e}function mM(i,e,t){const n=i.name,s=n.length;for(wh.lastIndex=0;;){const o=wh.exec(n),r=wh.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){ep(t,c===void 0?new fM(a,i,e):new dM(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new pM(a),ep(t,f)),t=f}}}class nc{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);mM(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function tp(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const gM=37297;let vM=0;function xM(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const np=new Ct;function _M(i){zt._getMatrix(np,zt.workingColorSpace,i);const e=`mat3( ${np.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case Ac:return[e,"LinearTransferOETF"];case nn:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ip(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+xM(i.getShaderSource(e),r)}else return s}function MM(i,e){const t=_M(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yM(i,e){let t;switch(e){case E0:t="Linear";break;case A0:t="Reinhard";break;case R0:t="Cineon";break;case hf:t="ACESFilmic";break;case C0:t="AgX";break;case P0:t="Neutral";break;case Pg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ml=new C;function SM(){zt.getLuminanceCoefficients(Ml);const i=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function wM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function TM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function va(i){return i!==""}function sp(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function op(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const EM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gu(i){return i.replace(EM,RM)}const AM=new Map;function RM(i,e){let t=It[e];if(t===void 0){const n=AM.get(e);if(n!==void 0)t=It[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gu(t)}const CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(CM,PM)}function PM(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ap(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function LM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===b0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ns&&(e="SHADOWMAP_TYPE_VSM"),e}function IM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Lr:case Ir:e="ENVMAP_TYPE_CUBE";break;case Ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function DM(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ir:e="ENVMAP_MODE_REFRACTION";break}return e}function NM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case T0:e="ENVMAP_BLENDING_MULTIPLY";break;case Rg:e="ENVMAP_BLENDING_MIX";break;case Cg:e="ENVMAP_BLENDING_ADD";break}return e}function UM(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function FM(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=LM(t),c=IM(t),h=DM(t),f=NM(t),u=UM(t),v=bM(t),g=wM(o),x=s.createProgram();let p,m,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(va).join(`
`),m.length>0&&(m+=`
`)):(p=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),m=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==uo?"#define TONE_MAPPING":"",t.toneMapping!==uo?It.tonemapping_pars_fragment:"",t.toneMapping!==uo?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",It.colorspace_pars_fragment,MM("linearToOutputTexel",t.outputColorSpace),SM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),r=Gu(r),r=sp(r,t),r=op(r,t),a=Gu(a),a=sp(a,t),a=op(a,t),r=rp(r),a=rp(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,p=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=d+p+r,M=d+m+a,N=tp(s,s.VERTEX_SHADER,S),A=tp(s,s.FRAGMENT_SHADER,M);s.attachShader(x,N),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(L){if(i.debug.checkShaderErrors){const P=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(N).trim(),H=s.getShaderInfoLog(A).trim();let O=!0,U=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,N,A);else{const V=ip(s,N,"vertex"),z=ip(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+V+`
`+z)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(F===""||H==="")&&(U=!1);U&&(L.diagnostics={runnable:O,programLog:P,vertexShader:{log:F,prefix:p},fragmentShader:{log:H,prefix:m}})}s.deleteShader(N),s.deleteShader(A),E=new nc(s,x),b=TM(s,x)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,gM)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=N,this.fragmentShader=A,this}let zM=0;class OM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new kM(e),t.set(e,n)),n}}class kM{constructor(e){this.id=zM++,this.code=e,this.usedTimes=0}}function BM(i,e,t,n,s,o,r){const a=new Mf,l=new OM,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures;let v=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,y,L,P,F){const H=P.fog,O=F.geometry,U=b.isMeshStandardMaterial?P.environment:null,V=(b.isMeshStandardMaterial?t:e).get(b.envMap||U),z=V&&V.mapping===Ec?V.image.height:null,K=g[b.type];b.precision!==null&&(v=s.getMaxPrecision(b.precision),v!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",v,"instead."));const X=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=X!==void 0?X.length:0;let Me=0;O.morphAttributes.position!==void 0&&(Me=1),O.morphAttributes.normal!==void 0&&(Me=2),O.morphAttributes.color!==void 0&&(Me=3);let q,k,ie,Y;if(K){const Se=ps[K];q=Se.vertexShader,k=Se.fragmentShader}else q=b.vertexShader,k=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);const W=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),be=F.isInstancedMesh===!0,Ue=F.isBatchedMesh===!0,rt=!!b.map,ye=!!b.matcap,Q=!!V,R=!!b.aoMap,le=!!b.lightMap,se=!!b.bumpMap,re=!!b.normalMap,he=!!b.displacementMap,De=!!b.emissiveMap,_e=!!b.metalnessMap,D=!!b.roughnessMap,T=b.anisotropy>0,Z=b.clearcoat>0,pe=b.dispersion>0,me=b.iridescence>0,ge=b.sheen>0,Pe=b.transmission>0,Ae=T&&!!b.anisotropyMap,Ne=Z&&!!b.clearcoatMap,st=Z&&!!b.clearcoatNormalMap,Re=Z&&!!b.clearcoatRoughnessMap,He=me&&!!b.iridescenceMap,Be=me&&!!b.iridescenceThicknessMap,et=ge&&!!b.sheenColorMap,Ze=ge&&!!b.sheenRoughnessMap,xt=!!b.specularMap,gt=!!b.specularColorMap,Tt=!!b.specularIntensityMap,j=Pe&&!!b.transmissionMap,Ve=Pe&&!!b.thicknessMap,xe=!!b.gradientMap,Ee=!!b.alphaMap,Ye=b.alphaTest>0,$e=!!b.alphaHash,J=!!b.extensions;let we=uo;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(we=i.toneMapping);const Ge={shaderID:K,shaderType:b.type,shaderName:b.name,vertexShader:q,fragmentShader:k,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:v,batching:Ue,batchingColor:Ue&&F._colorsTexture!==null,instancing:be,instancingColor:be&&F.instanceColor!==null,instancingMorph:be&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:fi,alphaToCoverage:!!b.alphaToCoverage,map:rt,matcap:ye,envMap:Q,envMapMode:Q&&V.mapping,envMapCubeUVHeight:z,aoMap:R,lightMap:le,bumpMap:se,normalMap:re,displacementMap:u&&he,emissiveMap:De,normalMapObjectSpace:re&&b.normalMapType===Fg,normalMapTangentSpace:re&&b.normalMapType===xf,metalnessMap:_e,roughnessMap:D,anisotropy:T,anisotropyMap:Ae,clearcoat:Z,clearcoatMap:Ne,clearcoatNormalMap:st,clearcoatRoughnessMap:Re,dispersion:pe,iridescence:me,iridescenceMap:He,iridescenceThicknessMap:Be,sheen:ge,sheenColorMap:et,sheenRoughnessMap:Ze,specularMap:xt,specularColorMap:gt,specularIntensityMap:Tt,transmission:Pe,transmissionMap:j,thicknessMap:Ve,gradientMap:xe,opaque:b.transparent===!1&&b.blending===Fo&&b.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Ye,alphaHash:$e,combine:b.combine,mapUv:rt&&x(b.map.channel),aoMapUv:R&&x(b.aoMap.channel),lightMapUv:le&&x(b.lightMap.channel),bumpMapUv:se&&x(b.bumpMap.channel),normalMapUv:re&&x(b.normalMap.channel),displacementMapUv:he&&x(b.displacementMap.channel),emissiveMapUv:De&&x(b.emissiveMap.channel),metalnessMapUv:_e&&x(b.metalnessMap.channel),roughnessMapUv:D&&x(b.roughnessMap.channel),anisotropyMapUv:Ae&&x(b.anisotropyMap.channel),clearcoatMapUv:Ne&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:et&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(b.sheenRoughnessMap.channel),specularMapUv:xt&&x(b.specularMap.channel),specularColorMapUv:gt&&x(b.specularColorMap.channel),specularIntensityMapUv:Tt&&x(b.specularIntensityMap.channel),transmissionMapUv:j&&x(b.transmissionMap.channel),thicknessMapUv:Ve&&x(b.thicknessMap.channel),alphaMapUv:Ee&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(re||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(rt||Ee),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:te,skinning:F.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Me,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:rt&&b.map.isVideoTexture===!0&&zt.getTransfer(b.map.colorSpace)===nn,decodeVideoTextureEmissive:De&&b.emissiveMap.isVideoTexture===!0&&zt.getTransfer(b.emissiveMap.colorSpace)===nn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===vn,flipSided:b.side===Jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:J&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(J&&b.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(d(y,b),S(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function d(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){const y=g[b.type];let L;if(y){const P=ps[y];L=os.clone(P.uniforms)}else L=b.uniforms;return L}function N(b,y){let L;for(let P=0,F=h.length;P<F;P++){const H=h[P];if(H.cacheKey===y){L=H,++L.usedTimes;break}}return L===void 0&&(L=new FM(i,y,b,o),h.push(L)),L}function A(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:N,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:E}}function HM(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function VM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cp(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(f,u,v,g,x,p){let m=i[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:v,groupOrder:g,renderOrder:f.renderOrder,z:x,group:p},i[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=v,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=x,m.group=p),e++,m}function a(f,u,v,g,x,p){const m=r(f,u,v,g,x,p);v.transmission>0?n.push(m):v.transparent===!0?s.push(m):t.push(m)}function l(f,u,v,g,x,p){const m=r(f,u,v,g,x,p);v.transmission>0?n.unshift(m):v.transparent===!0?s.unshift(m):t.unshift(m)}function c(f,u){t.length>1&&t.sort(f||VM),n.length>1&&n.sort(u||lp),s.length>1&&s.sort(u||lp)}function h(){for(let f=e,u=i.length;f<u;f++){const v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function GM(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new cp,i.set(n,[r])):s>=o.length?(r=new cp,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function WM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Fe};break;case"SpotLight":t={position:new C,direction:new C,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function XM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let qM=0;function $M(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function YM(i){const e=new WM,t=XM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,o=new dt,r=new dt;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let v=0,g=0,x=0,p=0,m=0,d=0,S=0,M=0,N=0,A=0,w=0;c.sort($M);for(let b=0,y=c.length;b<y;b++){const L=c[b],P=L.color,F=L.intensity,H=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=P.r*F,f+=P.g*F,u+=P.b*F;else if(L.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(L.sh.coefficients[U],F);w++}else if(L.isDirectionalLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const V=L.shadow,z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[v]=z,n.directionalShadowMap[v]=O,n.directionalShadowMatrix[v]=L.shadow.matrix,d++}n.directional[v]=U,v++}else if(L.isSpotLight){const U=e.get(L);U.position.setFromMatrixPosition(L.matrixWorld),U.color.copy(P).multiplyScalar(F),U.distance=H,U.coneCos=Math.cos(L.angle),U.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),U.decay=L.decay,n.spot[x]=U;const V=L.shadow;if(L.map&&(n.spotLightMap[N]=L.map,N++,V.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=V.matrix,L.castShadow){const z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,M++}x++}else if(L.isRectAreaLight){const U=e.get(L);U.color.copy(P).multiplyScalar(F),U.halfWidth.set(L.width*.5,0,0),U.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=U,p++}else if(L.isPointLight){const U=e.get(L);if(U.color.copy(L.color).multiplyScalar(L.intensity),U.distance=L.distance,U.decay=L.decay,L.castShadow){const V=L.shadow,z=t.get(L);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=U,g++}else if(L.isHemisphereLight){const U=e.get(L);U.skyColor.copy(L.color).multiplyScalar(F),U.groundColor.copy(L.groundColor).multiplyScalar(F),n.hemi[m]=U,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==v||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==p||E.hemiLength!==m||E.numDirectionalShadows!==d||E.numPointShadows!==S||E.numSpotShadows!==M||E.numSpotMaps!==N||E.numLightProbes!==w)&&(n.directional.length=v,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=d,n.directionalShadowMap.length=d,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=d,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+N-A,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,E.directionalLength=v,E.pointLength=g,E.spotLength=x,E.rectAreaLength=p,E.hemiLength=m,E.numDirectionalShadows=d,E.numPointShadows=S,E.numSpotShadows=M,E.numSpotMaps=N,E.numLightProbes=w,n.version=qM++)}function l(c,h){let f=0,u=0,v=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,d=c.length;m<d;m++){const S=c[m];if(S.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(S.isSpotLight){const M=n.spot[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),v++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),r.identity(),o.copy(S.matrixWorld),o.premultiply(p),r.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const M=n.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function hp(i){const e=new YM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function jM(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new hp(i),e.set(s,[a])):o>=r.length?(a=new hp(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class KM extends Xi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ZM extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const JM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QM=`uniform sampler2D shadow_pass;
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
}`;function ey(i,e,t){let n=new yf;const s=new Te,o=new Te,r=new qt,a=new KM({depthPacking:Ug}),l=new ZM,c={},h=t.maxTextureSize,f={[qs]:Jn,[Jn]:qs,[vn]:vn},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:JM,fragmentShader:QM}),v=u.clone();v.defines.HORIZONTAL_PASS=1;const g=new $t;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ce(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=S0;let m=this.type;this.render=function(A,w,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const b=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Zn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const F=m!==Ns&&this.type===Ns,H=m===Ns&&this.type!==Ns;for(let O=0,U=A.length;O<U;O++){const V=A[O],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const K=z.getFrameExtents();if(s.multiply(K),o.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/K.x),s.x=o.x*K.x,z.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/K.y),s.y=o.y*K.y,z.mapSize.y=o.y)),z.map===null||F===!0||H===!0){const ee=this.type!==Ns?{minFilter:Qn,magFilter:Qn}:{};z.map!==null&&z.map.dispose(),z.map=new _i(s.x,s.y,ee),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const X=z.getViewportCount();for(let ee=0;ee<X;ee++){const Me=z.getViewport(ee);r.set(o.x*Me.x,o.y*Me.y,o.x*Me.z,o.y*Me.w),P.viewport(r),z.updateMatrices(V,ee),n=z.getFrustum(),M(w,E,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Ns&&d(z,E),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(b,y,L)};function d(A,w){const E=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,v.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,v.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new _i(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,E,u,x,null),v.uniforms.shadow_pass.value=A.mapPass.texture,v.uniforms.resolution.value=A.mapSize,v.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,E,v,x,null)}function S(A,w,E,b){let y=null;const L=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)y=L;else if(y=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const P=y.uuid,F=w.uuid;let H=c[P];H===void 0&&(H={},c[P]=H);let O=H[F];O===void 0&&(O=y.clone(),H[F]=O,w.addEventListener("dispose",N)),y=O}if(y.visible=w.visible,y.wireframe=w.wireframe,b===Ns?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:f[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const P=i.properties.get(y);P.light=E}return y}function M(A,w,E,b,y){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Ns)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const F=e.update(A),H=A.material;if(Array.isArray(H)){const O=F.groups;for(let U=0,V=O.length;U<V;U++){const z=O[U],K=H[z.materialIndex];if(K&&K.visible){const X=S(A,K,b,y);A.onBeforeShadow(i,A,w,E,F,X,z),i.renderBufferDirect(E,null,F,X,A,z),A.onAfterShadow(i,A,w,E,F,X,z)}}}else if(H.visible){const O=S(A,H,b,y);A.onBeforeShadow(i,A,w,E,F,O,null),i.renderBufferDirect(E,null,F,O,A,null),A.onAfterShadow(i,A,w,E,F,O,null)}}const P=A.children;for(let F=0,H=P.length;F<H;F++)M(P[F],w,E,b,y)}function N(A){A.target.removeEventListener("dispose",N);for(const E in c){const b=c[E],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const ty={[ou]:ru,[au]:hu,[lu]:uu,[Pr]:cu,[ru]:ou,[hu]:au,[uu]:lu,[cu]:Pr};function ny(i,e){function t(){let j=!1;const Ve=new qt;let xe=null;const Ee=new qt(0,0,0,0);return{setMask:function(Ye){xe!==Ye&&!j&&(i.colorMask(Ye,Ye,Ye,Ye),xe=Ye)},setLocked:function(Ye){j=Ye},setClear:function(Ye,$e,J,we,Ge){Ge===!0&&(Ye*=we,$e*=we,J*=we),Ve.set(Ye,$e,J,we),Ee.equals(Ve)===!1&&(i.clearColor(Ye,$e,J,we),Ee.copy(Ve))},reset:function(){j=!1,xe=null,Ee.set(-1,0,0,0)}}}function n(){let j=!1,Ve=!1,xe=null,Ee=null,Ye=null;return{setReversed:function($e){if(Ve!==$e){const J=e.get("EXT_clip_control");Ve?J.clipControlEXT(J.LOWER_LEFT_EXT,J.ZERO_TO_ONE_EXT):J.clipControlEXT(J.LOWER_LEFT_EXT,J.NEGATIVE_ONE_TO_ONE_EXT);const we=Ye;Ye=null,this.setClear(we)}Ve=$e},getReversed:function(){return Ve},setTest:function($e){$e?W(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function($e){xe!==$e&&!j&&(i.depthMask($e),xe=$e)},setFunc:function($e){if(Ve&&($e=ty[$e]),Ee!==$e){switch($e){case ou:i.depthFunc(i.NEVER);break;case ru:i.depthFunc(i.ALWAYS);break;case au:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case lu:i.depthFunc(i.EQUAL);break;case cu:i.depthFunc(i.GEQUAL);break;case hu:i.depthFunc(i.GREATER);break;case uu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=$e}},setLocked:function($e){j=$e},setClear:function($e){Ye!==$e&&(Ve&&($e=1-$e),i.clearDepth($e),Ye=$e)},reset:function(){j=!1,xe=null,Ee=null,Ye=null,Ve=!1}}}function s(){let j=!1,Ve=null,xe=null,Ee=null,Ye=null,$e=null,J=null,we=null,Ge=null;return{setTest:function(Se){j||(Se?W(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(Se){Ve!==Se&&!j&&(i.stencilMask(Se),Ve=Se)},setFunc:function(Se,We,nt){(xe!==Se||Ee!==We||Ye!==nt)&&(i.stencilFunc(Se,We,nt),xe=Se,Ee=We,Ye=nt)},setOp:function(Se,We,nt){($e!==Se||J!==We||we!==nt)&&(i.stencilOp(Se,We,nt),$e=Se,J=We,we=nt)},setLocked:function(Se){j=Se},setClear:function(Se){Ge!==Se&&(i.clearStencil(Se),Ge=Se)},reset:function(){j=!1,Ve=null,xe=null,Ee=null,Ye=null,$e=null,J=null,we=null,Ge=null}}}const o=new t,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,v=[],g=null,x=!1,p=null,m=null,d=null,S=null,M=null,N=null,A=null,w=new Fe(0,0,0),E=0,b=!1,y=null,L=null,P=null,F=null,H=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,V=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=V>=2);let K=null,X={};const ee=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),q=new qt().fromArray(ee),k=new qt().fromArray(Me);function ie(j,Ve,xe,Ee){const Ye=new Uint8Array(4),$e=i.createTexture();i.bindTexture(j,$e),i.texParameteri(j,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(j,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let J=0;J<xe;J++)j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?i.texImage3D(Ve,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,Ye):i.texImage2D(Ve+J,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ye);return $e}const Y={};Y[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),W(i.DEPTH_TEST),r.setFunc(Pr),se(!1),re(fd),W(i.CULL_FACE),R(Zn);function W(j){h[j]!==!0&&(i.enable(j),h[j]=!0)}function te(j){h[j]!==!1&&(i.disable(j),h[j]=!1)}function be(j,Ve){return f[j]!==Ve?(i.bindFramebuffer(j,Ve),f[j]=Ve,j===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ve),j===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ve),!0):!1}function Ue(j,Ve){let xe=v,Ee=!1;if(j){xe=u.get(Ve),xe===void 0&&(xe=[],u.set(Ve,xe));const Ye=j.textures;if(xe.length!==Ye.length||xe[0]!==i.COLOR_ATTACHMENT0){for(let $e=0,J=Ye.length;$e<J;$e++)xe[$e]=i.COLOR_ATTACHMENT0+$e;xe.length=Ye.length,Ee=!0}}else xe[0]!==i.BACK&&(xe[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(xe)}function rt(j){return g!==j?(i.useProgram(j),g=j,!0):!1}const ye={[is]:i.FUNC_ADD,[pg]:i.FUNC_SUBTRACT,[mg]:i.FUNC_REVERSE_SUBTRACT};ye[gg]=i.MIN,ye[vg]=i.MAX;const Q={[pa]:i.ZERO,[xg]:i.ONE,[_g]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[bg]:i.SRC_ALPHA_SATURATE,[su]:i.DST_COLOR,[iu]:i.DST_ALPHA,[Mg]:i.ONE_MINUS_SRC_COLOR,[nu]:i.ONE_MINUS_SRC_ALPHA,[Sg]:i.ONE_MINUS_DST_COLOR,[yg]:i.ONE_MINUS_DST_ALPHA,[wg]:i.CONSTANT_COLOR,[Tg]:i.ONE_MINUS_CONSTANT_COLOR,[Eg]:i.CONSTANT_ALPHA,[Ag]:i.ONE_MINUS_CONSTANT_ALPHA};function R(j,Ve,xe,Ee,Ye,$e,J,we,Ge,Se){if(j===Zn){x===!0&&(te(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),j!==w0){if(j!==p||Se!==b){if((m!==is||M!==is)&&(i.blendEquation(i.FUNC_ADD),m=is,M=is),Se)switch(j){case Fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.ONE,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}d=null,S=null,N=null,A=null,w.set(0,0,0),E=0,p=j,b=Se}return}Ye=Ye||Ve,$e=$e||xe,J=J||Ee,(Ve!==m||Ye!==M)&&(i.blendEquationSeparate(ye[Ve],ye[Ye]),m=Ve,M=Ye),(xe!==d||Ee!==S||$e!==N||J!==A)&&(i.blendFuncSeparate(Q[xe],Q[Ee],Q[$e],Q[J]),d=xe,S=Ee,N=$e,A=J),(we.equals(w)===!1||Ge!==E)&&(i.blendColor(we.r,we.g,we.b,Ge),w.copy(we),E=Ge),p=j,b=!1}function le(j,Ve){j.side===vn?te(i.CULL_FACE):W(i.CULL_FACE);let xe=j.side===Jn;Ve&&(xe=!xe),se(xe),j.blending===Fo&&j.transparent===!1?R(Zn):R(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),r.setFunc(j.depthFunc),r.setTest(j.depthTest),r.setMask(j.depthWrite),o.setMask(j.colorWrite);const Ee=j.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),De(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(j){y!==j&&(j?i.frontFace(i.CW):i.frontFace(i.CCW),y=j)}function re(j){j!==fg?(W(i.CULL_FACE),j!==L&&(j===fd?i.cullFace(i.BACK):j===dg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),L=j}function he(j){j!==P&&(U&&i.lineWidth(j),P=j)}function De(j,Ve,xe){j?(W(i.POLYGON_OFFSET_FILL),(F!==Ve||H!==xe)&&(i.polygonOffset(Ve,xe),F=Ve,H=xe)):te(i.POLYGON_OFFSET_FILL)}function _e(j){j?W(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function D(j){j===void 0&&(j=i.TEXTURE0+O-1),K!==j&&(i.activeTexture(j),K=j)}function T(j,Ve,xe){xe===void 0&&(K===null?xe=i.TEXTURE0+O-1:xe=K);let Ee=X[xe];Ee===void 0&&(Ee={type:void 0,texture:void 0},X[xe]=Ee),(Ee.type!==j||Ee.texture!==Ve)&&(K!==xe&&(i.activeTexture(xe),K=xe),i.bindTexture(j,Ve||Y[j]),Ee.type=j,Ee.texture=Ve)}function Z(){const j=X[K];j!==void 0&&j.type!==void 0&&(i.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function pe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{i.compressedTexImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{i.texSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function st(){try{i.texStorage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Re(){try{i.texStorage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function He(){try{i.texImage2D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(j){q.equals(j)===!1&&(i.scissor(j.x,j.y,j.z,j.w),q.copy(j))}function Ze(j){k.equals(j)===!1&&(i.viewport(j.x,j.y,j.z,j.w),k.copy(j))}function xt(j,Ve){let xe=c.get(Ve);xe===void 0&&(xe=new WeakMap,c.set(Ve,xe));let Ee=xe.get(j);Ee===void 0&&(Ee=i.getUniformBlockIndex(Ve,j.name),xe.set(j,Ee))}function gt(j,Ve){const Ee=c.get(Ve).get(j);l.get(Ve)!==Ee&&(i.uniformBlockBinding(Ve,Ee,j.__bindingPointIndex),l.set(Ve,Ee))}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,X={},f={},u=new WeakMap,v=[],g=null,x=!1,p=null,m=null,d=null,S=null,M=null,N=null,A=null,w=new Fe(0,0,0),E=0,b=!1,y=null,L=null,P=null,F=null,H=null,q.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:W,disable:te,bindFramebuffer:be,drawBuffers:Ue,useProgram:rt,setBlending:R,setMaterial:le,setFlipSided:se,setCullFace:re,setLineWidth:he,setPolygonOffset:De,setScissorTest:_e,activeTexture:D,bindTexture:T,unbindTexture:Z,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:He,texImage3D:Be,updateUBOMapping:xt,uniformBlockBinding:gt,texStorage2D:st,texStorage3D:Re,texSubImage2D:ge,texSubImage3D:Pe,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ne,scissor:et,viewport:Ze,reset:Tt}}function up(i,e,t,n){const s=iy(n);switch(t){case F0:return i*e;case O0:return i*e;case k0:return i*e*2;case pf:return i*e/s.components*s.byteLength;case mf:return i*e/s.components*s.byteLength;case B0:return i*e*2/s.components*s.byteLength;case gf:return i*e*2/s.components*s.byteLength;case z0:return i*e*3/s.components*s.byteLength;case Ci:return i*e*4/s.components*s.byteLength;case vf:return i*e*4/s.components*s.byteLength;case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ql:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mu:case vu:return Math.max(i,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(i,8)*Math.max(e,8)/2;case xu:case _u:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Eu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case tc:case Uu:case Fu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case H0:case zu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ou:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function iy(i){switch(i){case _s:case D0:return{byteLength:1,components:1};case Da:case N0:case Li:return{byteLength:2,components:1};case ff:case df:return{byteLength:2,components:4};case Bo:case uf:case rs:return{byteLength:4,components:1};case U0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function sy(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap;let f;const u=new WeakMap;let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return v?new OffscreenCanvas(D,T):Fa("canvas")}function x(D,T,Z){let pe=1;const me=_e(D);if((me.width>Z||me.height>Z)&&(pe=Z/Math.max(me.width,me.height)),pe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ge=Math.floor(pe*me.width),Pe=Math.floor(pe*me.height);f===void 0&&(f=g(ge,Pe));const Ae=T?g(ge,Pe):f;return Ae.width=ge,Ae.height=Pe,Ae.getContext("2d").drawImage(D,0,0,ge,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ge+"x"+Pe+")."),Ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){i.generateMipmap(D)}function d(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(D,T,Z,pe,me=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ge=T;if(T===i.RED&&(Z===i.FLOAT&&(ge=i.R32F),Z===i.HALF_FLOAT&&(ge=i.R16F),Z===i.UNSIGNED_BYTE&&(ge=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.R8UI),Z===i.UNSIGNED_SHORT&&(ge=i.R16UI),Z===i.UNSIGNED_INT&&(ge=i.R32UI),Z===i.BYTE&&(ge=i.R8I),Z===i.SHORT&&(ge=i.R16I),Z===i.INT&&(ge=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(ge=i.RG32F),Z===i.HALF_FLOAT&&(ge=i.RG16F),Z===i.UNSIGNED_BYTE&&(ge=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ge=i.RG16UI),Z===i.UNSIGNED_INT&&(ge=i.RG32UI),Z===i.BYTE&&(ge=i.RG8I),Z===i.SHORT&&(ge=i.RG16I),Z===i.INT&&(ge=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),Z===i.UNSIGNED_INT&&(ge=i.RGB32UI),Z===i.BYTE&&(ge=i.RGB8I),Z===i.SHORT&&(ge=i.RGB16I),Z===i.INT&&(ge=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ge=i.RGBA32UI),Z===i.BYTE&&(ge=i.RGBA8I),Z===i.SHORT&&(ge=i.RGBA16I),Z===i.INT&&(ge=i.RGBA32I)),T===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),T===i.RGBA){const Pe=me?Ac:zt.getTransfer(pe);Z===i.FLOAT&&(ge=i.RGBA32F),Z===i.HALF_FLOAT&&(ge=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ge=Pe===nn?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function M(D,T){let Z;return D?T===null||T===Bo||T===Ho?Z=i.DEPTH24_STENCIL8:T===rs?Z=i.DEPTH32F_STENCIL8:T===Da&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bo||T===Ho?Z=i.DEPTH_COMPONENT24:T===rs?Z=i.DEPTH_COMPONENT32F:T===Da&&(Z=i.DEPTH_COMPONENT16),Z}function N(D,T){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==Qn&&D.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){const T=D.target;T.removeEventListener("dispose",A),E(T),T.isVideoTexture&&h.delete(T)}function w(D){const T=D.target;T.removeEventListener("dispose",w),y(T)}function E(D){const T=n.get(D);if(T.__webglInit===void 0)return;const Z=D.source,pe=u.get(Z);if(pe){const me=pe[T.__cacheKey];me.usedTimes--,me.usedTimes===0&&b(D),Object.keys(pe).length===0&&u.delete(Z)}n.remove(D)}function b(D){const T=n.get(D);i.deleteTexture(T.__webglTexture);const Z=D.source,pe=u.get(Z);delete pe[T.__cacheKey],r.memory.textures--}function y(D){const T=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let me=0;me<T.__webglFramebuffer[pe].length;me++)i.deleteFramebuffer(T.__webglFramebuffer[pe][me]);else i.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)i.deleteFramebuffer(T.__webglFramebuffer[pe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=D.textures;for(let pe=0,me=Z.length;pe<me;pe++){const ge=n.get(Z[pe]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),r.memory.textures--),n.remove(Z[pe])}n.remove(D)}let L=0;function P(){L=0}function F(){const D=L;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),L+=1,D}function H(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function O(D,T){const Z=n.get(D);if(D.isVideoTexture&&he(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const pe=D.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Z,D,T);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function U(D,T){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){k(Z,D,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function V(D,T){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){k(Z,D,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function z(D,T){const Z=n.get(D);if(D.version>0&&Z.__version!==D.version){ie(Z,D,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const K={[Wn]:i.REPEAT,[co]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},X={[Qn]:i.NEAREST,[I0]:i.NEAREST_MIPMAP_NEAREST,[ma]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[Kl]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},ee={[zg]:i.NEVER,[Gg]:i.ALWAYS,[Og]:i.LESS,[G0]:i.LEQUAL,[kg]:i.EQUAL,[Vg]:i.GEQUAL,[Bg]:i.GREATER,[Hg]:i.NOTEQUAL};function Me(D,T){if(T.type===rs&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===xi||T.magFilter===Kl||T.magFilter===ma||T.magFilter===zs||T.minFilter===xi||T.minFilter===Kl||T.minFilter===ma||T.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,K[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,K[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,K[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,X[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,X[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qn||T.minFilter!==ma&&T.minFilter!==zs||T.type===rs&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function q(D,T){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",A));const pe=T.source;let me=u.get(pe);me===void 0&&(me={},u.set(pe,me));const ge=H(T);if(ge!==D.__cacheKey){me[ge]===void 0&&(me[ge]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),me[ge].usedTimes++;const Pe=me[D.__cacheKey];Pe!==void 0&&(me[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(T)),D.__cacheKey=ge,D.__webglTexture=me[ge].texture}return Z}function k(D,T,Z){let pe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=i.TEXTURE_3D);const me=q(D,T),ge=T.source;t.bindTexture(pe,D.__webglTexture,i.TEXTURE0+Z);const Pe=n.get(ge);if(ge.version!==Pe.__version||me===!0){t.activeTexture(i.TEXTURE0+Z);const Ae=zt.getPrimaries(zt.workingColorSpace),Ne=T.colorSpace===ao?null:zt.getPrimaries(T.colorSpace),st=T.colorSpace===ao||Ae===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Re=x(T.image,!1,s.maxTextureSize);Re=De(T,Re);const He=o.convert(T.format,T.colorSpace),Be=o.convert(T.type);let et=S(T.internalFormat,He,Be,T.colorSpace,T.isVideoTexture);Me(pe,T);let Ze;const xt=T.mipmaps,gt=T.isVideoTexture!==!0,Tt=Pe.__version===void 0||me===!0,j=ge.dataReady,Ve=N(T,Re);if(T.isDepthTexture)et=M(T.format===Vo,T.type),Tt&&(gt?t.texStorage2D(i.TEXTURE_2D,1,et,Re.width,Re.height):t.texImage2D(i.TEXTURE_2D,0,et,Re.width,Re.height,0,He,Be,null));else if(T.isDataTexture)if(xt.length>0){gt&&Tt&&t.texStorage2D(i.TEXTURE_2D,Ve,et,xt[0].width,xt[0].height);for(let xe=0,Ee=xt.length;xe<Ee;xe++)Ze=xt[xe],gt?j&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ze.width,Ze.height,He,Be,Ze.data):t.texImage2D(i.TEXTURE_2D,xe,et,Ze.width,Ze.height,0,He,Be,Ze.data);T.generateMipmaps=!1}else gt?(Tt&&t.texStorage2D(i.TEXTURE_2D,Ve,et,Re.width,Re.height),j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re.width,Re.height,He,Be,Re.data)):t.texImage2D(i.TEXTURE_2D,0,et,Re.width,Re.height,0,He,Be,Re.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){gt&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,et,xt[0].width,xt[0].height,Re.depth);for(let xe=0,Ee=xt.length;xe<Ee;xe++)if(Ze=xt[xe],T.format!==Ci)if(He!==null)if(gt){if(j)if(T.layerUpdates.size>0){const Ye=up(Ze.width,Ze.height,T.format,T.type);for(const $e of T.layerUpdates){const J=Ze.data.subarray($e*Ye/Ze.data.BYTES_PER_ELEMENT,($e+1)*Ye/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,$e,Ze.width,Ze.height,1,He,J)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ze.width,Ze.height,Re.depth,He,Ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,et,Ze.width,Ze.height,Re.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Ze.width,Ze.height,Re.depth,He,Be,Ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,et,Ze.width,Ze.height,Re.depth,0,He,Be,Ze.data)}else{gt&&Tt&&t.texStorage2D(i.TEXTURE_2D,Ve,et,xt[0].width,xt[0].height);for(let xe=0,Ee=xt.length;xe<Ee;xe++)Ze=xt[xe],T.format!==Ci?He!==null?gt?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Ze.width,Ze.height,He,Ze.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,et,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?j&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ze.width,Ze.height,He,Be,Ze.data):t.texImage2D(i.TEXTURE_2D,xe,et,Ze.width,Ze.height,0,He,Be,Ze.data)}else if(T.isDataArrayTexture)if(gt){if(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,et,Re.width,Re.height,Re.depth),j)if(T.layerUpdates.size>0){const xe=up(Re.width,Re.height,T.format,T.type);for(const Ee of T.layerUpdates){const Ye=Re.data.subarray(Ee*xe/Re.data.BYTES_PER_ELEMENT,(Ee+1)*xe/Re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ee,Re.width,Re.height,1,He,Be,Ye)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Re.width,Re.height,Re.depth,He,Be,Re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,et,Re.width,Re.height,Re.depth,0,He,Be,Re.data);else if(T.isData3DTexture)gt?(Tt&&t.texStorage3D(i.TEXTURE_3D,Ve,et,Re.width,Re.height,Re.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Re.width,Re.height,Re.depth,He,Be,Re.data)):t.texImage3D(i.TEXTURE_3D,0,et,Re.width,Re.height,Re.depth,0,He,Be,Re.data);else if(T.isFramebufferTexture){if(Tt)if(gt)t.texStorage2D(i.TEXTURE_2D,Ve,et,Re.width,Re.height);else{let xe=Re.width,Ee=Re.height;for(let Ye=0;Ye<Ve;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,et,xe,Ee,0,He,Be,null),xe>>=1,Ee>>=1}}else if(xt.length>0){if(gt&&Tt){const xe=_e(xt[0]);t.texStorage2D(i.TEXTURE_2D,Ve,et,xe.width,xe.height)}for(let xe=0,Ee=xt.length;xe<Ee;xe++)Ze=xt[xe],gt?j&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,He,Be,Ze):t.texImage2D(i.TEXTURE_2D,xe,et,He,Be,Ze);T.generateMipmaps=!1}else if(gt){if(Tt){const xe=_e(Re);t.texStorage2D(i.TEXTURE_2D,Ve,et,xe.width,xe.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,He,Be,Re)}else t.texImage2D(i.TEXTURE_2D,0,et,He,Be,Re);p(T)&&m(pe),Pe.__version=ge.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function ie(D,T,Z){if(T.image.length!==6)return;const pe=q(D,T),me=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Z);const ge=n.get(me);if(me.version!==ge.__version||pe===!0){t.activeTexture(i.TEXTURE0+Z);const Pe=zt.getPrimaries(zt.workingColorSpace),Ae=T.colorSpace===ao?null:zt.getPrimaries(T.colorSpace),Ne=T.colorSpace===ao||Pe===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);const st=T.isCompressedTexture||T.image[0].isCompressedTexture,Re=T.image[0]&&T.image[0].isDataTexture,He=[];for(let Ee=0;Ee<6;Ee++)!st&&!Re?He[Ee]=x(T.image[Ee],!0,s.maxCubemapSize):He[Ee]=Re?T.image[Ee].image:T.image[Ee],He[Ee]=De(T,He[Ee]);const Be=He[0],et=o.convert(T.format,T.colorSpace),Ze=o.convert(T.type),xt=S(T.internalFormat,et,Ze,T.colorSpace),gt=T.isVideoTexture!==!0,Tt=ge.__version===void 0||pe===!0,j=me.dataReady;let Ve=N(T,Be);Me(i.TEXTURE_CUBE_MAP,T);let xe;if(st){gt&&Tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,xt,Be.width,Be.height);for(let Ee=0;Ee<6;Ee++){xe=He[Ee].mipmaps;for(let Ye=0;Ye<xe.length;Ye++){const $e=xe[Ye];T.format!==Ci?et!==null?gt?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye,0,0,$e.width,$e.height,et,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye,xt,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye,0,0,$e.width,$e.height,et,Ze,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye,xt,$e.width,$e.height,0,et,Ze,$e.data)}}}else{if(xe=T.mipmaps,gt&&Tt){xe.length>0&&Ve++;const Ee=_e(He[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,xt,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Re){gt?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,He[Ee].width,He[Ee].height,et,Ze,He[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xt,He[Ee].width,He[Ee].height,0,et,Ze,He[Ee].data);for(let Ye=0;Ye<xe.length;Ye++){const J=xe[Ye].image[Ee].image;gt?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye+1,0,0,J.width,J.height,et,Ze,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye+1,xt,J.width,J.height,0,et,Ze,J.data)}}else{gt?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,et,Ze,He[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,xt,et,Ze,He[Ee]);for(let Ye=0;Ye<xe.length;Ye++){const $e=xe[Ye];gt?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye+1,0,0,et,Ze,$e.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ye+1,xt,et,Ze,$e.image[Ee])}}}p(T)&&m(i.TEXTURE_CUBE_MAP),ge.__version=me.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Y(D,T,Z,pe,me,ge){const Pe=o.convert(Z.format,Z.colorSpace),Ae=o.convert(Z.type),Ne=S(Z.internalFormat,Pe,Ae,Z.colorSpace),st=n.get(T),Re=n.get(Z);if(Re.__renderTarget=T,!st.__hasExternalTextures){const He=Math.max(1,T.width>>ge),Be=Math.max(1,T.height>>ge);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,ge,Ne,He,Be,T.depth,0,Pe,Ae,null):t.texImage2D(me,ge,Ne,He,Be,0,Pe,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),re(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,me,Re.__webglTexture,0,se(T)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,me,Re.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function W(D,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){const pe=T.depthTexture,me=pe&&pe.isDepthTexture?pe.type:null,ge=M(T.stencilBuffer,me),Pe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=se(T);re(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,ge,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ge,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ge,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,D)}else{const pe=T.textures;for(let me=0;me<pe.length;me++){const ge=pe[me],Pe=o.convert(ge.format,ge.colorSpace),Ae=o.convert(ge.type),Ne=S(ge.internalFormat,Pe,Ae,ge.colorSpace),st=se(T);Z&&re(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Ne,T.width,T.height):re(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Ne,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(D,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=n.get(T.depthTexture);pe.__renderTarget=T,(!pe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),O(T.depthTexture,0);const me=pe.__webglTexture,ge=se(T);if(T.depthTexture.format===Sr)re(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,me,0);else if(T.depthTexture.format===Vo)re(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function be(D){const T=n.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const pe=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const me=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",me)};pe.addEventListener("dispose",me),T.__depthDisposeCallback=me}T.__boundDepthTexture=pe}if(D.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");te(T.__webglFramebuffer,D)}else if(Z){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=i.createRenderbuffer(),W(T.__webglDepthbuffer[pe],D,!1);else{const me=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),W(T.__webglDepthbuffer,D,!1);else{const pe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(D,T,Z){const pe=n.get(D);T!==void 0&&Y(pe.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&be(D)}function rt(D){const T=D.texture,Z=n.get(D),pe=n.get(T);D.addEventListener("dispose",w);const me=D.textures,ge=D.isWebGLCubeRenderTarget===!0,Pe=me.length>1;if(Pe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=T.version,r.memory.textures++),ge){Z.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Ae]=[];for(let Ne=0;Ne<T.mipmaps.length;Ne++)Z.__webglFramebuffer[Ae][Ne]=i.createFramebuffer()}else Z.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ae=0;Ae<T.mipmaps.length;Ae++)Z.__webglFramebuffer[Ae]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let Ae=0,Ne=me.length;Ae<Ne;Ae++){const st=n.get(me[Ae]);st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&re(D)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ae=0;Ae<me.length;Ae++){const Ne=me[Ae];Z.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae]);const st=o.convert(Ne.format,Ne.colorSpace),Re=o.convert(Ne.type),He=S(Ne.internalFormat,st,Re,Ne.colorSpace,D.isXRRenderTarget===!0),Be=se(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,He,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),W(Z.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Me(i.TEXTURE_CUBE_MAP,T);for(let Ae=0;Ae<6;Ae++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)Y(Z.__webglFramebuffer[Ae][Ne],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ne);else Y(Z.__webglFramebuffer[Ae],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);p(T)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let Ae=0,Ne=me.length;Ae<Ne;Ae++){const st=me[Ae],Re=n.get(st);t.bindTexture(i.TEXTURE_2D,Re.__webglTexture),Me(i.TEXTURE_2D,st),Y(Z.__webglFramebuffer,D,st,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,0),p(st)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ae=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,pe.__webglTexture),Me(Ae,T),T.mipmaps&&T.mipmaps.length>0)for(let Ne=0;Ne<T.mipmaps.length;Ne++)Y(Z.__webglFramebuffer[Ne],D,T,i.COLOR_ATTACHMENT0,Ae,Ne);else Y(Z.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,Ae,0);p(T)&&m(Ae),t.unbindTexture()}D.depthBuffer&&be(D)}function ye(D){const T=D.textures;for(let Z=0,pe=T.length;Z<pe;Z++){const me=T[Z];if(p(me)){const ge=d(D),Pe=n.get(me).__webglTexture;t.bindTexture(ge,Pe),m(ge),t.unbindTexture()}}}const Q=[],R=[];function le(D){if(D.samples>0){if(re(D)===!1){const T=D.textures,Z=D.width,pe=D.height;let me=i.COLOR_BUFFER_BIT;const ge=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(D),Ae=T.length>1;if(Ae)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ne]);const st=n.get(T[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,st,0)}i.blitFramebuffer(0,0,Z,pe,0,0,Z,pe,me,i.NEAREST),l===!0&&(Q.length=0,R.length=0,Q.push(i.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Q.push(ge),R.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ne]);const st=n.get(T[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,st,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function se(D){return Math.min(s.maxSamples,D.samples)}function re(D){const T=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function he(D){const T=r.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function De(D,T){const Z=D.colorSpace,pe=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==fi&&Z!==ao&&(zt.getTransfer(Z)===nn?(pe!==Ci||me!==_s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function _e(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=U,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=Ue,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=ye,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=re}function oy(i,e){function t(n,s=ao){let o;const r=zt.getTransfer(s);if(n===_s)return i.UNSIGNED_BYTE;if(n===ff)return i.UNSIGNED_SHORT_4_4_4_4;if(n===df)return i.UNSIGNED_SHORT_5_5_5_1;if(n===U0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===D0)return i.BYTE;if(n===N0)return i.SHORT;if(n===Da)return i.UNSIGNED_SHORT;if(n===uf)return i.INT;if(n===Bo)return i.UNSIGNED_INT;if(n===rs)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===F0)return i.ALPHA;if(n===z0)return i.RGB;if(n===Ci)return i.RGBA;if(n===O0)return i.LUMINANCE;if(n===k0)return i.LUMINANCE_ALPHA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Vo)return i.DEPTH_STENCIL;if(n===pf)return i.RED;if(n===mf)return i.RED_INTEGER;if(n===B0)return i.RG;if(n===gf)return i.RG_INTEGER;if(n===vf)return i.RGBA_INTEGER;if(n===Zl||n===Jl||n===Ql||n===ec)if(r===nn)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Zl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ql)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ec)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Zl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ql)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ec)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pu||n===mu||n===gu||n===vu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===pu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gu)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xu||n===_u||n===Mu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===xu||n===_u)return r===nn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Mu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yu||n===Su||n===bu||n===wu||n===Tu||n===Eu||n===Au||n===Ru||n===Cu||n===Pu||n===Lu||n===Iu||n===Du||n===Nu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===yu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Su)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Eu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Au)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ru)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Lu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Iu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Du)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nu)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===Uu||n===Fu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===tc)return r===nn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===H0||n===zu||n===Ou||n===ku)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===tc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===zu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ou)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ku)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class ry extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class mt extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ay={type:"move"};class Th{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),v=.02,g=.005;c.inputState.pinching&&u>v+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=v-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ay)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const ly=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cy=`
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

}`;class hy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Dn,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new en({vertexShader:ly,fragmentShader:cy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ce(new Mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class uy extends Vr{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,v=null,g=null;const x=new hy,p=t.getContextAttributes();let m=null,d=null;const S=[],M=[],N=new Te;let A=null;const w=new hi;w.viewport=new qt;const E=new hi;E.viewport=new qt;const b=[w,E],y=new ry;let L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ie=S[k];return ie===void 0&&(ie=new Th,S[k]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(k){let ie=S[k];return ie===void 0&&(ie=new Th,S[k]=ie),ie.getGripSpace()},this.getHand=function(k){let ie=S[k];return ie===void 0&&(ie=new Th,S[k]=ie),ie.getHandSpace()};function F(k){const ie=M.indexOf(k.inputSource);if(ie===-1)return;const Y=S[ie];Y!==void 0&&(Y.update(k.inputSource,k.frame,c||r),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function H(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",O);for(let k=0;k<S.length;k++){const ie=M[k];ie!==null&&(M[k]=null,S[k].disconnect(ie))}L=null,P=null,x.reset(),e.setRenderTarget(m),v=null,u=null,f=null,s=null,d=null,q.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return u!==null?u:v},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",H),s.addEventListener("inputsourceschange",O),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(N),s.renderState.layers===void 0){const ie={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};v=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),d=new _i(v.framebufferWidth,v.framebufferHeight,{format:Ci,type:_s,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let ie=null,Y=null,W=null;p.depth&&(W=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=p.stencil?Vo:Sr,Y=p.stencil?Ho:Bo);const te={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:o};f=new XRWebGLBinding(s,t),u=f.createProjectionLayer(te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),d=new _i(u.textureWidth,u.textureHeight,{format:Ci,type:_s,depthTexture:new bf(u.textureWidth,u.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(k){for(let ie=0;ie<k.removed.length;ie++){const Y=k.removed[ie],W=M.indexOf(Y);W>=0&&(M[W]=null,S[W].disconnect(Y))}for(let ie=0;ie<k.added.length;ie++){const Y=k.added[ie];let W=M.indexOf(Y);if(W===-1){for(let be=0;be<S.length;be++)if(be>=M.length){M.push(Y),W=be;break}else if(M[be]===null){M[be]=Y,W=be;break}if(W===-1)break}const te=S[W];te&&te.connect(Y)}}const U=new C,V=new C;function z(k,ie,Y){U.setFromMatrixPosition(ie.matrixWorld),V.setFromMatrixPosition(Y.matrixWorld);const W=U.distanceTo(V),te=ie.projectionMatrix.elements,be=Y.projectionMatrix.elements,Ue=te[14]/(te[10]-1),rt=te[14]/(te[10]+1),ye=(te[9]+1)/te[5],Q=(te[9]-1)/te[5],R=(te[8]-1)/te[0],le=(be[8]+1)/be[0],se=Ue*R,re=Ue*le,he=W/(-R+le),De=he*-R;if(ie.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(De),k.translateZ(he),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),te[10]===-1)k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const _e=Ue+he,D=rt+he,T=se-De,Z=re+(W-De),pe=ye*rt/D*_e,me=Q*rt/D*_e;k.projectionMatrix.makePerspective(T,Z,pe,me,_e,D),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function K(k,ie){ie===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ie.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let ie=k.near,Y=k.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(Y=x.depthFar)),y.near=E.near=w.near=ie,y.far=E.far=w.far=Y,(L!==y.near||P!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,P=y.far),w.layers.mask=k.layers.mask|2,E.layers.mask=k.layers.mask|4,y.layers.mask=w.layers.mask|E.layers.mask;const W=k.parent,te=y.cameras;K(y,W);for(let be=0;be<te.length;be++)K(te[be],W);te.length===2?z(y,w,E):y.projectionMatrix.copy(w.projectionMatrix),X(k,y,W)};function X(k,ie,Y){Y===null?k.matrix.copy(ie.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(ie.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ie.projectionMatrix),k.projectionMatrixInverse.copy(ie.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Dr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&v===null))return l},this.setFoveation=function(k){l=k,u!==null&&(u.fixedFoveation=k),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ee=null;function Me(k,ie){if(h=ie.getViewerPose(c||r),g=ie,h!==null){const Y=h.views;v!==null&&(e.setRenderTargetFramebuffer(d,v.framebuffer),e.setRenderTarget(d));let W=!1;Y.length!==y.cameras.length&&(y.cameras.length=0,W=!0);for(let be=0;be<Y.length;be++){const Ue=Y[be];let rt=null;if(v!==null)rt=v.getViewport(Ue);else{const Q=f.getViewSubImage(u,Ue);rt=Q.viewport,be===0&&(e.setRenderTargetTextures(d,Q.colorTexture,u.ignoreDepthValues?void 0:Q.depthStencilTexture),e.setRenderTarget(d))}let ye=b[be];ye===void 0&&(ye=new hi,ye.layers.enable(be),ye.viewport=new qt,b[be]=ye),ye.matrix.fromArray(Ue.transform.matrix),ye.matrix.decompose(ye.position,ye.quaternion,ye.scale),ye.projectionMatrix.fromArray(Ue.projectionMatrix),ye.projectionMatrixInverse.copy(ye.projectionMatrix).invert(),ye.viewport.set(rt.x,rt.y,rt.width,rt.height),be===0&&(y.matrix.copy(ye.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),W===!0&&y.cameras.push(ye)}const te=s.enabledFeatures;if(te&&te.includes("depth-sensing")){const be=f.getDepthInformation(Y[0]);be&&be.isValid&&be.texture&&x.init(e,be,s.renderState)}}for(let Y=0;Y<S.length;Y++){const W=M[Y],te=S[Y];W!==null&&te!==void 0&&te.update(W,ie,c||r)}ee&&ee(k,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}const q=new tm;q.setAnimationLoop(Me),this.setAnimationLoop=function(k){ee=k},this.dispose=function(){}}}const Ro=new $i,fy=new dt;function dy(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,K0(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,d,S,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),f(p,m)):m.isMeshPhongMaterial?(o(p,m),h(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&v(p,m,M)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),x(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,d,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Jn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Jn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const d=e.get(m),S=d.envMap,M=d.envMapRotation;S&&(p.envMap.value=S,Ro.copy(M),Ro.x*=-1,Ro.y*=-1,Ro.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ro.y*=-1,Ro.z*=-1),p.envMapRotation.value.setFromMatrix4(fy.makeRotationFromEuler(Ro)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,d,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*d,p.scale.value=S*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function v(p,m,d){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=d.texture,p.transmissionSamplerSize.value.set(d.width,d.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const d=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(d.matrixWorld),p.nearDistance.value=d.shadow.camera.near,p.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function py(i,e,t,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(d,S){const M=S.program;n.uniformBlockBinding(d,M)}function c(d,S){let M=s[d.id];M===void 0&&(g(d),M=h(d),s[d.id]=M,d.addEventListener("dispose",p));const N=S.program;n.updateUBOMapping(d,N);const A=e.render.frame;o[d.id]!==A&&(u(d),o[d.id]=A)}function h(d){const S=f();d.__bindingPointIndex=S;const M=i.createBuffer(),N=d.__size,A=d.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,N,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function f(){for(let d=0;d<a;d++)if(r.indexOf(d)===-1)return r.push(d),d;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(d){const S=s[d.id],M=d.uniforms,N=d.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,w=M.length;A<w;A++){const E=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,y=E.length;b<y;b++){const L=E[b];if(v(L,A,b,N)===!0){const P=L.__offset,F=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let O=0;O<F.length;O++){const U=F[O],V=x(U);typeof U=="number"||typeof U=="boolean"?(L.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,P+H,L.__data)):U.isMatrix3?(L.__data[0]=U.elements[0],L.__data[1]=U.elements[1],L.__data[2]=U.elements[2],L.__data[3]=0,L.__data[4]=U.elements[3],L.__data[5]=U.elements[4],L.__data[6]=U.elements[5],L.__data[7]=0,L.__data[8]=U.elements[6],L.__data[9]=U.elements[7],L.__data[10]=U.elements[8],L.__data[11]=0):(U.toArray(L.__data,H),H+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function v(d,S,M,N){const A=d.value,w=S+"_"+M;if(N[w]===void 0)return typeof A=="number"||typeof A=="boolean"?N[w]=A:N[w]=A.clone(),!0;{const E=N[w];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return N[w]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(d){const S=d.uniforms;let M=0;const N=16;for(let w=0,E=S.length;w<E;w++){const b=Array.isArray(S[w])?S[w]:[S[w]];for(let y=0,L=b.length;y<L;y++){const P=b[y],F=Array.isArray(P.value)?P.value:[P.value];for(let H=0,O=F.length;H<O;H++){const U=F[H],V=x(U),z=M%N,K=z%V.boundary,X=z+K;M+=K,X!==0&&N-X<V.storage&&(M+=N-X),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=V.storage}}}const A=M%N;return A>0&&(M+=N-A),d.__size=M,d.__cache={},this}function x(d){const S={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(S.boundary=4,S.storage=4):d.isVector2?(S.boundary=8,S.storage=8):d.isVector3||d.isColor?(S.boundary=16,S.storage=12):d.isVector4?(S.boundary=16,S.storage=16):d.isMatrix3?(S.boundary=48,S.storage=48):d.isMatrix4?(S.boundary=64,S.storage=64):d.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",d),S}function p(d){const S=d.target;S.removeEventListener("dispose",p);const M=r.indexOf(S.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const d in s)i.deleteBuffer(s[d]);r=[],s={},o={}}return{bind:l,update:c,dispose:m}}class my{constructor(e={}){const{canvas:t=rv(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const d=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=kt,this.toneMapping=uo,this.toneMappingExposure=1;const M=this;let N=!1,A=0,w=0,E=null,b=-1,y=null;const L=new qt,P=new qt;let F=null;const H=new Fe(0);let O=0,U=t.width,V=t.height,z=1,K=null,X=null;const ee=new qt(0,0,U,V),Me=new qt(0,0,U,V);let q=!1;const k=new yf;let ie=!1,Y=!1;const W=new dt,te=new dt,be=new C,Ue=new qt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ye=!1;function Q(){return E===null?z:1}let R=n;function le(I,ne){return t.getContext(I,ne)}try{const I={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cf}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",$e,!1),R===null){const ne="webgl2";if(R=le(ne,I),R===null)throw le(ne)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let se,re,he,De,_e,D,T,Z,pe,me,ge,Pe,Ae,Ne,st,Re,He,Be,et,Ze,xt,gt,Tt,j;function Ve(){se=new M_(R),se.init(),gt=new oy(R,se),re=new p_(R,se,e,gt),he=new ny(R,se),re.reverseDepthBuffer&&u&&he.buffers.depth.setReversed(!0),De=new b_(R),_e=new HM,D=new sy(R,se,he,_e,re,gt,De),T=new g_(M),Z=new __(M),pe=new Pv(R),Tt=new f_(R,pe),me=new y_(R,pe,De,Tt),ge=new T_(R,me,pe,De),et=new w_(R,re,D),Re=new m_(_e),Pe=new BM(M,T,Z,se,re,Tt,Re),Ae=new dy(M,_e),Ne=new GM,st=new jM(se),Be=new u_(M,T,Z,he,ge,v,l),He=new ey(M,ge,re),j=new py(R,De,re,he),Ze=new d_(R,se,De),xt=new S_(R,se,De),De.programs=Pe.programs,M.capabilities=re,M.extensions=se,M.properties=_e,M.renderLists=Ne,M.shadowMap=He,M.state=he,M.info=De}Ve();const xe=new uy(M,R);this.xr=xe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const I=se.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=se.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(I){I!==void 0&&(z=I,this.setSize(U,V,!1))},this.getSize=function(I){return I.set(U,V)},this.setSize=function(I,ne,ve=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,V=ne,t.width=Math.floor(I*z),t.height=Math.floor(ne*z),ve===!0&&(t.style.width=I+"px",t.style.height=ne+"px"),this.setViewport(0,0,I,ne)},this.getDrawingBufferSize=function(I){return I.set(U*z,V*z).floor()},this.setDrawingBufferSize=function(I,ne,ve){U=I,V=ne,z=ve,t.width=Math.floor(I*ve),t.height=Math.floor(ne*ve),this.setViewport(0,0,I,ne)},this.getCurrentViewport=function(I){return I.copy(L)},this.getViewport=function(I){return I.copy(ee)},this.setViewport=function(I,ne,ve,de){I.isVector4?ee.set(I.x,I.y,I.z,I.w):ee.set(I,ne,ve,de),he.viewport(L.copy(ee).multiplyScalar(z).round())},this.getScissor=function(I){return I.copy(Me)},this.setScissor=function(I,ne,ve,de){I.isVector4?Me.set(I.x,I.y,I.z,I.w):Me.set(I,ne,ve,de),he.scissor(P.copy(Me).multiplyScalar(z).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(I){he.setScissorTest(q=I)},this.setOpaqueSort=function(I){K=I},this.setTransparentSort=function(I){X=I},this.getClearColor=function(I){return I.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(I=!0,ne=!0,ve=!0){let de=0;if(I){let oe=!1;if(E!==null){const ze=E.texture.format;oe=ze===vf||ze===gf||ze===mf}if(oe){const ze=E.texture.type,Xe=ze===_s||ze===Bo||ze===Da||ze===Ho||ze===ff||ze===df,lt=Be.getClearColor(),ot=Be.getClearAlpha(),yt=lt.r,Et=lt.g,ct=lt.b;Xe?(g[0]=yt,g[1]=Et,g[2]=ct,g[3]=ot,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=yt,x[1]=Et,x[2]=ct,x[3]=ot,R.clearBufferiv(R.COLOR,0,x))}else de|=R.COLOR_BUFFER_BIT}ne&&(de|=R.DEPTH_BUFFER_BIT),ve&&(de|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),Ne.dispose(),st.dispose(),_e.dispose(),T.dispose(),Z.dispose(),ge.dispose(),Tt.dispose(),j.dispose(),Pe.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",at),xe.removeEventListener("sessionend",Je),ut.stop()};function Ee(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function Ye(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;const I=De.autoReset,ne=He.enabled,ve=He.autoUpdate,de=He.needsUpdate,oe=He.type;Ve(),De.autoReset=I,He.enabled=ne,He.autoUpdate=ve,He.needsUpdate=de,He.type=oe}function $e(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function J(I){const ne=I.target;ne.removeEventListener("dispose",J),we(ne)}function we(I){Ge(I),_e.remove(I)}function Ge(I){const ne=_e.get(I).programs;ne!==void 0&&(ne.forEach(function(ve){Pe.releaseProgram(ve)}),I.isShaderMaterial&&Pe.releaseShaderCache(I))}this.renderBufferDirect=function(I,ne,ve,de,oe,ze){ne===null&&(ne=rt);const Xe=oe.isMesh&&oe.matrixWorld.determinant()<0,lt=Mn(I,ne,ve,de,oe);he.setMaterial(de,Xe);let ot=ve.index,yt=1;if(de.wireframe===!0){if(ot=me.getWireframeAttribute(ve),ot===void 0)return;yt=2}const Et=ve.drawRange,ct=ve.attributes.position;let Ft=Et.start*yt,ln=(Et.start+Et.count)*yt;ze!==null&&(Ft=Math.max(Ft,ze.start*yt),ln=Math.min(ln,(ze.start+ze.count)*yt)),ot!==null?(Ft=Math.max(Ft,0),ln=Math.min(ln,ot.count)):ct!=null&&(Ft=Math.max(Ft,0),ln=Math.min(ln,ct.count));const Ht=ln-Ft;if(Ht<0||Ht===1/0)return;Tt.setup(oe,de,lt,ve,ot);let Fn,Gt=Ze;if(ot!==null&&(Fn=pe.get(ot),Gt=xt,Gt.setIndex(Fn)),oe.isMesh)de.wireframe===!0?(he.setLineWidth(de.wireframeLinewidth*Q()),Gt.setMode(R.LINES)):Gt.setMode(R.TRIANGLES);else if(oe.isLine){let ht=de.linewidth;ht===void 0&&(ht=1),he.setLineWidth(ht*Q()),oe.isLineSegments?Gt.setMode(R.LINES):oe.isLineLoop?Gt.setMode(R.LINE_LOOP):Gt.setMode(R.LINE_STRIP)}else oe.isPoints?Gt.setMode(R.POINTS):oe.isSprite&&Gt.setMode(R.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Gt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))Gt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const ht=oe._multiDrawStarts,wi=oe._multiDrawCounts,jt=oe._multiDrawCount,qn=ot?pe.get(ot).bytesPerElement:1,Ui=_e.get(de).currentProgram.getUniforms();for(let $n=0;$n<jt;$n++)Ui.setValue(R,"_gl_DrawID",$n),Gt.render(ht[$n]/qn,wi[$n])}else if(oe.isInstancedMesh)Gt.renderInstances(Ft,Ht,oe.count);else if(ve.isInstancedBufferGeometry){const ht=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,wi=Math.min(ve.instanceCount,ht);Gt.renderInstances(Ft,Ht,wi)}else Gt.render(Ft,Ht)};function Se(I,ne,ve){I.transparent===!0&&I.side===vn&&I.forceSinglePass===!1?(I.side=Jn,I.needsUpdate=!0,Xn(I,ne,ve),I.side=qs,I.needsUpdate=!0,Xn(I,ne,ve),I.side=vn):Xn(I,ne,ve)}this.compile=function(I,ne,ve=null){ve===null&&(ve=I),m=st.get(ve),m.init(ne),S.push(m),ve.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ne.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),I!==ve&&I.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ne.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),m.setupLights();const de=new Set;return I.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const ze=oe.material;if(ze)if(Array.isArray(ze))for(let Xe=0;Xe<ze.length;Xe++){const lt=ze[Xe];Se(lt,ve,oe),de.add(lt)}else Se(ze,ve,oe),de.add(ze)}),S.pop(),m=null,de},this.compileAsync=function(I,ne,ve=null){const de=this.compile(I,ne,ve);return new Promise(oe=>{function ze(){if(de.forEach(function(Xe){_e.get(Xe).currentProgram.isReady()&&de.delete(Xe)}),de.size===0){oe(I);return}setTimeout(ze,10)}se.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let We=null;function nt(I){We&&We(I)}function at(){ut.stop()}function Je(){ut.start()}const ut=new tm;ut.setAnimationLoop(nt),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(I){We=I,xe.setAnimationLoop(I),I===null?ut.stop():ut.start()},xe.addEventListener("sessionstart",at),xe.addEventListener("sessionend",Je),this.render=function(I,ne){if(ne!==void 0&&ne.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(ne),ne=xe.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,ne,E),m=st.get(I,S.length),m.init(ne),S.push(m),te.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),k.setFromProjectionMatrix(te),Y=this.localClippingEnabled,ie=Re.init(this.clippingPlanes,Y),p=Ne.get(I,d.length),p.init(),d.push(p),xe.enabled===!0&&xe.isPresenting===!0){const ze=M.xr.getDepthSensingMesh();ze!==null&&ft(ze,ne,-1/0,M.sortObjects)}ft(I,ne,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(K,X),ye=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ye&&Be.addToRenderList(p,I),this.info.render.frame++,ie===!0&&Re.beginShadows();const ve=m.state.shadowsArray;He.render(ve,I,ne),ie===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();const de=p.opaque,oe=p.transmissive;if(m.setupLights(),ne.isArrayCamera){const ze=ne.cameras;if(oe.length>0)for(let Xe=0,lt=ze.length;Xe<lt;Xe++){const ot=ze[Xe];vt(de,oe,I,ot)}ye&&Be.render(I);for(let Xe=0,lt=ze.length;Xe<lt;Xe++){const ot=ze[Xe];Pt(p,I,ot,ot.viewport)}}else oe.length>0&&vt(de,oe,I,ne),ye&&Be.render(I),Pt(p,I,ne);E!==null&&(D.updateMultisampleRenderTarget(E),D.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(M,I,ne),Tt.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],ie===!0&&Re.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?p=d[d.length-1]:p=null};function ft(I,ne,ve,de){if(I.visible===!1)return;if(I.layers.test(ne.layers)){if(I.isGroup)ve=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ne);else if(I.isLight)m.pushLight(I),I.castShadow&&m.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||k.intersectsSprite(I)){de&&Ue.setFromMatrixPosition(I.matrixWorld).applyMatrix4(te);const Xe=ge.update(I),lt=I.material;lt.visible&&p.push(I,Xe,lt,ve,Ue.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||k.intersectsObject(I))){const Xe=ge.update(I),lt=I.material;if(de&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ue.copy(I.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),Ue.copy(Xe.boundingSphere.center)),Ue.applyMatrix4(I.matrixWorld).applyMatrix4(te)),Array.isArray(lt)){const ot=Xe.groups;for(let yt=0,Et=ot.length;yt<Et;yt++){const ct=ot[yt],Ft=lt[ct.materialIndex];Ft&&Ft.visible&&p.push(I,Xe,Ft,ve,Ue.z,ct)}}else lt.visible&&p.push(I,Xe,lt,ve,Ue.z,null)}}const ze=I.children;for(let Xe=0,lt=ze.length;Xe<lt;Xe++)ft(ze[Xe],ne,ve,de)}function Pt(I,ne,ve,de){const oe=I.opaque,ze=I.transmissive,Xe=I.transparent;m.setupLightsView(ve),ie===!0&&Re.setGlobalState(M.clippingPlanes,ve),de&&he.viewport(L.copy(de)),oe.length>0&&Yt(oe,ne,ve),ze.length>0&&Yt(ze,ne,ve),Xe.length>0&&Yt(Xe,ne,ve),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function vt(I,ne,ve,de){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[de.id]===void 0&&(m.state.transmissionRenderTarget[de.id]=new _i(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Li:_s,minFilter:zs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:zt.workingColorSpace}));const ze=m.state.transmissionRenderTarget[de.id],Xe=de.viewport||L;ze.setSize(Xe.z,Xe.w);const lt=M.getRenderTarget();M.setRenderTarget(ze),M.getClearColor(H),O=M.getClearAlpha(),O<1&&M.setClearColor(16777215,.5),M.clear(),ye&&Be.render(ve);const ot=M.toneMapping;M.toneMapping=uo;const yt=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),m.setupLightsView(de),ie===!0&&Re.setGlobalState(M.clippingPlanes,de),Yt(I,ve,de),D.updateMultisampleRenderTarget(ze),D.updateRenderTargetMipmap(ze),se.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ct=0,Ft=ne.length;ct<Ft;ct++){const ln=ne[ct],Ht=ln.object,Fn=ln.geometry,Gt=ln.material,ht=ln.group;if(Gt.side===vn&&Ht.layers.test(de.layers)){const wi=Gt.side;Gt.side=Jn,Gt.needsUpdate=!0,xn(Ht,ve,de,Fn,Gt,ht),Gt.side=wi,Gt.needsUpdate=!0,Et=!0}}Et===!0&&(D.updateMultisampleRenderTarget(ze),D.updateRenderTargetMipmap(ze))}M.setRenderTarget(lt),M.setClearColor(H,O),yt!==void 0&&(de.viewport=yt),M.toneMapping=ot}function Yt(I,ne,ve){const de=ne.isScene===!0?ne.overrideMaterial:null;for(let oe=0,ze=I.length;oe<ze;oe++){const Xe=I[oe],lt=Xe.object,ot=Xe.geometry,yt=de===null?Xe.material:de,Et=Xe.group;lt.layers.test(ve.layers)&&xn(lt,ne,ve,ot,yt,Et)}}function xn(I,ne,ve,de,oe,ze){I.onBeforeRender(M,ne,ve,de,oe,ze),I.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),oe.onBeforeRender(M,ne,ve,de,I,ze),oe.transparent===!0&&oe.side===vn&&oe.forceSinglePass===!1?(oe.side=Jn,oe.needsUpdate=!0,M.renderBufferDirect(ve,ne,de,oe,I,ze),oe.side=qs,oe.needsUpdate=!0,M.renderBufferDirect(ve,ne,de,oe,I,ze),oe.side=vn):M.renderBufferDirect(ve,ne,de,oe,I,ze),I.onAfterRender(M,ne,ve,de,oe,ze)}function Xn(I,ne,ve){ne.isScene!==!0&&(ne=rt);const de=_e.get(I),oe=m.state.lights,ze=m.state.shadowsArray,Xe=oe.state.version,lt=Pe.getParameters(I,oe.state,ze,ne,ve),ot=Pe.getProgramCacheKey(lt);let yt=de.programs;de.environment=I.isMeshStandardMaterial?ne.environment:null,de.fog=ne.fog,de.envMap=(I.isMeshStandardMaterial?Z:T).get(I.envMap||de.environment),de.envMapRotation=de.environment!==null&&I.envMap===null?ne.environmentRotation:I.envMapRotation,yt===void 0&&(I.addEventListener("dispose",J),yt=new Map,de.programs=yt);let Et=yt.get(ot);if(Et!==void 0){if(de.currentProgram===Et&&de.lightsStateVersion===Xe)return an(I,lt),Et}else lt.uniforms=Pe.getUniforms(I),I.onBeforeCompile(lt,M),Et=Pe.acquireProgram(lt,ot),yt.set(ot,Et),de.uniforms=lt.uniforms;const ct=de.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ct.clippingPlanes=Re.uniform),an(I,lt),de.needsLights=ei(I),de.lightsStateVersion=Xe,de.needsLights&&(ct.ambientLightColor.value=oe.state.ambient,ct.lightProbe.value=oe.state.probe,ct.directionalLights.value=oe.state.directional,ct.directionalLightShadows.value=oe.state.directionalShadow,ct.spotLights.value=oe.state.spot,ct.spotLightShadows.value=oe.state.spotShadow,ct.rectAreaLights.value=oe.state.rectArea,ct.ltc_1.value=oe.state.rectAreaLTC1,ct.ltc_2.value=oe.state.rectAreaLTC2,ct.pointLights.value=oe.state.point,ct.pointLightShadows.value=oe.state.pointShadow,ct.hemisphereLights.value=oe.state.hemi,ct.directionalShadowMap.value=oe.state.directionalShadowMap,ct.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,ct.spotShadowMap.value=oe.state.spotShadowMap,ct.spotLightMatrix.value=oe.state.spotLightMatrix,ct.spotLightMap.value=oe.state.spotLightMap,ct.pointShadowMap.value=oe.state.pointShadowMap,ct.pointShadowMatrix.value=oe.state.pointShadowMatrix),de.currentProgram=Et,de.uniformsList=null,Et}function Ut(I){if(I.uniformsList===null){const ne=I.currentProgram.getUniforms();I.uniformsList=nc.seqWithValue(ne.seq,I.uniforms)}return I.uniformsList}function an(I,ne){const ve=_e.get(I);ve.outputColorSpace=ne.outputColorSpace,ve.batching=ne.batching,ve.batchingColor=ne.batchingColor,ve.instancing=ne.instancing,ve.instancingColor=ne.instancingColor,ve.instancingMorph=ne.instancingMorph,ve.skinning=ne.skinning,ve.morphTargets=ne.morphTargets,ve.morphNormals=ne.morphNormals,ve.morphColors=ne.morphColors,ve.morphTargetsCount=ne.morphTargetsCount,ve.numClippingPlanes=ne.numClippingPlanes,ve.numIntersection=ne.numClipIntersection,ve.vertexAlphas=ne.vertexAlphas,ve.vertexTangents=ne.vertexTangents,ve.toneMapping=ne.toneMapping}function Mn(I,ne,ve,de,oe){ne.isScene!==!0&&(ne=rt),D.resetTextureUnits();const ze=ne.fog,Xe=de.isMeshStandardMaterial?ne.environment:null,lt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:fi,ot=(de.isMeshStandardMaterial?Z:T).get(de.envMap||Xe),yt=de.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,Et=!!ve.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),ct=!!ve.morphAttributes.position,Ft=!!ve.morphAttributes.normal,ln=!!ve.morphAttributes.color;let Ht=uo;de.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ht=M.toneMapping);const Fn=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Gt=Fn!==void 0?Fn.length:0,ht=_e.get(de),wi=m.state.lights;if(ie===!0&&(Y===!0||I!==y)){const di=I===y&&de.id===b;Re.setState(de,I,di)}let jt=!1;de.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==wi.state.version||ht.outputColorSpace!==lt||oe.isBatchedMesh&&ht.batching===!1||!oe.isBatchedMesh&&ht.batching===!0||oe.isBatchedMesh&&ht.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&ht.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&ht.instancing===!1||!oe.isInstancedMesh&&ht.instancing===!0||oe.isSkinnedMesh&&ht.skinning===!1||!oe.isSkinnedMesh&&ht.skinning===!0||oe.isInstancedMesh&&ht.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&ht.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&ht.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&ht.instancingMorph===!1&&oe.morphTexture!==null||ht.envMap!==ot||de.fog===!0&&ht.fog!==ze||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Re.numPlanes||ht.numIntersection!==Re.numIntersection)||ht.vertexAlphas!==yt||ht.vertexTangents!==Et||ht.morphTargets!==ct||ht.morphNormals!==Ft||ht.morphColors!==ln||ht.toneMapping!==Ht||ht.morphTargetsCount!==Gt)&&(jt=!0):(jt=!0,ht.__version=de.version);let qn=ht.currentProgram;jt===!0&&(qn=Xn(de,ne,oe));let Ui=!1,$n=!1,yo=!1;const tn=qn.getUniforms(),Fi=ht.uniforms;if(he.useProgram(qn.program)&&(Ui=!0,$n=!0,yo=!0),de.id!==b&&(b=de.id,$n=!0),Ui||y!==I){he.buffers.depth.getReversed()?(W.copy(I.projectionMatrix),lv(W),cv(W),tn.setValue(R,"projectionMatrix",W)):tn.setValue(R,"projectionMatrix",I.projectionMatrix),tn.setValue(R,"viewMatrix",I.matrixWorldInverse);const zi=tn.map.cameraPosition;zi!==void 0&&zi.setValue(R,be.setFromMatrixPosition(I.matrixWorld)),re.logarithmicDepthBuffer&&tn.setValue(R,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&tn.setValue(R,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,$n=!0,yo=!0)}if(oe.isSkinnedMesh){tn.setOptional(R,oe,"bindMatrix"),tn.setOptional(R,oe,"bindMatrixInverse");const di=oe.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),tn.setValue(R,"boneTexture",di.boneTexture,D))}oe.isBatchedMesh&&(tn.setOptional(R,oe,"batchingTexture"),tn.setValue(R,"batchingTexture",oe._matricesTexture,D),tn.setOptional(R,oe,"batchingIdTexture"),tn.setValue(R,"batchingIdTexture",oe._indirectTexture,D),tn.setOptional(R,oe,"batchingColorTexture"),oe._colorsTexture!==null&&tn.setValue(R,"batchingColorTexture",oe._colorsTexture,D));const So=ve.morphAttributes;if((So.position!==void 0||So.normal!==void 0||So.color!==void 0)&&et.update(oe,ve,qn),($n||ht.receiveShadow!==oe.receiveShadow)&&(ht.receiveShadow=oe.receiveShadow,tn.setValue(R,"receiveShadow",oe.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(Fi.envMap.value=ot,Fi.flipEnvMap.value=ot.isCubeTexture&&ot.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&ne.environment!==null&&(Fi.envMapIntensity.value=ne.environmentIntensity),$n&&(tn.setValue(R,"toneMappingExposure",M.toneMappingExposure),ht.needsLights&&Ys(Fi,yo),ze&&de.fog===!0&&Ae.refreshFogUniforms(Fi,ze),Ae.refreshMaterialUniforms(Fi,de,z,V,m.state.transmissionRenderTarget[I.id]),nc.upload(R,Ut(ht),Fi,D)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(nc.upload(R,Ut(ht),Fi,D),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&tn.setValue(R,"center",oe.center),tn.setValue(R,"modelViewMatrix",oe.modelViewMatrix),tn.setValue(R,"normalMatrix",oe.normalMatrix),tn.setValue(R,"modelMatrix",oe.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){const di=de.uniformsGroups;for(let zi=0,ls=di.length;zi<ls;zi++){const Kr=di[zi];j.update(Kr,qn),j.bind(Kr,qn)}}return qn}function Ys(I,ne){I.ambientLightColor.needsUpdate=ne,I.lightProbe.needsUpdate=ne,I.directionalLights.needsUpdate=ne,I.directionalLightShadows.needsUpdate=ne,I.pointLights.needsUpdate=ne,I.pointLightShadows.needsUpdate=ne,I.spotLights.needsUpdate=ne,I.spotLightShadows.needsUpdate=ne,I.rectAreaLights.needsUpdate=ne,I.hemisphereLights.needsUpdate=ne}function ei(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,ne,ve){_e.get(I.texture).__webglTexture=ne,_e.get(I.depthTexture).__webglTexture=ve;const de=_e.get(I);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=ve===void 0,de.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,ne){const ve=_e.get(I);ve.__webglFramebuffer=ne,ve.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(I,ne=0,ve=0){E=I,A=ne,w=ve;let de=!0,oe=null,ze=!1,Xe=!1;if(I){const ot=_e.get(I);if(ot.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(R.FRAMEBUFFER,null),de=!1;else if(ot.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(ot.__hasExternalTextures)D.rebindTextures(I,_e.get(I.texture).__webglTexture,_e.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const ct=I.depthTexture;if(ot.__boundDepthTexture!==ct){if(ct!==null&&_e.has(ct)&&(I.width!==ct.image.width||I.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}const yt=I.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(Xe=!0);const Et=_e.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Et[ne])?oe=Et[ne][ve]:oe=Et[ne],ze=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?oe=_e.get(I).__webglMultisampledFramebuffer:Array.isArray(Et)?oe=Et[ve]:oe=Et,L.copy(I.viewport),P.copy(I.scissor),F=I.scissorTest}else L.copy(ee).multiplyScalar(z).floor(),P.copy(Me).multiplyScalar(z).floor(),F=q;if(he.bindFramebuffer(R.FRAMEBUFFER,oe)&&de&&he.drawBuffers(I,oe),he.viewport(L),he.scissor(P),he.setScissorTest(F),ze){const ot=_e.get(I.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ot.__webglTexture,ve)}else if(Xe){const ot=_e.get(I.texture),yt=ne||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ot.__webglTexture,ve||0,yt)}b=-1},this.readRenderTargetPixels=function(I,ne,ve,de,oe,ze,Xe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(lt=lt[Xe]),lt){he.bindFramebuffer(R.FRAMEBUFFER,lt);try{const ot=I.texture,yt=ot.format,Et=ot.type;if(!re.textureFormatReadable(yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!re.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=I.width-de&&ve>=0&&ve<=I.height-oe&&R.readPixels(ne,ve,de,oe,gt.convert(yt),gt.convert(Et),ze)}finally{const ot=E!==null?_e.get(E).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(I,ne,ve,de,oe,ze,Xe){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=_e.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(lt=lt[Xe]),lt){const ot=I.texture,yt=ot.format,Et=ot.type;if(!re.textureFormatReadable(yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!re.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ne>=0&&ne<=I.width-de&&ve>=0&&ve<=I.height-oe){he.bindFramebuffer(R.FRAMEBUFFER,lt);const ct=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.bufferData(R.PIXEL_PACK_BUFFER,ze.byteLength,R.STREAM_READ),R.readPixels(ne,ve,de,oe,gt.convert(yt),gt.convert(Et),0);const Ft=E!==null?_e.get(E).__webglFramebuffer:null;he.bindFramebuffer(R.FRAMEBUFFER,Ft);const ln=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await av(R,ln,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ze),R.deleteBuffer(ct),R.deleteSync(ln),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,ne=null,ve=0){I.isTexture!==!0&&(ga("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ne=arguments[0]||null,I=arguments[1]);const de=Math.pow(2,-ve),oe=Math.floor(I.image.width*de),ze=Math.floor(I.image.height*de),Xe=ne!==null?ne.x:0,lt=ne!==null?ne.y:0;D.setTexture2D(I,0),R.copyTexSubImage2D(R.TEXTURE_2D,ve,0,0,Xe,lt,oe,ze),he.unbindTexture()},this.copyTextureToTexture=function(I,ne,ve=null,de=null,oe=0){I.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,I=arguments[1],ne=arguments[2],oe=arguments[3]||0,ve=null);let ze,Xe,lt,ot,yt,Et,ct,Ft,ln;const Ht=I.isCompressedTexture?I.mipmaps[oe]:I.image;ve!==null?(ze=ve.max.x-ve.min.x,Xe=ve.max.y-ve.min.y,lt=ve.isBox3?ve.max.z-ve.min.z:1,ot=ve.min.x,yt=ve.min.y,Et=ve.isBox3?ve.min.z:0):(ze=Ht.width,Xe=Ht.height,lt=Ht.depth||1,ot=0,yt=0,Et=0),de!==null?(ct=de.x,Ft=de.y,ln=de.z):(ct=0,Ft=0,ln=0);const Fn=gt.convert(ne.format),Gt=gt.convert(ne.type);let ht;ne.isData3DTexture?(D.setTexture3D(ne,0),ht=R.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(D.setTexture2DArray(ne,0),ht=R.TEXTURE_2D_ARRAY):(D.setTexture2D(ne,0),ht=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,ne.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,ne.unpackAlignment);const wi=R.getParameter(R.UNPACK_ROW_LENGTH),jt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),qn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ui=R.getParameter(R.UNPACK_SKIP_ROWS),$n=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ht.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ht.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ot),R.pixelStorei(R.UNPACK_SKIP_ROWS,yt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Et);const yo=I.isDataArrayTexture||I.isData3DTexture,tn=ne.isDataArrayTexture||ne.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const Fi=_e.get(I),So=_e.get(ne),di=_e.get(Fi.__renderTarget),zi=_e.get(So.__renderTarget);he.bindFramebuffer(R.READ_FRAMEBUFFER,di.__webglFramebuffer),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,zi.__webglFramebuffer);for(let ls=0;ls<lt;ls++)yo&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.get(I).__webglTexture,oe,Et+ls),I.isDepthTexture?(tn&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.get(ne).__webglTexture,oe,ln+ls),R.blitFramebuffer(ot,yt,ze,Xe,ct,Ft,ze,Xe,R.DEPTH_BUFFER_BIT,R.NEAREST)):tn?R.copyTexSubImage3D(ht,oe,ct,Ft,ln+ls,ot,yt,ze,Xe):R.copyTexSubImage2D(ht,oe,ct,Ft,ln+ls,ot,yt,ze,Xe);he.bindFramebuffer(R.READ_FRAMEBUFFER,null),he.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else tn?I.isDataTexture||I.isData3DTexture?R.texSubImage3D(ht,oe,ct,Ft,ln,ze,Xe,lt,Fn,Gt,Ht.data):ne.isCompressedArrayTexture?R.compressedTexSubImage3D(ht,oe,ct,Ft,ln,ze,Xe,lt,Fn,Ht.data):R.texSubImage3D(ht,oe,ct,Ft,ln,ze,Xe,lt,Fn,Gt,Ht):I.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,oe,ct,Ft,ze,Xe,Fn,Gt,Ht.data):I.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,oe,ct,Ft,Ht.width,Ht.height,Fn,Ht.data):R.texSubImage2D(R.TEXTURE_2D,oe,ct,Ft,ze,Xe,Fn,Gt,Ht);R.pixelStorei(R.UNPACK_ROW_LENGTH,wi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,jt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ui),R.pixelStorei(R.UNPACK_SKIP_IMAGES,$n),oe===0&&ne.generateMipmaps&&R.generateMipmap(ht),he.unbindTexture()},this.copyTextureToTexture3D=function(I,ne,ve=null,de=null,oe=0){return I.isTexture!==!0&&(ga("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ve=arguments[0]||null,de=arguments[1]||null,I=arguments[2],ne=arguments[3],oe=arguments[4]||0),ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,ne,ve,de,oe)},this.initRenderTarget=function(I){_e.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),he.unbindTexture()},this.resetState=function(){A=0,w=0,E=null,he.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}}class wf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new wf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rm extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class am{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hu,this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,o=this.stride;s<o;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const li=new C;class za{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ss(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ss(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ss(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ss(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ss(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),o=sn(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new za(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $a extends Xi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let cr;const ta=new C,hr=new C,ur=new C,fr=new Te,na=new Te,lm=new dt,yl=new C,ia=new C,Sl=new C,fp=new Te,Eh=new Te,dp=new Te;class Pc extends pn{constructor(e=new $a){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new $t;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new am(t,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new za(n,3,0,!1)),cr.setAttribute("uv",new za(n,2,3,!1))}this.geometry=cr,this.material=e,this.center=new Te(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;bl(yl.set(-.5,-.5,0),ur,r,hr,s,o),bl(ia.set(.5,-.5,0),ur,r,hr,s,o),bl(Sl.set(.5,.5,0),ur,r,hr,s,o),fp.set(0,0),Eh.set(1,0),dp.set(1,1);let a=e.ray.intersectTriangle(yl,ia,Sl,!1,ta);if(a===null&&(bl(ia.set(-.5,.5,0),ur,r,hr,s,o),Eh.set(0,1),a=e.ray.intersectTriangle(yl,Sl,ia,!1,ta),a===null))return;const l=e.ray.origin.distanceTo(ta);l<e.near||l>e.far||t.push({distance:l,point:ta.clone(),uv:Gi.getInterpolation(ta,yl,ia,Sl,fp,Eh,dp,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function bl(i,e,t,n,s,o){fr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(na.x=o*fr.x-s*fr.y,na.y=s*fr.x+o*fr.y):na.copy(fr),i.copy(e),i.x+=na.x,i.y+=na.y,i.applyMatrix4(lm)}const wl=new C,pp=new C;class gy extends pn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,s=t.length;n<s;n++){const o=t[n];this.addLevel(o.object.clone(),o.distance,o.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const s=this.levels;let o;for(o=0;o<s.length&&!(t<s[o].distance);o++);return s.splice(o,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let o=t[n].distance;if(t[n].object.visible&&(o-=o*t[n].hysteresis),e<o)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){wl.setFromMatrixPosition(this.matrixWorld);const s=e.ray.origin.distanceTo(wl);this.getObjectForDistance(s).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){wl.setFromMatrixPosition(e.matrixWorld),pp.setFromMatrixPosition(this.matrixWorld);const n=wl.distanceTo(pp)/e.zoom;t[0].object.visible=!0;let s,o;for(s=1,o=t.length;s<o;s++){let r=t[s].distance;if(t[s].object.visible&&(r-=r*t[s].hysteresis),n>=r)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<o;s++)t[s].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let s=0,o=n.length;s<o;s++){const r=n[s];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}}const mp=new C,gp=new qt,vp=new qt,vy=new C,xp=new dt,Tl=new C,Ah=new ys,_p=new dt,Rh=new qa;class xy extends ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=md,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ms),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tl),this.boundingBox.expandByPoint(Tl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ys),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Tl),this.boundingSphere.expandByPoint(Tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ah.copy(this.boundingSphere),Ah.applyMatrix4(s),e.ray.intersectsSphere(Ah)!==!1&&(_p.copy(s).invert(),Rh.copy(e.ray).applyMatrix4(_p),!(this.boundingBox!==null&&Rh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Rh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new qt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===md?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;gp.fromBufferAttribute(s.attributes.skinIndex,e),vp.fromBufferAttribute(s.attributes.skinWeight,e),mp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){const r=vp.getComponent(o);if(r!==0){const a=gp.getComponent(o);xp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vy.copy(mp).applyMatrix4(xp),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class cm extends pn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Lc extends Dn{constructor(e=null,t=1,n=1,s,o,r,a,l,c=Qn,h=Qn,f,u){super(null,r,a,l,c,h,s,o,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Mp=new dt,_y=new dt;class Tf{constructor(e=[],t=[]){this.uuid=Wi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=e.length;o<r;o++){const a=e[o]?e[o].matrixWorld:_y;Mp.multiplyMatrices(a,t[o]),Mp.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Tf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Lc(t,e,e,Ci,rs);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const o=e.bones[n];let r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new cm),this.bones.push(r),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,o=t.length;s<o;s++){const r=t[s];e.bones.push(r.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class Wu extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const dr=new dt,yp=new dt,El=[],Sp=new Ms,My=new dt,sa=new ce,oa=new ys;class ms extends ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,My)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),Sp.copy(e.boundingBox).applyMatrix4(dr),this.boundingBox.union(Sp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,dr),oa.copy(e.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(sa.geometry=this.geometry,sa.material=this.material,sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,dr),yp.multiplyMatrices(n,dr),sa.matrixWorld=yp,sa.raycast(e,El);for(let r=0,a=El.length;r<a;r++){const l=El[r];l.instanceId=o,l.object=this,t.push(l)}El.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lc(new Float32Array(s*this.count),s,this.count,pf,rs));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Ic extends Xi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hc=new C,uc=new C,bp=new dt,ra=new qa,Al=new ys,Ch=new C,wp=new C;class Ef extends pn{constructor(e=new $t,t=new Ic){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,o=t.count;s<o;s++)hc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=hc.distanceTo(uc);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(s),Al.radius+=o,e.ray.intersectsSphere(Al)===!1)return;bp.copy(s).invert(),ra.copy(e.ray).applyMatrix4(bp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const v=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let x=v,p=g-1;x<p;x+=c){const m=h.getX(x),d=h.getX(x+1),S=Rl(this,e,ra,l,m,d);S&&t.push(S)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(v),m=Rl(this,e,ra,l,x,p);m&&t.push(m)}}else{const v=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let x=v,p=g-1;x<p;x+=c){const m=Rl(this,e,ra,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=Rl(this,e,ra,l,g-1,v);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Rl(i,e,t,n,s,o){const r=i.geometry.attributes.position;if(hc.fromBufferAttribute(r,s),uc.fromBufferAttribute(r,o),t.distanceSqToSegment(hc,uc,Ch,wp)>n)return;Ch.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ch);if(!(l<e.near||l>e.far))return{distance:l,point:wp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Tp=new C,Ep=new C;class Af extends Ef{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,o=t.count;s<o;s+=2)Tp.fromBufferAttribute(t,s),Ep.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Tp.distanceTo(Ep);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yy extends Ef{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Rf extends Xi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ap=new dt,Xu=new qa,Cl=new ys,Pl=new C;class Wr extends pn{constructor(e=new $t,t=new Rf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(s),Cl.radius+=o,e.ray.intersectsSphere(Cl)===!1)return;Ap.copy(s).invert(),Xu.copy(e.ray).applyMatrix4(Ap);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),v=Math.min(c.count,r.start+r.count);for(let g=u,x=v;g<x;g++){const p=c.getX(g);Pl.fromBufferAttribute(f,p),Rp(Pl,p,l,s,e,t,this)}}else{const u=Math.max(0,r.start),v=Math.min(f.count,r.start+r.count);for(let g=u,x=v;g<x;g++)Pl.fromBufferAttribute(f,g),Rp(Pl,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Rp(i,e,t,n,s,o,r){const a=Xu.distanceSqToPoint(i);if(a<t){const l=new C;Xu.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class gn extends Dn{constructor(e,t,n,s,o,r,a,l,c){super(e,t,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ss{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(s),t.push(o),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,v=(r-h)/u;return(s+v)/(o-1)}getTangent(e,t){let s=e-1e-4,o=e+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=t||(r.isVector2?new Te:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,s=[],o=[],r=[],a=new C,l=new dt;for(let v=0;v<=e;v++){const g=v/e;s[v]=this.getTangentAt(g,new C)}o[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let v=1;v<=e;v++){if(o[v]=o[v-1].clone(),r[v]=r[v-1].clone(),a.crossVectors(s[v-1],s[v]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Pn(s[v-1].dot(s[v]),-1,1));o[v].applyMatrix4(l.makeRotationAxis(a,g))}r[v].crossVectors(s[v],o[v])}if(t===!0){let v=Math.acos(Pn(o[0].dot(o[e]),-1,1));v/=e,s[0].dot(a.crossVectors(o[0],o[e]))>0&&(v=-v);for(let g=1;g<=e;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],v*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Cf extends Ss{constructor(e=0,t=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Te){const n=t,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,v=c-this.aY;l=u*h-v*f+this.aX,c=u*f+v*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Sy extends Cf{constructor(e,t,n,s,o,r){super(e,t,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Pf(){let i=0,e=0,t=0,n=0;function s(o,r,a,l){i=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,v=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,v*=h,s(r,a,u,v)},calc:function(o){const r=o*o,a=r*o;return i+e*o+t*r+n*a}}}const Ll=new C,Ph=new Pf,Lh=new Pf,Ih=new Pf;class Yi extends Ss{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new C){const n=t,s=this.points,o=s.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Ll.subVectors(s[0],s[1]).add(s[0]),c=Ll);const f=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Ll.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Ll),this.curveType==="centripetal"||this.curveType==="chordal"){const v=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),v),x=Math.pow(f.distanceToSquared(u),v),p=Math.pow(u.distanceToSquared(h),v);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Ph.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,x,p),Lh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,x,p),Ih.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Ph.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Lh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Ih.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Ph.calc(l),Lh.calc(l),Ih.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new C().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Cp(i,e,t,n,s){const o=(n-e)*.5,r=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*i+t}function by(i,e){const t=1-i;return t*t*e}function wy(i,e){return 2*(1-i)*i*e}function Ty(i,e){return i*i*e}function Ea(i,e,t,n){return by(i,e)+wy(i,t)+Ty(i,n)}function Ey(i,e){const t=1-i;return t*t*t*e}function Ay(i,e){const t=1-i;return 3*t*t*i*e}function Ry(i,e){return 3*(1-i)*i*i*e}function Cy(i,e){return i*i*i*e}function Aa(i,e,t,n,s){return Ey(i,e)+Ay(i,t)+Ry(i,n)+Cy(i,s)}class hm extends Ss{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Aa(e,s.x,o.x,r.x,a.x),Aa(e,s.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Py extends Ss{constructor(e=new C,t=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new C){const n=t,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Aa(e,s.x,o.x,r.x,a.x),Aa(e,s.y,o.y,r.y,a.y),Aa(e,s.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class um extends Ss{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ly extends Ss{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fm extends Ss{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Ea(e,s.x,o.x,r.x),Ea(e,s.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dm extends Ss{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,s=this.v0,o=this.v1,r=this.v2;return n.set(Ea(e,s.x,o.x,r.x),Ea(e,s.y,o.y,r.y),Ea(e,s.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pm extends Ss{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){const n=t,s=this.points,o=(s.length-1)*e,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],f=s[r>s.length-3?s.length-1:r+2];return n.set(Cp(a,l.x,c.x,h.x,f.x),Cp(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Te().fromArray(s))}return this}}var fc=Object.freeze({__proto__:null,ArcCurve:Sy,CatmullRomCurve3:Yi,CubicBezierCurve:hm,CubicBezierCurve3:Py,EllipseCurve:Cf,LineCurve:um,LineCurve3:Ly,QuadraticBezierCurve:fm,QuadraticBezierCurve3:dm,SplineCurve:pm});class Iy extends Ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this}}class qu extends Iy{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new um(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const o=new fm(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,o,r){const a=new hm(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pm(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,o,r),this}absarc(e,t,n,s,o,r){return this.absellipse(e,t,n,n,s,o,r),this}ellipse(e,t,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,o,r,a,l),this}absellipse(e,t,n,s,o,r,a,l){const c=new Cf(e,t,n,s,o,r,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Lf extends $t{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Pn(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/t,f=new C,u=new Te,v=new C,g=new C,x=new C;let p=0,m=0;for(let d=0;d<=e.length-1;d++)switch(d){case 0:p=e[d+1].x-e[d].x,m=e[d+1].y-e[d].y,v.x=m*1,v.y=-p,v.z=m*0,x.copy(v),v.normalize(),l.push(v.x,v.y,v.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:p=e[d+1].x-e[d].x,m=e[d+1].y-e[d].y,v.x=m*1,v.y=-p,v.z=m*0,g.copy(v),v.x+=x.x,v.y+=x.y,v.z+=x.z,v.normalize(),l.push(v.x,v.y,v.z),x.copy(g)}for(let d=0;d<=t;d++){const S=n+d*h*s,M=Math.sin(S),N=Math.cos(S);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*M,f.y=e[A].y,f.z=e[A].x*N,r.push(f.x,f.y,f.z),u.x=d/t,u.y=A/(e.length-1),a.push(u.x,u.y);const w=l[3*A+0]*M,E=l[3*A+1],b=l[3*A+0]*N;c.push(w,E,b)}}for(let d=0;d<t;d++)for(let S=0;S<e.length-1;S++){const M=S+d*e.length,N=M,A=M+e.length,w=M+e.length+1,E=M+1;o.push(N,A,E),o.push(w,E,A)}this.setIndex(o),this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lf(e.points,e.segments,e.phiStart,e.phiLength)}}class Ii extends Lf{constructor(e=1,t=1,n=4,s=8){const o=new qu;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Ii(e.radius,e.length,e.capSegments,e.radialSegments)}}class Dc extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new C,h=new Te;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const v=n+f/t*s;c.x=e*Math.cos(v),c.y=e*Math.sin(v),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class un extends $t{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],f=[],u=[],v=[];let g=0;const x=[],p=n/2;let m=0;d(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(v,2));function d(){const M=new C,N=new C;let A=0;const w=(t-e)/n;for(let E=0;E<=o;E++){const b=[],y=E/o,L=y*(t-e)+e;for(let P=0;P<=s;P++){const F=P/s,H=F*l+a,O=Math.sin(H),U=Math.cos(H);N.x=L*O,N.y=-y*n+p,N.z=L*U,f.push(N.x,N.y,N.z),M.set(O,w,U).normalize(),u.push(M.x,M.y,M.z),v.push(F,1-y),b.push(g++)}x.push(b)}for(let E=0;E<s;E++)for(let b=0;b<o;b++){const y=x[b][E],L=x[b+1][E],P=x[b+1][E+1],F=x[b][E+1];(e>0||b!==0)&&(h.push(y,L,F),A+=3),(t>0||b!==o-1)&&(h.push(L,P,F),A+=3)}c.addGroup(m,A,0),m+=A}function S(M){const N=g,A=new Te,w=new C;let E=0;const b=M===!0?e:t,y=M===!0?1:-1;for(let P=1;P<=s;P++)f.push(0,p*y,0),u.push(0,y,0),v.push(.5,.5),g++;const L=g;for(let P=0;P<=s;P++){const H=P/s*l+a,O=Math.cos(H),U=Math.sin(H);w.x=b*U,w.y=p*y,w.z=b*O,f.push(w.x,w.y,w.z),u.push(0,y,0),A.x=O*.5+.5,A.y=U*.5*y+.5,v.push(A.x,A.y),g++}for(let P=0;P<s;P++){const F=N+P,H=L+P;M===!0?h.push(H,H+1,F):h.push(H+1,H,F),E+=3}c.addGroup(m,E,M===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wo extends un{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Wo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class If extends $t{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(o.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(d){const S=new C,M=new C,N=new C;for(let A=0;A<t.length;A+=3)v(t[A+0],S),v(t[A+1],M),v(t[A+2],N),l(S,M,N,d)}function l(d,S,M,N){const A=N+1,w=[];for(let E=0;E<=A;E++){w[E]=[];const b=d.clone().lerp(M,E/A),y=S.clone().lerp(M,E/A),L=A-E;for(let P=0;P<=L;P++)P===0&&E===A?w[E][P]=b:w[E][P]=b.clone().lerp(y,P/L)}for(let E=0;E<A;E++)for(let b=0;b<2*(A-E)-1;b++){const y=Math.floor(b/2);b%2===0?(u(w[E][y+1]),u(w[E+1][y]),u(w[E][y])):(u(w[E][y+1]),u(w[E+1][y+1]),u(w[E+1][y]))}}function c(d){const S=new C;for(let M=0;M<o.length;M+=3)S.x=o[M+0],S.y=o[M+1],S.z=o[M+2],S.normalize().multiplyScalar(d),o[M+0]=S.x,o[M+1]=S.y,o[M+2]=S.z}function h(){const d=new C;for(let S=0;S<o.length;S+=3){d.x=o[S+0],d.y=o[S+1],d.z=o[S+2];const M=p(d)/2/Math.PI+.5,N=m(d)/Math.PI+.5;r.push(M,1-N)}g(),f()}function f(){for(let d=0;d<r.length;d+=6){const S=r[d+0],M=r[d+2],N=r[d+4],A=Math.max(S,M,N),w=Math.min(S,M,N);A>.9&&w<.1&&(S<.2&&(r[d+0]+=1),M<.2&&(r[d+2]+=1),N<.2&&(r[d+4]+=1))}}function u(d){o.push(d.x,d.y,d.z)}function v(d,S){const M=d*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const d=new C,S=new C,M=new C,N=new C,A=new Te,w=new Te,E=new Te;for(let b=0,y=0;b<o.length;b+=9,y+=6){d.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),M.set(o[b+6],o[b+7],o[b+8]),A.set(r[y+0],r[y+1]),w.set(r[y+2],r[y+3]),E.set(r[y+4],r[y+5]),N.copy(d).add(S).add(M).divideScalar(3);const L=p(N);x(A,y+0,d,L),x(w,y+2,S,L),x(E,y+4,M,L)}}function x(d,S,M,N){N<0&&d.x===1&&(r[S]=d.x-1),M.x===0&&M.z===0&&(r[S]=N/2/Math.PI+.5)}function p(d){return Math.atan2(d.z,-d.x)}function m(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new If(e.vertices,e.indices,e.radius,e.details)}}class ks extends qu{constructor(e){super(e),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new qu().fromJSON(s))}return this}}const Dy={triangulate:function(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let o=mm(i,0,s,t,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,f,u,v;if(n&&(o=Oy(i,e,o,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<s;g+=t)f=i[g],u=i[g+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);v=Math.max(c-a,h-l),v=v!==0?32767/v:0}return Oa(o,r,t,a,l,v,0),r}};function mm(i,e,t,n,s){let o,r;if(s===jy(i,e,t,n)>0)for(o=e;o<t;o+=n)r=Pp(o,i[o],i[o+1],r);else for(o=t-n;o>=e;o-=n)r=Pp(o,i[o],i[o+1],r);return r&&Nc(r,r.next)&&(Ba(r),r=r.next),r}function Go(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Nc(t,t.next)||_n(t.prev,t,t.next)===0)){if(Ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Oa(i,e,t,n,s,o,r){if(!i)return;!r&&o&&Gy(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?Uy(i,n,s,o):Ny(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Ba(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=Fy(Go(i),e,t),Oa(i,e,t,n,s,o,2)):r===2&&zy(i,e,t,n,s,o):Oa(Go(i),e,t,n,s,o,1);break}}}function Ny(i){const e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;const s=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,f=a<l?a<c?a:c:l<c?l:c,u=s>o?s>r?s:r:o>r?o:r,v=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=v&&vr(s,a,o,l,r,c,g.x,g.y)&&_n(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Uy(i,e,t,n){const s=i.prev,o=i,r=i.next;if(_n(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,f=o.y,u=r.y,v=a<l?a<c?a:c:l<c?l:c,g=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,p=h>f?h>u?h:u:f>u?f:u,m=$u(v,g,e,t,n),d=$u(x,p,e,t,n);let S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=d;){if(S.x>=v&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==r&&vr(a,h,l,f,c,u,S.x,S.y)&&_n(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=v&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&vr(a,h,l,f,c,u,M.x,M.y)&&_n(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=v&&S.x<=x&&S.y>=g&&S.y<=p&&S!==s&&S!==r&&vr(a,h,l,f,c,u,S.x,S.y)&&_n(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=d;){if(M.x>=v&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==r&&vr(a,h,l,f,c,u,M.x,M.y)&&_n(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Fy(i,e,t){let n=i;do{const s=n.prev,o=n.next.next;!Nc(s,o)&&gm(s,n,n.next,o)&&ka(s,o)&&ka(o,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Ba(n),Ba(n.next),n=i=o),n=n.next}while(n!==i);return Go(n)}function zy(i,e,t,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&qy(r,a)){let l=vm(r,a);r=Go(r,r.next),l=Go(l,l.next),Oa(r,e,t,n,s,o,0),Oa(l,e,t,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function Oy(i,e,t,n){const s=[];let o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:i.length,c=mm(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Xy(c));for(s.sort(ky),o=0;o<s.length;o++)t=By(s[o],t);return t}function ky(i,e){return i.x-e.x}function By(i,e){const t=Hy(i,e);if(!t)return e;const n=vm(t,i);return Go(n,n.next),Go(t,t.next)}function Hy(i,e){let t=e,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,s=t.x<t.next.x?t:t.next,u===o))return s}t=t.next}while(t!==e);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,f;t=s;do o>=t.x&&t.x>=l&&o!==t.x&&vr(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),ka(t,i)&&(f<h||f===h&&(t.x>s.x||t.x===s.x&&Vy(s,t)))&&(s=t,h=f)),t=t.next;while(t!==a);return s}function Vy(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function Gy(i,e,t,n){let s=i;do s.z===0&&(s.z=$u(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wy(s)}function Wy(i){let e,t,n,s,o,r,a,l,c=1;do{for(t=i,i=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;t=n}o.nextZ=null,c*=2}while(r>1);return i}function $u(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Xy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function vr(i,e,t,n,s,o,r,a){return(s-r)*(e-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(s-r)*(n-a)}function qy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$y(i,e)&&(ka(i,e)&&ka(e,i)&&Yy(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||Nc(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Nc(i,e){return i.x===e.x&&i.y===e.y}function gm(i,e,t,n){const s=Dl(_n(i,e,t)),o=Dl(_n(i,e,n)),r=Dl(_n(t,n,i)),a=Dl(_n(t,n,e));return!!(s!==o&&r!==a||s===0&&Il(i,t,e)||o===0&&Il(i,n,e)||r===0&&Il(t,i,n)||a===0&&Il(t,e,n))}function Il(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dl(i){return i>0?1:i<0?-1:0}function $y(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&gm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ka(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function Yy(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,o=(i.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&s<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function vm(i,e){const t=new Yu(i.i,i.x,i.y),n=new Yu(e.i,e.x,e.y),s=i.next,o=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Pp(i,e,t,n){const s=new Yu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yu(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jy(i,e,t,n){let s=0;for(let o=e,r=t-n;o<t;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class fo{static area(e){const t=e.length;let n=0;for(let s=t-1,o=0;o<t;s=o++)n+=e[s].x*e[o].y-e[o].x*e[s].y;return n*.5}static isClockWise(e){return fo.area(e)<0}static triangulateShape(e,t){const n=[],s=[],o=[];Lp(e),Ip(n,e);let r=e.length;t.forEach(Lp);for(let l=0;l<t.length;l++)s.push(r),r+=t[l].length,Ip(n,t[l]);const a=Dy.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function Lp(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ip(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Ur extends $t{constructor(e=new ks([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(o,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,v=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:v-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,d=t.UVGenerator!==void 0?t.UVGenerator:Ky;let S,M=!1,N,A,w,E;m&&(S=m.getSpacedPoints(h),M=!0,u=!1,N=m.computeFrenetFrames(h,!1),A=new C,w=new C,E=new C),u||(p=0,v=0,g=0,x=0);const b=a.extractPoints(c);let y=b.shape;const L=b.holes;if(!fo.isClockWise(y)){y=y.reverse();for(let ye=0,Q=L.length;ye<Q;ye++){const R=L[ye];fo.isClockWise(R)&&(L[ye]=R.reverse())}}const F=fo.triangulateShape(y,L),H=y;for(let ye=0,Q=L.length;ye<Q;ye++){const R=L[ye];y=y.concat(R)}function O(ye,Q,R){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),ye.clone().addScaledVector(Q,R)}const U=y.length,V=F.length;function z(ye,Q,R){let le,se,re;const he=ye.x-Q.x,De=ye.y-Q.y,_e=R.x-ye.x,D=R.y-ye.y,T=he*he+De*De,Z=he*D-De*_e;if(Math.abs(Z)>Number.EPSILON){const pe=Math.sqrt(T),me=Math.sqrt(_e*_e+D*D),ge=Q.x-De/pe,Pe=Q.y+he/pe,Ae=R.x-D/me,Ne=R.y+_e/me,st=((Ae-ge)*D-(Ne-Pe)*_e)/(he*D-De*_e);le=ge+he*st-ye.x,se=Pe+De*st-ye.y;const Re=le*le+se*se;if(Re<=2)return new Te(le,se);re=Math.sqrt(Re/2)}else{let pe=!1;he>Number.EPSILON?_e>Number.EPSILON&&(pe=!0):he<-Number.EPSILON?_e<-Number.EPSILON&&(pe=!0):Math.sign(De)===Math.sign(D)&&(pe=!0),pe?(le=-De,se=he,re=Math.sqrt(T)):(le=he,se=De,re=Math.sqrt(T/2))}return new Te(le/re,se/re)}const K=[];for(let ye=0,Q=H.length,R=Q-1,le=ye+1;ye<Q;ye++,R++,le++)R===Q&&(R=0),le===Q&&(le=0),K[ye]=z(H[ye],H[R],H[le]);const X=[];let ee,Me=K.concat();for(let ye=0,Q=L.length;ye<Q;ye++){const R=L[ye];ee=[];for(let le=0,se=R.length,re=se-1,he=le+1;le<se;le++,re++,he++)re===se&&(re=0),he===se&&(he=0),ee[le]=z(R[le],R[re],R[he]);X.push(ee),Me=Me.concat(ee)}for(let ye=0;ye<p;ye++){const Q=ye/p,R=v*Math.cos(Q*Math.PI/2),le=g*Math.sin(Q*Math.PI/2)+x;for(let se=0,re=H.length;se<re;se++){const he=O(H[se],K[se],le);W(he.x,he.y,-R)}for(let se=0,re=L.length;se<re;se++){const he=L[se];ee=X[se];for(let De=0,_e=he.length;De<_e;De++){const D=O(he[De],ee[De],le);W(D.x,D.y,-R)}}}const q=g+x;for(let ye=0;ye<U;ye++){const Q=u?O(y[ye],Me[ye],q):y[ye];M?(w.copy(N.normals[0]).multiplyScalar(Q.x),A.copy(N.binormals[0]).multiplyScalar(Q.y),E.copy(S[0]).add(w).add(A),W(E.x,E.y,E.z)):W(Q.x,Q.y,0)}for(let ye=1;ye<=h;ye++)for(let Q=0;Q<U;Q++){const R=u?O(y[Q],Me[Q],q):y[Q];M?(w.copy(N.normals[ye]).multiplyScalar(R.x),A.copy(N.binormals[ye]).multiplyScalar(R.y),E.copy(S[ye]).add(w).add(A),W(E.x,E.y,E.z)):W(R.x,R.y,f/h*ye)}for(let ye=p-1;ye>=0;ye--){const Q=ye/p,R=v*Math.cos(Q*Math.PI/2),le=g*Math.sin(Q*Math.PI/2)+x;for(let se=0,re=H.length;se<re;se++){const he=O(H[se],K[se],le);W(he.x,he.y,f+R)}for(let se=0,re=L.length;se<re;se++){const he=L[se];ee=X[se];for(let De=0,_e=he.length;De<_e;De++){const D=O(he[De],ee[De],le);M?W(D.x,D.y+S[h-1].y,S[h-1].x+R):W(D.x,D.y,f+R)}}}k(),ie();function k(){const ye=s.length/3;if(u){let Q=0,R=U*Q;for(let le=0;le<V;le++){const se=F[le];te(se[2]+R,se[1]+R,se[0]+R)}Q=h+p*2,R=U*Q;for(let le=0;le<V;le++){const se=F[le];te(se[0]+R,se[1]+R,se[2]+R)}}else{for(let Q=0;Q<V;Q++){const R=F[Q];te(R[2],R[1],R[0])}for(let Q=0;Q<V;Q++){const R=F[Q];te(R[0]+U*h,R[1]+U*h,R[2]+U*h)}}n.addGroup(ye,s.length/3-ye,0)}function ie(){const ye=s.length/3;let Q=0;Y(H,Q),Q+=H.length;for(let R=0,le=L.length;R<le;R++){const se=L[R];Y(se,Q),Q+=se.length}n.addGroup(ye,s.length/3-ye,1)}function Y(ye,Q){let R=ye.length;for(;--R>=0;){const le=R;let se=R-1;se<0&&(se=ye.length-1);for(let re=0,he=h+p*2;re<he;re++){const De=U*re,_e=U*(re+1),D=Q+le+De,T=Q+se+De,Z=Q+se+_e,pe=Q+le+_e;be(D,T,Z,pe)}}}function W(ye,Q,R){l.push(ye),l.push(Q),l.push(R)}function te(ye,Q,R){Ue(ye),Ue(Q),Ue(R);const le=s.length/3,se=d.generateTopUV(n,s,le-3,le-2,le-1);rt(se[0]),rt(se[1]),rt(se[2])}function be(ye,Q,R,le){Ue(ye),Ue(Q),Ue(le),Ue(Q),Ue(R),Ue(le);const se=s.length/3,re=d.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);rt(re[0]),rt(re[1]),rt(re[3]),rt(re[1]),rt(re[2]),rt(re[3])}function Ue(ye){s.push(l[ye*3+0]),s.push(l[ye*3+1]),s.push(l[ye*3+2])}function rt(ye){o.push(ye.x),o.push(ye.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zy(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,r=e.shapes.length;o<r;o++){const a=t[e.shapes[o]];n.push(a)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new Ur(n,e.options)}}const Ky={generateTopUV:function(i,e,t,n,s){const o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(o,r),new Te(a,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,o){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],v=e[s*3+1],g=e[s*3+2],x=e[o*3],p=e[o*3+1],m=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Te(r,1-l),new Te(c,1-f),new Te(u,1-g),new Te(x,1-m)]:[new Te(a,1-l),new Te(h,1-f),new Te(v,1-g),new Te(p,1-m)]}};function Zy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];t.shapes.push(o.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Fr extends If{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fr(e.radius,e.detail)}}class Df extends $t{constructor(e=.5,t=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/s,v=new C,g=new Te;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){const m=o+p/n*r;v.x=f*Math.cos(m),v.y=f*Math.sin(m),l.push(v.x,v.y,v.z),c.push(0,0,1),g.x=(v.x/t+1)/2,g.y=(v.y/t+1)/2,h.push(g.x,g.y)}f+=u}for(let x=0;x<s;x++){const p=x*(n+1);for(let m=0;m<n;m++){const d=m+p,S=d,M=d+n+1,N=d+n+2,A=d+1;a.push(S,M,A),a.push(M,N,A)}}this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Df(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ha extends $t{constructor(e=new ks([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(r,2));function c(h){const f=s.length/3,u=h.extractPoints(t);let v=u.shape;const g=u.holes;fo.isClockWise(v)===!1&&(v=v.reverse());for(let p=0,m=g.length;p<m;p++){const d=g[p];fo.isClockWise(d)===!0&&(g[p]=d.reverse())}const x=fo.triangulateShape(v,g);for(let p=0,m=g.length;p<m;p++){const d=g[p];v=v.concat(d)}for(let p=0,m=v.length;p<m;p++){const d=v[p];s.push(d.x,d.y,0),o.push(0,0,1),r.push(d.x,d.y)}for(let p=0,m=x.length;p<m;p++){const d=x[p],S=d[0]+f,M=d[1]+f,N=d[2]+f;n.push(S,M,N),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Jy(t,e)}static fromJSON(e,t){const n=[];for(let s=0,o=e.shapes.length;s<o;s++){const r=t[e.shapes[s]];n.push(r)}return new Ha(n,e.curveSegments)}}function Jy(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class mn extends $t{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],f=new C,u=new C,v=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const d=[],S=m/n;let M=0;m===0&&r===0?M=.5/t:m===n&&l===Math.PI&&(M=-.5/t);for(let N=0;N<=t;N++){const A=N/t;f.x=-e*Math.cos(s+A*o)*Math.sin(r+S*a),f.y=e*Math.cos(r+S*a),f.z=e*Math.sin(s+A*o)*Math.sin(r+S*a),g.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),p.push(A+M,1-S),d.push(c++)}h.push(d)}for(let m=0;m<n;m++)for(let d=0;d<t;d++){const S=h[m][d+1],M=h[m][d],N=h[m+1][d],A=h[m+1][d+1];(m!==0||r>0)&&v.push(S,M,A),(m!==n-1||l<Math.PI)&&v.push(M,N,A)}this.setIndex(v),this.setAttribute("position",new _t(g,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gs extends $t{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new C,f=new C,u=new C;for(let v=0;v<=n;v++)for(let g=0;g<=s;g++){const x=g/s*o,p=v/n*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(v/n)}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){const x=(s+1)*v+g-1,p=(s+1)*(v-1)+g-1,m=(s+1)*(v-1)+g,d=(s+1)*v+g;r.push(x,p,d),r.push(p,m,d)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gs(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ni extends $t{constructor(e=new dm(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,l=new C,c=new Te;let h=new C;const f=[],u=[],v=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(v,2));function x(){for(let S=0;S<t;S++)p(S);p(o===!1?t:0),d(),m()}function p(S){h=e.getPointAt(S/t,h);const M=r.normals[S],N=r.binormals[S];for(let A=0;A<=s;A++){const w=A/s*Math.PI*2,E=Math.sin(w),b=-Math.cos(w);l.x=b*M.x+E*N.x,l.y=b*M.y+E*N.y,l.z=b*M.z+E*N.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let M=1;M<=s;M++){const N=(s+1)*(S-1)+(M-1),A=(s+1)*S+(M-1),w=(s+1)*S+M,E=(s+1)*(S-1)+M;g.push(N,A,E),g.push(A,w,E)}}function d(){for(let S=0;S<=t;S++)for(let M=0;M<=s;M++)c.x=S/t,c.y=M/s,v.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ni(new fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Qy extends en{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Ce extends Xi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Xt extends Ce{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class e2 extends Xi{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xf,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function Nl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function t2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function n2(i){function e(s,o){return i[s]-i[o]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Dp(i,e,t){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=t[o]*e;for(let l=0;l!==e;++l)s[r++]=i[a+l]}return s}function xm(i,e,t,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=i[s++];while(o!==void 0)}class Ya{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=o)){const a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let r=0;r!==s;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class i2 extends Ya{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(e,t,n){const s=this.parameterPositions;let o=e-2,r=e+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case vd:o=e,a=2*t-n;break;case xd:o=s.length-2,a=t+s[o]-s[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vd:r=e,l=2*n-t;break;case xd:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,v=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,m=-u*p+2*u*x-u*g,d=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,S=(-1-v)*p+(1.5+v)*x+.5*g,M=v*p-v*x;for(let N=0;N!==a;++N)o[N]=m*r[h+N]+d*r[c+N]+S*r[l+N]+M*r[f+N];return o}}class s2 extends Ya{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*f+r[l+u]*h;return o}}class o2 extends Ya{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class bs{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nl(t,this.TimeBufferType),this.values=Nl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nl(e.times,Array),values:Nl(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new s2(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new i2(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Na:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Na;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(s!==void 0&&t2(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jc,o=e.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{const f=a*n,u=f-n,v=f+n;for(let g=0;g!==n;++g){const x=t[f+g];if(x!==t[u+g]||x!==t[v+g]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const f=a*n,u=r*n;for(let v=0;v!==n;++v)t[u+v]=t[f+v]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}bs.prototype.TimeBufferType=Float32Array;bs.prototype.ValueBufferType=Float32Array;bs.prototype.DefaultInterpolation=Ua;class Xr extends bs{constructor(e,t,n){super(e,t,n)}}Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Na;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class _m extends bs{}_m.prototype.ValueTypeName="color";class zr extends bs{}zr.prototype.ValueTypeName="number";class r2 extends Ya{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(o,0,r,c-a,r,c,l);return o}}class Or extends bs{InterpolantFactoryMethodLinear(e){return new r2(this.times,this.values,this.getValueSize(),e)}}Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;class qr extends bs{constructor(e,t,n){super(e,t,n)}}qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Na;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;class kr extends bs{}kr.prototype.ValueTypeName="vector";class a2{constructor(e="",t=-1,n=[],s=Ig){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Wi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(c2(n[r]).scale(s));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(bs.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=n2(l);l=Dp(l,1,h),c=Dp(c,1,h),!s&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new zr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(o);if(h&&h.length>1){const f=h[1];let u=s[f];u||(s[f]=u=[]),u.push(c)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,v,g,x){if(v.length!==0){const p=[],m=[];xm(v,p,m,g),p.length!==0&&x.push(new f(u,p,m))}},s=[],o=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let f=0;f<c.length;f++){const u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const v={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let x=0;x<u[g].morphTargets.length;x++)v[u[g].morphTargets[x]]=-1;for(const x in v){const p=[],m=[];for(let d=0;d!==u[g].morphTargets.length;++d){const S=u[g];p.push(S.time),m.push(S.morphTarget===x?1:0)}s.push(new zr(".morphTargetInfluence["+x+"]",p,m))}l=v.length*r}else{const v=".bones["+t[f].name+"]";n(kr,v+".position",u,"pos",s),n(Or,v+".quaternion",u,"rot",s),n(kr,v+".scale",u,"scl",s)}}return s.length===0?null:new this(o,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function l2(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return zr;case"vector":case"vector2":case"vector3":case"vector4":return kr;case"color":return _m;case"quaternion":return Or;case"bool":case"boolean":return Xr;case"string":return qr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function c2(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=l2(i.type);if(i.times===void 0){const t=[],n=[];xm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const ho={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class h2{constructor(e,t,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const v=c[f],g=c[f+1];if(v.global&&(v.lastIndex=0),v.test(h))return g}return null}}}const u2=new h2;class $r{constructor(e){this.manager=e!==void 0?e:u2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}$r.DEFAULT_MATERIAL_NAME="__DEFAULT";const Is={};class f2 extends Error{constructor(e,t){super(e),this.response=t}}class Mm extends $r{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=ho.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Is[e]!==void 0){Is[e].push({onLoad:t,onProgress:n,onError:s});return}Is[e]=[],Is[e].push({onLoad:t,onProgress:n,onError:s});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Is[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),v=u?parseInt(u):0,g=v!==0;let x=0;const p=new ReadableStream({start(m){d();function d(){f.read().then(({done:S,value:M})=>{if(S)m.close();else{x+=M.byteLength;const N=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:v});for(let A=0,w=h.length;A<w;A++){const E=h[A];E.onProgress&&E.onProgress(N)}m.enqueue(M),d()}},S=>{m.error(S)})}}});return new Response(p)}else throw new f2(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,v=new TextDecoder(u);return c.arrayBuffer().then(g=>v.decode(g))}}}).then(c=>{ho.add(e,c);const h=Is[e];delete Is[e];for(let f=0,u=h.length;f<u;f++){const v=h[f];v.onLoad&&v.onLoad(c)}}).catch(c=>{const h=Is[e];if(h===void 0)throw this.manager.itemError(e),c;delete Is[e];for(let f=0,u=h.length;f<u;f++){const v=h[f];v.onError&&v.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class d2 extends $r{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ho.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;const a=Fa("img");function l(){h(),ho.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(f){h(),s&&s(f),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}}class p2 extends $r{constructor(e){super(e)}load(e,t,n,s){const o=new Dn,r=new d2(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}}class Uc extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class m2 extends Uc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Dh=new dt,Np=new C,Up=new C;class Nf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yf,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),Dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class g2 extends Nf{constructor(){super(new hi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||s!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=s,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ym extends Uc{constructor(e,t,n=0,s=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new g2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Fp=new dt,aa=new C,Nh=new C;class v2 extends Nf{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new qt(2,1,1,1),new qt(0,1,1,1),new qt(3,1,1,1),new qt(1,1,1,1),new qt(3,0,1,1),new qt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),aa.setFromMatrixPosition(e.matrixWorld),n.position.copy(aa),Nh.copy(n.position),Nh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nh),n.updateMatrixWorld(),s.makeTranslation(-aa.x,-aa.y,-aa.z),Fp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fp)}}class ja extends Uc{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new v2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class x2 extends Nf{constructor(){super(new Rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sm extends Uc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new x2}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ra{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class _2 extends $r{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ho.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ho.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){s&&s(c),ho.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});ho.add(e,l),o.manager.itemStart(e)}}class bm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=zp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function zp(){return performance.now()}const Uf="\\[\\]\\.:\\/",M2=new RegExp("["+Uf+"]","g"),Ff="[^"+Uf+"]",y2="[^"+Uf.replace("\\.","")+"]",S2=/((?:WC+[\/:])*)/.source.replace("WC",Ff),b2=/(WCOD+)?/.source.replace("WCOD",y2),w2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ff),T2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ff),E2=new RegExp("^"+S2+b2+w2+T2+"$"),A2=["material","materials","bones","map"];class R2{constructor(e,t,n){const s=n||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class on{constructor(e,t,n){this.path=t,this.parsedPath=n||on.parseTrackName(t),this.node=on.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new on.Composite(e,t,n):new on(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M2,"")}static parseTrackName(e){const t=E2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);A2.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let o=t.propertyIndex;if(e||(e=on.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[s];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}on.Composite=R2;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Op=new dt;class wm{constructor(e,t,n=0,s=1/0){this.ray=new qa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Mf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Op),this}intersectObject(e,t=!0,n=[]){return ju(e,this,n,t),n.sort(kp),n}intersectObjects(e,t=!0,n=[]){for(let s=0,o=e.length;s<o;s++)ju(e[s],this,n,t);return n.sort(kp),n}}function kp(i,e){return i.distance-e.distance}function ju(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)ju(o[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cf);class Fc extends ce{constructor(){const e=Fc.SkyShader,t=new en({name:e.name,uniforms:os.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:Jn,depthWrite:!1});super(new Ot(1,1,1),t),this.isSky=!0}}Fc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};const Ca={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const C2=new Rc(-1,1,1,-1,0,1);class P2 extends $t{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const L2=new P2;class zc{constructor(e){this._mesh=new ce(L2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,C2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class zf extends Xo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=os.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new zc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Bp extends Xo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class I2 extends Xo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class D2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new _i(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new zf(Ca),this.copyPass.material.blending=Zn,this.clock=new bm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Bp!==void 0&&(r instanceof Bp?n=!0:r instanceof I2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class N2 extends Xo{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Fe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const U2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Fe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Br extends Xo{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new Fe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new _i(o,r,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new _i(o,r,{type:Li});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const v=new _i(o,r,{type:Li});v.texture.name="UnrealBloomPass.v"+f,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),o=Math.round(o/2),r=Math.round(r/2)}const a=U2;this.highPassUniforms=os.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Te(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Ca;this.copyUniforms=os.clone(h.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Fe,this.oldClearAlpha=1,this.basic=new Tn,this.fsQuad=new zc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Br.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Br.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new en({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Br.BlurDirectionX=new Te(1,0);Br.BlurDirectionY=new Te(0,1);const F2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class z2 extends Xo{constructor(){super();const e=F2;this.uniforms=os.clone(e.uniforms),this.material=new Qy({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new zc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},zt.getTransfer(this._outputColorSpace)===nn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===E0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===A0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===R0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===hf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===C0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===P0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Ul={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Te},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new dt},cameraProjectionMatrixInverse:{value:new dt},cameraWorldMatrix:{value:new dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},Fl={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Uh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function O2(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=k2(e),n=t.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=t[r],l=2*Math.PI*a/n,c=new C(Math.cos(l),Math.sin(l),0).normalize();s[r*4]=(c.x*.5+.5)*255,s[r*4+1]=(c.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const o=new Lc(s,e,e);return o.wrapS=Wn,o.wrapT=Wn,o.needsUpdate=!0,o}function k2(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,n=Array(t).fill(0);let s=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),n[s*e+o]!==0){o-=2,s++;continue}else n[s*e+o]=r++;o++,s--}return n}const zl={defines:{SAMPLES:16,SAMPLE_VECTORS:Tm(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Te},cameraProjectionMatrixInverse:{value:new dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Tm(i,e,t){const n=B2(i,e,t);let s="vec3[SAMPLES](";for(let o=0;o<i;o++){const r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function B2(i,e,t){const n=[];for(let s=0;s<i;s++){const o=2*Math.PI*e*s/i,r=Math.pow(s/(i-1),t);n.push(new C(Math.cos(o),Math.sin(o),r))}return n}class H2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}dot4(e,t,n,s,o){return e[0]*t+e[1]*n+e[2]*s+e[3]*o}noise(e,t){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(e+t)*r,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,v=c-f,g=e-u,x=t-v;let p,m;g>x?(p=1,m=0):(p=0,m=1);const d=g-p+h,S=x-m+h,M=g-1+2*h,N=x-1+2*h,A=l&255,w=c&255,E=this.perm[A+this.perm[w]]%12,b=this.perm[A+p+this.perm[w+m]]%12,y=this.perm[A+1+this.perm[w+1]]%12;let L=.5-g*g-x*x;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[E],g,x));let P=.5-d*d-S*S;P<0?s=0:(P*=P,s=P*P*this.dot(this.grad3[b],d,S));let F=.5-M*M-N*N;return F<0?o=0:(F*=F,o=F*F*this.dot(this.grad3[y],M,N)),70*(n+s+o)}noise3d(e,t,n){let s,o,r,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),v=1/6,g=(h+f+u)*v,x=h-g,p=f-g,m=u-g,d=e-x,S=t-p,M=n-m;let N,A,w,E,b,y;d>=S?S>=M?(N=1,A=0,w=0,E=1,b=1,y=0):d>=M?(N=1,A=0,w=0,E=1,b=0,y=1):(N=0,A=0,w=1,E=1,b=0,y=1):S<M?(N=0,A=0,w=1,E=0,b=1,y=1):d<M?(N=0,A=1,w=0,E=0,b=1,y=1):(N=0,A=1,w=0,E=1,b=1,y=0);const L=d-N+v,P=S-A+v,F=M-w+v,H=d-E+2*v,O=S-b+2*v,U=M-y+2*v,V=d-1+3*v,z=S-1+3*v,K=M-1+3*v,X=h&255,ee=f&255,Me=u&255,q=this.perm[X+this.perm[ee+this.perm[Me]]]%12,k=this.perm[X+N+this.perm[ee+A+this.perm[Me+w]]]%12,ie=this.perm[X+E+this.perm[ee+b+this.perm[Me+y]]]%12,Y=this.perm[X+1+this.perm[ee+1+this.perm[Me+1]]]%12;let W=.6-d*d-S*S-M*M;W<0?s=0:(W*=W,s=W*W*this.dot3(this.grad3[q],d,S,M));let te=.6-L*L-P*P-F*F;te<0?o=0:(te*=te,o=te*te*this.dot3(this.grad3[k],L,P,F));let be=.6-H*H-O*O-U*U;be<0?r=0:(be*=be,r=be*be*this.dot3(this.grad3[ie],H,O,U));let Ue=.6-V*V-z*z-K*K;return Ue<0?a=0:(Ue*=Ue,a=Ue*Ue*this.dot3(this.grad3[Y],V,z,K)),32*(s+o+r+a)}noise4d(e,t,n,s){const o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,u,v,g;const x=(e+t+n+s)*l,p=Math.floor(e+x),m=Math.floor(t+x),d=Math.floor(n+x),S=Math.floor(s+x),M=(p+m+d+S)*c,N=p-M,A=m-M,w=d-M,E=S-M,b=e-N,y=t-A,L=n-w,P=s-E,F=b>y?32:0,H=b>L?16:0,O=y>L?8:0,U=b>P?4:0,V=y>P?2:0,z=L>P?1:0,K=F+H+O+U+V+z,X=r[K][0]>=3?1:0,ee=r[K][1]>=3?1:0,Me=r[K][2]>=3?1:0,q=r[K][3]>=3?1:0,k=r[K][0]>=2?1:0,ie=r[K][1]>=2?1:0,Y=r[K][2]>=2?1:0,W=r[K][3]>=2?1:0,te=r[K][0]>=1?1:0,be=r[K][1]>=1?1:0,Ue=r[K][2]>=1?1:0,rt=r[K][3]>=1?1:0,ye=b-X+c,Q=y-ee+c,R=L-Me+c,le=P-q+c,se=b-k+2*c,re=y-ie+2*c,he=L-Y+2*c,De=P-W+2*c,_e=b-te+3*c,D=y-be+3*c,T=L-Ue+3*c,Z=P-rt+3*c,pe=b-1+4*c,me=y-1+4*c,ge=L-1+4*c,Pe=P-1+4*c,Ae=p&255,Ne=m&255,st=d&255,Re=S&255,He=a[Ae+a[Ne+a[st+a[Re]]]]%32,Be=a[Ae+X+a[Ne+ee+a[st+Me+a[Re+q]]]]%32,et=a[Ae+k+a[Ne+ie+a[st+Y+a[Re+W]]]]%32,Ze=a[Ae+te+a[Ne+be+a[st+Ue+a[Re+rt]]]]%32,xt=a[Ae+1+a[Ne+1+a[st+1+a[Re+1]]]]%32;let gt=.6-b*b-y*y-L*L-P*P;gt<0?h=0:(gt*=gt,h=gt*gt*this.dot4(o[He],b,y,L,P));let Tt=.6-ye*ye-Q*Q-R*R-le*le;Tt<0?f=0:(Tt*=Tt,f=Tt*Tt*this.dot4(o[Be],ye,Q,R,le));let j=.6-se*se-re*re-he*he-De*De;j<0?u=0:(j*=j,u=j*j*this.dot4(o[et],se,re,he,De));let Ve=.6-_e*_e-D*D-T*T-Z*Z;Ve<0?v=0:(Ve*=Ve,v=Ve*Ve*this.dot4(o[Ze],_e,D,T,Z));let xe=.6-pe*pe-me*me-ge*ge-Pe*Pe;return xe<0?g=0:(xe*=xe,g=xe*xe*this.dot4(o[xt],pe,me,ge,Pe)),27*(h+f+u+v+g)}}class ds extends Xo{constructor(e,t,n,s,o,r,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=O2(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new _i(this.width,this.height,{type:Li}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new en({defines:Object.assign({},Ul.defines),uniforms:os.clone(Ul.uniforms),vertexShader:Ul.vertexShader,fragmentShader:Ul.fragmentShader,blending:Zn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new e2,this.normalMaterial.blending=Zn,this.pdMaterial=new en({defines:Object.assign({},zl.defines),uniforms:os.clone(zl.uniforms),vertexShader:zl.vertexShader,fragmentShader:zl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new en({defines:Object.assign({},Fl.defines),uniforms:os.clone(Fl.uniforms),vertexShader:Fl.vertexShader,fragmentShader:Fl.fragmentShader,blending:Zn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new en({uniforms:os.clone(Ca.uniforms),vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:su,blendDst:pa,blendEquation:is,blendSrcAlpha:iu,blendDstAlpha:pa,blendEquationAlpha:is}),this.blendMaterial=new en({uniforms:os.clone(Uh.uniforms),vertexShader:Uh.vertexShader,fragmentShader:Uh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:w0,blendSrc:su,blendDst:pa,blendEquation:is,blendSrcAlpha:iu,blendDstAlpha:pa,blendEquationAlpha:is}),this.fsQuad=new zc(null),this.originalClearColor=new Fe,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new bf,this.depthTexture.format=Vo,this.depthTexture.type=Ho,this.normalRenderTarget=new _i(this.width,this.height,{minFilter:Qn,magFilter:Qn,type:Li,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Tm(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case ds.OUTPUT.Off:break;case ds.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Zn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ds.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=Zn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ds.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=Zn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ds.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case ds.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Zn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case ds.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=Zn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,s,o){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,n,s,o){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,o=t.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const s=t.get(n);n.visible=s}),t.clear()}generateNoise(e=64){const t=new H2,n=e*e*4,s=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){const l=r,c=a;s[(r*e+a)*4]=(t.noise(l,c)*.5+.5)*255,s[(r*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,s[(r*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,s[(r*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const o=new Lc(s,e,e,Ci,_s);return o.wrapS=Wn,o.wrapT=Wn,o.needsUpdate=!0,o}}ds.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function V2(i,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=i.getIndex(),s=i.getAttribute("position"),o=n?n.count:s.count;let r=0;const a=Object.keys(i.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let d=0,S=a.length;d<S;d++){const M=a[d],N=i.attributes[M];l[M]=new N.constructor(new N.array.constructor(N.count*N.itemSize),N.itemSize,N.normalized);const A=i.morphAttributes[M];A&&(c[M]||(c[M]=[]),A.forEach((w,E)=>{const b=new w.array.constructor(w.count*w.itemSize);c[M][E]=new w.constructor(b,w.itemSize,w.normalized)}))}const v=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),p=v*x;for(let d=0;d<o;d++){const S=n?n.getX(d):d;let M="";for(let N=0,A=a.length;N<A;N++){const w=a[N],E=i.getAttribute(w),b=E.itemSize;for(let y=0;y<b;y++)M+=`${~~(E[f[y]](S)*x+p)},`}if(M in t)h.push(t[M]);else{for(let N=0,A=a.length;N<A;N++){const w=a[N],E=i.getAttribute(w),b=i.morphAttributes[w],y=E.itemSize,L=l[w],P=c[w];for(let F=0;F<y;F++){const H=f[F],O=u[F];if(L[O](r,E[H](S)),b)for(let U=0,V=b.length;U<V;U++)P[U][O](r,b[U][H](S))}}t[M]=r,h.push(r),r++}}const m=i.clone();for(const d in i.attributes){const S=l[d];if(m.setAttribute(d,new S.constructor(S.array.slice(0,r*S.itemSize),S.itemSize,S.normalized)),d in c)for(let M=0;M<c[d].length;M++){const N=c[d][M];m.morphAttributes[d][M]=new N.constructor(N.array.slice(0,r*N.itemSize),N.itemSize,N.normalized)}}return m.setIndex(h),m}function Hp(i,e){if(e===Dg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Bu||e===V0){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Bu)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=i.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Em(i,e=Math.PI/3){const t=Math.cos(e),n=(1+1e-10)*100,s=[new C,new C,new C],o=new C,r=new C,a=new C,l=new C;function c(x){const p=~~(x.x*n),m=~~(x.y*n),d=~~(x.z*n);return`${p},${m},${d}`}const h=i.index?i.toNonIndexed():i,f=h.attributes.position,u={};for(let x=0,p=f.count/3;x<p;x++){const m=3*x,d=s[0].fromBufferAttribute(f,m+0),S=s[1].fromBufferAttribute(f,m+1),M=s[2].fromBufferAttribute(f,m+2);o.subVectors(M,S),r.subVectors(d,S);const N=new C().crossVectors(o,r).normalize();for(let A=0;A<3;A++){const w=s[A],E=c(w);E in u||(u[E]=[]),u[E].push(N)}}const v=new Float32Array(f.count*3),g=new Nt(v,3,!1);for(let x=0,p=f.count/3;x<p;x++){const m=3*x,d=s[0].fromBufferAttribute(f,m+0),S=s[1].fromBufferAttribute(f,m+1),M=s[2].fromBufferAttribute(f,m+2);o.subVectors(M,S),r.subVectors(d,S),a.crossVectors(o,r).normalize();for(let N=0;N<3;N++){const A=s[N],w=c(A),E=u[w];l.set(0,0,0);for(let b=0,y=E.length;b<y;b++){const L=E[b];a.dot(L)>t&&l.add(L)}l.normalize(),g.setXYZ(m+N,l.x,l.y,l.z)}}return h.setAttribute("normal",g),h}class G2 extends $r{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Y2(t)}),this.register(function(t){return new j2(t)}),this.register(function(t){return new sS(t)}),this.register(function(t){return new oS(t)}),this.register(function(t){return new rS(t)}),this.register(function(t){return new Z2(t)}),this.register(function(t){return new J2(t)}),this.register(function(t){return new Q2(t)}),this.register(function(t){return new eS(t)}),this.register(function(t){return new $2(t)}),this.register(function(t){return new tS(t)}),this.register(function(t){return new K2(t)}),this.register(function(t){return new iS(t)}),this.register(function(t){return new nS(t)}),this.register(function(t){return new X2(t)}),this.register(function(t){return new aS(t)}),this.register(function(t){return new lS(t)})}load(e,t,n,s){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Ra.extractUrlBase(e);r=Ra.resolveURL(c,this.path)}else r=Ra.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new Mm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let o;const r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Am){try{r[Dt.KHR_BINARY_GLTF]=new cS(e)}catch(f){s&&s(f);return}o=JSON.parse(r[Dt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new SS(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,r[f.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const f=o.extensionsUsed[h],u=o.extensionsRequired||[];switch(f){case Dt.KHR_MATERIALS_UNLIT:r[f]=new q2;break;case Dt.KHR_DRACO_MESH_COMPRESSION:r[f]=new hS(o,this.dracoLoader);break;case Dt.KHR_TEXTURE_TRANSFORM:r[f]=new uS;break;case Dt.KHR_MESH_QUANTIZATION:r[f]=new fS;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,o){n.parse(e,t,s,o)})}}function W2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class X2{constructor(e){this.parser=e,this.name=Dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let c;const h=new Fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fi);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Sm(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ja(h),c.distance=f;break;case"spot":c=new ym(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Fs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class q2{constructor(){this.name=Dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Tn}extendParams(e,t,n){const s=[];e.color=new Fe(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],fi),e.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",o.baseColorTexture,kt))}return Promise.all(s)}}class $2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class Y2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Te(a,a)}return Promise.all(o)}}class j2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class K2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class Z2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new Fe(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fi)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,kt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class J2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class Q2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new Fe().setRGB(a[0],a[1],a[2],fi),Promise.all(o)}}class eS{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class tS{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new Fe().setRGB(a[0],a[1],a[2],fi),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,kt)),Promise.all(o)}}class nS{constructor(e){this.parser=e,this.name=Dt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}}class iS{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class sS{constructor(e){this.parser=e,this.name=Dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const o=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}}class oS{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=s.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class rS{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,o=s.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=s.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class aS{constructor(e){this.name=Dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,f=s.byteStride,u=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,f,u,s.mode,s.filter).then(function(v){return v.buffer}):r.ready.then(function(){const v=new ArrayBuffer(h*f);return r.decodeGltfBuffer(new Uint8Array(v),h,f,u,s.mode,s.filter),v})})}else return null}}class lS{constructor(e){this.name=Dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Hi.TRIANGLES&&c.mode!==Hi.TRIANGLE_STRIP&&c.mode!==Hi.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,v=[];for(const g of f){const x=new dt,p=new C,m=new bi,d=new C(1,1,1),S=new ms(g.geometry,g.material,u);for(let M=0;M<u;M++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,M),l.SCALE&&d.fromBufferAttribute(l.SCALE,M),S.setMatrixAt(M,x.compose(p,m,d));for(const M in l)if(M==="_COLOR_0"){const N=l[M];S.instanceColor=new Wu(N.array,N.itemSize,N.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);pn.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),v.push(S)}return h.isGroup?(h.clear(),h.add(...v),h):v[0]}))}}const Am="glTF",la=12,Vp={JSON:1313821514,BIN:5130562};class cS{constructor(e){this.name=Dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,la),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Am)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-la,o=new DataView(e,la);let r=0;for(;r<s;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===Vp.JSON){const c=new Uint8Array(e,la+r,a);this.content=n.decode(c)}else if(l===Vp.BIN){const c=la+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class hS{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const f=Ku[h]||h.toLowerCase();a[f]=r[h]}for(const h in e.attributes){const f=Ku[h]||h.toLowerCase();if(r[h]!==void 0){const u=n.accessors[e.attributes[h]],v=wr[u.componentType];c[f]=v.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(f,u){s.decodeDracoFile(h,function(v){for(const g in v.attributes){const x=v.attributes[g],p=l[g];p!==void 0&&(x.normalized=p)}f(v)},a,c,fi,u)})})}}class uS{constructor(){this.name=Dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class fS{constructor(){this.name=Dt.KHR_MESH_QUANTIZATION}}class Rm extends Ya{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s*3+s;for(let r=0;r!==s;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,f=(n-t)/h,u=f*f,v=u*f,g=e*c,x=g-c,p=-2*v+3*u,m=v-u,d=1-p,S=m-u+f;for(let M=0;M!==a;M++){const N=r[x+M+a],A=r[x+M+l]*h,w=r[g+M+a],E=r[g+M]*h;o[M]=d*N+S*A+p*w+m*E}return o}}const dS=new bi;class pS extends Rm{interpolate_(e,t,n,s){const o=super.interpolate_(e,t,n,s);return dS.fromArray(o).normalize().toArray(o),o}}const Hi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},wr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gp={9728:Qn,9729:xi,9984:I0,9985:Kl,9986:ma,9987:zs},Wp={33071:co,33648:lc,10497:Wn},Fh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},to={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mS={CUBICSPLINE:void 0,LINEAR:Ua,STEP:Na},zh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ce({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qs})),i.DefaultMaterial}function Co(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function vS(i,e,t){let n=!1,s=!1,o=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(s=!0),f.COLOR_0!==void 0&&(o=!0),n&&s&&o)break}if(!n&&!s&&!o)return Promise.resolve(i);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):i.attributes.position;r.push(u)}if(s){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):i.attributes.normal;a.push(u)}if(o){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],u=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=f),o&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function xS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _S(i){let e;const t=i.extensions&&i.extensions[Dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oh(t.attributes):e=i.indices+":"+Oh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Oh(i.targets[n]);return e}function Oh(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function MS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const yS=new dt;class SS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new W2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||o&&r<98?this.textureLoader=new p2(this.options.manager):this.textureLoader=new _2(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Mm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Co(o,a,s),Fs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,o=t.length;s<o;s++){const r=t[s].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let s=0,o=e.length;s<o;s++){const r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const o=e(t[s]);o&&n.push(o)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Dt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(o,r){n.load(Ra.resolveURL(t.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const r=Fh[s.type],a=wr[s.componentType],l=s.normalized===!0,c=new a(s.count*r);return Promise.resolve(new Nt(c,r,l))}const o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=Fh[s.type],c=wr[s.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=s.byteOffset||0,v=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0;let x,p;if(v&&v!==f){const m=Math.floor(u/v),d="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count;let S=t.cache.get(d);S||(x=new c(a,m*v,s.count*v/h),S=new am(x,v/h),t.cache.add(d,S)),p=new za(S,l,u%v/h,g)}else a===null?x=new c(s.count*l):x=new c(a,u,s.count*l),p=new Nt(x,l,g);if(s.sparse!==void 0){const m=Fh.SCALAR,d=wr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,N=new d(r[1],S,s.sparse.count*m),A=new c(r[2],M,s.sparse.count*l);a!==null&&(p=new Nt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,E=N.length;w<E;w++){const b=N[w];if(p.setX(b,A[w*l]),l>=2&&p.setY(b,A[w*l+1]),l>=3&&p.setZ(b,A[w*l+2]),l>=4&&p.setW(b,A[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){const s=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(o.samplers||{})[r.sampler]||{};return h.magFilter=Gp[u.magFilter]||xi,h.minFilter=Gp[u.minFilter]||zs,h.wrapS=Wp[u.wrapS]||Wn,h.wrapT=Wp[u.wrapT]||Wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qn&&h.minFilter!==xi,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const r=s.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:r.mimeType});return l=a.createObjectURL(u),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(u,v){let g=u;t.isImageBitmapLoader===!0&&(g=function(x){const p=new Dn(x);p.needsUpdate=!0,u(p)}),t.load(Ra.resolveURL(f,o.path),g,void 0,v)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),Fs(f,r),f.userData.mimeType=r.mimeType||MS(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Dt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Dt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Rf,Xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Ic,Xi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||o||r){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ce}loadMaterial(e){const t=this,n=this.json,s=this.extensions,o=n.materials[e];let r;const a={},l=o.extensions||{},c=[];if(l[Dt.KHR_MATERIALS_UNLIT]){const f=s[Dt.KHR_MATERIALS_UNLIT];r=f.getMaterialType(),c.push(f.extendParams(a,o,t))}else{const f=o.pbrMetallicRoughness||{};if(a.color=new Fe(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],fi),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,kt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=vn);const h=o.alphaMode||zh.OPAQUE;if(h===zh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===zh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==Tn&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Te(1,1),o.normalTexture.scale!==void 0)){const f=o.normalTexture.scale;a.normalScale.set(f,f)}if(o.occlusionTexture!==void 0&&r!==Tn&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==Tn){const f=o.emissiveFactor;a.emissive=new Fe().setRGB(f[0],f[1],f[2],fi)}return o.emissiveTexture!==void 0&&r!==Tn&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,kt)),Promise.all(c).then(function(){const f=new r(a);return o.name&&(f.name=o.name),Fs(f,o),t.associations.set(f,{materials:e}),o.extensions&&Co(s,f,o),f})}createUniqueName(e){const t=on.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function o(a){return n[Dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Xp(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=_S(c),f=s[h];if(f)r.push(f.promise);else{let u;c.extensions&&c.extensions[Dt.KHR_DRACO_MESH_COMPRESSION]?u=o(c):u=Xp(new $t,c,t),s[h]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,s=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?gS(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let v=0,g=h.length;v<g;v++){const x=h[v],p=r[v];let m;const d=c[v];if(p.mode===Hi.TRIANGLES||p.mode===Hi.TRIANGLE_STRIP||p.mode===Hi.TRIANGLE_FAN||p.mode===void 0)m=o.isSkinnedMesh===!0?new xy(x,d):new ce(x,d),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Hi.TRIANGLE_STRIP?m.geometry=Hp(m.geometry,V0):p.mode===Hi.TRIANGLE_FAN&&(m.geometry=Hp(m.geometry,Bu));else if(p.mode===Hi.LINES)m=new Af(x,d);else if(p.mode===Hi.LINE_STRIP)m=new Ef(x,d);else if(p.mode===Hi.LINE_LOOP)m=new yy(x,d);else if(p.mode===Hi.POINTS)m=new Wr(x,d);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&xS(m,o),m.name=t.createUniqueName(o.name||"mesh_"+e),Fs(m,o),p.extensions&&Co(s,m,p),t.assignFinalMaterial(m),f.push(m)}for(let v=0,g=f.length;v<g;v++)t.associations.set(f[v],{meshes:e,primitives:v});if(f.length===1)return o.extensions&&Co(s,f[0],o),f[0];const u=new mt;o.extensions&&Co(s,u,o),t.associations.set(u,{meshes:e});for(let v=0,g=f.length;v<g;v++)u.add(f[v]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hi(Di.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Rc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fs(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,o=t.joints.length;s<o;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const o=s.pop(),r=s,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f){a.push(f);const u=new dt;o!==null&&u.fromArray(o.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Tf(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],o=s.name?s.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let f=0,u=s.channels.length;f<u;f++){const v=s.channels[f],g=s.samplers[v.sampler],x=v.target,p=x.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,d=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(r.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",d)),c.push(g),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const u=f[0],v=f[1],g=f[2],x=f[3],p=f[4],m=[];for(let d=0,S=u.length;d<S;d++){const M=u[d],N=v[d],A=g[d],w=x[d],E=p[d];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const b=n._createAnimationTracks(M,N,A,w,E);if(b)for(let y=0;y<b.length;y++)m.push(b[y])}return new a2(o,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(v){v.isSkinnedMesh&&v.bind(u,yS)});for(let v=0,g=f.length;v<g;v++)h.add(f[v]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],r=o.name?s.createUniqueName(o.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(c){return s._getNodeRef(s.cameraCache,o.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new cm:c.length>1?h=new mt:c.length===1?h=c[0]:h=new pn,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(o.name&&(h.userData.name=o.name,h.name=r),Fs(h,o),o.extensions&&Co(n,h,o),o.matrix!==void 0){const f=new dt;f.fromArray(o.matrix),h.applyMatrix4(f)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,o=new mt;n.name&&(o.name=s.createUniqueName(n.name)),Fs(o,n),n.extensions&&Co(t,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(s.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)o.add(l[h]);const c=h=>{const f=new Map;for(const[u,v]of s.associations)(u instanceof Xi||u instanceof Dn)&&f.set(u,v);return h.traverse(u=>{const v=s.associations.get(u);v!=null&&f.set(u,v)}),f};return s.associations=c(o),o})}_createAnimationTracks(e,t,n,s,o){const r=[],a=e.name?e.name:e.uuid,l=[];to[o.path]===to.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(to[o.path]){case to.weights:c=zr;break;case to.rotation:c=Or;break;case to.position:case to.scale:c=kr;break;default:switch(n.itemSize){case 1:c=zr;break;case 2:case 3:default:c=kr;break}break}const h=s.interpolation!==void 0?mS[s.interpolation]:Ua,f=this._getArrayFromAccessor(n);for(let u=0,v=l.length;u<v;u++){const g=new c(l[u]+"."+to[o.path],t.array,f,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Zu(t.constructor),s=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)s[o]=t[o]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Or?pS:Rm;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function bS(i,e,t){const n=e.attributes,s=new Ms;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=Zu(wr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const a=new C,l=new C;for(let c=0,h=o.length;c<h;c++){const f=o[c];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],v=u.min,g=u.max;if(v!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(v[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(v[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(v[2]),Math.abs(g[2]))),u.normalized){const x=Zu(wr[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const r=new ys;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function Xp(i,e,t){const n=e.attributes,s=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(const r in n){const a=Ku[r]||r.toLowerCase();a in i.attributes||s.push(o(n[r],a))}if(e.indices!==void 0&&!i.index){const r=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(r)}return zt.workingColorSpace!==fi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${zt.workingColorSpace}" not supported.`),Fs(i,e),bS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?vS(i,e.targets,t):i})}function ca(i){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),s=Math.random;if(i==="smoke"){for(let a=0;a<46;a++){const l=s()*6.283,c=Math.pow(s(),.7)*34,h=64+Math.cos(l)*c,f=64+Math.sin(l)*c,u=14+s()*26,v=n.createRadialGradient(h,f,0,h,f,u),g=200+s()*55|0;v.addColorStop(0,`rgba(${g},${g},${g},${(.16+s()*.14).toFixed(2)})`),v.addColorStop(1,`rgba(${g},${g},${g},0)`),n.fillStyle=v,n.fillRect(0,0,128,128)}const r=n.createRadialGradient(64,64,20,64,64,63);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,128,128)}else if(i==="fire"){const r=n.createRadialGradient(64,64,0,64,64,62);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,240,200,.85)"),r.addColorStop(.6,"rgba(255,200,120,.3)"),r.addColorStop(1,"rgba(255,160,80,0)"),n.fillStyle=r,n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let a=0;a<30;a++){const l=s()*6.283,c=34+s()*26,h=6+s()*12;n.fillStyle=`rgba(0,0,0,${(.3+s()*.5).toFixed(2)})`,n.beginPath(),n.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,h,0,7),n.fill()}}else if(i==="spark"){const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.15,"rgba(255,255,255,.8)"),r.addColorStop(.4,"rgba(255,255,255,.15)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else if(i==="ring"){const r=n.createRadialGradient(64,64,30,64,64,63);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,.9)"),r.addColorStop(.88,"rgba(255,255,255,.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else{const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,250,235,1)"),r.addColorStop(.2,"rgba(255,220,150,.75)"),r.addColorStop(.5,"rgba(255,140,60,.25)"),r.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}const o=new gn(t);return o.colorSpace=kt,o.generateMipmaps=!1,o.minFilter=xi,o}class kh{constructor(e,t,n){this.n=e,this.head=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e).fill(1),this.max=new Float32Array(e).fill(1),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.rv=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3),this.rot=new Float32Array(e);const s=new $t;s.setAttribute("position",new Nt(this.pos,3).setUsage(Gn)),s.setAttribute("aSize",new Nt(this.size,1).setUsage(Gn)),s.setAttribute("aAlpha",new Nt(this.alpha,1).setUsage(Gn)),s.setAttribute("aColor",new Nt(this.col,3).setUsage(Gn)),s.setAttribute("aRot",new Nt(this.rot,1).setUsage(Gn)),this.mat=new en({uniforms:{uMap:{value:t},uScale:{value:600}},vertexShader:`attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,fragmentShader:`uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA * (1. - smoothstep(.36, .5, length(gl_PointCoord - .5))); if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,transparent:!0,depthWrite:!1,blending:n?Pi:Fo}),this.points=new Wr(s,this.mat),this.points.frustumCulled=!1,this.geo=s}spawn(e,t,n,s,o,r,a,l,c=0,h=0){const f=this.head,u=f*3;this.head=(this.head+1)%this.n,this.pos[u]=e[0],this.pos[u+1]=e[1],this.pos[u+2]=e[2],this.vel[u]=t[0],this.vel[u+1]=t[1],this.vel[u+2]=t[2],this.life[f]=0,this.max[f]=Math.max(.02,n),this.s0[f]=s,this.s1[f]=o,this.c0[u]=r[0],this.c0[u+1]=r[1],this.c0[u+2]=r[2],this.c1[u]=a[0],this.c1[u+1]=a[1],this.c1[u+2]=a[2],this.a0[f]=l,this.grav[f]=c,this.drag[f]=h,this.rot[f]=Math.random()*6.283,this.rv[f]=(Math.random()-.5)*1.6}update(e,t){this.mat.uniforms.uScale.value=t;for(let s=0;s<this.n;s++){if(this.life[s]>=this.max[s]){this.alpha[s]!==0&&(this.alpha[s]=0,this.size[s]=0);continue}this.life[s]+=e;const o=s*3,r=Math.min(1,this.life[s]/this.max[s]),a=Math.exp(-this.drag[s]*e);this.vel[o+1]-=this.grav[s]*e,this.vel[o]*=a,this.vel[o+1]*=a,this.vel[o+2]*=a,this.pos[o]+=this.vel[o]*e,this.pos[o+1]+=this.vel[o+1]*e,this.pos[o+2]+=this.vel[o+2]*e,this.size[s]=this.s0[s]+(this.s1[s]-this.s0[s])*Math.sqrt(r);for(let l=0;l<3;l++)this.col[o+l]=this.c0[o+l]+(this.c1[o+l]-this.c0[o+l])*r;this.alpha[s]=this.a0[s]*Math.min(1,this.life[s]*12)*Math.pow(Math.max(0,1-r),1.4),this.rot[s]+=this.rv[s]*e}const n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=n.aRot.needsUpdate=!0}}function wS(i){const{scene:e,camera:t,isMobile:n}=i,s=n?.55:1,o=new kh(n?900:1800,ca("fire"),!0),r=new kh(n?500:1e3,ca("spark"),!0),a=new kh(n?700:1400,ca("smoke"),!1);o.points.renderOrder=3,r.points.renderOrder=4,a.points.renderOrder=2,e.add(a.points,o.points,r.points);const l=ca("flash"),c=ca("ring"),h=[];for(let q=0;q<14;q++){const k=new Pc(new $a({map:l,color:16754784,blending:Pi,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));k.visible=!1,e.add(k),h.push({s:k,t:1,d:1,r:1})}const f=[];for(let q=0;q<8;q++){const k=new ce(new Mi(2,2),new Tn({map:c,transparent:!0,depthWrite:!1,opacity:0,blending:Pi,fog:!1}));k.rotation.x=-Math.PI/2,k.visible=!1,e.add(k),f.push({m:k,t:1,d:1,r:1})}const u=n?70:140,v=new Ce({color:16777215,roughness:.75,metalness:.25}),g=new ms(new Ot(1,.22,.45),v,u);g.frustumCulled=!1,g.castShadow=!0;{const q=[5980722,3812386,9212567,7227950,4869973,11052186],k=new Fe;for(let ie=0;ie<u;ie++)g.setColorAt(ie,k.setHex(q[ie%q.length]).multiplyScalar(.8+Math.random()*.4))}const x=new Float32Array(u*3),p=new Float32Array(u*3),m=new Float32Array(u*3),d=new Float32Array(u*3),S=new Float32Array(u).fill(9),M=new Float32Array(u);let N=0;const A=new dt,w=new bi,E=new $i,b=new C,y=new C;for(let q=0;q<u;q++)A.makeScale(0,0,0),g.setMatrixAt(q,A);e.add(g);const L=new ja(16751168,0,120,1.6);e.add(L);const P=260,F=new Float32Array(P*6),H=new Float32Array(P*6),O=new $t;O.setAttribute("position",new Nt(F,3).setUsage(Gn)),O.setAttribute("color",new Nt(H,3).setUsage(Gn));const U=new Af(O,new Ic({vertexColors:!0,transparent:!0,blending:Pi,depthWrite:!1,fog:!1}));U.frustumCulled=!1,e.add(U);const V=document.createElement("div");V.id="dmgLayer",document.body.appendChild(V);const z=[];for(let q=0;q<26;q++){const k=document.createElement("div");k.className="dmg",k.style.display="none",V.appendChild(k),z.push({d:k,t:9,p:new C})}let K=0;const X=(q,k)=>q+Math.random()*(k-q),ee=(q,k)=>i.waveH(q,k),Me={objects:[o.points,r.points,a.points,U,g,...h.map(q=>q.s),...f.map(q=>q.m)],fire:o,spark:r,smoke:a,explode(q,k=1){const ie=Math.round((24+18*k)*s);for(let W=0;W<ie;W++){const te=Math.random()*6.283,be=Math.random(),Ue=X(4,14)*Math.sqrt(k);o.spawn([q.x,q.y+.5,q.z],[Math.cos(te)*Ue*be,X(3,12)*Math.sqrt(k),Math.sin(te)*Ue*be],X(.45,1.1),X(2,4)*k,X(5,9)*k,[5,3.2,1.4],[1.2,.25,.05],.95,-2,1.8)}for(let W=0;W<ie*.7;W++){const te=Math.random()*6.283,be=X(1,5)*Math.sqrt(k);a.spawn([q.x+Math.cos(te)*k,q.y+X(.5,3),q.z+Math.sin(te)*k],[Math.cos(te)*be,X(2,6),Math.sin(te)*be],X(3,6)+k,X(3,6)*k,X(12,22)*k,[.12,.11,.1],[.32,.31,.3],.85,-.6,.6)}for(let W=0;W<ie;W++){const te=Math.random()*6.283,be=X(10,30);r.spawn([q.x,q.y+1,q.z],[Math.cos(te)*be,X(6,22),Math.sin(te)*be],X(.5,1.4),.35,.1,[6,4,1.6],[2,.4,.05],1,14,.4)}for(let W=0;W<40*k*s;W++){const te=Math.random()*6.283,be=Math.random()*3*k;i.emitW(q.x+Math.cos(te)*be,ee(q.x,q.z),q.z+Math.sin(te)*be,Math.cos(te)*X(1,5),X(5,13)*Math.sqrt(k),Math.sin(te)*X(1,5),X(1.2,2.4),X(.8,1.6)*k)}for(let W=0;W<Math.min(3,1+Math.floor(k));W++){const te=h.find(be=>be.t>=be.d)||h[0];te.t=-W*.07,te.d=.55+.15*k,te.r=(6+4*W)*k,te.s.position.set(q.x+X(-1,1)*k,q.y+1.5*k+W,q.z+X(-1,1)*k),te.s.visible=!0}const Y=f.find(W=>W.t>=W.d)||f[0];Y.t=0,Y.d=1.6+k*.3,Y.r=9*k,Y.m.position.set(q.x,ee(q.x,q.z)+.15,q.z),Y.m.visible=!0;for(let W=0;W<Math.round(8*k*s);W++)Me.debris(q,k);L.position.set(q.x,q.y+4,q.z),L.intensity=600*k,L.distance=60+40*k},debris(q,k=1){const ie=N,Y=ie*3,W=Math.random()*6.283,te=X(5,16)*Math.sqrt(k);N=(N+1)%u,x[Y]=q.x,x[Y+1]=q.y+1,x[Y+2]=q.z,p[Y]=Math.cos(W)*te,p[Y+1]=X(6,18),p[Y+2]=Math.sin(W)*te,m[Y]=Math.random()*6,m[Y+1]=Math.random()*6,m[Y+2]=Math.random()*6,d[Y]=X(-8,8),d[Y+1]=X(-8,8),d[Y+2]=X(-8,8),S[ie]=0,M[ie]=X(.16,.6)*Math.sqrt(k)},sparks(q,k=8){for(let ie=0;ie<k*s;ie++){const Y=Math.random()*6.283;r.spawn([q.x,q.y,q.z],[Math.cos(Y)*X(3,10),X(2,9),Math.sin(Y)*X(3,10)],X(.2,.5),.22,.05,[8,6,2.5],[3,.8,.1],1,12,.5)}o.spawn([q.x,q.y,q.z],[0,.5,0],.09,1.2,.4,[6,4,2],[2,.6,.1],.9)},splash(q,k=1){const ie=ee(q.x,q.z);for(let Y=0;Y<9*k*s;Y++)i.emitW(q.x+X(-.4,.4),ie,q.z+X(-.4,.4),X(-.8,.8),X(3,7)*Math.sqrt(k),X(-.8,.8),X(.7,1.3),X(.25,.5)*k)},muzzle(q,k,ie=1){o.spawn([q.x+k.x*.4,q.y+k.y*.4,q.z+k.z*.4],[k.x*6,k.y*6,k.z*6],.06,1.1*ie,.6*ie,[9,6.5,3],[4,1.5,.3],1),Math.random()<.5&&a.spawn([q.x,q.y,q.z],[k.x*2,1,k.z*2],.9,.5*ie,2.2*ie,[.5,.5,.5],[.6,.6,.6],.25,-.3,1)},tracer(q,k,ie,Y){if(q>=P)return;const W=q*6;F[W]=k.x,F[W+1]=k.y,F[W+2]=k.z,F[W+3]=ie.x,F[W+4]=ie.y,F[W+5]=ie.z,H[W]=Y[0],H[W+1]=Y[1],H[W+2]=Y[2],H[W+3]=Y[0]*.15,H[W+4]=Y[1]*.15,H[W+5]=Y[2]*.15},NTR:P,tracerEnd(q){for(let k=q;k<P;k++){const ie=k*6;F[ie]===0&&F[ie+3]===0||F.fill(0,ie,ie+6)}O.attributes.position.needsUpdate=O.attributes.color.needsUpdate=!0},burn(q,k,ie,Y=0,W=0){let te=34*k*ie*s*3;for(;te>0;)(te>=1||Math.random()<te)&&(o.spawn([q.x+X(-.7,.7)*k,q.y+X(0,.4),q.z+X(-.7,.7)*k],[Y*.6+X(-.5,.5),X(2.5,5)*k,W*.6+X(-.5,.5)],X(.45,.9),X(.8,1.4)*k,X(.2,.5),[5,2.6,.8],[1.4,.2,.03],.9,-1,.5),Math.random()<.55&&a.spawn([q.x,q.y+1.2*k,q.z],[Y*.5+X(-.6,.6),X(2.5,4.5),W*.5+X(-.6,.6)],X(3,5.5),X(1.2,2)*k,X(4.5,8)*k,[.07,.065,.06],[.2,.2,.2],.5,-.3,.3)),te-=1},blackSmoke(q,k,ie,Y=0,W=0){Math.random()<14*k*ie*s&&a.spawn([q.x+X(-.5,.5),q.y,q.z+X(-.5,.5)],[Y*.5+X(-.4,.4),X(2,3.6),W*.5+X(-.4,.4)],X(4,6.5),X(1.5,2.5),X(7,12)*k,[.06,.06,.06],[.22,.22,.22],.5,-.2,.25)},whiteScreen(q,k){if(Math.random()<30*k*s*2){const ie=Math.random()*6.283,Y=X(6,26);a.spawn([q.x+Math.cos(ie)*Y,ee(q.x,q.z)+X(.5,3),q.z+Math.sin(ie)*Y],[X(-1,1),X(.3,1.2),X(-1,1)],X(6,9),X(8,12),X(18,28),[.92,.93,.95],[.85,.86,.88],.8,-.05,.2)}},rocketTrail(q,k,ie,Y=1){o.spawn([q.x,q.y,q.z],[-k.x*8+X(-1,1),-k.y*8+X(-1,1),-k.z*8+X(-1,1)],.12,.9*Y,.3,[8,5,2],[3,.6,.1],1);let W=60*ie;for(;W>0;)(W>=1||Math.random()<W)&&a.spawn([q.x,q.y,q.z],[X(-.4,.4),X(.2,.8),X(-.4,.4)],X(1.6,2.6),.5*Y,X(3,5)*Y,[.75,.74,.72],[.55,.55,.55],.55,-.15,.6),W-=1},glitter(q,k){for(let ie=0;ie<46*s;ie++){const Y=Math.random()*6.283,W=X(2,8);r.spawn([q.x,q.y,q.z],[Math.cos(Y)*W,X(3,11),Math.sin(Y)*W],X(.6,1.3),X(.25,.5),.05,[k[0]*6,k[1]*6,k[2]*6],[k[0]*2,k[1]*2,k[2]*2],1,6,1.2)}},number(q,k,ie=""){const Y=z[K];K=(K+1)%z.length,Y.t=0,Y.p.copy(q),Y.d.textContent=k,Y.d.className="dmg "+ie,Y.d.style.display="",Y.ox=X(-14,14)},update(q,k){o.update(q,k),r.update(q,k),a.update(q,k);for(const W of h){if(W.t>=W.d){W.s.visible&&(W.s.visible=!1);continue}W.t+=q;const te=Math.max(0,W.t/W.d),be=Math.max(.01,W.r*(.35+.9*Math.sqrt(te))),Ue=Di.smoothstep(W.s.position.distanceTo(t.position),be*.6,be*1.6);W.s.material.opacity=W.t<0?0:.8*Math.pow(Math.max(0,1-te),1.6)*Ue,W.s.scale.setScalar(be),W.s.material.color.setRGB(3.5,2.4-te*1.4,1.4-te*1.2)}for(const W of f){if(W.t>=W.d){W.m.visible&&(W.m.visible=!1);continue}W.t+=q;const te=W.t/W.d;W.m.scale.setScalar(W.r*(.2+te*1.4)),W.m.material.opacity=.55*(1-te)*(1-te)}L.intensity*=Math.exp(-q*9);for(let W=0;W<u;W++){if(S[W]>6)continue;S[W]+=q;const te=W*3,be=ee(x[te],x[te+2]);x[te+1]>be?p[te+1]-=9.8*q:(p[te+1]<-4&&Math.random()<.5&&Me.splash({x:x[te],z:x[te+2]},.6),p[te]*=.9,p[te+2]*=.9,p[te+1]=-.4,d[te]*=.9,d[te+1]*=.9),x[te]+=p[te]*q,x[te+1]+=p[te+1]*q,x[te+2]+=p[te+2]*q,m[te]+=d[te]*q,m[te+1]+=d[te+1]*q,m[te+2]+=d[te+2]*q;const Ue=M[W]*(S[W]>4.5?Math.max(0,1-(S[W]-4.5)/1.5):1);w.setFromEuler(E.set(m[te],m[te+1],m[te+2])),y.set(x[te],x[te+1],x[te+2]),b.setScalar(Math.max(1e-4,Ue)),A.compose(y,w,b),g.setMatrixAt(W,A),S[W]<1.2&&x[te+1]>be+.5&&Math.random()<.4&&a.spawn([x[te],x[te+1],x[te+2]],[0,.5,0],1.2,.6,2.2,[.1,.1,.1],[.3,.3,.3],.5)}g.instanceMatrix.needsUpdate=!0;const ie=innerWidth,Y=innerHeight;for(const W of z){if(W.t>1.1){W.d.style.display!=="none"&&(W.d.style.display="none");continue}if(W.t+=q,y.copy(W.p).project(t),y.z>1){W.d.style.display="none";continue}const te=(y.x*.5+.5)*ie+W.ox,be=(-y.y*.5+.5)*Y-W.t*46;W.d.style.transform=`translate(${te|0}px,${be|0}px) translate(-50%,-100%) scale(${(1+.4*Math.max(0,.15-W.t)/.15).toFixed(2)})`,W.d.style.opacity=Math.min(1,(1.1-W.t)*3).toFixed(2)}}};return Me}const TS=150,ES=3;let ic=[];function Of(i,e,t=!1,n=""){ic.push({el:i,d:e,khoa:t,mau:n})}function AS(){ic.sort((e,t)=>t.khoa-e.khoa||e.d-t.d);let i=0;for(const e of ic){const t=i<ES&&(e.khoa||e.d<TS);t&&i++,e.el._chu!==t&&(e.el._chu=t,e.el.classList.toggle("dot",!t)),e.mau&&e.el._mau!==e.mau&&(e.el._mau=e.mau,e.el.style.setProperty("--c",e.mau))}ic=[]}const mi=[{id:"thuong",ten:"Thường",col:"#c9d3e0",k:1,w:60},{id:"hiem",ten:"Hiếm",col:"#4fb3ff",k:1.5,w:27},{id:"quy",ten:"Quý",col:"#b46cff",k:2.1,w:10},{id:"ht",ten:"Huyền thoại",col:"#ffb300",k:3,w:3}],qp={troi:[60,27,10,3],haitac:[34,38,21,7],trum:[0,0,62,38]},Ol=i=>(Math.round(i*10)/10).toString().replace(".",","),Bn={giap:{ten:"Tấm giáp thép",loai:"nang-cap",w:9,desc:i=>`Giáp +${Ol(5*i)} %`,viet:"GIÁP"},"hoa-luc":{ten:"Đạn pháo cải tiến",loai:"nang-cap",w:9,desc:i=>`Hoả lực +${Ol(10*i)} %`,viet:"HL"},"dong-co":{ten:"Động cơ tăng áp",loai:"nang-cap",w:8,desc:i=>`Tốc độ +${Ol(6*i)} %`,viet:"ĐC"},"banh-lai":{ten:"Bánh lái thuỷ lực",loai:"nang-cap",w:7,desc:i=>`Lái +${Ol(12*i)} %`,viet:"LÁI"},"than-tau":{ten:"Gia cố thân tàu",loai:"nang-cap",w:8,desc:i=>`Thân tàu tối đa +${Math.round(20*i)}`,viet:"TT"},radar:{ten:"Radar cải tiến",loai:"nang-cap",w:3,desc:()=>"Radar hiện mọi thùng hàng và hải tặc ở xa",viet:"RD"},"sung-tieu-lien":{ten:"Súng tiểu liên chiến sĩ",loai:"vu-khi",w:6,desc:()=>"Ba chiến sĩ ở mũi tàu bắn · tầm 150 m",viet:"TL"},"sung-may":{ten:"Súng máy 12,7 mm",loai:"vu-khi",w:6,desc:()=>"Tháp súng mũi tàu · tầm 270 m · kèm 200 viên",viet:"12,7"},"phao-nuoc":{ten:"Pháo nước",loai:"vu-khi",w:4,desc:()=>"Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu",viet:"PN"},"ten-lua":{ten:"Tên lửa",loai:"vu-khi",w:6,desc:i=>`+${Math.round(3*i)} quả tên lửa tự dẫn · tầm 500 m`,viet:"TL"},"hop-dan":{ten:"Hộp đạn 12,7 mm",loai:"dan",w:8,desc:i=>`+${Math.round(150*i)} viên đạn súng máy`,viet:"ĐẠN"},"binh-chua-chay":{ten:"Bình chữa cháy",loai:"dung",w:7,desc:()=>"+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)",viet:"CC"},"bo-sua-chua":{ten:"Bộ sửa chữa",loai:"dung",w:8,desc:()=>"+1 bộ · hồi 40 thân tàu (phím X)",viet:"SC"},"man-khoi":{ten:"Lựu đạn khói",loai:"dung",w:5,desc:()=>"+1 quả · 8 giây màn khói, địch bắn trượt (phím V)",viet:"KHÓI"}},RS={"nang-cap":"Nâng cấp","vu-khi":"Vũ khí",dan:"Đạn dược",dung:"Đồ dùng","hang-lau":"Tang vật hàng lậu"},kf={},mr=new Map,Cm=[];function Bf(i){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,54,6,64,64,64);n.addColorStop(0,"#1d3a6b"),n.addColorStop(1,"#081428"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="rgba(242,183,5,.85)",t.lineWidth=4,t.beginPath(),t.arc(64,64,46,0,7),t.stroke();const s=Bn[i]||{viet:i==="co-hai-tac"?"☠":"?"};return s.ve?(s.ve(t,16,16,96),e.toDataURL()):(t.fillStyle="#ffd54a",t.font='900 30px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(s.viet,64,66),e.toDataURL())}function Pm(i){const e=kf[i]||={img:null,ok:!1,tries:0,ph:Bf(i)},t=new Image;t.onload=()=>{e.img=t,e.ok=!0;for(const n of mr.get(i)||[])n.style.backgroundImage=`url("${t.src}")`;Cm.forEach(n=>n(i))},t.onerror=()=>{++e.tries<40&&setTimeout(()=>Pm(i),12e3)},t.src=`./vat-pham/${i}.webp`+(e.tries?`?r=${Date.now()}`:"")}[...Object.keys(Bn),"co-hai-tac"].forEach(Pm);const CS=i=>{const e=kf[i];return e&&e.ok?e.img.src:e?e.ph:Bf(i)};function xr(i,e){i._ico&&mr.get(i._ico)&&mr.get(i._ico).delete(i),i._ico=e,mr.has(e)||mr.set(e,new Set),mr.get(e).add(i),i.style.backgroundImage=`url("${CS(e)}")`}function $p(i,e,t){t=t||document.createElement("canvas"),t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256);const s=mi[e].col,o=kf[i],r=n.createRadialGradient(128,128,70,128,128,127);if(r.addColorStop(0,s+"cc"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(0,0,256,256),n.fillStyle="#071226",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.save(),n.beginPath(),n.arc(128,128,90,0,7),n.clip(),o&&o.ok)n.drawImage(o.img,38,38,180,180);else if(Bn[i]&&Bn[i].ve)Bn[i].ve(n,48,48,160);else{const c=new Image;c.src=o?o.ph:Bf(i),c.complete?n.drawImage(c,38,38,180,180):(n.fillStyle="#ffd54a",n.font="900 44px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((Bn[i]||{}).viet||"?",128,130))}const a=n.createLinearGradient(0,38,0,218);a.addColorStop(0,"rgba(255,255,255,.18)"),a.addColorStop(.45,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.restore();const l=n.createLinearGradient(0,30,0,226);l.addColorStop(0,"#ffffff"),l.addColorStop(.25,s),l.addColorStop(.8,s),l.addColorStop(1,"#202838"),n.strokeStyle=l,n.lineWidth=12,n.beginPath(),n.arc(128,128,98,0,7),n.stroke(),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=2,n.beginPath(),n.arc(128,128,91,0,7),n.stroke();for(let c=0;c<=e;c++){const h=128+(c-e/2)*20,f=226;n.fillStyle=s,n.strokeStyle="#071226",n.lineWidth=3,n.beginPath();for(let u=0;u<10;u++){const v=u%2?4:9,g=-Math.PI/2+u*Math.PI/5;n.lineTo(h+Math.cos(g)*v,f+Math.sin(g)*v)}n.closePath(),n.stroke(),n.fill()}return t}function PS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=["#8a5a30","#7a4e28","#956436","#6e4422"];for(let r=0;r<6;r++)t.fillStyle=n[r%4],t.fillRect(r*256/6,0,256/6,256);for(let r=0;r<500;r++){t.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"190,140,90"},${(.08+Math.random()*.14).toFixed(2)})`,t.lineWidth=1;const a=Math.random()*256;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(Math.random()-.5)*8,256*.3,a+(Math.random()-.5)*8,256*.7,a+(Math.random()-.5)*6,256),t.stroke()}for(let r=0;r<=6;r++)t.fillStyle="rgba(20,10,4,.75)",t.fillRect(r*256/6-2,0,4,256);t.fillStyle="rgba(30,20,10,.85)";for(let r=0;r<6;r++)for(const a of[18,238])t.beginPath(),t.arc(r*256/6+256/12,a,3.5,0,7),t.fill();const s=t.createLinearGradient(0,256*.6,0,256);s.addColorStop(0,"rgba(20,30,20,0)"),s.addColorStop(1,"rgba(30,45,25,.55)"),t.fillStyle=s,t.fillRect(0,0,256,256),t.fillStyle="rgba(235,230,215,.85)",t.font='900 34px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.globalAlpha=.75,t.fillText("HÀNG CỨU HỘ",256/2,256/2-14),t.font='800 22px "Be Vietnam Pro", Arial',t.fillText("▲ ▲ ▲",256/2,256/2+22),t.restore();const o=new gn(e);return o.colorSpace=kt,o.anisotropy=8,o}function LS(i){const{scene:e,camera:t,ship:n,game:s}=i,o=PS(),r={wood:new Ce({map:o,bumpMap:o,bumpScale:1.2,roughness:.82}),iron:new Ce({color:2830133,roughness:.42,metalness:.8}),rust:new Ce({color:6963238,roughness:.7,metalness:.4}),float:new Xt({color:16734740,roughness:.38,clearcoat:.7,clearcoatRoughness:.2}),tape:new Ce({color:15921902,roughness:.3,emissive:16777215,emissiveIntensity:.12}),rope:new Ce({color:13220234,roughness:.95})},a={crate:new Ot(1.6,1.1,1.1),band:new Ot(.1,1.16,1.16),edge:new Ot(1.66,.08,.08),float:new Ii(.27,1.3,6,16),tape:new un(.28,.28,.09,16),rope:new Gs(.62,.025,6,20),beam:(()=>{const O=new un(1,1,80,20,1,!0);return O.translate(0,40,0),O})(),halo:new Mi(1,1),ring:new Gs(1.75,.05,8,56),lamp:new mn(.12,10,8)},l=(O,U)=>new en({uniforms:{uCol:{value:new Fe(O)},uA:{value:U},uT:{value:0}},vertexShader:`varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,transparent:!0,depthWrite:!1,blending:Pi,side:vn,fog:!1}),c=(()=>{const O=document.createElement("canvas");O.width=O.height=128;const U=O.getContext("2d"),V=U.createRadialGradient(64,64,0,64,64,64);return V.addColorStop(0,"rgba(255,255,255,.55)"),V.addColorStop(.35,"rgba(255,255,255,.15)"),V.addColorStop(.72,"rgba(255,255,255,.75)"),V.addColorStop(.8,"rgba(255,255,255,.2)"),V.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=V,U.fillRect(0,0,128,128),new gn(O)})(),h={},f=(O,U)=>{const V=O+"|"+U;if(h[V])return h[V].tex;const z=$p(O,U),K=new gn(z);return K.colorSpace=kt,K.anisotropy=4,h[V]={c:z,tex:K,id:O,ri:U},K};Cm.push(O=>{for(const U of Object.values(h))U.id===O&&($p(U.id,U.ri,U.c),U.tex.needsUpdate=!0)});const u=[];let v=0,g=!1;const x=(O,U)=>O+Math.random()*(U-O),p=O=>{const U=qp[O]||qp.troi;let V=Math.random()*U.reduce((z,K)=>z+K,0);for(let z=0;z<4;z++)if(V-=U[z],V<0)return z;return 0},m=()=>{const O=Object.keys(Bn).filter(z=>i.itemOk(z));let U=0;for(const z of O)U+=Bn[z].w;let V=Math.random()*U;for(const z of O)if(V-=Bn[z].w,V<0)return z;return O[0]};function d(O,U,V,z,K="troi"){v++,V||(V=!g&&v>=6&&i.itemOk("sung-may")?"sung-may":m()),V==="sung-may"&&(g=!0),z===void 0&&(z=p(K));const X=new Fe(mi[z].col),ee=new mt,Me=new mt,q=new mt;ee.add(Me,q),ee.position.set(O,0,U),e.add(ee);const k=R=>(R.castShadow=!0,R.receiveShadow=!0,R),ie=k(new ce(a.crate,r.wood));ie.position.y=.42,Me.add(ie);for(const R of[-.55,.55]){const le=k(new ce(a.band,r.iron));le.position.set(R,.42,0),Me.add(le)}for(const[R,le]of[[.97,.55],[.97,-.55],[-.13,.55],[-.13,-.55]]){const se=new ce(a.edge,r.rust);se.position.set(0,R,le),Me.add(se)}for(const R of[-1,1]){const le=k(new ce(a.float,r.float));le.rotation.z=Math.PI/2,le.position.set(0,.02,R*.82),Me.add(le);for(const se of[-.42,.42]){const re=new ce(a.tape,r.tape);re.rotation.z=Math.PI/2,re.position.set(se,.02,R*.82),Me.add(re)}for(const se of[-.2,.2]){const re=new ce(a.rope,r.rope);re.position.set(se,.25,R*.5),re.scale.set(1,1.1,.75),Me.add(re)}}const Y=new ce(a.lamp,new Tn({color:X.clone().multiplyScalar(4)}));Y.position.set(0,1.04,0),Me.add(Y),Me.scale.setScalar(1.45);const W=new ce(a.beam,l(X,.55));W.scale.set(1.5,1,1.5);const te=new ce(a.beam,l(X.clone().lerp(new Fe(1,1,1),.45),.9));te.scale.set(.38,1,.38);const be=new ce(a.halo,new Tn({map:c,color:X,transparent:!0,opacity:.8,depthWrite:!1,blending:Pi,fog:!1}));be.rotation.x=-Math.PI/2,be.scale.setScalar(10);const Ue=new Pc(new $a({map:f(V,z),transparent:!0,depthWrite:!1,fog:!1}));Ue.scale.setScalar(3.6),Ue.position.y=5.2,Ue.renderOrder=6;const rt=new ce(a.ring,new Tn({color:X.clone().multiplyScalar(2.2),transparent:!0,opacity:.85,fog:!1}));rt.position.y=5.2;const ye=rt.clone();ye.scale.setScalar(.86),W.renderOrder=te.renderOrder=2,q.add(W,te,be,Ue,rt,ye);const Q={root:ee,body:Me,fxg:q,b1:W,b2:te,halo:be,badge:Ue,ring:rt,ring2:ye,id:V,ri:z,col:X,spin:x(0,6),drift:x(-.3,.3),pull:0,picked:!1,t:0,src:K};return u.push(Q),Q}function S(){for(let O=0;O<30;O++){const U=Math.random()<.65,V=n.head+(U?x(-1.6,1.6):x(0,6.283)),z=x(180,700),K=n.pos.x+Math.cos(V)*z,X=n.pos.z-Math.sin(V)*z;if(!(i.avoid(K,X)||u.some(ee=>Math.hypot(ee.root.position.x-K,ee.root.position.z-X)<120)))return d(K,X)}return null}function M(){const O=Math.cos(n.head),U=-Math.sin(n.head),V=-U,z=O;[["sung-tieu-lien",135,14],["binh-chua-chay",190,-26],["giap",248,8]].forEach(([K,X,ee],Me)=>d(n.pos.x+O*X+V*ee,n.pos.z+U*X+z*ee,K,Me===2?1:0))}const N=document.getElementById("marks"),A=[],w=new C,E=document.createElement("div");E.id="vpCard",E.innerHTML='<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>',document.body.appendChild(E);const b=[];let y=0,L=!1;function P(O,U,V){b.push({id:O,ri:U,txt:V})}function F(){const O=b.shift();if(!O)return;const U=mi[O.ri],V=Bn[O.id];E.style.setProperty("--rc",U.col),xr(E.querySelector(".vpi"),O.id),E.querySelector("i").textContent=`${U.ten} · ${RS[V.loai]}`,E.querySelector("b").textContent=V.ten,E.querySelector("span").textContent=O.txt,E.classList.remove("in"),E.offsetWidth,E.classList.add("in"),L=!0,y=0}return{crates:u,drop:d,chapterOne:M,showCard:P,RAR:mi,ITEMS:Bn,dropFrom(O,U,V){if(V==="trum")for(let z=0;z<3;z++){const K=z*2.1;d(O+Math.cos(K)*16,U+Math.sin(K)*16,void 0,void 0,"trum")}else d(O,U,void 0,void 0,"haitac")},update(O,U){s.started&&u.filter(X=>X.src==="troi").length<6&&S();for(let X=u.length-1;X>=0;X--){const ee=u[X],Me=ee.root.position;ee.t+=O;const q=n.pos.x-Me.x,k=n.pos.z-Me.z,ie=Math.hypot(q,k);if(ie>1400&&!ee.picked){e.remove(ee.root),u.splice(X,1);continue}const Y=Math.cos(n.head),W=-Math.sin(n.head),te=Math.max(-9,Math.min(9,-(q*Y+k*W))),be=n.pos.x+Y*te,Ue=n.pos.z+W*te,rt=Math.hypot(be-Me.x,Ue-Me.z);if(!ee.picked&&s.started&&i.canPick()&&rt<26){ee.pull=Math.min(ee.pull+O*30,34);const re=ee.pull*O/Math.max(rt,.01);if(Me.x+=(be-Me.x)*Math.min(1,re),Me.z+=(Ue-Me.z)*Math.min(1,re),rt<10){ee.picked=!0,ee.t=0;const he=i.onPickup(ee.id,ee.ri,mi[ee.ri].k)||Bn[ee.id].desc(mi[ee.ri].k);P(ee.id,ee.ri,he),i.sfx("nhat",ee.ri),i.fx.glitter({x:Me.x,y:2.5,z:Me.z},[ee.col.r,ee.col.g,ee.col.b])}}if(ee.picked){const re=Math.min(1,ee.t/.45);ee.root.scale.setScalar(Math.max(.01,1-re)),Me.y+=O*9,re>=1&&(e.remove(ee.root),u.splice(X,1));continue}Me.x+=Math.cos(ee.drift)*.25*O,Me.z+=Math.sin(ee.drift)*.25*O;const ye=i.waveH(Me.x,Me.z);Me.y=ye-.25,ee.body.rotation.set((i.waveH(Me.x,Me.z+1.2)-i.waveH(Me.x,Me.z-1.2))*.5,ee.spin+U*.05,-(i.waveH(Me.x+1.2,Me.z)-i.waveH(Me.x-1.2,Me.z))*.5),ee.badge.position.y=5.2+Math.sin(U*1.6+ee.spin)*.35,ee.ring.position.y=ee.ring2.position.y=ee.badge.position.y,ee.ring.rotation.set(Math.PI/2+Math.sin(U*.9+ee.spin)*.25,U*1.6,0),ee.ring2.rotation.set(U*1.3,Math.PI/2,U*.7),ee.halo.position.y=.33;const Q=.5+.5*Math.sin(U*2.4+ee.spin);ee.halo.scale.setScalar(9+Q*2.5),ee.halo.material.opacity=.55+.35*Q;const R=Math.min(1,Math.max(0,(ie-60)/600)),le=Math.max(1.2+R*3,ie*.011),se=Math.max(.32+R*.8,ie*.0035);ee.b1.scale.set(le,1,le),ee.b2.scale.set(se,1,se),ee.b1.material.uniforms.uT.value=ee.b2.material.uniforms.uT.value=U+ee.spin,ee.badge.scale.setScalar(3.6+R*4)}const V=innerWidth,z=innerHeight;let K=0;for(const X of u){if(X.picked)continue;const ee=X.root.position,Me=Math.hypot(ee.x-n.pos.x,ee.z-n.pos.z);if(Me>380||(w.set(ee.x,ee.y+8.4,ee.z).project(t),w.z>1||Math.abs(w.x)>1||Math.abs(w.y)>1))continue;let q=A[K];q||(q=document.createElement("div"),q.className="mk vpk",N.appendChild(q),A.push(q)),K++;const k=`${Bn[X.id].ten} · ${Math.round(Me)} m`;q._t!==k&&(q._t=k,q.textContent=k),q.style.borderLeftColor=mi[X.ri].col,q.style.color=X.ri?mi[X.ri].col:"",q.style.display="",q.style.transform=`translate(${(w.x*.5+.5)*V|0}px,${(-w.y*.5+.5)*z|0}px) translate(-50%,-100%)`,Of(q,Me,!1,mi[X.ri].col)}for(let X=K;X<A.length;X++)A[X].style.display="none";L?(y+=O,y>2.9&&(E.classList.remove("in"),L=!1,y=0)):b.length&&(y+=O,y>.35&&F())},radar(O,U,V,z,K){for(const X of u){if(X.picked)continue;const ee=X.root.position,Me=Math.hypot(ee.x-n.pos.x,ee.z-n.pos.z);if(!K&&Me>450)continue;let[q,k]=U(ee.x,ee.z);const ie=Math.hypot(q-V,k-V)>V-6;if(ie){if(!K)continue;const Y=Math.atan2(k-V,q-V);q=V+Math.cos(Y)*(V-6),k=V+Math.sin(Y)*(V-6)}O.fillStyle=mi[X.ri].col,O.globalAlpha=ie?.6:.95,O.beginPath(),O.moveTo(q,k-4),O.lineTo(q+3.5,k),O.lineTo(q,k+4),O.lineTo(q-3.5,k),O.fill()}O.globalAlpha=1},map(O,U){for(const V of u){if(V.picked)continue;const[z,K]=U(V.root.position.x,V.root.position.z);O.fillStyle=mi[V.ri].col,O.beginPath(),O.moveTo(z,K-6),O.lineTo(z+5,K),O.lineTo(z,K+6),O.lineTo(z-5,K),O.fill()}},objects:()=>u.map(O=>O.fxg)}}const ha=new C;function ki(i,e,t,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;ha.copy(e),ha[n]=0,ha.normalize();const c=.5*r/(r+a),h=1-ha.angleTo(i)/l;return Math.sign(ha[t])===1?h*c:a/(r+a)+c+c*(1-h)}class IS extends Ot{constructor(e=1,t=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,v=h.length/6,g=new C,x=.5/s;for(let p=0,m=0;p<h.length;p+=3,m+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*o,h[p+1]=c.y*Math.sign(a.y)+l.y*o,h[p+2]=c.z*Math.sign(a.z)+l.z*o,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/v)){case 0:g.set(1,0,0),u[m+0]=ki(g,l,"z","y",o,n),u[m+1]=1-ki(g,l,"y","z",o,t);break;case 1:g.set(-1,0,0),u[m+0]=1-ki(g,l,"z","y",o,n),u[m+1]=1-ki(g,l,"y","z",o,t);break;case 2:g.set(0,1,0),u[m+0]=1-ki(g,l,"x","z",o,e),u[m+1]=ki(g,l,"z","x",o,n);break;case 3:g.set(0,-1,0),u[m+0]=1-ki(g,l,"x","z",o,e),u[m+1]=1-ki(g,l,"z","x",o,n);break;case 4:g.set(0,0,1),u[m+0]=1-ki(g,l,"x","y",o,e),u[m+1]=1-ki(g,l,"y","x",o,t);break;case 5:g.set(0,0,-1),u[m+0]=ki(g,l,"x","y",o,e),u[m+1]=1-ki(g,l,"y","x",o,t);break}}}function Lm(i,e,t,n,s="#f1ece0"){i.save(),i.translate(e,t),i.scale(n/100,n/100),i.fillStyle=s,i.strokeStyle=s,i.lineCap="round",i.lineWidth=14;for(const o of[.7,-.7]){i.save(),i.rotate(o),i.beginPath(),i.moveTo(-62,0),i.lineTo(62,0),i.stroke();for(const r of[-62,62])i.beginPath(),i.arc(r,-7,9,0,7),i.arc(r,7,9,0,7),i.fill();i.restore()}i.beginPath(),i.ellipse(0,-14,36,34,0,0,7),i.fill(),i.fillRect(-20,6,40,26),i.fillStyle="#121316",i.beginPath(),i.ellipse(-14,-14,10,11,0,0,7),i.ellipse(14,-14,10,11,0,0,7),i.fill(),i.beginPath(),i.moveTo(0,-2),i.lineTo(-5,8),i.lineTo(5,8),i.fill();for(let o=-2;o<=2;o++)i.fillRect(o*7-1.5,20,3,12);i.restore()}const Bh={};function DS(i){if(Bh[i])return Bh[i];const e=1024,t=256,n=document.createElement("canvas");n.width=e,n.height=t;const s=n.getContext("2d"),o=t*.62;s.fillStyle="#262a30",s.fillRect(0,0,e,t);for(let a=0;a<e;a+=58)s.fillStyle="rgba(255,255,255,.035)",s.fillRect(a,0,2,o);for(let a=40;a<o;a+=52)s.fillStyle="rgba(0,0,0,.35)",s.fillRect(0,a,e,2);for(let a=0;a<70;a++){const l=Math.random()*e,c=20+Math.random()*80,h=s.createLinearGradient(0,22,0,22+c);h.addColorStop(0,`rgba(140,60,30,${(.25+Math.random()*.3).toFixed(2)})`),h.addColorStop(1,"rgba(140,60,30,0)"),s.fillStyle=h,s.fillRect(l,22,1+Math.random()*3,c)}s.fillStyle="#9d0f16",s.fillRect(0,0,e,16),s.fillStyle="#c4141d",s.fillRect(0,30,e,12),s.fillStyle="#5a0a0e",s.fillRect(0,o-6,e,6),s.fillStyle="#0b0c0e",s.fillRect(0,o,e,t),s.fillStyle="#e8e2d2",s.beginPath();for(let a=0;a<6;a++){const l=e*.8+a*30;s.moveTo(l,48),s.lineTo(l+15,48),s.lineTo(l+7.5,74-a*2.5)}if(s.fill(),Lm(s,e*.89,112,90),i==="me"){s.fillStyle="#d61a22",s.font='900 54px "Be Vietnam Pro", Arial, sans-serif',s.textBaseline="middle",s.fillText("HẮC LONG",e*.34,96),s.strokeStyle="#d61a22",s.lineWidth=6,s.beginPath();for(let a=e*.12;a<e*.7;a+=4)s.lineTo(a,140+Math.sin(a*.03)*10);s.stroke()}for(let a=0;a<400;a++)s.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${(.015+Math.random()*.03).toFixed(3)})`,s.fillRect(Math.random()*e,Math.random()*t,3+Math.random()*25,2+Math.random()*8);const r=new gn(n);return r.colorSpace=kt,r.anisotropy=8,Bh[i]=r}let Hh=null;function NS(){if(Hh)return Hh;const i=document.createElement("canvas");i.width=256,i.height=170;const e=i.getContext("2d");e.fillStyle="#0c0c0e",e.fillRect(0,0,256,170);for(let n=0;n<200;n++)e.fillStyle=`rgba(255,255,255,${(Math.random()*.03).toFixed(3)})`,e.fillRect(Math.random()*256,Math.random()*170,2+Math.random()*12,1+Math.random()*3);Lm(e,128,88,88),e.fillStyle="#b3121b",e.fillRect(0,0,256,8),e.fillRect(0,162,256,8);const t=new gn(i);return t.colorSpace=kt,Hh=t}const pt={dark:new Ce({color:3488321,roughness:.5,metalness:.3}),deck:new Ce({color:2894375,roughness:.9}),red:new Ce({color:11735579,roughness:.45,metalness:.2}),gun:new Ce({color:987154,roughness:.35,metalness:.85}),rust:new Ce({color:5911072,roughness:.8,metalness:.3}),win:new Ce({color:789776,emissive:16726554,emissiveIntensity:.35,roughness:.08,metalness:.6}),raft:new Ce({color:15328472,roughness:.55}),tarp:new Ce({color:3817258,roughness:.95}),lamp:new Tn({color:new Fe(16722458).multiplyScalar(5)}),tube:new Ce({color:2303274,roughness:.7,metalness:.05}),steel:new Ce({color:10133670,roughness:.3,metalness:.9}),cloth:new Ce({color:2369067,roughness:.95}),skin:new Ce({color:10119754,roughness:.8}),band:new Ce({color:10687002,roughness:.8})};function Ds(i,e,t,n,s){const o=new mt;o.position.set(e,t,n),o.rotation.y=s;const r=new ce(new Ii(.2,.62,4,10),pt.cloth);r.position.y=.95,r.castShadow=!0,o.add(r);for(const h of[-1,1]){const f=new ce(new Ii(.085,.5,3,8),pt.cloth);f.position.set(0,.3,h*.11),o.add(f)}const a=new ce(new mn(.15,14,10),pt.skin);a.position.y=1.55,o.add(a);const l=new ce(new mn(.158,14,8,0,Math.PI*2,0,Math.PI*.5),pt.band);l.position.y=1.57,o.add(l);const c=new ce(new Ot(.75,.08,.06),pt.gun);return c.position.set(.3,1.08,.16),c.rotation.z=.35,o.add(c),i.add(o),o}function US(i,e){const t=new mt;t.rotation.order="YXZ";const n=P=>i.shadowy(P),s=(P,F,H,O,U=t)=>(P.position.set(F,H,O),U.add(P),P),o=(P,F,H,O)=>new ce(new Ot(P,F,H),O),r=(P,F,H,O,U=12)=>new ce(new un(P,F,H,U),O),a=(P,F,H,O,U=.14)=>new ce(new IS(P,F,H,3,Math.min(U,P/2-.01,F/2-.01,H/2-.01)),O),l=(P,F,H,O,U=t)=>{const V=new C().subVectors(F,P),z=r(H,H,V.length(),O,8);return z.position.copy(P).addScaledVector(V,.5),z.quaternion.setFromUnitVectors(new C(0,1,0),V.normalize()),U.add(z),z},c=e==="xuong"?12:e==="vutrang"?20:36,h=e==="xuong"?3.4:e==="vutrang"?5.2:8.6,f=n(i.vesselHull(c,h,new Ce({map:DS(e),roughness:.5,metalness:.35}),e==="xuong"?.5:.8));e==="xuong"&&(f.scale.y=.7),e==="me"&&(f.scale.y=1.35),t.add(f);const u=e==="xuong"?.92:e==="vutrang"?1.4:1.95;s(o(c*.9,.06,h*.84,pt.deck),0,u,0);const v=[],g=[],x=(P,F,H=1)=>{const O=new mt;s(O,P,F,0),n(s(r(.35*H,.45*H,.5*H,pt.dark),0,.25*H,0,O));const U=n(s(o(.12*H,.75*H,1.2*H,pt.red),.45*H,.75*H,0,O));U.rotation.z=-.15;for(const V of[-.14,.14]){const z=s(r(.05*H,.06*H,1.8*H,pt.gun,8),1.1*H,.72*H,V*H,O);z.rotation.z=Math.PI/2}return n(s(o(.6*H,.35*H,.5*H,pt.gun),.1*H,.7*H,0,O)),v.push({yaw:O,muzzle:new C(2*H,.72*H,0)}),O},p=(P,F,H,O)=>{const U=new mt;s(U,P,F,H),U.rotation.z=.35,n(s(o(1.4,.7,.9,pt.dark),0,0,0,U));for(let V=0;V<O;V++)s(r(.11,.11,.05,pt.red,10),.71,(V%2-.5)*.3,(Math.floor(V/2)-(Math.ceil(O/2)-1)/2)*.28,U).rotation.z=Math.PI/2;g.push(new C(P+.8,F+.4,H))};let m=0,d=4,S=null;if(e==="xuong"){const P=-c*.12;n(s(a(1.5,.95,1.5,pt.dark,.18),P,u+.48,0));const F=s(a(.06,.62,1.4,pt.win,.02),P+.86,u+1.15,0);F.rotation.z=-.55,s(a(.9,.5,1.3,pt.red,.1),P-1,u+.25,0);const H=u+2.35;for(const[O,U]of[[P+.7,.75],[P+.7,-.75],[P-1.3,.75],[P-1.3,-.75]])n(l(new C(O,u+.05,U),new C(O-.1,H,U*.92),.045,pt.steel));n(s(a(2.4,.1,1.85,pt.red,.05),P-.35,H+.04,0));for(const O of[-.45,.45])s(new ce(new mn(.09,8,6),pt.lamp),P+.85,H-.05,O).userData.lamp=!0;for(const O of[-1,1]){const U=[];for(let z=0;z<=10;z++){const K=z/10,X=-c/2+.3+K*(c*.86);U.push(new C(X,u-.05+K*K*.35,O*(h/2-.05)*(1-Math.pow(K,3)*.75)))}const V=new Ni(new Yi(U),40,.3,10,!1);n(s(new ce(V,pt.tube),0,0,0)),s(new ce(new Ni(new Yi(U.map(z=>z.clone().add(new C(0,.02,O*.29)))),40,.035,6,!1),pt.red),0,0,0)}for(const O of[-.7,0,.7])n(s(a(.62,.9,.46,pt.gun,.2),-c/2-.25,u+.3,O)),s(a(.5,.12,.48,pt.red,.05),-c/2-.25,u+.55,O),s(o(.16,1,.1,pt.gun),-c/2-.2,u-.6,O);x(c*.26,u,.85),s(a(1.4,.55,1.2,pt.tarp,.12),P-2.6,u+.28,0),Ds(t,P-.6,u,.35,0),Ds(t,c*.16,u,-.7,.4),m=P-1.35,d=2.6}else if(e==="vutrang"){const P=-c*.12;n(s(a(5.2,1.9,h*.78,pt.dark,.2),P,u+.95,0)),n(s(a(3.2,1.3,h*.62,pt.dark,.2),P+.4,u+2.55,0)),s(o(.05,.5,h*.55,pt.win),P+2.02,u+2.65,0);for(const F of[-1,1])s(o(2.4,.4,.05,pt.win),P+.4,u+2.65,F*(h*.31+.03));s(a(5.4,.18,h*.8,pt.red,.08),P,u+1.95,0),s(a(3.5,.12,h*.66,pt.red,.05),P+.4,u+3.25,0);for(const F of[-1,1])for(let H=0;H<5;H++){const O=P+2.8+H*1.55,U=F*h*(.4-H*.018);l(new C(O,u,U),new C(O,u+.9,U),.03,pt.steel)}for(const F of[-1,1])l(new C(P+2.8,u+.9,F*h*.4),new C(P+2.8+6.2,u+.9,F*h*.328),.035,pt.steel);Ds(t,P+3.4,u,1.3,-.3),Ds(t,P-2.9,u,-1.2,Math.PI),Ds(t,P+.4,u+1.9,1.85,.6),x(c*.3,u,1.05),p(P-1.6,u+2.1,0,6),n(s(r(.38,.45,1.6,pt.gun,12),P-2,u+3.6,0)),m=P+.4,d=6.5}else{const P=-c*.16;n(s(a(11,2.6,h*.8,pt.dark,.25),P,u+1.3,0)),n(s(a(7,2.2,h*.66,pt.dark,.25),P+.8,u+3.7,0)),n(s(a(4.2,1.7,h*.52,pt.dark,.22),P+1.4,u+5.65,0));for(const[U,V,z]of[[11.2,u+2.65,.8],[7.2,u+4.85,.66],[4.4,u+6.55,.52]])s(a(U,.2,h*z+.05,pt.red,.08),P+(U>10?0:U>6?.8:1.4),V,0);for(const U of[-1,1])for(let V=0;V<7;V++){const z=P+5.8+V*1.7;l(new C(z,u,U*h*.42),new C(z,u+1,U*h*.42*(1-V*.05)),.035,pt.steel)}for(const U of[-1,1])l(new C(P+5.8,u+1,U*h*.42),new C(P+5.8+10.2,u+1,U*h*.42*.7),.04,pt.steel);for(const[U,V,z,K]of[[11,u+2.75,.8,0],[7,u+4.95,.66,.8]])for(const X of[-1,1]){const ee=X*(h*z/2-.12),Me=P+K-U/2+.2,q=P+K+U/2-.2;l(new C(Me,V+.75,ee),new C(q,V+.75,ee),.03,pt.steel);for(let k=Me;k<=q+.01;k+=(q-Me)/6)l(new C(k,V,ee),new C(k,V+.75,ee),.025,pt.steel)}for(const U of[-1,1])for(const V of[P-2.2,P-.6]){const z=n(s(new ce(new Ii(.32,.9,4,12),pt.raft),V,u+3.15,U*(h*.4-.35)));z.rotation.z=Math.PI/2}for(const U of[-1,1]){const V=s(r(.22,.16,.36,pt.gun,12),P+3.4,u+6.75,U*.9);V.rotation.z=Math.PI/2,s(new ce(new Dc(.18,12),pt.lamp),P+3.59,u+6.75,U*.9).rotation.y=Math.PI/2}const F=P+.1,H=u+6.5;for(const[U,V]of[[[F-.6,H,-.9],[F,H+3.2,0]],[[F-.6,H,.9],[F,H+3.2,0]],[[F+.7,H,0],[F,H+3.2,0]]])n(l(new C(...U),new C(...V),.06,pt.steel));const O=s(new mt,F,H+3.35,0);S=O,n(s(a(.25,.2,3.2,pt.dark,.06),0,0,0,O)),s(r(.18,.22,.3,pt.gun,10),F,H+3.15,0),Ds(t,P+7,u,2.2,.3),Ds(t,P+9.5,u,-2,-.2),Ds(t,P-6.5,u,1.8,Math.PI),Ds(t,P+.8,u+2.6,-3.1,.8),s(o(.06,.6,h*.45,pt.win),P+3.52,u+5.8,0);for(const U of[-1,1]){for(let V=0;V<4;V++)s(o(1,.45,.05,pt.win),P-4+V*2.6,u+1.6,U*(h*.4+.03));s(o(5,.45,.05,pt.win),P+.8,u+3.9,U*(h*.33+.03))}x(c*.3,u,1.4),x(P-3.2,u+2.6,1.2),p(P+4.2,u+2.95,-1.4,6),p(P+4.2,u+2.95,1.4,6),p(P-5,u+2.95,0,8);for(const U of[-1.4,1.4])n(s(r(.6,.7,2.6,pt.gun,14),P-1.5,u+6,U));for(let U=0;U<3;U++)s(o(2.4,1,1.6,pt.tarp),c*.06+U*2.6,u+.5,(U%2-.5)*2.2);m=P+1.4,d=11}const M=e==="xuong"?u+2.4:e==="vutrang"?u+3.3:u+6.6;n(s(r(.05,.08,d,pt.gun,8),m,M+d/2,0));const N=e==="me"?4.2:e==="vutrang"?2.6:1.8,A=N*.66,w=new Mi(N,A,16,8);w.translate(-N/2,-A/2,0);const E=s(new ce(w,new Ce({map:NS(),side:vn,roughness:.8})),m-.05,M+d,0),b={geo:w,base:w.attributes.position.array.slice(),mesh:E,radar:S};for(const[P,F]of[[m,M+d+.15],[c*.42,u+.4]]){const H=s(new ce(new mn(.12,8,6),pt.lamp),P,F,0);H.userData.lamp=!0}return{g:t,L:c,B:h,guns:v,pods:g,flag:b,hp:e==="xuong"?90:e==="vutrang"?220:1400,vmax:e==="xuong"?14:e==="vutrang"?9.5:7}}function FS(i,e,t){const n=i.geo.attributes.position,s=i.base;for(let o=0;o<n.count;o++){const r=s[o*3],a=s[o*3+1],l=-r;n.setZ(o,Math.sin(l*3.4-e*8*t+a*1.3)*.14*l)}n.needsUpdate=!0,i.geo.computeVertexNormals(),i.radar&&(i.radar.rotation.y=e*2.4)}const zS={than:{ten:"Tàu chở than lậu",loot:"than"},go:{ten:"Tàu chở gỗ lậu",loot:"go"},xang:{ten:"Tàu chở xăng dầu lậu",loot:"xang"},thuoc:{ten:"Tàu chở thuốc lá lậu",loot:"thuoc"},dientu:{ten:"Xuồng chở hàng điện tử lậu",loot:"dientu"}},ts=Math.random,ii=(i,e={})=>new Ce({color:i,roughness:.75,...e}),Qt={rust:null,cabin:ii(14275780,{roughness:.8}),dark:ii(2237995,{roughness:.6,metalness:.3}),win:ii(1120288,{roughness:.15,metalness:.4}),coal:ii(1315860,{roughness:.95,flatShading:!0}),log:ii(6964262,{roughness:.9}),logEnd:ii(12093274,{roughness:.85}),drumB:ii(2051994,{roughness:.45,metalness:.5}),drumR:ii(11019806,{roughness:.45,metalness:.5}),carton:ii(12162408,{roughness:.9}),tape:ii(14468250,{roughness:.8}),tarp:ii(3104655,{roughness:.95}),wrap:new Xt({color:10465988,roughness:.25,clearcoat:1,transparent:!0,opacity:.85}),green:ii(3103302,{roughness:.7}),white:ii(15263970,{roughness:.6}),net:ii(4026170,{roughness:1}),bulb:new Tn({color:new Fe(16773824).multiplyScalar(2.5)}),flag:ii(10133928,{side:vn,roughness:.85})};function OS(){const i=document.createElement("canvas");i.width=300,i.height=200;const e=i.getContext("2d");e.fillStyle="#de2910",e.fillRect(0,0,300,200),e.fillStyle="#ffde00",e.translate(300,0),e.scale(-1,1);const t=(s,o,r,a)=>{e.beginPath();for(let l=0;l<10;l++){const c=a+l*Math.PI/5,h=l%2?r*.382:r;e.lineTo(s+h*Math.cos(c),o+h*Math.sin(c))}e.closePath(),e.fill()};t(50,50,30,-Math.PI/2);for(const[s,o]of[[10,2],[12,4],[12,7],[10,9]])t(s*10,o*10,10,Math.atan2(5-o,5-s));const n=new gn(i);return n.colorSpace=kt,n.anisotropy=4,n}function kS(){const i=document.createElement("canvas");i.width=512,i.height=128;const e=i.getContext("2d");e.fillStyle="#3c3f3a",e.fillRect(0,0,512,128),e.fillStyle="#7a2a1e",e.fillRect(0,84,512,44);for(let n=0;n<260;n++){e.fillStyle=`rgba(${120+ts()*60|0},${50+ts()*30|0},20,${(.1+ts()*.3).toFixed(2)})`;const s=ts()*512;e.fillRect(s,ts()*80,1+ts()*4,6+ts()*30)}const t=new gn(i);return t.colorSpace=kt,t}function BS(i,e,t="than"){const n=new mt;n.rotation.order="YXZ";const s=b=>i.shadowy(b),o=(b,y,L,P,F=n)=>(b.position.set(y,L,P),F.add(b),s(b)),r=(b,y,L,P)=>new ce(new Ot(b,y,L),P),a=(b,y,L,P,F=14)=>new ce(new un(b,y,L,F),P),l=e==="lau"&&t==="dientu",c=e==="xam"?18:l?12:16,h=e==="xam"?5:l?3.4:4.6;Qt.rust||=new Ce({map:kS(),roughness:.8,metalness:.3});const f=e==="xam"?Qt.green:l?ii(2764083,{roughness:.35,metalness:.2}):Qt.rust,u=s(i.vesselHull(c,h,f,l?.45:.7));l&&(u.scale.y=.65),n.add(u);const v=l?.85:1.25;if(o(r(c*.86,.06,h*.82,Qt.dark),0,v,0),e==="xam"){o(r(4.2,2.2,h*.7,Qt.white),c*.18,v+1.1,0);for(let y=0;y<3;y++)o(r(.9,.5,.05,Qt.win),c*.18-1.2+y*1.2,v+1.6,h*.35+.01);for(const y of[-1,1]){const L=o(a(.12,.12,4.2,Qt.dark,8),-c*.38,v+2,y*1.6);L.rotation.x=-y*.25}o(a(.12,.12,3.4,Qt.dark,8),-c*.38,v+4,0).rotation.x=Math.PI/2;for(let y=0;y<3;y++)o(new ce(new Fr(.9,1),Qt.net),-c*.25+y*1.3,v+.5,(y-1)*1.1).scale.set(1,.45,1);const b=o(a(.04,.04,c*.7,Qt.dark,6),0,v+3.6,0);b.rotation.z=Math.PI/2;for(let y=0;y<9;y++){const L=new ce(new mn(.16,8,6),Qt.bulb);L.position.set(-c*.3+y*1.3,v+3.35,0),n.add(L),L.userData.lamp=!0}}else{const b=l?2.4:3.2;o(r(b,l?1.2:2.4,h*.7,Qt.cabin),-c*.33,v+(l?.6:1.2),0),o(r(.05,.6,h*.55,Qt.win),-c*.33+b/2+.01,v+(l?.8:1.8),0),l||o(a(.2,.24,1.6,Qt.dark,10),-c*.4,v+3.2,0);const y=-c*.16,L=c*.32;if(t==="than"){for(let P=0;P<3;P++){const F=new Fr(1.6,2),H=F.attributes.position;for(let U=0;U<H.count;U++)H.setXYZ(U,H.getX(U)*(1+(ts()-.5)*.25),Math.max(0,H.getY(U))*(.7+ts()*.2),H.getZ(U)*(1+(ts()-.5)*.25));F.computeVertexNormals(),o(new ce(F,Qt.coal),y+1.4+P*2.6,v,(ts()-.5)*.6).scale.set(1,.8,h/3.6)}for(const P of[-1,1])o(r(L-y+1,.6,.12,Qt.rust),(y+L)/2,v+.3,P*(h*.41))}else if(t==="go")for(let P=0;P<3;P++)for(let F=0;F<4-P;F++){const H=(F-(3-P)/2)*.78,O=v+.4+P*.68,U=o(a(.37,.4,L-y,Qt.log,12),(y+L)/2,O,H);U.rotation.z=Math.PI/2;for(const V of[-1,1]){const z=o(a(.36,.36,.02,Qt.logEnd,12),(y+L)/2+V*(L-y)/2,O,H);z.rotation.z=Math.PI/2}}else if(t==="xang")for(let P=0;P<5;P++)for(let F=0;F<3;F++){const H=o(a(.3,.3,.9,(P+F)%3?Qt.drumB:Qt.drumR,14),y+.6+P*.75,v+.45,(F-1)*.72);o(a(.31,.31,.04,Qt.dark,14),0,.2,0,H)}else if(t==="thuoc"){for(let F=0;F<4;F++)for(let H=0;H<2;H++)for(let O=0;O<2;O++)o(r(.95,.6,1.1,Qt.carton),y+.7+F*1.05,v+.3+O*.62,(H-.5)*1.2),o(r(.96,.62,.12,Qt.tape),y+.7+F*1.05,v+.3+O*.62,(H-.5)*1.2);const P=o(r(2.4,.08,h*.7,Qt.tarp),y+3.2,v+1.3,0);P.rotation.z=.12}else{for(let P=0;P<3;P++)for(let F=0;F<2;F++)o(r(1,.9,1,Qt.wrap),y+.8+P*1.1,v+.45,(F-.5)*1.1);for(const P of[-1,1]){const F=o(r(.6,.9,.5,Qt.dark),-c*.5,v-.2,P*.7);F.rotation.z=.2}}}const g=e==="xam"?c*.18:-c*.33,x=v+(e==="xam"?2.2:l?1.2:2.4),p=3;o(a(.05,.07,p,Qt.dark,8),g,x+p/2,0);const m=e==="xam",d=m?1.5:1.4,S=m?1:.6,M=new Mi(d,S,12,4);if(M.translate(-d/2,-S/2,0),!m){const b=M.attributes.position;for(let y=0;y<b.count;y++)b.setY(y,b.getY(y)*(1- -b.getX(y)/d*.8)-S*.1*(-b.getX(y)/d))}m&&(Qt.cn||=new Ce({map:OS(),side:vn,roughness:.8}));const N=new ce(M,m?Qt.cn:Qt.flag);N.position.set(g-.05,x+p,0),n.add(N);const A={geo:M,base:M.attributes.position.array.slice(),mesh:N};return{g:n,L:c,B:h,guns:[],pods:[],flag:A,hp:e==="xam"?130:l?110:180,vmax:e==="xam"?8.5:l?13:7.5}}const Yp="tuantravinh.khoang",Vh=16,no={than(i,e,t,n){const s=[[.3,.7,.2],[.55,.72,.22],[.75,.7,.17],[.42,.5,.18],[.63,.48,.16],[.52,.32,.14]];for(const[o,r,a]of s){i.fillStyle="#161616",i.beginPath();for(let l=0;l<7;l++){const c=l/7*6.283+o*9,h=a*n*(.8+(l*37+o*100)%10/30);i.lineTo(e+o*n+Math.cos(c)*h,t+r*n+Math.sin(c)*h*.8)}i.closePath(),i.fill(),i.strokeStyle="rgba(160,170,185,.55)",i.lineWidth=n*.015,i.stroke()}},go(i,e,t,n){const s=[[.32,.66],[.68,.66],[.5,.36]];for(const[o,r]of s){const a=e+o*n,l=t+r*n,c=n*.19;i.fillStyle="#5a3418",i.beginPath(),i.arc(a,l,c,0,7),i.fill(),i.fillStyle="#d2a06a",i.beginPath(),i.arc(a,l,c*.84,0,7),i.fill(),i.strokeStyle="#a3713f",i.lineWidth=n*.012;for(const h of[.62,.4,.18])i.beginPath(),i.arc(a,l,c*h,0,7),i.stroke()}},xang(i,e,t,n){const s=n*.46,o=n*.66,r=e+n*.27,a=t+n*.18,l=i.createLinearGradient(r,0,r+s,0);l.addColorStop(0,"#123a78"),l.addColorStop(.45,"#3b7fe0"),l.addColorStop(1,"#0d2a5a"),i.fillStyle=l,i.fillRect(r,a,s,o),i.fillStyle="#c8302a",i.fillRect(r,a+o*.3,s,o*.14),i.fillRect(r,a+o*.62,s,o*.08),i.fillStyle="#0a1d3d",i.beginPath(),i.ellipse(r+s/2,a,s/2,n*.05,0,0,7),i.fill(),i.fillStyle="#ffd54a",i.font=`900 ${n*.1}px Arial`,i.textAlign="center",i.textBaseline="middle",i.fillText("DO",r+s/2,a+o*.52)},thuoc(i,e,t,n){const s=n*.44,o=n*.6,r=e+n*.28,a=t+n*.2;i.fillStyle="#f1efe8",i.fillRect(r,a,s,o),i.fillStyle="#c4231c",i.beginPath(),i.moveTo(r,a),i.lineTo(r+s,a),i.lineTo(r+s,a+o*.28),i.lineTo(r+s/2,a+o*.42),i.lineTo(r,a+o*.28),i.closePath(),i.fill();for(let l=0;l<4;l++)i.fillStyle="#f5e9d2",i.fillRect(r+s*(.12+l*.2),a-n*.1,s*.13,n*.12),i.fillStyle="#d88a3a",i.fillRect(r+s*(.12+l*.2),a-n*.1,s*.13,n*.03)},dientu(i,e,t,n){const s=n*.38,o=n*.66,r=e+n*.31,a=t+n*.17,l=n*.06;i.fillStyle="#1b1f26",i.beginPath(),i.roundRect(r,a,s,o,l),i.fill();const c=i.createLinearGradient(r,a,r+s,a+o);c.addColorStop(0,"#5fd2ff"),c.addColorStop(1,"#3a4cff"),i.fillStyle=c,i.beginPath(),i.roundRect(r+n*.03,a+n*.05,s-n*.06,o-n*.11,l*.5),i.fill(),i.fillStyle="#1b1f26",i.beginPath(),i.arc(r+s/2,a+n*.025,n*.012,0,7),i.fill()},haisan(i,e,t,n){const s=e+n*.47,o=t+n*.52,r=i.createLinearGradient(0,o-n*.2,0,o+n*.2);r.addColorStop(0,"#5a7a96"),r.addColorStop(1,"#d9e4ee"),i.fillStyle=r,i.beginPath(),i.ellipse(s,o,n*.3,n*.15,0,0,7),i.fill(),i.beginPath(),i.moveTo(s+n*.26,o),i.lineTo(s+n*.44,o-n*.15),i.lineTo(s+n*.44,o+n*.15),i.closePath(),i.fill(),i.fillStyle="#0b1220",i.beginPath(),i.arc(s-n*.19,o-n*.03,n*.03,0,7),i.fill()},noitang(i,e,t,n){const s=n*.6,o=n*.46,r=e+n*.2,a=t+n*.28;i.fillStyle="#d6ecf7",i.fillRect(r,a,s,o),i.strokeStyle="#7fb4d3",i.lineWidth=n*.02,i.strokeRect(r,a,s,o),i.strokeStyle="#3c8dc0",i.lineWidth=n*.025;const l=r+s/2,c=a+o/2,h=n*.14;for(let f=0;f<3;f++){const u=f*Math.PI/3;i.beginPath(),i.moveTo(l-Math.cos(u)*h,c-Math.sin(u)*h),i.lineTo(l+Math.cos(u)*h,c+Math.sin(u)*h),i.stroke()}},phao(i,e,t,n){for(let s=0;s<3;s++){const o=e+n*(.24+s*.17),r=t+n*(.3+s%2*.06),a=n*.14,l=n*.5;i.fillStyle="#c81e1e",i.fillRect(o,r,a,l),i.fillStyle="#ffd54a",i.fillRect(o,r+l*.4,a,l*.12),i.strokeStyle="#3a2a1a",i.lineWidth=n*.015,i.beginPath(),i.moveTo(o+a/2,r),i.quadraticCurveTo(o+a,r-n*.08,o+a*.2,r-n*.14),i.stroke()}}},dc={"lau-than":{ten:"Than đá không rõ nguồn gốc",gia:40,ve:no.than},"lau-go":{ten:"Gỗ tròn khai thác trái phép",gia:60,ve:no.go},"lau-xang":{ten:"Dầu DO nhập lậu",gia:50,ve:no.xang},"lau-thuoc":{ten:"Thuốc lá ngoại nhập lậu",gia:80,ve:no.thuoc},"lau-dientu":{ten:"Điện thoại, linh kiện nhập lậu",gia:120,ve:no.dientu},"lau-haisan":{ten:"Hải sản khai thác trái phép",gia:35,ve:no.haisan},"lau-noitang":{ten:"Nội tạng đông lạnh không kiểm dịch",gia:30,ve:no.noitang},"lau-phao":{ten:"Pháo nổ nhập lậu",gia:70,ve:no.phao}};for(const[i,e]of Object.entries(dc))Bn[i]={ten:e.ten,loai:"hang-lau",w:0,ve:e.ve,viet:"HL",desc:t=>`Tang vật · trị giá ~${Us(Math.round(e.gia*t))}`};const jp={than:"lau-than",go:"lau-go",xang:"lau-xang",thuoc:"lau-thuoc",dientu:"lau-dientu",xam:"lau-haisan"};function HS(i){const e=(i||"").toLowerCase();return e.includes("thuốc lá")?"lau-thuoc":e.includes("dầu")?"lau-xang":e.includes("nội tạng")?"lau-noitang":e.includes("pháo")?"lau-phao":e.includes("than")?"lau-than":e.includes("gỗ")?"lau-go":"lau-dientu"}function Us(i){return i=Math.round(i),i>=1e3?`${(i/1e3).toFixed(i%1e3?2:0).replace(".",",").replace(/,?0+$/,"")} tỷ đ`:`${i} tr đ`}const Kp=[{id:"xuong",ten:"Xuồng chiến đấu hộ tống",icon:"sung-may",gia:[400,650,1100],hieu:i=>["Chưa có xuồng","1 xuồng tự bám, tự đánh, tự kiểm tra tàu","1 xuồng · súng mạnh gấp rưỡi, chạy nhanh hơn","2 xuồng hộ tống"][i]},{id:"than-tau",ten:"Gia cố thân tàu",icon:"than-tau",gia:[120,260,480],hieu:i=>`Thân tàu tối đa +${i*30}`},{id:"giap",ten:"Giáp thép",icon:"giap",gia:[150,300,520],hieu:i=>`Giáp +${i*6} %`},{id:"hoa-luc",ten:"Hoả lực",icon:"hoa-luc",gia:[150,320,560],hieu:i=>`Sát thương +${i*15} %`},{id:"dong-co",ten:"Động cơ",icon:"dong-co",gia:[110,240,450],hieu:i=>`Tốc độ +${i*6} %`},{id:"sung-may",ten:"Súng máy 12,7 mm",icon:"sung-may",gia:[200,380,650],hieu:i=>i?`Có sẵn súng máy cấp ${["","I","II","III"][i]} · +${i*200} viên mỗi trận`:"Chưa trang bị sẵn"}];function VS(i,e=96){const t=document.createElement("canvas");t.width=t.height=e;const n=t.getContext("2d");return dc[i].ve(n,e*.06,e*.06,e*.88),t.toDataURL()}function GS(i){let e={tien:0,hang:[],sao:{}};try{e={...e,...JSON.parse(localStorage.getItem(Yp)||"{}")}}catch{}const t=()=>{try{localStorage.setItem(Yp,JSON.stringify(e))}catch{}},n=x=>Math.round(dc[x.id].gia*mi[x.ri].k),s=document.createElement("style");s.textContent=`
  #khBtn{position:fixed;left:14px;top:calc(env(safe-area-inset-top) + 136px);z-index:3;display:none;align-items:center;gap:8px;padding:6px 10px 6px 6px;border-radius:12px;
    color:var(--ink);font:800 12px var(--font);cursor:pointer;border:1px solid var(--line)}
  #khBtn.on{display:flex} #khBtn i{width:26px;height:26px;border-radius:8px;background:linear-gradient(160deg,#f2b705,#b07800);display:grid;place-items:center;color:#1a1300;font:900 13px var(--font);font-style:normal}
  #khBtn b{color:var(--gold2)} #khBtn small{display:block;font-weight:600;font-size:10px;color:var(--mute)}
  #khBtn.pulse{animation:khp .6s ease 2} @keyframes khp{50%{transform:scale(1.08);box-shadow:0 0 0 3px rgba(242,183,5,.5)}}
  #khM .card{max-width:620px} #khM h2{font-size:24px;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
  #khM .quy{margin-left:auto;font-size:15px;color:var(--gold2);font-weight:900}
  .khTabs{display:flex;gap:6px;margin:4px 0 12px} .khTabs button{flex:1;margin:0!important;padding:9px!important;font-size:13px!important;background:rgba(255,255,255,.06)!important;color:var(--ink)!important;box-shadow:none!important;border:1px solid var(--line2)!important}
  .khTabs button.on{background:rgba(242,183,5,.2)!important;color:var(--gold2)!important;border-color:rgba(242,183,5,.6)!important}
  .khGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px}
  .khCell{position:relative;border-radius:12px;background:rgba(5,14,30,.7);border:1.5px solid var(--rc);padding:6px 6px 7px;text-align:center;cursor:pointer;transition:transform .1s}
  .khCell:active{transform:scale(.96)} .khCell img{width:56px;height:56px;display:block;margin:0 auto 2px}
  .khCell em{display:block;font-style:normal;font-size:10.5px;line-height:1.2;color:var(--ink);min-height:25px}
  .khCell b{display:block;font-size:11.5px;color:var(--gold2);margin-top:3px} .khCell u{position:absolute;top:4px;right:6px;text-decoration:none;font-size:9px;color:var(--rc);font-weight:800}
  .khEmpty{grid-column:1/-1;text-align:center;color:var(--mute);font-size:13px;padding:18px 6px;line-height:1.5}
  .khRow{display:flex;align-items:center;gap:10px;padding:9px 8px;border-radius:12px;background:rgba(5,14,30,.55);border:1px solid var(--line2);margin-bottom:7px}
  .khRow.hot{border-color:rgba(242,183,5,.6);background:linear-gradient(90deg,rgba(242,183,5,.13),rgba(5,14,30,.55))}
  .khRow .ico{width:40px;height:40px;flex:none;border-radius:10px;background-size:cover} .khRow div{flex:1;min-width:0}
  .khRow strong{display:block;font-size:13.5px} .khRow span{display:block;font-size:11.5px;color:var(--mute);margin-top:2px}
  .khStar{color:var(--gold);letter-spacing:2px;font-size:13px} .khStar s{color:rgba(255,255,255,.22);text-decoration:none}
  .khRow button{width:auto!important;margin:0!important;padding:8px 11px!important;font-size:12px!important;white-space:nowrap}
  .khFoot{display:flex;gap:8px;margin-top:12px} .khFoot button{margin:0!important;white-space:nowrap;font-size:14px!important}
  @media (max-width:760px){#khBtn{left:8px;top:calc(env(safe-area-inset-top) + 142px)}}`,document.head.appendChild(s);const o=document.createElement("button");o.id="khBtn",o.className="panel",o.title="Khoang tang vật · phím I",o.innerHTML='<i>K</i><span><b id="khTien"></b><small id="khSo"></small></span>',document.body.appendChild(o);const r=document.createElement("div");r.className="modal",r.id="khM",r.hidden=!0,r.innerHTML=`<div class="card"><h2>Khoang tang vật<span class="quy" id="khQuy"></span></h2>
    <div class="khTabs"><button data-t="hang" class="on">Tang vật</button><button data-t="mua">Nâng cấp &amp; xuồng</button></div>
    <div id="khBody"></div><div class="khFoot" id="khFoot"></div></div>`,document.body.appendChild(r);let a="hang";r.querySelectorAll(".khTabs button").forEach(x=>x.onclick=()=>{a=x.dataset.t,r.querySelectorAll(".khTabs button").forEach(p=>p.classList.toggle("on",p===x)),l()}),r.addEventListener("pointerdown",x=>{x.target===r&&u()});function l(){if(o.classList.add("on"),o.querySelector("#khTien").textContent=Us(e.tien),o.querySelector("#khSo").textContent=`Khoang ${e.hang.length}/${Vh}`,r.hidden)return;r.querySelector("#khQuy").textContent=`Quỹ ${Us(e.tien)}`;const x=r.querySelector("#khBody"),p=r.querySelector("#khFoot");if(a==="hang"){const m=e.hang.reduce((d,S)=>d+n(S),0);x.innerHTML=`<div class="khGrid">${e.hang.length?e.hang.map((d,S)=>`<div class="khCell" data-i="${S}" style="--rc:${mi[d.ri].col}" title="Chạm để bán sung công quỹ">
        <u>${mi[d.ri].ten}</u><img src="${VS(d.id)}" alt=""><em>${dc[d.id].ten}</em><b>${Us(n(d))}</b></div>`).join(""):'<div class="khEmpty">Khoang trống.<br>Khống chế tàu buôn lậu, tàu xâm phạm hoặc hải tặc, vớt tang vật trôi trên biển.<br>Kiểm tra tàu lậu cũng thu giữ được tang vật.</div>'}</div>`,p.innerHTML=`<button id="khAll" ${e.hang.length?"":"disabled"}>Bán sung công tất cả · +${Us(m)}</button><button class="ghost" id="khX">Đóng</button>`,x.querySelectorAll(".khCell").forEach(d=>d.onclick=()=>c([+d.dataset.i])),p.querySelector("#khAll").onclick=()=>c(e.hang.map((d,S)=>S))}else x.innerHTML=Kp.map(m=>{const d=e.sao[m.id]||0,S=d>=3,M=S?0:m.gia[d];return`<div class="khRow${m.id==="xuong"?" hot":""}"><i class="ico" data-ic="${m.icon}"></i><div><strong>${m.ten} <span class="khStar">${"★".repeat(d)}<s>${"★".repeat(3-d)}</s></span></strong>
          <span>${S?m.hieu(d)+" · đã tối đa":`Lên ${d+1} sao: ${m.hieu(d+1)}`}</span></div>
          <button data-n="${m.id}" ${S||e.tien<M?"disabled":""}>${S?"Tối đa":Us(M)}</button></div>`}).join(""),x.querySelectorAll(".ico").forEach(m=>xr(m,m.dataset.ic)),x.querySelectorAll("button[data-n]").forEach(m=>m.onclick=()=>h(m.dataset.n)),p.innerHTML='<button class="ghost" id="khX">Đóng</button>';p.querySelector("#khX").onclick=u}function c(x){if(!x.length)return;let p=0;x.sort((m,d)=>d-m).forEach(m=>{p+=n(e.hang[m]),e.hang.splice(m,1)}),e.tien+=p,t(),i.sfx("nhat",2),i.toast(`Đã bán sung công quỹ ${x.length} kiện tang vật: +${Us(p)}.`,"good"),l()}function h(x){const p=Kp.find(d=>d.id===x),m=e.sao[x]||0;!p||m>=3||e.tien<p.gia[m]||(e.tien-=p.gia[m],e.sao[x]=m+1,t(),i.sfx("nhat",3),i.onStar(x,m,m+1),i.toast(`${p.ten} lên ${m+1} sao: ${p.hieu(m+1)}.`,"good"),l())}function f(){r.hidden=!1,document.body.classList.add("kh-open"),l()}function u(){r.hidden=!0,document.body.classList.remove("kh-open"),l()}o.onclick=()=>r.hidden?f():u(),addEventListener("keydown",x=>{x.code==="KeyI"&&!x.repeat?r.hidden?f():u():x.code==="Escape"&&!r.hidden&&u()});function v(x,p){if(e.hang.length>=Vh){let m=0;e.hang.forEach((S,M)=>{n(S)<n(e.hang[m])&&(m=M)});const d=n(e.hang[m]);e.tien+=d,e.hang.splice(m,1),i.toast(`Khoang đầy — tự bán sung công kiện rẻ nhất (+${Us(d)}).`,"info")}return e.hang.push({id:x,ri:p}),t(),l(),o.classList.remove("pulse"),o.offsetWidth,o.classList.add("pulse"),`Vào khoang · trị giá ~${Us(n({id:x,ri:p}))} · ${e.hang.length}/${Vh}`}function g(x){const p=HS(x),m=1+(Math.random()<.5?1:0);for(let d=0;d<m;d++)v(p,Math.random()<.3?2:1);i.toast(`Thu giữ ${m} kiện tang vật vào khoang (phím I hoặc nút Khoang để bán sung công).`,"info")}return l(),o.classList.remove("on"),{add:v,seize:g,stars:e.sao,open:f,close:u,isOpen:()=>!r.hidden,show:()=>o.classList.add("on")}}const Zp=(i,e)=>i+Math.random()*(e-i),Jp=i=>Math.atan2(Math.sin(i),Math.cos(i));function WS(i){const e=[];let t=0;const n={hull:new Xt({color:1320010,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),yel:new Ce({color:15906565,roughness:.4}),white:new Xt({color:15922422,roughness:.35,clearcoat:.8}),sky:new Xt({color:2848976,roughness:.3,clearcoat:1}),glass:new Xt({color:792612,roughness:.05,metalness:.3,clearcoat:1}),gun:new Ce({color:2303788,roughness:.45,metalness:.8}),tube:new Ce({color:3817286,roughness:.6}),vest:new Ce({color:16738842,roughness:.6}),skin:new Ce({color:13208936,roughness:.7}),navy:new Ce({color:1911882,roughness:.8}),blue:new Tn({color:new Fe(3828735).multiplyScalar(4)})};function s(c){const h=new mt;h.rotation.order="YXZ";const f=w=>i.H.shadowy(w),u=(w,E,b,y,L=h)=>(w.position.set(E,b,y),L.add(w),f(w)),v=(w,E,b,y)=>new ce(new Ot(w,E,b),y),g=10,x=3.1,p=f(i.H.vesselHull(g,x,n.hull,.5));p.scale.y=.62,h.add(p);for(const w of[-1,1]){u(v(g*.7,.16,.04,n.yel),-.4,.62,w*(x*.47));const E=u(new ce(new Ii(.26,g*.62,4,10),n.tube),-.5,.5,w*(x*.5));E.rotation.z=Math.PI/2}u(v(g*.84,.05,x*.78,n.navy),0,.82,0),u(v(2.1,1,1.9,n.white),-1.2,1.35,0),u(v(2.12,.18,1.92,n.sky),-1.2,1.9,0);const m=u(v(.05,.55,1.7,n.glass),-.12,1.6,0);m.rotation.z=-.35,u(new ce(new un(.04,.04,1.4,6),n.gun),-1.6,2.7,0);const d=new ce(new mn(.1,8,6),n.blue);d.position.set(-1.6,3.42,0),d.userData.lamp=!0,h.add(d);const S=new mt;S.position.set(2.6,.9,0),h.add(S),u(new ce(new un(.16,.22,.7,10),n.gun),0,.35,0,S);const M=u(new ce(new un(.05,.06,1.5,8),n.gun),.75,.78,0,S);M.rotation.z=Math.PI/2,u(v(.5,.28,.28,n.gun),.05,.78,0,S),u(new ce(new Ii(.22,.45,4,8),n.vest),-.55,.85,0,S),u(new ce(new mn(.15,10,8),n.skin),-.55,1.38,0,S),u(new ce(new un(.17,.17,.1,10),n.navy),-.55,1.5,0,S),u(new ce(new Ii(.2,.4,4,8),n.vest),-1.2,1.15,.45),i.scene.add(h);const N=c%2?1:-1,A=i.ship.pos;return{g:h,yaw:S,L:g,B:x,pos:new C(A.x-Math.cos(i.ship.head)*20,0,A.z+Math.sin(i.ship.head)*20+N*10),head:i.ship.head,v:0,side:N,task:"theo",tgt:null,gunT:0,burst:0,inspT:0}}function o(c){t=c;const h=c>=3?2:c>=1?1:0;for(;e.length<h;)e.push(s(e.length));for(;e.length>h;){const f=e.pop();i.scene.remove(f.g)}}const r=new C,a=new C;function l(c,h){if(!e.length)return;const f=i.ship,u=Math.cos(f.head),v=-Math.sin(f.head),g=t>=2?19:16,x=t>=2?1.5:1;for(const p of e){const m=Math.hypot(p.pos.x-f.pos.x,p.pos.z-f.pos.z);let d=null,S=1e9,M="theo";if(i.started()){for(const Y of i.foes){if(Y.dead||Math.hypot(Y.pos.x-f.pos.x,Y.pos.z-f.pos.z)>260)continue;const te=Math.hypot(Y.pos.x-p.pos.x,Y.pos.z-p.pos.z);te<S&&(S=te,d=Y,M="danh")}if(!d)for(const Y of i.vessels){if(Y.state!=="chay"||!Y.g.visible||Math.hypot(Y.pos.x-f.pos.x,Y.pos.z-f.pos.z)>260)continue;const te=Math.hypot(Y.pos.x-p.pos.x,Y.pos.z-p.pos.z);te<S&&(S=te,d=Y,M="danh")}if(!d)for(const Y of i.vessels){if(Y.state==="xong"||Y.state==="chay"||Y.lost||e.some(be=>be!==p&&be.tgt===Y&&be.task==="kiem")||Math.hypot(Y.pos.x-f.pos.x,Y.pos.z-f.pos.z)>420)continue;const te=Math.hypot(Y.pos.x-p.pos.x,Y.pos.z-p.pos.z);te<S&&(S=te,d=Y,M="kiem")}}d!==p.tgt&&(p.inspT=0),p.tgt=d,p.task=M;let N,A,w;if(M==="danh"){const Y=p.pos.x-d.pos.x,W=p.pos.z-d.pos.z,te=Math.hypot(Y,W)||1,be=Math.atan2(W,Y)+.5*p.side;N=d.pos.x+Math.cos(be)*70,A=d.pos.z+Math.sin(be)*70,w=g*(te>120?1:.75)}else if(M==="kiem"){const Y=Math.cos(d.head),W=-Math.sin(d.head);N=d.pos.x+W*12*p.side,A=d.pos.z-Y*12*p.side;const te=Math.hypot(N-p.pos.x,A-p.pos.z);w=Math.min(g,te*.5)}else{N=f.pos.x+u*12+v*18*p.side,A=f.pos.z+v*12-u*18*p.side;const Y=Math.hypot(N-p.pos.x,A-p.pos.z);w=Math.min(g,Math.abs(f.v)+Y*.35)}let E=N-p.pos.x,b=A-p.pos.z;const y=Math.hypot(E,b)||1;E/=y,b/=y;for(const Y of i.towers){const W=p.pos.x-Y.grp.position.x-Y.ox,te=p.pos.z-Y.grp.position.z-Y.oz,be=Math.hypot(W,te)||1,Ue=Y.R+40-be;Ue>0&&(E+=W/be*Ue/20,b+=te/be*Ue/20),be<Y.R+4&&(p.pos.x+=W/be*(Y.R+4-be),p.pos.z+=te/be*(Y.R+4-be))}for(const Y of[{pos:f.pos,r:14},...e.filter(W=>W!==p).map(W=>({pos:W.pos,r:8}))]){const W=p.pos.x-Y.pos.x,te=p.pos.z-Y.pos.z,be=Math.hypot(W,te)||1;be<Y.r*1.6&&(E+=W/be*1.5,b+=te/be*1.5),be<Y.r&&(p.pos.x+=W/be*(Y.r-be),p.pos.z+=te/be*(Y.r-be))}y<4&&M==="theo"&&(E=u,b=v);const L=Math.atan2(-b,E),P=Jp(L-p.head);p.head+=Math.max(-1.7*c,Math.min(1.7*c,P)),p.v+=(w*(Math.abs(P)>1.4?.6:1)-p.v)*(1-Math.exp(-c*1.2));const F=Math.cos(p.head),H=-Math.sin(p.head);p.pos.x+=F*p.v*c,p.pos.z+=H*p.v*c,m>900&&(p.pos.set(f.pos.x-u*22,0,f.pos.z-v*22),p.head=f.head);const O=i.W,U=p.pos.x,V=p.pos.z,z=p.L*.35,K=p.B*.45,X=O(U+F*z,V+H*z),ee=O(U-F*z,V-H*z),Me=O(U-H*K,V+F*K),q=O(U+H*K,V-F*K);if(p.g.position.set(U,(X+ee+Me+q)/4-.1,V),p.g.rotation.set(-Math.atan2(Me-q,K*2)*.7-Math.max(-.12,Math.min(.12,P))*.6,p.head,Math.atan2(X-ee,z*2)*.8+Math.min(.08,p.v/200)),p.g.updateMatrixWorld(!0),p.v>3&&m<700){const Y=40*Math.min(1,p.v/14)*c;for(let W=Y;W>0;W-=1)if((W>=1||Math.random()<W)&&(i.emitW(U-F*p.L*.5+Zp(-.6,.6),p.g.position.y+.1,V-H*p.L*.5+Zp(-.6,.6),-F*1.5,.5+Math.random()*1.5,-H*1.5,1.6+Math.random()*1.6,.45+Math.random()*.4),p.v>9)){const te=Math.random()<.5?-1:1;i.emitW(U+F*p.L*.35-H*te*1.6,p.g.position.y+.2,V+H*p.L*.35+F*te*1.6,-H*te*2.4,1+Math.random(),F*te*2.4,1.4,.4)}}const k=d||null;let ie=p.head;if(k&&(ie=Math.atan2(-(k.pos.z-V),k.pos.x-U)),p.yaw.rotation.y+=Jp(ie-p.head-p.yaw.rotation.y)*(1-Math.exp(-c*5)),M==="danh"&&S<210)for(p.burst-=c,p.gunT-=c,p.burst<-1.1&&(p.burst=1.6);p.burst>0&&p.gunT<=0;){p.gunT+=1/7,p.yaw.updateMatrixWorld(!0);const Y=p.yaw.localToWorld(r.set(1.55,.78,0)).clone(),W=i.shoot(Y,d,.42,420,3*x*i.fire(),[4,2.6,.9]);i.fx.muzzle(Y,W,.8),i.sfx("mg",.45)}else p.gunT=Math.max(0,p.gunT);M==="kiem"&&(Math.hypot(d.pos.x-U,d.pos.z-V)<18?(p.inspT+=c,p.inspT>=3&&(p.inspT=0,i.toast(`Xuồng hộ tống đã áp mạn kiểm tra tàu ${d.name}.`,"info"),i.inspect(d))):p.inspT=Math.max(0,p.inspT-c))}}return{setLevel:o,update:l,list:e,level:()=>t,_q:a}}const bt=(i,e)=>i+Math.random()*(e-i),Ri=(i,e,t)=>Math.max(e,Math.min(t,i)),pr=i=>Math.atan2(Math.sin(i),Math.cos(i)),so=i=>(Math.round(i*10)/10).toString().replace(".",","),Po=i=>`${so(i*100)} %`,kl=["","I","II","III"],ua={xuong:{ten:"Xuồng Hắc Long",R:85,turn:1.15,gun:{range:170,dmg:2.5,rate:6,acc:.34,on:1.6,off:1.4},drop:.45,score:120,k:2},vutrang:{ten:"Tàu vũ trang Hắc Long",R:200,turn:.6,gun:{range:220,dmg:2.5,rate:6,acc:.42,on:2,off:1.2},rocket:{every:4.5,range:340,n:1},drop:.8,score:250,k:2.6},lau:{ten:"Tàu buôn lậu",passive:!0,turn:.5,drop:1,score:200,k:1.4},xam:{ten:"Tàu cá Trung Quốc xâm phạm",passive:!0,turn:.45,drop:1,score:160,k:1.4},me:{ten:"Tàu mẹ Hắc Long",R:270,turn:.28,gun:{range:260,dmg:2.5,rate:5,acc:.36,on:2,off:1.4},rocket:{every:7,range:400,n:3},launch:28,drop:1,score:1500,k:4.2}},bn={smg:{range:150,rate:6,dmg:1.6,speed:420,acc:.7},mg:{range:270,rate:9,dmg:4.5,speed:600,acc:.8},water:{range:85},missile:{range:500,dmg:120,splash:14}},XS={1:["CHƯƠNG 1","Tay trắng ra khơi","Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu."],2:["CHƯƠNG 2","Tàu lậu có vũ trang","Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng."],3:["CHƯƠNG 3","Hải tặc Hắc Long","Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm."],4:["TRẬN CUỐI","Tàu mẹ Hắc Long","Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!"],5:["TUẦN TRA VÔ TẬN","Tàn quân Hắc Long","Các đợt hải tặc mạnh dần. Giữ vững vùng biển!"]};function qS(){const i=document.createElement("canvas");i.width=i.height=64;const e=i.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,200,120,.8)"),t.addColorStop(1,"rgba(255,120,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new gn(i)}function $S(i){const{scene:e,camera:t,boat:n,ship:s,game:o,vessels:r,towers:a,cam:l,keys:c,isMobile:h}=i,f=(_,B)=>i.waveH(_,B),u=_=>document.getElementById(_),v=()=>new C,g=v(),x=v(),p=v(),m=wS({scene:e,camera:t,waveH:f,emitW:i.emitW,isMobile:h}),d={hp:100,hpMax:100,armor:0,fire:1,spd:1,lai:1,radar:!1,wp:{smg:0,mg:0,water:0,missile:!1},ammo:0,missiles:0,items:{ext:0,rep:0,smoke:0},burning:0,fireproof:0,smokeT:0,inv:0,dead:!1,deadT:0,firing:!1,btnFire:!1,ups:[],kills:0,picked:0,dealt:0,taken:0,flash:0,hpShow:100,deaths:0},S=i.QS.get("tudong")==="1";let M=0,N=0,A=0,w=!1,E=null,b=0,y=!1,L="truyen",P=3,F=0;const H="tuantravinh.votan.kyluc",O=()=>{try{return JSON.parse(localStorage.getItem(H))||{diem:0,dot:0}}catch{return{diem:0,dot:0}}},U={gun:new Ce({color:2764597,roughness:.4,metalness:.8}),gunL:new Ce({color:599e4,roughness:.5,metalness:.6}),olive:new Ce({color:4937014,roughness:.8}),red:new Ce({color:12986408,roughness:.45,metalness:.2}),white:new Ce({color:15265007,roughness:.4,metalness:.25}),hole:new Ce({color:723982,roughness:.9})},V=_=>i.shadowy(_),z=(_,B,$,G,ue)=>(_.position.set(B,$,G),ue.add(_),_),K=(_,B,$,G)=>new ce(new Ot(_,B,$),G),X=(_,B,$,G,ue=12)=>new ce(new un(_,B,$,ue),G),ee=_=>(_.rotation.z=-Math.PI/2,_),Me=new mt;Me.position.set(8.55,i.deckY(8.55)-.02,0),n.add(Me),Me.visible=!1,V(z(X(.2,.3,.6,U.gun),0,.3,0,Me));const q=new mt;q.position.y=.62,Me.add(q),V(z(K(.55,.22,.34,U.gun),.05,.15,0,q)),V(z(ee(X(.035,.045,1.5,U.gun,10)),.98,.17,0,q)),z(ee(X(.06,.06,.2,U.gun,10)),1.66,.17,0,q),V(z(K(.05,.62,.95,U.gunL),.38,.22,0,q)).rotation.z=.12,V(z(K(.3,.2,.18,U.olive),-.04,.06,.27,q)),z(K(.24,.05,.05,U.gun),-.34,.17,0,q);const k=new C(1.78,.17,0),ie=new mt;ie.position.set(4.15,i.deckY(4.15),0),n.add(ie),ie.visible=!1,V(z(X(.11,.17,.95,U.red),0,.47,0,ie));const Y=new mt;Y.position.y=1,ie.add(Y),V(z(new ce(new mn(.16,14,10),U.red),0,0,0,Y));const W=new mt;W.rotation.z=.22,Y.add(W),V(z(ee(X(.05,.1,.9,U.gunL,12)),.45,0,0,W));const te=new C(.92,0,0),be=new mt;be.position.set(-3.05,4.82,-1),n.add(be),be.visible=!1,V(z(K(1.3,.16,.9,U.gun),0,.08,0,be)),V(z(X(.12,.16,.3,U.gun),0,.3,0,be));const Ue=new mt;Ue.position.y=.55,Ue.rotation.z=.32,be.add(Ue);const rt=[];for(const _ of[-.15,.15])for(const B of[-.18,.18])V(z(ee(X(.13,.13,1.35,U.white,14)),0,_,B,Ue)),z(ee(X(.1,.1,.02,U.hole,12)),.68,_,B,Ue),rt.push(new C(.75,_,B));V(z(K(1.2,.08,.7,U.olive),0,-.3,0,Ue));const ye=i.sailors.map(_=>{const B=new mt;return B.position.set(.22,.53,-.06),B.visible=!1,(_.userData.torso||_).add(B),_.userData.rifle=B,z(K(.26,.09,.05,U.olive),.02,-.02,0,B),z(ee(X(.018,.018,.5,U.gun,8)),.38,.01,0,B),z(K(.06,.16,.04,U.gun),.22,-.1,0,B),_.userData.ry0=_.rotation.y,B}),Q={armor:new Xt({color:5133919,roughness:.38,metalness:.85,clearcoat:.4}),ammo:new Ce({color:5200436,roughness:.75}),chrome:new Ce({color:15133679,roughness:.12,metalness:1}),yellow:new Xt({color:15906565,roughness:.35,clearcoat:.8}),rubber:new Ce({color:1382170,roughness:.85}),ext:new Xt({color:14162715,roughness:.25,clearcoat:1,clearcoatRoughness:.08})},R={},le=_=>{const B=new mt;return B.name="gear-"+_,B.visible=!1,n.add(B),B},se=_=>i.deckY(_),re=_=>i.halfW?i.halfW(_):2.9;R.armor=[0,1,2].map(_=>{const B=le("giap"+_),$=-9.6+_*1.45;for(const G of[1,-1]){const ue=V(z(K(1.3,.72,.06,Q.armor),$,se($)+.5,G*(re($)+.08),B));for(const fe of[-.55,.55])for(const Ie of[-.28,.28])z(X(.025,.025,.03,U.gunL,6),fe,Ie,G*.04,ue).rotation.x=Math.PI/2}return B}),R.fire=[0,1,2,3].map(_=>{const B=le("hl"+_),$=3.25+_%2*.55,G=(_<2?1:-1)*1.55;return V(z(K(.5,.3,.34,Q.ammo),$,se($)+.15,G,B)),z(K(.3,.04,.02,Q.yellow),$,se($)+.2,G+Math.sign(G)*.175,B),B}),R.spd=[le("dc1"),le("dc2")];for(const _ of[1,-1])V(z(ee(X(.28,.22,.7,Q.chrome,18)),-11.25,.25,_*1,R.spd[0])).rotation.z=Math.PI/2,z(ee(X(.2,.2,.02,U.hole,16)),-11.6,.25,_*1,R.spd[0]).rotation.z=Math.PI/2,V(z(X(.12,.14,1.1,Q.chrome,16),-6.3,3.85,_*1.75,R.spd[1])),z(X(.13,.13,.05,U.hole,16),-6.3,4.41,_*1.75,R.spd[1]);R.lai=le("lai");for(const _ of[1,-1])V(z(K(.55,.05,.7,Q.armor),-11.25,-.25,_*1.75,R.lai)).rotation.z=.25;R.hull=le("than");for(const _ of[1,-1]){const B=[];for(let $=-10.6;$<=9.6;$+=.5)B.push(new C($,se($)-.32,_*(re($)*1.03+.07)));V(z(new ce(new Ni(new Yi(B),160,.1,10),Q.rubber),0,0,0,R.hull))}R.radar=le("radar"),V(z(new ce(new mn(.62,28,20),U.white),-3,5.6,-1.05,R.radar)),V(z(X(.3,.36,.6,U.white,18),-3,5.1,-1.05,R.radar)),R.ext=[0,1,2].map(_=>{const B=le("bcc"+_);return V(z(X(.09,.09,.46,Q.ext,14),-6.74,1.78,-.35-_*.32,B)),z(X(.03,.03,.08,U.gun,8),-6.74,2.05,-.35-_*.32,B),B}),R.rep=[0,1,2].map(_=>{const B=le("sc"+_),$=-10.3+_%2*.6,G=_<2?-1.9:1.9;return V(z(K(.5,.26,.3,Q.yellow),$,se($)+.13,G,B)),z(K(.3,.04,.05,U.gun),$,se($)+.29,G,B),B}),R.smoke=[le("khoi")];for(const _ of[1,-1])for(let B=0;B<4;B++){const $=V(z(X(.06,.06,.34,U.olive,10),.9,4.98,_*(1.35+B*.1),R.smoke[0]));$.rotation.x=_*.6,$.rotation.z=-.4}const he=z(K(.05,.55,.95,Q.armor),.32,.1,0,q);V(he),he.visible=!1;const De=z(ee(X(.035,.035,1.2,U.gun,10)),.75,.02,.14,q);V(De),De.visible=!1;function _e(){const _=d.armor>=.4?3:d.armor>=.18?2:d.armor>.001?1:0;R.armor.forEach(($,G)=>$.visible=G<_);const B=Math.min(4,Math.round((d.fire-1)/.1));R.fire.forEach(($,G)=>$.visible=G<B),R.spd[0].visible=d.spd>1.001,R.spd[1].visible=d.spd>=1.18,R.lai.visible=d.lai>1.001,R.hull.visible=d.hpMax>100,R.radar.visible=!!d.radar,R.ext.forEach(($,G)=>$.visible=G<d.items.ext),R.rep.forEach(($,G)=>$.visible=G<d.items.rep),R.smoke[0].visible=d.items.smoke>0,he.visible=d.wp.mg>=2,De.visible=d.wp.mg>=3}const D=()=>{Me.visible=d.wp.mg>0,ie.visible=d.wp.water>0,be.visible=d.wp.missile,ye.forEach(_=>_.visible=d.wp.smg>0),_e()};let T=null;const Z={},pe={smg:.05,mg:.07,foe:.06,thep:.07,nuoc:.2,no:.05,nhat:.1};function me(_,B,$,G,ue,fe,Ie,qe,ke,Lt=.002){const Wt=_.ctx,Jt=Wt.createBufferSource();Jt.buffer=_.buf,Jt.loop=!0,Jt.playbackRate.value=.8+Math.random()*.4;const cn=Wt.createBiquadFilter();cn.type=$,cn.frequency.setValueAtTime(G,ke),ue!==G&&cn.frequency.exponentialRampToValueAtTime(ue,ke+qe),cn.Q.value=fe;const yn=Wt.createGain();yn.gain.setValueAtTime(1e-4,ke),yn.gain.linearRampToValueAtTime(Ie,ke+Lt),yn.gain.exponentialRampToValueAtTime(1e-4,ke+qe),Jt.connect(cn).connect(yn).connect(B),Jt.start(ke,Math.random()*1.5),Jt.stop(ke+qe+.05)}function ge(_,B,$,G,ue,fe,Ie,qe){const ke=_.ctx,Lt=ke.createOscillator();Lt.type=$,Lt.frequency.setValueAtTime(G,qe),ue!==G&&Lt.frequency.exponentialRampToValueAtTime(ue,qe+Ie);const Wt=ke.createGain();Wt.gain.setValueAtTime(1e-4,qe),Wt.gain.linearRampToValueAtTime(fe,qe+.004),Wt.gain.exponentialRampToValueAtTime(1e-4,qe+Ie),Lt.connect(Wt).connect(B),Lt.start(qe),Lt.stop(qe+Ie+.05)}function Pe(_,B=1){const $=i.getAudio();if(!$||!i.soundOn()||B<=.01)return;const G=$.ctx,ue=G.currentTime;if(pe[_]&&(Z[_]||0)>ue-pe[_])return;if(Z[_]=ue,!T||T.c!==G){const Ie=G.createDynamicsCompressor();Ie.threshold.value=-16,Ie.ratio.value=6,Ie.connect(G.destination);const qe=G.createGain();qe.gain.value=.9,qe.connect(Ie),T={c:G,g:qe}}const fe=T.g;if(_==="smg")me($,fe,"bandpass",2200,1400,.9,.22,.06,ue),me($,fe,"lowpass",700,300,.7,.16,.05,ue);else if(_==="mg")me($,fe,"lowpass",1300,380,.8,.42,.13,ue),ge($,fe,"sine",120,45,.35,.11,ue),me($,fe,"bandpass",3200,3200,1,.1,.03,ue);else if(_==="foe")me($,fe,"bandpass",1500,900,.9,.2*B,.07,ue);else if(_==="mis")me($,fe,"bandpass",420,2600,1.2,.34,.95,ue,.03),ge($,fe,"sawtooth",190,80,.05,.7,ue);else if(_==="no")me($,fe,"lowpass",700,110,.7,.95*B,1.7,ue),ge($,fe,"sine",75,26,.8*B,.9,ue),me($,fe,"bandpass",2600,1200,.8,.3*B,.16,ue);else if(_==="thep")ge($,fe,"triangle",1250,1180,.12*B,.3,ue),ge($,fe,"triangle",1810,1700,.08*B,.24,ue),me($,fe,"highpass",4e3,4e3,.7,.16*B,.04,ue);else if(_==="nhat"){const Ie=[0,4,7,12,16,19];for(let qe=0;qe<3+B;qe++)ge($,fe,"sine",880*Math.pow(2,Ie[qe]/12),880*Math.pow(2,Ie[qe]/12),.12,.55,ue+qe*.07),ge($,fe,"triangle",1760*Math.pow(2,Ie[qe]/12),1760*Math.pow(2,Ie[qe]/12),.03,.3,ue+qe*.07)}else if(_==="xit")me($,fe,"highpass",2600,1800,.6,.32,1.3,ue,.05);else if(_==="nuoc")me($,fe,"bandpass",900,700,.8,.09,.3,ue,.03);else if(_==="canh")for(let Ie=0;Ie<3;Ie++)ge($,fe,"square",660,660,.05,.16,ue+Ie*.38),ge($,fe,"square",880,880,.05,.16,ue+Ie*.38+.18)}const Ae=_=>Ri(1.15-_/450,0,1);function Ne(_,B,$){if(d.picked++,Bn[_]&&Bn[_].loai==="hang-lau")return qo.add(_,B);const G=(fe,Ie)=>d.ups.push({id:_,ten:fe,undo:Ie});let ue="";if(_==="giap"){const fe=d.armor;d.armor=Math.min(.6,fe+.05*$);const Ie=d.armor-fe;G("Giáp",()=>d.armor=Math.max(0,d.armor-Ie)),ue=`Giáp +${Po(Ie)} → ${Po(d.armor)}`}else if(_==="hoa-luc"){const fe=.1*$;d.fire+=fe,G("Hoả lực",()=>d.fire-=fe),ue=`Hoả lực +${Po(fe)} → ×${so(d.fire)}`}else if(_==="dong-co"){const fe=d.spd;d.spd=Math.min(1.6,fe+.06*$);const Ie=d.spd-fe;G("Tốc độ",()=>d.spd-=Ie),ue=`Tốc độ +${Po(Ie)} → ×${so(d.spd)}`}else if(_==="banh-lai"){const fe=.12*$;d.lai+=fe,G("Lái",()=>d.lai-=fe),ue=`Lái +${Po(fe)} → ×${so(d.lai)}`}else if(_==="than-tau"){const fe=Math.round(20*$);d.hpMax+=fe,d.hp=Math.min(d.hpMax,d.hp+fe),G("Thân tàu",()=>{d.hpMax-=fe,d.hp=Math.min(d.hp,d.hpMax)}),ue=`Thân tàu tối đa +${fe} (hồi ${fe})`,m.number(Be(),"+"+fe,"heal")}else if(_==="radar")d.radar=!0,G("Radar cải tiến",()=>d.radar=!1),ue="Radar hiện mọi thùng hàng và hải tặc ở xa";else if(_==="sung-tieu-lien")d.wp.smg=Math.min(3,d.wp.smg+1),G("Tiểu liên",()=>d.wp.smg=Math.max(0,d.wp.smg-1)),ue=`Ba chiến sĩ ở mũi tàu · cấp ${kl[d.wp.smg]} · tầm 150 m`;else if(_==="sung-may")d.wp.mg=Math.min(3,d.wp.mg+1),d.ammo+=200,G("Súng máy",()=>d.wp.mg=Math.max(0,d.wp.mg-1)),ue=`Súng máy cấp ${kl[d.wp.mg]} · +200 viên (${d.ammo})`;else if(_==="phao-nuoc")d.wp.water=Math.min(3,d.wp.water+1),G("Pháo nước",()=>d.wp.water=Math.max(0,d.wp.water-1)),ue=`Pháo nước cấp ${kl[d.wp.water]} · tầm ${bn.water.range} m`;else if(_==="ten-lua"){const fe=Math.round(3*$);d.wp.missile=!0,d.missiles+=fe,G("Bệ phóng tên lửa",()=>d.wp.missile=!1),ue=`+${fe} quả tên lửa (${d.missiles}) · phím R`}else if(_==="hop-dan"){const fe=Math.round(150*$);d.ammo+=fe,ue=`+${fe} viên 12,7 mm (${d.ammo})`}else _==="binh-chua-chay"?(d.items.ext++,ue=`Bình chữa cháy: ${d.items.ext} · phím Z`):_==="bo-sua-chua"?(d.items.rep++,ue=`Bộ sửa chữa: ${d.items.rep} · phím X`):_==="man-khoi"&&(d.items.smoke++,ue=`Lựu đạn khói: ${d.items.smoke} · phím V`);return D(),Ee=!0,ue}function st(_){return _==="giap"?d.armor<.6:_==="dong-co"?d.spd<1.6:_==="radar"?!d.radar:_==="sung-tieu-lien"?d.wp.smg<3:_==="sung-may"?d.wp.mg<3:_==="phao-nuoc"?d.wp.water<3:_==="hop-dan"?d.wp.mg>0:!0}const Re=(_,B,$)=>a.some(G=>Math.hypot(_-G.grp.position.x-G.ox,B-G.grp.position.z-G.oz)<G.R+$),He=LS({scene:e,camera:t,ship:s,game:o,towers:a,waveH:f,fx:m,isMobile:h,onPickup:Ne,itemOk:st,sfx:Pe,avoid:(_,B)=>Re(_,B,30),canPick:()=>!d.dead}),Be=()=>p.set(s.pos.x,n.position.y+6,s.pos.z).clone(),et=document.createElement("div");et.id="cd",et.innerHTML=`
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
  </div></div>`,document.body.appendChild(et),et.querySelectorAll(".ico[data-i]").forEach(_=>xr(_,_.dataset.i));const Ze=u("cdHud"),xt=u("cdFire"),gt=u("cdMis"),Tt=u("cdBanner"),j=u("cdAim"),Ve=u("cdBoss"),xe={r:et.querySelector("#cdVig .r"),o:et.querySelector("#cdVig .o"),w:et.querySelector("#cdVig .w")};let Ee=!0,Ye="";Ze.addEventListener("click",()=>Ze.classList.toggle("open")),xt.addEventListener("pointerdown",_=>{xt.setPointerCapture(_.pointerId),d.btnFire=!0});for(const _ of["pointerup","pointercancel"])xt.addEventListener(_,()=>d.btnFire=!1);gt.addEventListener("pointerdown",()=>ot()),et.querySelectorAll("#cdItems button").forEach(_=>_.addEventListener("pointerdown",B=>{B.preventDefault(),I(_.dataset.k)})),addEventListener("keydown",_=>{_.repeat||(_.code==="KeyR"&&ot(),_.code==="KeyZ"&&I("ext"),_.code==="KeyX"&&I("rep"),_.code==="KeyV"&&I("smoke"))}),u("cdRevive").onclick=ei,u("cdAgain").onclick=()=>location.reload();let $e=0;function J(_,B,$,G){Tt.querySelector("em").textContent=_,Tt.querySelector("b").textContent=B,Tt.querySelector("span").textContent=$,Tt.classList.toggle("pir",!!G),Tt.classList.remove("in"),Tt.offsetWidth,Tt.classList.add("in"),$e=4.6}function we(_){M=_;const B=XS[_];J(B[0],B[1],B[2],_>=3),_>=3&&Pe("canh"),_===2&&i.toast("Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!","bad"),_===3&&(N=0,ht(0),A=70),_===4&&wi(),_===5&&(A=25)}function Ge(_){Ze.classList.toggle("on",o.started),xt.classList.toggle("on",o.started),gt.classList.toggle("on",o.started&&d.wp.missile),u("cdItems").classList.toggle("on",o.started),d.hpShow+=(d.hp-d.hpShow)*(1-Math.exp(-_*2.5));const B=Ri(d.hp/d.hpMax,0,1);u("cdHpU").style.width=(B*100).toFixed(1)+"%",u("cdHpS").style.width=(Ri(d.hpShow/d.hpMax,0,1)*100).toFixed(1)+"%",u("cdHpU").style.background=B>.5?"":B>.25?"linear-gradient(90deg,#ff9a3c,#ffc24a)":"linear-gradient(90deg,#ff3b30,#ff7a5a)";const $=[Math.ceil(d.hp),d.hpMax,d.burning>0,d.armor,d.fire,d.spd,d.lai,d.wp.smg,d.wp.mg,d.wp.water,d.wp.missile,d.ammo,d.missiles,d.items.ext,d.items.rep,d.items.smoke].join("|");if($===Ye&&!Ee)return;Ye=$,Ee=!1,_e(),u("cdHpT").textContent=`${Math.max(0,Math.ceil(d.hp))}/${d.hpMax}`,u("cdBurn").style.display=d.burning>0?"block":"none",u("cdA").textContent=Po(d.armor),u("cdF").textContent="×"+so(d.fire),u("cdS").textContent="×"+so(d.spd),u("cdL").textContent="×"+so(d.lai);const G=[];d.wp.smg&&G.push(["sung-tieu-lien","Tiểu liên",d.wp.smg,"∞"]),d.wp.mg&&G.push(["sung-may","Súng máy 12,7",d.wp.mg,`${d.ammo} viên`]),d.wp.water&&G.push(["phao-nuoc","Pháo nước",d.wp.water,"∞"]),(d.wp.missile||d.missiles)&&G.push(["ten-lua","Tên lửa",0,`${d.missiles} quả`]);const ue=u("cdWps");ue.innerHTML=G.length?G.map(ke=>`<div class="wp"><i class="ico" data-i="${ke[0]}"></i><b>${ke[1]}</b>${ke[2]?`<em>${kl[ke[2]]}</em>`:""}<span${ke[0]==="sung-may"&&d.ammo===0?' class="out"':""}>${ke[3]}</span></div>`).join(""):'<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>',ue.querySelectorAll(".ico[data-i]").forEach(ke=>xr(ke,ke.dataset.i));const fe=ke=>ke[0]==="sung-may"?String(d.ammo):ke[0]==="ten-lua"?String(d.missiles):"∞",Ie=G.map(ke=>`<span title="${ke[1]}"><i class="ico" data-i="${ke[0]}"></i><b${ke[0]==="sung-may"&&d.ammo===0?' class="out"':""}>${fe(ke)}</b></span>`);d.armor>0&&Ie.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${Po(d.armor)}</b></span>`);const qe=u("cdRow");qe.innerHTML=Ie.length?Ie.join(""):'<span class="none">Chưa có vũ khí</span>',qe.querySelectorAll(".ico[data-i]").forEach(ke=>xr(ke,ke.dataset.i)),gt.querySelector("b").textContent=d.missiles;for(const ke of et.querySelectorAll("#cdItems button")){const Lt=d.items[ke.dataset.k];ke.querySelector("b").textContent=Lt,ke.classList.toggle("none",!Lt)}}const Se=[];function We(_){let B=null,$=_;for(const G of Se)!G.dead&&G.d<$&&!G.passive&&($=G.d,B=G);if(!B)for(const G of Se)!G.dead&&G.d<$&&($=G.d,B=G);for(const G of r)G.lau&&G.state==="chay"&&G.d<$&&($=G.d,B=G);return B}const nt=(_,B)=>B.set(Math.cos(_.head)*_.v,0,-Math.sin(_.head)*_.v),at=()=>Math.max(d.wp.smg?bn.smg.range:0,d.wp.mg?bn.mg.range:0,d.wp.water?bn.water.range:0,d.wp.missile&&d.missiles?bn.missile.range:0),Je=[];function ut(_,B,$,G,ue,fe,Ie=0){const qe=!!B,ke=qe?g.set(B.pos.x,B.g.position.y+1.4,B.pos.z):g.set(s.pos.x,n.position.y+2,s.pos.z),Lt=_.distanceTo(ke)/G,Wt=Math.random()<$;let Jt;if(Wt)qe?Jt=ke.clone().add(nt(B,x).multiplyScalar(Lt)).add(x.set(bt(-1.5,1.5),bt(-.6,1.2),bt(-1.5,1.5))):Jt=n.localToWorld(x.set(bt(-9,8),bt(1.6,4.2),bt(-1.6,1.6))).clone().addScaledVector(i.shipVel,Lt);else{const cs=Math.random()*6.283,hs=bt(3,11);Jt=ke.clone().add(qe?nt(B,x).multiplyScalar(Lt):x.copy(i.shipVel).multiplyScalar(Lt)),Jt.x+=Math.cos(cs)*hs,Jt.z+=Math.sin(cs)*hs,Jt.y=f(Jt.x,Jt.z)}const cn=Jt.clone().sub(_),yn=cn.length();cn.divideScalar(Math.max(yn,.001));const pi=qe&&Math.random()<.1;return Je.push({p:_.clone(),d:cn,sp:G,left:yn,hit:Wt,tgt:B,mine:qe,dmg:pi?ue*1.8:ue,crit:pi,col:fe,fireCh:Ie}),cn}function ft(_){let B=0;for(let $=Je.length-1;$>=0;$--){const G=Je[$],ue=G.sp*_;if(ue>=G.left){G.p.addScaledVector(G.d,G.left),G.hit?G.mine?G.tgt.dead?m.splash(G.p,.5):(Pt(G.tgt,G.dmg,G.p,G.crit),m.sparks(G.p,5)):xn(G.dmg,G.p,G.fireCh):m.splash(G.p,.55),Je.splice($,1);continue}G.p.addScaledVector(G.d,ue),G.left-=ue,B<m.NTR&&m.tracer(B++,G.p,g.copy(G.p).addScaledVector(G.d,-Math.min(7,G.sp*.016)),G.col)}m.tracerEnd(B)}function Pt(_,B,$,G){d.dealt+=B,m.number($,Math.round(B).toString(),G?"crit":""),_.isFoe?Yt(_,B):vt(_,B),Pe("thep",.35*Ae(_.d))}function vt(_,B){_.hp===void 0&&(_.hp=_.hpMax=160),_.state==="chay"&&(_.hp=Math.max(_.hpMax*.25,_.hp-B),_.hp<=_.hpMax*.25+.01&&(_.state="dung",_.prog=0,o.score+=50,i.toast(`Tàu ${_.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`,"good")))}function Yt(_,B){_.dead||(_.hp-=B,_.hitT=.12,_.hp<=0&&an(_))}function xn(_,B,$=0){if(d.dead||d.inv>0||o.over&&!w)return;const G=_*(1-d.armor);d.hp-=G,d.taken+=G,d.flash=Math.min(1,d.flash+.3+G/25),l.shake=Math.max(l.shake,Math.min(.85,.12+G/28)),B&&(m.sparks(B,7),m.number(B,"-"+so(G),"me")),Pe("thep"),$&&d.fireproof<=0&&Math.random()<$&&Xn(),d.hp<=0&&Mn()}function Xn(){d.burning<=0&&i.toast("Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).","bad"),d.burning=30}const Ut=["lau-thuoc","lau-phao","lau-dientu"];function an(_){_.dead=!0,_.sinkT=0,_.hp=0,_.passive?d.seized=(d.seized||0)+1:d.kills++;const B=ua[_.type];o.score+=B.score;const $=x.set(_.pos.x,_.g.position.y+1,_.pos.z);if(m.explode($,B.k),setTimeout(()=>!_.gone&&m.explode(p.set(_.pos.x+bt(-3,3),_.g.position.y+2,_.pos.z+bt(-3,3)),B.k*.6),280),Pe("no",Ae(_.d)*(_.type==="me"?1:.8)),l.shake=Math.max(l.shake,Ri(B.k/(1+_.d/60),.1,.9)),_.passive){for(let G=0;G<2;G++)He.drop(_.pos.x+bt(-9,9),_.pos.z+bt(-9,9),_.loot,Math.random()<.25?2:Math.random()<.5?1:0,"haitac");i.toast(`Đã khống chế ${_.ten.toLowerCase()}! Tang vật trôi trên biển — vớt về khoang.`,"good");return}if(_.type==="me"){He.dropFrom(_.pos.x,_.pos.z,"trum");for(let G=0;G<3;G++)He.drop(_.pos.x+bt(-20,20),_.pos.z+bt(-20,20),Ut[G],3,"trum")}else Math.random()<B.drop&&He.dropFrom(_.pos.x,_.pos.z,"haitac");_.type!=="me"&&Math.random()<.5&&He.drop(_.pos.x+bt(-8,8),_.pos.z+bt(-8,8),Ut[Math.floor(Math.random()*3)],void 0,"haitac"),_.type==="vutrang"&&i.toast("Đã đánh chìm tàu vũ trang Hắc Long!","good"),_===E&&w?(Ve.hidden=!0,E=null,o.score+=1e3,i.toast("Đã đánh chìm tàu mẹ Hắc Long! +1000 điểm. Đợt sau còn mạnh hơn…","good")):_===E&&(Ve.hidden=!0,E=null,Se.forEach(G=>{G.dead||(G.flee=!0)}),setTimeout(()=>i.win("Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…"),2600),M=4.5)}function Mn(){d.dead=!0,d.deadT=0,d.hp=0,d.burning=0,d.deaths++,d.btnFire=!1,L==="votan"&&P--;const _=x.set(s.pos.x,n.position.y+2,s.pos.z);m.explode(_,3.2),setTimeout(()=>m.explode(p.set(s.pos.x+bt(-5,5),n.position.y+3,s.pos.z+bt(-3,3)),2),450),Pe("no",1),l.shake=1,i.toast("Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!","bad")}function Ys(){const _=performance.now()/1e3-o.t0;if(u("cdDeadBody").innerHTML=`<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(_/60)).padStart(2,"0")}:${String(Math.floor(_%60)).padStart(2,"0")}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${o.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${d.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(d.dealt)}</b></div></div>
      <p>${d.ups.length?"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.":"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử."}</p>`,L==="votan"){const B=O(),$=o.score>B.diem||N>B.dot;if(P<=0){const G={diem:Math.max(B.diem,o.score),dot:Math.max(B.dot,N)};try{localStorage.setItem(H,JSON.stringify(G))}catch{}u("cdDeadBody").innerHTML=`<div class="stats">
          <div class="stat"><i>Đợt trụ được</i><b>${N}</b></div>
          <div class="stat"><i>Thời gian</i><b>${String(Math.floor(_/60)).padStart(2,"0")}:${String(Math.floor(_%60)).padStart(2,"0")}</b></div>
          <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div>
          <div class="stat"><i>Tàu mẹ bị đánh chìm</i><b>${F-(E?1:0)}</b></div>
          <div class="stat total"><i>Điểm</i><b>${o.score}${$?" · KỶ LỤC MỚI!":""}</b></div>
          <div class="stat"><i>Kỷ lục</i><b>${G.dot} đợt · ${G.diem} đ</b></div></div>
          <p>Hết 3 mạng. Chế độ vô tận kết thúc.</p>`,u("cdRevive").hidden=!0}else u("cdDeadBody").innerHTML+=`<p><b>Còn ${P} mạng.</b> Tàu được kéo về cầu cảng trụ sở Chi cục, sửa đầy thân tàu.</p>`,u("cdRevive").textContent=`Hồi sinh tại trụ sở (còn ${P} mạng)`}u("cdDead").hidden=!1}function ei(){let _="";if(L==="votan"){d.dead=!1,d.deadShown=!1,d.deadT=0,d.hp=d.hpShow=d.hpMax,d.inv=5,d.burning=0,d.fireproof=3,n.visible=!0,D(),Ee=!0,u("cdDead").hidden=!0,i.toBase&&i.toBase(),i.toast(`Tàu HQ 14-01-09 đã sửa xong tại cầu cảng trụ sở. Còn ${P} mạng.`,"info");return}if(d.ups.length){const B=Math.floor(Math.random()*d.ups.length),$=d.ups.splice(B,1)[0];$.undo(),_=$.ten}d.dead=!1,d.deadShown=!1,d.deadT=0,d.hp=Math.round(d.hpMax*.6),d.hpShow=d.hp,d.inv=5,d.burning=0,d.fireproof=3,n.visible=!0,D(),Ee=!0,s.throttle=Math.max(s.throttle,.5),u("cdDead").hidden=!0,i.toast(_?`Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${_}.`:"Tàu HQ 14-01-09 trở lại chiến đấu.","info")}function I(_){if(!(!o.started||d.dead||!d.items[_])){if(_==="ext"){d.items.ext--,d.burning=0,d.fireproof=10,Pe("xit");for(let B=0;B<40;B++){const $=bt(-8,7),G=bt(-1.8,1.8);n.localToWorld(g.set($,3.4,G)),i.emitW(g.x,g.y,g.z,bt(-2,2),bt(1,4),bt(-2,2),bt(.6,1.2),bt(.4,.8))}i.toast("Đã dập lửa! Chống cháy 10 giây.","good")}if(_==="rep"){if(d.hp>=d.hpMax)return;d.items.rep--;const B=Math.min(40,d.hpMax-d.hp);d.hp+=B,m.number(Be(),"+"+Math.round(B),"heal"),Pe("nhat",0)}_==="smoke"&&(d.items.smoke--,d.smokeT=8,Pe("xit"),i.toast("Thả màn khói! Địch khó ngắm trong 8 giây.","info")),Ee=!0}}const ne=qS(),ve={body:new un(.09,.09,1.1,10),nose:new Wo(.09,.3,10),fin:new Ot(.22,.02,.36)},de={mine:new Ce({color:15265007,roughness:.35,metalness:.4}),foe:new Ce({color:3807770,roughness:.5,metalness:.4}),tip:new Ce({color:12986408,roughness:.4})};function oe(_){const B=new mt,$=new ce(ve.body,_?de.mine:de.foe);$.rotation.z=-Math.PI/2,B.add($);const G=new ce(ve.nose,de.tip);G.rotation.z=-Math.PI/2,G.position.x=.7,B.add(G);for(let fe=0;fe<4;fe++){const Ie=new ce(ve.fin,_?de.mine:de.foe);Ie.position.x=-.45,Ie.rotation.x=fe*Math.PI/4*2,B.add(Ie)}const ue=new Pc(new $a({map:ne,color:new Fe(4,2.4,1),blending:Pi,depthWrite:!1,transparent:!0,fog:!1}));return ue.position.x=-.75,ue.scale.setScalar(_?1.6:1.3),B.add(ue),e.add(B),B}const ze=[],Xe=[];function lt(){const _=bn.missile.range;if(E&&!E.dead&&E.d<_)return E;const B=Ie=>ze.reduce((qe,ke)=>qe+(ke.tgt===Ie?bn.missile.dmg*d.fire:0),0);let $=null,G=_,ue=null,fe=_;for(const Ie of Se)Ie.dead||Ie.d>=_||(Ie.d<fe&&(fe=Ie.d,ue=Ie),Ie.d<G&&B(Ie)<Ie.hp&&(G=Ie.d,$=Ie));return $||ue||We(_)}function ot(){if(!o.started||d.dead||b>0)return;if(!d.wp.missile){o.started&&i.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".',"info");return}if(d.missiles<=0){i.toast("Hết tên lửa.","info");return}const _=lt();if(!_){i.toast("Không có mục tiêu trong tầm 500 m.","info");return}d.missiles--,b=.5,Ee=!0,Ue.updateMatrixWorld(!0);const B=rt[d.missiles%4],$=Ue.localToWorld(B.clone()),G=Ue.localToWorld(B.clone().add(x.set(1,0,0))).sub($).normalize(),ue=oe(!0);ue.position.copy($),ze.push({m:ue,p:$,v:G.clone().multiplyScalar(26),t:0,tgt:_}),m.muzzle($,G,1.6),Pe("mis")}function yt(_,B,$,G,ue){m.explode(_,B);const fe=Math.hypot(_.x-s.pos.x,_.z-s.pos.z);if(Pe("no",Ae(fe)*.85),l.shake=Math.max(l.shake,Ri(B*.9/(1+fe/50),0,.8)),$){ue&&Pt(ue,G,p.set(_.x,_.y+2,_.z),Math.random()<.15);for(const Ie of Se){if(Ie.dead||Ie===ue)continue;const qe=Math.hypot(Ie.pos.x-_.x,Ie.pos.z-_.z);qe<bn.missile.splash&&Pt(Ie,G*.5*(1-qe/bn.missile.splash),p.set(Ie.pos.x,Ie.g.position.y+2,Ie.pos.z),!1)}ue&&ue.isFoe&&!ue.dead&&(ue.burn=6)}}function Et(_){for(let B=ze.length-1;B>=0;B--){const $=ze[B];$.t+=_;const G=$.tgt,ue=G&&!(G.isFoe?G.dead:G.state!=="chay"),fe=Math.min(135,26+$.t*140);if(ue&&$.t>.25){const qe=g.set(G.pos.x,G.g.position.y+1.2,G.pos.z).sub($.p).normalize(),ke=x.copy($.v).normalize();ke.lerp(qe,1-Math.exp(-_*5)).normalize(),$.v.copy(ke).multiplyScalar(fe)}else $.v.setLength(fe);$.p.addScaledVector($.v,_),$.m.position.copy($.p),$.m.quaternion.setFromUnitVectors(g.set(1,0,0),x.copy($.v).normalize()),m.rocketTrail($.p,x,_,1.1);const Ie=ue&&Math.hypot(G.pos.x-$.p.x,G.pos.z-$.p.z)<(G.isFoe?G.m.L*.45+2:6)&&$.p.y<G.g.position.y+7;(Ie||$.t>7||$.p.y<f($.p.x,$.p.z)-.3)&&(yt($.p,1.2,!0,bn.missile.dmg*d.fire,Ie?G:null),e.remove($.m),ze.splice(B,1))}for(let B=Xe.length-1;B>=0;B--){const $=Xe[B];$.u+=$.sp*_/$.L;const G=Math.min(1,$.u);if(g.lerpVectors($.a,$.b,G),g.y+=Math.sin(G*Math.PI)*$.L*.07,x.copy(g).sub($.m.position).normalize(),$.m.position.copy(g),x.lengthSq()>.5&&$.m.quaternion.setFromUnitVectors(p.set(1,0,0),x),m.rocketTrail(g,x,_,.8),$.u>=1){const ue=i.fwd,fe=g.x-s.pos.x,Ie=g.z-s.pos.z,qe=Ri(fe*ue.x+Ie*ue.z,-10,10),ke=Math.hypot(fe-ue.x*qe,Ie-ue.z*qe);yt(g,ke<4.5?1.1:.8,!1),ke<4.5&&xn(16,p.set(g.x,n.position.y+3,g.z),.35),e.remove($.m),Xe.splice(B,1)}}}function ct(_,B){const $=Math.hypot(s.pos.x-B.x,s.pos.z-B.z),G=72,ue=$/G,fe=new C(s.pos.x+i.shipVel.x*ue+bt(-3,3),0,s.pos.z+i.shipVel.z*ue+bt(-3,3));fe.y=f(fe.x,fe.z)+1.2;const Ie=oe(!1);Ie.position.copy(B),Xe.push({m:Ie,a:B.clone(),b:fe,L:Math.max(10,B.distanceTo(fe)),u:0,sp:G}),m.muzzle(B,g.copy(fe).sub(B).normalize(),1.4),Pe("mis")}const Ft={vesselHull:i.vesselHull,shadowy:i.shadowy};let ln=0;function Ht(_,B,$,G){const ue=!!ua[_].passive,fe=ue?BS(Ft,_,G):US(Ft,_);e.add(fe.g);const Ie=document.createElement("div");Ie.className="mk foe"+(_==="me"?" boss":"")+(ue?" lau":""),Ie.innerHTML='<i class="ico"></i><span></span><div class="hpb"><u></u></div>';const qe=_==="xam"?jp.xam:jp[G];xr(Ie.querySelector(".ico"),ue?qe:"co-hai-tac"),u("marks").appendChild(Ie);const ke={isFoe:!0,id:++ln,type:_,m:fe,g:fe.g,pos:new C(B,0,$),head:Math.atan2(-(s.pos.z-$),s.pos.x-B),v:fe.vmax*.6,hp:fe.hp,hpMax:fe.hp,vmax:fe.vmax,d:1e9,dead:!1,sinkT:0,gone:!1,el:Ie,txt:"",orbit:Math.random()<.5?-1:1,gunT:fe.guns.map(()=>bt(0,.5)),burst:bt(0,1),burstOn:!1,rocketT:bt(1.5,3),salvo:0,salvoT:0,launchT:ua[_].launch||0,slow:0,burn:0,bumpT:0,flee:!1,hitT:0,wobble:bt(0,100),passive:ue,loot:qe,ten:ue&&_==="lau"?zS[G].ten:ua[_].ten};return Se.push(ke),ke}function Fn(_,B){for(let $=0;$<40;$++){const G=s.head+bt(-B,B),ue=_+bt(-60,60),fe=s.pos.x+Math.cos(G)*ue,Ie=s.pos.z-Math.sin(G)*ue;if(!Re(fe,Ie,60))return[fe,Ie]}return[s.pos.x+Math.cos(s.head)*_,s.pos.z-Math.sin(s.head)*_]}const Gt=(_,B)=>{const $=pr(Math.atan2(-(B-s.pos.z),_-s.pos.x)-s.head);return Math.abs($)<.6?"phía trước mũi tàu":Math.abs($)>2.5?"phía sau lái":$>0?"mạn trái":"mạn phải"};function ht(_,B=650){const $=Se.filter(ke=>!ke.dead).length,G=Math.max(0,6-$);let ue=_===0?2:Math.min(4,2+Math.floor(_/2)),fe=_===0?0:Math.min(3,Math.floor((_+1)/2));for(;ue+fe>G&&ue>1;)ue--;for(;ue+fe>G&&fe>0;)fe--;if(ue+fe===0||G===0)return;const[Ie,qe]=Fn(B,1.5);for(let ke=0;ke<ue+fe;ke++)Ht(ke<fe?"vutrang":"xuong",Ie+bt(-45,45),qe+bt(-45,45));i.toast(`Hải tặc Hắc Long: ${ue} xuồng cao tốc${fe?` + ${fe} tàu vũ trang`:""} đang lao tới từ ${Gt(Ie,qe)}!`,"bad"),_>0&&Pe("canh")}function wi(_=620){const[B,$]=Fn(_,1.2);E=Ht("me",B,$),Ht("xuong",B+30,$+25),Ht("xuong",B-30,$-25),Ve.hidden=!1,i.toast(`Tàu mẹ Hắc Long xuất hiện ${Gt(B,$)}! Đánh chìm nó!`,"bad")}function jt(_,B,$){const G=ua[_.type],ue=_.pos.x,fe=_.pos.z,Ie=s.pos.x-ue,qe=s.pos.z-fe,ke=Math.hypot(Ie,qe)||1;if(_.d=ke,_.dead)_.sinkT+=B,_.sinkT<6&&m.burn(g.set(_.pos.x,_.g.position.y+1.5,_.pos.z),_.type==="me"?2:1.2,B),_.v*=Math.exp(-B*.8);else{const En=Ie/ke,Yn=qe/ke;let jn,Ti;if(G.passive){if(ke<330||_.hp<_.hpMax)jn=-En,Ti=-Yn,_.v=Math.max(_.v,2);else{_.baseH??=_.head;const zn=_.baseH+Math.sin($*.07+_.wobble)*.6;jn=Math.cos(zn),Ti=-Math.sin(zn)}ke>1700&&(_.gone=!0)}else if(_.flee||o.over&&!w)jn=-En,Ti=-Yn,ke>950&&(_.gone=!0);else{const zn=G.R+Math.sin($*.13+_.wobble)*G.R*.2,Es=Ri((ke-zn)/60,-1.6,1.6);jn=-Yn*_.orbit+En*Es,Ti=En*_.orbit+Yn*Es}for(const zn of Se){if(zn===_||zn.dead)continue;const Es=ue-zn.pos.x,Yo=fe-zn.pos.z,ai=Math.hypot(Es,Yo);ai<45&&ai>.1&&(jn+=Es/ai*(45-ai)/25,Ti+=Yo/ai*(45-ai)/25)}for(const zn of a){const Es=ue-zn.grp.position.x-zn.ox,Yo=fe-zn.grp.position.z-zn.oz,ai=Math.hypot(Es,Yo)||1,Zc=zn.R+70-ai;Zc>0&&(jn+=Es/ai*Zc/28,Ti+=Yo/ai*Zc/28),ai<zn.R+6&&(_.pos.x+=Es/ai*(zn.R+6-ai),_.pos.z+=Yo/ai*(zn.R+6-ai))}const Ki=Math.atan2(-Ti,jn),el=pr(Ki-_.head);_.head+=Ri(el,-G.turn*B,G.turn*B);const Kc=_.vmax*(_.slow>0?.45:1)*(Math.abs(el)>1.2?.75:1);_.v+=(Kc-_.v)*(1-Math.exp(-B*.8))}const Lt=Math.cos(_.head),Wt=-Math.sin(_.head);_.pos.x+=Lt*_.v*B,_.pos.z+=Wt*_.v*B;const Jt=_.m.L*.45+9;if(!_.dead&&!d.dead&&ke<Jt){const En=-Ie/ke,Yn=-qe/ke,jn=Jt-ke;if(_.pos.x+=En*jn*.6,_.pos.z+=Yn*jn*.6,s.pos.x-=En*jn*.4,s.pos.z-=Yn*jn*.4,_.bumpT<=0){_.bumpT=1.2;const Ti=Math.abs(s.v)+_.v*.6,Ki=5+Ti*1.1;xn(Ki,g.set(s.pos.x-En*6,n.position.y+2,s.pos.z-Yn*6)),Pt(_,Ki*2,x.set(_.pos.x,_.g.position.y+2,_.pos.z),!1)}}_.bumpT-=B,_.slow-=B,_.hitT-=B;const cn=_.pos.x,yn=_.pos.z,pi=_.m.L*.35,cs=_.m.B*.45,hs=f(cn+Lt*pi,yn+Wt*pi),$o=f(cn-Lt*pi,yn-Wt*pi),hd=f(cn-Wt*cs,yn+Lt*cs),ud=f(cn+Wt*cs,yn-Lt*cs),hg=_.dead?Math.pow(_.sinkT,1.4)*.55:0;if(_.g.position.set(cn,(hs+$o+hd+ud)/4-(_.type==="me"?.35:.15)-hg,yn),_.g.rotation.set(-Math.atan2(hd-ud,cs*2)*.7+(_.dead?Math.min(.5,_.sinkT*.07):0),_.head,Math.atan2(hs-$o,pi*2)*.8+(_.v>8?.05:0)-(_.dead?Math.min(.35,_.sinkT*.05):0)),_.g.updateMatrixWorld(!0),_.dead){_.sinkT>9&&(_.gone=!0);return}if(ke<800&&_.v>2){const En=50*Math.min(1,_.v/10)*B;for(let Yn=En;Yn>0;Yn-=1)if(Yn>=1||Math.random()<Yn){const jn=cn-Lt*_.m.L*.48,Ti=yn-Wt*_.m.L*.48;if(i.emitW(jn+bt(-1,1),_.g.position.y+.1,Ti+bt(-1,1),-Lt*1.5,.4+Math.random()*1.4,-Wt*1.5,2+Math.random()*2,.5+Math.random()*.6*(_.m.B/4)),_.v>7){const Ki=Math.random()<.5?-1:1,el=cn+Lt*_.m.L*.38,Kc=yn+Wt*_.m.L*.38;i.emitW(el-Wt*Ki*_.m.B*.5,_.g.position.y+.2,Kc+Lt*Ki*_.m.B*.5,-Wt*Ki*2.6,1+Math.random()*2,Lt*Ki*2.6,.7,.4)}}}if(ke<420&&FS(_.m.flag,$,1+_.v/10),_.hp/_.hpMax<.4&&m.blackSmoke(g.set(cn,_.g.position.y+2.5,yn),_.type==="me"?1.6:1,B,Lt*_.v,Wt*_.v),_.burn>0&&(_.burn-=B,m.burn(g.set(cn+bt(-1,1),_.g.position.y+1.6,yn+bt(-1,1)),_.type==="me"?1.6:1,B,Lt*_.v,Wt*_.v),Yt(_,4*B),_.dead))return;const ug=Math.atan2(-qe,Ie);for(const En of _.m.guns)En.yaw.rotation.y+=pr(ug-_.head-En.yaw.rotation.y)*(1-Math.exp(-B*4));if(!(d.dead||_.flee||o.over&&!w||!o.started||!G.gun)){if(_.burst-=B,_.burst<=0&&(_.burstOn=!_.burstOn,_.burst=_.burstOn?G.gun.on:G.gun.off),_.burstOn&&ke<G.gun.range&&_.m.guns.forEach((En,Yn)=>{for(_.gunT[Yn]-=B;_.gunT[Yn]<=0;){_.gunT[Yn]+=1/G.gun.rate;const jn=En.yaw.localToWorld(En.muzzle.clone()),Ti=G.gun.acc*(d.smokeT>0?.25:1)*(1-.35*ke/G.gun.range)*(1-Math.min(.35,Math.abs(s.v)/40)),Ki=ut(jn,null,Ti,380,G.gun.dmg,[3.2,.7,.4],.03);m.muzzle(jn,Ki,_.type==="xuong"?.8:1),Pe("foe",Ae(ke))}}),G.rocket&&(_.rocketT-=B,_.rocketT<=0&&ke<G.rocket.range&&ke>40&&(_.rocketT=G.rocket.every,_.salvo=G.rocket.n,_.salvoT=0),_.salvo>0&&(_.salvoT-=B,_.salvoT<=0))){_.salvo--,_.salvoT=.28;const En=_.m.pods[_.salvo%_.m.pods.length];ct(_,_.g.localToWorld(En.clone()))}G.launch&&(_.launchT-=B,_.launchT<=0&&(_.launchT=G.launch,Se.filter(En=>!En.dead).length<6&&(Ht("xuong",cn-Lt*22,yn-Wt*22),i.toast("Tàu mẹ Hắc Long thả thêm một xuồng cướp!","bad"))))}}let qn=0,Ui=0,$n=0,yo=0;const tn=(_,B,$)=>(n.worldToLocal(p.copy(_)),Math.atan2(-(p.z-$),p.x-B));function Fi(_){const B=d.firing&&!d.dead&&o.started,$=d.wp.smg?We(bn.smg.range):null;if(i.sailors.forEach(ue=>{ue.userData.aim=$?1:0;const fe=$?tn(g.set($.pos.x,$.g.position.y+1,$.pos.z),ue.position.x,ue.position.z):ue.userData.ry0;ue.rotation.y+=pr(fe-ue.rotation.y)*(1-Math.exp(-_*8))}),B&&$)for(qn-=_;qn<=0;){qn+=1/(bn.smg.rate*(1+.25*(d.wp.smg-1)));const ue=i.sailors[yo++%i.sailors.length];ue.updateMatrixWorld(!0);const fe=(ue.userData.rifle?ue.userData.rifle.localToWorld(x.set(.64,.01,0)):ue.localToWorld(x.set(.85,1.34,-.06))).clone(),Ie=ut(fe,$,bn.smg.acc,bn.smg.speed,bn.smg.dmg*d.fire*(1+.5*(d.wp.smg-1)),[3.2,2.6,1.2]);m.muzzle(fe,Ie,.45),Pe("smg"),ue.userData.kick=1}else qn=Math.max(qn,0);const G=d.wp.mg?We(bn.mg.range):null;if(d.wp.mg){const ue=G?tn(g.set(G.pos.x,G.g.position.y+1,G.pos.z),Me.position.x,0):0;if(q.rotation.y+=pr(ue-q.rotation.y)*(1-Math.exp(-_*6)),B&&G&&d.ammo>0)for(Ui-=_;Ui<=0&&d.ammo>0;){Ui+=1/bn.mg.rate,d.ammo--,q.updateMatrixWorld(!0);const fe=q.localToWorld(k.clone()),Ie=ut(fe,G,bn.mg.acc,bn.mg.speed,bn.mg.dmg*d.fire*(1+.35*(d.wp.mg-1)),[4,2.6,.9]);m.muzzle(fe,Ie,1.1),Pe("mg"),l.shake=Math.max(l.shake,.06),d.ammo===0&&i.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".',"bad")}else Ui=Math.max(Ui,0)}if(d.wp.water){const ue=bn.water.range,fe=We(ue),Ie=!fe&&d.burning>0,qe=fe?tn(g.set(fe.pos.x,0,fe.pos.z),ie.position.x,0):Ie?Math.PI:0;if(Y.rotation.y+=pr(qe-Y.rotation.y)*(1-Math.exp(-_*5)),B&&(fe||Ie)){W.updateMatrixWorld(!0);const ke=W.localToWorld(te.clone()),Lt=fe?g.set(fe.pos.x,fe.g.position.y+1.5,fe.pos.z):n.localToWorld(g.set(-3,3.5,0)),Wt=Lt.x-ke.x,Jt=Lt.z-ke.z,cn=Math.hypot(Wt,Jt)||1,yn=34,pi=cn/yn,cs=(Lt.y-ke.y+4.9*pi*pi)/pi;let hs=120*_*(h?.6:1);for(;hs>0;hs-=1)(hs>=1||Math.random()<hs)&&i.emitW(ke.x,ke.y,ke.z,Wt/cn*yn*bt(.95,1.05)+i.shipVel.x,cs*bt(.95,1.05),Jt/cn*yn*bt(.95,1.05)+i.shipVel.z,pi+bt(.2,.6),bt(.3,.6));if($n-=_,$n<=0&&($n=.25,Pe("nuoc")),fe&&pi<4){const $o=(fe.isFoe?4:10)*d.fire*(1+.4*(d.wp.water-1));fe.isFoe?(fe.slow=1.2,fe.burn=0,Yt(fe,$o*_),d.dealt+=$o*_):vt(fe,$o*_)}d.burning>0&&(d.burning=Math.max(0,d.burning-_*(Ie?6:2)))}}b-=_}function So(_){for(const B of r)if(B.hp!==void 0&&B.hp<B.hpMax*.5&&B.d<900&&m.blackSmoke(g.set(B.pos.x,B.g.position.y+2.2,B.pos.z),.7,_,Math.cos(B.head)*B.v,-Math.sin(B.head)*B.v),!(M<2||!B.lau||B.state!=="chay"||B.d>150||d.dead||!o.started||o.over)&&(B.gunT=(B.gunT??bt(0,1))-_,B.gunT<=0)){B.gunT=bt(.35,.8);const $=x.set(B.pos.x-Math.cos(B.head)*2,B.g.position.y+2.2,B.pos.z+Math.sin(B.head)*2).clone(),G=ut($,null,.3*(d.smokeT>0?.25:1),360,1.5,[3,1.6,.6]);m.muzzle($,G,.4),Pe("foe",Ae(B.d)*.7)}}function di(_,B){const $=innerWidth,G=innerHeight,ue=at(),fe=ue&&!d.dead&&o.started?We(ue):null;for(const qe of Se){const ke=qe.el;if(qe.dead||qe.d>1200){ke.style.display="none";continue}if(g.set(qe.pos.x,qe.g.position.y+(qe.type==="me"?15:qe.type==="vutrang"?10:6.5),qe.pos.z).project(t),g.z>1||Math.abs(g.x)>1.05||Math.abs(g.y)>1.05){ke.style.display="none";continue}const Lt=`${qe.ten} · ${Math.round(qe.d)} m`;Lt!==qe.txt&&(qe.txt=Lt,ke.querySelector("span").textContent=Lt),ke.querySelector("u").style.width=(Ri(qe.hp/qe.hpMax,0,1)*100).toFixed(1)+"%",ke.style.display="",ke.classList.toggle("hit",qe.hitT>0);const Wt=(ke.offsetWidth||20)/2+4,Jt=Ri((g.x*.5+.5)*$,Wt,$-Wt);ke.style.transform=`translate(${Jt|0}px,${(-g.y*.5+.5)*G|0}px) translate(-50%,-100%)`,Of(ke,qe.d,qe===fe,"#ff3b30")}if(fe)if(g.set(fe.pos.x,fe.g.position.y+2,fe.pos.z).project(t),g.z<1){const qe=Ri(2600/Math.max(fe.d,20),34,110)*(fe.isFoe&&fe.type==="me"?1.6:1);j.style.display="",j.style.width=j.style.height=qe+"px",j.style.transform=`translate(${(g.x*.5+.5)*$|0}px,${(-g.y*.5+.5)*G|0}px) translate(-50%,-50%) rotate(${(Math.sin(B*2)*6).toFixed(1)}deg)`,j.classList.toggle("fire",d.firing),j.querySelector("b").textContent=`${Math.round(fe.d)} m`}else j.style.display="none";else j.style.display="none";xt.classList.toggle("ready",!!fe),xt.classList.toggle("down",d.firing),E&&(Ve.querySelector("u").style.width=(Ri(E.hp/E.hpMax,0,1)*100).toFixed(1)+"%",Ve.querySelector("span").textContent=`${Math.max(0,Math.ceil(E.hp))}/${E.hpMax} · ${Math.round(E.d)} m`),d.flash*=Math.exp(-_*3.2);const Ie=d.dead?0:Ri(1-d.hp/(d.hpMax*.3),0,1)*(.55+.45*Math.sin(B*6));xe.r.style.opacity=Math.min(1,d.flash+Ie*.7).toFixed(3),xe.o.style.opacity=d.burning>0?(.55+.35*Math.sin(B*9)).toFixed(3):0,xe.w.style.opacity=d.inv>0?(.35+.25*Math.sin(B*12)).toFixed(3):0,u("cdItems").querySelector('[data-k="ext"]').classList.toggle("blink",d.burning>0&&d.items.ext>0),$e>0&&($e-=_,$e<=0&&Tt.classList.remove("in"))}const zi=[new C(-1.5,3.45,.8),new C(5.2,i.deckY(5.2)+.1,-.4),new C(-7,i.deckY(-7)+.1,.5)];function ls(_,B,$){if(d.firing=!!((c.KeyF||d.btnFire||S)&&o.started),o.started&&!o.over){const G=B-o.t0;M===1&&(o.caught>=1||G>180)&&we(2),M===2&&(o.caught>=2||G>330)&&we(3),M===3&&o.caught>=3&&we(4),(M===3||M===5)&&(A-=_,A<=0&&(N++,A=M===5?Math.max(32,60-N*2):70,M===5&&N%5===0&&!E?(F++,wi(650),i.toast(`Đợt ${N}: tàu mẹ Hắc Long thứ ${F} kéo tới!`,"bad")):ht(N),M===5&&J(`ĐỢT ${N}`,N%5===0?"Tàu mẹ Hắc Long":"Hải tặc Hắc Long",L==="votan"?`Còn ${P} mạng · kỷ lục ${O().dot} đợt`:"Các đợt hải tặc mạnh dần. Giữ vững vùng biển!",!0)))}if(o.started&&!d.dead&&i.baseDist&&i.baseDist()<46&&Math.abs(s.v)<6?(d.hp<d.hpMax-.5||d.burning>0)&&(d.healing||(d.healing=!0,i.toast("Cập cầu cảng trụ sở: tổ kỹ thuật đang sửa tàu…","info")),d.burning=0,d.hp=Math.min(d.hpMax,d.hp+d.hpMax*.34*_),Ee=!0,d.hp>=d.hpMax-.5&&(d.hp=d.hpMax,d.healing=!1,i.toast("Đã sửa đầy thân tàu. Ra khơi!","good"),Pe("nhat",0))):d.healing&&(d.healing=!1),o.started&&!d.dead&&d.hp<d.hpMax*.3&&i.baseDist&&i.baseDist()>120&&$-(d.hintT||-99)>45&&(d.hintT=$,i.toast("Thân tàu yếu! Về cầu cảng trụ sở (⌂ trên radar, hải đồ) để sửa đầy.","bad")),d.dead){if(d.deadT+=_,s.throttle=0,s.v*=Math.exp(-_*1.2),n.position.y-=Math.min(6.5,Math.pow(d.deadT,1.5)*.45),n.rotation.x+=Math.min(.32,d.deadT*.06),n.rotation.z-=Math.min(.2,d.deadT*.03),d.deadT<9)for(let G=0;G<3;G++)m.burn(n.localToWorld(g.copy(zi[G])),1.5,_);n.updateMatrixWorld(),d.deadT>3.2&&!d.deadShown&&(d.deadShown=!0,Ys())}else{if(d.burning>0){d.burning-=_,d.hp-=2.5*_,d.burning<=0&&i.toast("Thuỷ thủ đã dập được đám cháy.","info");for(let G=0;G<2;G++)m.burn(n.localToWorld(g.copy(zi[G])),1.1,_,i.shipVel.x,i.shipVel.z);d.hp<=0&&Mn()}else d.hp<d.hpMax*.4&&m.blackSmoke(n.localToWorld(g.copy(zi[0])),1.1,_,i.shipVel.x,i.shipVel.z);d.fireproof-=_,d.smokeT-=_,d.smokeT>0&&m.whiteScreen(s.pos,_),d.inv>0&&(d.inv-=_,n.visible=d.inv<=0||Math.sin($*30)>-.3)}for(let G=Se.length-1;G>=0;G--){const ue=Se[G];jt(ue,_,$),ue.gone&&(e.remove(ue.g),ue.el.remove(),ue.g.traverse(fe=>{fe.isMesh&&fe.geometry&&fe.geometry.dispose()}),Se.splice(G,1),ue===E&&(E=null,Ve.hidden=!0))}So(_),ag(_),Qa.update(_,$),Fi(_),ft(_),Et(_),He.update(_,$),m.update(_,i.renderer.domElement.height/(2*Math.tan(Di.degToRad(t.fov/2)))),!o.over&&Se.some(G=>!G.dead&&!G.passive&&G.d<600)&&(o.mood="duoi"),i.gaChoi&&!y&&o.started&&Math.hypot(s.pos.x-i.gaChoi.position.x,s.pos.z-i.gaChoi.position.z)<250&&(y=!0,i.toast("Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.","info")),Ge(_),di(_,$)}function Kr(_,B,$){const G=$-B;G&&(_==="than-tau"?(d.hpMax+=30*G,d.hp=Math.min(d.hpMax,d.hp+30*G)):_==="giap"?d.armor=Math.min(.78,d.armor+.06*G):_==="hoa-luc"?d.fire+=.15*G:_==="dong-co"?d.spd=Math.min(1.85,d.spd+.06*G):_==="sung-may"?(d.wp.mg=Math.max(d.wp.mg,$),d.ammo+=200*G):_==="xuong"&&Qa.setLevel($),D(),Ee=!0)}const qo=GS({toast:i.toast,sfx:Pe,onStar:Kr}),Qa=WS({scene:e,ship:s,boat:n,H:Ft,W:f,foes:Se,vessels:r,towers:a,fx:m,sfx:Pe,shoot:ut,emitW:i.emitW,inspect:_=>i.inspect(_),toast:i.toast,fire:()=>d.fire,started:()=>o.started&&!d.dead&&!(o.over&&!w)});let jc=6;function ag(_){if(!o.started||o.over&&!w||d.dead||(jc-=_,jc>0)||(jc=18,Se.filter(G=>G.passive&&!G.dead).length>=(L==="votan"?3:2)))return;const[B,$]=Fn(bt(520,820),Math.PI);Math.random()<.3?Ht("xam",B,$):Ht("lau",B,$,["than","go","xang","thuoc","dientu"][Math.floor(Math.random()*5)])}function lg(_="truyen"){L=_;for(const $ of Object.keys(qo.stars))Kr($,0,qo.stars[$]);if(qo.show(),L==="votan"){w=!0,He.chapterOne(),we(5),A=30,J("VÔ TẬN","Tàn quân Hắc Long",`3 mạng · kỷ lục ${O().dot} đợt · ${O().diem} điểm`,!0);return}we(1),He.chapterOne();const B=i.QS;B.get("thu")==="1"&&(Object.assign(d.wp,{smg:2,mg:2,water:1,missile:!0}),d.ammo=800,d.missiles=12,d.items={ext:3,rep:3,smoke:3},d.radar=!0,d.armor=.3,d.hpMax=d.hp=d.hpShow=150,D(),Ee=!0),B.get("haitac")==="1"&&(M=3,N=1,A=70,ht(1,320)),B.get("trum")==="1"&&(M=4,wi(420))}function cg(){M<4.5||(w=!0,o.over=!1,we(5))}return{me:d,foes:Se,fx:m,vp:He,update:ls,start:lg,endless:cg,mode:()=>L,radar(_,B,$,G){He.radar(_,B,$,G,d.radar);for(const ue of Se){if(ue.dead)continue;let[fe,Ie]=B(ue.pos.x,ue.pos.z);const qe=Math.hypot(fe-$,Ie-$)>$-6;if(qe){if(!d.radar&&ue.type!=="me")continue;const cn=Math.atan2(Ie-$,fe-$);fe=$+Math.cos(cn)*($-6),Ie=$+Math.sin(cn)*($-6)}const[ke,Lt]=B(ue.pos.x+Math.cos(ue.head)*10,ue.pos.z-Math.sin(ue.head)*10),Wt=Math.atan2(Lt-Ie,ke-fe),Jt=ue.type==="me"?7:5;_.save(),_.translate(fe,Ie),_.rotate(Wt),_.fillStyle="#ff3b30",_.shadowColor="#ff3b30",_.shadowBlur=8,_.globalAlpha=qe?.7:1,_.beginPath(),_.moveTo(Jt,0),_.lineTo(-Jt*.7,Jt*.65),_.lineTo(-Jt*.7,-Jt*.65),_.closePath(),_.fill(),_.restore()}},map(_,B){He.map(_,B),_.font="700 12px -apple-system,Segoe UI,Roboto,Arial",_.textAlign="center";for(const $ of Se){if($.dead)continue;const[G,ue]=B($.pos.x,$.pos.z);_.fillStyle=$.passive?"#ff9f1a":"#ff3b30",_.beginPath(),_.moveTo(G,ue-7),_.lineTo(G+6,ue+5),_.lineTo(G-6,ue+5),_.fill(),_.fillText($.ten,G,ue-11)}for(const $ of Qa.list){const[G,ue]=B($.pos.x,$.pos.z);_.fillStyle="#4fb3ff",_.beginPath(),_.arc(G,ue,4,0,7),_.fill()}},obj(){if(!o.started)return"";const _=Se.filter(B=>!B.dead&&!B.passive).length;return L==="votan"?`Đợt <b>${N}</b> · ${"♥".repeat(Math.max(0,P))}${E?` · <b>Tàu mẹ ${Math.round(100*E.hp/E.hpMax)} %</b>`:_?` · Hải tặc <b>${_}</b>`:""}`:E?` · <b>Tàu mẹ ${Math.round(100*E.hp/E.hpMax)} %</b>`:_?` · Hải tặc <b>${_}</b>`:""},kh:qo,esc:Qa,seize:_=>qo.seize(_),spawnFoe:Ht,endStats:()=>`<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${d.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${d.picked}</b></div>`,aoHide:()=>[...m.objects,...He.objects(),...ze.map(_=>_.m),...Xe.map(_=>_.m)],snap:()=>({chap:M,hp:Math.round(d.hp),hpMax:d.hpMax,armor:d.armor,fire:d.fire,spd:d.spd,lai:d.lai,burning:d.burning>0,dead:d.dead,wp:{...d.wp},ammo:d.ammo,missiles:d.missiles,items:{...d.items},kills:d.kills,picked:d.picked,foes:Se.filter(_=>!_.dead).map(_=>[_.type,Math.round(_.d),Math.round(_.hp)]),crates:He.crates.filter(_=>!_.picked).map(_=>[_.id,Math.round(Math.hypot(_.root.position.x-s.pos.x,_.root.position.z-s.pos.z))])})}}const YS={caheo:["🐬","Bạn đồng hành của vịnh","Đàn cá heo chạy theo mũi tàu"],buom:["⛵","Cánh buồm nâu","Gặp thuyền buồm truyền thống trên vịnh"],dulich:["📣","Thân thiện với du khách","Kéo còi chào tàu du lịch"],phaohoa:["🎆","Bình yên cho vịnh","Đánh chìm tàu mẹ Hắc Long"],gachoi:["🐓","Qua Hòn Gà Chọi","Đi ngang biểu tượng của vịnh Hạ Long"],diet10:["⚓","Lá chắn vùng biển","Đánh chìm 10 tàu hải tặc"]},Qp="tuantravinh.thanhtich";function jS(i){const{scene:e,boat:t,ship:n,game:s,CD:o}=i,r=(J,we)=>i.waveH(J,we),a=Math.random,l=i.QS.get("batngo");let c=0;const h=()=>{const J=i.getAudio();return J&&i.soundOn()?J:null};function f(J,we,Ge,Se="sine",We=.06,nt=0,at=0){const Je=h();if(!Je)return;const ut=Je.ctx,ft=ut.currentTime+nt,Pt=ut.createOscillator(),vt=ut.createGain();if(Pt.type=Se,Pt.frequency.setValueAtTime(J,ft),we!==J&&Pt.frequency.exponentialRampToValueAtTime(we,ft+Ge),at){const Yt=ut.createOscillator(),xn=ut.createGain();Yt.frequency.value=5.5,xn.gain.value=at,Yt.connect(xn).connect(Pt.frequency),Yt.start(ft),Yt.stop(ft+Ge+.05)}vt.gain.setValueAtTime(1e-4,ft),vt.gain.exponentialRampToValueAtTime(We,ft+Math.min(.06,Ge*.3)),vt.gain.exponentialRampToValueAtTime(1e-4,ft+Ge),Pt.connect(vt).connect(ut.destination),Pt.start(ft),Pt.stop(ft+Ge+.05)}function u(J,we,Ge,Se,We=0,nt=.8,at=.005){const Je=h();if(!Je)return;const ut=Je.ctx,ft=ut.currentTime+We,Pt=ut.createBufferSource();Pt.buffer=Je.buf,Pt.loop=!0;const vt=ut.createBiquadFilter();vt.type=we,vt.frequency.value=Ge,vt.Q.value=nt;const Yt=ut.createGain();Yt.gain.setValueAtTime(1e-4,ft),Yt.gain.exponentialRampToValueAtTime(Se,ft+at),Yt.gain.exponentialRampToValueAtTime(1e-4,ft+J),Pt.connect(vt).connect(Yt).connect(ut.destination),Pt.start(ft,a()*1.5),Pt.stop(ft+J+.05)}const v=(J,we,Ge=400)=>Math.max(.12,Math.min(1,1-Math.hypot(J-n.pos.x,we-n.pos.z)/Ge)),g=(J,we,Ge)=>(we.position.y=Ge,J.add(we),we),x=(J,we,Ge)=>i.towers.every(Se=>Math.hypot(J-Se.grp.position.x-Se.ox,we-Se.grp.position.z-Se.oz)>Se.R+Ge);let p={};try{p=JSON.parse(localStorage.getItem(Qp)||"{}")}catch{p={}}const m=document.createElement("div");m.id="bnBadge",m.innerHTML="<i></i><div><em>Thành tích mới</em><b></b><span></span></div>",document.body.appendChild(m);const d=[];let S=0,M=!1;function N(J){if(!(p[J]&&l!==J)){p[J]=Date.now();try{localStorage.setItem(Qp,JSON.stringify(p))}catch{}d.push(J)}}function A(J){const[we,Ge,Se]=YS[J];m.querySelector("i").textContent=we,m.querySelector("b").textContent=Ge,m.querySelector("span").textContent=Se,m.classList.remove("in"),m.offsetWidth,m.classList.add("in"),M=!0,S=0,[784,988,1175,1568].forEach((We,nt)=>f(We,We,.5,"triangle",.05,nt*.09))}const w=5e3,E=new Float32Array(w*3),b=new Float32Array(w*3),y=new Float32Array(w),L=new Float32Array(w),P=new Float32Array(w*3),F=new Float32Array(w),H=new Float32Array(w),O=new Float32Array(w),U=new Float32Array(w);let V=0;const z=new $t;z.setAttribute("position",new Nt(E,3).setUsage(Gn)),z.setAttribute("aCol",new Nt(b,3).setUsage(Gn)),z.setAttribute("aA",new Nt(y,1).setUsage(Gn)),z.setAttribute("aS",new Nt(L,1).setUsage(Gn));const K=new en({uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec3 aCol; attribute float aA, aS; uniform float uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aS * uScale / max(-mv.z, 1.), 0., 48.); vC = aCol; vA = aA; }`,fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; float d2 = dot(q, q) * 4.; float a = exp(-d2 * 3.) * vA; if (a < .01) discard;
        gl_FragColor = vec4(vC * (1. + 2.5 * exp(-d2 * 14.)), a); }`}),X=new Wr(z,K);X.frustumCulled=!1,X.renderOrder=4,e.add(X);function ee(J,we,Ge,Se,We,nt,at,Je,ut,ft=.985,Pt=6){const vt=V;V=(V+1)%w,E[vt*3]=J,E[vt*3+1]=we,E[vt*3+2]=Ge,P[vt*3]=Se,P[vt*3+1]=We,P[vt*3+2]=nt,F[vt]=0,H[vt]=at,L[vt]=Je,b[vt*3]=ut.r,b[vt*3+1]=ut.g,b[vt*3+2]=ut.b,O[vt]=ft,U[vt]=Pt}function Me(J){for(let we=0;we<w;we++){if(F[we]>=H[we]){y[we]=0;continue}F[we]+=J;const Ge=F[we]/H[we],Se=Math.pow(O[we],J*60);P[we*3]*=Se,P[we*3+1]=P[we*3+1]*Se-U[we]*J,P[we*3+2]*=Se,E[we*3]+=P[we*3]*J,E[we*3+1]+=P[we*3+1]*J,E[we*3+2]+=P[we*3+2]*J,y[we]=(1-Ge)*(Ge>.6?.65+.35*Math.sin(F[we]*38+we):1)}z.attributes.position.needsUpdate=z.attributes.aA.needsUpdate=z.attributes.aS.needsUpdate=z.attributes.aCol.needsUpdate=!0,K.uniforms.uScale.value=i.renderer.domElement.height/(2*Math.tan(Di.degToRad(i.camera.fov/2)))}function q(){const J=new mn(1,28,16),we=J.attributes.position,Ge=[],Se=new Fe(5664906),We=new Fe(13489886),nt=new Fe;for(let at=0;at<we.count;at++){let Je=we.getX(at),ut=we.getY(at),ft=we.getZ(at);const Pt=Je<0?1-.8*Math.pow(-Je,1.25):1-.3*Je*Je;let vt=1.2;Je>.8&&(vt=1.2+(Je-.8)*.9,ut*=.6,ft*=.6),ut*=.36*Pt,ft*=.32*Pt,Je*=vt,we.setXYZ(at,Je,ut+(Je>.85?-.05:0),ft),nt.copy(We).lerp(Se,Di.smoothstep(ut,-.12,.06)),Ge.push(nt.r,nt.g,nt.b)}return J.setAttribute("color",new _t(Ge,3)),J.computeVertexNormals(),J}const k=new Ce({vertexColors:!0,roughness:.22,metalness:.05,emissive:1713712,emissiveIntensity:.4}),ie=new Ce({color:6980246,roughness:.3,side:vn}),Y=q(),W=new ks;W.moveTo(-.28,0),W.quadraticCurveTo(-.2,.32,-.42,.46),W.quadraticCurveTo(.02,.2,.2,0),W.lineTo(-.28,0);const te=new Ur(W,{depth:.05,bevelEnabled:!1});te.translate(0,0,-.025);const be=new ks;be.moveTo(0,0),be.quadraticCurveTo(-.25,.42,-.42,.5),be.quadraticCurveTo(-.22,.1,-.3,0),be.quadraticCurveTo(-.22,-.1,-.42,-.5),be.quadraticCurveTo(-.25,-.42,0,0);const Ue=new Ha(be);Ue.rotateX(Math.PI/2);const rt=[];for(let J=0;J<6;J++){const we=new mt,Ge=new ce(Y,k);we.add(Ge);const Se=new ce(te,ie);Se.position.set(-.05,.28,0),we.add(Se);const We=new ce(Ue,ie);We.position.set(-1.12,0,0),we.add(We);for(const at of[-1,1]){const Je=new ce(te,ie);Je.scale.setScalar(.55),Je.position.set(.35,-.16,.2*at),Je.rotation.set(at*1.2,0,-.5),we.add(Je)}we.traverse(at=>{at.isMesh&&(at.castShadow=!0)});const nt=.95+a()*.3;we.scale.setScalar(nt*2.3),we.visible=!1,e.add(we),rt.push({g:we,fl:We,side:J%2?1:-1,ahead:4+J*4.2+a()*2,lat:9+a()*6,per:2.3,ph:J%3*.22+a()*.1,H:4+a()*1.5,wasUp:!1})}const ye={on:!1,t:0,life:26,next:75+a()*40};function Q(){ye.on=!0,ye.t=0;for(const J of rt)J.g.visible=!0;i.toast("Cá heo! Cả đàn đang nhảy theo mũi tàu.","good"),N("caheo"),f(2600,4200,.2,"sine",.025),f(3e3,4800,.18,"sine",.02,.3)}function R(J){if(!ye.on){ye.next-=J,ye.next<0&&s.started&&!s.over&&n.v>6&&!o.foes.some(Je=>!Je.dead&&Je.d<450)&&x(n.pos.x+i.fwd.x*40,n.pos.z+i.fwd.z*40,40)&&(Q(),ye.next=220+a()*120);return}ye.t+=J;const we=i.fwd.x,Ge=i.fwd.z,Se=Ge,We=-we,nt=Math.min(1,ye.t/3),at=Math.max(0,(ye.t-(ye.life-4))/4);for(const Je of rt){const ut=(c+Je.ph)%Je.per/Je.per,ft=ut<.55&&at<.5,Pt=ut/.55,vt=Je.side*(Je.lat+(1-nt)*30+at*40),Yt=Je.ahead+Math.sin(c*.7+Je.ph)*1.5,xn=n.pos.x+we*Yt+Se*vt,Xn=n.pos.z+Ge*Yt+We*vt,Ut=r(xn,Xn),an=ft?Ut+Je.H*Math.sin(Math.PI*Pt)-.2:Ut-.9-at*3;if(Je.g.position.set(xn,an,Xn),Je.g.rotation.set(0,n.head+Je.side*.55+Math.sin(c*1.3+Je.ph)*.06,ft?Math.cos(Math.PI*Pt)*.7:0,"YXZ"),Je.fl.rotation.z=Math.sin(c*9+Je.ph)*.25,ft!==Je.wasUp){Je.wasUp=ft;for(let Mn=0;Mn<22;Mn++)i.emitW(xn+(a()-.5)*1.6,Ut,Xn+(a()-.5)*1.6,(a()-.5)*3+we*n.v,3+a()*4,(a()-.5)*3+Ge*n.v,1+a()*.6,.8+a()*.7);a()<.6&&u(.35,"bandpass",1300+a()*500,.1*v(xn,Xn,150),0,.7),ft&&a()<.25&&f(2400+a()*600,4200,.16,"sine",.02)}}if(ye.t>ye.life){ye.on=!1;for(const Je of rt)Je.g.visible=!1}}function le(){const J=new mt,we=new Ce({color:4860953,roughness:.85}),Ge=new Ce({color:2299405,roughness:.9}),Se=new ks;Se.moveTo(-11,2.9),Se.quadraticCurveTo(-10,.2,-7,-1.1),Se.lineTo(8,-1.1),Se.quadraticCurveTo(10.6,-.4,11.4,2.2),Se.lineTo(10,1.2),Se.quadraticCurveTo(0,.8,-9.6,1.7),Se.lineTo(-11,2.9);const We=new Ur(Se,{depth:5.4,bevelEnabled:!0,bevelSize:.2,bevelThickness:.2,bevelSegments:2,steps:1,curveSegments:10});We.translate(0,0,-2.7);const nt=We.attributes.position;for(let Ut=0;Ut<nt.count;Ut++){const an=nt.getX(Ut);nt.setZ(Ut,nt.getZ(Ut)*(1-.62*Math.pow(Math.min(1,Math.abs(an)/11.4),2.2)))}We.computeVertexNormals();const at=new ce(We,we);J.add(at);const Je=new ce(new Ot(5,1.7,3.4),Ge);Je.position.set(-6.2,2.2,0),J.add(Je);const ut=new ce(new un(1.9,1.9,5.4,12,1,!1,0,Math.PI),new Ce({color:8084018,roughness:.95}));ut.rotation.z=Math.PI/2,ut.scale.set(.45,1,1),ut.position.set(-6.2,3.05,0),J.add(ut);const ft=new Ce({color:10175522,roughness:.92,side:vn,emissive:5904904,emissiveIntensity:.35}),Pt=new Ce({color:2824976,roughness:.9}),vt=[];for(const[Ut,an,Mn]of[[2,15,8.4],[7.4,11.5,6.2],[-4.2,9.5,5.2]]){const Ys=new ce(new un(.11,.16,an+2,8),Pt);Ys.position.set(Ut,1+(an+2)/2,0),J.add(Ys);const ei=new ks;ei.moveTo(0,0),ei.lineTo(Mn*.95,0),ei.quadraticCurveTo(Mn*1.12,an*.45,Mn*.88,an*.85),ei.lineTo(Mn*.42,an),ei.lineTo(0,an*.92),ei.lineTo(0,0);const I=new Ha(ei,12);I.translate(-Mn*.72,0,0);const ne=new mt;ne.position.set(Ut,2.2,0),J.add(ne);const ve=new ce(I,ft);ne.add(ve);for(let de=0;de<=6;de++){const oe=an*de/6.6,ze=Mn*(de<4?1:1-(de-3)*.17),Xe=new ce(new Ot(ze,.09,.09),Pt);Xe.position.set(-Mn*.72+ze/2,oe,.06),ne.add(Xe)}ne.rotation.y=.32,vt.push(ne)}const Yt=new mt;Yt.position.set(-9.4,2.4,.6),J.add(Yt),g(Yt,new ce(new Ii(.22,.6,4,8),new Ce({color:3885658,roughness:.9})),.5);const xn=new ce(new Wo(.5,.32,16),new Ce({color:14205066,roughness:.8}));xn.position.y=1.18,Yt.add(xn);const Xn=new ce(new mn(.28,12,8),new Ce({color:16726554,emissive:16723984,emissiveIntensity:2.2}));return Xn.position.set(-10.6,3.7,0),J.add(Xn),J.traverse(Ut=>{Ut.isMesh&&(Ut.castShadow=!0,Ut.receiveShadow=!0)}),J.visible=!1,e.add(J),{g:J,sails:vt}}const se=le(),re={on:!1,x:0,z:0,h:0,v:2.6,met:!1,next:50+a()*30};function he(J=300,we=!1){for(let Ge=0;Ge<8;Ge++){const Se=a()<.5?1:-1,We=n.head+Se*(.14+a()*.18),nt=n.pos.x+Math.cos(We)*J,at=n.pos.z-Math.sin(We)*J,Je=n.head-Se*Math.PI/2;if([0,60,120,180].every(ft=>x(nt+Math.cos(Je)*ft,at-Math.sin(Je)*ft,25))||we)return Object.assign(re,{on:!0,x:nt,z:at,h:Je,met:!1}),se.g.visible=!0,!0}return!1}function De(J){if(!re.on){re.next-=J;const Se=i.buoi(),We=Se==="chieu"||Se==="hoanghon"||Se==="binhminh";re.next<0&&s.started&&((We||a()<.3)&&he()?re.next=320+a()*120:re.next=40);return}re.x+=Math.cos(re.h)*re.v*J,re.z-=Math.sin(re.h)*re.v*J;const we=r(re.x,re.z);se.g.position.set(re.x,we-.15,re.z),se.g.rotation.set(Math.sin(c*.8)*.035,re.h,Math.sin(c*.6+1)*.025,"YXZ"),se.sails.forEach((Se,We)=>{Se.rotation.y=.32+Math.sin(c*.5+We)*.04});const Ge=Math.hypot(re.x-n.pos.x,re.z-n.pos.z);if(!re.met&&Ge<140){re.met=!0,i.toast("Thuyền buồm nâu trôi ngang — dáng xưa của vịnh Hạ Long.","info"),N("buom");const Se=[[587,.5],[659,.35],[784,.7],[880,.4],[784,.4],[659,.6],[587,.9],[523,.5],[587,1.2]];let We=.1;for(const[nt,at]of Se)f(nt,nt,at*1.1,"sine",.055,We,7),u(at,"highpass",5e3,.006,We,.5,.05),We+=at}Ge>1100&&(re.on=!1,se.g.visible=!1)}function _e(){const J=new mt,we=new Ce({color:15920870,roughness:.5}),Ge=new Ce({color:2047339,roughness:.5}),Se=new Ce({color:1384492,roughness:.15,metalness:.6}),We=new Ce({color:9329457,roughness:.75}),nt=new ce(new Ot(24,2.2,6.4),we);nt.position.y=.4,J.add(nt);const at=new ce(new un(3.2,3.2,2.2,3,1),we);at.rotation.y=Math.PI/6,at.scale.set(1.3,1,1),at.position.set(12,.4,0),J.add(at);const Je=new ce(new Ot(24.2,.35,6.5),Ge);Je.position.y=.1,J.add(Je);const ut=new ce(new Ot(18,2.4,5.6),we);ut.position.set(-1.5,2.7,0),J.add(ut);const ft=new ce(new Ot(18.1,1,5.7),Se);ft.position.set(-1.5,2.9,0),J.add(ft);const Pt=new ce(new Ot(18.6,.2,6),We);Pt.position.set(-1.5,4,0),J.add(Pt);const vt=new ce(new Ot(12,.18,6.1),new Ce({color:12010284,roughness:.7}));vt.position.set(-4,6.6,0),J.add(vt);for(const Ut of[-9.6,-4,1.6])for(const an of[-2.8,2.8]){const Mn=new ce(new un(.07,.07,2.5,6),We);Mn.position.set(Ut,5.3,an),J.add(Mn)}for(const Ut of[-3,3]){const an=new ce(new Ot(18.6,.06,.06),we);an.position.set(-1.5,4.9,Ut),J.add(an)}const Yt=[16734810,16763210,5227511,8315018,16777215,16747224,16752704],xn=new Ce({color:14726284,roughness:.8}),Xn=[];for(let Ut=0;Ut<12;Ut++){const an=new mt,Mn=Ut%2?1:-1;an.position.set(-9.5+(Ut>>1)*3.1+a()*.6,4.1,Mn*(2.3+a()*.3)),J.add(an);const Ys=new Ce({color:Yt[Ut%Yt.length],roughness:.8});g(an,new ce(new Ii(.22,.55,4,8),Ys),.55),g(an,new ce(new mn(.17,10,8),xn),1.2);const ei=new mt;ei.position.set(0,.95,Mn*.24),an.add(ei),g(ei,new ce(new Ot(.09,.62,.09),xn),.3),Xn.push({p:an,arm:ei,ph:a()*6,side:Mn})}return J.traverse(Ut=>{Ut.isMesh&&(Ut.castShadow=!0,Ut.receiveShadow=!0)}),J.visible=!1,e.add(J),{g:J,people:Xn}}const D=_e(),T={on:!1,x:0,z:0,h:0,v:4,honked:!1,cheer:0,next:120+a()*60,seen:!1};function Z(J=320,we=!1){for(let Ge=0;Ge<8;Ge++){const We=Math.sin(n.head),nt=Math.cos(n.head),at=1*(30+a()*14),Je=n.pos.x+i.fwd.x*J-We*at,ut=n.pos.z+i.fwd.z*J-nt*at,ft=n.head+Math.PI;if([0,100,200,300].every(vt=>x(Je+Math.cos(ft)*vt,ut-Math.sin(ft)*vt,30))||we)return Object.assign(T,{on:!0,x:Je,z:ut,h:ft,honked:!1,cheer:0,seen:!1}),D.g.visible=!0,!0}return!1}function pe(){for(let J=0;J<5;J++)u(1.6+a(),"bandpass",700+a()*900,.07,J*.22,1.2,.25);for(let J=0;J<7;J++){const we=420+a()*300;f(we,we*1.8,.45,"triangle",.025,.1+a()*1.4,12)}for(let J=0;J<34;J++)u(.05,"highpass",1800+a()*1500,.08,.15+a()*2.2,.6,.002)}function me(J){if(!T.on){T.next-=J,T.next<0&&s.started&&!s.over&&!o.foes.some(We=>!We.dead&&We.d<500)&&(Z()?T.next=300+a()*120:T.next=30);return}T.x+=Math.cos(T.h)*T.v*J,T.z-=Math.sin(T.h)*T.v*J;const we=r(T.x,T.z),Ge=Math.hypot(T.x-n.pos.x,T.z-n.pos.z);D.g.position.set(T.x,we-.3,T.z),D.g.rotation.set(Math.sin(c*.7)*.02,T.h,Math.sin(c*.5)*.015,"YXZ"),T.cheer=Math.max(0,T.cheer-J);const Se=T.cheer>0;for(const We of D.people)We.arm.rotation.x=We.side*(Ge<220||Se?.35+Math.sin(c*(Se?14:6)+We.ph)*.45:2.9),We.p.position.y=4.1+(Se?Math.abs(Math.sin(c*9+We.ph))*.35:0);if(Se&&a()<J*30){const We=[16730698,16766282,5227511,8315018,16747224].map(nt=>new Fe(nt));for(let nt=0;nt<6;nt++)ee(T.x+(a()-.5)*14,we+5.5,T.z+(a()-.5)*5,(a()-.5)*4,5+a()*4,(a()-.5)*4,2.6,.32,We[nt%5],.95,3.5)}Ge>1200&&(T.on=!1,D.g.visible=!1)}function ge(){!T.on||T.honked||Math.hypot(T.x-n.pos.x,T.z-n.pos.z)>170||(T.honked=!0,T.cheer=5,setTimeout(pe,500),s.score+=100,o.me.items.rep+=1,i.toast("Du khách hò reo chào tàu Hải quan! +100 điểm, +1 bộ sửa chữa","good"),N("dulich"))}const Pe=new mt;Pe.position.set(-9.3,1.45,0),Pe.visible=!1,t.add(Pe);const Ae=new ce(new un(.06,.08,8,8),new Ce({color:14278114,metalness:.7,roughness:.3}));Ae.position.y=4,Pe.add(Ae);const Ne=new Mi(3.6,2.4,24,10);Ne.translate(-1.8,-1.2,0);const st=Ne.attributes.position.array.slice(),Re=(()=>{const J=document.createElement("canvas");J.width=360,J.height=240;const we=J.getContext("2d");we.fillStyle="#da251d",we.fillRect(0,0,360,240),we.fillStyle="#ffde00",we.beginPath();for(let Se=0;Se<10;Se++){const We=-Math.PI/2+Se*Math.PI/5,nt=Se%2?31:80;we.lineTo(180+Math.cos(We)*nt,126+Math.sin(We)*nt)}we.fill();const Ge=new gn(J);return Ge.colorSpace=kt,Ge})(),He=new ce(Ne,new Ce({map:Re,side:vn,roughness:.65,emissive:16777215,emissiveMap:Re,emissiveIntensity:.25}));He.castShadow=!0,Pe.add(He);const Be={on:!1,t:0,next:0,rockets:[],flagT:0,n:0};let et=null,Ze={phaohoa:!1};const xt=[16726832,16766282,16777215,16738874,16770688].map(J=>new Fe(J).multiplyScalar(1.6));function gt(){Be.on=!0,Be.t=0,Be.next=0,Be.n=0,Pe.visible=!0,Be.flagT=0,i.toast("Pháo hoa rực sáng trên vịnh — cờ đỏ sao vàng tung bay!","good"),N("phaohoa")}const Tt=new C;function j(){const J=i.camera,we=J.getWorldDirection(Tt),Ge=Math.atan2(-we.z,we.x)+(a()-.5)*.38,Se=120+a()*100,We=J.position.x+Math.cos(Ge)*Se,nt=J.position.z-Math.sin(Ge)*Se;Be.rockets.push({x:We,y:2,z:nt,vy:30+a()*9,t:0,burst:1.15+a()*.4,col:xt[a()*xt.length|0],col2:xt[a()*xt.length|0]}),f(500,1500,1.1,"sine",.018*v(We,nt,300))}function Ve(J){const we=i.isMobile?140:220,Ge=20+a()*8,Se=a()<.3;for(let at=0;at<we;at++){let Je,ut,ft;if(Se){const vt=at/we*Math.PI*2;Je=Math.cos(vt),ut=Math.sin(vt)*.3,ft=Math.sin(vt)}else{const vt=a()*2-1,Yt=a()*Math.PI*2,xn=Math.sqrt(1-vt*vt);Je=xn*Math.cos(Yt),ut=vt,ft=xn*Math.sin(Yt)}const Pt=Ge*(.85+a()*.3);ee(J.x,J.y,J.z,Je*Pt,ut*Pt,ft*Pt,1.8+a()*.9,1.5,at%3?J.col:J.col2,.955,7)}const We=Math.hypot(J.x-n.pos.x,J.z-n.pos.z)/340,nt=v(J.x,J.z,500);u(1.4,"lowpass",260,.32*nt,We,.7,.01);for(let at=0;at<14;at++)u(.03,"highpass",4500,.05*nt,We+.4+a()*1.2,.5,.002)}function xe(J){if(et)et.dead&&!Ze.phaohoa&&(Ze.phaohoa=!0,setTimeout(gt,1800));else{const Ge=o.foes.find(Se=>Se.type==="me"&&!Se.dead);Ge&&(et=Ge)}if(Pe.visible){Be.flagT+=J;const Ge=Math.min(1,Be.flagT/3.2),Se=Ge*Ge*(3-2*Ge);He.position.y=2.6+Se*5.3;const We=Ne.attributes.position,nt=.6+Math.min(1,Math.abs(n.v)/12);for(let at=0;at<We.count;at++){const Je=st[at*3],ut=st[at*3+1],ft=-Je;We.setZ(at,Math.sin(ft*1.9-c*7.5*nt)*.2*ft*.5+Math.sin(ft*3.1-c*11+ut)*.05*ft),We.setY(at,ut-ft*ft*.012)}We.needsUpdate=!0,Ne.computeVertexNormals()}if(!Be.on)return;Be.t+=J,Be.next-=J;const we=l==="phaohoa"?60:20;Be.next<0&&Be.t<we&&(j(),a()<.4&&j(),Be.next=.45+a()*.6);for(let Ge=Be.rockets.length-1;Ge>=0;Ge--){const Se=Be.rockets[Ge];Se.t+=J,Se.vy-=9*J,Se.y+=Se.vy*J,ee(Se.x+(a()-.5)*.3,Se.y,Se.z+(a()-.5)*.3,0,-2,0,.5,.7,xt[1],.95,2),Se.t>Se.burst&&(Ve(Se),Be.rockets.splice(Ge,1))}Be.t>we+3&&!Be.rockets.length&&(Be.on=!1)}function Ee(){s.started&&(i.gaChoi&&!p.gachoi&&Math.hypot(n.pos.x-i.gaChoi.position.x,n.pos.z-i.gaChoi.position.z)<250&&N("gachoi"),!p.diet10&&o.me.kills>=10&&N("diet10"))}function Ye(J){J==="caheo"?Q():J==="buom"?(he(110,!0),re.v=3.2):J==="dulich"?Z(150,!0):J==="phaohoa"&&gt()}let $e=!l;return{onHorn:ge,trigger:Ye,snap:()=>({test:l,caheo:ye.on,buom:re.on,dulich:T.on,phaohoa:Be.on,co:Pe.visible,huyhieu:M?m.querySelector("b").textContent:"",chao:T.honked,tauDL:T.on?[Math.round(T.x-n.pos.x),Math.round(T.z-n.pos.z),D.g.visible]:null,ca:rt[0].g.visible?rt.map(J=>[Math.round(J.g.position.x-n.pos.x),Math.round(J.g.position.y*10)/10,Math.round(J.g.position.z-n.pos.z)]).slice(0,2):[]}),update(J,we){c=we,!$e&&s.started&&c>1.5&&($e=!0,Ye(l)),R(J),De(J),me(J),xe(J),Ee(),Me(J),!M&&d.length&&A(d.shift()),M&&(S+=J,S>(l?12:3.4)&&(m.classList.remove("in"),M=!1))}}}const Bl=[[0,.8],[.035,.58],[.09,.66],[.2,.93],[.33,1],[.46,.9],[.58,.7],[.68,.57],[.76,.6],[.84,.63],[.91,.53],[.96,.36],[.99,.14],[1,0]],KS=i=>{for(let e=1;e<Bl.length;e++)if(i<=Bl[e][0]){const[t,n]=Bl[e-1],[s,o]=Bl[e],r=(i-t)/(s-t),a=r*r*(3-2*r);return n+(o-n)*a}return 0};function ZS(i){const{ROCK_MAT:e,TREE_GEO:t,TREE_MAT:n,fbm3:s,hash3:o,smooth:r,isMobile:a}=i,l=new mt;function c(u,v,g,x){const p=a?56:104,m=a?50:96,d=new un(1,1,1,p,m,!1);d.translate(0,.5,0);const S=d.attributes.position,M=new Float32Array(S.count);for(let V=0;V<S.count;V++){const z=S.getX(V),K=Math.min(1,Math.max(0,S.getY(V))),X=S.getZ(V),ee=Math.atan2(X,z),Me=Math.cos(ee),q=Math.sin(ee),k=Math.hypot(z,X),ie=s(Me*1.7+g,K*3,q*1.7)-.47,Y=1-Math.abs(2*s(Me*8+g,K*1.6,q*8)-1),W=s(Me*6+g,K*14,q*6)-.47;let te=KS(K);te+=.46*Math.exp(-Math.pow((K-.83)/.032,2))*Math.pow(Math.max(0,Me),10),te+=.1*Math.exp(-Math.pow((K-.3)/.12,2))*Math.max(0,Me),te+=.2*Math.exp(-Math.pow((K-.6)/.08,2))*Math.pow(Math.max(0,-Me),3),te+=.06*r(.9,.97,K)*(1-r(.97,1,K))*Math.abs(Math.sin(Me*9))*(1-Math.abs(q));const be=1-.16*Math.exp(-Math.pow((K-.03)/.025,2)),Ue=Math.max(0,te*be*(1+ie*.32+(Y-.7)*.2+W*.09))*k,rt=x*Math.pow(r(.3,1,K),1.25);S.setXYZ(V,(Me*Ue+rt)*v,K*u*(1+.04*ie),q*Ue*.74*v),M[V]=K}d.computeVertexNormals();const N=d.attributes.normal,A=[],w=[],E=new Fe(14866104),b=new Fe(10392186),y=new Fe(4012593),L=new Fe(4871732),P=new Fe(6064694),F=new Fe(2837023);for(let V=0;V<S.count;V++){const z=S.getX(V),K=M[V],X=S.getZ(V),ee=E.clone().lerp(b,s(z*.4,K*9+g,X*.4)*.95);K<.07&&ee.lerp(K<.025?L:y,1-K/.07);const Me=Di.clamp((N.getY(V)-.3)*2.4+(s(z*.35+g,K*5,X*.35)-.5)*3,0,1)*r(.5,.7,K);ee.lerp(P.clone().lerp(F,s(z*.5,K*7,X*.5+g)),Me*.9),A.push(ee.r,ee.g,ee.b),Me>.45&&o(z*3.1+g,K*41,X*2.7)<.08&&w.push(V)}d.setAttribute("color",new _t(A,3));const H=new ce(d,e);H.castShadow=H.receiveShadow=!0;const O=new mt;O.add(H);const U=Math.min(w.length,a?26:48);if(U){const V=new ms(t,n,U),z=new dt,K=new bi,X=new C(0,1,0),ee=new C,Me=new C,q=new Fe;for(let k=0;k<U;k++){const ie=w[Math.floor(o(k*1.3,g,7.7)*w.length)];ee.set(N.getX(ie),N.getY(ie),N.getZ(ie)),K.setFromUnitVectors(X,ee.lerp(X,.6).normalize());const Y=.7+Math.pow(o(k,g,2.2),2)*1.3;Me.set(Y*(1+.5*o(k,1,g)),Y*.9,Y*(1+.5*o(k,2,g))),z.compose(new C(S.getX(ie),S.getY(ie)+Y*.3,S.getZ(ie)),K,Me),V.setMatrixAt(k,z),V.setColorAt(k,q.setHex(4024874).lerp(new Fe(1915415),o(k,g,5.5)).lerp(new Fe(8034882),o(g,k,1.1)*.4))}V.castShadow=!0,O.add(V)}return O}const h=c(42,8,3.7,.36);h.position.set(0,-1.5,-10.5),h.rotation.y=-Math.PI/2,l.add(h);const f=c(33,6.5,8.3,.36);return f.position.set(0,-1.5,9),f.rotation.y=Math.PI/2,l.add(f),l.userData.model="ga-choi",{grp:l,cols:[{ox:0,oz:-10.5,R:7.4},{ox:0,oz:9,R:6}]}}const wt={x:0,z:0,quayZ:-4.5,x0:-450,x1:150},JS="./";function QS(i){return new Promise(e=>{const t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=i})}function eb(i){const{scene:e,towers:t,renderer:n,isMobile:s}=i,o=i.vr||Math.random,r=new mt;r.name="tru-so",e.add(r);const a=n.capabilities.getMaxAnisotropy(),l=Q=>(Q.castShadow=Q.receiveShadow=!0,Q),c=(Q,R,le,se,re=r)=>(Q.position.set(R,le,se),re.add(l(Q)),Q),h=(Q,R,le,se)=>new ce(new Ot(Q,R,le),se),f=(Q,R,le,se,re=16)=>new ce(new un(Q,R,le,re),se),u=(Q,R=!0,le)=>{const se=new gn(Q);return R&&(se.colorSpace=kt),se.anisotropy=a,le&&(se.wrapS=se.wrapT=Wn,se.repeat.set(le[0],le[1])),se},v=(Q,R)=>{const le=document.createElement("canvas");return le.width=Q,le.height=R,[le,le.getContext("2d")]},g=(()=>{const[Q,R]=v(512,512);R.fillStyle="#b9b6ad",R.fillRect(0,0,512,512);for(let le=0;le<9e3;le++){const se=150+o()*70|0;R.fillStyle=`rgba(${se},${se-2},${se-8},0.35)`,R.fillRect(o()*512,o()*512,2,2)}for(let le=0;le<60;le++)R.fillStyle=`rgba(70,66,58,${(.03+o()*.06).toFixed(2)})`,R.beginPath(),R.arc(o()*512,o()*512,10+o()*60,0,7),R.fill();R.strokeStyle="rgba(60,58,52,0.45)",R.lineWidth=2;for(let le=0;le<=512;le+=128)R.beginPath(),R.moveTo(le,0),R.lineTo(le,512),R.moveTo(0,le),R.lineTo(512,le),R.stroke();return u(Q,!0,[1,1])})(),x=2.2;{const Q=wt.x1-wt.x0,R=230,le=g.clone();le.repeat.set(Q/16,R/16),le.needsUpdate=!0;const se=new Ce({map:le,roughness:.92,bumpMap:le,bumpScale:.6}),re=c(h(Q,8,R,se),(wt.x0+wt.x1)/2,x-4,wt.quayZ-R/2);re.castShadow=!1;const[he,De]=v(1024,128),_e=De.createLinearGradient(0,0,0,128);_e.addColorStop(0,"#a9a69c"),_e.addColorStop(.45,"#8e8b80"),_e.addColorStop(.62,"#4d5a49"),_e.addColorStop(1,"#1e2a24"),De.fillStyle=_e,De.fillRect(0,0,1024,128);for(let Be=0;Be<260;Be++){De.fillStyle=`rgba(30,40,32,${(.1+o()*.2).toFixed(2)})`;const et=o()*1024;De.fillRect(et,60+o()*20,1+o()*3,20+o()*48)}const D=u(he,!0,[Q/24,1]),T=c(new ce(new Mi(Q,7),new Ce({map:D,roughness:.95})),(wt.x0+wt.x1)/2,x-3.5,wt.quayZ+.02);T.castShadow=!1,c(h(Q,.03,.35,new Ce({color:15184918,roughness:.6})),(wt.x0+wt.x1)/2,x+.016,wt.quayZ-.4).castShadow=!1;const Z=new un(.42,.42,2.6,14,1,!1,0,Math.PI),pe=new Ce({color:1382170,roughness:.85}),me=Math.floor(Q/7),ge=new ms(Z,pe,me),Pe=new un(.22,.28,.7,14),Ae=new Ce({color:2830133,roughness:.55,metalness:.6}),Ne=new ms(Pe,Ae,Math.ceil(me/2)),st=new dt,Re=new bi().setFromAxisAngle(new C(0,1,0),-Math.PI/2);let He=0;for(let Be=0;Be<me;Be++){const et=wt.x0+4+Be*7;st.compose(new C(et,x-1.6,wt.quayZ),Re,new C(1,1,1)),ge.setMatrixAt(Be,st),Be%2===0&&(st.makeTranslation(et+3.5,x+.35,wt.quayZ-.9),Ne.setMatrixAt(He++,st))}Ne.count=He,r.add(l(ge),l(Ne))}{const Q=new Mi(1400,900,120,80);Q.rotateX(-Math.PI/2);const R=Q.attributes.position,le=new Float32Array(R.count*3);for(let re=0;re<R.count;re++){const he=R.getX(re),De=R.getZ(re)-450,_e=-De,D=Math.sin(he*.011)*.5+Math.sin(he*.027+1.3)*.3+Math.sin(he*.004-.7)*.6,T=Math.max(0,Math.min(1,_e/260))*(38+70*(.5+.5*D))+Math.sin(he*.06+De*.05)*2.5;R.setY(re,T),R.setZ(re,De);const Z=.75+o()*.25,pe=T>4?1:.6;le.set([.13*Z*pe+(1-pe)*.45,.24*Z*pe+(1-pe)*.43,.11*Z*pe+(1-pe)*.38],re*3)}Q.setAttribute("color",new Nt(le,3)),Q.computeVertexNormals();const se=new ce(Q,new Ce({vertexColors:!0,roughness:1}));if(se.position.set((wt.x0+wt.x1)/2,x-.3,wt.quayZ-226),se.receiveShadow=!0,r.add(se),i.TREE_GEO){const re=s?500:1400,he=new ms(i.TREE_GEO,i.TREE_MAT,re),De=new Fe;let _e=0;for(let D=0;D<re*3&&_e<re;D++){const T=(o()-.5)*1380,Z=-o()*880+450,pe=Math.round((T+700)/1400*120)+Math.round((Z+450)/900*80)*121,me=R.getY(Math.max(0,Math.min(R.count-1,pe)));if(me<5)continue;const ge=5+o()*6;e0.compose(t0(se.position.x+T,se.position.y+me-1,se.position.z+R.getZ(Math.max(0,Math.min(R.count-1,pe)))),tb,t0(ge,ge*(.9+o()*.6),ge)),he.setMatrixAt(_e,e0),he.setColorAt(_e,De.setRGB(.16+o()*.08,.3+o()*.12,.12+o()*.05)),_e++}he.count=_e,he.castShadow=!1,r.add(he)}}const p=-12,m=-56,d=52,S=18,M=3.7,N=6,A=N*M+1.2,w=m+S/2;function E(Q,R,le){const re=Math.round(Q*40),he=Math.round(A*40),[De,_e]=v(re,he),[D,T]=v(re,he),[Z,pe]=v(re,he),me=Ae=>he-Ae*40;_e.fillStyle="#e8dcb9",_e.fillRect(0,0,re,he);for(let Ae=0;Ae<re*he/60;Ae++){const Ne=o()<.5?255:120;_e.fillStyle=`rgba(${Ne},${Ne},${Ne-20},0.03)`,_e.fillRect(o()*re,o()*he,3,3)}T.fillStyle="rgb(0,235,0)",T.fillRect(0,0,re,he),pe.fillStyle="#000",pe.fillRect(0,0,re,he);const ge=(Ae,Ne,st,Re)=>{const He=_e.createLinearGradient(0,me(Ne+Re),0,me(Ne));He.addColorStop(0,"#8ea7b8"),He.addColorStop(.5,"#4b6476"),He.addColorStop(1,"#2b3c4a"),_e.fillStyle=He,_e.fillRect(Ae*40,me(Ne+Re),st*40,Re*40),T.fillStyle="rgb(0,18,150)",T.fillRect(Ae*40,me(Ne+Re),st*40,Re*40);for(let Be=Ae;Be<Ae+st-.1;Be+=1.3)o()<.55&&(pe.fillStyle=`rgba(255,${200+o()*40|0},${130+o()*50|0},${(.55+o()*.45).toFixed(2)})`,pe.fillRect(Be*40,me(Ne+Re),1.3*40,Re*40));_e.fillStyle="#d9d5cc",T.fillStyle="rgb(0,120,60)";for(let Be=Ae;Be<=Ae+st+.01;Be+=1.3)_e.fillRect(Be*40-2,me(Ne+Re),4,Re*40),T.fillRect(Be*40-2,me(Ne+Re),4,Re*40);_e.fillRect(Ae*40,me(Ne+Re*.72)-2,st*40,4)},Pe=R?[[1.2,R[0]-.6],[R[1]+.6,Q-1.2]]:[[1.2,Q-1.2]];le&&(Pe[0][0]=5.2);for(let Ae=1;Ae<N;Ae++){const Ne=Ae*M;for(const[st,Re]of Pe)ge(st,Ne+.9,Re-st,1.9);_e.fillStyle="#6f513c",_e.fillRect(0,me(Ne+.75),re,.38*40),_e.fillStyle="rgba(40,28,20,0.5)",_e.fillRect(0,me(Ne+.38),re,3)}for(const[Ae,Ne]of Pe)ge(Ae,.4,Ne-Ae,2.9);if(le){_e.fillStyle="#373c43",_e.fillRect(0,me(A-.6),4.6*40,(A-.6-M)*40),T.fillStyle="rgb(0,90,90)",T.fillRect(0,me(A-.6),4.6*40,(A-.6-M)*40);for(let Ae=0;Ae<4.6;Ae+=.55)_e.fillStyle="rgba(0,0,0,0.35)",_e.fillRect(Ae*40,me(A-.6),3,(A-.6-M)*40)}return _e.fillStyle="#d6c9a6",_e.fillRect(0,0,re,.6*40),[u(De),u(D,!1),u(Z)]}const b=[],y=([Q,R,le])=>{const se=new Ce({map:Q,roughnessMap:R,metalnessMap:R,roughness:1,metalness:1,emissiveMap:le,emissive:16777215,emissiveIntensity:0,envMapIntensity:1.2});return b.push(se),se},L=[d/2-4.6,d/2+4.6],P=y(E(d,L,!0)),F=y(E(d,null,!1)),H=y(E(S,null,!1)),O=new Ce({color:14866099,roughness:.85});c(new ce(new Ot(d,A,S),[H,H,O,O,P,F]),p,x+A/2,m);const U=new Ce({color:7032120,roughness:.6,metalness:.2});for(let Q=1;Q<N;Q++){const R=x+Q*M+.56;c(h(d+.6,.18,.7,U),p,R,w+.32),c(h(d+.6,.06,.5,U),p,R+2.95,w+.24);for(const le of[-1,1])c(h(.7,.18,S+.6,U),p+le*(d/2+.32),R,m)}const V=(()=>{const[Q,R]=v(256,512);R.fillStyle="#2c3036",R.fillRect(0,0,256,512);for(let le=0;le<256;le+=16)R.fillStyle="#4a5058",R.fillRect(le,0,6,512),R.fillStyle="rgba(0,0,0,0.45)",R.fillRect(le+6,0,3,512);return u(Q,!0,[3,6])})(),z=9.2,K=A+2.4;c(h(z,K,2.2,new Ce({map:V,roughness:.5,metalness:.5})),p,x+K/2,w+.6);const X=c(h(5.2,5.2,.3,new Ce({color:16052972,roughness:.4})),p,x+A-3.6,w+1.8),ee=new Ce({transparent:!0,roughness:.35,metalness:.25,alphaTest:.1}),Me=c(new ce(new Dc(2.15,48),ee),p,X.position.y,w+1.97);Me.castShadow=!1;const q=new Ce({color:13148750,roughness:.28,metalness:.85});for(let Q=-3;Q<=3;Q++)Q!==0&&c(f(.42,.42,M-.1,q,24),p+Q*7.2,x+(M-.1)/2,w+1.6);c(h(z+4,.5,6,new Ce({color:15525590,roughness:.5})),p,x+M+.1,w+3.2);const k=(()=>{const[Q,R]=v(2048,256);return R.fillStyle="#1b2d57",R.fillRect(0,0,2048,256),R.fillStyle="#f3cf6a",R.textAlign="center",R.textBaseline="middle",R.font='900 92px "Be Vietnam Pro", Arial, sans-serif',R.fillText("CHI CỤC HẢI QUAN KHU VỰC VIII",1024,96),R.font='800 62px "Be Vietnam Pro", Arial, sans-serif',R.fillStyle="#ffffff",R.fillText("ĐỘI KIỂM SOÁT HẢI QUAN",1024,196),u(Q)})();c(h(z+4,1.3,.12,new Ce({map:k,roughness:.4,metalness:.2})),p,x+M-.45,w+6.22);for(const Q of[-1,1])c(f(.18,.18,M,q),p+Q*(z/2+1.6),x+M/2,w+5.9);const ie=x+A;c(h(8,3,6,O),p-14,ie+1.5,m-2);for(let Q=0;Q<6;Q++)c(h(1.6,1.2,1.1,new Ce({color:14211804,roughness:.5,metalness:.4})),p+6+Q*2.4,ie+.6,m-4);c(h(d,1.1,.25,O),p,ie+.55,w-.1);const Y=[];function W(Q,R,le,se=9){c(f(.09,.12,se,new Ce({color:15265007,roughness:.25,metalness:.9}),12),R,ie+se/2,le),c(new ce(new mn(.18,12,8),q),R,ie+se+.1,le);const re=new Mi(4.5,3,24,14);re.translate(2.25,-1.5,0);const he=c(new ce(re,new Ce({map:Q,side:vn,roughness:.75})),R+.1,ie+se-.2,le);Y.push({geo:re,base:re.attributes.position.array.slice(),mesh:he,ph:o()*6})}const te=(()=>{const[Q,R]=v(450,300);R.fillStyle="#da251d",R.fillRect(0,0,450,300),R.fillStyle="#ffde00",R.beginPath();for(let le=0;le<10;le++){const se=-Math.PI/2+le*Math.PI/5,re=le%2?39:99;R.lineTo(225+Math.cos(se)*re,156+Math.sin(se)*re)}return R.fill(),u(Q)})(),[be,Ue]=v(450,300),rt=u(be),ye=Q=>{const R=Ue.createLinearGradient(0,0,0,300);R.addColorStop(0,"#1f56b0"),R.addColorStop(1,"#173f86"),Ue.fillStyle=R,Ue.fillRect(0,0,450,300),Q&&Ue.drawImage(Q,130,22,190,190),Ue.fillStyle="#ffd64a",Ue.textAlign="center",Ue.font='900 34px "Be Vietnam Pro", Arial, sans-serif',Ue.fillText("HẢI QUAN VIỆT NAM",225,262),rt.needsUpdate=!0};ye(null),W(te,p-3.2,w-1.2),W(rt,p+3.2,w-1.2),QS(JS+"tex/huy-hieu-hq.png").then(Q=>{if(!Q)return;ye(Q);const[R,le]=v(512,512);le.drawImage(Q,0,0,512,512),ee.map=u(R),ee.needsUpdate=!0});{const Q=new Ce({color:4014664,roughness:.5,metalness:.6}),R=wt.quayZ-22;for(const[he,De]of[[p-40,p-6],[p+6,p+40]]){c(h(De-he,.6,.35,new Ce({color:13617336,roughness:.8})),(he+De)/2,x+.3,R);const _e=Math.round((De-he)/.25),D=new ms(new Ot(.05,1.6,.05),Q,_e),T=new dt;for(let Z=0;Z<_e;Z++)T.makeTranslation(he+Z*.25,x+1.4,R),D.setMatrixAt(Z,T);r.add(l(D)),c(h(De-he,.08,.08,Q),(he+De)/2,x+2.2,R)}for(const he of[-1,1])c(h(1.1,3.2,1.1,new Ce({color:5916214,roughness:.6})),p+he*6.6,x+1.6,R);const le=new Ce({color:3832368,roughness:.85}),se=new Ce({color:4863526,roughness:.9});for(let he=0;he<9;he++){const De=p-44+he*11+(o()-.5)*3;if(Math.abs(De-p)<9)continue;const _e=R+4+o()*3,D=2.6+o()*1.4;c(f(.22,.3,3.2,se,8),De,x+1.6,_e);for(let T=0;T<4;T++){const Z=D*(T?.62+o()*.2:.85),pe=T*2.1+o(),me=c(new ce(new Fr(Z,3),le),De+(T?Math.cos(pe)*D*.55:0),x+3.4+D*.6+(T?o()*D*.5:0),_e+(T?Math.sin(pe)*D*.55:0));me.scale.y=.82}}const re=new Ce({color:16773583,emissive:16767370,emissiveIntensity:0});b.push({lamp:re});for(let he=wt.x0+30;he<wt.x1-10;he+=32)c(f(.09,.12,7,new Ce({color:10134443,roughness:.3,metalness:.9}),8),he,x+3.5,wt.quayZ-3),c(h(.9,.16,.4,re),he+.35,x+7,wt.quayZ-3)}{const R=["#b23a2e","#1f5aa6","#2f7d4f","#d08a22","#6d6f73","#8a3d6a","#e2e2dc"].map(_e=>{const[D,T]=v(256,128);T.fillStyle=_e,T.fillRect(0,0,256,128);for(let Z=0;Z<256;Z+=8)T.fillStyle="rgba(0,0,0,0.22)",T.fillRect(Z,0,3,128),T.fillStyle="rgba(255,255,255,0.12)",T.fillRect(Z+3,0,2,128);T.strokeStyle="rgba(0,0,0,0.5)",T.lineWidth=6,T.strokeRect(0,0,256,128);for(let Z=0;Z<40;Z++)T.fillStyle=`rgba(110,60,30,${(.05+o()*.12).toFixed(2)})`,T.fillRect(o()*256,o()*128,2+o()*10,2+o()*20);return new Ce({map:u(D),roughness:.6,metalness:.3})}),le=new Ot(12.2,2.6,2.45);for(const[_e,D,T,Z,pe]of[[62,-40,4,3,3],[-200,-45,5,3,2],[-320,-60,4,4,3]])for(let me=0;me<T;me++)for(let ge=0;ge<Z;ge++){const Pe=1+Math.floor(o()*pe);for(let Ae=0;Ae<Pe;Ae++)c(new ce(le,R[Math.floor(o()*R.length)]),_e+ge*12.8,x+1.3+Ae*2.6,D-me*2.7)}const se=new Ce({color:14706204,roughness:.45,metalness:.4}),re=new Ce({color:15330543,roughness:.5,metalness:.3}),he=-128,De=wt.quayZ-14;for(const[_e,D]of[[-8,-9],[8,-9],[-8,9],[8,9]])c(h(1.2,34,1.2,se),he+_e,x+17,De+D);for(const _e of[-8,8])c(h(1.1,1.4,70,re),he+_e,x+33,De+18),c(h(1.1,1.1,20,se),he+_e,x+12,De);c(h(17.2,1.2,1.2,se),he,x+33,De-9),c(h(17.2,1.2,1.2,se),he,x+33,De+9),c(h(5,3.4,4,re),he,x+30,De+24);for(const _e of[-8,8]){const D=new C(he+_e,x+34,De-9),T=new C(he+_e,x+46,De-2),Z=new C(he+_e,x+34,De+50);for(const[pe,me]of[[D,T],[T,Z]]){const ge=me.clone().sub(pe),Pe=f(.08,.08,ge.length(),re,6);Pe.quaternion.setFromUnitVectors(new C(0,1,0),ge.normalize()),c(Pe,(pe.x+me.x)/2,(pe.y+me.y)/2,(pe.z+me.z)/2)}}c(h(1.2,12,1.2,se),he-8,x+40,De-4),c(h(1.2,12,1.2,se),he+8,x+40,De-4)}{const Q=r;for(let se=t.length-1;se>=0;se--){const re=t[se],he=re.grp.position.x+re.ox,De=re.grp.position.z+re.oz;if(he>wt.x0-re.R-60&&he<wt.x1+re.R+60&&De<wt.quayZ+re.R+60){const _e=re.grp.children.find(D=>D.position.x===re.ox&&D.position.z===re.oz);_e&&(_e.visible=!1),t.splice(se,1)}}const R=40;for(let se=wt.x0+R;se<=wt.x1-R+.1;se+=20)t.push({grp:Q,ox:se,oz:wt.quayZ+2.9-R-3,R,land:!0});const le=60;for(let se=wt.quayZ-le;se>-1100;se-=40)for(const re of[wt.x0+le,wt.x1-le])t.push({grp:Q,ox:re,oz:se,R:le,land:!0})}return new C,{group:r,update(Q,R,le=.7){for(const re of Y){const he=re.geo.attributes.position;for(let De=0;De<he.count;De++){const _e=re.base[De*3],D=re.base[De*3+1],T=_e/4.5;he.setZ(De,Math.sin(_e*1.6-Q*(3.2+le*2)+re.ph)*.32*T*(.6+le*.5)+Math.sin(D*2.1-Q*2.3)*.08*T),he.setY(De,D-T*T*.25*(1.2-Math.min(1,le)))}he.needsUpdate=!0,re.geo.computeVertexNormals()}const se=Math.max(0,R-.35)/.65;for(const re of b)re.lamp?re.lamp.emissiveIntensity=se*6:re.emissiveIntensity=se*1.6},dist:(Q,R)=>Math.hypot(Q-wt.x,R-wt.z)}}const e0=new dt,tb=new bi,t0=(i,e,t)=>new C(i,e,t);await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"','800 40px "Be Vietnam Pro"'].map(i=>document.fonts.load(i))),new Promise(i=>setTimeout(i,2500))]).catch(()=>{});const Hn=matchMedia("(pointer: coarse)").matches,St=i=>document.getElementById(i),Sn=new my({antialias:!1,powerPreference:"high-performance"});Sn.setPixelRatio(Math.min(devicePixelRatio,2));Sn.setSize(innerWidth,innerHeight);Sn.toneMapping=hf;Sn.toneMappingExposure=.6;Sn.shadowMap.enabled=!0;Sn.shadowMap.type=b0;document.body.prepend(Sn.domElement);const fn=new rm;fn.fog=new wf(12766678,5e-4);const Im=()=>innerWidth<innerHeight?62:42,At=new hi(Im(),innerWidth/innerHeight,.3,2e4);At.position.set(-20,9,25);const Hf=i=>{let e=i;return()=>(e=e*16807%2147483647)/2147483647};let Vt=Hf(12345);const tt=Hf(4242),si=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},vs=new Fc;vs.scale.setScalar(1e4);fn.add(vs);const Uo=vs.material.uniforms;Uo.mieDirectionalG.value=.8;Uo.skyGain={value:.3};vs.material.fragmentShader=`uniform float skyGain;
`+vs.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * skyGain, 1.0 );");const as=new Sm(16777215,3);as.castShadow=!0;as.shadow.mapSize.set(Hn?2048:4096,Hn?2048:4096);Object.assign(as.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:200});as.shadow.bias=-3e-4;as.shadow.normalBias=.025;fn.add(as,as.target);const Vf=new m2(12572415,1915460,.4);fn.add(Vf);const nb=[[18,52,.11],[38,33,.1],[-12,22,.09],[62,14.5,.08],[4,9.8,.08],[-42,6.6,.07],[82,4.4,.06],[26,3,.05]],Dm=nb.map(([i,e,t])=>{const n=Di.degToRad(i);return new qt(Math.cos(n),Math.sin(n),2*Math.PI/e,t)});function vi(i,e,t,n){let s=0;for(const o of Dm){const r=o.z,a=o.w*n/r;s+=a*Math.sin(r*(o.x*i+o.y*e)-Math.sqrt(9.8*r)*t)}return s}function ib(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),s=[];for(let g=0;g<70;g++){let x=Math.round((Vt()*2-1)*26),p=Math.round((Vt()*2-1)*26);!x&&!p&&(x=1),s.push([x,p,1/Math.pow(Math.hypot(x,p),1.3),Vt()*6.283])}const o=new Float32Array(256*256);for(let g=0;g<256;g++)for(let x=0;x<256;x++){let p=0;for(const m of s)p+=m[2]*Math.sin(6.2832*(m[0]*x+m[1]*g)/256+m[3]);o[g*256+x]=p}const r=2.2;for(let g=0;g<256;g++)for(let x=0;x<256;x++){const p=o[g*256+(x+1)%256]-o[g*256+(x-1+256)%256],m=o[(g+1)%256*256+x]-o[(g-1+256)%256*256+x];let d=-p*r,S=-m*r,M=1;const N=Math.hypot(d,S,M),A=(g*256+x)*4;n.data[A]=(d/N*.5+.5)*255,n.data[A+1]=(S/N*.5+.5)*255,n.data[A+2]=(M/N*.5+.5)*255,n.data[A+3]=255}t.putImageData(n,0,0);const a=new gn(e);a.wrapS=a.wrapT=Wn;let l=1e9,c=-1e9;for(const g of o)l=Math.min(l,g),c=Math.max(c,g);const h=document.createElement("canvas");h.width=h.height=256;const f=h.getContext("2d"),u=f.createImageData(256,256);for(let g=0;g<256*256;g++){const x=(o[g]-l)/(c-l)*255;u.data.set([x,x,x,255],g*4)}f.putImageData(u,0,0);const v=new gn(h);return v.wrapS=v.wrapT=Wn,{normal:a,height:v}}const n0=ib();function sb(){const i=Hn?192:256,e=[];for(let o=.35;o<40;o+=Hn?.45:.35)e.push(o);for(let o=40;o<1e4;o*=1.05)e.push(o);const t=[0,0,0],n=[];for(const o of e)for(let r=0;r<i;r++){const a=r/i*Math.PI*2;t.push(Math.cos(a)*o,0,Math.sin(a)*o)}for(let o=0;o<i;o++)n.push(0,1+(o+1)%i,1+o);for(let o=0;o<e.length-1;o++)for(let r=0;r<i;r++){const a=1+o*i+r,l=1+o*i+(r+1)%i,c=a+i,h=l+i;n.push(a,l,c,l,h,c)}const s=new $t;return s.setAttribute("position",new _t(t,3)),s.setIndex(n),s}const sc=48,po=new en({uniforms:{uTime:{value:0},uAmp:{value:.45},uW:{value:Dm},uEnv:{value:null},uNorm:{value:n0.normal},uFoamTex:{value:n0.height},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Fe},uDeep:{value:new Fe},uFogC:{value:new Fe},uFogD:{value:0},uSSS:{value:new Fe},uFoamCol:{value:new Fe},uCrest:{value:.2},uBoat:{value:new Te},uFwd:{value:new Te(1,0)},uSpeed:{value:0},uTrail:{value:Array.from({length:sc},()=>new qt)},uTrailN:{value:0},uSpotPos:{value:new C},uSpotDir:{value:new C(1,0,0)},uSpotI:{value:0}},vertexShader:`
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
    uniform vec4 uTrail[${sc}]; uniform int uTrailN;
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
        for (int i = 0; i < ${sc-1}; i++) {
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
    }`}),Oc=new ce(sb(),po);Oc.frustumCulled=!1;fn.add(Oc);const kc=new en({uniforms:{uTime:{value:0},uCover:{value:.52},uSun:{value:new C(0,1,0)},uLit:{value:new Fe},uShade:{value:new Fe}},side:Jn,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
    }`}),mo=new ce(new mn(4e3,48,24),kc);mo.frustumCulled=!1;mo.renderOrder=-2;fn.add(mo);const ob=new Vu(Sn),i0=new rm,Ju=new em(256,{type:Li}),rb=new J0(1,3e4,Ju);let Gh=null;function Nm(){vs.position.set(0,0,0),mo.position.set(0,0,0),i0.add(vs,mo),rb.update(Sn,i0),fn.add(vs,mo);const i=ob.fromCubemap(Ju.texture);Gh&&Gh.dispose(),Gh=i,fn.environment=i.texture,po.uniforms.uEnv.value=Ju.texture}const qi=-11,Gf=11,gs=Gf-qi,pc=-1.3,Um=2.8,yi=i=>{if(i<=2.5)return 2.9-(i<-9?(-9-i)/2*.12:0);const e=(i-2.5)/(Gf-2.5);return 2.9*Math.pow(Math.max(0,1-e*e),.75)},Cn=i=>1.45+1.25*Math.pow(Math.max(0,(i-qi)/gs),3.2),ab=i=>i>4?-1.15+1.45*Math.pow((i-4)/7,2):-1.15+(i<-8?.35*((-8-i)/3):0),Hl=.55,mc=(i,e,t)=>{const n=Math.max(yi(i),.03),s=Cn(i),o=ab(i),r=si(-1,10.5,i),a=Math.min(.1+1.15*r*r,s-.3),l=n*(.9-.1*r);if(e<=Hl){const h=e/Hl;return[s+(a-s)*h,t*(l+(n*1.02-l)*Math.pow(1-h,1.2+1.6*r))]}const c=(e-Hl)/(1-Hl);return[a+(o-a)*(.82*c+.18*c*c),t*l*(1-Math.pow(c,1.12))]},s0=await new Promise(i=>{const e=new Image;e.onload=()=>i(e),e.onerror=()=>i(null),e.src="./tex/huy-hieu-hq.png",setTimeout(()=>i(null),4e3)});function Fm(i,e,t,n){if(s0){i.drawImage(s0,e-n,t-n,n*2,n*2);return}i.fillStyle="#e0b43a",i.beginPath(),i.arc(e,t,n,0,7),i.fill(),i.fillStyle="#1c4fa0",i.beginPath(),i.arc(e,t,n*.8,0,7),i.fill(),i.fillStyle="#ffd54a",i.beginPath();for(let s=0;s<10;s++){const o=-Math.PI/2+s*Math.PI/5,r=s%2?n*.25:n*.6;i.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r)}i.closePath(),i.fill()}function lb(i){const n=document.createElement("canvas");n.width=4096,n.height=768;const s=n.getContext("2d"),o=g=>(i>0?(g-qi)/gs:1-(g-qi)/gs)*4096,r=g=>(1-(g-pc)/(Um-pc))*768,a=4096/gs,l=tt,c=s.createLinearGradient(0,0,0,768);c.addColorStop(0,"#1d2767"),c.addColorStop(.55,"#161e55"),c.addColorStop(1,"#10173f"),s.fillStyle=c,s.fillRect(0,0,4096,768),s.fillStyle="#8e2420",s.fillRect(0,r(-.02),4096,768),s.fillStyle="#c62f24",s.fillRect(0,r(.1),4096,r(-.02)-r(.1));const h=i*0,f=(g,x)=>{const p=Cn(g)-.1,m=.12,d=.22*(p-m);s.fillStyle="#f5c518",s.beginPath(),s.moveTo(o(g),r(m)),s.lineTo(o(g+x),r(m)),s.lineTo(o(g+x-d+h),r(p)),s.lineTo(o(g-d+h),r(p)),s.closePath(),s.fill(),s.strokeStyle="rgba(120,80,0,0.35)",s.lineWidth=3,s.stroke()};f(5,.95),f(4.45,.36),f(3.92,.36),Fm(s,o(5.38),r(.95),.36*a),s.fillStyle="rgba(6,8,20,0.9)";for(let g=-9.6;g<3;g+=2.2){const x=Cn(g)-.3;s.beginPath(),s.roundRect(o(g)-.2*a,r(x+.07),.4*a,.14*a,6),s.fill()}{const g=o(9.25),x=r(Cn(9.25)-.45);s.beginPath(),s.ellipse(g,x,.2*a,.15*a,0,0,7),s.fill(),s.strokeStyle="#8a96a3",s.lineWidth=8,s.stroke()}{const g=o(7.7),x=r(Cn(7.7)-.62),p=1.55*a,m=.34*a;s.fillStyle="#c8102e",s.fillRect(g-p/2,x-m/2,p,m),s.strokeStyle="#fff",s.lineWidth=4,s.strokeRect(g-p/2+6,x-m/2+6,p-12,m-12),s.fillStyle="#fff",s.font=`900 ${.25*a}px "Be Vietnam Pro", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("HQ 14-01-09",g,x+3)}const u=(g,x,p,m,d,S=900)=>{s.font=`${S} ${m}px "Be Vietnam Pro", "Arial Black", Arial, sans-serif`;const M=[...g].map(A=>s.measureText(A).width+d);let N=x-M.reduce((A,w)=>A+w,0)/2;s.textAlign="left",s.textBaseline="middle",[...g].forEach((A,w)=>{s.fillText(A,N,p),N+=M[w]})};s.fillStyle="#f4f6fa",u("HẢI QUAN VIỆT NAM",o(-5),r(1.02),.4*a,.42*a),u("VIETNAM CUSTOMS",o(-4.4),r(.6),.21*a,.2*a,800);for(let g=0;g<60;g++){const x=qi+.5+l()*(gs-1.5),p=r(Cn(x)-.12),m=(.25+l()*.8)*a,d=1+l()*2.5,S=s.createLinearGradient(0,p,0,p+m);S.addColorStop(0,`rgba(200,210,230,${(.04+l()*.06).toFixed(2)})`),S.addColorStop(1,"rgba(200,210,230,0)"),s.fillStyle=S,s.fillRect(o(x),p,d,m)}for(let g=0;g<2400;g++)s.fillStyle=`rgba(${l()<.5?"255,255,255":"0,0,10"},${(.008+l()*.015).toFixed(3)})`,s.fillRect(l()*4096,l()*768,4+l()*40,2+l()*14);const v=new gn(n);return v.colorSpace=kt,v.anisotropy=Sn.capabilities.getMaxAnisotropy(),v}const cb=(()=>{const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d"),s=n.createImageData(256,128),o=new Float32Array(256*128),r=[];for(let l=0;l<18;l++)r.push([Math.round((Vt()*2-1)*3)||1,Math.round((Vt()*2-1)*2),Vt()*6.28,.3+Vt()*.7]);for(let l=0;l<128;l++)for(let c=0;c<256;c++){let h=0;for(const f of r)h+=f[3]*Math.sin(6.2832*(f[0]*c/256+f[1]*l/128)+f[2]);(c<2||c>253)&&(h-=3.5),l<2&&(h-=3.5),o[l*256+c]=h}for(let l=0;l<128;l++)for(let c=0;c<256;c++){const h=o[l*256+(c+1)%256]-o[l*256+(c-1+256)%256],f=o[(l+1)%128*256+c]-o[(l-1+128)%128*256+c],u=-h*.5,v=-f*.5,g=Math.hypot(u,v,1),x=(l*256+c)*4;s.data.set([(u/g*.5+.5)*255,(v/g*.5+.5)*255,(1/g*.5+.5)*255,255],x)}n.putImageData(s,0,0);const a=new gn(t);return a.wrapS=a.wrapT=Wn,a.repeat.set(6,2.2),a})(),Bs=(()=>{const i=document.createElement("canvas");i.width=i.height=256;const e=i.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let n=0;n<900;n++){const s=90+Vt()*140|0;e.fillStyle=`rgba(${s},${s},${s},0.25)`,e.beginPath(),e.arc(Vt()*256,Vt()*256,2+Vt()*14,0,7),e.fill()}const t=new gn(i);return t.wrapS=t.wrapT=Wn,t.repeat.set(.35,.35),t})(),Oe={frame:new Ce({color:2767450,roughness:.4,metalness:.3}),winFrame:new Xt({color:15988472,roughness:.3,clearcoat:.8,clearcoatRoughness:.1}),blue:new Xt({color:4169190,roughness:.32,roughnessMap:Bs,metalness:0,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.15}),white:new Xt({color:15856886,roughness:.4,roughnessMap:Bs,clearcoat:.8,clearcoatRoughness:.12}),navy:new Xt({color:1449557,roughness:.3,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),deck:new Ce({color:6255497,roughness:.85,roughnessMap:Bs}),steel:new Ce({color:13226972,roughness:.22,metalness:1}),railBlue:new Xt({color:3114710,roughness:.3,metalness:.2,clearcoat:.9,clearcoatRoughness:.1}),black:new Ce({color:1316893,roughness:.7}),roof:new Ce({color:1513756,roughness:.85}),rubber:new Ce({color:1053205,roughness:.9}),glass:new Xt({color:659995,roughness:.03,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16761466,emissiveIntensity:0}),win:new Xt({color:726046,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16764810,emissiveIntensity:0}),orange:new Xt({color:16734751,roughness:.35,clearcoat:.6})},rn=new mt;rn.rotation.order="YXZ";fn.add(rn);const dn=i=>(i.castShadow=i.receiveShadow=!0,i),Ke=(i,e=0,t=0,n=0,s=rn)=>(i.position.set(e,t,n),s.add(i),dn(i)),Mt=(i,e,t,n)=>new ce(new Ot(i,e,t),n),Zt=(i,e,t,n,s=12)=>new ce(new un(i,e,t,s),n);function zm(i){const n=[],s=[],o=[];for(let c=0;c<=140;c++){const h=qi+gs*c/140;for(let f=0;f<=20;f++){const[u,v]=mc(h,f/20,i);n.push(h,u,v),s.push(i>0?(h-qi)/gs:1-(h-qi)/gs,(u-pc)/(Um-pc))}}for(let c=0;c<140;c++)for(let h=0;h<20;h++){const f=c*21+h,u=f+20+1,v=f+1,g=u+1;i>0?o.push(f,v,u,v,g,u):o.push(f,u,v,v,u,g)}const r=new $t;r.setAttribute("position",new _t(n,3)),r.setAttribute("uv",new _t(s,2)),r.setIndex(o);const a=Em(r,.45),l=new Xt({map:lb(i),normalMap:cb,normalScale:new Te(.22,.22),roughness:.3,roughnessMap:Bs,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1});return Ke(new ce(a,l))}zm(1);zm(-1);const Om=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,512,512);for(let s=0;s<26e3;s++){const o=180+tt()*75|0;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(tt()*512,tt()*512,1.5,1.5)}t.fillStyle="rgba(40,40,40,0.35)",t.fillRect(0,0,512,3),t.fillRect(0,0,3,512);for(let s=0;s<40;s++)t.fillStyle=`rgba(70,60,50,${(.04+tt()*.06).toFixed(2)})`,t.beginPath(),t.arc(tt()*512,tt()*512,10+tt()*50,0,7),t.fill();const n=new gn(e);return n.colorSpace=kt,n.wrapS=n.wrapT=Wn,n.anisotropy=8,n})();Oe.deck.map=Om;Oe.deck.bumpMap=Om;Oe.deck.bumpScale=1.5;{const i=[],e=[],t=[];for(let r=0;r<=140;r++){const a=qi+gs*r/140,l=yi(a)*1.03,c=Cn(a)-.03;i.push(a,c,-l,a,c,l),e.push(a/2.2,-l/2.2,a/2.2,l/2.2)}for(let r=0;r<140;r++){const a=r*2;t.push(a,a+1,a+2,a+1,a+3,a+2)}const s=new $t;s.setAttribute("position",new _t(i,3)),s.setAttribute("uv",new _t(e,2)),s.setIndex(t),s.computeVertexNormals(),Ke(new ce(s,Oe.deck));const o=new Ce({color:15249946,roughness:.6});for(const r of[1,-1]){const a=[];for(let c=-10.5;c<=2.6;c+=.5)a.push(new C(c,Cn(c)-.012,r*yi(c)*.84));const l=Ke(new ce(new Ni(new Yi(a),60,.05,3),o));l.scale.y=1,l.castShadow=!1}}{const i=qi,e=[];for(let n=0;n<=16;n++){const[s,o]=mc(i,n/16,1);e.push(new Te(o*1.01,s))}for(let n=16;n>=0;n--){const[s,o]=mc(i,n/16,-1);e.push(new Te(o*1.01,s))}const t=new ce(new Ha(new ks(e)),Oe.navy.clone());t.material.side=vn,t.rotation.y=Math.PI/2,Ke(t,i,0,0)}for(const i of[1,-1]){const e=[];for(let t=-10.95;t<=10.4;t+=.3){const[n,s]=mc(t,.05,i);e.push(new C(t,n,s+i*.03))}Ke(new ce(new Ni(new Yi(e),220,.06,8),Oe.navy))}const go=2.4,o0=i=>.95*si(go,go+1.6,i),Vl=(i,e)=>{const t=yi(i)*1.02;return t+e*.16*si(go,9,i)*Math.min(1,t/.6)};{const i=Oe.navy.clone();i.side=vn;for(const e of[1,-1]){const t=[],n=[],o=[];for(let c=0;c<=70;c++){const h=go+(Gf-.02-go)*c/70,f=o0(h),u=Cn(h)-.03;t.push(h,u,e*yi(h)*1.02,h,u+f,e*Vl(h,f)),o.push(new C(h,u+f,e*Vl(h,f)))}for(let c=0;c<70;c++){const h=c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}const r=new $t;r.setAttribute("position",new _t(t,3)),r.setIndex(n),r.computeVertexNormals(),Ke(new ce(r,i)),Ke(new ce(new Ni(new Yi(o),120,.055,8),Oe.railBlue));for(let c=go+1.2;c<10;c+=.9){const h=o0(c),f=Ke(Mt(.06,h,.1,Oe.navy),c,Cn(c)+h/2,e*(Vl(c,h/2)-.07));f.rotation.x=-e*.16}const a=8.6,l=Ke(new ce(new Gs(.16,.045,8,20),Oe.steel),a,Cn(a)+.55,e*(Vl(a,.55)+.01));l.scale.set(1.5,1,1),l.rotation.x=-e*.16}}{for(const s of[1,-1]){const o=[];for(let r=-10.75;r<=go+1.6;r+=.4)o.push(new C(r,Cn(r)+.95,s*yi(r)*1));Ke(new ce(new Ni(new Yi(o),140,.035,8),Oe.railBlue));for(const r of[.36,.68])Ke(new ce(new Ni(new Yi(o.map(a=>a.clone().setY(a.y-.95*r))),140,.018,6),Oe.railBlue))}for(const s of[1,-1]){const o=s*yi(-10.75)*1,r=s*.7,a=Cn(-10.75);for(const l of[1,.64,.32]){const c=Ke(Zt(l===1?.035:.018,l===1?.035:.018,Math.abs(o-r),Oe.railBlue,8),-10.75,a+.95*l,(o+r)/2);c.rotation.x=Math.PI/2}Ke(Zt(.03,.03,.95,Oe.railBlue,6),-10.75,a+.95/2,r)}const e=new ms(new un(.028,.034,.95,8),Oe.railBlue,40);let t=0;const n=new dt;for(const s of[1,-1])for(let o=-10.75;o<=go+1.5;o+=.8)n.makeTranslation(o,Cn(o)+.95/2,s*yi(o)*1),e.setMatrixAt(t++,n);e.count=t,Ke(e)}function Bc(i,e,t,n=.07,s=0,o=0){const r=new ks(i.map(l=>new Te(l[0],l[1]))),a=new Ur(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:4});if(a.translate(0,0,-(e-2*n)/2),o){const l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)*(1-o*(l.getY(c)-s)));a.computeVertexNormals()}return Ke(new ce(a,t))}const gi={y0:1.35,half:2.2,tum:.04},Va={y0:3.3,half:1.9,tum:.05},Hs=(i,e)=>i.half*(1-i.tum*(e-i.y0));Bc([[-6.6,1.35],[2.8,1.35],[2.1,3.3],[-6.6,3.3]],4.4,Oe.blue,.07,gi.y0,gi.tum);Bc([[-3.6,3.3],[2,3.3],[1.2,4.7],[-3.6,4.7]],3.8,Oe.blue,.07,Va.y0,Va.tum);Bc([[-3.7,4.7],[1.3,4.7],[1.25,4.82],[-3.7,4.82]],2*Hs(Va,4.7)+.1,Oe.blue,.03);Ke(Mt(.75,.05,2*Hs(Va,4.7)+.2,Oe.blue),1.5,4.76,0).rotation.z=-.14;Bc([[-6.65,3.3],[2.12,3.3],[2.08,3.38],[-6.65,3.38]],2*Hs(gi,3.3)+.08,Oe.blue,.025);for(const i of[1,-1]);const hb=(()=>{const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fb4c4"),t.addColorStop(.35,"#3d5466"),t.addColorStop(1,"#0c151d"),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(30,0),e.lineTo(62,0),e.lineTo(28,128),e.lineTo(-4,128),e.fill(),e.fillStyle="rgba(255,255,255,0.1)",e.beginPath(),e.moveTo(76,0),e.lineTo(86,0),e.lineTo(52,128),e.lineTo(42,128),e.fill();const n=new gn(i);return n.colorSpace=kt,n})();for(const i of[Oe.glass,Oe.win])i.map=hb,i.color.set(12109004);Oe.buoy=(()=>{const i=document.createElement("canvas");i.width=256,i.height=8;const e=i.getContext("2d");for(let n=0;n<8;n++)e.fillStyle=n%2?"#f4f4f0":"#ff5a1f",e.fillRect(n*32,0,32,8);const t=new gn(i);return t.colorSpace=kt,new Xt({map:t,roughness:.4,clearcoat:.5})})();function Wh(i,e,t,n,s,o,r){const a=Ke(Mt(i,e,.04,r),t,n,s*(Hs(o,n)+.03));return a.rotation.x=-s*Math.atan(o.tum*o.half),a}{const i=Math.atan2(.8,1.4),e=new Te(1.4,.8).normalize(),t=.55,n=2-.8*t+e.x*.09,s=3.3+1.4*t+e.y*.09;for(let c=0;c<5;c++){const h=-1.36+c*.68;Ke(Mt(.04,.66,.6,Oe.glass),n,s,h).rotation.z=i,Ke(Mt(.015,.5,.025,Oe.black),n+e.x*.03,s+e.y*.03,h-.12).rotation.set(.5,0,i)}const o=Math.atan2(.7,1.95),r=new Te(1.95,.7).normalize(),a=2.8-.7*.62+r.x*.09,l=1.35+1.95*.62+r.y*.09;for(let c=0;c<4;c++)Ke(Mt(.04,.42,.5,Oe.win),a,l,-1.2+c*.8).rotation.z=o}for(const i of[1,-1]){for(let r=0;r<5;r++)Wh(.7,.5,-5.6+r*1.15,2.6,i,gi,Oe.win);Wh(.75,1.45,1.25,2.1,i,gi,Oe.white),Ke(Mt(.05,.16,.05,Oe.steel),.95,2.15,i*(Hs(gi,2.15)+.06));for(let r=0;r<4;r++)Wh(.72,.55,-2.9+r*.95,4.08,i,Va,Oe.glass);const e=-i*Math.atan(gi.tum*gi.half),t=Ke(Zt(.13,.13,.03,Oe.win,20),1.25,2.45,i*(Hs(gi,2.45)+.06));t.rotation.x=Math.PI/2+e;const n=Ke(new ce(new Gs(.135,.025,8,24),Oe.steel),1.25,2.45,i*(Hs(gi,2.45)+.07));n.rotation.x=e;const s=Ke(new ce(new Gs(.3,.075,10,28),Oe.buoy),-.35,2.55,i*(Hs(gi,2.55)+.08));s.rotation.x=e;const o=Ke(new ce(new Ii(.32,.9,6,18),Oe.white),-7.6,1.95,i*2.2);o.rotation.z=Math.PI/2;for(const r of[-.38,0,.38])Ke(Zt(.335,.335,.05,Oe.navy,18),-7.6+r,1.95,i*2.2).rotation.z=Math.PI/2;for(const r of[-.35,.35])Ke(Mt(.08,.3,.6,Oe.frame),-7.6+r,1.6,i*2.2);for(const r of[-9.9,-4.6])Ke(new ce(new Gs(.3,.075,10,28),Oe.buoy),r,Cn(r)+.55,i*(yi(r)+.09))}{const i=(n,s,o)=>{const r=document.createElement("canvas");r.width=Math.round(n*400),r.height=Math.round(s*400),o(r.getContext("2d"),r.width,r.height);const a=new gn(r);return a.colorSpace=kt,a.anisotropy=8,new Xt({map:a,transparent:!0,roughness:.3,clearcoat:1,clearcoatRoughness:.08,polygonOffset:!0,polygonOffsetFactor:-2})},e=i(.6,.6,(n,s)=>Fm(n,s/2,s/2,s/2-2)),t=i(.95,.26,(n,s,o)=>{n.fillStyle="#c8102e",n.fillRect(0,0,s,o),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(8,8,s-16,o-16),n.fillStyle="#fff",n.font=`900 ${o*.56}px "Be Vietnam Pro", Arial, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("HQ 14-01-09",s/2,o/2+3)});for(const n of[1,-1]){const s=-n*Math.atan(gi.tum*gi.half);for(const[o,r,a,l]of[[e,.6,.6,-.6],[t,.95,.26,.32]]){const c=Ke(new ce(new Mi(r,a),o),l,1.95,n*(Hs(gi,1.95)+.032));c.rotation.set(s,n>0?0:Math.PI,0),c.castShadow=!1}}}for(const i of[...rn.children]){if(i.material!==Oe.glass&&i.material!==Oe.win||i.geometry.type!=="BoxGeometry")continue;const e=i.geometry.parameters,t=[e.width,e.height,e.depth],n=t.indexOf(Math.min(...t)),s=new ce(new Ot(...t.map((o,r)=>r===n?o*.5:o+.11)),Oe.winFrame);s.position.copy(i.position),s.rotation.copy(i.rotation),rn.add(dn(s))}for(const i of[.95,1.45])Ke(Zt(.025,.025,2,Oe.steel,8),-6.75,2.35,i);for(let i=1.6;i<3.3;i+=.28)Ke(Zt(.018,.018,.5,Oe.steel,6),-6.75,i,1.2).rotation.x=Math.PI/2;Ke(Mt(3.4,.06,3.5,Oe.roof),-.8,6.15,0);for(const[i,e]of[[-2.4,1.6],[-2.4,-1.6],[.8,1.6],[.8,-1.6]])Ke(Zt(.04,.04,1.33,Oe.steel,8),i,5.48,e);{const i=[[-3.4,1.65],[1.1,1.65],[1.1,-1.65],[-3.4,-1.65],[-3.4,1.65]].map(([e,t])=>new C(e,5.6,t));Ke(new ce(new Ni(new Yi(i,!1,"catmullrom",.01),80,.03,6),Oe.railBlue))}function vo(i,e,t,n,s=rn){const o=new C().subVectors(e,i),r=Zt(t,t,o.length(),n,10);return r.quaternion.setFromUnitVectors(new C(0,1,0),o.normalize()),Ke(r,(i.x+e.x)/2,(i.y+e.y)/2,(i.z+e.z)/2,s)}const Vn=(i,e,t)=>new C(i,e,t),Ws=i=>-.75-.25*(i-4.82)/4.55;vo(Vn(-.75,4.82,0),Vn(-1,9.37,0),.085,Oe.railBlue);Ke(Zt(.12,.14,.12,Oe.white,14),-.75,4.88,0);for(const i of[1,-1])vo(Vn(-2.35,6.18,i*1.05),Vn(Ws(8)-.04,8,i*.08),.055,Oe.railBlue),vo(Vn(-2,6.9,i*.83),Vn(Ws(6.9)-.05,6.9,0),.028,Oe.railBlue),Ke(Mt(.22,.05,.22,Oe.white),-2.35,6.2,i*1.05);Ke(Mt(1.15,.05,1.05,Oe.frame),.42,7.02,0);vo(Vn(Ws(6.55),6.55,0),Vn(.85,7,0),.035,Oe.white);for(const i of[1,-1])vo(Vn(Ws(7),7,i*.05),Vn(.4,7,i*.5),.03,Oe.white);{const i=[[-.12,.5],[.97,.5],[.97,-.5],[-.12,-.5]].map(([e,t])=>Vn(e,7.42,t));Ke(new ce(new Ni(new Yi([...i,i[0]],!1,"catmullrom",.01),60,.02,6),Oe.railBlue));for(const e of i)Ke(Zt(.018,.018,.4,Oe.railBlue,6),e.x,7.22,e.z)}Ke(Mt(.42,.3,.36,Oe.white),.45,7.2,0);Ke(Zt(.09,.12,.16,Oe.frame,12),.45,7.42,0);const Yr=new mt;Yr.position.set(.45,7.56,0);rn.add(Yr);Ke(Mt(.14,.22,2.3,Oe.white),0,.02,0,Yr);Ke(Mt(.03,.18,2.24,Oe.navy),.08,.02,0,Yr);Ke(Mt(.2,.06,.3,Oe.white),-.02,-.12,0,Yr);Ke(Mt(.12,.1,2.7,Oe.railBlue),Ws(8.3)-.02,8.3,0);for(const i of[1,-1])Ke(Mt(.14,.2,.14,Oe.black),Ws(8.3)-.02,8.18,i*1.25),Ke(Zt(.012,.025,1.8,Oe.white,6),Ws(8.3)-.02,9.25,i*1.3),Ke(new ce(new mn(.13,16,10,0,Math.PI*2,0,Math.PI/2),Oe.white),Ws(8.3)-.02,8.36,i*.65),Ke(Zt(.17,.2,.36,Oe.steel,16),.9,5.05,i*1.25).rotation.z=Math.PI/2,Ke(Zt(.21,.21,.04,Oe.glass,16),1.09,5.05,i*1.25).rotation.z=Math.PI/2,Ke(Zt(.015,.03,4,Oe.white,6),-3.3,6.8,i*1.55).rotation.z=.12;Ke(new ce(new mn(.48,24,16),Oe.white),-3,5.35,1.05);Ke(Zt(.22,.26,.5,Oe.white,14),-3,5,1.05);Ke(new ce(new Wo(.1,.4,14,1,!0),Oe.steel),Ws(8.7)+.2,8.7,0).rotation.z=-Math.PI/2;Ke(Zt(.04,.04,1.1,Oe.white,8),-1.4,7.35,0).rotation.z=Math.PI/2;Ke(Mt(.9,.45,.7,Oe.white),-5.4,3.6,.9);Ke(Mt(.86,.04,.66,Oe.frame),-5.4,3.83,.9);for(const[i,e]of[[-5.6,-1],[-4.6,-1.2]])Ke(Zt(.12,.12,.5,Oe.white,12),i,3.62,e),Ke(new ce(new Gs(.12,.04,8,14,Math.PI),Oe.white),i+.12,3.87,e).rotation.y=0;Ke(Mt(3.6,.06,5.2,Oe.roof),-8.7,3.55,0);for(const[i,e]of[[-10.3,2.4],[-10.3,-2.4],[-7.1,2.4],[-7.1,-2.4]])Ke(Zt(.04,.04,2.1,Oe.steel,8),i,2.5,e);{const i=new mt;i.position.set(-9,1.95,0),rn.add(i);const e=new Xt({color:16734751,roughness:.55,clearcoat:.3}),t=[];for(let n=0;n<=40;n++){const s=n/40*Math.PI*2,o=Math.cos(s);t.push(Vn(o>0?1.35*Math.pow(o,.6):1.25*o,0,.62*Math.sin(s)))}Ke(new ce(new Ni(new Yi(t,!0),80,.22,14,!0),e),0,0,0,i),Ke(Mt(2.3,.08,.95,Oe.white),-.05,-.16,0,i),Ke(Mt(.4,.35,.35,Oe.white),.1,.05,0,i),Ke(Mt(.04,.2,.3,Oe.glass),.32,.27,0,i).rotation.z=-.4,Ke(Mt(.3,.42,.2,Oe.black),-1.32,.12,0,i);for(const n of[-.45,.45])Ke(Mt(.25,.28,.1,Oe.frame),0,-.35,n,i);vo(Vn(-6.9,Cn(-6.9),-1.9),Vn(-6.9,3.2,-1.9),.07,Oe.white),vo(Vn(-6.9,3.2,-1.9),Vn(-8.9,3.3,-.2),.055,Oe.white),vo(Vn(-8.9,3.3,-.2),Vn(-8.9,2.25,-.05),.008,Oe.black)}for(const i of[1,-1])for(const e of[-9.8,8.4])Ke(Zt(.1,.12,.35,Oe.black),e,Cn(e)+.17,i*yi(e)*.7);Ke(Mt(.6,.35,.8,Oe.black),9.3,Cn(9.3)+.17,0);const io={vest:new Ce({color:16742938,roughness:.6}),camo:new Ce({color:4870710,roughness:.9}),skin:new Ce({color:13145204,roughness:.7}),cap:new Ce({color:4015152,roughness:.9})};function Xh(i,e,t,n){const s=new mt,o=(x,p,m)=>dn(new ce(new Ii(x,p,4,12),m));for(const x of[.11,-.11]){const p=o(.085,.62,io.camo);p.position.set(0,.42,x),s.add(p);const m=dn(new ce(new Ot(.24,.1,.12),Oe.black));m.position.set(.04,.05,x),s.add(m)}const r=new mt;r.position.y=.8,s.add(r);const a=o(.2,.42,io.vest);a.position.y=.32,r.add(a);const l=dn(new ce(new un(.1,.13,.08,12),io.camo));l.position.y=.66,r.add(l);const c=new mt;c.position.y=.76,r.add(c);const h=dn(new ce(new mn(.115,18,14),io.skin));h.position.y=0,c.add(h);const f=dn(new ce(new un(.125,.13,.09,18),io.cap));f.position.y=.11,c.add(f);const u=new ce(new Ot(.15,.015,.2),io.cap);u.position.set(.13,.07,0),c.add(u);const v=[];for(const x of[1,-1]){const p=new mt;p.position.set(0,.55,x*.27),r.add(p);const m=o(.062,.46,io.camo);m.position.y=-.27,p.add(m);const d=dn(new ce(new mn(.055,10,8),io.skin));d.position.y=-.55,p.add(d),v.push(p)}let g=null;return n&&(g=new ce(new Ot(.12,.08,.18),Oe.black),g.position.set(.17,-.01,0),c.add(g)),s.position.set(i,Cn(i)-.02,e),s.rotation.y=t,rn.add(s),s.userData={torso:r,headG:c,arms:v,bino:g,binoc:n,aim:0,kick:0,look:0,lookTo:0,lookT:0,ph:tt()*6,binoT:tt()*8},s}function ub(i,e,t){for(const n of km){const s=n.userData,o=1-Math.exp(-i*7);s.aimS=(s.aimS||0)+((s.aim||0)-(s.aimS||0))*o,s.kick=Math.max(0,(s.kick||0)-i*9),s.binoT-=i,s.binoT<0&&(s.binoUp=!s.binoUp,s.binoT=s.binoUp?3+tt()*2:6+tt()*8);const r=s.binoc&&s.binoUp&&s.aimS<.2?1:0;s.binoS=(s.binoS||0)+(r-(s.binoS||0))*o,s.lookT-=i,s.lookT<0&&(s.lookTo=(tt()-.5)*1.1,s.lookT=1.5+tt()*3),s.look+=((s.aimS>.3?0:s.lookTo)-s.look)*(1-Math.exp(-i*3));const a=Math.sin(e*1.7+s.ph);s.torso.position.y=.8+a*.006-s.kick*.01,s.torso.rotation.z=-.06*s.aimS+s.kick*.07+a*.01,s.torso.rotation.x=-t*.6+Math.sin(e*.9+s.ph)*.02,s.headG.rotation.y=s.look,s.headG.rotation.z=-.1*s.binoS;const[l,c]=s.arms,h=.08,f=1.35,u=1.55,v=2.45;l.rotation.z=h+(f-h)*s.aimS+(v-h)*s.binoS*(1-s.aimS)+s.kick*.18,c.rotation.z=h+(u-h)*s.aimS+(v-h)*s.binoS*(1-s.aimS)+s.kick*.18,l.rotation.x=-.25*s.aimS-.35*s.binoS+.05*Math.sin(e*1.3+s.ph)*(1-s.aimS),c.rotation.x=.5*s.aimS+.35*s.binoS-.05*Math.sin(e*1.3+s.ph)*(1-s.aimS),s.bino&&(s.bino.visible=s.binoS>.5),s.rifle&&(s.rifle.rotation.z=-.9*(1-s.aimS)+s.kick*.22,s.rifle.rotation.y=.35*(1-s.aimS),s.rifle.position.set(.22-.06*(1-s.aimS)-s.kick*.04,.53-.16*(1-s.aimS),-.06))}}const km=[Xh(7.4,.75,.25,!0),Xh(6.6,-.4,-.12,!0),Xh(5.6,1,.5,!1)],Ga=new Mi(1.5,1,20,10);Ga.translate(-.75,-.5,0);const r0=Ga.attributes.position.array.slice();{const i=document.createElement("canvas");i.width=300,i.height=200;const e=i.getContext("2d");e.fillStyle="#da251d",e.fillRect(0,0,300,200),e.fillStyle="#ffde00",e.beginPath();for(let n=0;n<10;n++){const s=-Math.PI/2+n*Math.PI/5,o=n%2?26:66;e.lineTo(150+Math.cos(s)*o,104+Math.sin(s)*o)}e.fill();const t=new gn(i);t.colorSpace=kt,Ke(new ce(Ga,new Ce({map:t,side:vn,roughness:.7})),-1.95,7.4,0)}const fb=rn.children.slice(),Bm=[],Hc=(i,e,t,n)=>{const s=new ce(new mn(.09,12,8),new Tn({color:i}));s.position.set(e,t,n),rn.add(s),Bm.push({m:s,base:new Fe(i)})};Hc(2293589,1.15,4.5,2);Hc(16720418,1.15,4.5,-2);Hc(16777215,-.9,9.45,0);Hc(16777215,qi-.02,2,0);const Wf=new ja(3407718,0,6);Wf.position.set(1.4,4.5,2.2);rn.add(Wf);const Xf=new ja(16724787,0,6);Xf.position.set(1.4,4.5,-2.2);rn.add(Xf);const _o=new ym(16773590,0,90,.22,.6,1.2);_o.position.set(1.1,5.05,1.25);_o.target.position.set(40,-2,3);rn.add(_o,_o.target);const Hm=new Wo(5.5,48,32,1,!0);Hm.translate(0,-24,0);const db=new en({uniforms:{uOp:{value:0}},transparent:!0,depthWrite:!1,blending:Pi,side:vn,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(max(abs(dot(n,normalize(-mv.xyz))),1e-4),2.5); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(max(vUv.y,1e-4),2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }"}),qf=new ce(Hm,db);qf.position.copy(_o.position);qf.quaternion.setFromUnitVectors(new C(0,-1,0),new C(39,-7,2).normalize());const ws=2600,Vi=new Float32Array(ws*3),Qu=new Float32Array(ws),Vm=new Float32Array(ws),ns=new Float32Array(ws*3),_r=new Float32Array(ws),gc=new Float32Array(ws),$f=new Float32Array(ws);let Tr=0;const zo=new $t;zo.setAttribute("position",new Nt(Vi,3).setUsage(Gn));zo.setAttribute("aAlpha",new Nt(Qu,1).setUsage(Gn));zo.setAttribute("aSize",new Nt(Vm,1).setUsage(Gn));const vc=new en({uniforms:{uScale:{value:500},uCol:{value:new Fe(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`}),Yf=new Wr(zo,vc);Yf.frustumCulled=!1;fn.add(Yf);const wn=new C,Gl=new C,jf=new C;function Wl(i,e,t,n,s,o,r,a,l){const c=Tr;Tr=(Tr+1)%ws,wn.set(i,e,t),rn.localToWorld(wn),Gl.set(n,s,o).applyQuaternion(rn.quaternion).addScaledVector(jf,l),Vi.set([wn.x,wn.y,wn.z],c*3),ns.set([Gl.x,Gl.y,Gl.z],c*3),_r[c]=0,gc[c]=r,$f[c]=a}for(const i of[-1.25,1.25])Ke(Zt(.16,.19,1,Oe.navy,14),-5.9,3.8,i),Ke(Zt(.17,.17,.08,Oe.black,14),-5.9,4.32,i);const Mo=420,Pa=new Float32Array(Mo*3),Io=new Float32Array(Mo*3),xa=new Float32Array(Mo),ef=new Float32Array(Mo).fill(1),tf=new Float32Array(Mo),Kf=new Float32Array(Mo);let qh=0;const Oo=new $t;Oo.setAttribute("position",new Nt(Pa,3).setUsage(Gn));Oo.setAttribute("aAlpha",new Nt(tf,1).setUsage(Gn));Oo.setAttribute("aSize",new Nt(Kf,1).setUsage(Gn));const Zf=new en({uniforms:{uScale:{value:500},uCol:{value:new Fe(.5,.5,.5)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=(1.-smoothstep(.1,.5,d*puff))*vA; /* ngưỡng smoothstep phải tăng dần: smoothstep(.5,.1,x) không xác định theo chuẩn GLSL → NaN → ô vuông đen (05/12/2026) */ if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`}),Jf=new Wr(Oo,Zf);Jf.frustumCulled=!1;fn.add(Jf);function a0(i,e,t,n){const s=qh;qh=(qh+1)%Mo,wn.set(i,e,t),rn.localToWorld(wn),Pa.set([wn.x,wn.y,wn.z],s*3),Io.set([(Math.random()-.5)*.4,1.2+Math.random()*1.2,(Math.random()-.5)*.4],s*3),xa[s]=0,ef[s]=2.5+Math.random()*2.5+n*1.5,Kf[s]=.5}function pb(i,e){let t=(5+e*26)*i;for(;t>0;)(t>=1||Math.random()<t)&&(a0(-5.9,4.45,-1.25,e),a0(-5.9,4.45,1.25,e)),t-=1;for(let n=0;n<Mo;n++){if(xa[n]>=ef[n]){tf[n]=0;continue}xa[n]+=i;const s=n*3,o=xa[n]/ef[n];Io[s+1]*=Math.exp(-i*.6),Io[s]+=.35*i,Io[s+2]+=.2*i,Pa[s]+=Io[s]*i,Pa[s+1]+=Io[s+1]*i,Pa[s+2]+=Io[s+2]*i,tf[n]=Math.min(1,xa[n]*5)*Math.pow(Math.max(0,1-o),1.6)*(.16+.2*e),Kf[n]=.6+o*(3.2+e*2.5)}Oo.attributes.position.needsUpdate=Oo.attributes.aAlpha.needsUpdate=Oo.attributes.aSize.needsUpdate=!0}const mb=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,62,128,4);const n=new gn(i);return n.colorSpace=kt,n})(),Gm=i=>{const e=new Pc(new $a({map:mb,color:i,blending:Pi,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return e.scale.setScalar(2.4),e},Rn=(i,e,t)=>{const n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function Xl(i,e,t){const n=Math.floor(i),s=Math.floor(e),o=Math.floor(t),r=i-n,a=e-s,l=t-o,c=r*r*(3-2*r),h=a*a*(3-2*a),f=l*l*(3-2*l),u=(g,x,p)=>g+(x-g)*p,v=(g,x,p)=>Rn(n+g,s+x,o+p);return u(u(u(v(0,0,0),v(1,0,0),c),u(v(0,1,0),v(1,1,0),c),h),u(u(v(0,0,1),v(1,0,1),c),u(v(0,1,1),v(1,1,1),c),h),f)}const us=(i,e,t)=>Xl(i,e,t)*.5+Xl(i*2.1,e*2.1,t*2.1)*.25+Xl(i*4.3,e*4.3,t*4.3)*.125+Xl(i*8.7,e*8.7,t*8.7)*.0625,l0=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#cfc9bb",t.fillRect(0,0,512,512);for(let s=0;s<700;s++){const o=150+tt()*90|0;t.fillStyle=`rgba(${o},${o-4},${o-12},0.18)`,t.beginPath(),t.arc(tt()*512,tt()*512,3+tt()*22,0,7),t.fill()}for(let s=0;s<26;s++){const o=tt()*512;t.fillStyle=`rgba(70,64,54,${(.05+tt()*.08).toFixed(2)})`,t.fillRect(0,o,512,1+tt()*3)}for(let s=0;s<230;s++){const o=tt()*512,r=tt()*512*.9,a=40+tt()*380,l=1+tt()*(tt()<.15?14:5),c=tt()<.22,h=t.createLinearGradient(0,r,0,r+a);h.addColorStop(0,c?`rgba(150,96,52,${(.12+tt()*.18).toFixed(2)})`:`rgba(32,30,27,${(.12+tt()*.35).toFixed(2)})`),h.addColorStop(1,"rgba(32,30,27,0)"),t.fillStyle=h;for(let f=-1;f<=1;f++)t.fillRect(o+f*512,r,l,a);if(r+a>512)for(let f=-1;f<=1;f++)t.fillRect(o+f*512,r-512,l,a)}const n=new gn(e);return n.colorSpace=kt,n.wrapS=n.wrapT=Wn,n.repeat.set(5,2),n.anisotropy=8,n})(),oc=new Ce({vertexColors:!0,map:l0,bumpMap:l0,bumpScale:3,roughness:.93}),Vc=new Ce({color:16777215,roughness:.95}),Gc=(()=>{const i=new Fr(1,0),e=i.attributes.position;for(let n=0;n<e.count;n++){const s=.82+.3*Rn(e.getX(n)*3.1,e.getY(n)*2.7,e.getZ(n)*1.9);e.setXYZ(n,e.getX(n)*s,e.getY(n)*s*.72,e.getZ(n)*s)}i.deleteAttribute("normal");const t=V2(i);return t.computeVertexNormals(),t})(),Mr=2.4,gb=i=>Math.atan2(Math.sin(i),Math.cos(i));function $h(i,e,t,n){const s=new un(1,1,1,t,n,!1),o=s.attributes.position;s.translate(0,.5,0);const r=[[Rn(e,1.1,2.3)*6.28,.2+.16*Rn(e,3.1,.7),.07+.06*Rn(e,5.3,1.9)]];Rn(e,7.7,4.1)<.65&&r.push([r[0][0]+2+2*Rn(e,2.2,8.8),.12+.1*Rn(e,6.6,3.3),.045+.04*Rn(e,9.9,1.2)]);const a=[.27,.45,.62].map((A,w)=>A+.08*(Rn(e,w,4.4)-.5)),l=new Float32Array(o.count),c=new Float32Array(o.count);for(let A=0;A<o.count;A++){const w=o.getX(A),E=o.getY(A),b=o.getZ(A),y=Math.atan2(b,w),L=Math.cos(y),P=Math.sin(y),F=us(L*1.6+e,E*2.2,P*1.6)-.47,H=1-Math.abs(2*us(L*9+e,E*1.1,P*9)-1),O=us(L*6+e,E*10,P*6)-.47;let U,V=1;if(i===1)U=Math.pow(Math.max(0,1-Math.pow(E,2.4)),.42)*1.15;else{U=1-.07*E,i===2&&(V=.74+.26*Math.pow(Math.abs(Math.cos(y+e)),.7));const q=.8*V;U*=E>q?Math.sqrt(Math.max(0,1-Math.pow((E-q)/(1.02-q),2))):1}const z=us(L*2.4+e*1.3,2.7,P*2.4);for(let q=0;q<3;q++)U*=1-.055*si(a[q]-.004,a[q]+.02,E)*si(.42,.58,z+.06*q);const K=1-.24*Math.exp(-Math.pow((E-.035)/.03,2));let X=0;for(const[q,k,ie]of r){const Y=gb(y-q)/k;if(Math.abs(Y)>=1)continue;const W=ie*Math.sqrt(1-Y*Y);X=Math.max(X,(1-si(W-.014,W+.004,E))*(1-si(.72,1,Math.abs(Y))))}const ee=Math.max(0,(1+F*.85+(H-.7)*.42+O*.14)*U*K*(1-.55*X)),Me=i===3?E*E*.45:0;o.setXYZ(A,w*ee+Me,(Math.min(E,V)-.02)*Mr*(1+.1*F),b*ee),l[A]=X,c[A]=ee}s.computeVertexNormals();const h=s.attributes.normal,f=new Float32Array(o.count);for(let A=0;A<o.count;A++){const w=o.getX(A),E=o.getY(A)/Mr,b=o.getZ(A);f[A]=Di.clamp((h.getY(A)-.22)*2.6+(us(w*3+e,E*6,b*3)-.46)*2.6+si(.78,.95,E)*.9,0,1)*si(.08,.15,E)*(1-l[A])}for(let A=0;A<o.count;A++){if(f[A]<.05)continue;const w=o.getX(A),E=o.getY(A),b=o.getZ(A),y=Math.hypot(w,b),L=Math.min(1,y*3)/Math.max(y,1e-4),P=f[A]*(.012+.04*us(w*17+e,E*9,b*17)),F=w*L,H=b*L,O=Math.hypot(F,.75,H);o.setXYZ(A,w+F/O*P,E+.75/O*P*Mr*.5,b+H/O*P)}s.computeVertexNormals();const u=[],v=[],g=new Fe(15921128),x=new Fe(9275260),p=new Fe(3947059),m=new Fe(5200442),d=new Fe(1315343),S=new Fe(6261306),M=new Fe(3034914),N=new Fe(8032069);for(let A=0;A<o.count;A++){const w=o.getX(A),E=o.getY(A)/Mr,b=o.getZ(A),y=g.clone().lerp(x,us(w*8,E*12+e,b*8)*.9);E<.075&&y.lerp(E<.03?m:p,1-E/.075),y.lerp(d,l[A]*.9);const L=S.clone().lerp(M,us(w*5+e,E*7,b*5)).lerp(N,Math.max(0,us(w*11,E*13,b*11+e)-.55)*1.5);y.lerp(L,f[A]),u.push(y.r,y.g,y.b),f[A]>.55&&E>.12&&Rn(w*17.3+e,E*41.1,b*23.7)<.16&&v.push(A)}return s.setAttribute("color",new _t(u,3)),{geo:s,spots:v}}function vb(i,e){const t=$h(i,e,Hn?64:112,Hn?40:72),n=$h(i,e,Hn?40:60,Hn?24:36),s=$h(i,e,Hn?24:32,Hn?14:18),o=t.geo.attributes.position,r=t.geo.attributes.normal,a=t.spots,l=Math.min(a.length,Hn?70:240),c=new ms(Gc,Vc,Math.max(1,l)),h=new dt,f=new bi,u=new C(0,1,0),v=new C,g=new C,x=new Fe;for(let p=0;p<l;p++){const m=a[Math.floor(Rn(p*1.7,e,3.3)*a.length)];v.set(r.getX(m),r.getY(m),r.getZ(m)),f.setFromUnitVectors(u,v.lerp(u,.55).normalize());const d=.03+Math.pow(Rn(p,e*2.1,9.1),2)*.08;g.set(d*(1+Rn(p,1,e)),d,d*(1+Rn(p,2,e))),h.compose(new C(o.getX(m),o.getY(m)+d*.3,o.getZ(m)),f,g),c.setMatrixAt(p,h),c.setColorAt(p,x.setHex(4024874).lerp(new Fe(1915415),Rn(p,e,5.5)).lerp(new Fe(7047738),Rn(e,p,1.1)*.35).multiplyScalar(.9+Rn(p,7,e)*.3))}return c.count=l,{hi:t.geo,mid:n.geo,lo:s.geo,trees:c}}const Yh=[[0,1.3],[1,4.1],[2,7.7],[3,9.9],[0,13.2]].map(([i,e])=>vb(i,e));function xb(i,e,t){const n=Yh[Math.floor(Rn(i,2.2,7.1)*Yh.length)],s=new mt,o=new gy,r=()=>{const c=new ms(Gc,Vc,n.trees.count);return c.instanceMatrix=n.trees.instanceMatrix,c.instanceColor=n.trees.instanceColor,c.count=n.trees.count,c.computeBoundingSphere(),c},a=new mt;a.add(new ce(n.hi,oc),r());const l=new mt;return l.add(new ce(n.mid,oc),r()),o.addLevel(a,0),o.addLevel(l,380+4*e),o.addLevel(new ce(n.lo,oc),1300),s.add(o),s.scale.set(e,t/Mr,e),s.userData.model="nui-da-"+(Yh.indexOf(n)%3+1),s}Vt=Hf(777);const Wc=[],ui=[],fs=4400;for(let i=0;i<22;i++){let e,t;do e=(Vt()*2-1)*fs/2,t=(Vt()*2-1)*fs/2;while(Math.hypot(e,t)<420||e>-150&&e<1500&&Math.abs(t)<260);const n=new mt,s=1+Math.floor(Vt()*4);for(let o=0;o<s;o++){const r=30+Vt()*60,a=xb(i*3.7+o*1.3,r,70+Vt()*160),l=(Vt()-.5)*200,c=(Vt()-.5)*150;a.position.set(l,-1,c),a.rotation.y=Vt()*6.28,n.add(a),ui.push({grp:n,ox:l,oz:c,R:r*1.25})}n.position.set(e,0,t),fn.add(n),Wc.push(n)}const xc=(()=>{const{grp:i,cols:e}=ZS({ROCK_MAT:oc,TREE_GEO:Gc,TREE_MAT:Vc,fbm3:us,hash3:Rn,smooth:si,isMobile:Hn});i.position.set(600,0,-230);for(let t=ui.length-1;t>=0;t--){const n=ui[t];if(Math.hypot(n.grp.position.x+n.ox-600,n.grp.position.z+n.oz+230)<n.R+70){const s=n.grp.children.find(o=>o.position.x===n.ox&&o.position.z===n.oz);s&&(s.visible=!1),ui.splice(t,1)}}for(const t of e)ui.push({grp:i,...t});return fn.add(i),Wc.push(i),i})(),Wm=eb({scene:fn,towers:ui,renderer:Sn,isMobile:Hn,TREE_GEO:Gc,TREE_MAT:Vc,vr:tt}),_c=[];function _b(i){const e=new mt,t=new Xt({color:i?12986408:3046706,roughness:.45,roughnessMap:Bs,clearcoat:.5}),n=Zt(.6,.72,1.6,t,24);n.position.y=.3,e.add(dn(n));const s=Zt(.62,.62,.14,Oe.white,24);s.position.y=.85,e.add(s);const o=i?Zt(.38,.38,.6,t,20):new ce(new Wo(.45,.7,20),t);o.position.y=1.45,e.add(dn(o));const r=new Tn({color:i?16724016:3211104}),a=new ce(new mn(.1,10,8),r);return a.position.y=1.9,e.add(a),e.userData={lm:r,base:new Fe(i?16724016:3211104),ph:Vt()*6},e}for(let i=0;i<8;i++)for(const e of[!0,!1]){const t=_b(e);t.position.set(160+i*140,0,(e?-1:1)*(32+i%3*6)+Math.sin(i)*25),fn.add(t),_c.push(t)}const Xc=(()=>{const e=new Float32Array(4200);for(let s=0;s<1400;s++){const o=Vt()*2-1,r=Vt()*6.283,a=Math.abs(o)*.95+.05,l=Math.sqrt(1-a*a);e.set([Math.cos(r)*l*3800,a*3800,Math.sin(r)*l*3800],s*3)}const t=new $t;t.setAttribute("position",new Nt(e,3));const n=new Wr(t,new Rf({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));return fn.add(n),n})(),Mb=3,La=7,Le={mode:"truyen",started:!1,over:!1,t0:0,tEnd:0,score:0,caught:0,checked:0,act:!1,focus:null,storm:1,stormTo:1,bolt:!0,flash:0,flash2:0,nextBolt:6,siren:!1,mood:"tuan",perf:{acc:0,n:0,pr:Sn.getPixelRatio()}},jh=St("toasts"),ko=St("act"),c0=ko.querySelector("span"),h0=St("obj");function ri(i,e=""){const t=document.createElement("div");for(t.className="toast "+e,t.textContent=i,jh.appendChild(t);jh.children.length>2;)jh.firstChild.remove();setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),600)},Math.min(3800,1800+i.length*20))}function Mc(i,e,t,n,s,o,r,a){const l=Tr;Tr=(Tr+1)%ws,Vi[l*3]=i,Vi[l*3+1]=e,Vi[l*3+2]=t,ns[l*3]=n,ns[l*3+1]=s,ns[l*3+2]=o,_r[l]=0,gc[l]=r,$f[l]=a}const hn={cabin:new Ce({color:15328470,roughness:.75,roughnessMap:Bs}),white:new Ce({color:15790314,roughness:.55,roughnessMap:Bs}),win:new Ce({color:1775378,emissive:16760944,emissiveIntensity:1.4,roughness:.2}),glass:new Xt({color:726560,roughness:.05,transmission:0,clearcoat:1,envMapIntensity:1.5}),tarp:[1920908,3099178,8018474].map(i=>new Ce({color:i,roughness:.92})),net:new Ce({color:3103290,roughness:1}),pole:new Ce({color:6112816,roughness:.8}),steel:new Ce({color:9081755,roughness:.45,metalness:.7}),dark:new Ce({color:1842979,roughness:.55,metalness:.2}),hatch:new Ce({color:3104074,roughness:.7,roughnessMap:Bs}),box:[11879724,2781096,13213754].map(i=>new Ce({color:i,roughness:.6,roughnessMap:Bs}))},yb={},Sb=i=>yb[i]||=new Tn({color:new Fe(i).multiplyScalar(4)}),Qf=new mn(1,8,6);function Kh(i,e){const s=document.createElement("canvas");s.width=1024,s.height=256;const o=s.getContext("2d"),r=256*.62;if(i==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<256;c+=22)o.fillStyle=l[(c/22|0)%4],o.fillRect(0,c,1024,22),o.fillStyle="rgba(20,10,4,.55)",o.fillRect(0,c,1024,2);for(let c=0;c<900;c++){const h=tt()*256;o.strokeStyle=`rgba(${tt()<.5?"30,16,6":"150,100,60"},${(.08+tt()*.15).toFixed(2)})`,o.lineWidth=1+tt()*1.5,o.beginPath(),o.moveTo(tt()*1024,h),o.bezierCurveTo(tt()*1024,h+(tt()-.5)*6,tt()*1024,h+(tt()-.5)*6,tt()*1024,h),o.stroke()}for(let c=30;c<1024;c+=70+tt()*40)o.fillStyle="rgba(15,8,3,.35)",o.fillRect(c,0,2,256);o.fillStyle="#1f5f9a",o.fillRect(0,0,1024,16),o.fillStyle="#e8e2d0",o.fillRect(0,16,1024,5),o.fillStyle="rgba(25,30,20,.55)",o.fillRect(0,r+10,1024,256)}else if(i==="hang"){o.fillStyle="#20303f",o.fillRect(0,0,1024,256),o.fillStyle="#8a2a22",o.fillRect(0,r,1024,256),o.fillStyle="#e7e7e2",o.fillRect(0,r-5,1024,4),o.fillStyle="#d8d4c8",o.fillRect(0,0,1024,10);for(let l=0;l<1024;l+=64)o.fillStyle="rgba(0,0,0,.25)",o.fillRect(l,10,2,r-15);for(let l=0;l<90;l++){const c=tt()*1024,h=20+tt()*90,f=o.createLinearGradient(0,10,0,10+h);f.addColorStop(0,`rgba(150,80,40,${(.2+tt()*.3).toFixed(2)})`),f.addColorStop(1,"rgba(150,80,40,0)"),o.fillStyle=f,o.fillRect(c,10,1+tt()*3,h)}}else o.fillStyle="#3a4048",o.fillRect(0,0,1024,256),o.fillStyle="#121417",o.fillRect(0,r-10,1024,256),o.fillStyle="#d0661c",o.fillRect(0,26,1024,7),o.fillStyle="#c9ccd0",o.fillRect(0,0,1024,8);for(let l=0;l<500;l++)o.fillStyle=`rgba(${tt()<.5?"255,255,255":"0,0,0"},${(.015+tt()*.03).toFixed(3)})`,o.fillRect(tt()*1024,tt()*256,3+tt()*25,2+tt()*8);e&&(o.save(),o.font=`800 ${i==="toc"?30:34}px "Be Vietnam Pro", Arial, sans-serif`,o.textBaseline="middle",o.fillStyle=i==="go"?"#f3ecd8":"#f2f2f2",o.fillText(e,1024*.66,256*(i==="go"?.28:.3)),o.restore());const a=new gn(s);return a.colorSpace=kt,a.anisotropy=8,a}const bb=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle="#9c7a4a",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let s=0;s<128;s+=8)e.fillStyle=(s+n)/8%2?"rgba(60,40,15,.35)":"rgba(255,230,180,.12)",e.fillRect(s,n,8,8);const t=new gn(i);return t.colorSpace=kt,t.wrapS=t.wrapT=Wn,t.repeat.set(6,3),t})();function rc(i,e,t,n=.75){const s=-i/2,o=i/2,r=28,a=x=>1.3+n*Math.pow(Math.max(0,(x-s)/i),2.2),l=x=>{const p=(x-(o-.38*i))/(.38*i);return p>0?-.75+1.9*Math.pow(p,1.7):-.75+.3*Math.max(0,1-(x-s)/2)},c=[];for(let x=0;x<=r;x++){const p=s+i*x/r;c.push(new Te(p,a(p)))}for(let x=r;x>=0;x--){const p=s+i*x/r;c.push(new Te(p,l(p)))}let h=new Ur(new ks(c),{depth:e,bevelEnabled:!1,steps:1});h.translate(0,0,-e/2);const f=h.attributes.position;for(let x=0;x<f.count;x++){const p=f.getX(x),m=f.getY(x),d=(p-(o-.42*i))/(.42*i),S=d>0?Math.sqrt(Math.max(.0025,1-d*d)):1,M=.86+.14*si(s,s+2.5,p),N=Math.min(1,Math.max(0,(m-l(p))/(a(p)-l(p))));f.setZ(x,f.getZ(x)*S*M*(.3+.7*Math.sqrt(N)))}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=Em(h,.7);const u=h.attributes.position,v=new Float32Array(u.count*2),g=1.3+n;for(let x=0;x<u.count;x++)v[x*2]=(u.getX(x)-s)/i,v[x*2+1]=(u.getY(x)+.75)/(g+.75);return h.setAttribute("uv",new Nt(v,2)),new ce(h,t)}function wb(i,e,t){const n=new mt;n.rotation.order="YXZ";const s=(c,h,f,u)=>(c.position.set(h,f,u),n.add(c),c),o=(c,h,f,u,v)=>{const g=s(new ce(Qf,Sb(c)),f,u,v);return g.scale.setScalar(h),g.userData.lamp=!0,g},r=c=>new Ce({roughness:e==="toc"?.35:.8,metalness:e==="hang"?.25:0,...c}),a=(c,h,f,u)=>{for(let v=0;v<h;v++){const g=1.5+tt(),x=.7+tt()*.6;dn(s(Mt(g,x,f,hn.tarp[Math.floor(tt()*3)]),c+v*2,u+x/2,(tt()-.5)*.3)).rotation.y=(tt()-.5)*.12}};let l;if(e==="toc"){l=11+tt()*1.5;const c=3.3,h=Kh("toc",t),f=dn(rc(l,c,r({map:h}),.45));f.scale.y=.62,n.add(f),s(Mt(l*.9,.06,c*.8,hn.dark),0,.82,0);const u=-l*.08;dn(s(Mt(1.3,.9,1.6,hn.white),u,1.25,0));const v=s(Mt(.06,.6,1.7,hn.glass),u+.75,1.85,0);v.rotation.z=-.6,s(Mt(1.8,.08,2,hn.dark),u-.3,2.5,0);for(const g of[-.9,.9])s(Zt(.03,.03,.9,hn.steel,6),u-1.1,2.05,g);for(const g of i?[-.75,0,.75]:[-.5,.5])dn(s(Mt(.55,.9,.42,hn.dark),-l/2-.1,1.05,g)),s(Mt(.2,.9,.12,hn.dark),-l/2-.15,.3,g);i&&a(u+1.6,2,c*.6,.85),o(16722474,.08,u+.4,1.75,-.85),o(2817898,.08,u+.4,1.75,.85),o(16777215,.08,u-1.1,2.6,0)}else if(e==="hang"){l=15+tt()*2.5;const c=4.6;dn(s(rc(l,c,r({map:Kh("hang",t)}),.6),0,0,0)),s(Mt(l*.92,.06,c*.86,hn.hatch),0,1.38,0);const h=-l/2+2;dn(s(Mt(3,1.6,c*.8,hn.white),h,2.2,0)),dn(s(Mt(2.3,1.1,c*.66,hn.white),h+.2,3.55,0)),s(Mt(.05,.45,c*.6,hn.win),h+1.37,3.65,0);for(const g of[-1,1])s(Mt(1.8,.4,.05,hn.win),h+.2,3.65,g*(c*.33+.03)),s(Mt(2.2,.35,.05,hn.win),h,2.4,g*(c*.4+.03));s(Mt(2.6,.1,c*.74,hn.dark),h+.2,4.15,0),dn(s(Zt(.32,.38,1.4,hn.box[0],12),h-.9,4.6,0)),s(Zt(.33,.33,.25,hn.dark,12),h-.9,5.25,0);const f=1.2;if(dn(s(Mt(l*.42,.75,c*.7,hn.hatch),f,1.75,0)),i)a(f-2.5,3,c*.62,2.1);else for(let g=0;g<2;g++)dn(s(Mt(2.6,1.1,1.3,hn.box[Math.floor(tt()*3)]),f-1.6+g*3,2.68,(tt()-.5)*1.2));const u=l/2-3.6;dn(s(Zt(.12,.16,5.2,hn.box[2],10),u,3.9,0));const v=s(Zt(.07,.09,5,hn.box[2],8),u-2.1,3.4,0);v.rotation.z=-1.2,o(16777215,.13,u,6.6,0),o(16722474,.1,h+1.2,4.25,-c*.37),o(2817898,.1,h+1.2,4.25,c*.37),o(16777215,.09,-l/2+.2,2,0)}else{l=13+tt()*3.5;const c=4+tt()*.8;dn(s(rc(l,c,r({map:Kh("go",t),bumpMap:null})),0,0,0)),s(Mt(l*.9,.06,c*.82,hn.pole),0,1.35,0);const h=-l/2+2.3,f=c*.7;dn(s(Mt(2.6,1.8,f,hn.cabin),h,2.2,0)),s(Mt(3,.12,f+.35,hn.pole),h,3.15,0),s(Mt(.05,.55,f*.8,hn.win),h+1.32,2.6,0);for(const x of[-1,1])s(Mt(1.5,.45,.05,hn.win),h,2.6,x*(f/2+.03));const u=l*.36,v=new ce(new un(c*.42,c*.42,u,20,1,!0,0,Math.PI),new Ce({map:bb,roughness:.95,side:vn}));v.rotation.z=Math.PI/2,v.scale.set(.7,1,.78),dn(s(v,h+1.3+u/2,1.55,0));const g=l*.14;if(dn(s(Zt(.07,.1,6.5,hn.pole,8),g,4.4,0)),o(16777215,.14,g,7.7,0),o(16722474,.11,h+1,3.3,-f/2),o(2817898,.11,h+1,3.3,f/2),o(16777215,.09,-l/2+.2,1.9,0),i)a(l*.2,2,c*.55,1.35);else if(s(new ce(new mn(1,12,8),hn.net),l*.3,1.45,0).scale.set(1.4,.45,1),tt()<.8)for(const[p,m]of[[l/2-.6,2.4],[h-1.4,3.4]])for(let d=1;d<=5;d++){const S=d/6;o(16773320,.13,g+(p-g)*S,7.5+(m-7.5)*S-Math.sin(S*Math.PI)*.5,0)}}return n.userData.kind=e,{g:n,L:l}}const u0=["18.000 bao thuốc lá ngoại không hoá đơn","25.000 lít dầu DO không rõ nguồn gốc","3,2 tấn nội tạng động vật đông lạnh không kiểm dịch","1.200 kg pháo nổ"],Tb=[!1,!0,!1,!1,!0,!1,!0],ji=[],f0=["go","hang","go","toc","go","hang","toc"];for(let i=0;i<La;i++){const e=Tb[i];let t=0,n=0,s=0,o;do{const f=i/La*Math.PI*2+Vt()*.6,u=380+Vt()*1100;t=Math.cos(f)*u,n=Math.sin(f)*u,o=ui.every(v=>Math.hypot(t-v.grp.position.x-v.ox,n-v.grp.position.z-v.oz)>v.R+70)}while(!o&&++s<60);const r=`QN-${9e4+Math.floor(Vt()*9999)}-TS`,a=e&&Vt()<.5,{g:l,L:c}=wb(e,f0[i],a?"":r);fn.add(l);const h=document.createElement("div");h.className="mk",St("marks").appendChild(h),ji.push({g:l,L:c,lau:e,el:h,pos:new C(t,0,n),head:Vt()*6.28,v:1,vmax:11.5+Vt()*1.5,d:1e9,state:"troi",res:"",prog:0,wander:Vt()*100,known:!1,warned:!1,lost:!1,sneaky:e&&i===La-1,name:a?"không số hiệu":r,kind:f0[i],cargo:e?u0.splice(Math.floor(Vt()*u0.length),1)[0]:"",txt:""})}const Ka=new mt;Ka.position.set(.5,4.92,0);rn.add(Ka);Ka.add(Mt(.28,.1,1,Oe.black));const Za=new ce(Qf,new Tn({color:2117887})),Ja=new ce(Qf,new Tn({color:16719904}));Za.scale.setScalar(.11);Ja.scale.setScalar(.11);Za.position.set(0,.1,-.33);Ja.position.set(0,.1,.33);Ka.add(Za,Ja);const yc=new ja(3170559,0,45,1.6);yc.position.set(.5,5.6,0);rn.add(yc);const Sc=Gm(3828735),bc=Gm(16726570);Sc.position.copy(Za.position);bc.position.copy(Ja.position);Ka.add(Sc,bc);const nf=new en({uniforms:{uC:{value:new Fe},uA:{value:0}},side:Jn,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`}),qc=new ce(new mn(3e3,32,16),nf);qc.renderOrder=1;fn.add(qc);const $c=Hn?1800:3600,ro=70,Do=new Float32Array($c*3),Xm=new Float32Array($c*6);for(let i=0;i<$c;i++)Do.set([(Vt()*2-1)*ro,Vt()*55-15,(Vt()*2-1)*ro],i*3);const ed=new $t;ed.setAttribute("position",new Nt(Xm,3).setUsage(Gn));const qm=new Ic({color:11123919,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Er=new Af(ed,qm);Er.frustumCulled=!1;fn.add(Er);function Eb(i){if(Er.visible=Le.storm>.03,qm.opacity=.3*Le.storm,!Er.visible)return;Er.position.copy(At.position);const e=-6,t=3,n=24,s=o=>o>ro?o-2*ro:o<-ro?o+2*ro:o;for(let o=0;o<$c;o++){const r=o*3;let a=Do[r+1]-n*i,l=s(Do[r]+e*i),c=s(Do[r+2]+t*i);a<-15&&(a+=55,l=(Math.random()*2-1)*ro,c=(Math.random()*2-1)*ro),Do[r]=l,Do[r+1]=a,Do[r+2]=c,Xm.set([l,a,c,l+e*.05,a-1.2,c+t*.05],o*6)}ed.attributes.position.needsUpdate=!0}const Ar=i=>440*Math.pow(2,(i-69)/12),Ab={tuan:[[50,53,57,60],[48,52,55,62],[47,50,55,59],[45,50,53,57]],duoi:[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],sang:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]]},$m={tuan:72,duoi:120,sang:80};function Rb(i){const e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=i.createBuffer(2,i.sampleRate*2.6,i.sampleRate);for(let v=0;v<2;v++){const g=t.getChannelData(v);for(let x=0;x<g.length;x++)g[x]=(Math.random()*2-1)*Math.pow(1-x/g.length,3)}const n=i.createConvolver();n.buffer=t;const s=i.createGain();s.gain.value=.4,n.connect(s).connect(e);const o=i.createGain();o.connect(e),o.connect(n);const r=i.createGain();r.gain.value=0,r.connect(i.destination);const a=(v,g,x)=>{const p=i.createBufferSource();p.buffer=Bt.buf,p.loop=!0,p.playbackRate.value=.7+Math.random()*.6;const m=i.createBiquadFilter();m.type=v,m.frequency.value=g,m.Q.value=x;const d=i.createGain();return d.gain.value=0,p.connect(m).connect(d).connect(r),p.start(),d},l=a("highpass",1600,.4),c=a("bandpass",380,.8),h=i.createOscillator();h.type="square";const f=i.createBiquadFilter();f.type="lowpass",f.frequency.value=1800;const u=i.createGain();u.gain.value=0,h.connect(f).connect(u).connect(i.destination),h.start(),Bt.mus={out:e,bus:o,next:i.currentTime+.2,step:0},Bt.wx={wout:r,rainG:l,windG:c,so:h,sirG:u},setInterval(Cb,60)}function Cb(){const i=Bt&&Bt.mus;if(!i)return;const e=Bt.ctx;for(i.next<e.currentTime&&(i.next=e.currentTime+.05);i.next<e.currentTime+.25;)Ib(i.step,i.next),i.next+=30/$m[Le.mood],i.step++}function xo(i,e,t,n){const s=Bt.ctx.createGain();return s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(e,i+t),s.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(Bt.mus.bus),s}function Rr(i,e,t,n,s,o=0){const r=Bt.ctx.createOscillator();return r.type=i,r.frequency.value=e,r.detune.value=o,r.connect(s),r.start(t),r.stop(t+n+.1),r}function Pb(i,e,t,n){const s=Bt.ctx,o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=n,o.connect(xo(e,.026,.9,t+1.2));for(const r of[-7,7])Rr("sawtooth",Ar(i),e,t+1.2,o,r)}function Zh(i,e,t){const n=xo(e,t,.005,1.1);Rr("triangle",Ar(i),e,1.1,n),Rr("sine",Ar(i)*2,e,.6,xo(e,t*.35,.005,.6))}function d0(i,e,t,n,s,o){const r=Bt.ctx,a=r.createBufferSource();a.buffer=Bt.buf;const l=r.createBiquadFilter();l.type=i,l.frequency.value=e,l.Q.value=t,a.connect(l).connect(xo(n,s,.002,o)),a.start(n,Math.random()),a.stop(n+o+.05)}function Lb(i){const e=Bt.ctx,t=e.createOscillator();t.frequency.setValueAtTime(120,i),t.frequency.exponentialRampToValueAtTime(42,i+.14),t.connect(xo(i,.45,.003,.3)),t.start(i),t.stop(i+.35)}function Ib(i,e){const t=Le.mood,n=i%8,s=Ab[t][Math.floor(i/8)%4],o=240/$m[t];n===0&&s.forEach(r=>Pb(r,e,o,t==="duoi"?1100:t==="sang"?1600:750)),t==="duoi"?(Rr("triangle",Ar(s[0]-12),e,.2,xo(e,.14,.005,.22)),(n===0||n===3||n===4)&&Lb(e),(n===2||n===6)&&d0("bandpass",1900,.8,e,.16,.16),d0("highpass",7500,.5,e,n%2?.035:.06,.05),Zh(s[i*3%4]+12,e,.04)):t==="tuan"?(n===0&&Rr("triangle",Ar(s[0]-12),e,o,xo(e,.1,.05,o)),n%2===0&&Math.random()<.7&&Zh(s[(i/2|0)%4]+(Math.random()<.3?24:12),e,.035)):(n===0&&Rr("triangle",Ar(s[0]-12),e,o,xo(e,.09,.1,o)),Zh(s[n%4]+(n<4?12:24),e,.03))}function Db(i){if(!Bt||!Bt.wx)return;const e=Bt.ctx,t=e.currentTime+i;for(const[n,s,o,r]of[["lowpass",150,.9,4],["bandpass",900,i<1?.35:.08,.5]]){const a=e.createBufferSource();a.buffer=Bt.buf,a.playbackRate.value=.5;const l=e.createBiquadFilter();l.type=n,l.frequency.value=s;const c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(o,t+.06),c.gain.exponentialRampToValueAtTime(1e-4,t+r),a.connect(l).connect(c).connect(Bt.wx.wout),a.start(t),a.stop(t+r+.1)}}const Nb=i=>Math.atan2(Math.sin(i),Math.cos(i));function Ub(i){let e=!1;for(const t of ji){const n=t.pos.x-ae.pos.x,s=t.pos.z-ae.pos.z,o=Math.hypot(n,s);t.d=o,o<260&&(t.known=!0),t.state==="troi"&&t.lau&&!t.sneaky&&Le.started&&!Le.over&&o<(t.lost?260:170)&&(t.state="chay",t.warned=!1,ri(`Tàu ${t.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`,"bad"));let r=t.head,a=1.2,l=.12;t.state==="troi"||t.state==="xong"&&t.res==="ok"?r=t.head+Math.sin(Rt*.07+t.wander)*.6:t.state==="chay"?(e=!0,l=.5,r=Math.atan2(-s,n)+Math.sin(Rt*.45+t.wander)*.55,a=o>700?6:t.vmax,o>1300&&(t.state="troi",t.lost=!0,ri(`Tàu ${t.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`,"info"))):a=0;let c=Math.cos(r),h=-Math.sin(r);for(const A of ui){const w=t.pos.x-A.grp.position.x-A.ox,E=t.pos.z-A.grp.position.z-A.oz,b=Math.hypot(w,E),y=A.R+90-b;y>0&&(c+=w/b*y/35,h+=E/b*y/35),b<A.R+8&&(t.pos.x+=w/b*(A.R+8-b),t.pos.z+=E/b*(A.R+8-b))}if(a>0){r=Math.atan2(-h,c);const A=Nb(r-t.head);t.head+=Math.max(-l*i,Math.min(l*i,A))}t.v+=(a-t.v)*(1-Math.exp(-i*(a>t.v?.6:t.state==="dung"?.9:.35)));const f=Math.cos(t.head),u=-Math.sin(t.head);if(t.pos.x+=f*t.v*i,t.pos.z+=u*t.v*i,o<13&&o>.01){const A=n/o,w=s/o,E=13-o;t.pos.x+=A*E*.6,t.pos.z+=w*E*.6,ae.pos.x-=A*E*.4,ae.pos.z-=w*E*.4,Math.abs(ae.v)>2&&(Kt.shake=Math.min(1,Math.abs(ae.v)/12)),ae.v*=.9}const v=t.pos.x,g=t.pos.z,x=it.amp,p=t.L*.35,m=vi(v+f*p,g+u*p,Rt,x),d=vi(v-f*p,g-u*p,Rt,x),S=vi(v-u*2,g+f*2,Rt,x),M=vi(v+u*2,g-f*2,Rt,x);t.g.position.set(v,(m+d+S+M)/4-.15,g),t.g.rotation.set(-Math.atan2(S-M,4)*.7,t.head,Math.atan2(m-d,p*2)*.8+(t.v>6?.04:0));const N=Math.min(1,t.v/9);if(o<900&&N>.1){let A=70*N*i;for(;A>0;){if(A>=1||Math.random()<A){const w=Math.random()<.5?-1:1,E=v-f*t.L*.48,b=g-u*t.L*.48;Mc(E+(Math.random()-.5)*2,t.g.position.y+.1,b+(Math.random()-.5)*2,-f*1.5,.4+Math.random()*1.2*N,-u*1.5,2.2+Math.random()*2,.5+Math.random()*.6);const y=v+f*t.L*.38,L=g+u*t.L*.38;N>.5&&Mc(y-u*w*1.6,t.g.position.y+.2,L+f*w*1.6,-u*w*2.5*N,1+Math.random()*2*N,f*w*2.5*N,.7,.35)}A-=1}}}Le.over||(Le.mood=e?"duoi":"tuan")}function Fb(i){i.state="dung",Le.score+=50,ri(`Tàu ${i.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`,"info")}function Ym(i){Le.checked++,i.state="xong",i.lau?(i.res="giu",Le.caught++,Le.score+=300,ri(`Kiểm tra tàu ${i.name}: phát hiện ${i.cargo}. Tạm giữ tàu, lập biên bản!`,"good"),In.seize(i.cargo)):(i.res="ok",Le.score+=60,ri(`Tàu ${i.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`,"info"))}function zb(i){Le.over=!0,Le.tEnd=performance.now()/1e3,Le.mood="sang",Le.act=!1,Ln.w="quang",(Ln.t==="dem"||Ln.t==="hoanghon")&&(Ln.t="binhminh"),jr(16),ri(i||"Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…","good"),setTimeout(jm,8e3)}const sf=i=>`${String(Math.floor(i/60)).padStart(2,"0")}:${String(Math.floor(i%60)).padStart(2,"0")}`;function jm(){const i=Le.tEnd-Le.t0,e=Math.max(0,Math.round(900-i)),t=Le.score+e,n=i<420?3:i<720?2:1;St("endBody").innerHTML=`<p class="stars">${"★".repeat(n)}${"☆".repeat(3-n)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${sf(i)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${Le.checked}/${La}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${Le.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${e}</b></div>
      ${In.endStats()}
      <div class="stat total"><i>Tổng điểm</i><b>${t} điểm</b></div>
    </div>`,St("end").hidden=!1}function Ob(i){let e=null,t=1e9;for(const c of ji)if(c.state!=="xong"&&c.d<450){const h=c.d-(c.state==="chay"?300:0);h<t&&(t=h,e=c)}Le.focus=e;let n="Tìm tàu lạ trên radar",s=!1,o="";const r=Math.abs(ae.v)*1.944;e&&(e.state==="chay"?(o="dung",s=e.d<75,n=s?"Giữ: ra lệnh dừng tàu":`Đuổi tới dưới 75 m (còn ${Math.round(e.d)} m)`):(o="kt",e.d>=40?n=`Áp sát dưới 40 m (còn ${Math.round(e.d)} m)`:r>7?n="Giảm tốc dưới 7 hải lý/giờ":(s=!0,n="Giữ: kiểm tra tàu"))),Le.over&&(s=!1,n="Đã hoàn thành chuyến tuần tra");const a=Le.act&&s;Le.siren=a&&o==="dung";for(const c of ji)(c!==e||!a)&&(c.prog=Math.max(0,c.prog-i*.25));a&&(e.prog+=i/(o==="dung"?3.5:2.6),o==="dung"&&!e.warned&&(e.warned=!0,ri(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${e.name} dừng máy để kiểm tra!”`,"info")),o==="kt"&&e.sneaky&&e.prog>.45?(e.sneaky=!1,e.state="chay",e.prog=0,e.warned=!1,ri(`Tàu ${e.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`,"bad")):e.prog>=1&&(e.prog=0,o==="dung"?Fb(e):Ym(e)));const l=!!e&&!Le.over&&(o==="dung"?e.d<75:e.d<40);ko.classList.toggle("hide",!l&&!(e&&e.prog>0)),ko.classList.toggle("off",!s),ko.style.setProperty("--p",e?Math.min(1,e.prog).toFixed(3):0),c0.textContent!==n&&(c0.textContent=n)}const td={la:["Tàu lạ","#ffd54a"],troi:["chưa kiểm tra","#ffd54a"],chay:["đang bỏ chạy","#ff5252"],dung:["đã dừng máy","#ffa040"],giu:["đã tạm giữ","#4fc3f7"],ok:["hợp lệ","#3ddc84"]},nd=i=>i.state==="xong"?i.res:i.state==="troi"&&!i.known?"la":i.state;function kb(){const i=innerWidth,e=innerHeight;At.updateMatrixWorld();for(const t of ji){const n=t.el,s=t===Le.focus;if(t.d>1500||t.state==="xong"&&t.d>500){n.style.display="none";continue}wn.set(t.pos.x,t.g.position.y+9,t.pos.z).project(At);let o=(wn.x*.5+.5)*i,r=(-wn.y*.5+.5)*e,a="";const l=wn.z>1;if(l||o<0||o>i||r<0||r>e){if(!s){n.style.display="none";continue}let g=o-i/2,x=r-e/2;l&&(g=-g,x=-x);const p=Math.min((i/2-70)/Math.max(Math.abs(g),.001),(e/2-100)/Math.max(Math.abs(x),.001));o=i/2+g*p,r=e/2+x*p,a=`<b style="display:inline-block;transform:rotate(${Math.atan2(x,g)}rad)">➜</b> `}const c=(n.offsetWidth||160)/2+6;o=Math.max(c,Math.min(i-c,o)),r=Math.max(40,r);const[h,f]=td[nd(t)],u=t.known?`Tàu ${t.name}`:"",v=a+(u?`${u} · ${h}`:h)+` · ${Math.round(t.d)} m`;v!==t.txt&&(t.txt=v,n.innerHTML=v),n.style.display="",n.style.borderLeftColor=f,Of(n,t.d,s,f),n.style.transform=`translate(${o|0}px, ${r|0}px) translate(-50%, -100%)`+(s?" scale(1.12)":"")}}const yr=St("radar"),Bb=yr.getContext("2d");function Hb(){const i=Math.min(devicePixelRatio,2),e=yr.clientWidth,t=e/2;yr.width!==e*i&&(yr.width=yr.height=e*i);const n=Bb;n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,t,t-1,0,7),n.clip();const s=n.createRadialGradient(t,t,0,t,t,t);s.addColorStop(0,"rgba(6,40,40,.32)"),s.addColorStop(1,"rgba(2,14,20,.55)"),n.fillStyle=s,n.fill();const o=1e3,r=(t-4)/o,a=Math.cos(ae.head),l=-Math.sin(ae.head),c=-l,h=a,f=(g,x)=>{const p=g-ae.pos.x,m=x-ae.pos.z;return[t+(p*c+m*h)*r,t-(p*a+m*l)*r]};n.fillStyle="rgba(170,200,170,.5)";for(const g of ui){if(g.land)continue;const[x,p]=f(g.grp.position.x+g.ox,g.grp.position.z+g.oz);n.beginPath(),n.arc(x,p,Math.max(1.5,g.R/1.25*r),0,7),n.fill()}n.beginPath(),[[wt.x0,wt.quayZ],[wt.x1,wt.quayZ],[wt.x1,-6e3],[wt.x0,-6e3]].forEach(([g,x],p)=>{const[m,d]=f(g,x);p?n.lineTo(m,d):n.moveTo(m,d)}),n.fill(),n.strokeStyle="rgba(95,224,200,.22)",n.lineWidth=1;for(const g of[1/3,2/3])n.beginPath(),n.arc(t,t,(t-4)*g,0,7),n.stroke();n.beginPath(),n.moveTo(t,4),n.lineTo(t,e-4),n.moveTo(4,t),n.lineTo(e-4,t),n.strokeStyle="rgba(95,224,200,.1)",n.stroke(),n.strokeStyle="rgba(95,224,200,.45)";for(let g=0;g<36;g++){const x=g*Math.PI/18+ae.head-Math.PI/2,p=t-2,m=t-(g%9===0?9:5);n.beginPath(),n.moveTo(t+Math.cos(x)*p,t+Math.sin(x)*p),n.lineTo(t+Math.cos(x)*m,t+Math.sin(x)*m),n.stroke()}{const g=ae.head-Math.PI/2,x=t-15;n.fillStyle="rgba(255,213,74,.9)",n.font='800 9px "Be Vietnam Pro",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("B",t+Math.cos(g)*x,t+Math.sin(g)*x)}const u=Rt*2.4%(Math.PI*2),v=n.createConicGradient?n.createConicGradient(u-Math.PI/2-.9,t,t):null;v&&(v.addColorStop(0,"rgba(95,224,200,0)"),v.addColorStop(.143,"rgba(95,224,200,.32)"),v.addColorStop(.144,"rgba(95,224,200,0)"),n.fillStyle=v,n.fillRect(0,0,e,e));for(const g of ji){let[x,p]=f(g.pos.x,g.pos.z);const m=Math.atan2(x-t,-(p-t)),d=((u-m)%6.283+6.283)%6.283;if(Math.hypot(x-t,p-t)>t-6){if(g!==Le.focus)continue;const M=Math.atan2(p-t,x-t);x=t+Math.cos(M)*(t-6),p=t+Math.sin(M)*(t-6)}n.globalAlpha=.35+.65*Math.exp(-d*1.3),n.fillStyle=td[nd(g)][1],n.shadowColor=n.fillStyle,n.shadowBlur=6,n.beginPath(),n.arc(x,p,g===Le.focus?4:3,0,7),n.fill(),n.shadowBlur=0,g===Le.focus&&(n.strokeStyle=n.fillStyle,n.globalAlpha=.8,n.beginPath(),n.arc(x,p,7+Math.sin(Rt*5)*1.5,0,7),n.stroke())}{let[g,x]=f(0,0);if(Math.hypot(g-t,x-t)>t-8){const m=Math.atan2(x-t,g-t);g=t+Math.cos(m)*(t-8),x=t+Math.sin(m)*(t-8)}n.globalAlpha=1,n.fillStyle="#ffd54a",n.font="900 10px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("⌂",g,x)}n.globalAlpha=1,In.radar(n,f,t,r),n.globalAlpha=1,n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(t,t-6),n.lineTo(t-4,t+5),n.lineTo(t+4,t+5),n.fill(),n.strokeStyle="rgba(95,224,200,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(t,t,t-1,0,7),n.stroke()}const Wa=St("map"),_a=Wa.querySelector("canvas"),Vb=_a.getContext("2d");function Cr(){Wa.hidden=!Wa.hidden}function Gb(){const i=Math.min(devicePixelRatio,2),e=innerWidth,t=innerHeight;(_a.width!==e*i||_a.height!==t*i)&&(_a.width=e*i,_a.height=t*i);const n=Vb;n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,e,t);const s=Math.min(e,t)/2/2e3,o=e/2,r=t/2,a=(g,x)=>[o+(g-ae.pos.x)*s,r+(x-ae.pos.z)*s];n.strokeStyle="rgba(120,170,220,.12)",n.lineWidth=1;const l=Math.floor((ae.pos.x-4e3)/500)*500,c=Math.floor((ae.pos.z-4e3)/500)*500;for(let g=0;g<17;g++){const[x]=a(l+g*500,0),[,p]=a(0,c+g*500);n.beginPath(),n.moveTo(x,0),n.lineTo(x,t),n.stroke(),n.beginPath(),n.moveTo(0,p),n.lineTo(e,p),n.stroke()}n.fillStyle="#4f6b4a";for(const g of ui){if(g.land)continue;const[x,p]=a(g.grp.position.x+g.ox,g.grp.position.z+g.oz);n.beginPath(),n.arc(x,p,g.R/1.25*s,0,7),n.fill()}{const[g,x]=a(wt.x0,-6e3),[p,m]=a(wt.x1,wt.quayZ);n.fillStyle="#5b6f4f",n.fillRect(g,x,p-g,m-x)}for(const g of _c){const[x,p]=a(g.position.x,g.position.z);n.fillStyle=g.userData.base.r>.5?"#e53935":"#43a047",n.fillRect(x-1.5,p-1.5,3,3)}n.font="600 12px -apple-system,Segoe UI,Roboto,Arial",n.textAlign="center";for(const g of ji){const[x,p]=a(g.pos.x,g.pos.z),[m,d]=td[nd(g)];n.fillStyle=d,n.beginPath(),n.arc(x,p,5,0,7),n.fill(),n.fillText(g.known?`${g.name} · ${m}`:m,x,p-9)}In.map(n,a);{const[g,x]=a(0,0);n.fillStyle="#ffd54a",n.font="800 13px -apple-system,Segoe UI,Roboto,Arial",n.fillText("⌂ Trụ sở · sửa tàu",g,x-14),n.beginPath(),n.arc(g,x,5,0,7),n.fill()}if(Qe.follow&&Qe.follow.kind==="diem"){const[g,x]=a(Qe.follow.ref.x,Qe.follow.ref.z),[p,m]=a(ae.pos.x,ae.pos.z);n.strokeStyle="rgba(255,213,74,.8)",n.setLineDash([6,6]),n.beginPath(),n.moveTo(p,m),n.lineTo(g,x),n.stroke(),n.setLineDash([]),n.beginPath(),n.arc(g,x,9,0,7),n.stroke()}const[h,f]=a(ae.pos.x,ae.pos.z),u=Math.cos(ae.head),v=-Math.sin(ae.head);n.fillStyle="#fff",n.beginPath(),n.moveTo(h+u*11,f+v*11),n.lineTo(h-u*7-v*6,f-v*7+u*6),n.lineTo(h-u*7+v*6,f-v*7-u*6),n.fill(),n.fillStyle="rgba(255,255,255,.85)",n.font="700 14px -apple-system,Segoe UI,Roboto,Arial",n.fillText("B",e-30,90),n.fillText("▲",e-30,74),n.textAlign="left",n.font="12px -apple-system,Segoe UI,Roboto,Arial",n.fillStyle="rgba(255,255,255,.7)",n.fillText("Hải đồ vịnh · ô lưới 500 m · chạm mặt biển để tàu tự chạy tới · ✕ để đóng",16,t-60)}function Wb(i,e){Ub(i),Ob(i),Le.storm+=(Le.stormTo-Le.storm)*(1-Math.exp(-i*.45)),Le.nextBolt-=i,Le.bolt&&Le.storm>.3&&Le.nextBolt<=0&&(Le.nextBolt=5+Math.random()*11,Le.flash=1,Le.flash2=.1+Math.random()*.12,Db(.4+Math.random()*2.4)),Le.flash2>0&&(Le.flash2-=i,Le.flash2<=0&&(Le.flash=Math.max(Le.flash,.85))),Le.flash*=Math.exp(-i*7);const t=Le.flash*Le.storm;Sn.toneMappingExposure=it.exp+t*1.3,Vf.intensity=it.hemi+t*2.5,kc.uniforms.uLit.value.setHex(it.sunCol).multiplyScalar(it.cbr).addScalar(t*.9),Xc.material.opacity=Math.max(0,it.night-.3)*1.3*(1-Le.storm)*it.starF,Eb(i),qc.position.copy(At.position);const n=Rt*3.5%2<1;Za.material.color.setRGB(.12,.3,1).multiplyScalar(Le.siren&&n?8:.3),Ja.material.color.setRGB(1,.12,.1).multiplyScalar(Le.siren&&!n?8:.3),yc.color.setHex(n?3170559:16724e3),yc.intensity=Le.siren?40:0;const s=Math.pow(Math.max(0,Math.sin(Rt*22)),2),o=1.6+it.night*2.2;if(Sc.material.opacity=Le.siren&&n?.5+.5*s:0,bc.material.opacity=Le.siren&&!n?.5+.5*s:0,Sc.scale.setScalar(o*(.8+.4*s)),bc.scale.setScalar(o*(.8+.4*s)),Bt&&Bt.wx){const a=Bt.ctx.currentTime,l=Bt.wx,c=xs?1:0;Bt.mus.out.gain.setTargetAtTime(c*.6,a,.3),l.wout.gain.setTargetAtTime(c,a,.3),l.rainG.gain.setTargetAtTime(.13*Le.storm,a,.5),l.windG.gain.setTargetAtTime(.09*Le.storm*(.6+.4*Math.sin(Rt*.37)*Math.sin(Rt*.11)),a,.5),l.so.frequency.setTargetAtTime(Rt%1<.5?960:720,a,.01),l.sirG.gain.setTargetAtTime(Le.siren&&xs?.06:0,a,.05)}if(kb(),Hb(),Wa.hidden||Gb(),Le.started){const a=(Le.over?Le.tEnd:e)-Le.t0,l=In.mode()==="votan"?`Vô tận · ${In.obj()} · ${sf(a)} · ${Le.score} đ`:`Bắt <b>${Le.caught}/${Mb}</b> · Kiểm ${Le.checked}/${La} · ${sf(a)} · ${Le.score} đ`+In.obj();h0.innerHTML!==l&&(h0.innerHTML=l)}const r=Le.perf;if(r.acc+=i,r.n++,r.acc>2.5){const a=r.acc/r.n*1e3;r.acc=0,r.n=0,a>24&&Le.started&&(Si.enabled?(Si.enabled=!1,St("bAO").classList.remove("on")):r.pr>.75&&(r.pr=Math.max(.75,r.pr-.2),Sn.setPixelRatio(r.pr),$s.setPixelRatio(r.pr)))}}addEventListener("keydown",i=>{(i.code==="Space"||i.code==="KeyE")&&(Le.act=!0),i.code==="KeyB"&&Cr(),i.code==="KeyM"&&St("bSnd").click()});addEventListener("keyup",i=>{(i.code==="Space"||i.code==="KeyE")&&(Le.act=!1)});ko.addEventListener("pointerdown",i=>{ko.setPointerCapture(i.pointerId),Le.act=!0,Ts()});for(const i of["pointerup","pointercancel"])ko.addEventListener(i,()=>Le.act=!1);Wa.addEventListener("pointerdown",i=>{if(i.target.closest("#mapClose")){Cr();return}if(!Le.started){Cr();return}const e=Math.min(innerWidth,innerHeight)/2/2e3,t=ae.pos.x+(i.clientX-innerWidth/2)/e,n=ae.pos.z+(i.clientY-innerHeight/2)/e;if(ui.some(s=>Math.hypot(t-s.grp.position.x-s.ox,n-s.grp.position.z-s.oz)<s.R+8)){ri("Điểm đó là đất liền hoặc núi đá — chọn điểm trên mặt biển.","bad");return}Qe.follow={kind:"diem",ref:{x:t,z:n},name:"Điểm đã chọn trên hải đồ"},Qe.tapHead=null,Qe.holdHead=null,Ts(),Tc(660,.08),Cr(),ri(`Tự chạy tới điểm đã chọn · ${Math.round(Math.hypot(t-ae.pos.x,n-ae.pos.z))} m. Chạm bánh lái hoặc ga để thôi.`,"info")});const Xb="#cdFire, #cdMis, #cdItems button, #act, .pad, canvas:not(#radar)";document.addEventListener("touchstart",i=>{i.target.closest&&i.target.closest(Xb)&&i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());St("bMap").onclick=Cr;yr.addEventListener("click",Cr);const of=St("menu");St("bMenu").onclick=()=>of.classList.toggle("open");addEventListener("pointerdown",i=>{of.contains(i.target)||of.classList.remove("open")});St("bAgain").onclick=()=>location.reload();St("bMore").onclick=()=>{St("end").hidden=!0,In.endless()};const $s=new D2(Sn,new _i(innerWidth,innerHeight,{type:Li,samples:4}));$s.addPass(new N2(fn,At));const Si=new ds(fn,At,innerWidth,innerHeight);Si.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:16});Si.blendIntensity=1;{const i=[Oc,mo,vs,Xc,Yf,Jf,qf,Er,qc],e=Si.render.bind(Si);Si.render=(...t)=>{const n=i.concat(In.aoHide()),s=n.map(o=>o.visible);n.forEach(o=>o.visible=!1),e(...t),n.forEach((o,r)=>o.visible=s[r])}}Si.enabled=!Hn;$s.addPass(Si);const Km=new zf({uniforms:{tDiffuse:{value:null},uPx:{value:new Te(1/innerWidth,1/innerHeight)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    uniform vec2 uPx;
    bool bad(vec4 c){ return any(isnan(c)) || any(isinf(c)); }
    // điểm lỗi (NaN/vô cực) → mượn màu điểm lành gần nhất (tìm xa dần tới 12 điểm ảnh) thay vì tô đen: không còn chấm/ô đen nhấp nháy
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (bad(c)) { c = vec4(0., 0., 0., 1.);
        for (int k = 1; k <= 4; k++) { float r = float(k * k) * .75; vec4 a = texture2D(tDiffuse, vUv + vec2(r, 0.) * uPx), b = texture2D(tDiffuse, vUv - vec2(r, 0.) * uPx), d = texture2D(tDiffuse, vUv + vec2(0., r) * uPx), e = texture2D(tDiffuse, vUv - vec2(0., r) * uPx);
          if (!bad(a)) { c = a; break; } if (!bad(b)) { c = b; break; } if (!bad(d)) { c = d; break; } if (!bad(e)) { c = e; break; } } }
      gl_FragColor = vec4(min(max(c.rgb, vec3(0.)), vec3(40.)), 1.); }`});$s.addPass(Km);const Zm=new Br(new Te(innerWidth,innerHeight),.35,.55,.9);$s.addPass(Zm);$s.addPass(new z2);const Yc=new zf({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmt:{value:1},uPx:{value:new Te(1/innerWidth,1/innerHeight)},uSharp:{value:.45}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uAmt, uSharp; uniform vec2 uPx; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uTime)*43758.5453); }
    void main(){ vec2 off=(vUv-.5)*.0011*uAmt; vec3 c=vec3(texture2D(tDiffuse,vUv+off).r, texture2D(tDiffuse,vUv).g, texture2D(tDiffuse,vUv-off).b);
      // làm nét (unsharp mask nhẹ): trừ trung bình 4 điểm lân cận — viền tàu, chữ, lan can sắc hơn
      vec3 bl=(texture2D(tDiffuse,vUv+vec2(uPx.x,0.)).rgb+texture2D(tDiffuse,vUv-vec2(uPx.x,0.)).rgb+texture2D(tDiffuse,vUv+vec2(0.,uPx.y)).rgb+texture2D(tDiffuse,vUv-vec2(0.,uPx.y)).rgb)*.25;
      c+=(texture2D(tDiffuse,vUv).rgb-bl)*uSharp;
      float l=dot(c,vec3(.299,.587,.114)); c=mix(vec3(l),c,1.+.1*uAmt);
      c=mix(c, c*c*(3.-2.*c), .18*uAmt);
      // tách tông kiểu phim: vùng tối ngả xanh ngọc, vùng sáng ngả vàng ấm (nhẹ, không làm lệch màu da/cờ)
      float L2=dot(c,vec3(.2126,.7152,.0722));
      c+=uAmt*(vec3(-.010,.006,.016)*(1.-smoothstep(0.,.45,L2)) + vec3(.02,.008,-.016)*smoothstep(.5,1.,L2));
      c=max(c,vec3(0.));
      float d=distance(vUv,vec2(.5)); c*=mix(1., mix(1.,.74,smoothstep(.35,.9,d)), uAmt);
      c+= (h(vUv*800.)-.5)*.010*uAmt;
      gl_FragColor=vec4(c,1.); }`});$s.addPass(Yc);let Ma=!0;const Xs={binhminh:{gain:.45,elev:5,azim:95,turb:4,ray:2,mie:.005,sunCol:16757884,sunI:2.6,hemi:.4,fog:14205878,dens:3e-4,exp:.6,night:0,water:734274,bloom:.4,cover:.55,cbr:1.3,cshade:8220538,amp:.32},trua:{gain:.16,elev:58,azim:160,turb:2,ray:1.2,mie:.003,sunCol:16774372,sunI:3.4,hemi:.7,fog:11847375,dens:2e-4,exp:.6,night:0,water:673108,bloom:.22,cover:.5,cbr:2.2,cshade:8885930,amp:.42},chieu:{gain:.22,elev:14,azim:215,turb:2.5,ray:1.5,mie:.004,sunCol:16766632,sunI:3,hemi:.5,fog:12766678,dens:25e-5,exp:.6,night:0,water:670796,bloom:.32,cover:.52,cbr:1.8,cshade:9210520,amp:.45},hoanghon:{gain:.6,elev:1.5,azim:250,turb:8,ray:3,mie:.007,sunCol:16747084,sunI:2.2,hemi:.25,fog:12619900,dens:3e-4,exp:.7,night:.3,water:1190202,bloom:.5,cover:.54,cbr:1.1,cshade:6966876,amp:.38},bao:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.55,hemi:.16,fog:725275,dens:.0011,exp:.8,night:1,water:267807,bloom:.8,cover:.9,cbr:.12,cshade:856608,amp:.68},dem:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.4,hemi:.1,fog:461846,dens:8e-4,exp:.75,night:1,water:202016,bloom:.75,cover:.56,cbr:.05,cshade:658968,amp:.5}};for(const i in Xs)Xs[i]={veil:0,starF:1,...Xs[i]};Xs.bao.veil=.4;Xs.bao.starF=0;const qb=["binhminh","trua","chieu","hoanghon","dem"],it={...Xs.bao},ql=new C,ya=new C,p0=(i,e,t)=>t.setFromSphericalCoords(1,Di.degToRad(90-i),Di.degToRad(e)),Sa=(i,e,t)=>new Fe(i).lerp(new Fe(e),t).getHex();function id(){p0(it.elev,it.azim,ql),Uo.sunPosition.value.copy(ql),Uo.skyGain.value=it.gain,Uo.turbidity.value=it.turb,Uo.rayleigh.value=it.ray,Uo.mieCoefficient.value=it.mie,it.elev>1?ya.copy(ql):p0(32,130,ya),as.color.setHex(it.sunCol),as.intensity=it.sunI,Vf.intensity=it.hemi,fn.fog.color.setHex(it.fog),fn.fog.density=it.dens,nf.uniforms.uC.value.setHex(it.fog),nf.uniforms.uA.value=it.veil,po.uniforms.uFogC.value.setHex(it.fog),po.uniforms.uFogD.value=it.dens*Math.min(1,it.veil*2),Sn.toneMappingExposure=it.exp;const i=po.uniforms,e=Math.max(ya.y,.05);i.uSunDir.value.copy(ya),i.uSunCol.value.setHex(it.sunCol).multiplyScalar(it.sunI*(it.night>.9?.25:1)),i.uDeep.value.setHex(it.water).multiplyScalar(.25+it.sunI*e*.35+it.hemi*.5),i.uSSS.value.setHex(3116927).multiplyScalar(it.sunI*.12*(1-it.night)),i.uFoamCol.value.setRGB(1,1,1).multiplyScalar(.12+it.sunI*e*.35+it.hemi*.55),i.uAmp.value=it.amp,i.uCrest.value=.3*it.amp+.02;const t=kc.uniforms;t.uSun.value.copy(ql),t.uCover.value=it.cover,t.uLit.value.setHex(it.sunCol).multiplyScalar(it.cbr),t.uShade.value.setHex(it.cshade).multiplyScalar(it.cbr*.6);const n=it.night;Oe.win.emissiveIntensity=n*1.6,Oe.glass.emissiveIntensity=n*.35;for(const r of Bm)r.m.material.color.copy(r.base).multiplyScalar(.8+n*5);Wf.intensity=Xf.intensity=n*6,_o.intensity=n*120,i.uSpotI.value=n*3,Xc.material.opacity=Math.max(0,n-.3)*1.3;const s=.25+.75*(1-n*.85);vc.uniforms.uCol.value.setRGB(s,s,s*1.05);const o=.1+it.sunI*e*.16+it.hemi*.35;Zf.uniforms.uCol.value.setHex(it.fog).lerp(new Fe(7040883),.6).multiplyScalar(Math.min(1.2,o*1.6)),Zm.strength=Ma?it.bloom:0}let Kn=null;function $b(i,e=2.2){Kn={from:{...it},to:typeof i=="string"?Xs[i]:i,t:0,lastEnv:0,dur:e},document.querySelectorAll("#tod button").forEach(t=>t.classList.toggle("on",t.dataset.p===i))}const sd={giong:{ten:"Giông bão",veil:.55,starF:0,rain:1,bolt:!0,cover:.9,amp:.68,fog:3,fogCol:7305860,fogMix:.7,sun:.35,sky:.45,cbr:.5},mua:{ten:"Mưa",veil:.4,starF:0,rain:.5,bolt:!1,cover:.8,amp:.5,fog:2,fogCol:9082012,fogMix:.5,sun:.6,sky:.65,cbr:.7},suong:{ten:"Sương mù",veil:.93,starF:.05,rain:0,bolt:!1,cover:.9,amp:.3,fog:0,fogCol:12174024,fogMix:.8,sun:.7,sky:.8,cbr:.9},quang:{ten:"Quang đãng",veil:0,starF:1,rain:0,bolt:!1,cover:0,amp:0,fog:1,fogCol:0,fogMix:0,sun:1,sky:1,cbr:1}},Jm={dem:"Đêm",binhminh:"Bình minh",trua:"Trưa",chieu:"Chiều",hoanghon:"Hoàng hôn"},Ln={w:"giong",t:"dem"};function Yb(i,e){if(i==="dem"&&e==="giong")return{...Xs.bao};const t=Xs[i],n=sd[e],s=1-t.night,o={...t};return o.cover=Math.max(t.cover,n.cover),n.amp&&(o.amp=n.amp),o.dens=e==="suong"?Math.max(t.dens*3,.0032):t.dens*n.fog,e==="suong"?o.fog=Sa(t.fog,Sa(2501942,n.fogCol,s),n.fogMix):n.fogMix&&(o.fog=Sa(t.fog,n.fogCol,n.fogMix*s)),o.veil=n.veil,o.starF=n.starF,o.sunI=t.sunI*(1-(1-n.sun)*s),o.gain=t.gain*(1-(1-n.sky)*s),o.cbr=t.cbr*n.cbr,o.cshade=Sa(t.cshade,3817544,(1-n.cbr)*s),o}function jr(i=3){const e=sd[Ln.w];$b(Yb(Ln.t,Ln.w),i),Le.stormTo=e.rain,Le.bolt=e.bolt,St("sub").textContent=`Tàu HQ 14-01-09 · ${Jm[Ln.t]} · ${e.ten}`,document.querySelectorAll("#wxW button").forEach(t=>t.classList.toggle("on",t.dataset.w===Ln.w)),document.querySelectorAll("#wxT button").forEach(t=>t.classList.toggle("on",t.dataset.t===Ln.t))}document.querySelectorAll("#wxW button").forEach(i=>i.onclick=()=>{Ln.w=i.dataset.w,jr()});document.querySelectorAll("#modeSel button").forEach(i=>i.onclick=()=>{Le.mode=i.dataset.m,document.querySelectorAll("#modeSel button").forEach(e=>e.classList.toggle("on",e===i))});document.querySelectorAll("#wxT button").forEach(i=>i.onclick=()=>{Ln.t=i.dataset.t,jr()});const od=()=>{St("wxPanel").hidden=!St("wxPanel").hidden,St("bWx").classList.toggle("on",!St("wxPanel").hidden)};St("bWx").onclick=od;St("wxClose").onclick=od;let Bt=null,xs=!0;function Ts(){if(Bt){Bt.ctx.resume();return}const i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain();e.gain.value=0,e.connect(i.destination);const t=i.createBiquadFilter();t.type="lowpass",t.frequency.value=300,t.Q.value=2;const n=i.createOscillator();n.type="sawtooth";const s=i.createOscillator();s.type="square";const o=i.createGain();o.gain.value=.55,n.connect(t),s.connect(t),t.connect(o).connect(e);const r=i.createBuffer(1,i.sampleRate*2,i.sampleRate),a=r.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;const l=i.createBufferSource();l.buffer=r,l.loop=!0;const c=i.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.5;const h=i.createGain();h.gain.value=0,l.connect(c).connect(h).connect(e),n.start(),s.start(),l.start(),Bt={ctx:i,master:e,o1:n,o2:s,lp:t,ng:h,buf:r},Rb(i)}function Qm(){if(ad.onHorn(),!Bt||!xs)return;const{ctx:i,master:e}=Bt,t=i.createGain(),n=i.currentTime;t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.5,n+.08),t.gain.setValueAtTime(.5,n+1.1),t.gain.linearRampToValueAtTime(0,n+1.4);const s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=900;for(const o of[138,174]){const r=i.createOscillator();r.type="sawtooth",r.frequency.value=o,r.connect(s),r.start(n),r.stop(n+1.5)}s.connect(t).connect(Bt.ctx.destination)}const ae={pos:new C(0,0,0),head:0,v:0,throttle:0,rudder:0,yawRate:0},kn=new C(1,0,0),es={};let rf=0,lo=!1;const jb=["Bám đuôi","Tự do","Nóc buồng lái"],Kt={mode:0,yaw:.45,pitch:.16,dist:innerWidth<innerHeight?44:30,lastDrag:-10,shake:0};function eg(){Kt.mode=(Kt.mode+1)%3,St("bCam").textContent=jb[Kt.mode]}addEventListener("keydown",i=>{es[i.code]=!0,Ts(),i.code==="KeyC"&&eg(),i.code==="KeyH"&&Qm();const e=/^Digit([1-5])$/.exec(i.code);e&&(Ln.t=qb[+e[1]-1],jr()),i.code==="KeyT"&&od(),(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault()});addEventListener("keyup",i=>{es[i.code]=!1});St("bCam").onclick=eg;St("bHorn").onclick=()=>{Ts(),Qm()};St("bSnd").onclick=()=>{xs=!xs,St("bSnd").classList.toggle("on",xs),Ts()};St("bAO").classList.toggle("on",Si.enabled);St("bAO").onclick=()=>{Si.enabled=!Si.enabled,St("bAO").classList.toggle("on",Si.enabled)};St("bPost").onclick=()=>{Ma=!Ma,St("bPost").classList.toggle("on",Ma),Yc.uniforms.uAmt.value=Ma?1:0,id()};const Qe={tapOn:Hn||new URLSearchParams(location.search).get("laicham")==="1",tapHead:null,tapping:null,follow:null,holdHead:null,avoid:0,warnT:-99,auto:!1};function rd(){Qe.tapHead=null,Qe.follow=null,Qe.holdHead=null}let tg=null,ng=null;{const i=St("steer"),e=i.querySelector("i");tg=e,ng=i;const t=.12,n=o=>{const r=i.getBoundingClientRect(),a=Math.max(-1,Math.min(1,(o.clientX-(r.left+r.width/2))/(r.width/2-25)));rf=Math.abs(a)<t?0:Math.sign(a)*(Math.abs(a)-t)/(1-t),e.style.left=50+a*45+"px"};i.addEventListener("pointerdown",o=>{i.setPointerCapture(o.pointerId),lo=!0,i.classList.add("drag"),rd(),Ts(),n(o)}),i.addEventListener("pointermove",o=>{lo&&n(o)});const s=()=>{lo=!1,rf=0,i.classList.remove("drag"),e.style.left="50px"};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)}const Xa=-.35,Ia=5,af=115,ig=i=>Ia+(1-(i-Xa)/(1-Xa))*(af-Ia);{const i=St("thr"),e=i.querySelector("i");let t=!1;i.querySelector("b").style.top=ig(0)+24+"px";const n=s=>{const o=i.getBoundingClientRect();let a=1-(Math.max(Ia,Math.min(af,s.clientY-o.top-25))-Ia)/(af-Ia);a=Xa+a*(1-Xa),ae.throttle=Math.abs(a)<.05?0:a};i.addEventListener("pointerdown",s=>{i.setPointerCapture(s.pointerId),t=!0,Qe.follow=null,Ts(),n(s)}),i.addEventListener("pointermove",s=>{t&&n(s)}),i.addEventListener("pointerup",()=>t=!1),i.addEventListener("pointercancel",()=>t=!1);var Kb=e}const Hr=new ce(new Df(3,4.2,48),new Tn({color:16766282,transparent:!0,opacity:0,depthWrite:!1,blending:Pi,side:vn,fog:!1}));Hr.rotation.x=-Math.PI/2;Hr.renderOrder=3;fn.add(Hr);let ac=9,sg=1;const $l=new wm,m0=new Te,Zb=new oo(new C(0,1,0),0),Yl=new C;function g0(i){m0.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),$l.setFromCamera(m0,At);let e,t;$l.ray.intersectPlane(Zb,Yl)&&Yl.distanceTo(At.position)<3e3?(e=Yl.x,t=Yl.z):(e=ae.pos.x+$l.ray.direction.x*500,t=ae.pos.z+$l.ray.direction.z*500),!(Math.hypot(e-ae.pos.x,t-ae.pos.z)<6)&&(Qe.tapHead=Math.atan2(-(t-ae.pos.z),e-ae.pos.x),Qe.follow=null,Qe.holdHead=null,Hr.position.set(e,.35,t),ac=0,sg=Math.min(8,Math.max(1,Math.hypot(e-At.position.x,t-At.position.z)/45)))}{const i=new Map;let e=0;const t=Sn.domElement;t.addEventListener("pointerdown",s=>{t.setPointerCapture(s.pointerId),i.set(s.pointerId,{x:s.clientX,y:s.clientY}),Ts(),Qe.tapOn&&Le.started&&i.size===1?(Qe.tapping=s.pointerId,g0(s)):i.size>1&&(Qe.tapping=null)}),t.addEventListener("pointermove",s=>{const o=i.get(s.pointerId);if(o&&(Qe.tapping===s.pointerId&&i.size===1?g0(s):i.size===1&&!Qe.tapOn&&(Kt.yaw-=(s.clientX-o.x)*.006,Kt.pitch=Math.max(.02,Math.min(1.2,Kt.pitch+(s.clientY-o.y)*.004)),Kt.lastDrag=performance.now()/1e3),o.x=s.clientX,o.y=s.clientY,i.size===2)){const[r,a]=[...i.values()],l=Math.hypot(r.x-a.x,r.y-a.y);e&&(Kt.dist=Math.max(12,Math.min(140,Kt.dist*e/l))),e=l}});const n=s=>{i.delete(s.pointerId),e=0,Qe.tapping===s.pointerId&&(Qe.tapping=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",s=>{Kt.dist=Math.max(12,Math.min(140,Kt.dist*(1+s.deltaY*.001)))},{passive:!0})}St("go").onclick=()=>{Ts(),St("wxSlot").appendChild(St("wxBox")),Le.started=!0,Le.t0=performance.now()/1e3,ae.throttle=Math.max(ae.throttle,.35),In.start(Le.mode),setTimeout(()=>ri(Le.mode==="votan"?"Chế độ vô tận: vớt thùng để trang bị, hải tặc kéo tới sau 30 giây. Thân tàu yếu thì quay về cầu cảng trụ sở để sửa đầy.":"Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!","info"),700);const i=St("start");i.style.transition="opacity .5s",i.style.opacity=0,setTimeout(()=>i.remove(),500)};id();Nm();const oi=new URLSearchParams(location.search);oi.get("chedo")==="votan"&&(Le.mode="votan");const ba=oi.get("nhin"),Jb=ba==="haitac";sd[oi.get("tt")]&&(Ln.w=oi.get("tt"));Jm[oi.get("buoi")]&&(Ln.t=oi.get("buoi"));(oi.has("tt")||oi.has("buoi"))&&(jr(.01),Le.storm=Le.stormTo);if(oi.has("gan")&&ji[+oi.get("gan")]){const i=ji[+oi.get("gan")];ae.pos.set(i.pos.x-38,0,i.pos.z+22),ae.head=Math.atan2(-(i.pos.z-ae.pos.z),i.pos.x-ae.pos.x),ae.v=2,ae.throttle=.1}oi.get("gachoi")==="1"&&(ae.pos.set(395,0,-95),ae.head=Math.atan2(-(xc.position.z-ae.pos.z),xc.position.x-ae.pos.x),ae.v=0,ae.throttle=0);const og=new bm,Bi={y:0,p:0,r:0},fa=[];let Jh=0,v0=0,Rt=0,x0=!0;const _0=new C,da=new C,Qb=new bi().setFromEuler(new $i(-.06,-Math.PI/2,0,"YXZ")),Qh=17;let lf=60;const ew=St("gauge"),jl=(i,e)=>{const t=Math.cos(ae.head),n=Math.sin(ae.head);return vi(ae.pos.x+i*t+e*n,ae.pos.z-i*n+e*t,Rt,it.amp)},In=$S({scene:fn,camera:At,renderer:Sn,boat:rn,ship:ae,fwd:kn,shipVel:jf,game:Le,vessels:ji,towers:ui,cam:Kt,keys:es,isMobile:Hn,QS:oi,waveH:(i,e)=>vi(i,e,Rt,it.amp),emitW:Mc,toast:ri,vesselHull:rc,shadowy:dn,deckY:Cn,halfW:yi,sailors:km,getAudio:()=>Bt,soundOn:()=>xs,win:zb,gaChoi:xc,baseDist:()=>Wm.dist(ae.pos.x,ae.pos.z),inspect:Ym,toBase:()=>{ae.pos.set(wt.x,0,wt.z),ae.head=0,ae.v=0,ae.throttle=.2,ae.rudder=0,ae.yawRate=0,rd()}}),ad=jS({scene:fn,boat:rn,ship:ae,fwd:kn,game:Le,toast:ri,emitW:Mc,waveH:(i,e)=>vi(i,e,Rt,it.amp),getAudio:()=>Bt,soundOn:()=>xs,buoi:()=>Ln.t,QS:oi,CD:In,towers:ui,renderer:Sn,camera:At,gaChoi:xc,isMobile:Hn}),ld=(i,e)=>{let t=(i-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function wc(i){const e=ae.v<-.3?-1:1;return Math.max(-1,Math.min(1,(ld(i,ae.head)*2.4-ae.yawRate*1.6)*e))}const tw={xuong:"Xuồng hải tặc",vutrang:"Tàu vũ trang",me:"Tàu mẹ Hắc Long"};function M0(){let i=null,e=600;for(const n of In.foes)!n.dead&&n.d<e&&(e=n.d,i={kind:"foe",ref:n,name:n.ten||tw[n.type]||"Hải tặc"});if(i)return i;const t=Le.focus;e=500,t&&t.state!=="xong"&&(i={kind:"tau",ref:t,name:t.known?`Tàu ${t.name}`:"Tàu lạ"},e=Math.min(e,t.d));for(const n of In.vp.crates){if(n.picked)continue;const s=Math.hypot(n.root.position.x-ae.pos.x,n.root.position.z-ae.pos.z);s<e&&(e=s,i={kind:"thung",ref:n,name:Bn[n.id]&&Bn[n.id].ten||"Thùng hàng"})}return i}function nw(){const i=Qe.follow,e=i.ref;let t,n,s=0,o=!1;if(i.kind==="foe"){if(e.dead)return null;t=e.pos.x,n=e.pos.z,s=e.type==="me"?160:70}else if(i.kind==="tau"){if(e.state==="xong")return null;t=e.pos.x,n=e.pos.z,o=e.state==="chay",s=24}else if(i.kind==="diem")t=e.x,n=e.z;else{if(e.picked)return null;t=e.root.position.x,n=e.root.position.z}const r=t-ae.pos.x,a=n-ae.pos.z,l=Math.hypot(r,a);if(i.kind==="diem")return l<25?(ae.throttle=.15,ri("Đã tới điểm chọn trên hải đồ.","good"),null):(ae.throttle=Math.max(.25,Math.min(1,l/120)),wc(Math.atan2(-a,r)));let c=Math.atan2(-a,r);return i.kind==="foe"&&l<s&&(c+=Math.PI/2*(ld(c,ae.head)>=0?-1:1)),ae.throttle=o?1:i.kind==="thung"?Math.max(.45,Math.min(1,l/60)):Math.max(i.kind==="tau"?.05:.3,Math.min(1,(l-s)/90)),wc(c)}function iw(i,e){const t=Math.max(0,ae.v);let n=0;if(t>1.5){const o=30+t*4;for(const r of ui){const a=r.grp.position.x+r.ox-ae.pos.x,l=r.grp.position.z+r.oz-ae.pos.z,c=a*kn.x+l*kn.z;if(c<=0||c>o+r.R)continue;const h=a*kn.z-l*kn.x,f=r.R+(r.land?1:9);Math.abs(h)>f||(n+=(h>=0?-1:1)*(1-Math.max(0,c-r.R)/o)*(1-Math.abs(h)/f)*2.2)}}Qe.avoid+=(n-Qe.avoid)*(1-Math.exp(-e*4));const s=Math.abs(Qe.avoid)>.2;return ng.classList.toggle("warn",s),s&&Rt-Qe.warnT>6&&Le.started&&(Qe.warnT=Rt,ri("Trợ lái: núi đá phía trước — tự bẻ lái tránh","bad"),Tc(880,.12),setTimeout(()=>Tc(880,.12),180)),Math.max(-1,Math.min(1,i+Qe.avoid))}function Tc(i,e){if(!Bt||!xs)return;const t=Bt.ctx,n=t.createOscillator(),s=t.createGain(),o=t.currentTime;n.type="square",n.frequency.value=i,s.gain.setValueAtTime(.05,o),s.gain.exponentialRampToValueAtTime(.001,o+e),n.connect(s).connect(t.destination),n.start(o),n.stop(o+e+.02)}{const i=St("bFollow"),e=St("bTap");e.classList.toggle("on",Qe.tapOn),e.onclick=()=>{Qe.tapOn=!Qe.tapOn,e.classList.toggle("on",Qe.tapOn),ri(Qe.tapOn?"Lái chạm: chạm lên mặt biển để quay mũi tàu về đó.":"Đã tắt lái chạm: vuốt để xoay góc nhìn.","info")},i.onclick=()=>{if(Qe.follow){Qe.follow=null,Qe.holdHead=null;return}const s=M0();s&&(Qe.follow=s,Qe.tapHead=null,Qe.holdHead=null,Ts(),Tc(660,.08))};let t=0,n=null;var sw=s=>{if(t+=s,t<.25)return;t=0,n=Le.started&&!Le.over?M0():null;const o=!!Qe.follow,r=o||!!n;i.classList.toggle("hide",!r),i.classList.toggle("on",o);const a=o?`ĐANG BÁM<small>${Qe.follow.name}</small>`:`TỰ BÁM<small>${n?n.name:""}</small>`;i.innerHTML!==a&&(i.innerHTML=a)}}function cd(i){const e=i||og.getDelta(),t=document.body.classList.contains("kh-open")?1e-4:Math.min(e,.05);Rt+=t,lf+=(1/Math.max(e,.001)-lf)*.05;const n=performance.now()/1e3;if(Kn){Kn.t=Math.min(1,Kn.t+t/Kn.dur);const w=Kn.t*Kn.t*(3-2*Kn.t);for(const E in Kn.to){const b=Kn.from[E],y=Kn.to[E];it[E]=["sunCol","fog","water","cshade"].includes(E)?Sa(b,y,w):b+(y-b)*w}id(),Kn.lastEnv+=t,(Kn.lastEnv>.25||Kn.t>=1)&&(Nm(),Kn.lastEnv=0),Kn.t>=1&&(Kn=null)}(es.KeyW||es.ArrowUp)&&(ae.throttle=Math.min(1,ae.throttle+t*.7)),(es.KeyS||es.ArrowDown)&&(ae.throttle=Math.max(Xa,ae.throttle-t*.7));const s=(es.KeyA||es.ArrowLeft?1:0)-(es.KeyD||es.ArrowRight?1:0);let o=0;if(Qe.auto=!1,lo||s)s&&rd(),o=lo?-rf:s;else if(Qe.tapHead!==null)o=wc(Qe.tapHead),Qe.auto=!0,Qe.tapping===null&&Math.abs(ld(Qe.tapHead,ae.head))<.03&&(Qe.holdHead=Qe.tapHead,Qe.tapHead=null);else if(Qe.follow){const w=nw();w===null?(Qe.follow=null,Qe.holdHead=null):(o=w,Qe.auto=!0)}else Qe.holdHead===null&&Math.abs(ae.yawRate)<.03&&(Qe.holdHead=ae.head),Qe.holdHead!==null&&(o=wc(Qe.holdHead));o=iw(o,t),Math.abs(Qe.avoid)>.06&&!lo&&!s&&(Qe.holdHead=null);const r=In.me.lai;ae.rudder+=(o-ae.rudder)*(1-Math.exp(-t*9*r));const a=ae.throttle>=0?ae.throttle*2.4:ae.throttle*2,l=Qh*In.me.spd,c=2.4*ae.v*Math.abs(ae.v)/(l*l)+.06*ae.v;ae.v+=(a-c)*t;const h=Math.abs(ae.v),f=Math.min(1,h/2.5)*(ae.v<0?-1:1),u=.42-.16*si(6,14,h),v=!lo&&!s&&!Qe.auto;ae.yawRate+=(ae.rudder*u*f*r-ae.yawRate)*(1-Math.exp(-t*(v?4.5:3))),ae.head+=ae.yawRate*t,lo||(tg.style.left=50-Math.max(-1,Math.min(1,ae.rudder))*40+"px"),sw(t),ac+=t,Hr.material.opacity=Math.max(0,.95-ac*.45),Hr.scale.setScalar(sg*(1+ac*.35)),kn.set(Math.cos(ae.head),0,-Math.sin(ae.head)),jf.copy(kn).multiplyScalar(ae.v),ae.pos.addScaledVector(kn,ae.v*t);for(const w of ui){const E=w.grp.position.x+w.ox,b=w.grp.position.z+w.oz;for(const y of[9,0,-10]){const L=ae.pos.x+kn.x*y,P=ae.pos.z+kn.z*y,F=L-E,H=P-b,O=Math.hypot(F,H),U=w.R+3-O;if(U>0){ae.pos.x+=F/O*U,ae.pos.z+=H/O*U,Math.abs(ae.v)>1&&(Kt.shake=Math.min(1,Math.abs(ae.v)/10)),ae.v*=-.25,ae.throttle*=.3;break}}}for(const w of _c)for(const E of[8,0,-9]){const b=ae.pos.x+kn.x*E,y=ae.pos.z+kn.z*E,L=w.position.x-b,P=w.position.z-y,F=Math.hypot(L,P);F<3.4&&F>.01&&(w.position.x+=L/F*(3.4-F),w.position.z+=P/F*(3.4-F),ae.v*=.985)}{const w=jl(8,0),E=jl(-9,0),b=jl(0,-2.6),y=jl(0,2.6),L=1-Math.exp(-t*2.5);Bi.y+=((w+E+b+y)/4-Bi.y)*L,Bi.p+=(Math.atan2(w-E,17)-Bi.p)*L,Bi.r+=(-Math.atan2(y-b,5.2)-Bi.r)*L;const P=Math.max(0,ae.v),F=.075*si(1.5,8,P)-.04*si(8,16,P),H=Math.max(-.16,Math.min(.16,ae.yawRate*ae.v*.03));rn.position.set(ae.pos.x,Bi.y-.05-.12*si(2,9,P)+.1*si(9,16,P),ae.pos.z),rn.rotation.set(Bi.r-H,ae.head,Bi.p+F),ub(t,Rt,Bi.r-H),rn.updateMatrixWorld()}const g=Math.max(0,-(Bi.p-v0)/Math.max(t,.001))*25;v0=Bi.p;const x=ae.pos.x-kn.x*11,p=ae.pos.z-kn.z*11;Jh+=t,Jh>.35&&(Jh=0,fa.unshift([x,p]),fa.length>sc-1&&fa.pop());{const w=po.uniforms.uTrail.value;let E=0,b=x,y=p;w[0].set(x,p,0,0),fa.forEach(([L,P],F)=>{E+=Math.hypot(L-b,P-y),b=L,y=P,w[F+1].set(L,P,E,0)}),po.uniforms.uTrailN.value=fa.length+1}Yr.rotation.y+=t*2.4,Wm.update(Rt,it.night,.5+Le.storm*.8);{const w=Ga.attributes.position,E=.5+Math.min(1,Math.abs(ae.v)/12);for(let b=0;b<w.count;b++){const y=r0[b*3],L=r0[b*3+1],P=-y;w.setZ(b,Math.sin(P*4.2-Rt*9*E+L*1.5)*.12*P),w.setX(b,y+Math.sin(P*3-Rt*7)*.02*P)}w.needsUpdate=!0,Ga.computeVertexNormals()}const m=Math.min(1.6,Math.abs(ae.v)/9),d=(w,E)=>{let b=w*t;for(;b>0;)(b>=1||Math.random()<b)&&E(),b-=1};for(const w of[1,-1])d(150*m*(1+g),()=>{const E=6.2+Math.random()*3.2,b=yi(E);Wl(E,.12,w*b*1.02,1+Math.random(),1.2+Math.random()*2.6*m,w*(1.5+Math.random()*3)*m,.6+Math.random()*.5,.3+Math.random()*.35,.35)}),d(70*m,()=>{const E=-9+Math.random()*14,b=yi(E);Wl(E,.05,w*b*1.05,-.5,.1+Math.random()*.3,w*(.4+Math.random()*1.2),1.6+Math.random()*1.4,.45+Math.random()*.5,.15)});if(m>.7)for(const w of[1,-1])d(90*(m-.6)*(1+g*2),()=>{const E=8.4+Math.random()*1.8,b=yi(E);Wl(E,.4,w*b*1.05,2+Math.random()*2,3+Math.random()*4*m,w*(3+Math.random()*4)*m,.7+Math.random()*.5,.18+Math.random()*.25,.6)});d(150*m,()=>{const w=(Math.random()*2-1)*2.6;Wl(qi-.2,.15,w,-1-Math.random()*2,.6+Math.random()*1.6*m,w*.5+(Math.random()-.5),3.5+Math.random()*3,.6+Math.random()*.8,0)});for(let w=0;w<ws;w++){if(_r[w]>=gc[w]){Qu[w]=0;continue}_r[w]+=t;const E=w*3,b=vi(Vi[E],Vi[E+2],Rt,it.amp)+.04;Vi[E+1]>b?ns[E+1]-=9.8*t:(Vi[E+1]=b,ns[E+1]=0,ns[E]*=.96,ns[E+2]*=.96),Vi[E]+=ns[E]*t,Vi[E+1]+=ns[E+1]*t,Vi[E+2]+=ns[E+2]*t;const y=_r[w]/gc[w];Qu[w]=Math.min(1,_r[w]*8)*(1-y)*(1-y)*.75,Vm[w]=$f[w]*(1+y*1.3)}zo.attributes.position.needsUpdate=zo.attributes.aAlpha.needsUpdate=zo.attributes.aSize.needsUpdate=!0,pb(t,Math.max(0,Math.abs(ae.throttle)));for(const w of _c){const E=w.position.x,b=w.position.z;w.position.y=vi(E,b,Rt,it.amp)-.25,w.rotation.set((vi(E,b+1,Rt,it.amp)-vi(E,b-1,Rt,it.amp))*.35,0,-(vi(E+1,b,Rt,it.amp)-vi(E-1,b,Rt,it.amp))*.35);const y=w.userData,L=Math.sin(Rt*2.2+y.ph)>.75;y.lm.color.copy(y.base).multiplyScalar(L?1+it.night*6:.25)}for(const w of Wc)w.position.x-ae.pos.x>fs/2?w.position.x-=fs:w.position.x-ae.pos.x<-fs/2&&(w.position.x+=fs),w.position.z-ae.pos.z>fs/2?w.position.z-=fs:w.position.z-ae.pos.z<-fs/2&&(w.position.z+=fs);if(Kt.mode===2)At.position.set(.9,5.7,0),rn.localToWorld(At.position),At.quaternion.copy(rn.quaternion).multiply(Qb);else{Kt.mode===1?Kt.yaw+=t*.12:n-Kt.lastDrag>2.5&&(Kt.yaw+=(.45-Kt.yaw)*(1-Math.exp(-t*.7)));const w=ae.head+Math.PI+Kt.yaw;_0.copy(ae.pos).addScaledVector(kn,4).setY(3),da.set(Math.cos(w)*Math.cos(Kt.pitch),0,-Math.sin(w)*Math.cos(Kt.pitch)).multiplyScalar(Kt.dist).add(ae.pos),da.y=Math.max(Kt.dist*Math.sin(Kt.pitch)+2.5,vi(da.x,da.z,Rt,it.amp)+1.2);const E=n-Kt.lastDrag<.15;if(At.position.lerp(da,1-Math.exp(-t*(E?14:4))),At.lookAt(_0),Jb){const b=L=>L.d-(L.type==="me"?1e3:0);let y=null;for(const L of In.foes)!L.dead&&L.d<400&&(!y||b(L)<b(y))&&(y=L);if(y){wn.set(y.pos.x-ae.pos.x,0,y.pos.z-ae.pos.z).normalize();const L=y.type==="me"?2.4:y.type==="vutrang"?1.5:1;At.position.set(y.pos.x+(-wn.x*15+wn.z*9)*L,3.5*L,y.pos.z+(-wn.z*15-wn.x*9)*L),At.lookAt(y.pos.x,1.6*L,y.pos.z)}}ba==="truso"&&(At.position.set(-12,14,40),At.lookAt(-12,14,-70)),ba==="truso2"&&(At.position.set(70,9,70),At.lookAt(-15,10,-60)),ba==="tau"&&(At.position.set(ae.pos.x+13,4.2,ae.pos.z+17),At.lookAt(ae.pos.x-1,3,ae.pos.z)),ba==="tau2"&&(At.position.set(ae.pos.x-16,7,ae.pos.z+12),At.lookAt(ae.pos.x,3,ae.pos.z))}Oc.position.set(At.position.x,0,At.position.z);const S=po.uniforms;S.uTime.value=Rt,S.uBoat.value.set(ae.pos.x,ae.pos.z),S.uFwd.value.set(kn.x,kn.z),S.uSpeed.value=Math.abs(ae.v),_o.getWorldPosition(S.uSpotPos.value),_o.target.getWorldPosition(wn),S.uSpotDir.value.copy(wn).sub(S.uSpotPos.value).normalize(),mo.position.copy(At.position),kc.uniforms.uTime.value=Rt,vs.position.copy(At.position),Xc.position.copy(At.position),as.position.copy(rn.position).addScaledVector(ya,80),as.target.position.copy(rn.position),St("spd").textContent=Math.round(Math.abs(ae.v)*1.944),ew.style.setProperty("--p",Math.min(1,Math.abs(ae.v)/Qh).toFixed(3));const M=((90-Di.radToDeg(ae.head))%360+360)%360;if(St("hd").textContent=`Hướng ${String(Math.round(M)).padStart(3,"0")}° · Ga ${Math.round(ae.throttle*100)}%`,Kb.style.top=ig(ae.throttle)+"px",Bt){const w=Bt,E=w.ctx.currentTime,b=Math.abs(ae.throttle),y=34+b*62+Math.abs(ae.v)*1.6;w.o1.frequency.setTargetAtTime(y,E,.15),w.o2.frequency.setTargetAtTime(y*.502,E,.15),w.lp.frequency.setTargetAtTime(220+b*900,E,.2),w.ng.gain.setTargetAtTime(Math.min(1,Math.abs(ae.v)/Qh)*.35,E,.3),w.master.gain.setTargetAtTime(xs?.16:0,E,.1)}Wb(t,n),In.update(t,n,Rt),ad.update(t,Rt),AS(),vc.uniforms.uScale.value=Sn.domElement.height/(2*Math.tan(Di.degToRad(At.fov/2))),Zf.uniforms.uScale.value=vc.uniforms.uScale.value,Yc.uniforms.uTime.value=Rt%10,Kt.shake*=Math.exp(-t*3);const N=At.quaternion.clone(),A=1+Kt.shake*12;Kt.mode!==2&&(At.rotateX((Math.sin(Rt*1.7)*.0018+Math.sin(Rt*4.3)*7e-4)*A+(Math.random()-.5)*Kt.shake*.03),At.rotateY((Math.sin(Rt*1.3+1)*.002+Math.sin(Rt*3.7)*6e-4)*A),At.rotateZ(Math.sin(Rt*.9)*.003)),$s.render(),At.quaternion.copy(N),x0&&(x0=!1,St("go").disabled=!1,St("go").textContent="Bắt đầu lái",oi.get("vao")==="1"&&St("go").onclick(),oi.get("ket")==="1"&&(Le.tEnd=Le.t0+386,Le.score=650,Le.checked=7,Le.caught=3,jm())),i||requestAnimationFrame(()=>cd())}const rg=[],y0={go:"thuyen-go",hang:"tau-hang",toc:"xuong-cao-toc"};function eu(i,{len:e,h:t,rotY:n=0,yMin:s=0}){const o=new mt;i.rotation.y=Di.degToRad(n),o.add(i);const r=new Ms().setFromObject(o),a=r.getSize(new C),l=e?e/Math.max(a.x,.001):Math.min(2/Math.max(a.x,a.z,.001),t/Math.max(a.y,.001));i.scale.multiplyScalar(l),r.setFromObject(o);const c=r.getCenter(new C);return i.position.x-=c.x,i.position.z-=c.z,i.position.y+=s-r.min.y,o.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),o}(async()=>{let i;try{const t=await fetch("./models/manifest.json",{cache:"no-cache"});if(!t.ok)return;i=(await t.json()).models||{}}catch{return}const e=new G2;for(const[t,n]of Object.entries(i)){let s;try{s=await e.loadAsync("./models/"+n.file)}catch{console.warn("Không nạp được mô hình",t,"— giữ mô hình dựng bằng mã.");continue}const o=s.scene;if(t==="tau-hq")fb.forEach(r=>r.visible=!1),rn.add(eu(o,{len:gs,rotY:n.rotY,yMin:n.yMin??-1.2}));else if(t.startsWith("nui-da-")){const r=eu(o,{h:Mr,rotY:n.rotY,yMin:-.05});for(const a of Wc)for(const l of a.children)l.userData.model===t&&(l.children.forEach(c=>c.visible=!1),l.add(r.clone()))}else{const r=Object.keys(y0).find(a=>y0[a]===t);if(!r)continue;for(const a of ji)a.kind===r&&(a.g.children.forEach(l=>{l.userData.lamp||(l.visible=!1)}),a.g.add(eu(o.clone(),{len:a.L,rotY:n.rotY,yMin:n.yMin??-.75})))}rg.push(t)}})();window.__g={game:Le,vessels:ji,ship:ae,cam:Kt,choice:Ln,applyChoice:jr,CD:In,pilot:Qe,pickAt:(i,e)=>{const t=new wm;t.setFromCamera(new Te(i/innerWidth*2-1,-e/innerHeight*2+1),At);const n=s=>{for(;s;s=s.parent)if(!s.visible)return!1;return!0};return t.intersectObjects(fn.children,!0).filter(s=>n(s.object)).slice(0,4).map(s=>`${s.object.type}:${s.object.geometry&&s.object.geometry.type}:${s.object.material&&s.object.material.type+"#"+(s.object.material.color?s.object.material.color.getHexString():"")}:${s.distance.toFixed(0)}:${s.object.parent&&s.object.parent.name}:${s.point.x.toFixed(0)},${s.point.y.toFixed(0)},${s.point.z.toFixed(0)}`)}};globalThis.__OHMYGAME_PLAYTEST__={snapshot:()=>({buoi:Ln.t,thoiTiet:Ln.w,started:!!Le.started,over:!!Le.over,caught:Le.caught,checked:Le.checked,score:Le.score,speedKn:Math.round(Math.abs(ae.v)*1.944),pos:[Math.round(ae.pos.x),Math.round(ae.pos.z)],models:rg.slice(),pixelRatio:Sn.getPixelRatio(),ao:Si.enabled,fps:Math.round(lf),hc:In.snap(),bn:ad.snap(),lai:{tap:Qe.tapOn,theo:Qe.follow?Qe.follow.name:"",giu:Qe.holdHead!==null,ne:Math.round(Qe.avoid*100)/100,banhLai:Math.round(ae.rudder*100)/100}}),step:i=>{Le.perf.acc=-1e9;for(let e=0;e<Math.round(i/33.3);e++)cd(1/30);og.getDelta(),Le.perf.acc=0,Le.perf.n=0}};cd();addEventListener("resize",()=>{At.aspect=innerWidth/innerHeight,At.fov=Im(),At.updateProjectionMatrix(),Sn.setSize(innerWidth,innerHeight),$s.setSize(innerWidth,innerHeight),Km.uniforms.uPx.value.set(1/innerWidth,1/innerHeight),Yc.uniforms.uPx.value.set(1/innerWidth,1/innerHeight)});
