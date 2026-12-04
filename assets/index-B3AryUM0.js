(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=t(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ju="170",$m=0,nd=1,Ym=2,a0=1,l0=2,Is=3,Gs=0,$n=1,_n=2,qn=0,Lo=1,bi=2,id=3,sd=4,c0=5,Zi=100,jm=101,Km=102,Zm=103,Jm=104,oa=200,Qm=201,eg=202,tg=203,Xh=204,qh=205,$h=206,ng=207,Yh=208,ig=209,sg=210,og=211,rg=212,ag=213,lg=214,jh=0,Kh=1,Zh=2,br=3,Jh=4,Qh=5,eu=6,tu=7,h0=0,cg=1,hg=2,ao=0,u0=1,f0=2,d0=3,Qu=4,ug=5,p0=6,m0=7,od="attached",fg="detached",g0=300,wr=301,Tr=302,nu=303,iu=304,vc=306,Hn=1e3,oo=1001,ec=1002,Yn=1003,v0=1004,ra=1005,pi=1006,Vl=1007,Ns=1008,ms=1009,x0=1010,_0=1011,Ta=1012,ef=1013,Uo=1014,es=1015,wi=1016,tf=1017,nf=1018,Fo=1020,M0=35902,y0=1021,S0=1022,Si=1023,b0=1024,w0=1025,mr=1026,zo=1027,sf=1028,of=1029,T0=1030,rf=1031,af=1033,Gl=33776,Wl=33777,Xl=33778,ql=33779,su=35840,ou=35841,ru=35842,au=35843,lu=36196,cu=37492,hu=37496,uu=37808,fu=37809,du=37810,pu=37811,mu=37812,gu=37813,vu=37814,xu=37815,_u=37816,Mu=37817,yu=37818,Su=37819,bu=37820,wu=37821,$l=36492,Tu=36494,Eu=36495,E0=36283,Au=36284,Ru=36285,Cu=36286,Ea=2300,Aa=2301,Gc=2302,rd=2400,ad=2401,ld=2402,dg=2500,pg=0,A0=1,Pu=2,mg=3200,gg=3201,lf=0,vg=1,io="",Gt="srgb",hi="srgb-linear",xc="linear",en="srgb",Go=7680,cd=519,xg=512,_g=513,Mg=514,R0=515,yg=516,Sg=517,bg=518,wg=519,Lu=35044,Bn=35048,hd="300 es",Us=2e3,tc=2001;class Nr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const o=i.indexOf(t);o!==-1&&i.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,e);e.target=null}}}const Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ud=1234567;const ga=Math.PI/180,Er=180/Math.PI;function Fi(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[s&255]+Zn[s>>8&255]+Zn[s>>16&255]+Zn[s>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function Cn(s,e,t){return Math.max(e,Math.min(t,s))}function cf(s,e){return(s%e+e)%e}function Tg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Eg(s,e,t){return s!==e?(t-s)/(e-s):0}function va(s,e,t){return(1-t)*s+t*e}function Ag(s,e,t,n){return va(s,e,1-Math.exp(-t*n))}function Rg(s,e=1){return e-Math.abs(cf(s,e*2)-e)}function Cg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Pg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Lg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ig(s,e){return s+Math.random()*(e-s)}function Dg(s){return s*(.5-Math.random())}function Ng(s){s!==void 0&&(ud=s);let e=ud+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ug(s){return s*ga}function Fg(s){return s*Er}function zg(s){return(s&s-1)===0&&s!==0}function Og(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Bg(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function kg(s,e,t,n,i){const o=Math.cos,r=Math.sin,a=o(t/2),l=r(t/2),c=o((e+n)/2),h=r((e+n)/2),f=o((e-n)/2),u=r((e-n)/2),g=o((n-e)/2),d=r((n-e)/2);switch(i){case"XYX":s.set(a*h,l*f,l*u,a*c);break;case"YZY":s.set(l*u,a*h,l*f,a*c);break;case"ZXZ":s.set(l*f,l*u,a*h,a*c);break;case"XZX":s.set(a*h,l*d,l*g,a*c);break;case"YXY":s.set(l*g,a*h,l*d,a*c);break;case"ZYZ":s.set(l*d,l*g,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ji(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ei={DEG2RAD:ga,RAD2DEG:Er,generateUUID:Fi,clamp:Cn,euclideanModulo:cf,mapLinear:Tg,inverseLerp:Eg,lerp:va,damp:Ag,pingpong:Rg,smoothstep:Cg,smootherstep:Pg,randInt:Lg,randFloat:Ig,randFloatSpread:Dg,seededRandom:Ng,degToRad:Ug,radToDeg:Fg,isPowerOfTwo:zg,ceilPowerOfTwo:Og,floorPowerOfTwo:Bg,setQuaternionFromProperEuler:kg,normalize:tn,denormalize:Ji};class we{constructor(e=0,t=0){we.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*i+e.x,this.y=o*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,t,n,i,o,r,a,l,c){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c)}set(e,t,n,i,o,r,a,l,c){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],g=n[5],d=n[8],x=i[0],v=i[3],m=i[6],p=i[1],S=i[4],_=i[7],D=i[2],A=i[5],T=i[8];return o[0]=r*x+a*p+l*D,o[3]=r*v+a*S+l*A,o[6]=r*m+a*_+l*T,o[1]=c*x+h*p+f*D,o[4]=c*v+h*S+f*A,o[7]=c*m+h*_+f*T,o[2]=u*x+g*p+d*D,o[5]=u*v+g*S+d*A,o[8]=u*m+g*_+d*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*r-a*c,u=a*l-h*o,g=c*o-r*l,d=t*f+n*u+i*g;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/d;return e[0]=f*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*r)*x,e[3]=u*x,e[4]=(h*t-i*l)*x,e[5]=(i*o-a*t)*x,e[6]=g*x,e[7]=(n*l-c*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+e,-i*c,i*l,-i*(-c*r+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wc.makeScale(e,t)),this}rotate(e){return this.premultiply(Wc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Wc=new Rt;function C0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ra(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Hg(){const s=Ra("canvas");return s.style.display="block",s}const fd={};function aa(s){s in fd||(fd[s]=!0,console.warn(s))}function Vg(s,e,t){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Gg(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wg(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ft={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===en&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===en&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===io?xc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Bs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const dd=[.64,.33,.3,.6,.15,.06],pd=[.2126,.7152,.0722],md=[.3127,.329],gd=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vd=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ft.define({[hi]:{primaries:dd,whitePoint:md,transfer:xc,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:pd,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:dd,whitePoint:md,transfer:en,toXYZ:gd,fromXYZ:vd,luminanceCoefficients:pd,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}});let Wo;class Xg{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Wo===void 0&&(Wo=Ra("canvas")),Wo.width=e.width,Wo.height=e.height;const n=Wo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Wo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ra("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Bs(o[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bs(t[n]/255)*255):t[n]=Bs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qg=0;class P0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Xc(i[r].image)):o.push(Xc(i[r]))}else o=Xc(i);n.url=o}return t||(e.images[this.uuid]=n),n}}function Xc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xg.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $g=0;class In extends Nr{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,n=oo,i=oo,o=pi,r=Ns,a=Si,l=ms,c=In.DEFAULT_ANISOTROPY,h=io){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Fi(),this.name="",this.source=new P0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==g0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hn:e.x=e.x-Math.floor(e.x);break;case oo:e.x=e.x<0?0:1;break;case ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hn:e.y=e.y-Math.floor(e.y);break;case oo:e.y=e.y<0?0:1;break;case ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=g0;In.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,n=0,i=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,o;const l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],g=l[5],d=l[9],x=l[2],v=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+v)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,_=(g+1)/2,D=(m+1)/2,A=(h+u)/4,T=(f+x)/4,E=(d+v)/4;return S>_&&S>D?S<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(S),i=A/n,o=T/n):_>D?_<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(_),n=A/i,o=E/i):D<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(D),n=T/o,i=E/o),this.set(n,i,o,t),this}let p=Math.sqrt((v-d)*(v-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(p)<.001&&(p=1),this.x=(v-d)/p,this.y=(f-x)/p,this.z=(u-h)/p,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yg extends Nr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new In(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new P0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mi extends Yg{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class L0 extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jg extends In{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=oo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xi{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3];const u=o[r+0],g=o[r+1],d=o[r+2],x=o[r+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=u,e[t+1]=g,e[t+2]=d,e[t+3]=x;return}if(f!==x||l!==u||c!==g||h!==d){let v=1-a;const m=l*u+c*g+h*d+f*x,p=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const D=Math.sqrt(S),A=Math.atan2(D,m*p);v=Math.sin(v*A)/D,a=Math.sin(a*A)/D}const _=a*p;if(l=l*v+u*_,c=c*v+g*_,h=h*v+d*_,f=f*v+x*_,v===1-a){const D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=o[r],u=o[r+1],g=o[r+2],d=o[r+3];return e[t]=a*d+h*f+l*g-c*u,e[t+1]=l*d+h*u+c*f-a*g,e[t+2]=c*d+h*g+a*u-l*f,e[t+3]=h*d-a*f-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,o=e._z,r=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(o/2),u=l(n/2),g=l(i/2),d=l(o/2);switch(r){case"XYZ":this._x=u*h*f+c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f-u*g*d;break;case"YXZ":this._x=u*h*f+c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f+u*g*d;break;case"ZXY":this._x=u*h*f-c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f-u*g*d;break;case"ZYX":this._x=u*h*f-c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f+u*g*d;break;case"YZX":this._x=u*h*f+c*g*d,this._y=c*g*f+u*h*d,this._z=c*h*d-u*g*f,this._w=c*h*f-u*g*d;break;case"XZY":this._x=u*h*f-c*g*d,this._y=c*g*f-u*h*d,this._z=c*h*d+u*g*f,this._w=c*h*f+u*g*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],o=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){const g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(o-c)*g,this._z=(r-i)*g}else if(n>a&&n>f){const g=2*Math.sqrt(1+n-a-f);this._w=(h-l)/g,this._x=.25*g,this._y=(i+r)/g,this._z=(o+c)/g}else if(a>f){const g=2*Math.sqrt(1+a-n-f);this._w=(o-c)/g,this._x=(i+r)/g,this._y=.25*g,this._z=(l+h)/g}else{const g=2*Math.sqrt(1+f-n-a);this._w=(r-i)/g,this._x=(o+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Cn(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,o=e._z,r=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+i*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const g=1-t;return this._w=g*r+t*this._w,this._x=g*n+t*this._x,this._y=g*i+t*this._y,this._z=g*o+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=r*f+this._w*u,this._x=n*f+this._x*u,this._y=i*f+this._y*u,this._z=o*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*i,this.y=o[1]*t+o[4]*n+o[7]*i,this.z=o[2]*t+o[5]*n+o[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,o=e.x,r=e.y,a=e.z,l=e.w,c=2*(r*i-a*n),h=2*(a*t-o*i),f=2*(o*n-r*t);return this.x=t+l*c+r*f-a*h,this.y=n+l*h+a*c-o*f,this.z=i+l*f+o*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i,this.y=o[1]*t+o[5]*n+o[9]*i,this.z=o[2]*t+o[6]*n+o[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,o=e.z,r=t.x,a=t.y,l=t.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Cn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qc=new C,xd=new xi;class vs{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,Xi):Xi.fromBufferAttribute(o,r),Xi.applyMatrix4(e.matrixWorld),this.expandByPoint(Xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}const i=e.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xi),Xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vr),Ya.subVectors(this.max,Vr),Xo.subVectors(e.a,Vr),qo.subVectors(e.b,Vr),$o.subVectors(e.c,Vr),qs.subVectors(qo,Xo),$s.subVectors($o,qo),xo.subVectors(Xo,$o);let t=[0,-qs.z,qs.y,0,-$s.z,$s.y,0,-xo.z,xo.y,qs.z,0,-qs.x,$s.z,0,-$s.x,xo.z,0,-xo.x,-qs.y,qs.x,0,-$s.y,$s.x,0,-xo.y,xo.x,0];return!$c(t,Xo,qo,$o,Ya)||(t=[1,0,0,0,1,0,0,0,1],!$c(t,Xo,qo,$o,Ya))?!1:(ja.crossVectors(qs,$s),t=[ja.x,ja.y,ja.z],$c(t,Xo,qo,$o,Ya))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ts=[new C,new C,new C,new C,new C,new C,new C,new C],Xi=new C,$a=new vs,Xo=new C,qo=new C,$o=new C,qs=new C,$s=new C,xo=new C,Vr=new C,Ya=new C,ja=new C,_o=new C;function $c(s,e,t,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){_o.fromArray(s,o);const a=i.x*Math.abs(_o.x)+i.y*Math.abs(_o.y)+i.z*Math.abs(_o.z),l=e.dot(_o),c=t.dot(_o),h=n.dot(_o);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Kg=new vs,Gr=new C,Yc=new C;class xs{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Kg.setFromPoints(e).getCenter(n);let i=0;for(let o=0,r=e.length;o<r;o++)i=Math.max(i,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);const t=Gr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Gr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Yc)),this.expandByPoint(Gr.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Es=new C,jc=new C,Ka=new C,Ys=new C,Kc=new C,Za=new C,Zc=new C;class Oa{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jc.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),Ys.copy(this.origin).sub(jc);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Ka),a=Ys.dot(this.direction),l=-Ys.dot(Ka),c=Ys.lengthSq(),h=Math.abs(1-r*r);let f,u,g,d;if(h>0)if(f=r*l-a,u=r*a-l,d=o*h,f>=0)if(u>=-d)if(u<=d){const x=1/h;f*=x,u*=x,g=f*(f+r*u+2*a)+u*(r*f+u+2*l)+c}else u=o,f=Math.max(0,-(r*u+a)),g=-f*f+u*(u+2*l)+c;else u=-o,f=Math.max(0,-(r*u+a)),g=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-r*o+a)),u=f>0?-o:Math.min(Math.max(-o,-l),o),g=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-o,-l),o),g=u*(u+2*l)+c):(f=Math.max(0,-(r*o+a)),u=f>0?o:Math.min(Math.max(-o,-l),o),g=-f*f+u*(u+2*l)+c);else u=r>0?-o:o,f=Math.max(0,-(r*u+a)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(jc).addScaledVector(Ka,u),g}intersectSphere(e,t){Es.subVectors(e.center,this.origin);const n=Es.dot(this.direction),i=Es.dot(Es)-n*n,o=e.radius*e.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,i=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,i=(e.min.x-u.x)*c),h>=0?(o=(e.min.y-u.y)*h,r=(e.max.y-u.y)*h):(o=(e.max.y-u.y)*h,r=(e.min.y-u.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,n,i,o){Kc.subVectors(t,e),Za.subVectors(n,e),Zc.crossVectors(Kc,Za);let r=this.direction.dot(Zc),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ys.subVectors(this.origin,e);const l=a*this.direction.dot(Za.crossVectors(Ys,Za));if(l<0)return null;const c=a*this.direction.dot(Kc.cross(Ys));if(c<0||l+c>r)return null;const h=-a*Ys.dot(Zc);return h<0?null:this.at(h/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,n,i,o,r,a,l,c,h,f,u,g,d,x,v){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,o,r,a,l,c,h,f,u,g,d,x,v)}set(e,t,n,i,o,r,a,l,c,h,f,u,g,d,x,v){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=o,m[5]=r,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=g,m[7]=d,m[11]=x,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Yo.setFromMatrixColumn(e,0).length(),o=1/Yo.setFromMatrixColumn(e,1).length(),r=1/Yo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const u=r*h,g=r*f,d=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=g+d*c,t[5]=u-x*c,t[9]=-a*l,t[2]=x-u*c,t[6]=d+g*c,t[10]=r*l}else if(e.order==="YXZ"){const u=l*h,g=l*f,d=c*h,x=c*f;t[0]=u+x*a,t[4]=d*a-g,t[8]=r*c,t[1]=r*f,t[5]=r*h,t[9]=-a,t[2]=g*a-d,t[6]=x+u*a,t[10]=r*l}else if(e.order==="ZXY"){const u=l*h,g=l*f,d=c*h,x=c*f;t[0]=u-x*a,t[4]=-r*f,t[8]=d+g*a,t[1]=g+d*a,t[5]=r*h,t[9]=x-u*a,t[2]=-r*c,t[6]=a,t[10]=r*l}else if(e.order==="ZYX"){const u=r*h,g=r*f,d=a*h,x=a*f;t[0]=l*h,t[4]=d*c-g,t[8]=u*c+x,t[1]=l*f,t[5]=x*c+u,t[9]=g*c-d,t[2]=-c,t[6]=a*l,t[10]=r*l}else if(e.order==="YZX"){const u=r*l,g=r*c,d=a*l,x=a*c;t[0]=l*h,t[4]=x-u*f,t[8]=d*f+g,t[1]=f,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=g*f+d,t[10]=u-x*f}else if(e.order==="XZY"){const u=r*l,g=r*c,d=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+x,t[5]=r*h,t[9]=g*f-d,t[2]=d*f-g,t[6]=a*h,t[10]=x*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zg,e,Jg)}lookAt(e,t,n){const i=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),js.crossVectors(n,_i),js.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),js.crossVectors(n,_i)),js.normalize(),Ja.crossVectors(_i,js),i[0]=js.x,i[4]=Ja.x,i[8]=_i.x,i[1]=js.y,i[5]=Ja.y,i[9]=_i.y,i[2]=js.z,i[6]=Ja.z,i[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],g=n[13],d=n[2],x=n[6],v=n[10],m=n[14],p=n[3],S=n[7],_=n[11],D=n[15],A=i[0],T=i[4],E=i[8],b=i[12],y=i[1],I=i[5],U=i[9],k=i[13],G=i[2],O=i[6],N=i[10],H=i[14],z=i[3],Q=i[7],V=i[11],ee=i[15];return o[0]=r*A+a*y+l*G+c*z,o[4]=r*T+a*I+l*O+c*Q,o[8]=r*E+a*U+l*N+c*V,o[12]=r*b+a*k+l*H+c*ee,o[1]=h*A+f*y+u*G+g*z,o[5]=h*T+f*I+u*O+g*Q,o[9]=h*E+f*U+u*N+g*V,o[13]=h*b+f*k+u*H+g*ee,o[2]=d*A+x*y+v*G+m*z,o[6]=d*T+x*I+v*O+m*Q,o[10]=d*E+x*U+v*N+m*V,o[14]=d*b+x*k+v*H+m*ee,o[3]=p*A+S*y+_*G+D*z,o[7]=p*T+S*I+_*O+D*Q,o[11]=p*E+S*U+_*N+D*V,o[15]=p*b+S*k+_*H+D*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],o=e[12],r=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],g=e[14],d=e[3],x=e[7],v=e[11],m=e[15];return d*(+o*l*f-i*c*f-o*a*u+n*c*u+i*a*g-n*l*g)+x*(+t*l*g-t*c*u+o*r*u-i*r*g+i*c*h-o*l*h)+v*(+t*c*f-t*a*g-o*r*f+n*r*g+o*a*h-n*c*h)+m*(-i*a*h-t*l*f+t*a*u+i*r*f-n*r*u+n*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],o=e[3],r=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],g=e[11],d=e[12],x=e[13],v=e[14],m=e[15],p=f*v*c-x*u*c+x*l*g-a*v*g-f*l*m+a*u*m,S=d*u*c-h*v*c-d*l*g+r*v*g+h*l*m-r*u*m,_=h*x*c-d*f*c+d*a*g-r*x*g-h*a*m+r*f*m,D=d*f*l-h*x*l-d*a*u+r*x*u+h*a*v-r*f*v,A=t*p+n*S+i*_+o*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/A;return e[0]=p*T,e[1]=(x*u*o-f*v*o-x*i*g+n*v*g+f*i*m-n*u*m)*T,e[2]=(a*v*o-x*l*o+x*i*c-n*v*c-a*i*m+n*l*m)*T,e[3]=(f*l*o-a*u*o-f*i*c+n*u*c+a*i*g-n*l*g)*T,e[4]=S*T,e[5]=(h*v*o-d*u*o+d*i*g-t*v*g-h*i*m+t*u*m)*T,e[6]=(d*l*o-r*v*o-d*i*c+t*v*c+r*i*m-t*l*m)*T,e[7]=(r*u*o-h*l*o+h*i*c-t*u*c-r*i*g+t*l*g)*T,e[8]=_*T,e[9]=(d*f*o-h*x*o-d*n*g+t*x*g+h*n*m-t*f*m)*T,e[10]=(r*x*o-d*a*o+d*n*c-t*x*c-r*n*m+t*a*m)*T,e[11]=(h*a*o-r*f*o-h*n*c+t*f*c+r*n*g-t*a*g)*T,e[12]=D*T,e[13]=(h*x*i-d*f*i+d*n*u-t*x*u-h*n*v+t*f*v)*T,e[14]=(d*a*i-r*x*i-d*n*l+t*x*l+r*n*v-t*a*v)*T,e[15]=(r*f*i-h*a*i+h*n*l-t*f*l-r*n*u+t*a*u)*T,this}scale(e){const t=this.elements,n=e.x,i=e.y,o=e.z;return t[0]*=n,t[4]*=i,t[8]*=o,t[1]*=n,t[5]*=i,t[9]*=o,t[2]*=n,t[6]*=i,t[10]*=o,t[3]*=n,t[7]*=i,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),o=1-n,r=e.x,a=e.y,l=e.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,o,r){return this.set(1,n,o,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,o=t._x,r=t._y,a=t._z,l=t._w,c=o+o,h=r+r,f=a+a,u=o*c,g=o*h,d=o*f,x=r*h,v=r*f,m=a*f,p=l*c,S=l*h,_=l*f,D=n.x,A=n.y,T=n.z;return i[0]=(1-(x+m))*D,i[1]=(g+_)*D,i[2]=(d-S)*D,i[3]=0,i[4]=(g-_)*A,i[5]=(1-(u+m))*A,i[6]=(v+p)*A,i[7]=0,i[8]=(d+S)*T,i[9]=(v-p)*T,i[10]=(1-(u+x))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let o=Yo.set(i[0],i[1],i[2]).length();const r=Yo.set(i[4],i[5],i[6]).length(),a=Yo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),e.x=i[12],e.y=i[13],e.z=i[14],qi.copy(this);const c=1/o,h=1/r,f=1/a;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=f,qi.elements[9]*=f,qi.elements[10]*=f,t.setFromRotationMatrix(qi),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,i,o,r,a=Us){const l=this.elements,c=2*o/(t-e),h=2*o/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i);let g,d;if(a===Us)g=-(r+o)/(r-o),d=-2*r*o/(r-o);else if(a===tc)g=-r/(r-o),d=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=d,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,o,r,a=Us){const l=this.elements,c=1/(t-e),h=1/(n-i),f=1/(r-o),u=(t+e)*c,g=(n+i)*h;let d,x;if(a===Us)d=(r+o)*f,x=-2*f;else if(a===tc)d=o*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=x,l[14]=-d,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Yo=new C,qi=new dt,Zg=new C(0,0,0),Jg=new C(1,1,1),js=new C,Ja=new C,_i=new C,_d=new dt,Md=new xi;class Bi{constructor(e=0,t=0,n=0,i=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],g=i[10];switch(t){case"XYZ":this._y=Math.asin(Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Cn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Cn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-Cn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _d.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_d,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Md.setFromEuler(this),this.setFromQuaternion(Md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class hf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qg=0;const yd=new C,jo=new xi,As=new dt,Qa=new C,Wr=new C,ev=new C,tv=new xi,Sd=new C(1,0,0),bd=new C(0,1,0),wd=new C(0,0,1),Td={type:"added"},nv={type:"removed"},Ko={type:"childadded",child:null},Jc={type:"childremoved",child:null};class fn extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const e=new C,t=new Bi,n=new xi,i=new C(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new Rt}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return jo.setFromAxisAngle(e,t),this.quaternion.multiply(jo),this}rotateOnWorldAxis(e,t){return jo.setFromAxisAngle(e,t),this.quaternion.premultiply(jo),this}rotateX(e){return this.rotateOnAxis(Sd,e)}rotateY(e){return this.rotateOnAxis(bd,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sd,e)}translateY(e){return this.translateOnAxis(bd,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Wr,Qa,this.up):As.lookAt(Qa,Wr,this.up),this.quaternion.setFromRotationMatrix(As),i&&(As.extractRotation(i.matrixWorld),jo.setFromRotationMatrix(As),this.quaternion.premultiply(jo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Td),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nv),Jc.child=e,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Td),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,e,ev),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,tv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));i.material=a}else i.material=o(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(e.animations,l))}}if(t){const a=r(e.geometries),l=r(e.materials),c=r(e.textures),h=r(e.images),f=r(e.shapes),u=r(e.skeletons),g=r(e.animations),d=r(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),d.length>0&&(n.nodes=d)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}fn.DEFAULT_UP=new C(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $i=new C,Rs=new C,Qc=new C,Cs=new C,Zo=new C,Jo=new C,Ed=new C,eh=new C,th=new C,nh=new C,ih=new Xt,sh=new Xt,oh=new Xt;class Ui{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),$i.subVectors(e,t),i.cross($i);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(e,t,n,i,o){$i.subVectors(i,t),Rs.subVectors(n,t),Qc.subVectors(e,t);const r=$i.dot($i),a=$i.dot(Rs),l=$i.dot(Qc),c=Rs.dot(Rs),h=Rs.dot(Qc),f=r*c-a*a;if(f===0)return o.set(0,0,0),null;const u=1/f,g=(c*l-a*h)*u,d=(r*h-a*l)*u;return o.set(1-g-d,d,g)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Cs)===null?!1:Cs.x>=0&&Cs.y>=0&&Cs.x+Cs.y<=1}static getInterpolation(e,t,n,i,o,r,a,l){return this.getBarycoord(e,t,n,i,Cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Cs.x),l.addScaledVector(r,Cs.y),l.addScaledVector(a,Cs.z),l)}static getInterpolatedAttribute(e,t,n,i,o,r){return ih.setScalar(0),sh.setScalar(0),oh.setScalar(0),ih.fromBufferAttribute(e,t),sh.fromBufferAttribute(e,n),oh.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(ih,o.x),r.addScaledVector(sh,o.y),r.addScaledVector(oh,o.z),r}static isFrontFacing(e,t,n,i){return $i.subVectors(n,t),Rs.subVectors(e,t),$i.cross(Rs).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),$i.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,o){return Ui.getInterpolation(e,this.a,this.b,this.c,t,n,i,o)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,o=this.c;let r,a;Zo.subVectors(i,n),Jo.subVectors(o,n),eh.subVectors(e,n);const l=Zo.dot(eh),c=Jo.dot(eh);if(l<=0&&c<=0)return t.copy(n);th.subVectors(e,i);const h=Zo.dot(th),f=Jo.dot(th);if(h>=0&&f<=h)return t.copy(i);const u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),t.copy(n).addScaledVector(Zo,r);nh.subVectors(e,o);const g=Zo.dot(nh),d=Jo.dot(nh);if(d>=0&&g<=d)return t.copy(o);const x=g*c-l*d;if(x<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Jo,a);const v=h*d-g*f;if(v<=0&&f-h>=0&&g-d>=0)return Ed.subVectors(o,i),a=(f-h)/(f-h+(g-d)),t.copy(i).addScaledVector(Ed,a);const m=1/(v+x+u);return r=x*m,a=u*m,t.copy(n).addScaledVector(Zo,r).addScaledVector(Jo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},el={h:0,s:0,l:0};function rh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ne{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ft.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ft.workingColorSpace){if(e=cf(e,1),t=Cn(t,0,1),n=Cn(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=rh(r,o,e+1/3),this.g=rh(r,o,e),this.b=rh(r,o,e-1/3)}return Ft.toWorkingColorSpace(this,i),this}setStyle(e,t=Gt){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const n=I0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return Ft.fromWorkingColorSpace(Jn.copy(this),e),Math.round(Cn(Jn.r*255,0,255))*65536+Math.round(Cn(Jn.g*255,0,255))*256+Math.round(Cn(Jn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.fromWorkingColorSpace(Jn.copy(this),t);const n=Jn.r,i=Jn.g,o=Jn.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const f=r-a;switch(c=h<=.5?f/(r+a):f/(2-r-a),r){case n:l=(i-o)/f+(i<o?6:0);break;case i:l=(o-n)/f+2;break;case o:l=(n-i)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.fromWorkingColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Gt){Ft.fromWorkingColorSpace(Jn.copy(this),e);const t=Jn.r,n=Jn.g,i=Jn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(el);const n=va(Ks.h,el.h,t),i=va(Ks.s,el.s,t),o=va(Ks.l,el.l,t);return this.setHSL(n,i,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*i,this.g=o[1]*t+o[4]*n+o[7]*i,this.b=o[2]*t+o[5]*n+o[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jn=new Ne;Ne.NAMES=I0;let iv=0;class zi extends Nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iv++}),this.uuid=Fi(),this.name="",this.blending=Lo,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Go,this.stencilZFail=Go,this.stencilZPass=Go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Lo&&(n.blending=this.blending),this.side!==Gs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xh&&(n.blendSrc=this.blendSrc),this.blendDst!==qh&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Go&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Go&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Go&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(t){const o=i(e.textures),r=i(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ln extends zi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=h0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wn=new C,tl=new we;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lu,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),o=tn(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Lu&&(e.usage=this.usage),e}}class D0 extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class N0 extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sv=0;const Ci=new dt,ah=new fn,Qo=new C,Mi=new vs,Xr=new vs,Un=new C;class qt extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C0(e)?N0:D0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Rt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,n){return Ci.makeTranslation(e,t,n),this.applyMatrix4(Ci),this}scale(e,t,n){return Ci.makeScale(e,t,n),this.applyMatrix4(Ci),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,o=e.length;i<o;i++){const r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,i=t.count;n<i;n++){const o=e[n];t.setXYZ(n,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const o=t[n];Mi.setFromBufferAttribute(o),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(Mi.min,Xr.min),Mi.expandByPoint(Un),Un.addVectors(Mi.max,Xr.max),Mi.expandByPoint(Un)):(Mi.expandByPoint(Xr.min),Mi.expandByPoint(Xr.max))}Mi.getCenter(n);let i=0;for(let o=0,r=e.count;o<r;o++)Un.fromBufferAttribute(e,o),i=Math.max(i,n.distanceToSquared(Un));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(e,c),Un.add(Qo)),i=Math.max(i,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new C,l[E]=new C;const c=new C,h=new C,f=new C,u=new we,g=new we,d=new we,x=new C,v=new C;function m(E,b,y){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,y),u.fromBufferAttribute(o,E),g.fromBufferAttribute(o,b),d.fromBufferAttribute(o,y),h.sub(c),f.sub(c),g.sub(u),d.sub(u);const I=1/(g.x*d.y-d.x*g.y);isFinite(I)&&(x.copy(h).multiplyScalar(d.y).addScaledVector(f,-g.y).multiplyScalar(I),v.copy(f).multiplyScalar(g.x).addScaledVector(h,-d.x).multiplyScalar(I),a[E].add(x),a[b].add(x),a[y].add(x),l[E].add(v),l[b].add(v),l[y].add(v))}let p=this.groups;p.length===0&&(p=[{start:0,count:e.count}]);for(let E=0,b=p.length;E<b;++E){const y=p[E],I=y.start,U=y.count;for(let k=I,G=I+U;k<G;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const S=new C,_=new C,D=new C,A=new C;function T(E){D.fromBufferAttribute(i,E),A.copy(D);const b=a[E];S.copy(b),S.sub(D.multiplyScalar(D.dot(b))).normalize(),_.crossVectors(A,b);const I=_.dot(l[E])<0?-1:1;r.setXYZW(E,S.x,S.y,S.z,I)}for(let E=0,b=p.length;E<b;++E){const y=p[E],I=y.start,U=y.count;for(let k=I,G=I+U;k<G;k+=3)T(e.getX(k+0)),T(e.getX(k+1)),T(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);const i=new C,o=new C,r=new C,a=new C,l=new C,c=new C,h=new C,f=new C;if(e)for(let u=0,g=e.count;u<g;u+=3){const d=e.getX(u+0),x=e.getX(u+1),v=e.getX(u+2);i.fromBufferAttribute(t,d),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),h.subVectors(r,o),f.subVectors(i,o),h.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)i.fromBufferAttribute(t,u+0),o.fromBufferAttribute(t,u+1),r.fromBufferAttribute(t,u+2),h.subVectors(r,o),f.subVectors(i,o),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Un.fromBufferAttribute(e,t),Un.normalize(),e.setXYZ(t,Un.x,Un.y,Un.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h);let g=0,d=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?g=l[x]*a.data.stride+a.offset:g=l[x]*h;for(let m=0;m<h;m++)u[d++]=c[g++]}return new Nt(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new qt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){const g=c[f];h.push(g.toJSON(e.data))}h.length>0&&(i[l]=h,o=!0)}o&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(t))}const o=e.morphAttributes;for(const c in o){const h=[],f=o[c];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,h=r.length;c<h;c++){const f=r[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ad=new dt,Mo=new Oa,nl=new xs,Rd=new C,il=new C,sl=new C,ol=new C,lh=new C,rl=new C,Cd=new C,al=new C;class ve extends fn{constructor(e=new qt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(o&&a){rl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(lh.fromBufferAttribute(f,e),r?rl.addScaledVector(lh,h):rl.addScaledVector(lh.sub(t),h))}t.add(rl)}return t}raycast(e,t){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nl.copy(n.boundingSphere),nl.applyMatrix4(o),Mo.copy(e.ray).recast(e.near),!(nl.containsPoint(Mo.origin)===!1&&(Mo.intersectSphere(nl,Rd)===null||Mo.origin.distanceToSquared(Rd)>(e.far-e.near)**2))&&(Ad.copy(o).invert(),Mo.copy(e.ray).applyMatrix4(Ad),!(n.boundingBox!==null&&Mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mo)))}_computeIntersections(e,t,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,u=o.groups,g=o.drawRange;if(a!==null)if(Array.isArray(r))for(let d=0,x=u.length;d<x;d++){const v=u[d],m=r[v.materialIndex],p=Math.max(v.start,g.start),S=Math.min(a.count,Math.min(v.start+v.count,g.start+g.count));for(let _=p,D=S;_<D;_+=3){const A=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);i=ll(this,m,e,n,c,h,f,A,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const d=Math.max(0,g.start),x=Math.min(a.count,g.start+g.count);for(let v=d,m=x;v<m;v+=3){const p=a.getX(v),S=a.getX(v+1),_=a.getX(v+2);i=ll(this,r,e,n,c,h,f,p,S,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let d=0,x=u.length;d<x;d++){const v=u[d],m=r[v.materialIndex],p=Math.max(v.start,g.start),S=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let _=p,D=S;_<D;_+=3){const A=_,T=_+1,E=_+2;i=ll(this,m,e,n,c,h,f,A,T,E),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=v.materialIndex,t.push(i))}}else{const d=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let v=d,m=x;v<m;v+=3){const p=v,S=v+1,_=v+2;i=ll(this,r,e,n,c,h,f,p,S,_),i&&(i.faceIndex=Math.floor(v/3),t.push(i))}}}}function ov(s,e,t,n,i,o,r,a){let l;if(e.side===$n?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,e.side===Gs,a),l===null)return null;al.copy(a),al.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(al);return c<t.near||c>t.far?null:{distance:c,point:al.clone(),object:s}}function ll(s,e,t,n,i,o,r,a,l,c){s.getVertexPosition(a,il),s.getVertexPosition(l,sl),s.getVertexPosition(c,ol);const h=ov(s,e,t,n,il,sl,ol,Cd);if(h){const f=new C;Ui.getBarycoord(Cd,il,sl,ol,f),i&&(h.uv=Ui.getInterpolatedAttribute(i,a,l,c,f,new we)),o&&(h.uv1=Ui.getInterpolatedAttribute(o,a,l,c,f,new we)),r&&(h.normal=Ui.getInterpolatedAttribute(r,a,l,c,f,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new C,materialIndex:0};Ui.getNormal(il,sl,ol,u.normal),h.face=u,h.barycoord=f}return h}class Ht extends qt{constructor(e=1,t=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],f=[];let u=0,g=0;d("z","y","x",-1,-1,n,t,e,r,o,0),d("z","y","x",1,-1,n,t,-e,r,o,1),d("x","z","y",1,1,e,n,t,i,r,2),d("x","z","y",1,-1,e,n,-t,i,r,3),d("x","y","z",1,-1,e,t,n,i,o,4),d("x","y","z",-1,-1,e,t,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(f,2));function d(x,v,m,p,S,_,D,A,T,E,b){const y=_/T,I=D/E,U=_/2,k=D/2,G=A/2,O=T+1,N=E+1;let H=0,z=0;const Q=new C;for(let V=0;V<N;V++){const ee=V*I-k;for(let ye=0;ye<O;ye++){const W=ye*y-U;Q[x]=W*p,Q[v]=ee*S,Q[m]=G,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[v]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(ye/T),f.push(1-V/E),H+=1}}for(let V=0;V<E;V++)for(let ee=0;ee<T;ee++){const ye=u+ee+O*V,W=u+ee+O*(V+1),F=u+(ee+1)+O*(V+1),ie=u+(ee+1)+O*V;l.push(ye,W,ie),l.push(W,F,ie),z+=6}a.addGroup(g,z,b),g+=z,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ar(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function ai(s){const e={};for(let t=0;t<s.length;t++){const n=Ar(s[t]);for(const i in n)e[i]=n[i]}return e}function rv(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function U0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}const Qi={clone:Ar,merge:ai};var av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jt extends zi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=av,this.fragmentShader=lv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=rv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class F0 extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Us}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zs=new C,Pd=new we,Ld=new we;class li extends F0{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Ld),t.subVectors(Ld,Pd)}setViewOffset(e,t,n,i,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ga*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,t-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const er=-90,tr=1;class z0 extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new li(er,tr,e,t);i.layers=this.layers,this.add(i);const o=new li(er,tr,e,t);o.layers=this.layers,this.add(o);const r=new li(er,tr,e,t);r.layers=this.layers,this.add(r);const a=new li(er,tr,e,t);a.layers=this.layers,this.add(a);const l=new li(er,tr,e,t);l.layers=this.layers,this.add(l);const c=new li(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,o,r,a,l]=t;for(const c of t)this.remove(c);if(e===Us)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,o),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(f,u,g),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}}class O0 extends In{constructor(e,t,n,i,o,r,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:wr,super(e,t,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class B0 extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new O0(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:pi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ht(5,5,5),o=new Jt({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$n,blending:qn});o.uniforms.tEquirect.value=t;const r=new ve(i,o),a=t.minFilter;return t.minFilter===Ns&&(t.minFilter=pi),new z0(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,i){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(o)}}const ch=new C,cv=new C,hv=new Rt;class to{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=ch.subVectors(n,t).cross(cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ch),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||hv.getNormalMatrix(e),i=this.coplanarPoint(ch).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yo=new xs,cl=new C;class uf{constructor(e=new to,t=new to,n=new to,i=new to,o=new to,r=new to){this.planes=[e,t,n,i,o,r]}set(e,t,n,i,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Us){const n=this.planes,i=e.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],f=i[6],u=i[7],g=i[8],d=i[9],x=i[10],v=i[11],m=i[12],p=i[13],S=i[14],_=i[15];if(n[0].setComponents(l-o,u-c,v-g,_-m).normalize(),n[1].setComponents(l+o,u+c,v+g,_+m).normalize(),n[2].setComponents(l+r,u+h,v+d,_+p).normalize(),n[3].setComponents(l-r,u-h,v-d,_-p).normalize(),n[4].setComponents(l-a,u-f,v-x,_-S).normalize(),t===Us)n[5].setComponents(l+a,u+f,v+x,_+S).normalize();else if(t===tc)n[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(e){return yo.center.set(0,0,0),yo.radius=.7071067811865476,yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(cl.x=i.normal.x>0?e.max.x:e.min.x,cl.y=i.normal.y>0?e.max.y:e.min.y,cl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(cl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function k0(){let s=null,e=!1,t=null,n=null;function i(o,r){t(o,r),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){s=o}}}function uv(s){const e=new WeakMap;function t(a,l){const c=a.array,h=a.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let g;if(c instanceof Float32Array)g=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=s.SHORT;else if(c instanceof Uint32Array)g=s.UNSIGNED_INT;else if(c instanceof Int32Array)g=s.INT;else if(c instanceof Int8Array)g=s.BYTE;else if(c instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const h=l.array,f=l.updateRanges;if(s.bindBuffer(c,a),f.length===0)s.bufferSubData(c,0,h);else{f.sort((g,d)=>g.start-d.start);let u=0;for(let g=1;g<f.length;g++){const d=f[u],x=f[g];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++u,f[u]=x)}f.length=u+1;for(let g=0,d=f.length;g<d;g++){const x=f[g];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}class Ti extends qt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const o=e/2,r=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=e/a,u=t/l,g=[],d=[],x=[],v=[];for(let m=0;m<h;m++){const p=m*u-r;for(let S=0;S<c;S++){const _=S*f-o;d.push(_,-p,0),x.push(0,0,1),v.push(S/a),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let p=0;p<a;p++){const S=p+c*m,_=p+c*(m+1),D=p+1+c*(m+1),A=p+1+c*m;g.push(S,_,A),g.push(_,D,A)}this.setIndex(g),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ti(e.width,e.height,e.widthSegments,e.heightSegments)}}var fv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dv=`#ifdef USE_ALPHAHASH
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
#endif`,pv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xv=`#ifdef USE_AOMAP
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
#endif`,_v=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mv=`#ifdef USE_BATCHING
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
#endif`,yv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tv=`#ifdef USE_IRIDESCENCE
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
#endif`,Ev=`#ifdef USE_BUMPMAP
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
#endif`,Av=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Iv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uv=`#define PI 3.141592653589793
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
} // validated`,Fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zv=`vec3 transformedNormal = objectNormal;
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
#endif`,Ov=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wv=`#ifdef USE_ENVMAP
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
#endif`,Xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qv=`#ifdef USE_GRADIENTMAP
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
}`,ex=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ix=`uniform bool receiveShadow;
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
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,ox=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,hx=`struct PhysicalMaterial {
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
}`,ux=`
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,px=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_x=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Px=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e1=`#ifdef USE_SKINNING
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
#endif`,t1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`#include <common>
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
}`,x1=`#if DEPTH_PACKING == 3200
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
}`,_1=`#define DISTANCE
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
}`,M1=`#define DISTANCE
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`uniform float scale;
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
}`,w1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,E1=`uniform vec3 diffuse;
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
}`,A1=`#define LAMBERT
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
}`,R1=`#define LAMBERT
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
}`,C1=`#define MATCAP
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
}`,P1=`#define MATCAP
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
}`,L1=`#define NORMAL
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
}`,I1=`#define NORMAL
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
}`,D1=`#define PHONG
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
}`,N1=`#define PHONG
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
}`,U1=`#define STANDARD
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
}`,F1=`#define STANDARD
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
}`,z1=`#define TOON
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
}`,O1=`#define TOON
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
}`,B1=`uniform float size;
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
}`,k1=`uniform vec3 diffuse;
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
}`,H1=`#include <common>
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
}`,V1=`uniform vec3 color;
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
}`,G1=`uniform float rotation;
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
}`,W1=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:fv,alphahash_pars_fragment:dv,alphamap_fragment:pv,alphamap_pars_fragment:mv,alphatest_fragment:gv,alphatest_pars_fragment:vv,aomap_fragment:xv,aomap_pars_fragment:_v,batching_pars_vertex:Mv,batching_vertex:yv,begin_vertex:Sv,beginnormal_vertex:bv,bsdfs:wv,iridescence_fragment:Tv,bumpmap_pars_fragment:Ev,clipping_planes_fragment:Av,clipping_planes_pars_fragment:Rv,clipping_planes_pars_vertex:Cv,clipping_planes_vertex:Pv,color_fragment:Lv,color_pars_fragment:Iv,color_pars_vertex:Dv,color_vertex:Nv,common:Uv,cube_uv_reflection_fragment:Fv,defaultnormal_vertex:zv,displacementmap_pars_vertex:Ov,displacementmap_vertex:Bv,emissivemap_fragment:kv,emissivemap_pars_fragment:Hv,colorspace_fragment:Vv,colorspace_pars_fragment:Gv,envmap_fragment:Wv,envmap_common_pars_fragment:Xv,envmap_pars_fragment:qv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:sx,envmap_vertex:Yv,fog_vertex:jv,fog_pars_vertex:Kv,fog_fragment:Zv,fog_pars_fragment:Jv,gradientmap_pars_fragment:Qv,lightmap_pars_fragment:ex,lights_lambert_fragment:tx,lights_lambert_pars_fragment:nx,lights_pars_begin:ix,lights_toon_fragment:ox,lights_toon_pars_fragment:rx,lights_phong_fragment:ax,lights_phong_pars_fragment:lx,lights_physical_fragment:cx,lights_physical_pars_fragment:hx,lights_fragment_begin:ux,lights_fragment_maps:fx,lights_fragment_end:dx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:vx,map_fragment:xx,map_pars_fragment:_x,map_particle_fragment:Mx,map_particle_pars_fragment:yx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:bx,morphinstance_vertex:wx,morphcolor_vertex:Tx,morphnormal_vertex:Ex,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Px,normal_pars_fragment:Lx,normal_pars_vertex:Ix,normal_vertex:Dx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:zx,iridescence_pars_fragment:Ox,opaque_fragment:Bx,packing:kx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:$x,shadowmap_pars_vertex:Yx,shadowmap_vertex:jx,shadowmask_pars_fragment:Kx,skinbase_vertex:Zx,skinning_pars_vertex:Jx,skinning_vertex:Qx,skinnormal_vertex:e1,specularmap_fragment:t1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:o1,transmission_pars_fragment:r1,uv_pars_fragment:a1,uv_pars_vertex:l1,uv_vertex:c1,worldpos_vertex:h1,background_vert:u1,background_frag:f1,backgroundCube_vert:d1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:v1,depth_frag:x1,distanceRGBA_vert:_1,distanceRGBA_frag:M1,equirect_vert:y1,equirect_frag:S1,linedashed_vert:b1,linedashed_frag:w1,meshbasic_vert:T1,meshbasic_frag:E1,meshlambert_vert:A1,meshlambert_frag:R1,meshmatcap_vert:C1,meshmatcap_frag:P1,meshnormal_vert:L1,meshnormal_frag:I1,meshphong_vert:D1,meshphong_frag:N1,meshphysical_vert:U1,meshphysical_frag:F1,meshtoon_vert:z1,meshtoon_frag:O1,points_vert:B1,points_frag:k1,shadow_vert:H1,shadow_frag:V1,sprite_vert:G1,sprite_frag:W1},je={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},hs={basic:{uniforms:ai([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ai([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ai([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ai([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ai([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ai([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ai([je.points,je.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ai([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ai([je.common,je.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ai([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ai([je.sprite,je.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:ai([je.common,je.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:ai([je.lights,je.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};hs.physical={uniforms:ai([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};const hl={r:0,b:0,g:0},So=new Bi,X1=new dt;function q1(s,e,t,n,i,o,r){const a=new Ne(0);let l=o===!0?0:1,c,h,f=null,u=0,g=null;function d(p){let S=p.isScene===!0?p.background:null;return S&&S.isTexture&&(S=(p.backgroundBlurriness>0?t:e).get(S)),S}function x(p){let S=!1;const _=d(p);_===null?m(a,l):_&&_.isColor&&(m(_,1),S=!0);const D=s.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(p,S){const _=d(S);_&&(_.isCubeTexture||_.mapping===vc)?(h===void 0&&(h=new ve(new Ht(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Ar(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),So.copy(S.backgroundRotation),So.x*=-1,So.y*=-1,So.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(So.y*=-1,So.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(X1.makeRotationFromEuler(So)),h.material.toneMapped=Ft.getTransfer(_.colorSpace)!==en,(f!==_||u!==_.version||g!==s.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,g=s.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ve(new Ti(2,2),new Jt({name:"BackgroundMaterial",uniforms:Ar(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ft.getTransfer(_.colorSpace)!==en,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||g!==s.toneMapping)&&(c.material.needsUpdate=!0,f=_,u=_.version,g=s.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function m(p,S){p.getRGB(hl,U0(s)),n.buffers.color.setClear(hl.r,hl.g,hl.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(p,S=1){a.set(p),l=S,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,m(a,l)},render:x,addToRenderList:v}}function $1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,r=!1;function a(y,I,U,k,G){let O=!1;const N=f(k,U,I);o!==N&&(o=N,c(o.object)),O=g(y,k,U,G),O&&d(y,k,U,G),G!==null&&e.update(G,s.ELEMENT_ARRAY_BUFFER),(O||r)&&(r=!1,_(y,I,U,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function f(y,I,U){const k=U.wireframe===!0;let G=n[y.id];G===void 0&&(G={},n[y.id]=G);let O=G[I.id];O===void 0&&(O={},G[I.id]=O);let N=O[k];return N===void 0&&(N=u(l()),O[k]=N),N}function u(y){const I=[],U=[],k=[];for(let G=0;G<t;G++)I[G]=0,U[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:k,object:y,attributes:{},index:null}}function g(y,I,U,k){const G=o.attributes,O=I.attributes;let N=0;const H=U.getAttributes();for(const z in H)if(H[z].location>=0){const V=G[z];let ee=O[z];if(ee===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),V===void 0||V.attribute!==ee||ee&&V.data!==ee.data)return!0;N++}return o.attributesNum!==N||o.index!==k}function d(y,I,U,k){const G={},O=I.attributes;let N=0;const H=U.getAttributes();for(const z in H)if(H[z].location>=0){let V=O[z];V===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(V=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(V=y.instanceColor));const ee={};ee.attribute=V,V&&V.data&&(ee.data=V.data),G[z]=ee,N++}o.attributes=G,o.attributesNum=N,o.index=k}function x(){const y=o.newAttributes;for(let I=0,U=y.length;I<U;I++)y[I]=0}function v(y){m(y,0)}function m(y,I){const U=o.newAttributes,k=o.enabledAttributes,G=o.attributeDivisors;U[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),G[y]!==I&&(s.vertexAttribDivisor(y,I),G[y]=I)}function p(){const y=o.newAttributes,I=o.enabledAttributes;for(let U=0,k=I.length;U<k;U++)I[U]!==y[U]&&(s.disableVertexAttribArray(U),I[U]=0)}function S(y,I,U,k,G,O,N){N===!0?s.vertexAttribIPointer(y,I,U,G,O):s.vertexAttribPointer(y,I,U,k,G,O)}function _(y,I,U,k){x();const G=k.attributes,O=U.getAttributes(),N=I.defaultAttributeValues;for(const H in O){const z=O[H];if(z.location>=0){let Q=G[H];if(Q===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){const V=Q.normalized,ee=Q.itemSize,ye=e.get(Q);if(ye===void 0)continue;const W=ye.buffer,F=ye.type,ie=ye.bytesPerElement,ce=F===s.INT||F===s.UNSIGNED_INT||Q.gpuType===ef;if(Q.isInterleavedBufferAttribute){const q=Q.data,re=q.stride,Pe=Q.offset;if(q.isInstancedInterleavedBuffer){for(let Fe=0;Fe<z.locationSize;Fe++)m(z.location+Fe,q.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Fe=0;Fe<z.locationSize;Fe++)v(z.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Fe=0;Fe<z.locationSize;Fe++)S(z.location+Fe,ee/z.locationSize,F,V,re*ie,(Pe+ee/z.locationSize*Fe)*ie,ce)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)m(z.location+q,Q.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<z.locationSize;q++)v(z.location+q);s.bindBuffer(s.ARRAY_BUFFER,W);for(let q=0;q<z.locationSize;q++)S(z.location+q,ee/z.locationSize,F,V,ee*ie,ee/z.locationSize*q*ie,ce)}}else if(N!==void 0){const V=N[H];if(V!==void 0)switch(V.length){case 2:s.vertexAttrib2fv(z.location,V);break;case 3:s.vertexAttrib3fv(z.location,V);break;case 4:s.vertexAttrib4fv(z.location,V);break;default:s.vertexAttrib1fv(z.location,V)}}}}p()}function D(){E();for(const y in n){const I=n[y];for(const U in I){const k=I[U];for(const G in k)h(k[G].object),delete k[G];delete I[U]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const U in I){const k=I[U];for(const G in k)h(k[G].object),delete k[G];delete I[U]}delete n[y.id]}function T(y){for(const I in n){const U=n[I];if(U[y.id]===void 0)continue;const k=U[y.id];for(const G in k)h(k[G].object),delete k[G];delete U[y.id]}}function E(){b(),r=!0,o!==i&&(o=i,c(o.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:v,disableUnusedAttributes:p}}function Y1(s,e,t){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function r(c,h,f){f!==0&&(s.drawArraysInstanced(n,c,h,f),t.update(h,n,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let g=0;for(let d=0;d<f;d++)g+=h[d];t.update(g,n,1)}function l(c,h,f,u){if(f===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<c.length;d++)r(c[d],h[d],u[d]);else{g.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x]*u[x];t.update(d,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function j1(s,e,t,n){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){return!(T!==Si&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const E=T===wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==ms&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==es&&!E)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),p=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=d>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:g,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:p,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:D,maxSamples:A}}function K1(s){const e=this;let t=null,n=0,i=!1,o=!1;const r=new to,a=new Rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const g=f.length!==0||u||n!==0||i;return i=u,n=f.length,g},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,g){const d=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,m=s.get(f);if(!i||d===null||d.length===0||o&&!v)o?h(null):c();else{const p=o?0:n,S=p*4;let _=m.clippingState||null;l.value=_,_=h(d,u,S,g);for(let D=0;D!==S;++D)_[D]=t[D];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,g,d){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,d!==!0||v===null){const m=g+x*4,p=u.matrixWorldInverse;a.getNormalMatrix(p),(v===null||v.length<m)&&(v=new Float32Array(m));for(let S=0,_=g;S!==x;++S,_+=4)r.copy(f[S]).applyMatrix4(p,a),r.normal.toArray(v,_),v[_+3]=r.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function Z1(s){let e=new WeakMap;function t(r,a){return a===nu?r.mapping=wr:a===iu&&(r.mapping=Tr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===nu||a===iu)if(e.has(r)){const l=e.get(r).texture;return t(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new B0(l.height);return c.fromEquirectangularTexture(s,r),e.set(r,c),r.addEventListener("dispose",i),t(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}class _c extends F0{constructor(e=-1,t=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const hr=4,Id=[.125,.215,.35,.446,.526,.582],Co=20,hh=new _c,Dd=new Ne;let uh=null,fh=0,dh=0,ph=!1;const Eo=(1+Math.sqrt(5))/2,nr=1/Eo,Nd=[new C(-Eo,nr,0),new C(Eo,nr,0),new C(-nr,0,Eo),new C(nr,0,Eo),new C(0,Eo,-nr),new C(0,Eo,nr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Iu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,fh,dh),this._renderer.xr.enabled=ph,e.scissorTest=!1,ul(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===wr||e.mapping===Tr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:pi,minFilter:pi,generateMipmaps:!1,type:wi,format:Si,colorSpace:hi,depthBuffer:!1},i=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J1(o)),this._blurMaterial=Q1(o,e,t)}return i}_compileMaterial(e){const t=new ve(this._lodPlanes[0],e);this._renderer.compile(t,hh)}_sceneToCubeUV(e,t,n,i){const a=new li(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Dd),h.toneMapping=ao,h.autoClear=!1;const g=new Ln({name:"PMREM.Background",side:$n,depthWrite:!1,depthTest:!1}),d=new ve(new Ht,g);let x=!1;const v=e.background;v?v.isColor&&(g.color.copy(v),e.background=null,x=!0):(g.color.copy(Dd),x=!0);for(let m=0;m<6;m++){const p=m%3;p===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):p===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const S=this._cubeSize;ul(i,p*S,m>2?S:0,S,S),h.setRenderTarget(i),x&&h.render(d,a),h.render(e,a)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=u,h.autoClear=f,e.background=v}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===wr||e.mapping===Tr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fd());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new ve(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;ul(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(r,hh)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Nd[(i-o-1)%Nd.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",o),this._halfBlur(r,e,n,n,i,"longitudinal",o)}_halfBlur(e,t,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new ve(this._lodPlanes[i],c),u=c.uniforms,g=this._sizeLods[n]-1,d=isFinite(o)?Math.PI/(2*g):2*Math.PI/(2*Co-1),x=o/d,v=isFinite(o)?1+Math.floor(h*x):Co;v>Co&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Co}`);const m=[];let p=0;for(let T=0;T<Co;++T){const E=T/x,b=Math.exp(-E*E/2);m.push(b),T===0?p+=b:T<v&&(p+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/p;u.envMap.value=e.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=d,u.mipInt.value=S-n;const _=this._sizeLods[i],D=3*_*(i>S-hr?i-S+hr:0),A=4*(this._cubeSize-_);ul(t,D,A,3*_,2*_),l.setRenderTarget(t),l.render(f,hh)}}function J1(s){const e=[],t=[],n=[];let i=s;const o=s-hr+1+Id.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);t.push(a);let l=1/a;r>s-hr?l=Id[r-s+hr-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],g=6,d=6,x=3,v=2,m=1,p=new Float32Array(x*d*g),S=new Float32Array(v*d*g),_=new Float32Array(m*d*g);for(let A=0;A<g;A++){const T=A%3*2/3-1,E=A>2?0:-1,b=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];p.set(b,x*d*A),S.set(u,v*d*A);const y=[A,A,A,A,A,A];_.set(y,m*d*A)}const D=new qt;D.setAttribute("position",new Nt(p,x)),D.setAttribute("uv",new Nt(S,v)),D.setAttribute("faceIndex",new Nt(_,m)),e.push(D),i>hr&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ud(s,e,t){const n=new mi(s,e,t);return n.texture.mapping=vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ul(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Q1(s,e,t){const n=new Float32Array(Co),i=new C(0,1,0);return new Jt({name:"SphericalGaussianBlur",defines:{n:Co,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ff(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Fd(){return new Jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ff(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function zd(){return new Jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function ff(){return`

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
	`}function e_(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===nu||l===iu,h=l===wr||l===Tr;if(c||h){let f=e.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new Iu(s)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const g=a.image;return c&&g&&g.height>0||h&&g&&i(g)?(t===null&&(t=new Iu(s)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function t_(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&aa("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function n_(s,e,t,n){const i={},o=new WeakMap;function r(f){const u=f.target;u.index!==null&&e.remove(u.index);for(const d in u.attributes)e.remove(u.attributes[d]);for(const d in u.morphAttributes){const x=u.morphAttributes[d];for(let v=0,m=x.length;v<m;v++)e.remove(x[v])}u.removeEventListener("dispose",r),delete i[u.id];const g=o.get(u);g&&(e.remove(g),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(f,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,t.memory.geometries++),u}function l(f){const u=f.attributes;for(const d in u)e.update(u[d],s.ARRAY_BUFFER);const g=f.morphAttributes;for(const d in g){const x=g[d];for(let v=0,m=x.length;v<m;v++)e.update(x[v],s.ARRAY_BUFFER)}}function c(f){const u=[],g=f.index,d=f.attributes.position;let x=0;if(g!==null){const p=g.array;x=g.version;for(let S=0,_=p.length;S<_;S+=3){const D=p[S+0],A=p[S+1],T=p[S+2];u.push(D,A,A,T,T,D)}}else if(d!==void 0){const p=d.array;x=d.version;for(let S=0,_=p.length/3-1;S<_;S+=3){const D=S+0,A=S+1,T=S+2;u.push(D,A,A,T,T,D)}}else return;const v=new(C0(u)?N0:D0)(u,1);v.version=x;const m=o.get(f);m&&e.remove(m),o.set(f,v)}function h(f){const u=o.get(f);if(u){const g=f.index;g!==null&&u.version<g.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function i_(s,e,t){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,g){s.drawElements(n,g,o,u*r),t.update(g,n,1)}function c(u,g,d){d!==0&&(s.drawElementsInstanced(n,g,o,u*r,d),t.update(g,n,d))}function h(u,g,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,u,0,d);let v=0;for(let m=0;m<d;m++)v+=g[m];t.update(v,n,1)}function f(u,g,d,x){if(d===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<u.length;m++)c(u[m]/r,g[m],x[m]);else{v.multiDrawElementsInstancedWEBGL(n,g,0,o,u,0,x,0,d);let m=0;for(let p=0;p<d;p++)m+=g[p]*x[p];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function s_(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case s.TRIANGLES:t.triangles+=a*(o/3);break;case s.LINES:t.lines+=a*(o/2);break;case s.LINE_STRIP:t.lines+=a*(o-1);break;case s.LINE_LOOP:t.lines+=a*o;break;case s.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function o_(s,e,t){const n=new WeakMap,i=new Xt;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],p=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),d===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,D=1;_>e.maxTextureSize&&(D=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const A=new Float32Array(_*D*4*f),T=new L0(A,_,D,f);T.type=es,T.needsUpdate=!0;const E=S*4;for(let y=0;y<f;y++){const I=v[y],U=m[y],k=p[y],G=_*D*4*y;for(let O=0;O<I.count;O++){const N=O*E;g===!0&&(i.fromBufferAttribute(I,O),A[G+N+0]=i.x,A[G+N+1]=i.y,A[G+N+2]=i.z,A[G+N+3]=0),d===!0&&(i.fromBufferAttribute(U,O),A[G+N+4]=i.x,A[G+N+5]=i.y,A[G+N+6]=i.z,A[G+N+7]=0),x===!0&&(i.fromBufferAttribute(k,O),A[G+N+8]=i.x,A[G+N+9]=i.y,A[G+N+10]=i.z,A[G+N+11]=k.itemSize===4?i.w:1)}}u={count:f,texture:T,size:new we(_,D)},n.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];const d=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",d),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function r_(s,e,t,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,f=e.get(l,h);if(i.get(f)!==c&&(e.update(f),i.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return f}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:r}}class df extends In{constructor(e,t,n,i,o,r,a,l,c,h=mr){if(h!==mr&&h!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===mr&&(n=Uo),n===void 0&&h===zo&&(n=Fo),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Yn,this.minFilter=l!==void 0?l:Yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const H0=new In,Od=new df(1,1),V0=new L0,G0=new jg,W0=new O0,Bd=[],kd=[],Hd=new Float32Array(16),Vd=new Float32Array(9),Gd=new Float32Array(4);function Ur(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let o=Bd[i];if(o===void 0&&(o=new Float32Array(i),Bd[i]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,s[r].toArray(o,a)}return o}function Dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Mc(s,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function a_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function l_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2fv(this.addr,e),Nn(t,e)}}function c_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;s.uniform3fv(this.addr,e),Nn(t,e)}}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4fv(this.addr,e),Nn(t,e)}}function u_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;Gd.set(n),s.uniformMatrix2fv(this.addr,!1,Gd),Nn(t,n)}}function f_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;Vd.set(n),s.uniformMatrix3fv(this.addr,!1,Vd),Nn(t,n)}}function d_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,n))return;Hd.set(n),s.uniformMatrix4fv(this.addr,!1,Hd),Nn(t,n)}}function p_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function m_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2iv(this.addr,e),Nn(t,e)}}function g_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3iv(this.addr,e),Nn(t,e)}}function v_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4iv(this.addr,e),Nn(t,e)}}function x_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function __(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2uiv(this.addr,e),Nn(t,e)}}function M_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3uiv(this.addr,e),Nn(t,e)}}function y_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4uiv(this.addr,e),Nn(t,e)}}function S_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Od.compareFunction=R0,o=Od):o=H0,t.setTexture2D(e||o,i)}function b_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||G0,i)}function w_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||W0,i)}function T_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||V0,i)}function E_(s){switch(s){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return v_;case 5125:return x_;case 36294:return __;case 36295:return M_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return T_}}function A_(s,e){s.uniform1fv(this.addr,e)}function R_(s,e){const t=Ur(e,this.size,2);s.uniform2fv(this.addr,t)}function C_(s,e){const t=Ur(e,this.size,3);s.uniform3fv(this.addr,t)}function P_(s,e){const t=Ur(e,this.size,4);s.uniform4fv(this.addr,t)}function L_(s,e){const t=Ur(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function I_(s,e){const t=Ur(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function D_(s,e){const t=Ur(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function N_(s,e){s.uniform1iv(this.addr,e)}function U_(s,e){s.uniform2iv(this.addr,e)}function F_(s,e){s.uniform3iv(this.addr,e)}function z_(s,e){s.uniform4iv(this.addr,e)}function O_(s,e){s.uniform1uiv(this.addr,e)}function B_(s,e){s.uniform2uiv(this.addr,e)}function k_(s,e){s.uniform3uiv(this.addr,e)}function H_(s,e){s.uniform4uiv(this.addr,e)}function V_(s,e,t){const n=this.cache,i=e.length,o=Mc(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==i;++r)t.setTexture2D(e[r]||H0,o[r])}function G_(s,e,t){const n=this.cache,i=e.length,o=Mc(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==i;++r)t.setTexture3D(e[r]||G0,o[r])}function W_(s,e,t){const n=this.cache,i=e.length,o=Mc(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==i;++r)t.setTextureCube(e[r]||W0,o[r])}function X_(s,e,t){const n=this.cache,i=e.length,o=Mc(t,i);Dn(n,o)||(s.uniform1iv(this.addr,o),Nn(n,o));for(let r=0;r!==i;++r)t.setTexture2DArray(e[r]||V0,o[r])}function q_(s){switch(s){case 5126:return A_;case 35664:return R_;case 35665:return C_;case 35666:return P_;case 35674:return L_;case 35675:return I_;case 35676:return D_;case 5124:case 35670:return N_;case 35667:case 35671:return U_;case 35668:case 35672:return F_;case 35669:case 35673:return z_;case 5125:return O_;case 36294:return B_;case 36295:return k_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return V_;case 35679:case 36299:case 36307:return G_;case 35680:case 36300:case 36308:case 36293:return W_;case 36289:case 36303:case 36311:case 36292:return X_}}class $_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E_(t.type)}}class Y_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=q_(t.type)}}class j_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(e,t[a.id],n)}}}const mh=/(\w+)(\])?(\[|\.)?/g;function Wd(s,e){s.seq.push(e),s.map[e.id]=e}function K_(s,e,t){const n=s.name,i=n.length;for(mh.lastIndex=0;;){const o=mh.exec(n),r=mh.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Wd(t,c===void 0?new $_(a,s,e):new Y_(a,s,e));break}else{let f=t.map[a];f===void 0&&(f=new j_(a),Wd(t,f)),t=f}}}class Yl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=e.getActiveUniform(t,i),r=e.getUniformLocation(t,o.name);K_(o,r,this)}}setValue(e,t,n,i){const o=this.map[t];o!==void 0&&o.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let o=0,r=t.length;o!==r;++o){const a=t[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,o=e.length;i!==o;++i){const r=e[i];r.id in t&&n.push(r)}return n}}function Xd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Z_=37297;let J_=0;function Q_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const qd=new Rt;function eM(s){Ft._getMatrix(qd,Ft.workingColorSpace,s);const e=`mat3( ${qd.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(s)){case xc:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function $d(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+i+`

`+Q_(s.getShaderSource(e),r)}else return i}function tM(s,e){const t=eM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function nM(s,e){let t;switch(e){case u0:t="Linear";break;case f0:t="Reinhard";break;case d0:t="Cineon";break;case Qu:t="ACESFilmic";break;case p0:t="AgX";break;case m0:t="Neutral";break;case ug:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const fl=new C;function iM(){Ft.getLuminanceCoefficients(fl);const s=fl.x.toFixed(4),e=fl.y.toFixed(4),t=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function oM(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function rM(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(e,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:s.getAttribLocation(e,r),locationSize:a}}return t}function la(s){return s!==""}function Yd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(s){return s.replace(aM,cM)}const lM=new Map;function cM(s,e){let t=Lt[e];if(t===void 0){const n=lM.get(e);if(n!==void 0)t=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Du(t)}const hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(s){return s.replace(hM,uM)}function uM(s,e,t,n){let i="";for(let o=parseInt(e);o<parseInt(t);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Zd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function fM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===a0?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===l0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Is&&(e="SHADOWMAP_TYPE_VSM"),e}function dM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case wr:case Tr:e="ENVMAP_TYPE_CUBE";break;case vc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function pM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Tr:e="ENVMAP_MODE_REFRACTION";break}return e}function mM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case h0:e="ENVMAP_BLENDING_MULTIPLY";break;case cg:e="ENVMAP_BLENDING_MIX";break;case hg:e="ENVMAP_BLENDING_ADD";break}return e}function gM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function vM(s,e,t,n){const i=s.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const l=fM(t),c=dM(t),h=pM(t),f=mM(t),u=gM(t),g=sM(t),d=oM(o),x=i.createProgram();let v,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(la).join(`
`),m.length>0&&(m+=`
`)):(v=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),m=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ao?"#define TONE_MAPPING":"",t.toneMapping!==ao?Lt.tonemapping_pars_fragment:"",t.toneMapping!==ao?nM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,tM("linearToOutputTexel",t.outputColorSpace),iM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),r=Du(r),r=Yd(r,t),r=jd(r,t),a=Du(a),a=Yd(a,t),a=jd(a,t),r=Kd(r),a=Kd(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=p+v+r,_=p+m+a,D=Xd(i,i.VERTEX_SHADER,S),A=Xd(i,i.FRAGMENT_SHADER,_);i.attachShader(x,D),i.attachShader(x,A),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(I){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(D).trim(),G=i.getShaderInfoLog(A).trim();let O=!0,N=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(O=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,D,A);else{const H=$d(i,D,"vertex"),z=$d(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+H+`
`+z)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||G==="")&&(N=!1);N&&(I.diagnostics={runnable:O,programLog:U,vertexShader:{log:k,prefix:v},fragmentShader:{log:G,prefix:m}})}i.deleteShader(D),i.deleteShader(A),E=new Yl(i,x),b=rM(i,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,Z_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=A,this}let xM=0;class _M{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new MM(e),t.set(e,n)),n}}class MM{constructor(e){this.id=xM++,this.code=e,this.usedTimes=0}}function yM(s,e,t,n,i,o,r){const a=new hf,l=new _M,c=new Set,h=[],f=i.logarithmicDepthBuffer,u=i.vertexTextures;let g=i.precision;const d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,y,I,U,k){const G=U.fog,O=k.geometry,N=b.isMeshStandardMaterial?U.environment:null,H=(b.isMeshStandardMaterial?t:e).get(b.envMap||N),z=H&&H.mapping===vc?H.image.height:null,Q=d[b.type];b.precision!==null&&(g=i.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ee=V!==void 0?V.length:0;let ye=0;O.morphAttributes.position!==void 0&&(ye=1),O.morphAttributes.normal!==void 0&&(ye=2),O.morphAttributes.color!==void 0&&(ye=3);let W,F,ie,ce;if(Q){const be=hs[Q];W=be.vertexShader,F=be.fragmentShader}else W=b.vertexShader,F=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),ce=l.getFragmentShaderID(b);const q=s.getRenderTarget(),re=s.state.buffers.depth.getReversed(),Pe=k.isInstancedMesh===!0,Fe=k.isBatchedMesh===!0,at=!!b.map,Me=!!b.matcap,Z=!!H,R=!!b.aoMap,ae=!!b.lightMap,ne=!!b.bumpMap,se=!!b.normalMap,le=!!b.displacementMap,Le=!!b.emissiveMap,_e=!!b.metalnessMap,P=!!b.roughnessMap,w=b.anisotropy>0,j=b.clearcoat>0,he=b.dispersion>0,fe=b.iridescence>0,me=b.sheen>0,Ie=b.transmission>0,Te=w&&!!b.anisotropyMap,De=j&&!!b.clearcoatMap,st=j&&!!b.clearcoatNormalMap,Ee=j&&!!b.clearcoatRoughnessMap,He=fe&&!!b.iridescenceMap,Be=fe&&!!b.iridescenceThicknessMap,et=me&&!!b.sheenColorMap,Ze=me&&!!b.sheenRoughnessMap,xt=!!b.specularMap,mt=!!b.specularColorMap,wt=!!b.specularIntensityMap,Y=Ie&&!!b.transmissionMap,Ve=Ie&&!!b.thicknessMap,xe=!!b.gradientMap,Ae=!!b.alphaMap,$e=b.alphaTest>0,Xe=!!b.alphaHash,K=!!b.extensions;let Se=ao;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Se=s.toneMapping);const Ge={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:F,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:ce,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:Fe,batchingColor:Fe&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:q===null?s.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:hi,alphaToCoverage:!!b.alphaToCoverage,map:at,matcap:Me,envMap:Z,envMapMode:Z&&H.mapping,envMapCubeUVHeight:z,aoMap:R,lightMap:ae,bumpMap:ne,normalMap:se,displacementMap:u&&le,emissiveMap:Le,normalMapObjectSpace:se&&b.normalMapType===vg,normalMapTangentSpace:se&&b.normalMapType===lf,metalnessMap:_e,roughnessMap:P,anisotropy:w,anisotropyMap:Te,clearcoat:j,clearcoatMap:De,clearcoatNormalMap:st,clearcoatRoughnessMap:Ee,dispersion:he,iridescence:fe,iridescenceMap:He,iridescenceThicknessMap:Be,sheen:me,sheenColorMap:et,sheenRoughnessMap:Ze,specularMap:xt,specularColorMap:mt,specularIntensityMap:wt,transmission:Ie,transmissionMap:Y,thicknessMap:Ve,gradientMap:xe,opaque:b.transparent===!1&&b.blending===Lo&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:$e,alphaHash:Xe,combine:b.combine,mapUv:at&&x(b.map.channel),aoMapUv:R&&x(b.aoMap.channel),lightMapUv:ae&&x(b.lightMap.channel),bumpMapUv:ne&&x(b.bumpMap.channel),normalMapUv:se&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:Le&&x(b.emissiveMap.channel),metalnessMapUv:_e&&x(b.metalnessMap.channel),roughnessMapUv:P&&x(b.roughnessMap.channel),anisotropyMapUv:Te&&x(b.anisotropyMap.channel),clearcoatMapUv:De&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:et&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(b.sheenRoughnessMap.channel),specularMapUv:xt&&x(b.specularMap.channel),specularColorMapUv:mt&&x(b.specularColorMap.channel),specularIntensityMapUv:wt&&x(b.specularIntensityMap.channel),transmissionMapUv:Y&&x(b.transmissionMap.channel),thicknessMapUv:Ve&&x(b.thicknessMap.channel),alphaMapUv:Ae&&x(b.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(se||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(at||Ae),fog:!!G,useFog:b.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:re,skinning:k.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ye,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:at&&b.map.isVideoTexture===!0&&Ft.getTransfer(b.map.colorSpace)===en,decodeVideoTextureEmissive:Le&&b.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(b.emissiveMap.colorSpace)===en,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_n,flipSided:b.side===$n,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:K&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(K&&b.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function m(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)y.push(I),y.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(p(y,b),S(y,b),y.push(s.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function p(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function S(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const y=d[b.type];let I;if(y){const U=hs[y];I=Qi.clone(U.uniforms)}else I=b.uniforms;return I}function D(b,y){let I;for(let U=0,k=h.length;U<k;U++){const G=h[U];if(G.cacheKey===y){I=G,++I.usedTimes;break}}return I===void 0&&(I=new vM(s,y,b,o),h.push(I)),I}function A(b){if(--b.usedTimes===0){const y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function E(){l.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:_,acquireProgram:D,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:E}}function SM(){let s=new WeakMap;function e(r){return s.has(r)}function t(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:o}}function bM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Jd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Qd(){const s=[];let e=0;const t=[],n=[],i=[];function o(){e=0,t.length=0,n.length=0,i.length=0}function r(f,u,g,d,x,v){let m=s[e];return m===void 0?(m={id:f.id,object:f,geometry:u,material:g,groupOrder:d,renderOrder:f.renderOrder,z:x,group:v},s[e]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=g,m.groupOrder=d,m.renderOrder=f.renderOrder,m.z=x,m.group=v),e++,m}function a(f,u,g,d,x,v){const m=r(f,u,g,d,x,v);g.transmission>0?n.push(m):g.transparent===!0?i.push(m):t.push(m)}function l(f,u,g,d,x,v){const m=r(f,u,g,d,x,v);g.transmission>0?n.unshift(m):g.transparent===!0?i.unshift(m):t.unshift(m)}function c(f,u){t.length>1&&t.sort(f||bM),n.length>1&&n.sort(u||Jd),i.length>1&&i.sort(u||Jd)}function h(){for(let f=e,u=s.length;f<u;f++){const g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function wM(){let s=new WeakMap;function e(n,i){const o=s.get(n);let r;return o===void 0?(r=new Qd,s.set(n,[r])):i>=o.length?(r=new Qd,o.push(r)):r=o[i],r}function t(){s=new WeakMap}return{get:e,dispose:t}}function TM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new Ne};break;case"SpotLight":t={position:new C,direction:new C,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function EM(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let AM=0;function RM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function CM(s){const e=new TM,t=EM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const i=new C,o=new dt,r=new dt;function a(c){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let g=0,d=0,x=0,v=0,m=0,p=0,S=0,_=0,D=0,A=0,T=0;c.sort(RM);for(let b=0,y=c.length;b<y;b++){const I=c[b],U=I.color,k=I.intensity,G=I.distance,O=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(I.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(I.sh.coefficients[N],k);T++}else if(I.isDirectionalLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const H=I.shadow,z=t.get(I);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=I.shadow.matrix,p++}n.directional[g]=N,g++}else if(I.isSpotLight){const N=e.get(I);N.position.setFromMatrixPosition(I.matrixWorld),N.color.copy(U).multiplyScalar(k),N.distance=G,N.coneCos=Math.cos(I.angle),N.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),N.decay=I.decay,n.spot[x]=N;const H=I.shadow;if(I.map&&(n.spotLightMap[D]=I.map,D++,H.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[x]=H.matrix,I.castShadow){const z=t.get(I);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,_++}x++}else if(I.isRectAreaLight){const N=e.get(I);N.color.copy(U).multiplyScalar(k),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),n.rectArea[v]=N,v++}else if(I.isPointLight){const N=e.get(I);if(N.color.copy(I.color).multiplyScalar(I.intensity),N.distance=I.distance,N.decay=I.decay,I.castShadow){const H=I.shadow,z=t.get(I);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=O,n.pointShadowMatrix[d]=I.shadow.matrix,S++}n.point[d]=N,d++}else if(I.isHemisphereLight){const N=e.get(I);N.skyColor.copy(I.color).multiplyScalar(k),N.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[m]=N,m++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==g||E.pointLength!==d||E.spotLength!==x||E.rectAreaLength!==v||E.hemiLength!==m||E.numDirectionalShadows!==p||E.numPointShadows!==S||E.numSpotShadows!==_||E.numSpotMaps!==D||E.numLightProbes!==T)&&(n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=p,n.directionalShadowMap.length=p,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=p,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=_+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.directionalLength=g,E.pointLength=d,E.spotLength=x,E.rectAreaLength=v,E.hemiLength=m,E.numDirectionalShadows=p,E.numPointShadows=S,E.numSpotShadows=_,E.numSpotMaps=D,E.numLightProbes=T,n.version=AM++)}function l(c,h){let f=0,u=0,g=0,d=0,x=0;const v=h.matrixWorldInverse;for(let m=0,p=c.length;m<p;m++){const S=c[m];if(S.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),f++}else if(S.isSpotLight){const _=n.spot[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(v),g++}else if(S.isRectAreaLight){const _=n.rectArea[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(v),r.identity(),o.copy(S.matrixWorld),o.premultiply(v),r.extractRotation(o),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),d++}else if(S.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(v),u++}else if(S.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function ep(s){const e=new CM(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function o(h){t.push(h)}function r(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function PM(s){let e=new WeakMap;function t(i,o=0){const r=e.get(i);let a;return r===void 0?(a=new ep(s),e.set(i,[a])):o>=r.length?(a=new ep(s),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class LM extends zi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class IM extends zi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NM=`uniform sampler2D shadow_pass;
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
}`;function UM(s,e,t){let n=new uf;const i=new we,o=new we,r=new Xt,a=new LM({depthPacking:gg}),l=new IM,c={},h=t.maxTextureSize,f={[Gs]:$n,[$n]:Gs,[_n]:_n},u=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:DM,fragmentShader:NM}),g=u.clone();g.defines.HORIZONTAL_PASS=1;const d=new qt;d.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ve(d,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=a0;let m=this.type;this.render=function(A,T,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const b=s.getRenderTarget(),y=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(qn),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=m!==Is&&this.type===Is,G=m===Is&&this.type!==Is;for(let O=0,N=A.length;O<N;O++){const H=A[O],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);const Q=z.getFrameExtents();if(i.multiply(Q),o.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/Q.x),i.x=o.x*Q.x,z.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/Q.y),i.y=o.y*Q.y,z.mapSize.y=o.y)),z.map===null||k===!0||G===!0){const ee=this.type!==Is?{minFilter:Yn,magFilter:Yn}:{};z.map!==null&&z.map.dispose(),z.map=new mi(i.x,i.y,ee),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();const V=z.getViewportCount();for(let ee=0;ee<V;ee++){const ye=z.getViewport(ee);r.set(o.x*ye.x,o.y*ye.y,o.x*ye.z,o.y*ye.w),U.viewport(r),z.updateMatrices(H,ee),n=z.getFrustum(),_(T,E,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===Is&&p(z,E),z.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(b,y,I)};function p(A,T){const E=e.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new mi(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(T,null,E,u,x,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value=A.mapSize,g.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(T,null,E,g,x,null)}function S(A,T,E,b){let y=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)y=I;else if(y=E.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const U=y.uuid,k=T.uuid;let G=c[U];G===void 0&&(G={},c[U]=G);let O=G[k];O===void 0&&(O=y.clone(),G[k]=O,T.addEventListener("dispose",D)),y=O}if(y.visible=T.visible,y.wireframe=T.wireframe,b===Is?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:f[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const U=s.properties.get(y);U.light=E}return y}function _(A,T,E,b,y){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Is)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const k=e.update(A),G=A.material;if(Array.isArray(G)){const O=k.groups;for(let N=0,H=O.length;N<H;N++){const z=O[N],Q=G[z.materialIndex];if(Q&&Q.visible){const V=S(A,Q,b,y);A.onBeforeShadow(s,A,T,E,k,V,z),s.renderBufferDirect(E,null,k,V,A,z),A.onAfterShadow(s,A,T,E,k,V,z)}}}else if(G.visible){const O=S(A,G,b,y);A.onBeforeShadow(s,A,T,E,k,O,null),s.renderBufferDirect(E,null,k,O,A,null),A.onAfterShadow(s,A,T,E,k,O,null)}}const U=A.children;for(let k=0,G=U.length;k<G;k++)_(U[k],T,E,b,y)}function D(A){A.target.removeEventListener("dispose",D);for(const E in c){const b=c[E],y=A.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const FM={[jh]:Kh,[Zh]:eu,[Jh]:tu,[br]:Qh,[Kh]:jh,[eu]:Zh,[tu]:Jh,[Qh]:br};function zM(s,e){function t(){let Y=!1;const Ve=new Xt;let xe=null;const Ae=new Xt(0,0,0,0);return{setMask:function($e){xe!==$e&&!Y&&(s.colorMask($e,$e,$e,$e),xe=$e)},setLocked:function($e){Y=$e},setClear:function($e,Xe,K,Se,Ge){Ge===!0&&($e*=Se,Xe*=Se,K*=Se),Ve.set($e,Xe,K,Se),Ae.equals(Ve)===!1&&(s.clearColor($e,Xe,K,Se),Ae.copy(Ve))},reset:function(){Y=!1,xe=null,Ae.set(-1,0,0,0)}}}function n(){let Y=!1,Ve=!1,xe=null,Ae=null,$e=null;return{setReversed:function(Xe){if(Ve!==Xe){const K=e.get("EXT_clip_control");Ve?K.clipControlEXT(K.LOWER_LEFT_EXT,K.ZERO_TO_ONE_EXT):K.clipControlEXT(K.LOWER_LEFT_EXT,K.NEGATIVE_ONE_TO_ONE_EXT);const Se=$e;$e=null,this.setClear(Se)}Ve=Xe},getReversed:function(){return Ve},setTest:function(Xe){Xe?q(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(Xe){xe!==Xe&&!Y&&(s.depthMask(Xe),xe=Xe)},setFunc:function(Xe){if(Ve&&(Xe=FM[Xe]),Ae!==Xe){switch(Xe){case jh:s.depthFunc(s.NEVER);break;case Kh:s.depthFunc(s.ALWAYS);break;case Zh:s.depthFunc(s.LESS);break;case br:s.depthFunc(s.LEQUAL);break;case Jh:s.depthFunc(s.EQUAL);break;case Qh:s.depthFunc(s.GEQUAL);break;case eu:s.depthFunc(s.GREATER);break;case tu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=Xe}},setLocked:function(Xe){Y=Xe},setClear:function(Xe){$e!==Xe&&(Ve&&(Xe=1-Xe),s.clearDepth(Xe),$e=Xe)},reset:function(){Y=!1,xe=null,Ae=null,$e=null,Ve=!1}}}function i(){let Y=!1,Ve=null,xe=null,Ae=null,$e=null,Xe=null,K=null,Se=null,Ge=null;return{setTest:function(be){Y||(be?q(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(be){Ve!==be&&!Y&&(s.stencilMask(be),Ve=be)},setFunc:function(be,We,nt){(xe!==be||Ae!==We||$e!==nt)&&(s.stencilFunc(be,We,nt),xe=be,Ae=We,$e=nt)},setOp:function(be,We,nt){(Xe!==be||K!==We||Se!==nt)&&(s.stencilOp(be,We,nt),Xe=be,K=We,Se=nt)},setLocked:function(be){Y=be},setClear:function(be){Ge!==be&&(s.clearStencil(be),Ge=be)},reset:function(){Y=!1,Ve=null,xe=null,Ae=null,$e=null,Xe=null,K=null,Se=null,Ge=null}}}const o=new t,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},f={},u=new WeakMap,g=[],d=null,x=!1,v=null,m=null,p=null,S=null,_=null,D=null,A=null,T=new Ne(0,0,0),E=0,b=!1,y=null,I=null,U=null,k=null,G=null;const O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,H=0;const z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=H>=2);let Q=null,V={};const ee=s.getParameter(s.SCISSOR_BOX),ye=s.getParameter(s.VIEWPORT),W=new Xt().fromArray(ee),F=new Xt().fromArray(ye);function ie(Y,Ve,xe,Ae){const $e=new Uint8Array(4),Xe=s.createTexture();s.bindTexture(Y,Xe),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let K=0;K<xe;K++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Ve,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,$e):s.texImage2D(Ve+K,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,$e);return Xe}const ce={};ce[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),q(s.DEPTH_TEST),r.setFunc(br),ne(!1),se(nd),q(s.CULL_FACE),R(qn);function q(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function re(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function Pe(Y,Ve){return f[Y]!==Ve?(s.bindFramebuffer(Y,Ve),f[Y]=Ve,Y===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Ve),Y===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Ve),!0):!1}function Fe(Y,Ve){let xe=g,Ae=!1;if(Y){xe=u.get(Ve),xe===void 0&&(xe=[],u.set(Ve,xe));const $e=Y.textures;if(xe.length!==$e.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let Xe=0,K=$e.length;Xe<K;Xe++)xe[Xe]=s.COLOR_ATTACHMENT0+Xe;xe.length=$e.length,Ae=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(xe)}function at(Y){return d!==Y?(s.useProgram(Y),d=Y,!0):!1}const Me={[Zi]:s.FUNC_ADD,[jm]:s.FUNC_SUBTRACT,[Km]:s.FUNC_REVERSE_SUBTRACT};Me[Zm]=s.MIN,Me[Jm]=s.MAX;const Z={[oa]:s.ZERO,[Qm]:s.ONE,[eg]:s.SRC_COLOR,[Xh]:s.SRC_ALPHA,[sg]:s.SRC_ALPHA_SATURATE,[Yh]:s.DST_COLOR,[$h]:s.DST_ALPHA,[tg]:s.ONE_MINUS_SRC_COLOR,[qh]:s.ONE_MINUS_SRC_ALPHA,[ig]:s.ONE_MINUS_DST_COLOR,[ng]:s.ONE_MINUS_DST_ALPHA,[og]:s.CONSTANT_COLOR,[rg]:s.ONE_MINUS_CONSTANT_COLOR,[ag]:s.CONSTANT_ALPHA,[lg]:s.ONE_MINUS_CONSTANT_ALPHA};function R(Y,Ve,xe,Ae,$e,Xe,K,Se,Ge,be){if(Y===qn){x===!0&&(re(s.BLEND),x=!1);return}if(x===!1&&(q(s.BLEND),x=!0),Y!==c0){if(Y!==v||be!==b){if((m!==Zi||_!==Zi)&&(s.blendEquation(s.FUNC_ADD),m=Zi,_=Zi),be)switch(Y){case Lo:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFunc(s.ONE,s.ONE);break;case id:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sd:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Lo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case id:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sd:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}p=null,S=null,D=null,A=null,T.set(0,0,0),E=0,v=Y,b=be}return}$e=$e||Ve,Xe=Xe||xe,K=K||Ae,(Ve!==m||$e!==_)&&(s.blendEquationSeparate(Me[Ve],Me[$e]),m=Ve,_=$e),(xe!==p||Ae!==S||Xe!==D||K!==A)&&(s.blendFuncSeparate(Z[xe],Z[Ae],Z[Xe],Z[K]),p=xe,S=Ae,D=Xe,A=K),(Se.equals(T)===!1||Ge!==E)&&(s.blendColor(Se.r,Se.g,Se.b,Ge),T.copy(Se),E=Ge),v=Y,b=!1}function ae(Y,Ve){Y.side===_n?re(s.CULL_FACE):q(s.CULL_FACE);let xe=Y.side===$n;Ve&&(xe=!xe),ne(xe),Y.blending===Lo&&Y.transparent===!1?R(qn):R(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),o.setMask(Y.colorWrite);const Ae=Y.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Le(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(Y){y!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),y=Y)}function se(Y){Y!==$m?(q(s.CULL_FACE),Y!==I&&(Y===nd?s.cullFace(s.BACK):Y===Ym?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),I=Y}function le(Y){Y!==U&&(N&&s.lineWidth(Y),U=Y)}function Le(Y,Ve,xe){Y?(q(s.POLYGON_OFFSET_FILL),(k!==Ve||G!==xe)&&(s.polygonOffset(Ve,xe),k=Ve,G=xe)):re(s.POLYGON_OFFSET_FILL)}function _e(Y){Y?q(s.SCISSOR_TEST):re(s.SCISSOR_TEST)}function P(Y){Y===void 0&&(Y=s.TEXTURE0+O-1),Q!==Y&&(s.activeTexture(Y),Q=Y)}function w(Y,Ve,xe){xe===void 0&&(Q===null?xe=s.TEXTURE0+O-1:xe=Q);let Ae=V[xe];Ae===void 0&&(Ae={type:void 0,texture:void 0},V[xe]=Ae),(Ae.type!==Y||Ae.texture!==Ve)&&(Q!==xe&&(s.activeTexture(xe),Q=xe),s.bindTexture(Y,Ve||ce[Y]),Ae.type=Y,Ae.texture=Ve)}function j(){const Y=V[Q];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function he(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ie(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function De(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ee(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Be(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function et(Y){W.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),W.copy(Y))}function Ze(Y){F.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),F.copy(Y))}function xt(Y,Ve){let xe=c.get(Ve);xe===void 0&&(xe=new WeakMap,c.set(Ve,xe));let Ae=xe.get(Y);Ae===void 0&&(Ae=s.getUniformBlockIndex(Ve,Y.name),xe.set(Y,Ae))}function mt(Y,Ve){const Ae=c.get(Ve).get(Y);l.get(Ve)!==Ae&&(s.uniformBlockBinding(Ve,Ae,Y.__bindingPointIndex),l.set(Ve,Ae))}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Q=null,V={},f={},u=new WeakMap,g=[],d=null,x=!1,v=null,m=null,p=null,S=null,_=null,D=null,A=null,T=new Ne(0,0,0),E=0,b=!1,y=null,I=null,U=null,k=null,G=null,W.set(0,0,s.canvas.width,s.canvas.height),F.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:q,disable:re,bindFramebuffer:Pe,drawBuffers:Fe,useProgram:at,setBlending:R,setMaterial:ae,setFlipSided:ne,setCullFace:se,setLineWidth:le,setPolygonOffset:Le,setScissorTest:_e,activeTexture:P,bindTexture:w,unbindTexture:j,compressedTexImage2D:he,compressedTexImage3D:fe,texImage2D:He,texImage3D:Be,updateUBOMapping:xt,uniformBlockBinding:mt,texStorage2D:st,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:Ie,compressedTexSubImage2D:Te,compressedTexSubImage3D:De,scissor:et,viewport:Ze,reset:wt}}function tp(s,e,t,n){const i=OM(n);switch(t){case y0:return s*e;case b0:return s*e;case w0:return s*e*2;case sf:return s*e/i.components*i.byteLength;case of:return s*e/i.components*i.byteLength;case T0:return s*e*2/i.components*i.byteLength;case rf:return s*e*2/i.components*i.byteLength;case S0:return s*e*3/i.components*i.byteLength;case Si:return s*e*4/i.components*i.byteLength;case af:return s*e*4/i.components*i.byteLength;case Gl:case Wl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Xl:case ql:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ou:case au:return Math.max(s,16)*Math.max(e,8)/4;case su:case ru:return Math.max(s,8)*Math.max(e,8)/2;case lu:case cu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case du:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case pu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case mu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case gu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case _u:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case yu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bu:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $l:case Tu:case Eu:return Math.ceil(s/4)*Math.ceil(e/4)*16;case E0:case Au:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Ru:case Cu:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function OM(s){switch(s){case ms:case x0:return{byteLength:1,components:1};case Ta:case _0:case wi:return{byteLength:2,components:1};case tf:case nf:return{byteLength:2,components:4};case Uo:case ef:case es:return{byteLength:4,components:1};case M0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function BM(s,e,t,n,i,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new we,h=new WeakMap;let f;const u=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,w){return g?new OffscreenCanvas(P,w):Ra("canvas")}function x(P,w,j){let he=1;const fe=_e(P);if((fe.width>j||fe.height>j)&&(he=j/Math.max(fe.width,fe.height)),he<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const me=Math.floor(he*fe.width),Ie=Math.floor(he*fe.height);f===void 0&&(f=d(me,Ie));const Te=w?d(me,Ie):f;return Te.width=me,Te.height=Ie,Te.getContext("2d").drawImage(P,0,0,me,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+me+"x"+Ie+")."),Te}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function v(P){return P.generateMipmaps}function m(P){s.generateMipmap(P)}function p(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,w,j,he,fe=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me=w;if(w===s.RED&&(j===s.FLOAT&&(me=s.R32F),j===s.HALF_FLOAT&&(me=s.R16F),j===s.UNSIGNED_BYTE&&(me=s.R8)),w===s.RED_INTEGER&&(j===s.UNSIGNED_BYTE&&(me=s.R8UI),j===s.UNSIGNED_SHORT&&(me=s.R16UI),j===s.UNSIGNED_INT&&(me=s.R32UI),j===s.BYTE&&(me=s.R8I),j===s.SHORT&&(me=s.R16I),j===s.INT&&(me=s.R32I)),w===s.RG&&(j===s.FLOAT&&(me=s.RG32F),j===s.HALF_FLOAT&&(me=s.RG16F),j===s.UNSIGNED_BYTE&&(me=s.RG8)),w===s.RG_INTEGER&&(j===s.UNSIGNED_BYTE&&(me=s.RG8UI),j===s.UNSIGNED_SHORT&&(me=s.RG16UI),j===s.UNSIGNED_INT&&(me=s.RG32UI),j===s.BYTE&&(me=s.RG8I),j===s.SHORT&&(me=s.RG16I),j===s.INT&&(me=s.RG32I)),w===s.RGB_INTEGER&&(j===s.UNSIGNED_BYTE&&(me=s.RGB8UI),j===s.UNSIGNED_SHORT&&(me=s.RGB16UI),j===s.UNSIGNED_INT&&(me=s.RGB32UI),j===s.BYTE&&(me=s.RGB8I),j===s.SHORT&&(me=s.RGB16I),j===s.INT&&(me=s.RGB32I)),w===s.RGBA_INTEGER&&(j===s.UNSIGNED_BYTE&&(me=s.RGBA8UI),j===s.UNSIGNED_SHORT&&(me=s.RGBA16UI),j===s.UNSIGNED_INT&&(me=s.RGBA32UI),j===s.BYTE&&(me=s.RGBA8I),j===s.SHORT&&(me=s.RGBA16I),j===s.INT&&(me=s.RGBA32I)),w===s.RGB&&j===s.UNSIGNED_INT_5_9_9_9_REV&&(me=s.RGB9_E5),w===s.RGBA){const Ie=fe?xc:Ft.getTransfer(he);j===s.FLOAT&&(me=s.RGBA32F),j===s.HALF_FLOAT&&(me=s.RGBA16F),j===s.UNSIGNED_BYTE&&(me=Ie===en?s.SRGB8_ALPHA8:s.RGBA8),j===s.UNSIGNED_SHORT_4_4_4_4&&(me=s.RGBA4),j===s.UNSIGNED_SHORT_5_5_5_1&&(me=s.RGB5_A1)}return(me===s.R16F||me===s.R32F||me===s.RG16F||me===s.RG32F||me===s.RGBA16F||me===s.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function _(P,w){let j;return P?w===null||w===Uo||w===Fo?j=s.DEPTH24_STENCIL8:w===es?j=s.DEPTH32F_STENCIL8:w===Ta&&(j=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Uo||w===Fo?j=s.DEPTH_COMPONENT24:w===es?j=s.DEPTH_COMPONENT32F:w===Ta&&(j=s.DEPTH_COMPONENT16),j}function D(P,w){return v(P)===!0||P.isFramebufferTexture&&P.minFilter!==Yn&&P.minFilter!==pi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function A(P){const w=P.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&h.delete(w)}function T(P){const w=P.target;w.removeEventListener("dispose",T),y(w)}function E(P){const w=n.get(P);if(w.__webglInit===void 0)return;const j=P.source,he=u.get(j);if(he){const fe=he[w.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&b(P),Object.keys(he).length===0&&u.delete(j)}n.remove(P)}function b(P){const w=n.get(P);s.deleteTexture(w.__webglTexture);const j=P.source,he=u.get(j);delete he[w.__cacheKey],r.memory.textures--}function y(P){const w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(w.__webglFramebuffer[he]))for(let fe=0;fe<w.__webglFramebuffer[he].length;fe++)s.deleteFramebuffer(w.__webglFramebuffer[he][fe]);else s.deleteFramebuffer(w.__webglFramebuffer[he]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[he])}else{if(Array.isArray(w.__webglFramebuffer))for(let he=0;he<w.__webglFramebuffer.length;he++)s.deleteFramebuffer(w.__webglFramebuffer[he]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let he=0;he<w.__webglColorRenderbuffer.length;he++)w.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[he]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const j=P.textures;for(let he=0,fe=j.length;he<fe;he++){const me=n.get(j[he]);me.__webglTexture&&(s.deleteTexture(me.__webglTexture),r.memory.textures--),n.remove(j[he])}n.remove(P)}let I=0;function U(){I=0}function k(){const P=I;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),I+=1,P}function G(P){const w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function O(P,w){const j=n.get(P);if(P.isVideoTexture&&le(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){const he=P.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{F(j,P,w);return}}t.bindTexture(s.TEXTURE_2D,j.__webglTexture,s.TEXTURE0+w)}function N(P,w){const j=n.get(P);if(P.version>0&&j.__version!==P.version){F(j,P,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,j.__webglTexture,s.TEXTURE0+w)}function H(P,w){const j=n.get(P);if(P.version>0&&j.__version!==P.version){F(j,P,w);return}t.bindTexture(s.TEXTURE_3D,j.__webglTexture,s.TEXTURE0+w)}function z(P,w){const j=n.get(P);if(P.version>0&&j.__version!==P.version){ie(j,P,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture,s.TEXTURE0+w)}const Q={[Hn]:s.REPEAT,[oo]:s.CLAMP_TO_EDGE,[ec]:s.MIRRORED_REPEAT},V={[Yn]:s.NEAREST,[v0]:s.NEAREST_MIPMAP_NEAREST,[ra]:s.NEAREST_MIPMAP_LINEAR,[pi]:s.LINEAR,[Vl]:s.LINEAR_MIPMAP_NEAREST,[Ns]:s.LINEAR_MIPMAP_LINEAR},ee={[xg]:s.NEVER,[wg]:s.ALWAYS,[_g]:s.LESS,[R0]:s.LEQUAL,[Mg]:s.EQUAL,[bg]:s.GEQUAL,[yg]:s.GREATER,[Sg]:s.NOTEQUAL};function ye(P,w){if(w.type===es&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===pi||w.magFilter===Vl||w.magFilter===ra||w.magFilter===Ns||w.minFilter===pi||w.minFilter===Vl||w.minFilter===ra||w.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Q[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Q[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Q[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,V[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,V[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Yn||w.minFilter!==ra&&w.minFilter!==Ns||w.type===es&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function W(P,w){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",A));const he=w.source;let fe=u.get(he);fe===void 0&&(fe={},u.set(he,fe));const me=G(w);if(me!==P.__cacheKey){fe[me]===void 0&&(fe[me]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,j=!0),fe[me].usedTimes++;const Ie=fe[P.__cacheKey];Ie!==void 0&&(fe[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(w)),P.__cacheKey=me,P.__webglTexture=fe[me].texture}return j}function F(P,w,j){let he=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(he=s.TEXTURE_3D);const fe=W(P,w),me=w.source;t.bindTexture(he,P.__webglTexture,s.TEXTURE0+j);const Ie=n.get(me);if(me.version!==Ie.__version||fe===!0){t.activeTexture(s.TEXTURE0+j);const Te=Ft.getPrimaries(Ft.workingColorSpace),De=w.colorSpace===io?null:Ft.getPrimaries(w.colorSpace),st=w.colorSpace===io||Te===De?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ee=x(w.image,!1,i.maxTextureSize);Ee=Le(w,Ee);const He=o.convert(w.format,w.colorSpace),Be=o.convert(w.type);let et=S(w.internalFormat,He,Be,w.colorSpace,w.isVideoTexture);ye(he,w);let Ze;const xt=w.mipmaps,mt=w.isVideoTexture!==!0,wt=Ie.__version===void 0||fe===!0,Y=me.dataReady,Ve=D(w,Ee);if(w.isDepthTexture)et=_(w.format===zo,w.type),wt&&(mt?t.texStorage2D(s.TEXTURE_2D,1,et,Ee.width,Ee.height):t.texImage2D(s.TEXTURE_2D,0,et,Ee.width,Ee.height,0,He,Be,null));else if(w.isDataTexture)if(xt.length>0){mt&&wt&&t.texStorage2D(s.TEXTURE_2D,Ve,et,xt[0].width,xt[0].height);for(let xe=0,Ae=xt.length;xe<Ae;xe++)Ze=xt[xe],mt?Y&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ze.width,Ze.height,He,Be,Ze.data):t.texImage2D(s.TEXTURE_2D,xe,et,Ze.width,Ze.height,0,He,Be,Ze.data);w.generateMipmaps=!1}else mt?(wt&&t.texStorage2D(s.TEXTURE_2D,Ve,et,Ee.width,Ee.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ee.width,Ee.height,He,Be,Ee.data)):t.texImage2D(s.TEXTURE_2D,0,et,Ee.width,Ee.height,0,He,Be,Ee.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){mt&&wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,et,xt[0].width,xt[0].height,Ee.depth);for(let xe=0,Ae=xt.length;xe<Ae;xe++)if(Ze=xt[xe],w.format!==Si)if(He!==null)if(mt){if(Y)if(w.layerUpdates.size>0){const $e=tp(Ze.width,Ze.height,w.format,w.type);for(const Xe of w.layerUpdates){const K=Ze.data.subarray(Xe*$e/Ze.data.BYTES_PER_ELEMENT,(Xe+1)*$e/Ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,Xe,Ze.width,Ze.height,1,He,K)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Ze.width,Ze.height,Ee.depth,He,Ze.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xe,et,Ze.width,Ze.height,Ee.depth,0,Ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,xe,0,0,0,Ze.width,Ze.height,Ee.depth,He,Be,Ze.data):t.texImage3D(s.TEXTURE_2D_ARRAY,xe,et,Ze.width,Ze.height,Ee.depth,0,He,Be,Ze.data)}else{mt&&wt&&t.texStorage2D(s.TEXTURE_2D,Ve,et,xt[0].width,xt[0].height);for(let xe=0,Ae=xt.length;xe<Ae;xe++)Ze=xt[xe],w.format!==Si?He!==null?mt?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,xe,0,0,Ze.width,Ze.height,He,Ze.data):t.compressedTexImage2D(s.TEXTURE_2D,xe,et,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Y&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,Ze.width,Ze.height,He,Be,Ze.data):t.texImage2D(s.TEXTURE_2D,xe,et,Ze.width,Ze.height,0,He,Be,Ze.data)}else if(w.isDataArrayTexture)if(mt){if(wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,et,Ee.width,Ee.height,Ee.depth),Y)if(w.layerUpdates.size>0){const xe=tp(Ee.width,Ee.height,w.format,w.type);for(const Ae of w.layerUpdates){const $e=Ee.data.subarray(Ae*xe/Ee.data.BYTES_PER_ELEMENT,(Ae+1)*xe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,Ee.width,Ee.height,1,He,Be,$e)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,He,Be,Ee.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,et,Ee.width,Ee.height,Ee.depth,0,He,Be,Ee.data);else if(w.isData3DTexture)mt?(wt&&t.texStorage3D(s.TEXTURE_3D,Ve,et,Ee.width,Ee.height,Ee.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,He,Be,Ee.data)):t.texImage3D(s.TEXTURE_3D,0,et,Ee.width,Ee.height,Ee.depth,0,He,Be,Ee.data);else if(w.isFramebufferTexture){if(wt)if(mt)t.texStorage2D(s.TEXTURE_2D,Ve,et,Ee.width,Ee.height);else{let xe=Ee.width,Ae=Ee.height;for(let $e=0;$e<Ve;$e++)t.texImage2D(s.TEXTURE_2D,$e,et,xe,Ae,0,He,Be,null),xe>>=1,Ae>>=1}}else if(xt.length>0){if(mt&&wt){const xe=_e(xt[0]);t.texStorage2D(s.TEXTURE_2D,Ve,et,xe.width,xe.height)}for(let xe=0,Ae=xt.length;xe<Ae;xe++)Ze=xt[xe],mt?Y&&t.texSubImage2D(s.TEXTURE_2D,xe,0,0,He,Be,Ze):t.texImage2D(s.TEXTURE_2D,xe,et,He,Be,Ze);w.generateMipmaps=!1}else if(mt){if(wt){const xe=_e(Ee);t.texStorage2D(s.TEXTURE_2D,Ve,et,xe.width,xe.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,He,Be,Ee)}else t.texImage2D(s.TEXTURE_2D,0,et,He,Be,Ee);v(w)&&m(he),Ie.__version=me.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ie(P,w,j){if(w.image.length!==6)return;const he=W(P,w),fe=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+j);const me=n.get(fe);if(fe.version!==me.__version||he===!0){t.activeTexture(s.TEXTURE0+j);const Ie=Ft.getPrimaries(Ft.workingColorSpace),Te=w.colorSpace===io?null:Ft.getPrimaries(w.colorSpace),De=w.colorSpace===io||Ie===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);const st=w.isCompressedTexture||w.image[0].isCompressedTexture,Ee=w.image[0]&&w.image[0].isDataTexture,He=[];for(let Ae=0;Ae<6;Ae++)!st&&!Ee?He[Ae]=x(w.image[Ae],!0,i.maxCubemapSize):He[Ae]=Ee?w.image[Ae].image:w.image[Ae],He[Ae]=Le(w,He[Ae]);const Be=He[0],et=o.convert(w.format,w.colorSpace),Ze=o.convert(w.type),xt=S(w.internalFormat,et,Ze,w.colorSpace),mt=w.isVideoTexture!==!0,wt=me.__version===void 0||he===!0,Y=fe.dataReady;let Ve=D(w,Be);ye(s.TEXTURE_CUBE_MAP,w);let xe;if(st){mt&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,xt,Be.width,Be.height);for(let Ae=0;Ae<6;Ae++){xe=He[Ae].mipmaps;for(let $e=0;$e<xe.length;$e++){const Xe=xe[$e];w.format!==Si?et!==null?mt?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,Xe.width,Xe.height,et,Xe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,xt,Xe.width,Xe.height,0,Xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,0,0,Xe.width,Xe.height,et,Ze,Xe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e,xt,Xe.width,Xe.height,0,et,Ze,Xe.data)}}}else{if(xe=w.mipmaps,mt&&wt){xe.length>0&&Ve++;const Ae=_e(He[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,xt,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ee){mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,He[Ae].width,He[Ae].height,et,Ze,He[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xt,He[Ae].width,He[Ae].height,0,et,Ze,He[Ae].data);for(let $e=0;$e<xe.length;$e++){const K=xe[$e].image[Ae].image;mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,K.width,K.height,et,Ze,K.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,xt,K.width,K.height,0,et,Ze,K.data)}}else{mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,et,Ze,He[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,xt,et,Ze,He[Ae]);for(let $e=0;$e<xe.length;$e++){const Xe=xe[$e];mt?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,0,0,et,Ze,Xe.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,$e+1,xt,et,Ze,Xe.image[Ae])}}}v(w)&&m(s.TEXTURE_CUBE_MAP),me.__version=fe.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ce(P,w,j,he,fe,me){const Ie=o.convert(j.format,j.colorSpace),Te=o.convert(j.type),De=S(j.internalFormat,Ie,Te,j.colorSpace),st=n.get(w),Ee=n.get(j);if(Ee.__renderTarget=w,!st.__hasExternalTextures){const He=Math.max(1,w.width>>me),Be=Math.max(1,w.height>>me);fe===s.TEXTURE_3D||fe===s.TEXTURE_2D_ARRAY?t.texImage3D(fe,me,De,He,Be,w.depth,0,Ie,Te,null):t.texImage2D(fe,me,De,He,Be,0,Ie,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,fe,Ee.__webglTexture,0,ne(w)):(fe===s.TEXTURE_2D||fe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,fe,Ee.__webglTexture,me),t.bindFramebuffer(s.FRAMEBUFFER,null)}function q(P,w,j){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){const he=w.depthTexture,fe=he&&he.isDepthTexture?he.type:null,me=_(w.stencilBuffer,fe),Ie=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=ne(w);se(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,me,w.width,w.height):j?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,me,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,me,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ie,s.RENDERBUFFER,P)}else{const he=w.textures;for(let fe=0;fe<he.length;fe++){const me=he[fe],Ie=o.convert(me.format,me.colorSpace),Te=o.convert(me.type),De=S(me.internalFormat,Ie,Te,me.colorSpace),st=ne(w);j&&se(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,st,De,w.width,w.height):se(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,st,De,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,De,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function re(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=n.get(w.depthTexture);he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);const fe=he.__webglTexture,me=ne(w);if(w.depthTexture.format===mr)se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,fe,0);else if(w.depthTexture.format===zo)se(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0,me):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Pe(P){const w=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){const he=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),he){const fe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,he.removeEventListener("dispose",fe)};he.addEventListener("dispose",fe),w.__depthDisposeCallback=fe}w.__boundDepthTexture=he}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");re(w.__webglFramebuffer,P)}else if(j){w.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[he]),w.__webglDepthbuffer[he]===void 0)w.__webglDepthbuffer[he]=s.createRenderbuffer(),q(w.__webglDepthbuffer[he],P,!1);else{const fe=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=w.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,me),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,me)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),q(w.__webglDepthbuffer,P,!1);else{const he=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,fe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Fe(P,w,j){const he=n.get(P);w!==void 0&&ce(he.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),j!==void 0&&Pe(P)}function at(P){const w=P.texture,j=n.get(P),he=n.get(w);P.addEventListener("dispose",T);const fe=P.textures,me=P.isWebGLCubeRenderTarget===!0,Ie=fe.length>1;if(Ie||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=w.version,r.memory.textures++),me){j.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer[Te]=[];for(let De=0;De<w.mipmaps.length;De++)j.__webglFramebuffer[Te][De]=s.createFramebuffer()}else j.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){j.__webglFramebuffer=[];for(let Te=0;Te<w.mipmaps.length;Te++)j.__webglFramebuffer[Te]=s.createFramebuffer()}else j.__webglFramebuffer=s.createFramebuffer();if(Ie)for(let Te=0,De=fe.length;Te<De;Te++){const st=n.get(fe[Te]);st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&se(P)===!1){j.__webglMultisampledFramebuffer=s.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Te=0;Te<fe.length;Te++){const De=fe[Te];j.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,j.__webglColorRenderbuffer[Te]);const st=o.convert(De.format,De.colorSpace),Ee=o.convert(De.type),He=S(De.internalFormat,st,Ee,De.colorSpace,P.isXRRenderTarget===!0),Be=ne(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Be,He,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,j.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=s.createRenderbuffer(),q(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(me){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),ye(s.TEXTURE_CUBE_MAP,w);for(let Te=0;Te<6;Te++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)ce(j.__webglFramebuffer[Te][De],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,De);else ce(j.__webglFramebuffer[Te],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);v(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let Te=0,De=fe.length;Te<De;Te++){const st=fe[Te],Ee=n.get(st);t.bindTexture(s.TEXTURE_2D,Ee.__webglTexture),ye(s.TEXTURE_2D,st),ce(j.__webglFramebuffer,P,st,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),v(st)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Te=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,he.__webglTexture),ye(Te,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)ce(j.__webglFramebuffer[De],P,w,s.COLOR_ATTACHMENT0,Te,De);else ce(j.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,Te,0);v(w)&&m(Te),t.unbindTexture()}P.depthBuffer&&Pe(P)}function Me(P){const w=P.textures;for(let j=0,he=w.length;j<he;j++){const fe=w[j];if(v(fe)){const me=p(P),Ie=n.get(fe).__webglTexture;t.bindTexture(me,Ie),m(me),t.unbindTexture()}}}const Z=[],R=[];function ae(P){if(P.samples>0){if(se(P)===!1){const w=P.textures,j=P.width,he=P.height;let fe=s.COLOR_BUFFER_BIT;const me=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ie=n.get(P),Te=w.length>1;if(Te)for(let De=0;De<w.length;De++)t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let De=0;De<w.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);const st=n.get(w[De]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,st,0)}s.blitFramebuffer(0,0,j,he,0,0,j,he,fe,s.NEAREST),l===!0&&(Z.length=0,R.length=0,Z.push(s.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Z.push(me),R.push(me),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,R)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let De=0;De<w.length;De++){t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);const st=n.get(w[De]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ie.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+De,s.TEXTURE_2D,st,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ne(P){return Math.min(i.maxSamples,P.samples)}function se(P){const w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function le(P){const w=r.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Le(P,w){const j=P.colorSpace,he=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==hi&&j!==io&&(Ft.getTransfer(j)===en?(he!==Si||fe!==ms)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),w}function _e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=Fe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=Me,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=se}function kM(s,e){function t(n,i=io){let o;const r=Ft.getTransfer(i);if(n===ms)return s.UNSIGNED_BYTE;if(n===tf)return s.UNSIGNED_SHORT_4_4_4_4;if(n===nf)return s.UNSIGNED_SHORT_5_5_5_1;if(n===M0)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===x0)return s.BYTE;if(n===_0)return s.SHORT;if(n===Ta)return s.UNSIGNED_SHORT;if(n===ef)return s.INT;if(n===Uo)return s.UNSIGNED_INT;if(n===es)return s.FLOAT;if(n===wi)return s.HALF_FLOAT;if(n===y0)return s.ALPHA;if(n===S0)return s.RGB;if(n===Si)return s.RGBA;if(n===b0)return s.LUMINANCE;if(n===w0)return s.LUMINANCE_ALPHA;if(n===mr)return s.DEPTH_COMPONENT;if(n===zo)return s.DEPTH_STENCIL;if(n===sf)return s.RED;if(n===of)return s.RED_INTEGER;if(n===T0)return s.RG;if(n===rf)return s.RG_INTEGER;if(n===af)return s.RGBA_INTEGER;if(n===Gl||n===Wl||n===Xl||n===ql)if(r===en)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Gl)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xl)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ql)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Gl)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wl)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xl)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ql)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===su||n===ou||n===ru||n===au)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===su)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ou)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ru)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===au)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lu||n===cu||n===hu)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===lu||n===cu)return r===en?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===hu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uu||n===fu||n===du||n===pu||n===mu||n===gu||n===vu||n===xu||n===_u||n===Mu||n===yu||n===Su||n===bu||n===wu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===uu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===du)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_u)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Su)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wu)return r===en?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$l||n===Tu||n===Eu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===$l)return r===en?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===E0||n===Au||n===Ru||n===Cu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===$l)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Au)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ru)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Cu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}class HM extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class vt extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VM={type:"move"};class gh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const x of e.hand.values()){const v=t.getJointPose(x,n),m=this._getHandJoint(c,x);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,d=.005;c.inputState.pinching&&u>g+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WM=`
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

}`;class XM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new In,o=e.properties.get(i);o.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Jt({vertexShader:GM,fragmentShader:WM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ve(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class qM extends Nr{constructor(e,t){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,g=null,d=null;const x=new XM,v=t.getContextAttributes();let m=null,p=null;const S=[],_=[],D=new we;let A=null;const T=new li;T.viewport=new Xt;const E=new li;E.viewport=new Xt;const b=[T,E],y=new HM;let I=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ie=S[F];return ie===void 0&&(ie=new gh,S[F]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(F){let ie=S[F];return ie===void 0&&(ie=new gh,S[F]=ie),ie.getGripSpace()},this.getHand=function(F){let ie=S[F];return ie===void 0&&(ie=new gh,S[F]=ie),ie.getHandSpace()};function k(F){const ie=_.indexOf(F.inputSource);if(ie===-1)return;const ce=S[ie];ce!==void 0&&(ce.update(F.inputSource,F.frame,c||r),ce.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",O);for(let F=0;F<S.length;F++){const ie=_[F];ie!==null&&(_[F]=null,S[F].disconnect(ie))}I=null,U=null,x.reset(),e.setRenderTarget(m),g=null,u=null,f=null,i=null,p=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(F){if(i=F,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",G),i.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(D),i.renderState.layers===void 0){const ie={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};g=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),p=new mi(g.framebufferWidth,g.framebufferHeight,{format:Si,type:ms,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let ie=null,ce=null,q=null;v.depth&&(q=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=v.stencil?zo:mr,ce=v.stencil?Fo:Uo);const re={colorFormat:t.RGBA8,depthFormat:q,scaleFactor:o};f=new XRWebGLBinding(i,t),u=f.createProjectionLayer(re),i.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new mi(u.textureWidth,u.textureHeight,{format:Si,type:ms,depthTexture:new df(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(F){for(let ie=0;ie<F.removed.length;ie++){const ce=F.removed[ie],q=_.indexOf(ce);q>=0&&(_[q]=null,S[q].disconnect(ce))}for(let ie=0;ie<F.added.length;ie++){const ce=F.added[ie];let q=_.indexOf(ce);if(q===-1){for(let Pe=0;Pe<S.length;Pe++)if(Pe>=_.length){_.push(ce),q=Pe;break}else if(_[Pe]===null){_[Pe]=ce,q=Pe;break}if(q===-1)break}const re=S[q];re&&re.connect(ce)}}const N=new C,H=new C;function z(F,ie,ce){N.setFromMatrixPosition(ie.matrixWorld),H.setFromMatrixPosition(ce.matrixWorld);const q=N.distanceTo(H),re=ie.projectionMatrix.elements,Pe=ce.projectionMatrix.elements,Fe=re[14]/(re[10]-1),at=re[14]/(re[10]+1),Me=(re[9]+1)/re[5],Z=(re[9]-1)/re[5],R=(re[8]-1)/re[0],ae=(Pe[8]+1)/Pe[0],ne=Fe*R,se=Fe*ae,le=q/(-R+ae),Le=le*-R;if(ie.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(Le),F.translateZ(le),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert(),re[10]===-1)F.projectionMatrix.copy(ie.projectionMatrix),F.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const _e=Fe+le,P=at+le,w=ne-Le,j=se+(q-Le),he=Me*at/P*_e,fe=Z*at/P*_e;F.projectionMatrix.makePerspective(w,j,he,fe,_e,P),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}}function Q(F,ie){ie===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ie.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(i===null)return;let ie=F.near,ce=F.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(ce=x.depthFar)),y.near=E.near=T.near=ie,y.far=E.far=T.far=ce,(I!==y.near||U!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,U=y.far),T.layers.mask=F.layers.mask|2,E.layers.mask=F.layers.mask|4,y.layers.mask=T.layers.mask|E.layers.mask;const q=F.parent,re=y.cameras;Q(y,q);for(let Pe=0;Pe<re.length;Pe++)Q(re[Pe],q);re.length===2?z(y,T,E):y.projectionMatrix.copy(T.projectionMatrix),V(F,y,q)};function V(F,ie,ce){ce===null?F.matrix.copy(ie.matrixWorld):(F.matrix.copy(ce.matrixWorld),F.matrix.invert(),F.matrix.multiply(ie.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ie.projectionMatrix),F.projectionMatrixInverse.copy(ie.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Er*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(F){l=F,u!==null&&(u.fixedFoveation=F),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let ee=null;function ye(F,ie){if(h=ie.getViewerPose(c||r),d=ie,h!==null){const ce=h.views;g!==null&&(e.setRenderTargetFramebuffer(p,g.framebuffer),e.setRenderTarget(p));let q=!1;ce.length!==y.cameras.length&&(y.cameras.length=0,q=!0);for(let Pe=0;Pe<ce.length;Pe++){const Fe=ce[Pe];let at=null;if(g!==null)at=g.getViewport(Fe);else{const Z=f.getViewSubImage(u,Fe);at=Z.viewport,Pe===0&&(e.setRenderTargetTextures(p,Z.colorTexture,u.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(p))}let Me=b[Pe];Me===void 0&&(Me=new li,Me.layers.enable(Pe),Me.viewport=new Xt,b[Pe]=Me),Me.matrix.fromArray(Fe.transform.matrix),Me.matrix.decompose(Me.position,Me.quaternion,Me.scale),Me.projectionMatrix.fromArray(Fe.projectionMatrix),Me.projectionMatrixInverse.copy(Me.projectionMatrix).invert(),Me.viewport.set(at.x,at.y,at.width,at.height),Pe===0&&(y.matrix.copy(Me.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),q===!0&&y.cameras.push(Me)}const re=i.enabledFeatures;if(re&&re.includes("depth-sensing")){const Pe=f.getDepthInformation(ce[0]);Pe&&Pe.isValid&&Pe.texture&&x.init(e,Pe,i.renderState)}}for(let ce=0;ce<S.length;ce++){const q=_[ce],re=S[ce];q!==null&&re!==void 0&&re.update(q,ie,c||r)}ee&&ee(F,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),d=null}const W=new k0;W.setAnimationLoop(ye),this.setAnimationLoop=function(F){ee=F},this.dispose=function(){}}}const bo=new Bi,$M=new dt;function YM(s,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,U0(s)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function i(v,m,p,S,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(v,m):m.isMeshToonMaterial?(o(v,m),f(v,m)):m.isMeshPhongMaterial?(o(v,m),h(v,m)):m.isMeshStandardMaterial?(o(v,m),u(v,m),m.isMeshPhysicalMaterial&&g(v,m,_)):m.isMeshMatcapMaterial?(o(v,m),d(v,m)):m.isMeshDepthMaterial?o(v,m):m.isMeshDistanceMaterial?(o(v,m),x(v,m)):m.isMeshNormalMaterial?o(v,m):m.isLineBasicMaterial?(r(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?l(v,m,p,S):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===$n&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===$n&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const p=e.get(m),S=p.envMap,_=p.envMapRotation;S&&(v.envMap.value=S,bo.copy(_),bo.x*=-1,bo.y*=-1,bo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bo.y*=-1,bo.z*=-1),v.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(bo)),v.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function r(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,p,S){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*p,v.scale.value=S*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function g(v,m,p){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$n&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function d(v,m){m.matcap&&(v.matcap.value=m.matcap)}function x(v,m){const p=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function jM(s,e,t,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(p,S){const _=S.program;n.uniformBlockBinding(p,_)}function c(p,S){let _=i[p.id];_===void 0&&(d(p),_=h(p),i[p.id]=_,p.addEventListener("dispose",v));const D=S.program;n.updateUBOMapping(p,D);const A=e.render.frame;o[p.id]!==A&&(u(p),o[p.id]=A)}function h(p){const S=f();p.__bindingPointIndex=S;const _=s.createBuffer(),D=p.__size,A=p.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,D,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,_),_}function f(){for(let p=0;p<a;p++)if(r.indexOf(p)===-1)return r.push(p),p;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(p){const S=i[p.id],_=p.uniforms,D=p.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let A=0,T=_.length;A<T;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,y=E.length;b<y;b++){const I=E[b];if(g(I,A,b,D)===!0){const U=I.__offset,k=Array.isArray(I.value)?I.value:[I.value];let G=0;for(let O=0;O<k.length;O++){const N=k[O],H=x(N);typeof N=="number"||typeof N=="boolean"?(I.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,U+G,I.__data)):N.isMatrix3?(I.__data[0]=N.elements[0],I.__data[1]=N.elements[1],I.__data[2]=N.elements[2],I.__data[3]=0,I.__data[4]=N.elements[3],I.__data[5]=N.elements[4],I.__data[6]=N.elements[5],I.__data[7]=0,I.__data[8]=N.elements[6],I.__data[9]=N.elements[7],I.__data[10]=N.elements[8],I.__data[11]=0):(N.toArray(I.__data,G),G+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(p,S,_,D){const A=p.value,T=S+"_"+_;if(D[T]===void 0)return typeof A=="number"||typeof A=="boolean"?D[T]=A:D[T]=A.clone(),!0;{const E=D[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return D[T]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function d(p){const S=p.uniforms;let _=0;const D=16;for(let T=0,E=S.length;T<E;T++){const b=Array.isArray(S[T])?S[T]:[S[T]];for(let y=0,I=b.length;y<I;y++){const U=b[y],k=Array.isArray(U.value)?U.value:[U.value];for(let G=0,O=k.length;G<O;G++){const N=k[G],H=x(N),z=_%D,Q=z%H.boundary,V=z+Q;_+=Q,V!==0&&D-V<H.storage&&(_+=D-V),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=H.storage}}}const A=_%D;return A>0&&(_+=D-A),p.__size=_,p.__cache={},this}function x(p){const S={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(S.boundary=4,S.storage=4):p.isVector2?(S.boundary=8,S.storage=8):p.isVector3||p.isColor?(S.boundary=16,S.storage=12):p.isVector4?(S.boundary=16,S.storage=16):p.isMatrix3?(S.boundary=48,S.storage=48):p.isMatrix4?(S.boundary=64,S.storage=64):p.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",p),S}function v(p){const S=p.target;S.removeEventListener("dispose",v);const _=r.indexOf(S.__bindingPointIndex);r.splice(_,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete o[S.id]}function m(){for(const p in i)s.deleteBuffer(i[p]);r=[],i={},o={}}return{bind:l,update:c,dispose:m}}class KM{constructor(e={}){const{canvas:t=Hg(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;const d=new Uint32Array(4),x=new Int32Array(4);let v=null,m=null;const p=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gt,this.toneMapping=ao,this.toneMappingExposure=1;const _=this;let D=!1,A=0,T=0,E=null,b=-1,y=null;const I=new Xt,U=new Xt;let k=null;const G=new Ne(0);let O=0,N=t.width,H=t.height,z=1,Q=null,V=null;const ee=new Xt(0,0,N,H),ye=new Xt(0,0,N,H);let W=!1;const F=new uf;let ie=!1,ce=!1;const q=new dt,re=new dt,Pe=new C,Fe=new Xt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Me=!1;function Z(){return E===null?z:1}let R=n;function ae(L,J){return t.getContext(L,J)}try{const L={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ju}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Xe,!1),R===null){const J="webgl2";if(R=ae(J,L),R===null)throw ae(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let ne,se,le,Le,_e,P,w,j,he,fe,me,Ie,Te,De,st,Ee,He,Be,et,Ze,xt,mt,wt,Y;function Ve(){ne=new t_(R),ne.init(),mt=new kM(R,ne),se=new j1(R,ne,e,mt),le=new zM(R,ne),se.reverseDepthBuffer&&u&&le.buffers.depth.setReversed(!0),Le=new s_(R),_e=new SM,P=new BM(R,ne,le,_e,se,mt,Le),w=new Z1(_),j=new e_(_),he=new uv(R),wt=new $1(R,he),fe=new n_(R,he,Le,wt),me=new r_(R,fe,he,Le),et=new o_(R,se,P),Ee=new K1(_e),Ie=new yM(_,w,j,ne,se,wt,Ee),Te=new YM(_,_e),De=new wM,st=new PM(ne),Be=new q1(_,w,j,le,me,g,l),He=new UM(_,me,se),Y=new jM(R,Le,se,le),Ze=new Y1(R,ne,Le),xt=new i_(R,ne,Le),Le.programs=Ie.programs,_.capabilities=se,_.extensions=ne,_.properties=_e,_.renderLists=De,_.shadowMap=He,_.state=le,_.info=Le}Ve();const xe=new qM(_,R);this.xr=xe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const L=ne.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=ne.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(N,H,!1))},this.getSize=function(L){return L.set(N,H)},this.setSize=function(L,J,de=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,H=J,t.width=Math.floor(L*z),t.height=Math.floor(J*z),de===!0&&(t.style.width=L+"px",t.style.height=J+"px"),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(N*z,H*z).floor()},this.setDrawingBufferSize=function(L,J,de){N=L,H=J,z=de,t.width=Math.floor(L*de),t.height=Math.floor(J*de),this.setViewport(0,0,L,J)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(ee)},this.setViewport=function(L,J,de,pe){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,J,de,pe),le.viewport(I.copy(ee).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(ye)},this.setScissor=function(L,J,de,pe){L.isVector4?ye.set(L.x,L.y,L.z,L.w):ye.set(L,J,de,pe),le.scissor(U.copy(ye).multiplyScalar(z).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(L){le.setScissorTest(W=L)},this.setOpaqueSort=function(L){Q=L},this.setTransparentSort=function(L){V=L},this.getClearColor=function(L){return L.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(L=!0,J=!0,de=!0){let pe=0;if(L){let te=!1;if(E!==null){const Oe=E.texture.format;te=Oe===af||Oe===rf||Oe===of}if(te){const Oe=E.texture.type,Ye=Oe===ms||Oe===Uo||Oe===Ta||Oe===Fo||Oe===tf||Oe===nf,ot=Be.getClearColor(),rt=Be.getClearAlpha(),St=ot.r,Tt=ot.g,ct=ot.b;Ye?(d[0]=St,d[1]=Tt,d[2]=ct,d[3]=rt,R.clearBufferuiv(R.COLOR,0,d)):(x[0]=St,x[1]=Tt,x[2]=ct,x[3]=rt,R.clearBufferiv(R.COLOR,0,x))}else pe|=R.COLOR_BUFFER_BIT}J&&(pe|=R.DEPTH_BUFFER_BIT),de&&(pe|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Xe,!1),De.dispose(),st.dispose(),_e.dispose(),w.dispose(),j.dispose(),me.dispose(),wt.dispose(),Y.dispose(),Ie.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",lt),xe.removeEventListener("sessionend",Je),ut.stop()};function Ae(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function $e(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const L=Le.autoReset,J=He.enabled,de=He.autoUpdate,pe=He.needsUpdate,te=He.type;Ve(),Le.autoReset=L,He.enabled=J,He.autoUpdate=de,He.needsUpdate=pe,He.type=te}function Xe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function K(L){const J=L.target;J.removeEventListener("dispose",K),Se(J)}function Se(L){Ge(L),_e.remove(L)}function Ge(L){const J=_e.get(L).programs;J!==void 0&&(J.forEach(function(de){Ie.releaseProgram(de)}),L.isShaderMaterial&&Ie.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,de,pe,te,Oe){J===null&&(J=at);const Ye=te.isMesh&&te.matrixWorld.determinant()<0,ot=yn(L,J,de,pe,te);le.setMaterial(pe,Ye);let rt=de.index,St=1;if(pe.wireframe===!0){if(rt=fe.getWireframeAttribute(de),rt===void 0)return;St=2}const Tt=de.drawRange,ct=de.attributes.position;let Bt=Tt.start*St,Yt=(Tt.start+Tt.count)*St;Oe!==null&&(Bt=Math.max(Bt,Oe.start*St),Yt=Math.min(Yt,(Oe.start+Oe.count)*St)),rt!==null?(Bt=Math.max(Bt,0),Yt=Math.min(Yt,rt.count)):ct!=null&&(Bt=Math.max(Bt,0),Yt=Math.min(Yt,ct.count));const on=Yt-Bt;if(on<0||on===1/0)return;wt.setup(te,pe,ot,de,rt);let Gn,kt=Ze;if(rt!==null&&(Gn=he.get(rt),kt=xt,kt.setIndex(Gn)),te.isMesh)pe.wireframe===!0?(le.setLineWidth(pe.wireframeLinewidth*Z()),kt.setMode(R.LINES)):kt.setMode(R.TRIANGLES);else if(te.isLine){let ht=pe.linewidth;ht===void 0&&(ht=1),le.setLineWidth(ht*Z()),te.isLineSegments?kt.setMode(R.LINES):te.isLineLoop?kt.setMode(R.LINE_LOOP):kt.setMode(R.LINE_STRIP)}else te.isPoints?kt.setMode(R.POINTS):te.isSprite&&kt.setMode(R.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)kt.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))kt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const ht=te._multiDrawStarts,Vi=te._multiDrawCounts,Ut=te._multiDrawCount,Wn=rt?he.get(rt).bytesPerElement:1,ns=_e.get(pe).currentProgram.getUniforms();for(let ni=0;ni<Ut;ni++)ns.setValue(R,"_gl_DrawID",ni),kt.render(ht[ni]/Wn,Vi[ni])}else if(te.isInstancedMesh)kt.renderInstances(Bt,on,te.count);else if(de.isInstancedBufferGeometry){const ht=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Vi=Math.min(de.instanceCount,ht);kt.renderInstances(Bt,on,Vi)}else kt.render(Bt,on)};function be(L,J,de){L.transparent===!0&&L.side===_n&&L.forceSinglePass===!1?(L.side=$n,L.needsUpdate=!0,Vn(L,J,de),L.side=Gs,L.needsUpdate=!0,Vn(L,J,de),L.side=_n):Vn(L,J,de)}this.compile=function(L,J,de=null){de===null&&(de=L),m=st.get(de),m.init(J),S.push(m),de.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),L!==de&&L.traverseVisible(function(te){te.isLight&&te.layers.test(J.layers)&&(m.pushLight(te),te.castShadow&&m.pushShadow(te))}),m.setupLights();const pe=new Set;return L.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Oe=te.material;if(Oe)if(Array.isArray(Oe))for(let Ye=0;Ye<Oe.length;Ye++){const ot=Oe[Ye];be(ot,de,te),pe.add(ot)}else be(Oe,de,te),pe.add(Oe)}),S.pop(),m=null,pe},this.compileAsync=function(L,J,de=null){const pe=this.compile(L,J,de);return new Promise(te=>{function Oe(){if(pe.forEach(function(Ye){_e.get(Ye).currentProgram.isReady()&&pe.delete(Ye)}),pe.size===0){te(L);return}setTimeout(Oe,10)}ne.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let We=null;function nt(L){We&&We(L)}function lt(){ut.stop()}function Je(){ut.start()}const ut=new k0;ut.setAnimationLoop(nt),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(L){We=L,xe.setAnimationLoop(L),L===null?ut.stop():ut.start()},xe.addEventListener("sessionstart",lt),xe.addEventListener("sessionend",Je),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(J),J=xe.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,J,E),m=st.get(L,S.length),m.init(J),S.push(m),re.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),F.setFromProjectionMatrix(re),ce=this.localClippingEnabled,ie=Ee.init(this.clippingPlanes,ce),v=De.get(L,p.length),v.init(),p.push(v),xe.enabled===!0&&xe.isPresenting===!0){const Oe=_.xr.getDepthSensingMesh();Oe!==null&&ft(Oe,J,-1/0,_.sortObjects)}ft(L,J,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(Q,V),Me=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Me&&Be.addToRenderList(v,L),this.info.render.frame++,ie===!0&&Ee.beginShadows();const de=m.state.shadowsArray;He.render(de,L,J),ie===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const pe=v.opaque,te=v.transmissive;if(m.setupLights(),J.isArrayCamera){const Oe=J.cameras;if(te.length>0)for(let Ye=0,ot=Oe.length;Ye<ot;Ye++){const rt=Oe[Ye];gt(pe,te,L,rt)}Me&&Be.render(L);for(let Ye=0,ot=Oe.length;Ye<ot;Ye++){const rt=Oe[Ye];Ct(v,L,rt,rt.viewport)}}else te.length>0&&gt(pe,te,L,J),Me&&Be.render(L),Ct(v,L,J);E!==null&&(P.updateMultisampleRenderTarget(E),P.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(_,L,J),wt.resetDefaultState(),b=-1,y=null,S.pop(),S.length>0?(m=S[S.length-1],ie===!0&&Ee.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function ft(L,J,de,pe){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)de=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||F.intersectsSprite(L)){pe&&Fe.setFromMatrixPosition(L.matrixWorld).applyMatrix4(re);const Ye=me.update(L),ot=L.material;ot.visible&&v.push(L,Ye,ot,de,Fe.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||F.intersectsObject(L))){const Ye=me.update(L),ot=L.material;if(pe&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Fe.copy(L.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Fe.copy(Ye.boundingSphere.center)),Fe.applyMatrix4(L.matrixWorld).applyMatrix4(re)),Array.isArray(ot)){const rt=Ye.groups;for(let St=0,Tt=rt.length;St<Tt;St++){const ct=rt[St],Bt=ot[ct.materialIndex];Bt&&Bt.visible&&v.push(L,Ye,Bt,de,Fe.z,ct)}}else ot.visible&&v.push(L,Ye,ot,de,Fe.z,null)}}const Oe=L.children;for(let Ye=0,ot=Oe.length;Ye<ot;Ye++)ft(Oe[Ye],J,de,pe)}function Ct(L,J,de,pe){const te=L.opaque,Oe=L.transmissive,Ye=L.transparent;m.setupLightsView(de),ie===!0&&Ee.setGlobalState(_.clippingPlanes,de),pe&&le.viewport(I.copy(pe)),te.length>0&&$t(te,J,de),Oe.length>0&&$t(Oe,J,de),Ye.length>0&&$t(Ye,J,de),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function gt(L,J,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[pe.id]===void 0&&(m.state.transmissionRenderTarget[pe.id]=new mi(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?wi:ms,minFilter:Ns,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ft.workingColorSpace}));const Oe=m.state.transmissionRenderTarget[pe.id],Ye=pe.viewport||I;Oe.setSize(Ye.z,Ye.w);const ot=_.getRenderTarget();_.setRenderTarget(Oe),_.getClearColor(G),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Me&&Be.render(de);const rt=_.toneMapping;_.toneMapping=ao;const St=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),m.setupLightsView(pe),ie===!0&&Ee.setGlobalState(_.clippingPlanes,pe),$t(L,de,pe),P.updateMultisampleRenderTarget(Oe),P.updateRenderTargetMipmap(Oe),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ct=0,Bt=J.length;ct<Bt;ct++){const Yt=J[ct],on=Yt.object,Gn=Yt.geometry,kt=Yt.material,ht=Yt.group;if(kt.side===_n&&on.layers.test(pe.layers)){const Vi=kt.side;kt.side=$n,kt.needsUpdate=!0,dn(on,de,pe,Gn,kt,ht),kt.side=Vi,kt.needsUpdate=!0,Tt=!0}}Tt===!0&&(P.updateMultisampleRenderTarget(Oe),P.updateRenderTargetMipmap(Oe))}_.setRenderTarget(ot),_.setClearColor(G,O),St!==void 0&&(pe.viewport=St),_.toneMapping=rt}function $t(L,J,de){const pe=J.isScene===!0?J.overrideMaterial:null;for(let te=0,Oe=L.length;te<Oe;te++){const Ye=L[te],ot=Ye.object,rt=Ye.geometry,St=pe===null?Ye.material:pe,Tt=Ye.group;ot.layers.test(de.layers)&&dn(ot,J,de,rt,St,Tt)}}function dn(L,J,de,pe,te,Oe){L.onBeforeRender(_,J,de,pe,te,Oe),L.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),te.onBeforeRender(_,J,de,pe,L,Oe),te.transparent===!0&&te.side===_n&&te.forceSinglePass===!1?(te.side=$n,te.needsUpdate=!0,_.renderBufferDirect(de,J,pe,te,L,Oe),te.side=Gs,te.needsUpdate=!0,_.renderBufferDirect(de,J,pe,te,L,Oe),te.side=_n):_.renderBufferDirect(de,J,pe,te,L,Oe),L.onAfterRender(_,J,de,pe,te,Oe)}function Vn(L,J,de){J.isScene!==!0&&(J=at);const pe=_e.get(L),te=m.state.lights,Oe=m.state.shadowsArray,Ye=te.state.version,ot=Ie.getParameters(L,te.state,Oe,J,de),rt=Ie.getProgramCacheKey(ot);let St=pe.programs;pe.environment=L.isMeshStandardMaterial?J.environment:null,pe.fog=J.fog,pe.envMap=(L.isMeshStandardMaterial?j:w).get(L.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,St===void 0&&(L.addEventListener("dispose",K),St=new Map,pe.programs=St);let Tt=St.get(rt);if(Tt!==void 0){if(pe.currentProgram===Tt&&pe.lightsStateVersion===Ye)return Qt(L,ot),Tt}else ot.uniforms=Ie.getUniforms(L),L.onBeforeCompile(ot,_),Tt=Ie.acquireProgram(ot,rt),St.set(rt,Tt),pe.uniforms=ot.uniforms;const ct=pe.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ct.clippingPlanes=Ee.uniform),Qt(L,ot),pe.needsLights=An(L),pe.lightsStateVersion=Ye,pe.needsLights&&(ct.ambientLightColor.value=te.state.ambient,ct.lightProbe.value=te.state.probe,ct.directionalLights.value=te.state.directional,ct.directionalLightShadows.value=te.state.directionalShadow,ct.spotLights.value=te.state.spot,ct.spotLightShadows.value=te.state.spotShadow,ct.rectAreaLights.value=te.state.rectArea,ct.ltc_1.value=te.state.rectAreaLTC1,ct.ltc_2.value=te.state.rectAreaLTC2,ct.pointLights.value=te.state.point,ct.pointLightShadows.value=te.state.pointShadow,ct.hemisphereLights.value=te.state.hemi,ct.directionalShadowMap.value=te.state.directionalShadowMap,ct.directionalShadowMatrix.value=te.state.directionalShadowMatrix,ct.spotShadowMap.value=te.state.spotShadowMap,ct.spotLightMatrix.value=te.state.spotLightMatrix,ct.spotLightMap.value=te.state.spotLightMap,ct.pointShadowMap.value=te.state.pointShadowMap,ct.pointShadowMatrix.value=te.state.pointShadowMatrix),pe.currentProgram=Tt,pe.uniformsList=null,Tt}function zt(L){if(L.uniformsList===null){const J=L.currentProgram.getUniforms();L.uniformsList=Yl.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function Qt(L,J){const de=_e.get(L);de.outputColorSpace=J.outputColorSpace,de.batching=J.batching,de.batchingColor=J.batchingColor,de.instancing=J.instancing,de.instancingColor=J.instancingColor,de.instancingMorph=J.instancingMorph,de.skinning=J.skinning,de.morphTargets=J.morphTargets,de.morphNormals=J.morphNormals,de.morphColors=J.morphColors,de.morphTargetsCount=J.morphTargetsCount,de.numClippingPlanes=J.numClippingPlanes,de.numIntersection=J.numClipIntersection,de.vertexAlphas=J.vertexAlphas,de.vertexTangents=J.vertexTangents,de.toneMapping=J.toneMapping}function yn(L,J,de,pe,te){J.isScene!==!0&&(J=at),P.resetTextureUnits();const Oe=J.fog,Ye=pe.isMeshStandardMaterial?J.environment:null,ot=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:hi,rt=(pe.isMeshStandardMaterial?j:w).get(pe.envMap||Ye),St=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Tt=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),ct=!!de.morphAttributes.position,Bt=!!de.morphAttributes.normal,Yt=!!de.morphAttributes.color;let on=ao;pe.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(on=_.toneMapping);const Gn=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,kt=Gn!==void 0?Gn.length:0,ht=_e.get(pe),Vi=m.state.lights;if(ie===!0&&(ce===!0||L!==y)){const jn=L===y&&pe.id===b;Ee.setState(pe,L,jn)}let Ut=!1;pe.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Vi.state.version||ht.outputColorSpace!==ot||te.isBatchedMesh&&ht.batching===!1||!te.isBatchedMesh&&ht.batching===!0||te.isBatchedMesh&&ht.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&ht.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&ht.instancing===!1||!te.isInstancedMesh&&ht.instancing===!0||te.isSkinnedMesh&&ht.skinning===!1||!te.isSkinnedMesh&&ht.skinning===!0||te.isInstancedMesh&&ht.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&ht.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&ht.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&ht.instancingMorph===!1&&te.morphTexture!==null||ht.envMap!==rt||pe.fog===!0&&ht.fog!==Oe||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Ee.numPlanes||ht.numIntersection!==Ee.numIntersection)||ht.vertexAlphas!==St||ht.vertexTangents!==Tt||ht.morphTargets!==ct||ht.morphNormals!==Bt||ht.morphColors!==Yt||ht.toneMapping!==on||ht.morphTargetsCount!==kt)&&(Ut=!0):(Ut=!0,ht.__version=pe.version);let Wn=ht.currentProgram;Ut===!0&&(Wn=Vn(pe,J,te));let ns=!1,ni=!1,bs=!1;const cn=Wn.getUniforms(),Ri=ht.uniforms;if(le.useProgram(Wn.program)&&(ns=!0,ni=!0,bs=!0),pe.id!==b&&(b=pe.id,ni=!0),ns||y!==L){le.buffers.depth.getReversed()?(q.copy(L.projectionMatrix),Gg(q),Wg(q),cn.setValue(R,"projectionMatrix",q)):cn.setValue(R,"projectionMatrix",L.projectionMatrix),cn.setValue(R,"viewMatrix",L.matrixWorldInverse);const is=cn.map.cameraPosition;is!==void 0&&is.setValue(R,Pe.setFromMatrixPosition(L.matrixWorld)),se.logarithmicDepthBuffer&&cn.setValue(R,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&cn.setValue(R,"isOrthographic",L.isOrthographicCamera===!0),y!==L&&(y=L,ni=!0,bs=!0)}if(te.isSkinnedMesh){cn.setOptional(R,te,"bindMatrix"),cn.setOptional(R,te,"bindMatrixInverse");const jn=te.skeleton;jn&&(jn.boneTexture===null&&jn.computeBoneTexture(),cn.setValue(R,"boneTexture",jn.boneTexture,P))}te.isBatchedMesh&&(cn.setOptional(R,te,"batchingTexture"),cn.setValue(R,"batchingTexture",te._matricesTexture,P),cn.setOptional(R,te,"batchingIdTexture"),cn.setValue(R,"batchingIdTexture",te._indirectTexture,P),cn.setOptional(R,te,"batchingColorTexture"),te._colorsTexture!==null&&cn.setValue(R,"batchingColorTexture",te._colorsTexture,P));const vo=de.morphAttributes;if((vo.position!==void 0||vo.normal!==void 0||vo.color!==void 0)&&et.update(te,de,Wn),(ni||ht.receiveShadow!==te.receiveShadow)&&(ht.receiveShadow=te.receiveShadow,cn.setValue(R,"receiveShadow",te.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(Ri.envMap.value=rt,Ri.flipEnvMap.value=rt.isCubeTexture&&rt.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&J.environment!==null&&(Ri.envMapIntensity.value=J.environmentIntensity),ni&&(cn.setValue(R,"toneMappingExposure",_.toneMappingExposure),ht.needsLights&&Xs(Ri,bs),Oe&&pe.fog===!0&&Te.refreshFogUniforms(Ri,Oe),Te.refreshMaterialUniforms(Ri,pe,z,H,m.state.transmissionRenderTarget[L.id]),Yl.upload(R,zt(ht),Ri,P)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Yl.upload(R,zt(ht),Ri,P),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&cn.setValue(R,"center",te.center),cn.setValue(R,"modelViewMatrix",te.modelViewMatrix),cn.setValue(R,"normalMatrix",te.normalMatrix),cn.setValue(R,"modelMatrix",te.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){const jn=pe.uniformsGroups;for(let is=0,ss=jn.length;is<ss;is++){const Xa=jn[is];Y.update(Xa,Wn),Y.bind(Xa,Wn)}}return Wn}function Xs(L,J){L.ambientLightColor.needsUpdate=J,L.lightProbe.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function An(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,J,de){_e.get(L.texture).__webglTexture=J,_e.get(L.depthTexture).__webglTexture=de;const pe=_e.get(L);pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=de===void 0,pe.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,J){const de=_e.get(L);de.__webglFramebuffer=J,de.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,de=0){E=L,A=J,T=de;let pe=!0,te=null,Oe=!1,Ye=!1;if(L){const rt=_e.get(L);if(rt.__useDefaultFramebuffer!==void 0)le.bindFramebuffer(R.FRAMEBUFFER,null),pe=!1;else if(rt.__webglFramebuffer===void 0)P.setupRenderTarget(L);else if(rt.__hasExternalTextures)P.rebindTextures(L,_e.get(L.texture).__webglTexture,_e.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const ct=L.depthTexture;if(rt.__boundDepthTexture!==ct){if(ct!==null&&_e.has(ct)&&(L.width!==ct.image.width||L.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(L)}}const St=L.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(Ye=!0);const Tt=_e.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Tt[J])?te=Tt[J][de]:te=Tt[J],Oe=!0):L.samples>0&&P.useMultisampledRTT(L)===!1?te=_e.get(L).__webglMultisampledFramebuffer:Array.isArray(Tt)?te=Tt[de]:te=Tt,I.copy(L.viewport),U.copy(L.scissor),k=L.scissorTest}else I.copy(ee).multiplyScalar(z).floor(),U.copy(ye).multiplyScalar(z).floor(),k=W;if(le.bindFramebuffer(R.FRAMEBUFFER,te)&&pe&&le.drawBuffers(L,te),le.viewport(I),le.scissor(U),le.setScissorTest(k),Oe){const rt=_e.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+J,rt.__webglTexture,de)}else if(Ye){const rt=_e.get(L.texture),St=J||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,rt.__webglTexture,de||0,St)}b=-1},this.readRenderTargetPixels=function(L,J,de,pe,te,Oe,Ye){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ot=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ye!==void 0&&(ot=ot[Ye]),ot){le.bindFramebuffer(R.FRAMEBUFFER,ot);try{const rt=L.texture,St=rt.format,Tt=rt.type;if(!se.textureFormatReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-pe&&de>=0&&de<=L.height-te&&R.readPixels(J,de,pe,te,mt.convert(St),mt.convert(Tt),Oe)}finally{const rt=E!==null?_e.get(E).__webglFramebuffer:null;le.bindFramebuffer(R.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(L,J,de,pe,te,Oe,Ye){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ot=_e.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ye!==void 0&&(ot=ot[Ye]),ot){const rt=L.texture,St=rt.format,Tt=rt.type;if(!se.textureFormatReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=L.width-pe&&de>=0&&de<=L.height-te){le.bindFramebuffer(R.FRAMEBUFFER,ot);const ct=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.bufferData(R.PIXEL_PACK_BUFFER,Oe.byteLength,R.STREAM_READ),R.readPixels(J,de,pe,te,mt.convert(St),mt.convert(Tt),0);const Bt=E!==null?_e.get(E).__webglFramebuffer:null;le.bindFramebuffer(R.FRAMEBUFFER,Bt);const Yt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Vg(R,Yt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ct),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Oe),R.deleteBuffer(ct),R.deleteSync(Yt),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,J=null,de=0){L.isTexture!==!0&&(aa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,L=arguments[1]);const pe=Math.pow(2,-de),te=Math.floor(L.image.width*pe),Oe=Math.floor(L.image.height*pe),Ye=J!==null?J.x:0,ot=J!==null?J.y:0;P.setTexture2D(L,0),R.copyTexSubImage2D(R.TEXTURE_2D,de,0,0,Ye,ot,te,Oe),le.unbindTexture()},this.copyTextureToTexture=function(L,J,de=null,pe=null,te=0){L.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture function signature has changed."),pe=arguments[0]||null,L=arguments[1],J=arguments[2],te=arguments[3]||0,de=null);let Oe,Ye,ot,rt,St,Tt,ct,Bt,Yt;const on=L.isCompressedTexture?L.mipmaps[te]:L.image;de!==null?(Oe=de.max.x-de.min.x,Ye=de.max.y-de.min.y,ot=de.isBox3?de.max.z-de.min.z:1,rt=de.min.x,St=de.min.y,Tt=de.isBox3?de.min.z:0):(Oe=on.width,Ye=on.height,ot=on.depth||1,rt=0,St=0,Tt=0),pe!==null?(ct=pe.x,Bt=pe.y,Yt=pe.z):(ct=0,Bt=0,Yt=0);const Gn=mt.convert(J.format),kt=mt.convert(J.type);let ht;J.isData3DTexture?(P.setTexture3D(J,0),ht=R.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(P.setTexture2DArray(J,0),ht=R.TEXTURE_2D_ARRAY):(P.setTexture2D(J,0),ht=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,J.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,J.unpackAlignment);const Vi=R.getParameter(R.UNPACK_ROW_LENGTH),Ut=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Wn=R.getParameter(R.UNPACK_SKIP_PIXELS),ns=R.getParameter(R.UNPACK_SKIP_ROWS),ni=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,on.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,on.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,rt),R.pixelStorei(R.UNPACK_SKIP_ROWS,St),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Tt);const bs=L.isDataArrayTexture||L.isData3DTexture,cn=J.isDataArrayTexture||J.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const Ri=_e.get(L),vo=_e.get(J),jn=_e.get(Ri.__renderTarget),is=_e.get(vo.__renderTarget);le.bindFramebuffer(R.READ_FRAMEBUFFER,jn.__webglFramebuffer),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,is.__webglFramebuffer);for(let ss=0;ss<ot;ss++)bs&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.get(L).__webglTexture,te,Tt+ss),L.isDepthTexture?(cn&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_e.get(J).__webglTexture,te,Yt+ss),R.blitFramebuffer(rt,St,Oe,Ye,ct,Bt,Oe,Ye,R.DEPTH_BUFFER_BIT,R.NEAREST)):cn?R.copyTexSubImage3D(ht,te,ct,Bt,Yt+ss,rt,St,Oe,Ye):R.copyTexSubImage2D(ht,te,ct,Bt,Yt+ss,rt,St,Oe,Ye);le.bindFramebuffer(R.READ_FRAMEBUFFER,null),le.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else cn?L.isDataTexture||L.isData3DTexture?R.texSubImage3D(ht,te,ct,Bt,Yt,Oe,Ye,ot,Gn,kt,on.data):J.isCompressedArrayTexture?R.compressedTexSubImage3D(ht,te,ct,Bt,Yt,Oe,Ye,ot,Gn,on.data):R.texSubImage3D(ht,te,ct,Bt,Yt,Oe,Ye,ot,Gn,kt,on):L.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,te,ct,Bt,Oe,Ye,Gn,kt,on.data):L.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,te,ct,Bt,on.width,on.height,Gn,on.data):R.texSubImage2D(R.TEXTURE_2D,te,ct,Bt,Oe,Ye,Gn,kt,on);R.pixelStorei(R.UNPACK_ROW_LENGTH,Vi),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ut),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wn),R.pixelStorei(R.UNPACK_SKIP_ROWS,ns),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ni),te===0&&J.generateMipmaps&&R.generateMipmap(ht),le.unbindTexture()},this.copyTextureToTexture3D=function(L,J,de=null,pe=null,te=0){return L.isTexture!==!0&&(aa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),de=arguments[0]||null,pe=arguments[1]||null,L=arguments[2],J=arguments[3],te=arguments[4]||0),aa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,J,de,pe,te)},this.initRenderTarget=function(L){_e.get(L).__webglFramebuffer===void 0&&P.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?P.setTextureCube(L,0):L.isData3DTexture?P.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?P.setTexture2DArray(L,0):P.setTexture2D(L,0),le.unbindTexture()},this.resetState=function(){A=0,T=0,E=null,le.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}}class pf{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new pf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class X0 extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class q0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,o=this.stride;i<o;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ri=new C;class Ca{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyMatrix4(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.applyNormalMatrix(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ri.fromBufferAttribute(this,t),ri.transformDirection(e),this.setXYZ(t,ri.x,ri.y,ri.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=tn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ji(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=tn(t,this.array),n=tn(n,this.array),i=tn(i,this.array),o=tn(o,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=o,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ca(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)t.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ba extends zi{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ir;const qr=new C,sr=new C,or=new C,rr=new we,$r=new we,$0=new dt,dl=new C,Yr=new C,pl=new C,np=new we,vh=new we,ip=new we;class yc extends fn{constructor(e=new Ba){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new qt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new q0(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new Ca(n,3,0,!1)),ir.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new we(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),$0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-or.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;ml(dl.set(-.5,-.5,0),or,r,sr,i,o),ml(Yr.set(.5,-.5,0),or,r,sr,i,o),ml(pl.set(.5,.5,0),or,r,sr,i,o),np.set(0,0),vh.set(1,0),ip.set(1,1);let a=e.ray.intersectTriangle(dl,Yr,pl,!1,qr);if(a===null&&(ml(Yr.set(-.5,.5,0),or,r,sr,i,o),vh.set(0,1),a=e.ray.intersectTriangle(dl,pl,Yr,!1,qr),a===null))return;const l=e.ray.origin.distanceTo(qr);l<e.near||l>e.far||t.push({distance:l,point:qr.clone(),uv:Ui.getInterpolation(qr,dl,Yr,pl,np,vh,ip,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ml(s,e,t,n,i,o){rr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?($r.x=o*rr.x-i*rr.y,$r.y=i*rr.x+o*rr.y):$r.copy(rr),s.copy(e),s.x+=$r.x,s.y+=$r.y,s.applyMatrix4($0)}const gl=new C,sp=new C;class ZM extends fn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);const t=e.levels;for(let n=0,i=t.length;n<i;n++){const o=t[n];this.addLevel(o.object.clone(),o.distance,o.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);const i=this.levels;let o;for(o=0;o<i.length&&!(t<i[o].distance);o++);return i.splice(o,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){const t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){const i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){const t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let o=t[n].distance;if(t[n].object.visible&&(o-=o*t[n].hysteresis),e<o)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){gl.setFromMatrixPosition(this.matrixWorld);const i=e.ray.origin.distanceTo(gl);this.getObjectForDistance(i).raycast(e,t)}}update(e){const t=this.levels;if(t.length>1){gl.setFromMatrixPosition(e.matrixWorld),sp.setFromMatrixPosition(this.matrixWorld);const n=gl.distanceTo(sp)/e.zoom;t[0].object.visible=!0;let i,o;for(i=1,o=t.length;i<o;i++){let r=t[i].distance;if(t[i].object.visible&&(r-=r*t[i].hysteresis),n>=r)t[i-1].object.visible=!1,t[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<o;i++)t[i].object.visible=!1}}toJSON(e){const t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];const n=this.levels;for(let i=0,o=n.length;i<o;i++){const r=n[i];t.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return t}}const op=new C,rp=new Xt,ap=new Xt,JM=new C,lp=new dt,vl=new C,xh=new xs,cp=new dt,_h=new Oa;class QM extends ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=od,this.bindMatrix=new dt,this.bindMatrixInverse=new dt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vs),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingBox.expandByPoint(vl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xs),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,vl),this.boundingSphere.expandByPoint(vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xh.copy(this.boundingSphere),xh.applyMatrix4(i),e.ray.intersectsSphere(xh)!==!1&&(cp.copy(i).invert(),_h.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&_h.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_h)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Xt,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const o=1/e.manhattanLength();o!==1/0?e.multiplyScalar(o):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===od?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;rp.fromBufferAttribute(i.attributes.skinIndex,e),ap.fromBufferAttribute(i.attributes.skinWeight,e),op.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let o=0;o<4;o++){const r=ap.getComponent(o);if(r!==0){const a=rp.getComponent(o);lp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(JM.copy(op).applyMatrix4(lp),r)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Y0 extends fn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Sc extends In{constructor(e=null,t=1,n=1,i,o,r,a,l,c=Yn,h=Yn,f,u){super(null,r,a,l,c,h,i,o,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const hp=new dt,ey=new dt;class mf{constructor(e=[],t=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new dt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new dt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let o=0,r=e.length;o<r;o++){const a=e[o]?e[o].matrixWorld:ey;hp.multiplyMatrices(a,t[o]),hp.toArray(n,o*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new mf(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Sc(t,e,e,Si,es);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const o=e.bones[n];let r=t[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new Y0),this.bones.push(r),this.boneInverses.push(new dt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,o=t.length;i<o;i++){const r=t[i];e.bones.push(r.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Nu extends Nt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ar=new dt,up=new dt,xl=[],fp=new vs,ty=new dt,jr=new ve,Kr=new xs;class us extends ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ty)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),fp.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union(fp)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Kr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Kr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),e.ray.intersectsSphere(Kr)!==!1))for(let o=0;o<i;o++){this.getMatrixAt(o,ar),up.multiplyMatrices(n,ar),jr.matrixWorld=up,jr.raycast(e,xl);for(let r=0,a=xl.length;r<a;r++){const l=xl[r];l.instanceId=o,l.object=this,t.push(l)}xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sc(new Float32Array(i*this.count),i,this.count,sf,es));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=i*e;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class bc extends zi{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const nc=new C,ic=new C,dp=new dt,Zr=new Oa,_l=new xs,Mh=new C,pp=new C;class gf extends fn{constructor(e=new qt,t=new bc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,o=t.count;i<o;i++)nc.fromBufferAttribute(t,i-1),ic.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=nc.distanceTo(ic);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(i),_l.radius+=o,e.ray.intersectsSphere(_l)===!1)return;dp.copy(i).invert(),Zr.copy(e.ray).applyMatrix4(dp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const g=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let x=g,v=d-1;x<v;x+=c){const m=h.getX(x),p=h.getX(x+1),S=Ml(this,e,Zr,l,m,p);S&&t.push(S)}if(this.isLineLoop){const x=h.getX(d-1),v=h.getX(g),m=Ml(this,e,Zr,l,x,v);m&&t.push(m)}}else{const g=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let x=g,v=d-1;x<v;x+=c){const m=Ml(this,e,Zr,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){const x=Ml(this,e,Zr,l,d-1,g);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Ml(s,e,t,n,i,o){const r=s.geometry.attributes.position;if(nc.fromBufferAttribute(r,i),ic.fromBufferAttribute(r,o),t.distanceSqToSegment(nc,ic,Mh,pp)>n)return;Mh.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Mh);if(!(l<e.near||l>e.far))return{distance:l,point:pp.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const mp=new C,gp=new C;class vf extends gf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,o=t.count;i<o;i+=2)mp.fromBufferAttribute(t,i),gp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+mp.distanceTo(gp);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ny extends gf{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class xf extends zi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const vp=new dt,Uu=new Oa,yl=new xs,Sl=new C;class Fr extends fn{constructor(e=new qt,t=new xf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,o=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(i),yl.radius+=o,e.ray.intersectsSphere(yl)===!1)return;vp.copy(i).invert(),Uu.copy(e.ray).applyMatrix4(vp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),g=Math.min(c.count,r.start+r.count);for(let d=u,x=g;d<x;d++){const v=c.getX(d);Sl.fromBufferAttribute(f,v),xp(Sl,v,l,i,e,t,this)}}else{const u=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let d=u,x=g;d<x;d++)Sl.fromBufferAttribute(f,d),xp(Sl,d,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function xp(s,e,t,n,i,o,r){const a=Uu.distanceSqToPoint(s);if(a<t){const l=new C;Uu.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class vn extends In{constructor(e,t,n,i,o,r,a,l,c){super(e,t,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _s{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),o=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),o+=n.distanceTo(i),t.push(o),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let i=0;const o=n.length;let r;t?r=t:r=e*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],u=n[i+1]-h,g=(r-h)/u;return(i+g)/(o-1)}getTangent(e,t){let i=e-1e-4,o=e+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=t||(r.isVector2?new we:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new C,i=[],o=[],r=[],a=new C,l=new dt;for(let g=0;g<=e;g++){const d=g/e;i[g]=this.getTangentAt(d,new C)}o[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let g=1;g<=e;g++){if(o[g]=o[g-1].clone(),r[g]=r[g-1].clone(),a.crossVectors(i[g-1],i[g]),a.length()>Number.EPSILON){a.normalize();const d=Math.acos(Cn(i[g-1].dot(i[g]),-1,1));o[g].applyMatrix4(l.makeRotationAxis(a,d))}r[g].crossVectors(i[g],o[g])}if(t===!0){let g=Math.acos(Cn(o[0].dot(o[e]),-1,1));g/=e,i[0].dot(a.crossVectors(o[0],o[e]))>0&&(g=-g);for(let d=1;d<=e;d++)o[d].applyMatrix4(l.makeRotationAxis(i[d],g*d)),r[d].crossVectors(i[d],o[d])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class _f extends _s{constructor(e=0,t=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new we){const n=t,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+e*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,g=c-this.aY;l=u*h-g*f+this.aX,c=u*f+g*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class iy extends _f{constructor(e,t,n,i,o,r){super(e,t,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Mf(){let s=0,e=0,t=0,n=0;function i(o,r,a,l){s=o,e=a,t=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,f){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,g=(a-r)/h-(l-r)/(h+f)+(l-a)/f;u*=h,g*=h,i(r,a,u,g)},calc:function(o){const r=o*o,a=r*o;return s+e*o+t*r+n*a}}}const bl=new C,yh=new Mf,Sh=new Mf,bh=new Mf;class ki extends _s{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){const n=t,i=this.points,o=i.length,r=(o-(this.closed?0:1))*e;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(bl.subVectors(i[0],i[1]).add(i[0]),c=bl);const f=i[a%o],u=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(bl.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=bl),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let d=Math.pow(c.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(u),g),v=Math.pow(u.distanceToSquared(h),g);x<1e-4&&(x=1),d<1e-4&&(d=x),v<1e-4&&(v=x),yh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,d,x,v),Sh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,d,x,v),bh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,d,x,v)}else this.curveType==="catmullrom"&&(yh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Sh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),bh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(yh.calc(l),Sh.calc(l),bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _p(s,e,t,n,i){const o=(n-e)*.5,r=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+o+r)*l+(-3*t+3*n-2*o-r)*a+o*s+t}function sy(s,e){const t=1-s;return t*t*e}function oy(s,e){return 2*(1-s)*s*e}function ry(s,e){return s*s*e}function xa(s,e,t,n){return sy(s,e)+oy(s,t)+ry(s,n)}function ay(s,e){const t=1-s;return t*t*t*e}function ly(s,e){const t=1-s;return 3*t*t*s*e}function cy(s,e){return 3*(1-s)*s*s*e}function hy(s,e){return s*s*s*e}function _a(s,e,t,n,i){return ay(s,e)+ly(s,t)+cy(s,n)+hy(s,i)}class j0 extends _s{constructor(e=new we,t=new we,n=new we,i=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new we){const n=t,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(_a(e,i.x,o.x,r.x,a.x),_a(e,i.y,o.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uy extends _s{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){const n=t,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(_a(e,i.x,o.x,r.x,a.x),_a(e,i.y,o.y,r.y,a.y),_a(e,i.z,o.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class K0 extends _s{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fy extends _s{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z0 extends _s{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){const n=t,i=this.v0,o=this.v1,r=this.v2;return n.set(xa(e,i.x,o.x,r.x),xa(e,i.y,o.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class J0 extends _s{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){const n=t,i=this.v0,o=this.v1,r=this.v2;return n.set(xa(e,i.x,o.x,r.x),xa(e,i.y,o.y,r.y),xa(e,i.z,o.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Q0 extends _s{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){const n=t,i=this.points,o=(i.length-1)*e,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],f=i[r>i.length-3?i.length-1:r+2];return n.set(_p(a,l.x,c.x,h.x,f.x),_p(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new we().fromArray(i))}return this}}var sc=Object.freeze({__proto__:null,ArcCurve:iy,CatmullRomCurve3:ki,CubicBezierCurve:j0,CubicBezierCurve3:uy,EllipseCurve:_f,LineCurve:K0,LineCurve3:fy,QuadraticBezierCurve:Z0,QuadraticBezierCurve3:J0,SplineCurve:Q0});class dy extends _s{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sc[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,t)}o++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new sc[i.type]().fromJSON(i))}return this}}class Fu extends dy{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new K0(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const o=new Z0(this.currentPoint.clone(),new we(e,t),new we(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,o,r){const a=new j0(this.currentPoint.clone(),new we(e,t),new we(n,i),new we(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Q0(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,o,r),this}absarc(e,t,n,i,o,r){return this.absellipse(e,t,n,n,i,o,r),this}ellipse(e,t,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,o,r,a,l),this}absellipse(e,t,n,i,o,r,a,l){const c=new _f(e,t,n,i,o,r,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class yf extends qt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Cn(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/t,f=new C,u=new we,g=new C,d=new C,x=new C;let v=0,m=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:v=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,g.x=m*1,g.y=-v,g.z=m*0,x.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:v=e[p+1].x-e[p].x,m=e[p+1].y-e[p].y,g.x=m*1,g.y=-v,g.z=m*0,d.copy(g),g.x+=x.x,g.y+=x.y,g.z+=x.z,g.normalize(),l.push(g.x,g.y,g.z),x.copy(d)}for(let p=0;p<=t;p++){const S=n+p*h*i,_=Math.sin(S),D=Math.cos(S);for(let A=0;A<=e.length-1;A++){f.x=e[A].x*_,f.y=e[A].y,f.z=e[A].x*D,r.push(f.x,f.y,f.z),u.x=p/t,u.y=A/(e.length-1),a.push(u.x,u.y);const T=l[3*A+0]*_,E=l[3*A+1],b=l[3*A+0]*D;c.push(T,E,b)}}for(let p=0;p<t;p++)for(let S=0;S<e.length-1;S++){const _=S+p*e.length,D=_,A=_+e.length,T=_+e.length+1,E=_+1;o.push(D,A,E),o.push(T,E,A)}this.setIndex(o),this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yf(e.points,e.segments,e.phiStart,e.phiLength)}}class gs extends yf{constructor(e=1,t=1,n=4,i=8){const o=new Fu;o.absarc(0,-t/2,e,Math.PI*1.5,0),o.absarc(0,t/2,e,0,Math.PI*.5),super(o.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new gs(e.radius,e.length,e.capSegments,e.radialSegments)}}class wc extends qt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const o=[],r=[],a=[],l=[],c=new C,h=new we;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){const g=n+f/t*i;c.x=e*Math.cos(g),c.y=e*Math.sin(g),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/e+1)/2,h.y=(r[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)o.push(f,f+1,0);this.setIndex(o),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class pn extends qt{constructor(e=1,t=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],f=[],u=[],g=[];let d=0;const x=[],v=n/2;let m=0;p(),r===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(g,2));function p(){const _=new C,D=new C;let A=0;const T=(t-e)/n;for(let E=0;E<=o;E++){const b=[],y=E/o,I=y*(t-e)+e;for(let U=0;U<=i;U++){const k=U/i,G=k*l+a,O=Math.sin(G),N=Math.cos(G);D.x=I*O,D.y=-y*n+v,D.z=I*N,f.push(D.x,D.y,D.z),_.set(O,T,N).normalize(),u.push(_.x,_.y,_.z),g.push(k,1-y),b.push(d++)}x.push(b)}for(let E=0;E<i;E++)for(let b=0;b<o;b++){const y=x[b][E],I=x[b+1][E],U=x[b+1][E+1],k=x[b][E+1];(e>0||b!==0)&&(h.push(y,I,k),A+=3),(t>0||b!==o-1)&&(h.push(I,U,k),A+=3)}c.addGroup(m,A,0),m+=A}function S(_){const D=d,A=new we,T=new C;let E=0;const b=_===!0?e:t,y=_===!0?1:-1;for(let U=1;U<=i;U++)f.push(0,v*y,0),u.push(0,y,0),g.push(.5,.5),d++;const I=d;for(let U=0;U<=i;U++){const G=U/i*l+a,O=Math.cos(G),N=Math.sin(G);T.x=b*N,T.y=v*y,T.z=b*O,f.push(T.x,T.y,T.z),u.push(0,y,0),A.x=O*.5+.5,A.y=N*.5*y+.5,g.push(A.x,A.y),d++}for(let U=0;U<i;U++){const k=D+U,G=I+U;_===!0?h.push(G,G+1,k):h.push(G+1,G,k),E+=3}c.addGroup(m,E,_===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bo extends pn{constructor(e=1,t=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Bo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sf extends qt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const o=[],r=[];a(i),c(n),h(),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(o.slice(),3)),this.setAttribute("uv",new _t(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const S=new C,_=new C,D=new C;for(let A=0;A<t.length;A+=3)g(t[A+0],S),g(t[A+1],_),g(t[A+2],D),l(S,_,D,p)}function l(p,S,_,D){const A=D+1,T=[];for(let E=0;E<=A;E++){T[E]=[];const b=p.clone().lerp(_,E/A),y=S.clone().lerp(_,E/A),I=A-E;for(let U=0;U<=I;U++)U===0&&E===A?T[E][U]=b:T[E][U]=b.clone().lerp(y,U/I)}for(let E=0;E<A;E++)for(let b=0;b<2*(A-E)-1;b++){const y=Math.floor(b/2);b%2===0?(u(T[E][y+1]),u(T[E+1][y]),u(T[E][y])):(u(T[E][y+1]),u(T[E+1][y+1]),u(T[E+1][y]))}}function c(p){const S=new C;for(let _=0;_<o.length;_+=3)S.x=o[_+0],S.y=o[_+1],S.z=o[_+2],S.normalize().multiplyScalar(p),o[_+0]=S.x,o[_+1]=S.y,o[_+2]=S.z}function h(){const p=new C;for(let S=0;S<o.length;S+=3){p.x=o[S+0],p.y=o[S+1],p.z=o[S+2];const _=v(p)/2/Math.PI+.5,D=m(p)/Math.PI+.5;r.push(_,1-D)}d(),f()}function f(){for(let p=0;p<r.length;p+=6){const S=r[p+0],_=r[p+2],D=r[p+4],A=Math.max(S,_,D),T=Math.min(S,_,D);A>.9&&T<.1&&(S<.2&&(r[p+0]+=1),_<.2&&(r[p+2]+=1),D<.2&&(r[p+4]+=1))}}function u(p){o.push(p.x,p.y,p.z)}function g(p,S){const _=p*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function d(){const p=new C,S=new C,_=new C,D=new C,A=new we,T=new we,E=new we;for(let b=0,y=0;b<o.length;b+=9,y+=6){p.set(o[b+0],o[b+1],o[b+2]),S.set(o[b+3],o[b+4],o[b+5]),_.set(o[b+6],o[b+7],o[b+8]),A.set(r[y+0],r[y+1]),T.set(r[y+2],r[y+3]),E.set(r[y+4],r[y+5]),D.copy(p).add(S).add(_).divideScalar(3);const I=v(D);x(A,y+0,p,I),x(T,y+2,S,I),x(E,y+4,_,I)}}function x(p,S,_,D){D<0&&p.x===1&&(r[S]=p.x-1),_.x===0&&_.z===0&&(r[S]=D/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sf(e.vertices,e.indices,e.radius,e.details)}}class Fs extends Fu{constructor(e){super(e),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new Fu().fromJSON(i))}return this}}const py={triangulate:function(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let o=em(s,0,i,t,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,f,u,g;if(n&&(o=_y(s,e,o,t)),s.length>80*t){a=c=s[0],l=h=s[1];for(let d=t;d<i;d+=t)f=s[d],u=s[d+1],f<a&&(a=f),u<l&&(l=u),f>c&&(c=f),u>h&&(h=u);g=Math.max(c-a,h-l),g=g!==0?32767/g:0}return Pa(o,r,t,a,l,g,0),r}};function em(s,e,t,n,i){let o,r;if(i===Py(s,e,t,n)>0)for(o=e;o<t;o+=n)r=Mp(o,s[o],s[o+1],r);else for(o=t-n;o>=e;o-=n)r=Mp(o,s[o],s[o+1],r);return r&&Tc(r,r.next)&&(Ia(r),r=r.next),r}function Oo(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Tc(t,t.next)||mn(t.prev,t,t.next)===0)){if(Ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(s,e,t,n,i,o,r){if(!s)return;!r&&o&&wy(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?gy(s,n,i,o):my(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Ia(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=vy(Oo(s),e,t),Pa(s,e,t,n,i,o,2)):r===2&&xy(s,e,t,n,i,o):Pa(Oo(s),e,t,n,i,o,1);break}}}function my(s){const e=s.prev,t=s,n=s.next;if(mn(e,t,n)>=0)return!1;const i=e.x,o=t.x,r=n.x,a=e.y,l=t.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,f=a<l?a<c?a:c:l<c?l:c,u=i>o?i>r?i:r:o>r?o:r,g=a>l?a>c?a:c:l>c?l:c;let d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=g&&ur(i,a,o,l,r,c,d.x,d.y)&&mn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function gy(s,e,t,n){const i=s.prev,o=s,r=s.next;if(mn(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,f=o.y,u=r.y,g=a<l?a<c?a:c:l<c?l:c,d=h<f?h<u?h:u:f<u?f:u,x=a>l?a>c?a:c:l>c?l:c,v=h>f?h>u?h:u:f>u?f:u,m=zu(g,d,e,t,n),p=zu(x,v,e,t,n);let S=s.prevZ,_=s.nextZ;for(;S&&S.z>=m&&_&&_.z<=p;){if(S.x>=g&&S.x<=x&&S.y>=d&&S.y<=v&&S!==i&&S!==r&&ur(a,h,l,f,c,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=g&&_.x<=x&&_.y>=d&&_.y<=v&&_!==i&&_!==r&&ur(a,h,l,f,c,u,_.x,_.y)&&mn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=m;){if(S.x>=g&&S.x<=x&&S.y>=d&&S.y<=v&&S!==i&&S!==r&&ur(a,h,l,f,c,u,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=p;){if(_.x>=g&&_.x<=x&&_.y>=d&&_.y<=v&&_!==i&&_!==r&&ur(a,h,l,f,c,u,_.x,_.y)&&mn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function vy(s,e,t){let n=s;do{const i=n.prev,o=n.next.next;!Tc(i,o)&&tm(i,n,n.next,o)&&La(i,o)&&La(o,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(o.i/t|0),Ia(n),Ia(n.next),n=s=o),n=n.next}while(n!==s);return Oo(n)}function xy(s,e,t,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&Ay(r,a)){let l=nm(r,a);r=Oo(r,r.next),l=Oo(l,l.next),Pa(r,e,t,n,i,o,0),Pa(l,e,t,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function _y(s,e,t,n){const i=[];let o,r,a,l,c;for(o=0,r=e.length;o<r;o++)a=e[o]*n,l=o<r-1?e[o+1]*n:s.length,c=em(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Ey(c));for(i.sort(My),o=0;o<i.length;o++)t=yy(i[o],t);return t}function My(s,e){return s.x-e.x}function yy(s,e){const t=Sy(s,e);if(!t)return e;const n=nm(t,s);return Oo(n,n.next),Oo(t,t.next)}function Sy(s,e){let t=e,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=o&&u>n&&(n=u,i=t.x<t.next.x?t:t.next,u===o))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,f;t=i;do o>=t.x&&t.x>=l&&o!==t.x&&ur(r<c?o:n,r,l,c,r<c?n:o,r,t.x,t.y)&&(f=Math.abs(r-t.y)/(o-t.x),La(t,s)&&(f<h||f===h&&(t.x>i.x||t.x===i.x&&by(i,t)))&&(i=t,h=f)),t=t.next;while(t!==a);return i}function by(s,e){return mn(s.prev,s,e.prev)<0&&mn(e.next,s,s.next)<0}function wy(s,e,t,n){let i=s;do i.z===0&&(i.z=zu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ty(i)}function Ty(s){let e,t,n,i,o,r,a,l,c=1;do{for(t=s,s=null,o=null,r=0;t;){for(r++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;t=n}o.nextZ=null,c*=2}while(r>1);return s}function zu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ey(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ur(s,e,t,n,i,o,r,a){return(i-r)*(e-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(t-r)*(e-a)&&(t-r)*(o-a)>=(i-r)*(n-a)}function Ay(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ry(s,e)&&(La(s,e)&&La(e,s)&&Cy(s,e)&&(mn(s.prev,s,e.prev)||mn(s,e.prev,e))||Tc(s,e)&&mn(s.prev,s,s.next)>0&&mn(e.prev,e,e.next)>0)}function mn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Tc(s,e){return s.x===e.x&&s.y===e.y}function tm(s,e,t,n){const i=Tl(mn(s,e,t)),o=Tl(mn(s,e,n)),r=Tl(mn(t,n,s)),a=Tl(mn(t,n,e));return!!(i!==o&&r!==a||i===0&&wl(s,t,e)||o===0&&wl(s,n,e)||r===0&&wl(t,s,n)||a===0&&wl(t,e,n))}function wl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Tl(s){return s>0?1:s<0?-1:0}function Ry(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&tm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function La(s,e){return mn(s.prev,s,s.next)<0?mn(s,e,s.next)>=0&&mn(s,s.prev,e)>=0:mn(s,e,s.prev)<0||mn(s,s.next,e)<0}function Cy(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,o=(s.y+e.y)/2;do t.y>o!=t.next.y>o&&t.next.y!==t.y&&i<(t.next.x-t.x)*(o-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function nm(s,e){const t=new Ou(s.i,s.x,s.y),n=new Ou(e.i,e.x,e.y),i=s.next,o=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,o.next=n,n.prev=o,n}function Mp(s,e,t,n){const i=new Ou(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ia(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ou(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Py(s,e,t,n){let i=0;for(let o=e,r=t-n;o<t;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class lo{static area(e){const t=e.length;let n=0;for(let i=t-1,o=0;o<t;i=o++)n+=e[i].x*e[o].y-e[o].x*e[i].y;return n*.5}static isClockWise(e){return lo.area(e)<0}static triangulateShape(e,t){const n=[],i=[],o=[];yp(e),Sp(n,e);let r=e.length;t.forEach(yp);for(let l=0;l<t.length;l++)i.push(r),r+=t[l].length,Sp(n,t[l]);const a=py.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function yp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Sp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Rr extends qt{constructor(e=new Fs([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r(c)}this.setAttribute("position",new _t(i,3)),this.setAttribute("uv",new _t(o,2)),this.computeVertexNormals();function r(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:g-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Ly;let S,_=!1,D,A,T,E;m&&(S=m.getSpacedPoints(h),_=!0,u=!1,D=m.computeFrenetFrames(h,!1),A=new C,T=new C,E=new C),u||(v=0,g=0,d=0,x=0);const b=a.extractPoints(c);let y=b.shape;const I=b.holes;if(!lo.isClockWise(y)){y=y.reverse();for(let Me=0,Z=I.length;Me<Z;Me++){const R=I[Me];lo.isClockWise(R)&&(I[Me]=R.reverse())}}const k=lo.triangulateShape(y,I),G=y;for(let Me=0,Z=I.length;Me<Z;Me++){const R=I[Me];y=y.concat(R)}function O(Me,Z,R){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),Me.clone().addScaledVector(Z,R)}const N=y.length,H=k.length;function z(Me,Z,R){let ae,ne,se;const le=Me.x-Z.x,Le=Me.y-Z.y,_e=R.x-Me.x,P=R.y-Me.y,w=le*le+Le*Le,j=le*P-Le*_e;if(Math.abs(j)>Number.EPSILON){const he=Math.sqrt(w),fe=Math.sqrt(_e*_e+P*P),me=Z.x-Le/he,Ie=Z.y+le/he,Te=R.x-P/fe,De=R.y+_e/fe,st=((Te-me)*P-(De-Ie)*_e)/(le*P-Le*_e);ae=me+le*st-Me.x,ne=Ie+Le*st-Me.y;const Ee=ae*ae+ne*ne;if(Ee<=2)return new we(ae,ne);se=Math.sqrt(Ee/2)}else{let he=!1;le>Number.EPSILON?_e>Number.EPSILON&&(he=!0):le<-Number.EPSILON?_e<-Number.EPSILON&&(he=!0):Math.sign(Le)===Math.sign(P)&&(he=!0),he?(ae=-Le,ne=le,se=Math.sqrt(w)):(ae=le,ne=Le,se=Math.sqrt(w/2))}return new we(ae/se,ne/se)}const Q=[];for(let Me=0,Z=G.length,R=Z-1,ae=Me+1;Me<Z;Me++,R++,ae++)R===Z&&(R=0),ae===Z&&(ae=0),Q[Me]=z(G[Me],G[R],G[ae]);const V=[];let ee,ye=Q.concat();for(let Me=0,Z=I.length;Me<Z;Me++){const R=I[Me];ee=[];for(let ae=0,ne=R.length,se=ne-1,le=ae+1;ae<ne;ae++,se++,le++)se===ne&&(se=0),le===ne&&(le=0),ee[ae]=z(R[ae],R[se],R[le]);V.push(ee),ye=ye.concat(ee)}for(let Me=0;Me<v;Me++){const Z=Me/v,R=g*Math.cos(Z*Math.PI/2),ae=d*Math.sin(Z*Math.PI/2)+x;for(let ne=0,se=G.length;ne<se;ne++){const le=O(G[ne],Q[ne],ae);q(le.x,le.y,-R)}for(let ne=0,se=I.length;ne<se;ne++){const le=I[ne];ee=V[ne];for(let Le=0,_e=le.length;Le<_e;Le++){const P=O(le[Le],ee[Le],ae);q(P.x,P.y,-R)}}}const W=d+x;for(let Me=0;Me<N;Me++){const Z=u?O(y[Me],ye[Me],W):y[Me];_?(T.copy(D.normals[0]).multiplyScalar(Z.x),A.copy(D.binormals[0]).multiplyScalar(Z.y),E.copy(S[0]).add(T).add(A),q(E.x,E.y,E.z)):q(Z.x,Z.y,0)}for(let Me=1;Me<=h;Me++)for(let Z=0;Z<N;Z++){const R=u?O(y[Z],ye[Z],W):y[Z];_?(T.copy(D.normals[Me]).multiplyScalar(R.x),A.copy(D.binormals[Me]).multiplyScalar(R.y),E.copy(S[Me]).add(T).add(A),q(E.x,E.y,E.z)):q(R.x,R.y,f/h*Me)}for(let Me=v-1;Me>=0;Me--){const Z=Me/v,R=g*Math.cos(Z*Math.PI/2),ae=d*Math.sin(Z*Math.PI/2)+x;for(let ne=0,se=G.length;ne<se;ne++){const le=O(G[ne],Q[ne],ae);q(le.x,le.y,f+R)}for(let ne=0,se=I.length;ne<se;ne++){const le=I[ne];ee=V[ne];for(let Le=0,_e=le.length;Le<_e;Le++){const P=O(le[Le],ee[Le],ae);_?q(P.x,P.y+S[h-1].y,S[h-1].x+R):q(P.x,P.y,f+R)}}}F(),ie();function F(){const Me=i.length/3;if(u){let Z=0,R=N*Z;for(let ae=0;ae<H;ae++){const ne=k[ae];re(ne[2]+R,ne[1]+R,ne[0]+R)}Z=h+v*2,R=N*Z;for(let ae=0;ae<H;ae++){const ne=k[ae];re(ne[0]+R,ne[1]+R,ne[2]+R)}}else{for(let Z=0;Z<H;Z++){const R=k[Z];re(R[2],R[1],R[0])}for(let Z=0;Z<H;Z++){const R=k[Z];re(R[0]+N*h,R[1]+N*h,R[2]+N*h)}}n.addGroup(Me,i.length/3-Me,0)}function ie(){const Me=i.length/3;let Z=0;ce(G,Z),Z+=G.length;for(let R=0,ae=I.length;R<ae;R++){const ne=I[R];ce(ne,Z),Z+=ne.length}n.addGroup(Me,i.length/3-Me,1)}function ce(Me,Z){let R=Me.length;for(;--R>=0;){const ae=R;let ne=R-1;ne<0&&(ne=Me.length-1);for(let se=0,le=h+v*2;se<le;se++){const Le=N*se,_e=N*(se+1),P=Z+ae+Le,w=Z+ne+Le,j=Z+ne+_e,he=Z+ae+_e;Pe(P,w,j,he)}}}function q(Me,Z,R){l.push(Me),l.push(Z),l.push(R)}function re(Me,Z,R){Fe(Me),Fe(Z),Fe(R);const ae=i.length/3,ne=p.generateTopUV(n,i,ae-3,ae-2,ae-1);at(ne[0]),at(ne[1]),at(ne[2])}function Pe(Me,Z,R,ae){Fe(Me),Fe(Z),Fe(ae),Fe(Z),Fe(R),Fe(ae);const ne=i.length/3,se=p.generateSideWallUV(n,i,ne-6,ne-3,ne-2,ne-1);at(se[0]),at(se[1]),at(se[3]),at(se[1]),at(se[2]),at(se[3])}function Fe(Me){i.push(l[Me*3+0]),i.push(l[Me*3+1]),i.push(l[Me*3+2])}function at(Me){o.push(Me.x),o.push(Me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Iy(t,n,e)}static fromJSON(e,t){const n=[];for(let o=0,r=e.shapes.length;o<r;o++){const a=t[e.shapes[o]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new sc[i.type]().fromJSON(i)),new Rr(n,e.options)}}const Ly={generateTopUV:function(s,e,t,n,i){const o=e[t*3],r=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new we(o,r),new we(a,l),new we(c,h)]},generateSideWallUV:function(s,e,t,n,i,o){const r=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[i*3],g=e[i*3+1],d=e[i*3+2],x=e[o*3],v=e[o*3+1],m=e[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new we(r,1-l),new we(c,1-f),new we(u,1-d),new we(x,1-m)]:[new we(a,1-l),new we(h,1-f),new we(g,1-d),new we(v,1-m)]}};function Iy(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];t.shapes.push(o.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ec extends Sf{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ec(e.radius,e.detail)}}class bf extends qt{constructor(e=.5,t=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let f=e;const u=(t-e)/i,g=new C,d=new we;for(let x=0;x<=i;x++){for(let v=0;v<=n;v++){const m=o+v/n*r;g.x=f*Math.cos(m),g.y=f*Math.sin(m),l.push(g.x,g.y,g.z),c.push(0,0,1),d.x=(g.x/t+1)/2,d.y=(g.y/t+1)/2,h.push(d.x,d.y)}f+=u}for(let x=0;x<i;x++){const v=x*(n+1);for(let m=0;m<n;m++){const p=m+v,S=p,_=p+n+1,D=p+n+2,A=p+1;a.push(S,_,A),a.push(_,D,A)}}this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Da extends qt{constructor(e=new Fs([new we(0,.5),new we(-.5,-.5),new we(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],i=[],o=[],r=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new _t(i,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(r,2));function c(h){const f=i.length/3,u=h.extractPoints(t);let g=u.shape;const d=u.holes;lo.isClockWise(g)===!1&&(g=g.reverse());for(let v=0,m=d.length;v<m;v++){const p=d[v];lo.isClockWise(p)===!0&&(d[v]=p.reverse())}const x=lo.triangulateShape(g,d);for(let v=0,m=d.length;v<m;v++){const p=d[v];g=g.concat(p)}for(let v=0,m=g.length;v<m;v++){const p=g[v];i.push(p.x,p.y,0),o.push(0,0,1),r.push(p.x,p.y)}for(let v=0,m=x.length;v<m;v++){const p=x[v],S=p[0]+f,_=p[1]+f,D=p[2]+f;n.push(S,_,D),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Dy(t,e)}static fromJSON(e,t){const n=[];for(let i=0,o=e.shapes.length;i<o;i++){const r=t[e.shapes[i]];n.push(r)}return new Da(n,e.curveSegments)}}function Dy(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){const i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}class gn extends qt{constructor(e=1,t=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],f=new C,u=new C,g=[],d=[],x=[],v=[];for(let m=0;m<=n;m++){const p=[],S=m/n;let _=0;m===0&&r===0?_=.5/t:m===n&&l===Math.PI&&(_=-.5/t);for(let D=0;D<=t;D++){const A=D/t;f.x=-e*Math.cos(i+A*o)*Math.sin(r+S*a),f.y=e*Math.cos(r+S*a),f.z=e*Math.sin(i+A*o)*Math.sin(r+S*a),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),v.push(A+_,1-S),p.push(c++)}h.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){const S=h[m][p+1],_=h[m][p],D=h[m+1][p],A=h[m+1][p+1];(m!==0||r>0)&&g.push(S,_,A),(m!==n-1||l<Math.PI)&&g.push(_,D,A)}this.setIndex(g),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ks extends qt{constructor(e=1,t=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new C,f=new C,u=new C;for(let g=0;g<=n;g++)for(let d=0;d<=i;d++){const x=d/i*o,v=g/n*Math.PI*2;f.x=(e+t*Math.cos(v))*Math.cos(x),f.y=(e+t*Math.cos(v))*Math.sin(x),f.z=t*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(d/i),c.push(g/n)}for(let g=1;g<=n;g++)for(let d=1;d<=i;d++){const x=(i+1)*g+d-1,v=(i+1)*(g-1)+d-1,m=(i+1)*(g-1)+d,p=(i+1)*g+d;r.push(x,v,p),r.push(v,m,p)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ks(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ai extends qt{constructor(e=new J0(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),t=64,n=1,i=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:o};const r=e.computeFrenetFrames(t,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,l=new C,c=new we;let h=new C;const f=[],u=[],g=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(g,2));function x(){for(let S=0;S<t;S++)v(S);v(o===!1?t:0),p(),m()}function v(S){h=e.getPointAt(S/t,h);const _=r.normals[S],D=r.binormals[S];for(let A=0;A<=i;A++){const T=A/i*Math.PI*2,E=Math.sin(T),b=-Math.cos(T);l.x=b*_.x+E*D.x,l.y=b*_.y+E*D.y,l.z=b*_.z+E*D.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let S=1;S<=t;S++)for(let _=1;_<=i;_++){const D=(i+1)*(S-1)+(_-1),A=(i+1)*S+(_-1),T=(i+1)*S+_,E=(i+1)*(S-1)+_;d.push(D,A,E),d.push(A,T,E)}}function p(){for(let S=0;S<=t;S++)for(let _=0;_<=i;_++)c.x=S/t,c.y=_/i,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Ai(new sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ny extends Jt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}}class Re extends zi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ln extends Re{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new we(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Cn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Uy extends zi{static get type(){return"MeshNormalMaterial"}constructor(e){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lf,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}function El(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Fy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zy(s){function e(i,o){return s[i]-s[o]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bp(s,e,t){const n=s.length,i=new s.constructor(n);for(let o=0,r=0;r!==n;++o){const a=t[o]*e;for(let l=0;l!==e;++l)i[r++]=s[a+l]}return i}function im(s,e,t,n){let i=1,o=s[0];for(;o!==void 0&&o[n]===void 0;)o=s[i++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(e.push(o.time),t.push.apply(t,r)),o=s[i++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(e.push(o.time),r.toArray(t,t.length)),o=s[i++];while(o!==void 0);else do r=o[n],r!==void 0&&(e.push(o.time),t.push(r)),o=s[i++];while(o!==void 0)}class ka{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],o=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=o)){const a=t[1];e<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=o,o=t[--n-1],e>=o)break e}r=n,n=0;break t}break n}for(;n<r;){const a=n+r>>>1;e<t[a]?r=a:n=a+1}if(i=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,i)}return this.interpolate_(n,o,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i;for(let r=0;r!==i;++r)t[r]=n[o+r];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Oy extends ka{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rd,endingEnd:rd}}intervalChanged_(e,t,n){const i=this.parameterPositions;let o=e-2,r=e+1,a=i[o],l=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case ad:o=e,a=2*t-n;break;case ld:o=i.length-2,a=t+i[o]-i[o+1];break;default:o=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:r=e,l=2*n-t;break;case ld:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,d=(n-t)/(i-t),x=d*d,v=x*d,m=-u*v+2*u*x-u*d,p=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*d+1,S=(-1-g)*v+(1.5+g)*x+.5*d,_=g*v-g*x;for(let D=0;D!==a;++D)o[D]=m*r[h+D]+p*r[c+D]+S*r[l+D]+_*r[f+D];return o}}class By extends ka{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),f=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*f+r[l+u]*h;return o}}class ky extends ka{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Ms{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=El(t,this.TimeBufferType),this.values=El(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:El(e.times,Array),values:El(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ky(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new By(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oy(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Aa:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return Gc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let o=0,r=i-1;for(;o!==i&&n[o]<e;)++o;for(;r!==-1&&n[r]>t;)--r;if(++r,o!==0||r!==i){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),e=!1;break}r=l}if(i!==void 0&&Fy(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Gc,o=e.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{const f=a*n,u=f-n,g=f+n;for(let d=0;d!==n;++d){const x=t[f+d];if(x!==t[u+d]||x!==t[g+d]){l=!0;break}}}if(l){if(a!==r){e[r]=e[a];const f=a*n,u=r*n;for(let g=0;g!==n;++g)t[u+g]=t[f+g]}++r}}if(o>0){e[r]=e[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[a+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}Ms.prototype.TimeBufferType=Float32Array;Ms.prototype.ValueBufferType=Float32Array;Ms.prototype.DefaultInterpolation=Aa;class zr extends Ms{constructor(e,t,n){super(e,t,n)}}zr.prototype.ValueTypeName="bool";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Ea;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;class sm extends Ms{}sm.prototype.ValueTypeName="color";class Cr extends Ms{}Cr.prototype.ValueTypeName="number";class Hy extends ka{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let h=c+a;c!==h;c+=4)xi.slerpFlat(o,0,r,c-a,r,c,l);return o}}class Pr extends Ms{InterpolantFactoryMethodLinear(e){return new Hy(this.times,this.values,this.getValueSize(),e)}}Pr.prototype.ValueTypeName="quaternion";Pr.prototype.InterpolantFactoryMethodSmooth=void 0;class Or extends Ms{constructor(e,t,n){super(e,t,n)}}Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Ea;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends Ms{}Lr.prototype.ValueTypeName="vector";class Vy{constructor(e="",t=-1,n=[],i=dg){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Fi(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Wy(n[r]).scale(i));const o=new this(e.name,e.duration,t,e.blendMode);return o.uuid=e.uuid,o}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let o=0,r=n.length;o!==r;++o)t.push(Ms.toJSON(n[o]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const o=t.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=zy(l);l=bp(l,1,h),c=bp(c,1,h),!i&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Cr(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],h=c.name.match(o);if(h&&h.length>1){const f=h[1];let u=i[f];u||(i[f]=u=[]),u.push(c)}}const r=[];for(const a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,g,d,x){if(g.length!==0){const v=[],m=[];im(g,v,m,d),v.length!==0&&x.push(new f(u,v,m))}},i=[],o=e.name||"default",r=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let f=0;f<c.length;f++){const u=c[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const g={};let d;for(d=0;d<u.length;d++)if(u[d].morphTargets)for(let x=0;x<u[d].morphTargets.length;x++)g[u[d].morphTargets[x]]=-1;for(const x in g){const v=[],m=[];for(let p=0;p!==u[d].morphTargets.length;++p){const S=u[d];v.push(S.time),m.push(S.morphTarget===x?1:0)}i.push(new Cr(".morphTargetInfluence["+x+"]",v,m))}l=g.length*r}else{const g=".bones["+t[f].name+"]";n(Lr,g+".position",u,"pos",i),n(Pr,g+".quaternion",u,"rot",i),n(Lr,g+".scale",u,"scl",i)}}return i.length===0?null:new this(o,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const o=this.tracks[n];t=Math.max(t,o.times[o.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Gy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cr;case"vector":case"vector2":case"vector3":case"vector4":return Lr;case"color":return sm;case"quaternion":return Pr;case"bool":case"boolean":return zr;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Wy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Gy(s.type);if(s.times===void 0){const t=[],n=[];im(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const ro={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Xy{constructor(e,t,n){const i=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,o===!1&&i.onStart!==void 0&&i.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,i.onProgress!==void 0&&i.onProgress(h,r,a),r===a&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){const f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){const g=c[f],d=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return d}return null}}}const qy=new Xy;class Br{constructor(e){this.manager=e!==void 0?e:qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,o){n.load(e,i,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ps={};class $y extends Error{constructor(e,t){super(e),this.response=t}}class om extends Br{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=ro.get(e);if(o!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(o),this.manager.itemEnd(e)},0),o;if(Ps[e]!==void 0){Ps[e].push({onLoad:t,onProgress:n,onError:i});return}Ps[e]=[],Ps[e].push({onLoad:t,onProgress:n,onError:i});const r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Ps[e],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),g=u?parseInt(u):0,d=g!==0;let x=0;const v=new ReadableStream({start(m){p();function p(){f.read().then(({done:S,value:_})=>{if(S)m.close();else{x+=_.byteLength;const D=new ProgressEvent("progress",{lengthComputable:d,loaded:x,total:g});for(let A=0,T=h.length;A<T;A++){const E=h[A];E.onProgress&&E.onProgress(D)}m.enqueue(_),p()}},S=>{m.error(S)})}}});return new Response(v)}else throw new $y(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,g=new TextDecoder(u);return c.arrayBuffer().then(d=>g.decode(d))}}}).then(c=>{ro.add(e,c);const h=Ps[e];delete Ps[e];for(let f=0,u=h.length;f<u;f++){const g=h[f];g.onLoad&&g.onLoad(c)}}).catch(c=>{const h=Ps[e];if(h===void 0)throw this.manager.itemError(e),c;delete Ps[e];for(let f=0,u=h.length;f<u;f++){const g=h[f];g.onError&&g.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Yy extends Br{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ro.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;const a=Ra("img");function l(){h(),ro.add(e,this),t&&t(this),o.manager.itemEnd(e)}function c(f){h(),i&&i(f),o.manager.itemError(e),o.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}}class jy extends Br{constructor(e){super(e)}load(e,t,n,i){const o=new In,r=new Yy(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,i),o}}class Ac extends fn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ky extends Ac{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const wh=new dt,wp=new C,Tp=new C;class wf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uf,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tp),t.updateMatrixWorld(),wh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Zy extends wf{constructor(){super(new li(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=e.distance||t.far;(n!==t.fov||i!==t.aspect||o!==t.far)&&(t.fov=n,t.aspect=i,t.far=o,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class rm extends Ac{constructor(e,t,n=0,i=Math.PI/3,o=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Zy}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Ep=new dt,Jr=new C,Th=new C;class Jy extends wf{constructor(){super(new li(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new Xt(2,1,1,1),new Xt(0,1,1,1),new Xt(3,1,1,1),new Xt(1,1,1,1),new Xt(3,0,1,1),new Xt(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,o=e.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Jr),Th.copy(n.position),Th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Th),n.updateMatrixWorld(),i.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Ep.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ep)}}class Ha extends Ac{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Jy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Qy extends wf{constructor(){super(new _c(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class am extends Ac{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Qy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ma{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class e2 extends Br{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ro.get(e);if(r!==void 0){if(o.manager.itemStart(e),r.then){r.then(c=>{t&&t(c),o.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return ro.add(e,c),t&&t(c),o.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ro.remove(e),o.manager.itemError(e),o.manager.itemEnd(e)});ro.add(e,l),o.manager.itemStart(e)}}class lm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ap(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Ap();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Ap(){return performance.now()}const Tf="\\[\\]\\.:\\/",t2=new RegExp("["+Tf+"]","g"),Ef="[^"+Tf+"]",n2="[^"+Tf.replace("\\.","")+"]",i2=/((?:WC+[\/:])*)/.source.replace("WC",Ef),s2=/(WCOD+)?/.source.replace("WCOD",n2),o2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),r2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),a2=new RegExp("^"+i2+s2+o2+r2+"$"),l2=["material","materials","bones","map"];class c2{constructor(e,t,n){const i=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,o=n.length;i!==o;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class nn{constructor(e,t,n){this.path=t,this.parsedPath=n||nn.parseTrackName(t),this.node=nn.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new nn.Composite(e,t,n):new nn(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t2,"")}static parseTrackName(e){const t=a2.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const o=n.nodeName.substring(i+1);l2.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,o=n.length;i!==o;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let o=t.propertyIndex;if(e||(e=nn.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const r=e[i];if(r===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}nn.Composite=c2;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Rp=new dt;class cm{constructor(e,t,n=0,i=1/0){this.ray=new Oa(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new hf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rp),this}intersectObject(e,t=!0,n=[]){return Bu(e,this,n,t),n.sort(Cp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,o=e.length;i<o;i++)Bu(e[i],this,n,t);return n.sort(Cp),n}}function Cp(s,e){return s.distance-e.distance}function Bu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){const o=s.children;for(let r=0,a=o.length;r<a;r++)Bu(o[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ju}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ju);class Rc extends ve{constructor(){const e=Rc.SkyShader,t=new Jt({name:e.name,uniforms:Qi.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:$n,depthWrite:!1});super(new Ht(1,1,1),t),this.isSky=!0}}Rc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};const ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ko{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const h2=new _c(-1,1,1,-1,0,1);class u2 extends qt{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const f2=new u2;class Cc{constructor(e){this._mesh=new ve(f2,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h2)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Af extends ko{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Qi.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Cc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Pp extends ko{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),o.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(i.EQUAL,1,4294967295),o.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),o.buffers.stencil.setLocked(!0)}}class d2 extends ko{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class p2{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new we);this._width=n.width,this._height=n.height,t=new mi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:wi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Af(ya),this.copyPass.material.blending=qn,this.clock=new lm}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,o=this.passes.length;i<o;i++){const r=this.passes[i];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Pp!==void 0&&(r instanceof Pp?n=!0:r instanceof d2&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class m2 extends ko{constructor(e,t,n=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ne}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=i}}const g2={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ir extends ko{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Ne(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new mi(o,r,{type:wi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const u=new mi(o,r,{type:wi});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const g=new mi(o,r,{type:wi});g.texture.name="UnrealBloomPass.v"+f,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),o=Math.round(o/2),r=Math.round(r/2)}const a=g2;this.highPassUniforms=Qi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new we(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=ya;this.copyUniforms=Qi.clone(h.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:bi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ne,this.oldClearAlpha=1,this.basic=new Ln,this.fsQuad=new Cc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,i),this.renderTargetsVertical[o].setSize(n,i),this.separableBlurMaterials[o].uniforms.invSize.value=new we(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,o){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ir.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ir.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=r}getSeperableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new Jt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ir.BlurDirectionX=new we(1,0);Ir.BlurDirectionY=new we(0,1);const v2={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class x2 extends ko{constructor(){super();const e=v2;this.uniforms=Qi.clone(e.uniforms),this.material=new Ny({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Cc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===en&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===d0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===m0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Al={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new dt},cameraProjectionMatrixInverse:{value:new dt},cameraWorldMatrix:{value:new dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},Rl={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Eh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function _2(s=5){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=M2(e),n=t.length,i=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=t[r],l=2*Math.PI*a/n,c=new C(Math.cos(l),Math.sin(l),0).normalize();i[r*4]=(c.x*.5+.5)*255,i[r*4+1]=(c.y*.5+.5)*255,i[r*4+2]=127,i[r*4+3]=255}const o=new Sc(i,e,e);return o.wrapS=Hn,o.wrapT=Hn,o.needsUpdate=!0,o}function M2(s){const e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0);let i=Math.floor(e/2),o=e-1;for(let r=1;r<=t;){if(i===-1&&o===e?(o=e-2,i=0):(o===e&&(o=0),i<0&&(i=e-1)),n[i*e+o]!==0){o-=2,i++;continue}else n[i*e+o]=r++;o++,i--}return n}const Cl={defines:{SAMPLES:16,SAMPLE_VECTORS:hm(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new we},cameraProjectionMatrixInverse:{value:new dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function hm(s,e,t){const n=y2(s,e,t);let i="vec3[SAMPLES](";for(let o=0;o<s;o++){const r=n[o];i+=`vec3(${r.x}, ${r.y}, ${r.z})${o<s-1?",":")"}`}return i}function y2(s,e,t){const n=[];for(let i=0;i<s;i++){const o=2*Math.PI*e*i/s,r=Math.pow(i/(s-1),t);n.push(new C(Math.cos(o),Math.sin(o),r))}return n}class S2{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}dot4(e,t,n,i,o){return e[0]*t+e[1]*n+e[2]*i+e[3]*o}noise(e,t){let n,i,o;const r=.5*(Math.sqrt(3)-1),a=(e+t)*r,l=Math.floor(e+a),c=Math.floor(t+a),h=(3-Math.sqrt(3))/6,f=(l+c)*h,u=l-f,g=c-f,d=e-u,x=t-g;let v,m;d>x?(v=1,m=0):(v=0,m=1);const p=d-v+h,S=x-m+h,_=d-1+2*h,D=x-1+2*h,A=l&255,T=c&255,E=this.perm[A+this.perm[T]]%12,b=this.perm[A+v+this.perm[T+m]]%12,y=this.perm[A+1+this.perm[T+1]]%12;let I=.5-d*d-x*x;I<0?n=0:(I*=I,n=I*I*this.dot(this.grad3[E],d,x));let U=.5-p*p-S*S;U<0?i=0:(U*=U,i=U*U*this.dot(this.grad3[b],p,S));let k=.5-_*_-D*D;return k<0?o=0:(k*=k,o=k*k*this.dot(this.grad3[y],_,D)),70*(n+i+o)}noise3d(e,t,n){let i,o,r,a;const c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),f=Math.floor(t+c),u=Math.floor(n+c),g=1/6,d=(h+f+u)*g,x=h-d,v=f-d,m=u-d,p=e-x,S=t-v,_=n-m;let D,A,T,E,b,y;p>=S?S>=_?(D=1,A=0,T=0,E=1,b=1,y=0):p>=_?(D=1,A=0,T=0,E=1,b=0,y=1):(D=0,A=0,T=1,E=1,b=0,y=1):S<_?(D=0,A=0,T=1,E=0,b=1,y=1):p<_?(D=0,A=1,T=0,E=0,b=1,y=1):(D=0,A=1,T=0,E=1,b=1,y=0);const I=p-D+g,U=S-A+g,k=_-T+g,G=p-E+2*g,O=S-b+2*g,N=_-y+2*g,H=p-1+3*g,z=S-1+3*g,Q=_-1+3*g,V=h&255,ee=f&255,ye=u&255,W=this.perm[V+this.perm[ee+this.perm[ye]]]%12,F=this.perm[V+D+this.perm[ee+A+this.perm[ye+T]]]%12,ie=this.perm[V+E+this.perm[ee+b+this.perm[ye+y]]]%12,ce=this.perm[V+1+this.perm[ee+1+this.perm[ye+1]]]%12;let q=.6-p*p-S*S-_*_;q<0?i=0:(q*=q,i=q*q*this.dot3(this.grad3[W],p,S,_));let re=.6-I*I-U*U-k*k;re<0?o=0:(re*=re,o=re*re*this.dot3(this.grad3[F],I,U,k));let Pe=.6-G*G-O*O-N*N;Pe<0?r=0:(Pe*=Pe,r=Pe*Pe*this.dot3(this.grad3[ie],G,O,N));let Fe=.6-H*H-z*z-Q*Q;return Fe<0?a=0:(Fe*=Fe,a=Fe*Fe*this.dot3(this.grad3[ce],H,z,Q)),32*(i+o+r+a)}noise4d(e,t,n,i){const o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,f,u,g,d;const x=(e+t+n+i)*l,v=Math.floor(e+x),m=Math.floor(t+x),p=Math.floor(n+x),S=Math.floor(i+x),_=(v+m+p+S)*c,D=v-_,A=m-_,T=p-_,E=S-_,b=e-D,y=t-A,I=n-T,U=i-E,k=b>y?32:0,G=b>I?16:0,O=y>I?8:0,N=b>U?4:0,H=y>U?2:0,z=I>U?1:0,Q=k+G+O+N+H+z,V=r[Q][0]>=3?1:0,ee=r[Q][1]>=3?1:0,ye=r[Q][2]>=3?1:0,W=r[Q][3]>=3?1:0,F=r[Q][0]>=2?1:0,ie=r[Q][1]>=2?1:0,ce=r[Q][2]>=2?1:0,q=r[Q][3]>=2?1:0,re=r[Q][0]>=1?1:0,Pe=r[Q][1]>=1?1:0,Fe=r[Q][2]>=1?1:0,at=r[Q][3]>=1?1:0,Me=b-V+c,Z=y-ee+c,R=I-ye+c,ae=U-W+c,ne=b-F+2*c,se=y-ie+2*c,le=I-ce+2*c,Le=U-q+2*c,_e=b-re+3*c,P=y-Pe+3*c,w=I-Fe+3*c,j=U-at+3*c,he=b-1+4*c,fe=y-1+4*c,me=I-1+4*c,Ie=U-1+4*c,Te=v&255,De=m&255,st=p&255,Ee=S&255,He=a[Te+a[De+a[st+a[Ee]]]]%32,Be=a[Te+V+a[De+ee+a[st+ye+a[Ee+W]]]]%32,et=a[Te+F+a[De+ie+a[st+ce+a[Ee+q]]]]%32,Ze=a[Te+re+a[De+Pe+a[st+Fe+a[Ee+at]]]]%32,xt=a[Te+1+a[De+1+a[st+1+a[Ee+1]]]]%32;let mt=.6-b*b-y*y-I*I-U*U;mt<0?h=0:(mt*=mt,h=mt*mt*this.dot4(o[He],b,y,I,U));let wt=.6-Me*Me-Z*Z-R*R-ae*ae;wt<0?f=0:(wt*=wt,f=wt*wt*this.dot4(o[Be],Me,Z,R,ae));let Y=.6-ne*ne-se*se-le*le-Le*Le;Y<0?u=0:(Y*=Y,u=Y*Y*this.dot4(o[et],ne,se,le,Le));let Ve=.6-_e*_e-P*P-w*w-j*j;Ve<0?g=0:(Ve*=Ve,g=Ve*Ve*this.dot4(o[Ze],_e,P,w,j));let xe=.6-he*he-fe*fe-me*me-Ie*Ie;return xe<0?d=0:(xe*=xe,d=xe*xe*this.dot4(o[xt],he,fe,me,Ie)),27*(h+f+u+g+d)}}class cs extends ko{constructor(e,t,n,i,o,r,a){super(),this.width=n!==void 0?n:512,this.height=i!==void 0?i:512,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=_2(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new mi(this.width,this.height,{type:wi}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Jt({defines:Object.assign({},Al.defines),uniforms:Qi.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,blending:qn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Uy,this.normalMaterial.blending=qn,this.pdMaterial=new Jt({defines:Object.assign({},Cl.defines),uniforms:Qi.clone(Cl.uniforms),vertexShader:Cl.vertexShader,fragmentShader:Cl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Jt({defines:Object.assign({},Rl.defines),uniforms:Qi.clone(Rl.uniforms),vertexShader:Rl.vertexShader,fragmentShader:Rl.fragmentShader,blending:qn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Jt({uniforms:Qi.clone(ya.uniforms),vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Yh,blendDst:oa,blendEquation:Zi,blendSrcAlpha:$h,blendDstAlpha:oa,blendEquationAlpha:Zi}),this.blendMaterial=new Jt({uniforms:Qi.clone(Eh.uniforms),vertexShader:Eh.vertexShader,fragmentShader:Eh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:c0,blendSrc:Yh,blendDst:oa,blendEquation:Zi,blendSrcAlpha:$h,blendDstAlpha:oa,blendEquationAlpha:Zi}),this.fsQuad=new Cc(null),this.originalClearColor=new Ne,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new df,this.depthTexture.format=zo,this.depthTexture.type=Fo,this.normalRenderTarget=new mi(this.width,this.height,{minFilter:Yn,magFilter:Yn,type:wi,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,i=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=hm(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case cs.OUTPUT.Off:break;case cs.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=qn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case cs.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=qn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case cs.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=qn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case cs.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case cs.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=qn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case cs.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=qn,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,t,n,i,o){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}renderOverride(e,t,n,i,o){e.getClearColor(this.originalClearColor);const r=e.getClearAlpha(),a=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,o=t.clearAlpha||o,i!=null&&(e.setClearColor(i),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=a,e.setClearColor(this.originalClearColor),e.setClearAlpha(r)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){t.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){const i=t.get(n);n.visible=i}),t.clear()}generateNoise(e=64){const t=new S2,n=e*e*4,i=new Uint8Array(n);for(let r=0;r<e;r++)for(let a=0;a<e;a++){const l=r,c=a;i[(r*e+a)*4]=(t.noise(l,c)*.5+.5)*255,i[(r*e+a)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(r*e+a)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(r*e+a)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}const o=new Sc(i,e,e,Si,ms);return o.wrapS=Hn,o.wrapT=Hn,o.needsUpdate=!0,o}}cs.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function b2(s,e=1e-4){e=Math.max(e,Number.EPSILON);const t={},n=s.getIndex(),i=s.getAttribute("position"),o=n?n.count:i.count;let r=0;const a=Object.keys(s.attributes),l={},c={},h=[],f=["getX","getY","getZ","getW"],u=["setX","setY","setZ","setW"];for(let p=0,S=a.length;p<S;p++){const _=a[p],D=s.attributes[_];l[_]=new D.constructor(new D.array.constructor(D.count*D.itemSize),D.itemSize,D.normalized);const A=s.morphAttributes[_];A&&(c[_]||(c[_]=[]),A.forEach((T,E)=>{const b=new T.array.constructor(T.count*T.itemSize);c[_][E]=new T.constructor(b,T.itemSize,T.normalized)}))}const g=e*.5,d=Math.log10(1/e),x=Math.pow(10,d),v=g*x;for(let p=0;p<o;p++){const S=n?n.getX(p):p;let _="";for(let D=0,A=a.length;D<A;D++){const T=a[D],E=s.getAttribute(T),b=E.itemSize;for(let y=0;y<b;y++)_+=`${~~(E[f[y]](S)*x+v)},`}if(_ in t)h.push(t[_]);else{for(let D=0,A=a.length;D<A;D++){const T=a[D],E=s.getAttribute(T),b=s.morphAttributes[T],y=E.itemSize,I=l[T],U=c[T];for(let k=0;k<y;k++){const G=f[k],O=u[k];if(I[O](r,E[G](S)),b)for(let N=0,H=b.length;N<H;N++)U[N][O](r,b[N][G](S))}}t[_]=r,h.push(r),r++}}const m=s.clone();for(const p in s.attributes){const S=l[p];if(m.setAttribute(p,new S.constructor(S.array.slice(0,r*S.itemSize),S.itemSize,S.normalized)),p in c)for(let _=0;_<c[p].length;_++){const D=c[p][_];m.morphAttributes[p][_]=new D.constructor(D.array.slice(0,r*D.itemSize),D.itemSize,D.normalized)}}return m.setIndex(h),m}function Lp(s,e){if(e===pg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Pu||e===A0){let t=s.getIndex();if(t===null){const r=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Pu)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=s.clone();return o.setIndex(i),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function um(s,e=Math.PI/3){const t=Math.cos(e),n=(1+1e-10)*100,i=[new C,new C,new C],o=new C,r=new C,a=new C,l=new C;function c(x){const v=~~(x.x*n),m=~~(x.y*n),p=~~(x.z*n);return`${v},${m},${p}`}const h=s.index?s.toNonIndexed():s,f=h.attributes.position,u={};for(let x=0,v=f.count/3;x<v;x++){const m=3*x,p=i[0].fromBufferAttribute(f,m+0),S=i[1].fromBufferAttribute(f,m+1),_=i[2].fromBufferAttribute(f,m+2);o.subVectors(_,S),r.subVectors(p,S);const D=new C().crossVectors(o,r).normalize();for(let A=0;A<3;A++){const T=i[A],E=c(T);E in u||(u[E]=[]),u[E].push(D)}}const g=new Float32Array(f.count*3),d=new Nt(g,3,!1);for(let x=0,v=f.count/3;x<v;x++){const m=3*x,p=i[0].fromBufferAttribute(f,m+0),S=i[1].fromBufferAttribute(f,m+1),_=i[2].fromBufferAttribute(f,m+2);o.subVectors(_,S),r.subVectors(p,S),a.crossVectors(o,r).normalize();for(let D=0;D<3;D++){const A=i[D],T=c(A),E=u[T];l.set(0,0,0);for(let b=0,y=E.length;b<y;b++){const I=E[b];a.dot(I)>t&&l.add(I)}l.normalize(),d.setXYZ(m+D,l.x,l.y,l.z)}}return h.setAttribute("normal",d),h}class w2 extends Br{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new C2(t)}),this.register(function(t){return new P2(t)}),this.register(function(t){return new B2(t)}),this.register(function(t){return new k2(t)}),this.register(function(t){return new H2(t)}),this.register(function(t){return new I2(t)}),this.register(function(t){return new D2(t)}),this.register(function(t){return new N2(t)}),this.register(function(t){return new U2(t)}),this.register(function(t){return new R2(t)}),this.register(function(t){return new F2(t)}),this.register(function(t){return new L2(t)}),this.register(function(t){return new O2(t)}),this.register(function(t){return new z2(t)}),this.register(function(t){return new E2(t)}),this.register(function(t){return new V2(t)}),this.register(function(t){return new G2(t)})}load(e,t,n,i){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Ma.extractUrlBase(e);r=Ma.resolveURL(c,this.path)}else r=Ma.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),o.manager.itemError(e),o.manager.itemEnd(e)},l=new om(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{o.parse(c,r,function(h){t(h),o.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let o;const r={},a={},l=new TextDecoder;if(typeof e=="string")o=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===fm){try{r[Dt.KHR_BINARY_GLTF]=new W2(e)}catch(f){i&&i(f);return}o=JSON.parse(r[Dt.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(e));else o=e;if(o.asset===void 0||o.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new iS(o,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const f=this.pluginCallbacks[h](c);f.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[f.name]=f,r[f.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const f=o.extensionsUsed[h],u=o.extensionsRequired||[];switch(f){case Dt.KHR_MATERIALS_UNLIT:r[f]=new A2;break;case Dt.KHR_DRACO_MESH_COMPRESSION:r[f]=new X2(o,this.dracoLoader);break;case Dt.KHR_TEXTURE_TRANSFORM:r[f]=new q2;break;case Dt.KHR_MESH_QUANTIZATION:r[f]=new $2;break;default:u.indexOf(f)>=0&&a[f]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+f+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,o){n.parse(e,t,i,o)})}}function T2(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Dt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class E2{constructor(e){this.parser=e,this.name=Dt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const o=t[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const o=t.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],hi);const f=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new am(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ha(h),c.distance=f;break;case"spot":c=new rm(h),c.distance=f,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Ds(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,o=n.json.nodes[e],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class A2{constructor(){this.name=Dt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(e,t,n){const i=[];e.color=new Ne(1,1,1),e.opacity=1;const o=t.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],hi),e.opacity=r[3]}o.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",o.baseColorTexture,Gt))}return Promise.all(i)}}class R2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name].emissiveStrength;return o!==void 0&&(t.emissiveIntensity=o),Promise.resolve()}}class C2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(t.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(t,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new we(a,a)}return Promise.all(o)}}class P2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return t.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class L2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(t.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(t.iridescenceIOR=r.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(t,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class I2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;const r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],hi)}return r.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(t,"sheenColorMap",r.sheenColorTexture,Gt)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(t,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class D2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(t.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(t,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class N2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];t.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(t,"thicknessMap",r.thicknessTexture)),t.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],hi),Promise.all(o)}}class U2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=i.extensions[this.name];return t.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class F2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];t.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(t,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],hi),r.specularColorTexture!==void 0&&o.push(n.assignTexture(t,"specularColorMap",r.specularColorTexture,Gt)),Promise.all(o)}}class z2{constructor(e){this.parser=e,this.name=Dt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return t.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(t,"bumpMap",r.bumpTexture)),Promise.all(o)}}class O2{constructor(e){this.parser=e,this.name=Dt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ln}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const o=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(t.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(t.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(t,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class B2{constructor(e){this.parser=e,this.name=Dt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const o=i.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,o.source,r)}}class k2{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class H2{constructor(e){this.parser=e,this.name=Dt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,o=i.textures[e];if(!o.extensions||!o.extensions[t])return null;const r=o.extensions[t],a=i.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,r.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class V2{constructor(e){this.name=Dt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],o=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,h=i.count,f=i.byteStride,u=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,f,u,i.mode,i.filter).then(function(g){return g.buffer}):r.ready.then(function(){const g=new ArrayBuffer(h*f);return r.decodeGltfBuffer(new Uint8Array(g),h,f,u,i.mode,i.filter),g})})}else return null}}class G2{constructor(e){this.name=Dt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==Ii.TRIANGLES&&c.mode!==Ii.TRIANGLE_STRIP&&c.mode!==Ii.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const h=c.pop(),f=h.isGroup?h.children:[h],u=c[0].count,g=[];for(const d of f){const x=new dt,v=new C,m=new xi,p=new C(1,1,1),S=new us(d.geometry,d.material,u);for(let _=0;_<u;_++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&m.fromBufferAttribute(l.ROTATION,_),l.SCALE&&p.fromBufferAttribute(l.SCALE,_),S.setMatrixAt(_,x.compose(v,m,p));for(const _ in l)if(_==="_COLOR_0"){const D=l[_];S.instanceColor=new Nu(D.array,D.itemSize,D.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&d.geometry.setAttribute(_,l[_]);fn.prototype.copy.call(S,d),this.parser.assignFinalMaterial(S),g.push(S)}return h.isGroup?(h.clear(),h.add(...g),h):g[0]}))}}const fm="glTF",Qr=12,Ip={JSON:1313821514,BIN:5130562};class W2{constructor(e){this.name=Dt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Qr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==fm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Qr,o=new DataView(e,Qr);let r=0;for(;r<i;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===Ip.JSON){const c=new Uint8Array(e,Qr+r,a);this.content=n.decode(c)}else if(l===Ip.BIN){const c=Qr+r;this.body=e.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class X2{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Dt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,o=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const f=ku[h]||h.toLowerCase();a[f]=r[h]}for(const h in e.attributes){const f=ku[h]||h.toLowerCase();if(r[h]!==void 0){const u=n.accessors[e.attributes[h]],g=vr[u.componentType];c[f]=g.name,l[f]=u.normalized===!0}}return t.getDependency("bufferView",o).then(function(h){return new Promise(function(f,u){i.decodeDracoFile(h,function(g){for(const d in g.attributes){const x=g.attributes[d],v=l[d];v!==void 0&&(x.normalized=v)}f(g)},a,c,hi,u)})})}}class q2{constructor(){this.name=Dt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class $2{constructor(){this.name=Dt.KHR_MESH_QUANTIZATION}}class dm extends ka{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,o=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[o+r];return t}interpolate_(e,t,n,i){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,f=(n-t)/h,u=f*f,g=u*f,d=e*c,x=d-c,v=-2*g+3*u,m=g-u,p=1-v,S=m-u+f;for(let _=0;_!==a;_++){const D=r[x+_+a],A=r[x+_+l]*h,T=r[d+_+a],E=r[d+_]*h;o[_]=p*D+S*A+v*T+m*E}return o}}const Y2=new xi;class j2 extends dm{interpolate_(e,t,n,i){const o=super.interpolate_(e,t,n,i);return Y2.fromArray(o).normalize().toArray(o),o}}const Ii={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},vr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Dp={9728:Yn,9729:pi,9984:v0,9985:Vl,9986:ra,9987:Ns},Np={33071:oo,33648:ec,10497:Hn},Ah={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ku={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Js={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},K2={CUBICSPLINE:void 0,LINEAR:Aa,STEP:Ea},Rh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Z2(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Re({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Gs})),s.DefaultMaterial}function wo(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ds(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function J2(s,e,t){let n=!1,i=!1,o=!1;for(let c=0,h=e.length;c<h;c++){const f=e[c];if(f.POSITION!==void 0&&(n=!0),f.NORMAL!==void 0&&(i=!0),f.COLOR_0!==void 0&&(o=!0),n&&i&&o)break}if(!n&&!i&&!o)return Promise.resolve(s);const r=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){const f=e[c];if(n){const u=f.POSITION!==void 0?t.getDependency("accessor",f.POSITION):s.attributes.position;r.push(u)}if(i){const u=f.NORMAL!==void 0?t.getDependency("accessor",f.NORMAL):s.attributes.normal;a.push(u)}if(o){const u=f.COLOR_0!==void 0?t.getDependency("accessor",f.COLOR_0):s.attributes.color;l.push(u)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],f=c[1],u=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=f),o&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function Q2(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function eS(s){let e;const t=s.extensions&&s.extensions[Dt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ch(t.attributes):e=s.indices+":"+Ch(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ch(s.targets[n]);return e}function Ch(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Hu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function tS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const nS=new dt;class iS{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new T2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||o&&r<98?this.textureLoader=new jy(this.options.manager):this.textureLoader=new e2(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new om(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return wo(o,a,i),Ds(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,o=t.length;i<o;i++){const r=t[i].joints;for(let a=0,l=r.length;a<l;a++)e[r[a]].isBone=!0}for(let i=0,o=e.length;i<o;i++){const r=e[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const o=e(t[i]);o&&n.push(o)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(o){return o.loadNode&&o.loadNode(t)});break;case"mesh":i=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(o,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Dt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(o,r){n.load(Ma.resolveURL(t.uri,i.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,o=t.byteOffset||0;return n.slice(o,o+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const r=Ah[i.type],a=vr[i.componentType],l=i.normalized===!0,c=new a(i.count*r);return Promise.resolve(new Nt(c,r,l))}const o=[];return i.bufferView!==void 0?o.push(this.getDependency("bufferView",i.bufferView)):o.push(null),i.sparse!==void 0&&(o.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=Ah[i.type],c=vr[i.componentType],h=c.BYTES_PER_ELEMENT,f=h*l,u=i.byteOffset||0,g=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,d=i.normalized===!0;let x,v;if(g&&g!==f){const m=Math.floor(u/g),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let S=t.cache.get(p);S||(x=new c(a,m*g,i.count*g/h),S=new q0(x,g/h),t.cache.add(p,S)),v=new Ca(S,l,u%g/h,d)}else a===null?x=new c(i.count*l):x=new c(a,u,i.count*l),v=new Nt(x,l,d);if(i.sparse!==void 0){const m=Ah.SCALAR,p=vr[i.sparse.indices.componentType],S=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,D=new p(r[1],S,i.sparse.count*m),A=new c(r[2],_,i.sparse.count*l);a!==null&&(v=new Nt(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let T=0,E=D.length;T<E;T++){const b=D[T];if(v.setX(b,A[T*l]),l>=2&&v.setY(b,A[T*l+1]),l>=3&&v.setZ(b,A[T*l+2]),l>=4&&v.setW(b,A[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=d}return v})}loadTexture(e){const t=this.json,n=this.options,o=t.textures[e].source,r=t.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(e,o,a)}loadTextureImage(e,t,n){const i=this,o=this.json,r=o.textures[e],a=o.images[t],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const u=(o.samplers||{})[r.sampler]||{};return h.magFilter=Dp[u.magFilter]||pi,h.minFilter=Dp[u.minFilter]||Ns,h.wrapS=Np[u.wrapS]||Hn,h.wrapT=Np[u.wrapT]||Hn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Yn&&h.minFilter!==pi,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,o=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(f=>f.clone());const r=i.images[e],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(f){c=!0;const u=new Blob([f],{type:r.mimeType});return l=a.createObjectURL(u),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(f){return new Promise(function(u,g){let d=u;t.isImageBitmapLoader===!0&&(d=function(x){const v=new In(x);v.needsUpdate=!0,u(v)}),t.load(Ma.resolveURL(f,o.path),d,void 0,g)})}).then(function(f){return c===!0&&a.revokeObjectURL(l),Ds(f,r),f.userData.mimeType=r.mimeType||tS(r.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),f});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Dt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Dt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Dt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return i!==void 0&&(r.colorSpace=i),e[t]=r,r})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,o=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new xf,zi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new bc,zi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||o||r){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Re}loadMaterial(e){const t=this,n=this.json,i=this.extensions,o=n.materials[e];let r;const a={},l=o.extensions||{},c=[];if(l[Dt.KHR_MATERIALS_UNLIT]){const f=i[Dt.KHR_MATERIALS_UNLIT];r=f.getMaterialType(),c.push(f.extendParams(a,o,t))}else{const f=o.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(f.baseColorFactor)){const u=f.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],hi),a.opacity=u[3]}f.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",f.baseColorTexture,Gt)),a.metalness=f.metallicFactor!==void 0?f.metallicFactor:1,a.roughness=f.roughnessFactor!==void 0?f.roughnessFactor:1,f.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",f.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",f.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}o.doubleSided===!0&&(a.side=_n);const h=o.alphaMode||Rh.OPAQUE;if(h===Rh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Rh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==Ln&&(c.push(t.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new we(1,1),o.normalTexture.scale!==void 0)){const f=o.normalTexture.scale;a.normalScale.set(f,f)}if(o.occlusionTexture!==void 0&&r!==Ln&&(c.push(t.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==Ln){const f=o.emissiveFactor;a.emissive=new Ne().setRGB(f[0],f[1],f[2],hi)}return o.emissiveTexture!==void 0&&r!==Ln&&c.push(t.assignTexture(a,"emissiveMap",o.emissiveTexture,Gt)),Promise.all(c).then(function(){const f=new r(a);return o.name&&(f.name=o.name),Ds(f,o),t.associations.set(f,{materials:e}),o.extensions&&wo(i,f,o),f})}createUniqueName(e){const t=nn.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function o(a){return n[Dt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Up(l,a,t)})}const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],h=eS(c),f=i[h];if(f)r.push(f.promise);else{let u;c.extensions&&c.extensions[Dt.KHR_DRACO_MESH_COMPRESSION]?u=o(c):u=Up(new qt,c,t),i[h]={primitive:c,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(e){const t=this,n=this.json,i=this.extensions,o=n.meshes[e],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Z2(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(t.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],f=[];for(let g=0,d=h.length;g<d;g++){const x=h[g],v=r[g];let m;const p=c[g];if(v.mode===Ii.TRIANGLES||v.mode===Ii.TRIANGLE_STRIP||v.mode===Ii.TRIANGLE_FAN||v.mode===void 0)m=o.isSkinnedMesh===!0?new QM(x,p):new ve(x,p),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),v.mode===Ii.TRIANGLE_STRIP?m.geometry=Lp(m.geometry,A0):v.mode===Ii.TRIANGLE_FAN&&(m.geometry=Lp(m.geometry,Pu));else if(v.mode===Ii.LINES)m=new vf(x,p);else if(v.mode===Ii.LINE_STRIP)m=new gf(x,p);else if(v.mode===Ii.LINE_LOOP)m=new ny(x,p);else if(v.mode===Ii.POINTS)m=new Fr(x,p);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(m.geometry.morphAttributes).length>0&&Q2(m,o),m.name=t.createUniqueName(o.name||"mesh_"+e),Ds(m,o),v.extensions&&wo(i,m,v),t.assignFinalMaterial(m),f.push(m)}for(let g=0,d=f.length;g<d;g++)t.associations.set(f[g],{meshes:e,primitives:g});if(f.length===1)return o.extensions&&wo(i,f[0],o),f[0];const u=new vt;o.extensions&&wo(i,u,o),t.associations.set(u,{meshes:e});for(let g=0,d=f.length;g<d;g++)u.add(f[g]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new li(Ei.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new _c(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ds(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,o=t.joints.length;i<o;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const o=i.pop(),r=i,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const f=r[c];if(f){a.push(f);const u=new dt;o!==null&&u.fromArray(o.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new mf(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],o=i.name?i.name:"animation_"+e,r=[],a=[],l=[],c=[],h=[];for(let f=0,u=i.channels.length;f<u;f++){const g=i.channels[f],d=i.samplers[g.sampler],x=g.target,v=x.node,m=i.parameters!==void 0?i.parameters[d.input]:d.input,p=i.parameters!==void 0?i.parameters[d.output]:d.output;x.node!==void 0&&(r.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",m)),l.push(this.getDependency("accessor",p)),c.push(d),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(f){const u=f[0],g=f[1],d=f[2],x=f[3],v=f[4],m=[];for(let p=0,S=u.length;p<S;p++){const _=u[p],D=g[p],A=d[p],T=x[p],E=v[p];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const b=n._createAnimationTracks(_,D,A,T,E);if(b)for(let y=0;y<b.length;y++)m.push(b[y])}return new Vy(o,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,i.mesh,o);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),r})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],o=n._loadNodeShallow(e),r=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],f=c[1],u=c[2];u!==null&&h.traverse(function(g){g.isSkinnedMesh&&g.bind(u,nS)});for(let g=0,d=f.length;g<d;g++)h.add(f[g]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const o=t.nodes[e],r=o.name?i.createUniqueName(o.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),o.camera!==void 0&&a.push(i.getDependency("camera",o.camera).then(function(c){return i._getNodeRef(i.cameraCache,o.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new Y0:c.length>1?h=new vt:c.length===1?h=c[0]:h=new fn,h!==c[0])for(let f=0,u=c.length;f<u;f++)h.add(c[f]);if(o.name&&(h.userData.name=o.name,h.name=r),Ds(h,o),o.extensions&&wo(n,h,o),o.matrix!==void 0){const f=new dt;f.fromArray(o.matrix),h.applyMatrix4(f)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,o=new vt;n.name&&(o.name=i.createUniqueName(n.name)),Ds(o,n),n.extensions&&wo(t,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(i.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,f=l.length;h<f;h++)o.add(l[h]);const c=h=>{const f=new Map;for(const[u,g]of i.associations)(u instanceof zi||u instanceof In)&&f.set(u,g);return h.traverse(u=>{const g=i.associations.get(u);g!=null&&f.set(u,g)}),f};return i.associations=c(o),o})}_createAnimationTracks(e,t,n,i,o){const r=[],a=e.name?e.name:e.uuid,l=[];Js[o.path]===Js.weights?e.traverse(function(u){u.morphTargetInfluences&&l.push(u.name?u.name:u.uuid)}):l.push(a);let c;switch(Js[o.path]){case Js.weights:c=Cr;break;case Js.rotation:c=Pr;break;case Js.position:case Js.scale:c=Lr;break;default:switch(n.itemSize){case 1:c=Cr;break;case 2:case 3:default:c=Lr;break}break}const h=i.interpolation!==void 0?K2[i.interpolation]:Aa,f=this._getArrayFromAccessor(n);for(let u=0,g=l.length;u<g;u++){const d=new c(l[u]+"."+Js[o.path],t.array,f,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(d),r.push(d)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Hu(t.constructor),i=new Float32Array(t.length);for(let o=0,r=t.length;o<r;o++)i[o]=t[o]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Pr?j2:dm;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function sS(s,e,t){const n=e.attributes,i=new vs;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=Hu(vr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=e.targets;if(o!==void 0){const a=new C,l=new C;for(let c=0,h=o.length;c<h;c++){const f=o[c];if(f.POSITION!==void 0){const u=t.json.accessors[f.POSITION],g=u.min,d=u.max;if(g!==void 0&&d!==void 0){if(l.setX(Math.max(Math.abs(g[0]),Math.abs(d[0]))),l.setY(Math.max(Math.abs(g[1]),Math.abs(d[1]))),l.setZ(Math.max(Math.abs(g[2]),Math.abs(d[2]))),u.normalized){const x=Hu(vr[u.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const r=new xs;i.getCenter(r.center),r.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=r}function Up(s,e,t){const n=e.attributes,i=[];function o(r,a){return t.getDependency("accessor",r).then(function(l){s.setAttribute(a,l)})}for(const r in n){const a=ku[r]||r.toLowerCase();a in s.attributes||i.push(o(n[r],a))}if(e.indices!==void 0&&!s.index){const r=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(r)}return Ft.workingColorSpace!==hi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ft.workingColorSpace}" not supported.`),Ds(s,e),sS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?J2(s,e.targets,t):s})}function ea(s){const t=document.createElement("canvas");t.width=t.height=128;const n=t.getContext("2d"),i=Math.random;if(s==="smoke"){for(let a=0;a<46;a++){const l=i()*6.283,c=Math.pow(i(),.7)*34,h=64+Math.cos(l)*c,f=64+Math.sin(l)*c,u=14+i()*26,g=n.createRadialGradient(h,f,0,h,f,u),d=200+i()*55|0;g.addColorStop(0,`rgba(${d},${d},${d},${(.16+i()*.14).toFixed(2)})`),g.addColorStop(1,`rgba(${d},${d},${d},0)`),n.fillStyle=g,n.fillRect(0,0,128,128)}const r=n.createRadialGradient(64,64,20,64,64,63);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,128,128)}else if(s==="fire"){const r=n.createRadialGradient(64,64,0,64,64,62);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,240,200,.85)"),r.addColorStop(.6,"rgba(255,200,120,.3)"),r.addColorStop(1,"rgba(255,160,80,0)"),n.fillStyle=r,n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let a=0;a<30;a++){const l=i()*6.283,c=34+i()*26,h=6+i()*12;n.fillStyle=`rgba(0,0,0,${(.3+i()*.5).toFixed(2)})`,n.beginPath(),n.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,h,0,7),n.fill()}}else if(s==="spark"){const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.15,"rgba(255,255,255,.8)"),r.addColorStop(.4,"rgba(255,255,255,.15)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else if(s==="ring"){const r=n.createRadialGradient(64,64,30,64,64,63);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,.9)"),r.addColorStop(.88,"rgba(255,255,255,.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else{const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,250,235,1)"),r.addColorStop(.2,"rgba(255,220,150,.75)"),r.addColorStop(.5,"rgba(255,140,60,.25)"),r.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}const o=new vn(t);return o.colorSpace=Gt,o.generateMipmaps=!1,o.minFilter=pi,o}class Ph{constructor(e,t,n){this.n=e,this.head=0,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.life=new Float32Array(e).fill(1),this.max=new Float32Array(e).fill(1),this.s0=new Float32Array(e),this.s1=new Float32Array(e),this.c0=new Float32Array(e*3),this.c1=new Float32Array(e*3),this.a0=new Float32Array(e),this.grav=new Float32Array(e),this.drag=new Float32Array(e),this.rv=new Float32Array(e),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.col=new Float32Array(e*3),this.rot=new Float32Array(e);const i=new qt;i.setAttribute("position",new Nt(this.pos,3).setUsage(Bn)),i.setAttribute("aSize",new Nt(this.size,1).setUsage(Bn)),i.setAttribute("aAlpha",new Nt(this.alpha,1).setUsage(Bn)),i.setAttribute("aColor",new Nt(this.col,3).setUsage(Bn)),i.setAttribute("aRot",new Nt(this.rot,1).setUsage(Bn)),this.mat=new Jt({uniforms:{uMap:{value:t},uScale:{value:600}},vertexShader:`attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,fragmentShader:`uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA * (1. - smoothstep(.36, .5, length(gl_PointCoord - .5))); if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,transparent:!0,depthWrite:!1,blending:n?bi:Lo}),this.points=new Fr(i,this.mat),this.points.frustumCulled=!1,this.geo=i}spawn(e,t,n,i,o,r,a,l,c=0,h=0){const f=this.head,u=f*3;this.head=(this.head+1)%this.n,this.pos[u]=e[0],this.pos[u+1]=e[1],this.pos[u+2]=e[2],this.vel[u]=t[0],this.vel[u+1]=t[1],this.vel[u+2]=t[2],this.life[f]=0,this.max[f]=Math.max(.02,n),this.s0[f]=i,this.s1[f]=o,this.c0[u]=r[0],this.c0[u+1]=r[1],this.c0[u+2]=r[2],this.c1[u]=a[0],this.c1[u+1]=a[1],this.c1[u+2]=a[2],this.a0[f]=l,this.grav[f]=c,this.drag[f]=h,this.rot[f]=Math.random()*6.283,this.rv[f]=(Math.random()-.5)*1.6}update(e,t){this.mat.uniforms.uScale.value=t;for(let i=0;i<this.n;i++){if(this.life[i]>=this.max[i]){this.alpha[i]!==0&&(this.alpha[i]=0,this.size[i]=0);continue}this.life[i]+=e;const o=i*3,r=Math.min(1,this.life[i]/this.max[i]),a=Math.exp(-this.drag[i]*e);this.vel[o+1]-=this.grav[i]*e,this.vel[o]*=a,this.vel[o+1]*=a,this.vel[o+2]*=a,this.pos[o]+=this.vel[o]*e,this.pos[o+1]+=this.vel[o+1]*e,this.pos[o+2]+=this.vel[o+2]*e,this.size[i]=this.s0[i]+(this.s1[i]-this.s0[i])*Math.sqrt(r);for(let l=0;l<3;l++)this.col[o+l]=this.c0[o+l]+(this.c1[o+l]-this.c0[o+l])*r;this.alpha[i]=this.a0[i]*Math.min(1,this.life[i]*12)*Math.pow(Math.max(0,1-r),1.4),this.rot[i]+=this.rv[i]*e}const n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=n.aRot.needsUpdate=!0}}function oS(s){const{scene:e,camera:t,isMobile:n}=s,i=n?.55:1,o=new Ph(n?900:1800,ea("fire"),!0),r=new Ph(n?500:1e3,ea("spark"),!0),a=new Ph(n?700:1400,ea("smoke"),!1);o.points.renderOrder=3,r.points.renderOrder=4,a.points.renderOrder=2,e.add(a.points,o.points,r.points);const l=ea("flash"),c=ea("ring"),h=[];for(let W=0;W<14;W++){const F=new yc(new Ba({map:l,color:16754784,blending:bi,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));F.visible=!1,e.add(F),h.push({s:F,t:1,d:1,r:1})}const f=[];for(let W=0;W<8;W++){const F=new ve(new Ti(2,2),new Ln({map:c,transparent:!0,depthWrite:!1,opacity:0,blending:bi,fog:!1}));F.rotation.x=-Math.PI/2,F.visible=!1,e.add(F),f.push({m:F,t:1,d:1,r:1})}const u=n?70:140,g=new Re({color:16777215,roughness:.75,metalness:.25}),d=new us(new Ht(1,.22,.45),g,u);d.frustumCulled=!1,d.castShadow=!0;{const W=[5980722,3812386,9212567,7227950,4869973,11052186],F=new Ne;for(let ie=0;ie<u;ie++)d.setColorAt(ie,F.setHex(W[ie%W.length]).multiplyScalar(.8+Math.random()*.4))}const x=new Float32Array(u*3),v=new Float32Array(u*3),m=new Float32Array(u*3),p=new Float32Array(u*3),S=new Float32Array(u).fill(9),_=new Float32Array(u);let D=0;const A=new dt,T=new xi,E=new Bi,b=new C,y=new C;for(let W=0;W<u;W++)A.makeScale(0,0,0),d.setMatrixAt(W,A);e.add(d);const I=new Ha(16751168,0,120,1.6);e.add(I);const U=260,k=new Float32Array(U*6),G=new Float32Array(U*6),O=new qt;O.setAttribute("position",new Nt(k,3).setUsage(Bn)),O.setAttribute("color",new Nt(G,3).setUsage(Bn));const N=new vf(O,new bc({vertexColors:!0,transparent:!0,blending:bi,depthWrite:!1,fog:!1}));N.frustumCulled=!1,e.add(N);const H=document.createElement("div");H.id="dmgLayer",document.body.appendChild(H);const z=[];for(let W=0;W<26;W++){const F=document.createElement("div");F.className="dmg",F.style.display="none",H.appendChild(F),z.push({d:F,t:9,p:new C})}let Q=0;const V=(W,F)=>W+Math.random()*(F-W),ee=(W,F)=>s.waveH(W,F),ye={objects:[o.points,r.points,a.points,N,d,...h.map(W=>W.s),...f.map(W=>W.m)],fire:o,spark:r,smoke:a,explode(W,F=1){const ie=Math.round((24+18*F)*i);for(let q=0;q<ie;q++){const re=Math.random()*6.283,Pe=Math.random(),Fe=V(4,14)*Math.sqrt(F);o.spawn([W.x,W.y+.5,W.z],[Math.cos(re)*Fe*Pe,V(3,12)*Math.sqrt(F),Math.sin(re)*Fe*Pe],V(.45,1.1),V(2,4)*F,V(5,9)*F,[5,3.2,1.4],[1.2,.25,.05],.95,-2,1.8)}for(let q=0;q<ie*.7;q++){const re=Math.random()*6.283,Pe=V(1,5)*Math.sqrt(F);a.spawn([W.x+Math.cos(re)*F,W.y+V(.5,3),W.z+Math.sin(re)*F],[Math.cos(re)*Pe,V(2,6),Math.sin(re)*Pe],V(3,6)+F,V(3,6)*F,V(12,22)*F,[.12,.11,.1],[.32,.31,.3],.85,-.6,.6)}for(let q=0;q<ie;q++){const re=Math.random()*6.283,Pe=V(10,30);r.spawn([W.x,W.y+1,W.z],[Math.cos(re)*Pe,V(6,22),Math.sin(re)*Pe],V(.5,1.4),.35,.1,[6,4,1.6],[2,.4,.05],1,14,.4)}for(let q=0;q<40*F*i;q++){const re=Math.random()*6.283,Pe=Math.random()*3*F;s.emitW(W.x+Math.cos(re)*Pe,ee(W.x,W.z),W.z+Math.sin(re)*Pe,Math.cos(re)*V(1,5),V(5,13)*Math.sqrt(F),Math.sin(re)*V(1,5),V(1.2,2.4),V(.8,1.6)*F)}for(let q=0;q<Math.min(3,1+Math.floor(F));q++){const re=h.find(Pe=>Pe.t>=Pe.d)||h[0];re.t=-q*.07,re.d=.55+.15*F,re.r=(6+4*q)*F,re.s.position.set(W.x+V(-1,1)*F,W.y+1.5*F+q,W.z+V(-1,1)*F),re.s.visible=!0}const ce=f.find(q=>q.t>=q.d)||f[0];ce.t=0,ce.d=1.6+F*.3,ce.r=9*F,ce.m.position.set(W.x,ee(W.x,W.z)+.15,W.z),ce.m.visible=!0;for(let q=0;q<Math.round(8*F*i);q++)ye.debris(W,F);I.position.set(W.x,W.y+4,W.z),I.intensity=600*F,I.distance=60+40*F},debris(W,F=1){const ie=D,ce=ie*3,q=Math.random()*6.283,re=V(5,16)*Math.sqrt(F);D=(D+1)%u,x[ce]=W.x,x[ce+1]=W.y+1,x[ce+2]=W.z,v[ce]=Math.cos(q)*re,v[ce+1]=V(6,18),v[ce+2]=Math.sin(q)*re,m[ce]=Math.random()*6,m[ce+1]=Math.random()*6,m[ce+2]=Math.random()*6,p[ce]=V(-8,8),p[ce+1]=V(-8,8),p[ce+2]=V(-8,8),S[ie]=0,_[ie]=V(.16,.6)*Math.sqrt(F)},sparks(W,F=8){for(let ie=0;ie<F*i;ie++){const ce=Math.random()*6.283;r.spawn([W.x,W.y,W.z],[Math.cos(ce)*V(3,10),V(2,9),Math.sin(ce)*V(3,10)],V(.2,.5),.22,.05,[8,6,2.5],[3,.8,.1],1,12,.5)}o.spawn([W.x,W.y,W.z],[0,.5,0],.09,1.2,.4,[6,4,2],[2,.6,.1],.9)},splash(W,F=1){const ie=ee(W.x,W.z);for(let ce=0;ce<9*F*i;ce++)s.emitW(W.x+V(-.4,.4),ie,W.z+V(-.4,.4),V(-.8,.8),V(3,7)*Math.sqrt(F),V(-.8,.8),V(.7,1.3),V(.25,.5)*F)},muzzle(W,F,ie=1){o.spawn([W.x+F.x*.4,W.y+F.y*.4,W.z+F.z*.4],[F.x*6,F.y*6,F.z*6],.06,1.1*ie,.6*ie,[9,6.5,3],[4,1.5,.3],1),Math.random()<.5&&a.spawn([W.x,W.y,W.z],[F.x*2,1,F.z*2],.9,.5*ie,2.2*ie,[.5,.5,.5],[.6,.6,.6],.25,-.3,1)},tracer(W,F,ie,ce){if(W>=U)return;const q=W*6;k[q]=F.x,k[q+1]=F.y,k[q+2]=F.z,k[q+3]=ie.x,k[q+4]=ie.y,k[q+5]=ie.z,G[q]=ce[0],G[q+1]=ce[1],G[q+2]=ce[2],G[q+3]=ce[0]*.15,G[q+4]=ce[1]*.15,G[q+5]=ce[2]*.15},NTR:U,tracerEnd(W){for(let F=W;F<U;F++){const ie=F*6;k[ie]===0&&k[ie+3]===0||k.fill(0,ie,ie+6)}O.attributes.position.needsUpdate=O.attributes.color.needsUpdate=!0},burn(W,F,ie,ce=0,q=0){let re=34*F*ie*i*3;for(;re>0;)(re>=1||Math.random()<re)&&(o.spawn([W.x+V(-.7,.7)*F,W.y+V(0,.4),W.z+V(-.7,.7)*F],[ce*.6+V(-.5,.5),V(2.5,5)*F,q*.6+V(-.5,.5)],V(.45,.9),V(.8,1.4)*F,V(.2,.5),[5,2.6,.8],[1.4,.2,.03],.9,-1,.5),Math.random()<.55&&a.spawn([W.x,W.y+1.2*F,W.z],[ce*.5+V(-.6,.6),V(2.5,4.5),q*.5+V(-.6,.6)],V(3,5.5),V(1.2,2)*F,V(4.5,8)*F,[.07,.065,.06],[.2,.2,.2],.5,-.3,.3)),re-=1},blackSmoke(W,F,ie,ce=0,q=0){Math.random()<14*F*ie*i&&a.spawn([W.x+V(-.5,.5),W.y,W.z+V(-.5,.5)],[ce*.5+V(-.4,.4),V(2,3.6),q*.5+V(-.4,.4)],V(4,6.5),V(1.5,2.5),V(7,12)*F,[.06,.06,.06],[.22,.22,.22],.5,-.2,.25)},whiteScreen(W,F){if(Math.random()<30*F*i*2){const ie=Math.random()*6.283,ce=V(6,26);a.spawn([W.x+Math.cos(ie)*ce,ee(W.x,W.z)+V(.5,3),W.z+Math.sin(ie)*ce],[V(-1,1),V(.3,1.2),V(-1,1)],V(6,9),V(8,12),V(18,28),[.92,.93,.95],[.85,.86,.88],.8,-.05,.2)}},rocketTrail(W,F,ie,ce=1){o.spawn([W.x,W.y,W.z],[-F.x*8+V(-1,1),-F.y*8+V(-1,1),-F.z*8+V(-1,1)],.12,.9*ce,.3,[8,5,2],[3,.6,.1],1);let q=60*ie;for(;q>0;)(q>=1||Math.random()<q)&&a.spawn([W.x,W.y,W.z],[V(-.4,.4),V(.2,.8),V(-.4,.4)],V(1.6,2.6),.5*ce,V(3,5)*ce,[.75,.74,.72],[.55,.55,.55],.55,-.15,.6),q-=1},glitter(W,F){for(let ie=0;ie<46*i;ie++){const ce=Math.random()*6.283,q=V(2,8);r.spawn([W.x,W.y,W.z],[Math.cos(ce)*q,V(3,11),Math.sin(ce)*q],V(.6,1.3),V(.25,.5),.05,[F[0]*6,F[1]*6,F[2]*6],[F[0]*2,F[1]*2,F[2]*2],1,6,1.2)}},number(W,F,ie=""){const ce=z[Q];Q=(Q+1)%z.length,ce.t=0,ce.p.copy(W),ce.d.textContent=F,ce.d.className="dmg "+ie,ce.d.style.display="",ce.ox=V(-14,14)},update(W,F){o.update(W,F),r.update(W,F),a.update(W,F);for(const q of h){if(q.t>=q.d){q.s.visible&&(q.s.visible=!1);continue}q.t+=W;const re=Math.max(0,q.t/q.d),Pe=Math.max(.01,q.r*(.35+.9*Math.sqrt(re))),Fe=Ei.smoothstep(q.s.position.distanceTo(t.position),Pe*.6,Pe*1.6);q.s.material.opacity=q.t<0?0:.8*Math.pow(Math.max(0,1-re),1.6)*Fe,q.s.scale.setScalar(Pe),q.s.material.color.setRGB(3.5,2.4-re*1.4,1.4-re*1.2)}for(const q of f){if(q.t>=q.d){q.m.visible&&(q.m.visible=!1);continue}q.t+=W;const re=q.t/q.d;q.m.scale.setScalar(q.r*(.2+re*1.4)),q.m.material.opacity=.55*(1-re)*(1-re)}I.intensity*=Math.exp(-W*9);for(let q=0;q<u;q++){if(S[q]>6)continue;S[q]+=W;const re=q*3,Pe=ee(x[re],x[re+2]);x[re+1]>Pe?v[re+1]-=9.8*W:(v[re+1]<-4&&Math.random()<.5&&ye.splash({x:x[re],z:x[re+2]},.6),v[re]*=.9,v[re+2]*=.9,v[re+1]=-.4,p[re]*=.9,p[re+1]*=.9),x[re]+=v[re]*W,x[re+1]+=v[re+1]*W,x[re+2]+=v[re+2]*W,m[re]+=p[re]*W,m[re+1]+=p[re+1]*W,m[re+2]+=p[re+2]*W;const Fe=_[q]*(S[q]>4.5?Math.max(0,1-(S[q]-4.5)/1.5):1);T.setFromEuler(E.set(m[re],m[re+1],m[re+2])),y.set(x[re],x[re+1],x[re+2]),b.setScalar(Math.max(1e-4,Fe)),A.compose(y,T,b),d.setMatrixAt(q,A),S[q]<1.2&&x[re+1]>Pe+.5&&Math.random()<.4&&a.spawn([x[re],x[re+1],x[re+2]],[0,.5,0],1.2,.6,2.2,[.1,.1,.1],[.3,.3,.3],.5)}d.instanceMatrix.needsUpdate=!0;const ie=innerWidth,ce=innerHeight;for(const q of z){if(q.t>1.1){q.d.style.display!=="none"&&(q.d.style.display="none");continue}if(q.t+=W,y.copy(q.p).project(t),y.z>1){q.d.style.display="none";continue}const re=(y.x*.5+.5)*ie+q.ox,Pe=(-y.y*.5+.5)*ce-q.t*46;q.d.style.transform=`translate(${re|0}px,${Pe|0}px) translate(-50%,-100%) scale(${(1+.4*Math.max(0,.15-q.t)/.15).toFixed(2)})`,q.d.style.opacity=Math.min(1,(1.1-q.t)*3).toFixed(2)}}};return ye}const rS=150,aS=3;let jl=[];function Rf(s,e,t=!1,n=""){jl.push({el:s,d:e,khoa:t,mau:n})}function lS(){jl.sort((e,t)=>t.khoa-e.khoa||e.d-t.d);let s=0;for(const e of jl){const t=s<aS&&(e.khoa||e.d<rS);t&&s++,e.el._chu!==t&&(e.el._chu=t,e.el.classList.toggle("dot",!t)),e.mau&&e.el._mau!==e.mau&&(e.el._mau=e.mau,e.el.style.setProperty("--c",e.mau))}jl=[]}const Yi=[{id:"thuong",ten:"Thường",col:"#c9d3e0",k:1,w:60},{id:"hiem",ten:"Hiếm",col:"#4fb3ff",k:1.5,w:27},{id:"quy",ten:"Quý",col:"#b46cff",k:2.1,w:10},{id:"ht",ten:"Huyền thoại",col:"#ffb300",k:3,w:3}],Fp={troi:[60,27,10,3],haitac:[34,38,21,7],trum:[0,0,62,38]},Pl=s=>(Math.round(s*10)/10).toString().replace(".",","),Di={giap:{ten:"Tấm giáp thép",loai:"nang-cap",w:9,desc:s=>`Giáp +${Pl(5*s)} %`,viet:"GIÁP"},"hoa-luc":{ten:"Đạn pháo cải tiến",loai:"nang-cap",w:9,desc:s=>`Hoả lực +${Pl(10*s)} %`,viet:"HL"},"dong-co":{ten:"Động cơ tăng áp",loai:"nang-cap",w:8,desc:s=>`Tốc độ +${Pl(6*s)} %`,viet:"ĐC"},"banh-lai":{ten:"Bánh lái thuỷ lực",loai:"nang-cap",w:7,desc:s=>`Lái +${Pl(12*s)} %`,viet:"LÁI"},"than-tau":{ten:"Gia cố thân tàu",loai:"nang-cap",w:8,desc:s=>`Thân tàu tối đa +${Math.round(20*s)}`,viet:"TT"},radar:{ten:"Radar cải tiến",loai:"nang-cap",w:3,desc:()=>"Radar hiện mọi thùng hàng và hải tặc ở xa",viet:"RD"},"sung-tieu-lien":{ten:"Súng tiểu liên chiến sĩ",loai:"vu-khi",w:6,desc:()=>"Ba chiến sĩ ở mũi tàu bắn · tầm 150 m",viet:"TL"},"sung-may":{ten:"Súng máy 12,7 mm",loai:"vu-khi",w:6,desc:()=>"Tháp súng mũi tàu · tầm 270 m · kèm 200 viên",viet:"12,7"},"phao-nuoc":{ten:"Pháo nước",loai:"vu-khi",w:4,desc:()=>"Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu",viet:"PN"},"ten-lua":{ten:"Tên lửa",loai:"vu-khi",w:6,desc:s=>`+${Math.round(3*s)} quả tên lửa tự dẫn · tầm 500 m`,viet:"TL"},"hop-dan":{ten:"Hộp đạn 12,7 mm",loai:"dan",w:8,desc:s=>`+${Math.round(150*s)} viên đạn súng máy`,viet:"ĐẠN"},"binh-chua-chay":{ten:"Bình chữa cháy",loai:"dung",w:7,desc:()=>"+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)",viet:"CC"},"bo-sua-chua":{ten:"Bộ sửa chữa",loai:"dung",w:8,desc:()=>"+1 bộ · hồi 40 thân tàu (phím X)",viet:"SC"},"man-khoi":{ten:"Lựu đạn khói",loai:"dung",w:5,desc:()=>"+1 quả · 8 giây màn khói, địch bắn trượt (phím V)",viet:"KHÓI"}},cS={"nang-cap":"Nâng cấp","vu-khi":"Vũ khí",dan:"Đạn dược",dung:"Đồ dùng"},Cf={},cr=new Map,pm=[];function Pf(s){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,54,6,64,64,64);n.addColorStop(0,"#1d3a6b"),n.addColorStop(1,"#081428"),t.fillStyle=n,t.fillRect(0,0,128,128),t.strokeStyle="rgba(242,183,5,.85)",t.lineWidth=4,t.beginPath(),t.arc(64,64,46,0,7),t.stroke();const i=Di[s]||{viet:s==="co-hai-tac"?"☠":"?"};return t.fillStyle="#ffd54a",t.font='900 30px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i.viet,64,66),e.toDataURL()}function mm(s){const e=Cf[s]||={img:null,ok:!1,tries:0,ph:Pf(s)},t=new Image;t.onload=()=>{e.img=t,e.ok=!0;for(const n of cr.get(s)||[])n.style.backgroundImage=`url("${t.src}")`;pm.forEach(n=>n(s))},t.onerror=()=>{++e.tries<40&&setTimeout(()=>mm(s),12e3)},t.src=`./vat-pham/${s}.webp`+(e.tries?`?r=${Date.now()}`:"")}[...Object.keys(Di),"co-hai-tac"].forEach(mm);const hS=s=>{const e=Cf[s];return e&&e.ok?e.img.src:e?e.ph:Pf(s)};function ca(s,e){s._ico&&cr.get(s._ico)&&cr.get(s._ico).delete(s),s._ico=e,cr.has(e)||cr.set(e,new Set),cr.get(e).add(s),s.style.backgroundImage=`url("${hS(e)}")`}function zp(s,e,t){t=t||document.createElement("canvas"),t.width=t.height=256;const n=t.getContext("2d");n.clearRect(0,0,256,256);const i=Yi[e].col,o=Cf[s],r=n.createRadialGradient(128,128,70,128,128,127);if(r.addColorStop(0,i+"cc"),r.addColorStop(1,i+"00"),n.fillStyle=r,n.fillRect(0,0,256,256),n.fillStyle="#071226",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.save(),n.beginPath(),n.arc(128,128,90,0,7),n.clip(),o&&o.ok)n.drawImage(o.img,38,38,180,180);else{const c=new Image;c.src=o?o.ph:Pf(s),c.complete?n.drawImage(c,38,38,180,180):(n.fillStyle="#ffd54a",n.font="900 44px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((Di[s]||{}).viet||"?",128,130))}const a=n.createLinearGradient(0,38,0,218);a.addColorStop(0,"rgba(255,255,255,.18)"),a.addColorStop(.45,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.restore();const l=n.createLinearGradient(0,30,0,226);l.addColorStop(0,"#ffffff"),l.addColorStop(.25,i),l.addColorStop(.8,i),l.addColorStop(1,"#202838"),n.strokeStyle=l,n.lineWidth=12,n.beginPath(),n.arc(128,128,98,0,7),n.stroke(),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=2,n.beginPath(),n.arc(128,128,91,0,7),n.stroke();for(let c=0;c<=e;c++){const h=128+(c-e/2)*20,f=226;n.fillStyle=i,n.strokeStyle="#071226",n.lineWidth=3,n.beginPath();for(let u=0;u<10;u++){const g=u%2?4:9,d=-Math.PI/2+u*Math.PI/5;n.lineTo(h+Math.cos(d)*g,f+Math.sin(d)*g)}n.closePath(),n.stroke(),n.fill()}return t}function uS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=["#8a5a30","#7a4e28","#956436","#6e4422"];for(let r=0;r<6;r++)t.fillStyle=n[r%4],t.fillRect(r*256/6,0,256/6,256);for(let r=0;r<500;r++){t.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"190,140,90"},${(.08+Math.random()*.14).toFixed(2)})`,t.lineWidth=1;const a=Math.random()*256;t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+(Math.random()-.5)*8,256*.3,a+(Math.random()-.5)*8,256*.7,a+(Math.random()-.5)*6,256),t.stroke()}for(let r=0;r<=6;r++)t.fillStyle="rgba(20,10,4,.75)",t.fillRect(r*256/6-2,0,4,256);t.fillStyle="rgba(30,20,10,.85)";for(let r=0;r<6;r++)for(const a of[18,238])t.beginPath(),t.arc(r*256/6+256/12,a,3.5,0,7),t.fill();const i=t.createLinearGradient(0,256*.6,0,256);i.addColorStop(0,"rgba(20,30,20,0)"),i.addColorStop(1,"rgba(30,45,25,.55)"),t.fillStyle=i,t.fillRect(0,0,256,256),t.fillStyle="rgba(235,230,215,.85)",t.font='900 34px "Be Vietnam Pro", Arial, sans-serif',t.textAlign="center",t.textBaseline="middle",t.save(),t.globalAlpha=.75,t.fillText("HÀNG CỨU HỘ",256/2,256/2-14),t.font='800 22px "Be Vietnam Pro", Arial',t.fillText("▲ ▲ ▲",256/2,256/2+22),t.restore();const o=new vn(e);return o.colorSpace=Gt,o.anisotropy=8,o}function fS(s){const{scene:e,camera:t,ship:n,game:i}=s,o=uS(),r={wood:new Re({map:o,bumpMap:o,bumpScale:1.2,roughness:.82}),iron:new Re({color:2830133,roughness:.42,metalness:.8}),rust:new Re({color:6963238,roughness:.7,metalness:.4}),float:new ln({color:16734740,roughness:.38,clearcoat:.7,clearcoatRoughness:.2}),tape:new Re({color:15921902,roughness:.3,emissive:16777215,emissiveIntensity:.12}),rope:new Re({color:13220234,roughness:.95})},a={crate:new Ht(1.6,1.1,1.1),band:new Ht(.1,1.16,1.16),edge:new Ht(1.66,.08,.08),float:new gs(.27,1.3,6,16),tape:new pn(.28,.28,.09,16),rope:new ks(.62,.025,6,20),beam:(()=>{const O=new pn(1,1,80,20,1,!0);return O.translate(0,40,0),O})(),halo:new Ti(1,1),ring:new ks(1.75,.05,8,56),lamp:new gn(.12,10,8)},l=(O,N)=>new Jt({uniforms:{uCol:{value:new Ne(O)},uA:{value:N},uT:{value:0}},vertexShader:`varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,transparent:!0,depthWrite:!1,blending:bi,side:_n,fog:!1}),c=(()=>{const O=document.createElement("canvas");O.width=O.height=128;const N=O.getContext("2d"),H=N.createRadialGradient(64,64,0,64,64,64);return H.addColorStop(0,"rgba(255,255,255,.55)"),H.addColorStop(.35,"rgba(255,255,255,.15)"),H.addColorStop(.72,"rgba(255,255,255,.75)"),H.addColorStop(.8,"rgba(255,255,255,.2)"),H.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=H,N.fillRect(0,0,128,128),new vn(O)})(),h={},f=(O,N)=>{const H=O+"|"+N;if(h[H])return h[H].tex;const z=zp(O,N),Q=new vn(z);return Q.colorSpace=Gt,Q.anisotropy=4,h[H]={c:z,tex:Q,id:O,ri:N},Q};pm.push(O=>{for(const N of Object.values(h))N.id===O&&(zp(N.id,N.ri,N.c),N.tex.needsUpdate=!0)});const u=[];let g=0,d=!1;const x=(O,N)=>O+Math.random()*(N-O),v=O=>{const N=Fp[O]||Fp.troi;let H=Math.random()*N.reduce((z,Q)=>z+Q,0);for(let z=0;z<4;z++)if(H-=N[z],H<0)return z;return 0},m=()=>{const O=Object.keys(Di).filter(z=>s.itemOk(z));let N=0;for(const z of O)N+=Di[z].w;let H=Math.random()*N;for(const z of O)if(H-=Di[z].w,H<0)return z;return O[0]};function p(O,N,H,z,Q="troi"){g++,H||(H=!d&&g>=6&&s.itemOk("sung-may")?"sung-may":m()),H==="sung-may"&&(d=!0),z===void 0&&(z=v(Q));const V=new Ne(Yi[z].col),ee=new vt,ye=new vt,W=new vt;ee.add(ye,W),ee.position.set(O,0,N),e.add(ee);const F=R=>(R.castShadow=!0,R.receiveShadow=!0,R),ie=F(new ve(a.crate,r.wood));ie.position.y=.42,ye.add(ie);for(const R of[-.55,.55]){const ae=F(new ve(a.band,r.iron));ae.position.set(R,.42,0),ye.add(ae)}for(const[R,ae]of[[.97,.55],[.97,-.55],[-.13,.55],[-.13,-.55]]){const ne=new ve(a.edge,r.rust);ne.position.set(0,R,ae),ye.add(ne)}for(const R of[-1,1]){const ae=F(new ve(a.float,r.float));ae.rotation.z=Math.PI/2,ae.position.set(0,.02,R*.82),ye.add(ae);for(const ne of[-.42,.42]){const se=new ve(a.tape,r.tape);se.rotation.z=Math.PI/2,se.position.set(ne,.02,R*.82),ye.add(se)}for(const ne of[-.2,.2]){const se=new ve(a.rope,r.rope);se.position.set(ne,.25,R*.5),se.scale.set(1,1.1,.75),ye.add(se)}}const ce=new ve(a.lamp,new Ln({color:V.clone().multiplyScalar(4)}));ce.position.set(0,1.04,0),ye.add(ce),ye.scale.setScalar(1.45);const q=new ve(a.beam,l(V,.55));q.scale.set(1.5,1,1.5);const re=new ve(a.beam,l(V.clone().lerp(new Ne(1,1,1),.45),.9));re.scale.set(.38,1,.38);const Pe=new ve(a.halo,new Ln({map:c,color:V,transparent:!0,opacity:.8,depthWrite:!1,blending:bi,fog:!1}));Pe.rotation.x=-Math.PI/2,Pe.scale.setScalar(10);const Fe=new yc(new Ba({map:f(H,z),transparent:!0,depthWrite:!1,fog:!1}));Fe.scale.setScalar(3.6),Fe.position.y=5.2,Fe.renderOrder=6;const at=new ve(a.ring,new Ln({color:V.clone().multiplyScalar(2.2),transparent:!0,opacity:.85,fog:!1}));at.position.y=5.2;const Me=at.clone();Me.scale.setScalar(.86),q.renderOrder=re.renderOrder=2,W.add(q,re,Pe,Fe,at,Me);const Z={root:ee,body:ye,fxg:W,b1:q,b2:re,halo:Pe,badge:Fe,ring:at,ring2:Me,id:H,ri:z,col:V,spin:x(0,6),drift:x(-.3,.3),pull:0,picked:!1,t:0,src:Q};return u.push(Z),Z}function S(){for(let O=0;O<30;O++){const N=Math.random()<.65,H=n.head+(N?x(-1.6,1.6):x(0,6.283)),z=x(180,700),Q=n.pos.x+Math.cos(H)*z,V=n.pos.z-Math.sin(H)*z;if(!(s.avoid(Q,V)||u.some(ee=>Math.hypot(ee.root.position.x-Q,ee.root.position.z-V)<120)))return p(Q,V)}return null}function _(){const O=Math.cos(n.head),N=-Math.sin(n.head),H=-N,z=O;[["sung-tieu-lien",135,14],["binh-chua-chay",190,-26],["giap",248,8]].forEach(([Q,V,ee],ye)=>p(n.pos.x+O*V+H*ee,n.pos.z+N*V+z*ee,Q,ye===2?1:0))}const D=document.getElementById("marks"),A=[],T=new C,E=document.createElement("div");E.id="vpCard",E.innerHTML='<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>',document.body.appendChild(E);const b=[];let y=0,I=!1;function U(O,N,H){b.push({id:O,ri:N,txt:H})}function k(){const O=b.shift();if(!O)return;const N=Yi[O.ri],H=Di[O.id];E.style.setProperty("--rc",N.col),ca(E.querySelector(".vpi"),O.id),E.querySelector("i").textContent=`${N.ten} · ${cS[H.loai]}`,E.querySelector("b").textContent=H.ten,E.querySelector("span").textContent=O.txt,E.classList.remove("in"),E.offsetWidth,E.classList.add("in"),I=!0,y=0}return{crates:u,drop:p,chapterOne:_,showCard:U,RAR:Yi,ITEMS:Di,dropFrom(O,N,H){if(H==="trum")for(let z=0;z<3;z++){const Q=z*2.1;p(O+Math.cos(Q)*16,N+Math.sin(Q)*16,void 0,void 0,"trum")}else p(O,N,void 0,void 0,"haitac")},update(O,N){i.started&&u.filter(V=>V.src==="troi").length<6&&S();for(let V=u.length-1;V>=0;V--){const ee=u[V],ye=ee.root.position;ee.t+=O;const W=n.pos.x-ye.x,F=n.pos.z-ye.z,ie=Math.hypot(W,F);if(ie>1400&&!ee.picked){e.remove(ee.root),u.splice(V,1);continue}const ce=Math.cos(n.head),q=-Math.sin(n.head),re=Math.max(-9,Math.min(9,-(W*ce+F*q))),Pe=n.pos.x+ce*re,Fe=n.pos.z+q*re,at=Math.hypot(Pe-ye.x,Fe-ye.z);if(!ee.picked&&i.started&&s.canPick()&&at<26){ee.pull=Math.min(ee.pull+O*30,34);const se=ee.pull*O/Math.max(at,.01);if(ye.x+=(Pe-ye.x)*Math.min(1,se),ye.z+=(Fe-ye.z)*Math.min(1,se),at<10){ee.picked=!0,ee.t=0;const le=s.onPickup(ee.id,ee.ri,Yi[ee.ri].k)||Di[ee.id].desc(Yi[ee.ri].k);U(ee.id,ee.ri,le),s.sfx("nhat",ee.ri),s.fx.glitter({x:ye.x,y:2.5,z:ye.z},[ee.col.r,ee.col.g,ee.col.b])}}if(ee.picked){const se=Math.min(1,ee.t/.45);ee.root.scale.setScalar(Math.max(.01,1-se)),ye.y+=O*9,se>=1&&(e.remove(ee.root),u.splice(V,1));continue}ye.x+=Math.cos(ee.drift)*.25*O,ye.z+=Math.sin(ee.drift)*.25*O;const Me=s.waveH(ye.x,ye.z);ye.y=Me-.25,ee.body.rotation.set((s.waveH(ye.x,ye.z+1.2)-s.waveH(ye.x,ye.z-1.2))*.5,ee.spin+N*.05,-(s.waveH(ye.x+1.2,ye.z)-s.waveH(ye.x-1.2,ye.z))*.5),ee.badge.position.y=5.2+Math.sin(N*1.6+ee.spin)*.35,ee.ring.position.y=ee.ring2.position.y=ee.badge.position.y,ee.ring.rotation.set(Math.PI/2+Math.sin(N*.9+ee.spin)*.25,N*1.6,0),ee.ring2.rotation.set(N*1.3,Math.PI/2,N*.7),ee.halo.position.y=.33;const Z=.5+.5*Math.sin(N*2.4+ee.spin);ee.halo.scale.setScalar(9+Z*2.5),ee.halo.material.opacity=.55+.35*Z;const R=Math.min(1,Math.max(0,(ie-60)/600)),ae=Math.max(1.2+R*3,ie*.011),ne=Math.max(.32+R*.8,ie*.0035);ee.b1.scale.set(ae,1,ae),ee.b2.scale.set(ne,1,ne),ee.b1.material.uniforms.uT.value=ee.b2.material.uniforms.uT.value=N+ee.spin,ee.badge.scale.setScalar(3.6+R*4)}const H=innerWidth,z=innerHeight;let Q=0;for(const V of u){if(V.picked)continue;const ee=V.root.position,ye=Math.hypot(ee.x-n.pos.x,ee.z-n.pos.z);if(ye>380||(T.set(ee.x,ee.y+8.4,ee.z).project(t),T.z>1||Math.abs(T.x)>1||Math.abs(T.y)>1))continue;let W=A[Q];W||(W=document.createElement("div"),W.className="mk vpk",D.appendChild(W),A.push(W)),Q++;const F=`${Di[V.id].ten} · ${Math.round(ye)} m`;W._t!==F&&(W._t=F,W.textContent=F),W.style.borderLeftColor=Yi[V.ri].col,W.style.color=V.ri?Yi[V.ri].col:"",W.style.display="",W.style.transform=`translate(${(T.x*.5+.5)*H|0}px,${(-T.y*.5+.5)*z|0}px) translate(-50%,-100%)`,Rf(W,ye,!1,Yi[V.ri].col)}for(let V=Q;V<A.length;V++)A[V].style.display="none";I?(y+=O,y>2.9&&(E.classList.remove("in"),I=!1,y=0)):b.length&&(y+=O,y>.35&&k())},radar(O,N,H,z,Q){for(const V of u){if(V.picked)continue;const ee=V.root.position,ye=Math.hypot(ee.x-n.pos.x,ee.z-n.pos.z);if(!Q&&ye>450)continue;let[W,F]=N(ee.x,ee.z);const ie=Math.hypot(W-H,F-H)>H-6;if(ie){if(!Q)continue;const ce=Math.atan2(F-H,W-H);W=H+Math.cos(ce)*(H-6),F=H+Math.sin(ce)*(H-6)}O.fillStyle=Yi[V.ri].col,O.globalAlpha=ie?.6:.95,O.beginPath(),O.moveTo(W,F-4),O.lineTo(W+3.5,F),O.lineTo(W,F+4),O.lineTo(W-3.5,F),O.fill()}O.globalAlpha=1},map(O,N){for(const H of u){if(H.picked)continue;const[z,Q]=N(H.root.position.x,H.root.position.z);O.fillStyle=Yi[H.ri].col,O.beginPath(),O.moveTo(z,Q-6),O.lineTo(z+5,Q),O.lineTo(z,Q+6),O.lineTo(z-5,Q),O.fill()}},objects:()=>u.map(O=>O.fxg)}}const ta=new C;function Pi(s,e,t,n,i,o){const r=2*Math.PI*i/4,a=Math.max(o-2*i,0),l=Math.PI/4;ta.copy(e),ta[n]=0,ta.normalize();const c=.5*r/(r+a),h=1-ta.angleTo(s)/l;return Math.sign(ta[t])===1?h*c:a/(r+a)+c+c*(1-h)}class dS extends Ht{constructor(e=1,t=1,n=1,i=2,o=.1){if(i=i*2+1,o=Math.min(e/2,t/2,n/2,o),super(1,1,1,i,i,i),i===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new C,l=new C,c=new C(e,t,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,f=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,d=new C,x=.5/i;for(let v=0,m=0;v<h.length;v+=3,m+=2)switch(a.fromArray(h,v),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[v+0]=c.x*Math.sign(a.x)+l.x*o,h[v+1]=c.y*Math.sign(a.y)+l.y*o,h[v+2]=c.z*Math.sign(a.z)+l.z*o,f[v+0]=l.x,f[v+1]=l.y,f[v+2]=l.z,Math.floor(v/g)){case 0:d.set(1,0,0),u[m+0]=Pi(d,l,"z","y",o,n),u[m+1]=1-Pi(d,l,"y","z",o,t);break;case 1:d.set(-1,0,0),u[m+0]=1-Pi(d,l,"z","y",o,n),u[m+1]=1-Pi(d,l,"y","z",o,t);break;case 2:d.set(0,1,0),u[m+0]=1-Pi(d,l,"x","z",o,e),u[m+1]=Pi(d,l,"z","x",o,n);break;case 3:d.set(0,-1,0),u[m+0]=1-Pi(d,l,"x","z",o,e),u[m+1]=1-Pi(d,l,"z","x",o,n);break;case 4:d.set(0,0,1),u[m+0]=1-Pi(d,l,"x","y",o,e),u[m+1]=1-Pi(d,l,"y","x",o,t);break;case 5:d.set(0,0,-1),u[m+0]=Pi(d,l,"x","y",o,e),u[m+1]=1-Pi(d,l,"y","x",o,t);break}}}function gm(s,e,t,n,i="#f1ece0"){s.save(),s.translate(e,t),s.scale(n/100,n/100),s.fillStyle=i,s.strokeStyle=i,s.lineCap="round",s.lineWidth=14;for(const o of[.7,-.7]){s.save(),s.rotate(o),s.beginPath(),s.moveTo(-62,0),s.lineTo(62,0),s.stroke();for(const r of[-62,62])s.beginPath(),s.arc(r,-7,9,0,7),s.arc(r,7,9,0,7),s.fill();s.restore()}s.beginPath(),s.ellipse(0,-14,36,34,0,0,7),s.fill(),s.fillRect(-20,6,40,26),s.fillStyle="#121316",s.beginPath(),s.ellipse(-14,-14,10,11,0,0,7),s.ellipse(14,-14,10,11,0,0,7),s.fill(),s.beginPath(),s.moveTo(0,-2),s.lineTo(-5,8),s.lineTo(5,8),s.fill();for(let o=-2;o<=2;o++)s.fillRect(o*7-1.5,20,3,12);s.restore()}const Lh={};function pS(s){if(Lh[s])return Lh[s];const e=1024,t=256,n=document.createElement("canvas");n.width=e,n.height=t;const i=n.getContext("2d"),o=t*.62;i.fillStyle="#262a30",i.fillRect(0,0,e,t);for(let a=0;a<e;a+=58)i.fillStyle="rgba(255,255,255,.035)",i.fillRect(a,0,2,o);for(let a=40;a<o;a+=52)i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,a,e,2);for(let a=0;a<70;a++){const l=Math.random()*e,c=20+Math.random()*80,h=i.createLinearGradient(0,22,0,22+c);h.addColorStop(0,`rgba(140,60,30,${(.25+Math.random()*.3).toFixed(2)})`),h.addColorStop(1,"rgba(140,60,30,0)"),i.fillStyle=h,i.fillRect(l,22,1+Math.random()*3,c)}i.fillStyle="#9d0f16",i.fillRect(0,0,e,16),i.fillStyle="#c4141d",i.fillRect(0,30,e,12),i.fillStyle="#5a0a0e",i.fillRect(0,o-6,e,6),i.fillStyle="#0b0c0e",i.fillRect(0,o,e,t),i.fillStyle="#e8e2d2",i.beginPath();for(let a=0;a<6;a++){const l=e*.8+a*30;i.moveTo(l,48),i.lineTo(l+15,48),i.lineTo(l+7.5,74-a*2.5)}if(i.fill(),gm(i,e*.89,112,90),s==="me"){i.fillStyle="#d61a22",i.font='900 54px "Be Vietnam Pro", Arial, sans-serif',i.textBaseline="middle",i.fillText("HẮC LONG",e*.34,96),i.strokeStyle="#d61a22",i.lineWidth=6,i.beginPath();for(let a=e*.12;a<e*.7;a+=4)i.lineTo(a,140+Math.sin(a*.03)*10);i.stroke()}for(let a=0;a<400;a++)i.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${(.015+Math.random()*.03).toFixed(3)})`,i.fillRect(Math.random()*e,Math.random()*t,3+Math.random()*25,2+Math.random()*8);const r=new vn(n);return r.colorSpace=Gt,r.anisotropy=8,Lh[s]=r}let Ih=null;function mS(){if(Ih)return Ih;const s=document.createElement("canvas");s.width=256,s.height=170;const e=s.getContext("2d");e.fillStyle="#0c0c0e",e.fillRect(0,0,256,170);for(let n=0;n<200;n++)e.fillStyle=`rgba(255,255,255,${(Math.random()*.03).toFixed(3)})`,e.fillRect(Math.random()*256,Math.random()*170,2+Math.random()*12,1+Math.random()*3);gm(e,128,88,88),e.fillStyle="#b3121b",e.fillRect(0,0,256,8),e.fillRect(0,162,256,8);const t=new vn(s);return t.colorSpace=Gt,Ih=t}const pt={dark:new Re({color:3488321,roughness:.5,metalness:.3}),deck:new Re({color:2894375,roughness:.9}),red:new Re({color:11735579,roughness:.45,metalness:.2}),gun:new Re({color:987154,roughness:.35,metalness:.85}),rust:new Re({color:5911072,roughness:.8,metalness:.3}),win:new Re({color:789776,emissive:16726554,emissiveIntensity:.35,roughness:.08,metalness:.6}),raft:new Re({color:15328472,roughness:.55}),tarp:new Re({color:3817258,roughness:.95}),lamp:new Ln({color:new Ne(16722458).multiplyScalar(5)}),tube:new Re({color:2303274,roughness:.7,metalness:.05}),steel:new Re({color:10133670,roughness:.3,metalness:.9}),cloth:new Re({color:2369067,roughness:.95}),skin:new Re({color:10119754,roughness:.8}),band:new Re({color:10687002,roughness:.8})};function Ls(s,e,t,n,i){const o=new vt;o.position.set(e,t,n),o.rotation.y=i;const r=new ve(new gs(.2,.62,4,10),pt.cloth);r.position.y=.95,r.castShadow=!0,o.add(r);for(const h of[-1,1]){const f=new ve(new gs(.085,.5,3,8),pt.cloth);f.position.set(0,.3,h*.11),o.add(f)}const a=new ve(new gn(.15,14,10),pt.skin);a.position.y=1.55,o.add(a);const l=new ve(new gn(.158,14,8,0,Math.PI*2,0,Math.PI*.5),pt.band);l.position.y=1.57,o.add(l);const c=new ve(new Ht(.75,.08,.06),pt.gun);return c.position.set(.3,1.08,.16),c.rotation.z=.35,o.add(c),s.add(o),o}function gS(s,e){const t=new vt;t.rotation.order="YXZ";const n=U=>s.shadowy(U),i=(U,k,G,O,N=t)=>(U.position.set(k,G,O),N.add(U),U),o=(U,k,G,O)=>new ve(new Ht(U,k,G),O),r=(U,k,G,O,N=12)=>new ve(new pn(U,k,G,N),O),a=(U,k,G,O,N=.14)=>new ve(new dS(U,k,G,3,Math.min(N,U/2-.01,k/2-.01,G/2-.01)),O),l=(U,k,G,O,N=t)=>{const H=new C().subVectors(k,U),z=r(G,G,H.length(),O,8);return z.position.copy(U).addScaledVector(H,.5),z.quaternion.setFromUnitVectors(new C(0,1,0),H.normalize()),N.add(z),z},c=e==="xuong"?12:e==="vutrang"?20:36,h=e==="xuong"?3.4:e==="vutrang"?5.2:8.6,f=n(s.vesselHull(c,h,new Re({map:pS(e),roughness:.5,metalness:.35}),e==="xuong"?.5:.8));e==="xuong"&&(f.scale.y=.7),e==="me"&&(f.scale.y=1.35),t.add(f);const u=e==="xuong"?.92:e==="vutrang"?1.4:1.95;i(o(c*.9,.06,h*.84,pt.deck),0,u,0);const g=[],d=[],x=(U,k,G=1)=>{const O=new vt;i(O,U,k,0),n(i(r(.35*G,.45*G,.5*G,pt.dark),0,.25*G,0,O));const N=n(i(o(.12*G,.75*G,1.2*G,pt.red),.45*G,.75*G,0,O));N.rotation.z=-.15;for(const H of[-.14,.14]){const z=i(r(.05*G,.06*G,1.8*G,pt.gun,8),1.1*G,.72*G,H*G,O);z.rotation.z=Math.PI/2}return n(i(o(.6*G,.35*G,.5*G,pt.gun),.1*G,.7*G,0,O)),g.push({yaw:O,muzzle:new C(2*G,.72*G,0)}),O},v=(U,k,G,O)=>{const N=new vt;i(N,U,k,G),N.rotation.z=.35,n(i(o(1.4,.7,.9,pt.dark),0,0,0,N));for(let H=0;H<O;H++)i(r(.11,.11,.05,pt.red,10),.71,(H%2-.5)*.3,(Math.floor(H/2)-(Math.ceil(O/2)-1)/2)*.28,N).rotation.z=Math.PI/2;d.push(new C(U+.8,k+.4,G))};let m=0,p=4,S=null;if(e==="xuong"){const U=-c*.12;n(i(a(1.5,.95,1.5,pt.dark,.18),U,u+.48,0));const k=i(a(.06,.62,1.4,pt.win,.02),U+.86,u+1.15,0);k.rotation.z=-.55,i(a(.9,.5,1.3,pt.red,.1),U-1,u+.25,0);const G=u+2.35;for(const[O,N]of[[U+.7,.75],[U+.7,-.75],[U-1.3,.75],[U-1.3,-.75]])n(l(new C(O,u+.05,N),new C(O-.1,G,N*.92),.045,pt.steel));n(i(a(2.4,.1,1.85,pt.red,.05),U-.35,G+.04,0));for(const O of[-.45,.45])i(new ve(new gn(.09,8,6),pt.lamp),U+.85,G-.05,O).userData.lamp=!0;for(const O of[-1,1]){const N=[];for(let z=0;z<=10;z++){const Q=z/10,V=-c/2+.3+Q*(c*.86);N.push(new C(V,u-.05+Q*Q*.35,O*(h/2-.05)*(1-Math.pow(Q,3)*.75)))}const H=new Ai(new ki(N),40,.3,10,!1);n(i(new ve(H,pt.tube),0,0,0)),i(new ve(new Ai(new ki(N.map(z=>z.clone().add(new C(0,.02,O*.29)))),40,.035,6,!1),pt.red),0,0,0)}for(const O of[-.7,0,.7])n(i(a(.62,.9,.46,pt.gun,.2),-c/2-.25,u+.3,O)),i(a(.5,.12,.48,pt.red,.05),-c/2-.25,u+.55,O),i(o(.16,1,.1,pt.gun),-c/2-.2,u-.6,O);x(c*.26,u,.85),i(a(1.4,.55,1.2,pt.tarp,.12),U-2.6,u+.28,0),Ls(t,U-.6,u,.35,0),Ls(t,c*.16,u,-.7,.4),m=U-1.35,p=2.6}else if(e==="vutrang"){const U=-c*.12;n(i(a(5.2,1.9,h*.78,pt.dark,.2),U,u+.95,0)),n(i(a(3.2,1.3,h*.62,pt.dark,.2),U+.4,u+2.55,0)),i(o(.05,.5,h*.55,pt.win),U+2.02,u+2.65,0);for(const k of[-1,1])i(o(2.4,.4,.05,pt.win),U+.4,u+2.65,k*(h*.31+.03));i(a(5.4,.18,h*.8,pt.red,.08),U,u+1.95,0),i(a(3.5,.12,h*.66,pt.red,.05),U+.4,u+3.25,0);for(const k of[-1,1])for(let G=0;G<5;G++){const O=U+2.8+G*1.55,N=k*h*(.4-G*.018);l(new C(O,u,N),new C(O,u+.9,N),.03,pt.steel)}for(const k of[-1,1])l(new C(U+2.8,u+.9,k*h*.4),new C(U+2.8+6.2,u+.9,k*h*.328),.035,pt.steel);Ls(t,U+3.4,u,1.3,-.3),Ls(t,U-2.9,u,-1.2,Math.PI),Ls(t,U+.4,u+1.9,1.85,.6),x(c*.3,u,1.05),v(U-1.6,u+2.1,0,6),n(i(r(.38,.45,1.6,pt.gun,12),U-2,u+3.6,0)),m=U+.4,p=6.5}else{const U=-c*.16;n(i(a(11,2.6,h*.8,pt.dark,.25),U,u+1.3,0)),n(i(a(7,2.2,h*.66,pt.dark,.25),U+.8,u+3.7,0)),n(i(a(4.2,1.7,h*.52,pt.dark,.22),U+1.4,u+5.65,0));for(const[N,H,z]of[[11.2,u+2.65,.8],[7.2,u+4.85,.66],[4.4,u+6.55,.52]])i(a(N,.2,h*z+.05,pt.red,.08),U+(N>10?0:N>6?.8:1.4),H,0);for(const N of[-1,1])for(let H=0;H<7;H++){const z=U+5.8+H*1.7;l(new C(z,u,N*h*.42),new C(z,u+1,N*h*.42*(1-H*.05)),.035,pt.steel)}for(const N of[-1,1])l(new C(U+5.8,u+1,N*h*.42),new C(U+5.8+10.2,u+1,N*h*.42*.7),.04,pt.steel);for(const[N,H,z,Q]of[[11,u+2.75,.8,0],[7,u+4.95,.66,.8]])for(const V of[-1,1]){const ee=V*(h*z/2-.12),ye=U+Q-N/2+.2,W=U+Q+N/2-.2;l(new C(ye,H+.75,ee),new C(W,H+.75,ee),.03,pt.steel);for(let F=ye;F<=W+.01;F+=(W-ye)/6)l(new C(F,H,ee),new C(F,H+.75,ee),.025,pt.steel)}for(const N of[-1,1])for(const H of[U-2.2,U-.6]){const z=n(i(new ve(new gs(.32,.9,4,12),pt.raft),H,u+3.15,N*(h*.4-.35)));z.rotation.z=Math.PI/2}for(const N of[-1,1]){const H=i(r(.22,.16,.36,pt.gun,12),U+3.4,u+6.75,N*.9);H.rotation.z=Math.PI/2,i(new ve(new wc(.18,12),pt.lamp),U+3.59,u+6.75,N*.9).rotation.y=Math.PI/2}const k=U+.1,G=u+6.5;for(const[N,H]of[[[k-.6,G,-.9],[k,G+3.2,0]],[[k-.6,G,.9],[k,G+3.2,0]],[[k+.7,G,0],[k,G+3.2,0]]])n(l(new C(...N),new C(...H),.06,pt.steel));const O=i(new vt,k,G+3.35,0);S=O,n(i(a(.25,.2,3.2,pt.dark,.06),0,0,0,O)),i(r(.18,.22,.3,pt.gun,10),k,G+3.15,0),Ls(t,U+7,u,2.2,.3),Ls(t,U+9.5,u,-2,-.2),Ls(t,U-6.5,u,1.8,Math.PI),Ls(t,U+.8,u+2.6,-3.1,.8),i(o(.06,.6,h*.45,pt.win),U+3.52,u+5.8,0);for(const N of[-1,1]){for(let H=0;H<4;H++)i(o(1,.45,.05,pt.win),U-4+H*2.6,u+1.6,N*(h*.4+.03));i(o(5,.45,.05,pt.win),U+.8,u+3.9,N*(h*.33+.03))}x(c*.3,u,1.4),x(U-3.2,u+2.6,1.2),v(U+4.2,u+2.95,-1.4,6),v(U+4.2,u+2.95,1.4,6),v(U-5,u+2.95,0,8);for(const N of[-1.4,1.4])n(i(r(.6,.7,2.6,pt.gun,14),U-1.5,u+6,N));for(let N=0;N<3;N++)i(o(2.4,1,1.6,pt.tarp),c*.06+N*2.6,u+.5,(N%2-.5)*2.2);m=U+1.4,p=11}const _=e==="xuong"?u+2.4:e==="vutrang"?u+3.3:u+6.6;n(i(r(.05,.08,p,pt.gun,8),m,_+p/2,0));const D=e==="me"?4.2:e==="vutrang"?2.6:1.8,A=D*.66,T=new Ti(D,A,16,8);T.translate(-D/2,-A/2,0);const E=i(new ve(T,new Re({map:mS(),side:_n,roughness:.8})),m-.05,_+p,0),b={geo:T,base:T.attributes.position.array.slice(),mesh:E,radar:S};for(const[U,k]of[[m,_+p+.15],[c*.42,u+.4]]){const G=i(new ve(new gn(.12,8,6),pt.lamp),U,k,0);G.userData.lamp=!0}return{g:t,L:c,B:h,guns:g,pods:d,flag:b,hp:e==="xuong"?90:e==="vutrang"?220:1400,vmax:e==="xuong"?14:e==="vutrang"?9.5:7}}function vS(s,e,t){const n=s.geo.attributes.position,i=s.base;for(let o=0;o<n.count;o++){const r=i[o*3],a=i[o*3+1],l=-r;n.setZ(o,Math.sin(l*3.4-e*8*t+a*1.3)*.14*l)}n.needsUpdate=!0,s.geo.computeVertexNormals(),s.radar&&(s.radar.rotation.y=e*2.4)}const It=(s,e)=>s+Math.random()*(e-s),yi=(s,e,t)=>Math.max(e,Math.min(t,s)),lr=s=>Math.atan2(Math.sin(s),Math.cos(s)),eo=s=>(Math.round(s*10)/10).toString().replace(".",","),To=s=>`${eo(s*100)} %`,Ll=["","I","II","III"],na={xuong:{ten:"Xuồng Hắc Long",R:85,turn:1.15,gun:{range:170,dmg:2.5,rate:6,acc:.34,on:1.6,off:1.4},drop:.45,score:120,k:2},vutrang:{ten:"Tàu vũ trang Hắc Long",R:200,turn:.6,gun:{range:220,dmg:2.5,rate:6,acc:.42,on:2,off:1.2},rocket:{every:4.5,range:340,n:1},drop:.8,score:250,k:2.6},me:{ten:"Tàu mẹ Hắc Long",R:270,turn:.28,gun:{range:260,dmg:2.5,rate:5,acc:.36,on:2,off:1.4},rocket:{every:7,range:400,n:3},launch:28,drop:1,score:1500,k:4.2}},Sn={smg:{range:150,rate:6,dmg:1.6,speed:420,acc:.7},mg:{range:270,rate:9,dmg:4.5,speed:600,acc:.8},water:{range:85},missile:{range:500,dmg:120,splash:14}},xS={1:["CHƯƠNG 1","Tay trắng ra khơi","Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu."],2:["CHƯƠNG 2","Tàu lậu có vũ trang","Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng."],3:["CHƯƠNG 3","Hải tặc Hắc Long","Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm."],4:["TRẬN CUỐI","Tàu mẹ Hắc Long","Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!"],5:["TUẦN TRA VÔ TẬN","Tàn quân Hắc Long","Các đợt hải tặc mạnh dần. Giữ vững vùng biển!"]};function _S(){const s=document.createElement("canvas");s.width=s.height=64;const e=s.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,200,120,.8)"),t.addColorStop(1,"rgba(255,120,40,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new vn(s)}function MS(s){const{scene:e,camera:t,boat:n,ship:i,game:o,vessels:r,towers:a,cam:l,keys:c,isMobile:h}=s,f=(M,B)=>s.waveH(M,B),u=M=>document.getElementById(M),g=()=>new C,d=g(),x=g(),v=g(),m=oS({scene:e,camera:t,waveH:f,emitW:s.emitW,isMobile:h}),p={hp:100,hpMax:100,armor:0,fire:1,spd:1,lai:1,radar:!1,wp:{smg:0,mg:0,water:0,missile:!1},ammo:0,missiles:0,items:{ext:0,rep:0,smoke:0},burning:0,fireproof:0,smokeT:0,inv:0,dead:!1,deadT:0,firing:!1,btnFire:!1,ups:[],kills:0,picked:0,dealt:0,taken:0,flash:0,hpShow:100,deaths:0},S=s.QS.get("tudong")==="1";let _=0,D=0,A=0,T=!1,E=null,b=0,y=!1,I="truyen",U=3,k=0;const G="tuantravinh.votan.kyluc",O=()=>{try{return JSON.parse(localStorage.getItem(G))||{diem:0,dot:0}}catch{return{diem:0,dot:0}}},N={gun:new Re({color:2764597,roughness:.4,metalness:.8}),gunL:new Re({color:599e4,roughness:.5,metalness:.6}),olive:new Re({color:4937014,roughness:.8}),red:new Re({color:12986408,roughness:.45,metalness:.2}),white:new Re({color:15265007,roughness:.4,metalness:.25}),hole:new Re({color:723982,roughness:.9})},H=M=>s.shadowy(M),z=(M,B,$,X,ue)=>(M.position.set(B,$,X),ue.add(M),M),Q=(M,B,$,X)=>new ve(new Ht(M,B,$),X),V=(M,B,$,X,ue=12)=>new ve(new pn(M,B,$,ue),X),ee=M=>(M.rotation.z=-Math.PI/2,M),ye=new vt;ye.position.set(8.55,s.deckY(8.55)-.02,0),n.add(ye),ye.visible=!1,H(z(V(.2,.3,.6,N.gun),0,.3,0,ye));const W=new vt;W.position.y=.62,ye.add(W),H(z(Q(.55,.22,.34,N.gun),.05,.15,0,W)),H(z(ee(V(.035,.045,1.5,N.gun,10)),.98,.17,0,W)),z(ee(V(.06,.06,.2,N.gun,10)),1.66,.17,0,W),H(z(Q(.05,.62,.95,N.gunL),.38,.22,0,W)).rotation.z=.12,H(z(Q(.3,.2,.18,N.olive),-.04,.06,.27,W)),z(Q(.24,.05,.05,N.gun),-.34,.17,0,W);const F=new C(1.78,.17,0),ie=new vt;ie.position.set(4.15,s.deckY(4.15),0),n.add(ie),ie.visible=!1,H(z(V(.11,.17,.95,N.red),0,.47,0,ie));const ce=new vt;ce.position.y=1,ie.add(ce),H(z(new ve(new gn(.16,14,10),N.red),0,0,0,ce));const q=new vt;q.rotation.z=.22,ce.add(q),H(z(ee(V(.05,.1,.9,N.gunL,12)),.45,0,0,q));const re=new C(.92,0,0),Pe=new vt;Pe.position.set(-3.05,4.82,-1),n.add(Pe),Pe.visible=!1,H(z(Q(1.3,.16,.9,N.gun),0,.08,0,Pe)),H(z(V(.12,.16,.3,N.gun),0,.3,0,Pe));const Fe=new vt;Fe.position.y=.55,Fe.rotation.z=.32,Pe.add(Fe);const at=[];for(const M of[-.15,.15])for(const B of[-.18,.18])H(z(ee(V(.13,.13,1.35,N.white,14)),0,M,B,Fe)),z(ee(V(.1,.1,.02,N.hole,12)),.68,M,B,Fe),at.push(new C(.75,M,B));H(z(Q(1.2,.08,.7,N.olive),0,-.3,0,Fe));const Me=s.sailors.map(M=>{const B=new vt;return B.position.set(.22,.53,-.06),B.visible=!1,(M.userData.torso||M).add(B),M.userData.rifle=B,z(Q(.26,.09,.05,N.olive),.02,-.02,0,B),z(ee(V(.018,.018,.5,N.gun,8)),.38,.01,0,B),z(Q(.06,.16,.04,N.gun),.22,-.1,0,B),M.userData.ry0=M.rotation.y,B}),Z={armor:new ln({color:5133919,roughness:.38,metalness:.85,clearcoat:.4}),ammo:new Re({color:5200436,roughness:.75}),chrome:new Re({color:15133679,roughness:.12,metalness:1}),yellow:new ln({color:15906565,roughness:.35,clearcoat:.8}),rubber:new Re({color:1382170,roughness:.85}),ext:new ln({color:14162715,roughness:.25,clearcoat:1,clearcoatRoughness:.08})},R={},ae=M=>{const B=new vt;return B.name="gear-"+M,B.visible=!1,n.add(B),B},ne=M=>s.deckY(M),se=M=>s.halfW?s.halfW(M):2.9;R.armor=[0,1,2].map(M=>{const B=ae("giap"+M),$=-9.6+M*1.45;for(const X of[1,-1]){const ue=H(z(Q(1.3,.72,.06,Z.armor),$,ne($)+.5,X*(se($)+.08),B));for(const ge of[-.55,.55])for(const Ue of[-.28,.28])z(V(.025,.025,.03,N.gunL,6),ge,Ue,X*.04,ue).rotation.x=Math.PI/2}return B}),R.fire=[0,1,2,3].map(M=>{const B=ae("hl"+M),$=3.25+M%2*.55,X=(M<2?1:-1)*1.55;return H(z(Q(.5,.3,.34,Z.ammo),$,ne($)+.15,X,B)),z(Q(.3,.04,.02,Z.yellow),$,ne($)+.2,X+Math.sign(X)*.175,B),B}),R.spd=[ae("dc1"),ae("dc2")];for(const M of[1,-1])H(z(ee(V(.28,.22,.7,Z.chrome,18)),-11.25,.25,M*1,R.spd[0])).rotation.z=Math.PI/2,z(ee(V(.2,.2,.02,N.hole,16)),-11.6,.25,M*1,R.spd[0]).rotation.z=Math.PI/2,H(z(V(.12,.14,1.1,Z.chrome,16),-6.3,3.85,M*1.75,R.spd[1])),z(V(.13,.13,.05,N.hole,16),-6.3,4.41,M*1.75,R.spd[1]);R.lai=ae("lai");for(const M of[1,-1])H(z(Q(.55,.05,.7,Z.armor),-11.25,-.25,M*1.75,R.lai)).rotation.z=.25;R.hull=ae("than");for(const M of[1,-1]){const B=[];for(let $=-10.6;$<=9.6;$+=.5)B.push(new C($,ne($)-.32,M*(se($)*1.03+.07)));H(z(new ve(new Ai(new ki(B),160,.1,10),Z.rubber),0,0,0,R.hull))}R.radar=ae("radar"),H(z(new ve(new gn(.62,28,20),N.white),-3,5.6,-1.05,R.radar)),H(z(V(.3,.36,.6,N.white,18),-3,5.1,-1.05,R.radar)),R.ext=[0,1,2].map(M=>{const B=ae("bcc"+M);return H(z(V(.09,.09,.46,Z.ext,14),-6.74,1.78,-.35-M*.32,B)),z(V(.03,.03,.08,N.gun,8),-6.74,2.05,-.35-M*.32,B),B}),R.rep=[0,1,2].map(M=>{const B=ae("sc"+M),$=-10.3+M%2*.6,X=M<2?-1.9:1.9;return H(z(Q(.5,.26,.3,Z.yellow),$,ne($)+.13,X,B)),z(Q(.3,.04,.05,N.gun),$,ne($)+.29,X,B),B}),R.smoke=[ae("khoi")];for(const M of[1,-1])for(let B=0;B<4;B++){const $=H(z(V(.06,.06,.34,N.olive,10),.9,4.98,M*(1.35+B*.1),R.smoke[0]));$.rotation.x=M*.6,$.rotation.z=-.4}const le=z(Q(.05,.55,.95,Z.armor),.32,.1,0,W);H(le),le.visible=!1;const Le=z(ee(V(.035,.035,1.2,N.gun,10)),.75,.02,.14,W);H(Le),Le.visible=!1;function _e(){const M=p.armor>=.4?3:p.armor>=.18?2:p.armor>.001?1:0;R.armor.forEach(($,X)=>$.visible=X<M);const B=Math.min(4,Math.round((p.fire-1)/.1));R.fire.forEach(($,X)=>$.visible=X<B),R.spd[0].visible=p.spd>1.001,R.spd[1].visible=p.spd>=1.18,R.lai.visible=p.lai>1.001,R.hull.visible=p.hpMax>100,R.radar.visible=!!p.radar,R.ext.forEach(($,X)=>$.visible=X<p.items.ext),R.rep.forEach(($,X)=>$.visible=X<p.items.rep),R.smoke[0].visible=p.items.smoke>0,le.visible=p.wp.mg>=2,Le.visible=p.wp.mg>=3}const P=()=>{ye.visible=p.wp.mg>0,ie.visible=p.wp.water>0,Pe.visible=p.wp.missile,Me.forEach(M=>M.visible=p.wp.smg>0),_e()};let w=null;const j={},he={smg:.05,mg:.07,foe:.06,thep:.07,nuoc:.2,no:.05,nhat:.1};function fe(M,B,$,X,ue,ge,Ue,qe,ke,Pt=.002){const Wt=M.ctx,Zt=Wt.createBufferSource();Zt.buffer=M.buf,Zt.loop=!0,Zt.playbackRate.value=.8+Math.random()*.4;const rn=Wt.createBiquadFilter();rn.type=$,rn.frequency.setValueAtTime(X,ke),ue!==X&&rn.frequency.exponentialRampToValueAtTime(ue,ke+qe),rn.Q.value=ge;const xn=Wt.createGain();xn.gain.setValueAtTime(1e-4,ke),xn.gain.linearRampToValueAtTime(Ue,ke+Pt),xn.gain.exponentialRampToValueAtTime(1e-4,ke+qe),Zt.connect(rn).connect(xn).connect(B),Zt.start(ke,Math.random()*1.5),Zt.stop(ke+qe+.05)}function me(M,B,$,X,ue,ge,Ue,qe){const ke=M.ctx,Pt=ke.createOscillator();Pt.type=$,Pt.frequency.setValueAtTime(X,qe),ue!==X&&Pt.frequency.exponentialRampToValueAtTime(ue,qe+Ue);const Wt=ke.createGain();Wt.gain.setValueAtTime(1e-4,qe),Wt.gain.linearRampToValueAtTime(ge,qe+.004),Wt.gain.exponentialRampToValueAtTime(1e-4,qe+Ue),Pt.connect(Wt).connect(B),Pt.start(qe),Pt.stop(qe+Ue+.05)}function Ie(M,B=1){const $=s.getAudio();if(!$||!s.soundOn()||B<=.01)return;const X=$.ctx,ue=X.currentTime;if(he[M]&&(j[M]||0)>ue-he[M])return;if(j[M]=ue,!w||w.c!==X){const Ue=X.createDynamicsCompressor();Ue.threshold.value=-16,Ue.ratio.value=6,Ue.connect(X.destination);const qe=X.createGain();qe.gain.value=.9,qe.connect(Ue),w={c:X,g:qe}}const ge=w.g;if(M==="smg")fe($,ge,"bandpass",2200,1400,.9,.22,.06,ue),fe($,ge,"lowpass",700,300,.7,.16,.05,ue);else if(M==="mg")fe($,ge,"lowpass",1300,380,.8,.42,.13,ue),me($,ge,"sine",120,45,.35,.11,ue),fe($,ge,"bandpass",3200,3200,1,.1,.03,ue);else if(M==="foe")fe($,ge,"bandpass",1500,900,.9,.2*B,.07,ue);else if(M==="mis")fe($,ge,"bandpass",420,2600,1.2,.34,.95,ue,.03),me($,ge,"sawtooth",190,80,.05,.7,ue);else if(M==="no")fe($,ge,"lowpass",700,110,.7,.95*B,1.7,ue),me($,ge,"sine",75,26,.8*B,.9,ue),fe($,ge,"bandpass",2600,1200,.8,.3*B,.16,ue);else if(M==="thep")me($,ge,"triangle",1250,1180,.12*B,.3,ue),me($,ge,"triangle",1810,1700,.08*B,.24,ue),fe($,ge,"highpass",4e3,4e3,.7,.16*B,.04,ue);else if(M==="nhat"){const Ue=[0,4,7,12,16,19];for(let qe=0;qe<3+B;qe++)me($,ge,"sine",880*Math.pow(2,Ue[qe]/12),880*Math.pow(2,Ue[qe]/12),.12,.55,ue+qe*.07),me($,ge,"triangle",1760*Math.pow(2,Ue[qe]/12),1760*Math.pow(2,Ue[qe]/12),.03,.3,ue+qe*.07)}else if(M==="xit")fe($,ge,"highpass",2600,1800,.6,.32,1.3,ue,.05);else if(M==="nuoc")fe($,ge,"bandpass",900,700,.8,.09,.3,ue,.03);else if(M==="canh")for(let Ue=0;Ue<3;Ue++)me($,ge,"square",660,660,.05,.16,ue+Ue*.38),me($,ge,"square",880,880,.05,.16,ue+Ue*.38+.18)}const Te=M=>yi(1.15-M/450,0,1);function De(M,B,$){p.picked++;const X=(ge,Ue)=>p.ups.push({id:M,ten:ge,undo:Ue});let ue="";if(M==="giap"){const ge=p.armor;p.armor=Math.min(.6,ge+.05*$);const Ue=p.armor-ge;X("Giáp",()=>p.armor=Math.max(0,p.armor-Ue)),ue=`Giáp +${To(Ue)} → ${To(p.armor)}`}else if(M==="hoa-luc"){const ge=.1*$;p.fire+=ge,X("Hoả lực",()=>p.fire-=ge),ue=`Hoả lực +${To(ge)} → ×${eo(p.fire)}`}else if(M==="dong-co"){const ge=p.spd;p.spd=Math.min(1.6,ge+.06*$);const Ue=p.spd-ge;X("Tốc độ",()=>p.spd-=Ue),ue=`Tốc độ +${To(Ue)} → ×${eo(p.spd)}`}else if(M==="banh-lai"){const ge=.12*$;p.lai+=ge,X("Lái",()=>p.lai-=ge),ue=`Lái +${To(ge)} → ×${eo(p.lai)}`}else if(M==="than-tau"){const ge=Math.round(20*$);p.hpMax+=ge,p.hp=Math.min(p.hpMax,p.hp+ge),X("Thân tàu",()=>{p.hpMax-=ge,p.hp=Math.min(p.hp,p.hpMax)}),ue=`Thân tàu tối đa +${ge} (hồi ${ge})`,m.number(Be(),"+"+ge,"heal")}else if(M==="radar")p.radar=!0,X("Radar cải tiến",()=>p.radar=!1),ue="Radar hiện mọi thùng hàng và hải tặc ở xa";else if(M==="sung-tieu-lien")p.wp.smg=Math.min(3,p.wp.smg+1),X("Tiểu liên",()=>p.wp.smg=Math.max(0,p.wp.smg-1)),ue=`Ba chiến sĩ ở mũi tàu · cấp ${Ll[p.wp.smg]} · tầm 150 m`;else if(M==="sung-may")p.wp.mg=Math.min(3,p.wp.mg+1),p.ammo+=200,X("Súng máy",()=>p.wp.mg=Math.max(0,p.wp.mg-1)),ue=`Súng máy cấp ${Ll[p.wp.mg]} · +200 viên (${p.ammo})`;else if(M==="phao-nuoc")p.wp.water=Math.min(3,p.wp.water+1),X("Pháo nước",()=>p.wp.water=Math.max(0,p.wp.water-1)),ue=`Pháo nước cấp ${Ll[p.wp.water]} · tầm ${Sn.water.range} m`;else if(M==="ten-lua"){const ge=Math.round(3*$);p.wp.missile=!0,p.missiles+=ge,X("Bệ phóng tên lửa",()=>p.wp.missile=!1),ue=`+${ge} quả tên lửa (${p.missiles}) · phím R`}else if(M==="hop-dan"){const ge=Math.round(150*$);p.ammo+=ge,ue=`+${ge} viên 12,7 mm (${p.ammo})`}else M==="binh-chua-chay"?(p.items.ext++,ue=`Bình chữa cháy: ${p.items.ext} · phím Z`):M==="bo-sua-chua"?(p.items.rep++,ue=`Bộ sửa chữa: ${p.items.rep} · phím X`):M==="man-khoi"&&(p.items.smoke++,ue=`Lựu đạn khói: ${p.items.smoke} · phím V`);return P(),Ae=!0,ue}function st(M){return M==="giap"?p.armor<.6:M==="dong-co"?p.spd<1.6:M==="radar"?!p.radar:M==="sung-tieu-lien"?p.wp.smg<3:M==="sung-may"?p.wp.mg<3:M==="phao-nuoc"?p.wp.water<3:M==="hop-dan"?p.wp.mg>0:!0}const Ee=(M,B,$)=>a.some(X=>Math.hypot(M-X.grp.position.x-X.ox,B-X.grp.position.z-X.oz)<X.R+$),He=fS({scene:e,camera:t,ship:i,game:o,towers:a,waveH:f,fx:m,isMobile:h,onPickup:De,itemOk:st,sfx:Ie,avoid:(M,B)=>Ee(M,B,30),canPick:()=>!p.dead}),Be=()=>v.set(i.pos.x,n.position.y+6,i.pos.z).clone(),et=document.createElement("div");et.id="cd",et.innerHTML=`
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
  </div></div>`,document.body.appendChild(et),et.querySelectorAll(".ico[data-i]").forEach(M=>ca(M,M.dataset.i));const Ze=u("cdHud"),xt=u("cdFire"),mt=u("cdMis"),wt=u("cdBanner"),Y=u("cdAim"),Ve=u("cdBoss"),xe={r:et.querySelector("#cdVig .r"),o:et.querySelector("#cdVig .o"),w:et.querySelector("#cdVig .w")};let Ae=!0,$e="";Ze.addEventListener("click",()=>Ze.classList.toggle("open")),xt.addEventListener("pointerdown",M=>{xt.setPointerCapture(M.pointerId),p.btnFire=!0});for(const M of["pointerup","pointercancel"])xt.addEventListener(M,()=>p.btnFire=!1);mt.addEventListener("pointerdown",()=>ot()),et.querySelectorAll("#cdItems button").forEach(M=>M.addEventListener("pointerdown",B=>{B.preventDefault(),An(M.dataset.k)})),addEventListener("keydown",M=>{M.repeat||(M.code==="KeyR"&&ot(),M.code==="KeyZ"&&An("ext"),M.code==="KeyX"&&An("rep"),M.code==="KeyV"&&An("smoke"))}),u("cdRevive").onclick=Xs,u("cdAgain").onclick=()=>location.reload();let Xe=0;function K(M,B,$,X){wt.querySelector("em").textContent=M,wt.querySelector("b").textContent=B,wt.querySelector("span").textContent=$,wt.classList.toggle("pir",!!X),wt.classList.remove("in"),wt.offsetWidth,wt.classList.add("in"),Xe=4.6}function Se(M){_=M;const B=xS[M];K(B[0],B[1],B[2],M>=3),M>=3&&Ie("canh"),M===2&&s.toast("Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!","bad"),M===3&&(D=0,kt(0),A=70),M===4&&ht(),M===5&&(A=25)}function Ge(M){Ze.classList.toggle("on",o.started),xt.classList.toggle("on",o.started),mt.classList.toggle("on",o.started&&p.wp.missile),u("cdItems").classList.toggle("on",o.started),p.hpShow+=(p.hp-p.hpShow)*(1-Math.exp(-M*2.5));const B=yi(p.hp/p.hpMax,0,1);u("cdHpU").style.width=(B*100).toFixed(1)+"%",u("cdHpS").style.width=(yi(p.hpShow/p.hpMax,0,1)*100).toFixed(1)+"%",u("cdHpU").style.background=B>.5?"":B>.25?"linear-gradient(90deg,#ff9a3c,#ffc24a)":"linear-gradient(90deg,#ff3b30,#ff7a5a)";const $=[Math.ceil(p.hp),p.hpMax,p.burning>0,p.armor,p.fire,p.spd,p.lai,p.wp.smg,p.wp.mg,p.wp.water,p.wp.missile,p.ammo,p.missiles,p.items.ext,p.items.rep,p.items.smoke].join("|");if($===$e&&!Ae)return;$e=$,Ae=!1,_e(),u("cdHpT").textContent=`${Math.max(0,Math.ceil(p.hp))}/${p.hpMax}`,u("cdBurn").style.display=p.burning>0?"block":"none",u("cdA").textContent=To(p.armor),u("cdF").textContent="×"+eo(p.fire),u("cdS").textContent="×"+eo(p.spd),u("cdL").textContent="×"+eo(p.lai);const X=[];p.wp.smg&&X.push(["sung-tieu-lien","Tiểu liên",p.wp.smg,"∞"]),p.wp.mg&&X.push(["sung-may","Súng máy 12,7",p.wp.mg,`${p.ammo} viên`]),p.wp.water&&X.push(["phao-nuoc","Pháo nước",p.wp.water,"∞"]),(p.wp.missile||p.missiles)&&X.push(["ten-lua","Tên lửa",0,`${p.missiles} quả`]);const ue=u("cdWps");ue.innerHTML=X.length?X.map(ke=>`<div class="wp"><i class="ico" data-i="${ke[0]}"></i><b>${ke[1]}</b>${ke[2]?`<em>${Ll[ke[2]]}</em>`:""}<span${ke[0]==="sung-may"&&p.ammo===0?' class="out"':""}>${ke[3]}</span></div>`).join(""):'<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>',ue.querySelectorAll(".ico[data-i]").forEach(ke=>ca(ke,ke.dataset.i));const ge=ke=>ke[0]==="sung-may"?String(p.ammo):ke[0]==="ten-lua"?String(p.missiles):"∞",Ue=X.map(ke=>`<span title="${ke[1]}"><i class="ico" data-i="${ke[0]}"></i><b${ke[0]==="sung-may"&&p.ammo===0?' class="out"':""}>${ge(ke)}</b></span>`);p.armor>0&&Ue.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${To(p.armor)}</b></span>`);const qe=u("cdRow");qe.innerHTML=Ue.length?Ue.join(""):'<span class="none">Chưa có vũ khí</span>',qe.querySelectorAll(".ico[data-i]").forEach(ke=>ca(ke,ke.dataset.i)),mt.querySelector("b").textContent=p.missiles;for(const ke of et.querySelectorAll("#cdItems button")){const Pt=p.items[ke.dataset.k];ke.querySelector("b").textContent=Pt,ke.classList.toggle("none",!Pt)}}const be=[];function We(M){let B=null,$=M;for(const X of be)!X.dead&&X.d<$&&($=X.d,B=X);for(const X of r)X.lau&&X.state==="chay"&&X.d<$&&($=X.d,B=X);return B}const nt=(M,B)=>B.set(Math.cos(M.head)*M.v,0,-Math.sin(M.head)*M.v),lt=()=>Math.max(p.wp.smg?Sn.smg.range:0,p.wp.mg?Sn.mg.range:0,p.wp.water?Sn.water.range:0,p.wp.missile&&p.missiles?Sn.missile.range:0),Je=[];function ut(M,B,$,X,ue,ge,Ue=0){const qe=!!B,ke=qe?d.set(B.pos.x,B.g.position.y+1.4,B.pos.z):d.set(i.pos.x,n.position.y+2,i.pos.z),Pt=M.distanceTo(ke)/X,Wt=Math.random()<$;let Zt;if(Wt)qe?Zt=ke.clone().add(nt(B,x).multiplyScalar(Pt)).add(x.set(It(-1.5,1.5),It(-.6,1.2),It(-1.5,1.5))):Zt=n.localToWorld(x.set(It(-9,8),It(1.6,4.2),It(-1.6,1.6))).clone().addScaledVector(s.shipVel,Pt);else{const os=Math.random()*6.283,rs=It(3,11);Zt=ke.clone().add(qe?nt(B,x).multiplyScalar(Pt):x.copy(s.shipVel).multiplyScalar(Pt)),Zt.x+=Math.cos(os)*rs,Zt.z+=Math.sin(os)*rs,Zt.y=f(Zt.x,Zt.z)}const rn=Zt.clone().sub(M),xn=rn.length();rn.divideScalar(Math.max(xn,.001));const ui=qe&&Math.random()<.1;return Je.push({p:M.clone(),d:rn,sp:X,left:xn,hit:Wt,tgt:B,mine:qe,dmg:ui?ue*1.8:ue,crit:ui,col:ge,fireCh:Ue}),rn}function ft(M){let B=0;for(let $=Je.length-1;$>=0;$--){const X=Je[$],ue=X.sp*M;if(ue>=X.left){X.p.addScaledVector(X.d,X.left),X.hit?X.mine?X.tgt.dead?m.splash(X.p,.5):(Ct(X.tgt,X.dmg,X.p,X.crit),m.sparks(X.p,5)):dn(X.dmg,X.p,X.fireCh):m.splash(X.p,.55),Je.splice($,1);continue}X.p.addScaledVector(X.d,ue),X.left-=ue,B<m.NTR&&m.tracer(B++,X.p,d.copy(X.p).addScaledVector(X.d,-Math.min(7,X.sp*.016)),X.col)}m.tracerEnd(B)}function Ct(M,B,$,X){p.dealt+=B,m.number($,Math.round(B).toString(),X?"crit":""),M.isFoe?$t(M,B):gt(M,B),Ie("thep",.35*Te(M.d))}function gt(M,B){M.hp===void 0&&(M.hp=M.hpMax=160),M.state==="chay"&&(M.hp=Math.max(M.hpMax*.25,M.hp-B),M.hp<=M.hpMax*.25+.01&&(M.state="dung",M.prog=0,o.score+=50,s.toast(`Tàu ${M.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`,"good")))}function $t(M,B){M.dead||(M.hp-=B,M.hitT=.12,M.hp<=0&&zt(M))}function dn(M,B,$=0){if(p.dead||p.inv>0||o.over&&!T)return;const X=M*(1-p.armor);p.hp-=X,p.taken+=X,p.flash=Math.min(1,p.flash+.3+X/25),l.shake=Math.max(l.shake,Math.min(.85,.12+X/28)),B&&(m.sparks(B,7),m.number(B,"-"+eo(X),"me")),Ie("thep"),$&&p.fireproof<=0&&Math.random()<$&&Vn(),p.hp<=0&&Qt()}function Vn(){p.burning<=0&&s.toast("Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).","bad"),p.burning=30}function zt(M){M.dead=!0,M.sinkT=0,M.hp=0,p.kills++;const B=na[M.type];o.score+=B.score;const $=x.set(M.pos.x,M.g.position.y+1,M.pos.z);m.explode($,B.k),setTimeout(()=>!M.gone&&m.explode(v.set(M.pos.x+It(-3,3),M.g.position.y+2,M.pos.z+It(-3,3)),B.k*.6),280),Ie("no",Te(M.d)*(M.type==="me"?1:.8)),l.shake=Math.max(l.shake,yi(B.k/(1+M.d/60),.1,.9)),M.type==="me"?He.dropFrom(M.pos.x,M.pos.z,"trum"):Math.random()<B.drop&&He.dropFrom(M.pos.x,M.pos.z,"haitac"),M.type==="vutrang"&&s.toast("Đã đánh chìm tàu vũ trang Hắc Long!","good"),M===E&&T?(Ve.hidden=!0,E=null,o.score+=1e3,s.toast("Đã đánh chìm tàu mẹ Hắc Long! +1000 điểm. Đợt sau còn mạnh hơn…","good")):M===E&&(Ve.hidden=!0,E=null,be.forEach(X=>{X.dead||(X.flee=!0)}),setTimeout(()=>s.win("Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…"),2600),_=4.5)}function Qt(){p.dead=!0,p.deadT=0,p.hp=0,p.burning=0,p.deaths++,p.btnFire=!1,I==="votan"&&U--;const M=x.set(i.pos.x,n.position.y+2,i.pos.z);m.explode(M,3.2),setTimeout(()=>m.explode(v.set(i.pos.x+It(-5,5),n.position.y+3,i.pos.z+It(-3,3)),2),450),Ie("no",1),l.shake=1,s.toast("Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!","bad")}function yn(){const M=performance.now()/1e3-o.t0;if(u("cdDeadBody").innerHTML=`<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(M/60)).padStart(2,"0")}:${String(Math.floor(M%60)).padStart(2,"0")}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${p.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${o.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${p.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(p.dealt)}</b></div></div>
      <p>${p.ups.length?"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.":"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử."}</p>`,I==="votan"){const B=O(),$=o.score>B.diem||D>B.dot;if(U<=0){const X={diem:Math.max(B.diem,o.score),dot:Math.max(B.dot,D)};try{localStorage.setItem(G,JSON.stringify(X))}catch{}u("cdDeadBody").innerHTML=`<div class="stats">
          <div class="stat"><i>Đợt trụ được</i><b>${D}</b></div>
          <div class="stat"><i>Thời gian</i><b>${String(Math.floor(M/60)).padStart(2,"0")}:${String(Math.floor(M%60)).padStart(2,"0")}</b></div>
          <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${p.kills}</b></div>
          <div class="stat"><i>Tàu mẹ bị đánh chìm</i><b>${k-(E?1:0)}</b></div>
          <div class="stat total"><i>Điểm</i><b>${o.score}${$?" · KỶ LỤC MỚI!":""}</b></div>
          <div class="stat"><i>Kỷ lục</i><b>${X.dot} đợt · ${X.diem} đ</b></div></div>
          <p>Hết 3 mạng. Chế độ vô tận kết thúc.</p>`,u("cdRevive").hidden=!0}else u("cdDeadBody").innerHTML+=`<p><b>Còn ${U} mạng.</b> Tàu được kéo về cầu cảng trụ sở Chi cục, sửa đầy thân tàu.</p>`,u("cdRevive").textContent=`Hồi sinh tại trụ sở (còn ${U} mạng)`}u("cdDead").hidden=!1}function Xs(){let M="";if(I==="votan"){p.dead=!1,p.deadShown=!1,p.deadT=0,p.hp=p.hpShow=p.hpMax,p.inv=5,p.burning=0,p.fireproof=3,n.visible=!0,P(),Ae=!0,u("cdDead").hidden=!0,s.toBase&&s.toBase(),s.toast(`Tàu HQ 14-01-09 đã sửa xong tại cầu cảng trụ sở. Còn ${U} mạng.`,"info");return}if(p.ups.length){const B=Math.floor(Math.random()*p.ups.length),$=p.ups.splice(B,1)[0];$.undo(),M=$.ten}p.dead=!1,p.deadShown=!1,p.deadT=0,p.hp=Math.round(p.hpMax*.6),p.hpShow=p.hp,p.inv=5,p.burning=0,p.fireproof=3,n.visible=!0,P(),Ae=!0,i.throttle=Math.max(i.throttle,.5),u("cdDead").hidden=!0,s.toast(M?`Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${M}.`:"Tàu HQ 14-01-09 trở lại chiến đấu.","info")}function An(M){if(!(!o.started||p.dead||!p.items[M])){if(M==="ext"){p.items.ext--,p.burning=0,p.fireproof=10,Ie("xit");for(let B=0;B<40;B++){const $=It(-8,7),X=It(-1.8,1.8);n.localToWorld(d.set($,3.4,X)),s.emitW(d.x,d.y,d.z,It(-2,2),It(1,4),It(-2,2),It(.6,1.2),It(.4,.8))}s.toast("Đã dập lửa! Chống cháy 10 giây.","good")}if(M==="rep"){if(p.hp>=p.hpMax)return;p.items.rep--;const B=Math.min(40,p.hpMax-p.hp);p.hp+=B,m.number(Be(),"+"+Math.round(B),"heal"),Ie("nhat",0)}M==="smoke"&&(p.items.smoke--,p.smokeT=8,Ie("xit"),s.toast("Thả màn khói! Địch khó ngắm trong 8 giây.","info")),Ae=!0}}const L=_S(),J={body:new pn(.09,.09,1.1,10),nose:new Bo(.09,.3,10),fin:new Ht(.22,.02,.36)},de={mine:new Re({color:15265007,roughness:.35,metalness:.4}),foe:new Re({color:3807770,roughness:.5,metalness:.4}),tip:new Re({color:12986408,roughness:.4})};function pe(M){const B=new vt,$=new ve(J.body,M?de.mine:de.foe);$.rotation.z=-Math.PI/2,B.add($);const X=new ve(J.nose,de.tip);X.rotation.z=-Math.PI/2,X.position.x=.7,B.add(X);for(let ge=0;ge<4;ge++){const Ue=new ve(J.fin,M?de.mine:de.foe);Ue.position.x=-.45,Ue.rotation.x=ge*Math.PI/4*2,B.add(Ue)}const ue=new yc(new Ba({map:L,color:new Ne(4,2.4,1),blending:bi,depthWrite:!1,transparent:!0,fog:!1}));return ue.position.x=-.75,ue.scale.setScalar(M?1.6:1.3),B.add(ue),e.add(B),B}const te=[],Oe=[];function Ye(){const M=Sn.missile.range;if(E&&!E.dead&&E.d<M)return E;const B=Ue=>te.reduce((qe,ke)=>qe+(ke.tgt===Ue?Sn.missile.dmg*p.fire:0),0);let $=null,X=M,ue=null,ge=M;for(const Ue of be)Ue.dead||Ue.d>=M||(Ue.d<ge&&(ge=Ue.d,ue=Ue),Ue.d<X&&B(Ue)<Ue.hp&&(X=Ue.d,$=Ue));return $||ue||We(M)}function ot(){if(!o.started||p.dead||b>0)return;if(!p.wp.missile){o.started&&s.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".',"info");return}if(p.missiles<=0){s.toast("Hết tên lửa.","info");return}const M=Ye();if(!M){s.toast("Không có mục tiêu trong tầm 500 m.","info");return}p.missiles--,b=.5,Ae=!0,Fe.updateMatrixWorld(!0);const B=at[p.missiles%4],$=Fe.localToWorld(B.clone()),X=Fe.localToWorld(B.clone().add(x.set(1,0,0))).sub($).normalize(),ue=pe(!0);ue.position.copy($),te.push({m:ue,p:$,v:X.clone().multiplyScalar(26),t:0,tgt:M}),m.muzzle($,X,1.6),Ie("mis")}function rt(M,B,$,X,ue){m.explode(M,B);const ge=Math.hypot(M.x-i.pos.x,M.z-i.pos.z);if(Ie("no",Te(ge)*.85),l.shake=Math.max(l.shake,yi(B*.9/(1+ge/50),0,.8)),$){ue&&Ct(ue,X,v.set(M.x,M.y+2,M.z),Math.random()<.15);for(const Ue of be){if(Ue.dead||Ue===ue)continue;const qe=Math.hypot(Ue.pos.x-M.x,Ue.pos.z-M.z);qe<Sn.missile.splash&&Ct(Ue,X*.5*(1-qe/Sn.missile.splash),v.set(Ue.pos.x,Ue.g.position.y+2,Ue.pos.z),!1)}ue&&ue.isFoe&&!ue.dead&&(ue.burn=6)}}function St(M){for(let B=te.length-1;B>=0;B--){const $=te[B];$.t+=M;const X=$.tgt,ue=X&&!(X.isFoe?X.dead:X.state!=="chay"),ge=Math.min(135,26+$.t*140);if(ue&&$.t>.25){const qe=d.set(X.pos.x,X.g.position.y+1.2,X.pos.z).sub($.p).normalize(),ke=x.copy($.v).normalize();ke.lerp(qe,1-Math.exp(-M*5)).normalize(),$.v.copy(ke).multiplyScalar(ge)}else $.v.setLength(ge);$.p.addScaledVector($.v,M),$.m.position.copy($.p),$.m.quaternion.setFromUnitVectors(d.set(1,0,0),x.copy($.v).normalize()),m.rocketTrail($.p,x,M,1.1);const Ue=ue&&Math.hypot(X.pos.x-$.p.x,X.pos.z-$.p.z)<(X.isFoe?X.m.L*.45+2:6)&&$.p.y<X.g.position.y+7;(Ue||$.t>7||$.p.y<f($.p.x,$.p.z)-.3)&&(rt($.p,1.2,!0,Sn.missile.dmg*p.fire,Ue?X:null),e.remove($.m),te.splice(B,1))}for(let B=Oe.length-1;B>=0;B--){const $=Oe[B];$.u+=$.sp*M/$.L;const X=Math.min(1,$.u);if(d.lerpVectors($.a,$.b,X),d.y+=Math.sin(X*Math.PI)*$.L*.07,x.copy(d).sub($.m.position).normalize(),$.m.position.copy(d),x.lengthSq()>.5&&$.m.quaternion.setFromUnitVectors(v.set(1,0,0),x),m.rocketTrail(d,x,M,.8),$.u>=1){const ue=s.fwd,ge=d.x-i.pos.x,Ue=d.z-i.pos.z,qe=yi(ge*ue.x+Ue*ue.z,-10,10),ke=Math.hypot(ge-ue.x*qe,Ue-ue.z*qe);rt(d,ke<4.5?1.1:.8,!1),ke<4.5&&dn(16,v.set(d.x,n.position.y+3,d.z),.35),e.remove($.m),Oe.splice(B,1)}}}function Tt(M,B){const $=Math.hypot(i.pos.x-B.x,i.pos.z-B.z),X=72,ue=$/X,ge=new C(i.pos.x+s.shipVel.x*ue+It(-3,3),0,i.pos.z+s.shipVel.z*ue+It(-3,3));ge.y=f(ge.x,ge.z)+1.2;const Ue=pe(!1);Ue.position.copy(B),Oe.push({m:Ue,a:B.clone(),b:ge,L:Math.max(10,B.distanceTo(ge)),u:0,sp:X}),m.muzzle(B,d.copy(ge).sub(B).normalize(),1.4),Ie("mis")}const ct={vesselHull:s.vesselHull,shadowy:s.shadowy};let Bt=0;function Yt(M,B,$){const X=gS(ct,M);e.add(X.g);const ue=document.createElement("div");ue.className="mk foe"+(M==="me"?" boss":""),ue.innerHTML='<i class="ico"></i><span></span><div class="hpb"><u></u></div>',ca(ue.querySelector(".ico"),"co-hai-tac"),u("marks").appendChild(ue);const ge={isFoe:!0,id:++Bt,type:M,m:X,g:X.g,pos:new C(B,0,$),head:Math.atan2(-(i.pos.z-$),i.pos.x-B),v:X.vmax*.6,hp:X.hp,hpMax:X.hp,vmax:X.vmax,d:1e9,dead:!1,sinkT:0,gone:!1,el:ue,txt:"",orbit:Math.random()<.5?-1:1,gunT:X.guns.map(()=>It(0,.5)),burst:It(0,1),burstOn:!1,rocketT:It(1.5,3),salvo:0,salvoT:0,launchT:na[M].launch||0,slow:0,burn:0,bumpT:0,flee:!1,hitT:0,wobble:It(0,100)};return be.push(ge),ge}function on(M,B){for(let $=0;$<40;$++){const X=i.head+It(-B,B),ue=M+It(-60,60),ge=i.pos.x+Math.cos(X)*ue,Ue=i.pos.z-Math.sin(X)*ue;if(!Ee(ge,Ue,60))return[ge,Ue]}return[i.pos.x+Math.cos(i.head)*M,i.pos.z-Math.sin(i.head)*M]}const Gn=(M,B)=>{const $=lr(Math.atan2(-(B-i.pos.z),M-i.pos.x)-i.head);return Math.abs($)<.6?"phía trước mũi tàu":Math.abs($)>2.5?"phía sau lái":$>0?"mạn trái":"mạn phải"};function kt(M,B=650){const $=be.filter(ke=>!ke.dead).length,X=Math.max(0,6-$);let ue=M===0?2:Math.min(4,2+Math.floor(M/2)),ge=M===0?0:Math.min(3,Math.floor((M+1)/2));for(;ue+ge>X&&ue>1;)ue--;for(;ue+ge>X&&ge>0;)ge--;if(ue+ge===0||X===0)return;const[Ue,qe]=on(B,1.5);for(let ke=0;ke<ue+ge;ke++)Yt(ke<ge?"vutrang":"xuong",Ue+It(-45,45),qe+It(-45,45));s.toast(`Hải tặc Hắc Long: ${ue} xuồng cao tốc${ge?` + ${ge} tàu vũ trang`:""} đang lao tới từ ${Gn(Ue,qe)}!`,"bad"),M>0&&Ie("canh")}function ht(M=620){const[B,$]=on(M,1.2);E=Yt("me",B,$),Yt("xuong",B+30,$+25),Yt("xuong",B-30,$-25),Ve.hidden=!1,s.toast(`Tàu mẹ Hắc Long xuất hiện ${Gn(B,$)}! Đánh chìm nó!`,"bad")}function Vi(M,B,$){const X=na[M.type],ue=M.pos.x,ge=M.pos.z,Ue=i.pos.x-ue,qe=i.pos.z-ge,ke=Math.hypot(Ue,qe)||1;if(M.d=ke,M.dead)M.sinkT+=B,M.sinkT<6&&m.burn(d.set(M.pos.x,M.g.position.y+1.5,M.pos.z),M.type==="me"?2:1.2,B),M.v*=Math.exp(-B*.8);else{const Rn=Ue/ke,Kn=qe/ke;let ii,Gi;if(M.flee||o.over&&!T)ii=-Rn,Gi=-Kn,ke>950&&(M.gone=!0);else{const si=X.R+Math.sin($*.13+M.wobble)*X.R*.2,ws=yi((ke-si)/60,-1.6,1.6);ii=-Kn*M.orbit+Rn*ws,Gi=Rn*M.orbit+Kn*ws}for(const si of be){if(si===M||si.dead)continue;const ws=ue-si.pos.x,Vo=ge-si.pos.z,oi=Math.hypot(ws,Vo);oi<45&&oi>.1&&(ii+=ws/oi*(45-oi)/25,Gi+=Vo/oi*(45-oi)/25)}for(const si of a){const ws=ue-si.grp.position.x-si.ox,Vo=ge-si.grp.position.z-si.oz,oi=Math.hypot(ws,Vo)||1,Vc=si.R+70-oi;Vc>0&&(ii+=ws/oi*Vc/28,Gi+=Vo/oi*Vc/28),oi<si.R+6&&(M.pos.x+=ws/oi*(si.R+6-oi),M.pos.z+=Vo/oi*(si.R+6-oi))}const Wi=Math.atan2(-Gi,ii),qa=lr(Wi-M.head);M.head+=yi(qa,-X.turn*B,X.turn*B);const Hc=M.vmax*(M.slow>0?.45:1)*(Math.abs(qa)>1.2?.75:1);M.v+=(Hc-M.v)*(1-Math.exp(-B*.8))}const Pt=Math.cos(M.head),Wt=-Math.sin(M.head);M.pos.x+=Pt*M.v*B,M.pos.z+=Wt*M.v*B;const Zt=M.m.L*.45+9;if(!M.dead&&!p.dead&&ke<Zt){const Rn=-Ue/ke,Kn=-qe/ke,ii=Zt-ke;if(M.pos.x+=Rn*ii*.6,M.pos.z+=Kn*ii*.6,i.pos.x-=Rn*ii*.4,i.pos.z-=Kn*ii*.4,M.bumpT<=0){M.bumpT=1.2;const Gi=Math.abs(i.v)+M.v*.6,Wi=5+Gi*1.1;dn(Wi,d.set(i.pos.x-Rn*6,n.position.y+2,i.pos.z-Kn*6)),Ct(M,Wi*2,x.set(M.pos.x,M.g.position.y+2,M.pos.z),!1)}}M.bumpT-=B,M.slow-=B,M.hitT-=B;const rn=M.pos.x,xn=M.pos.z,ui=M.m.L*.35,os=M.m.B*.45,rs=f(rn+Pt*ui,xn+Wt*ui),Ho=f(rn-Pt*ui,xn-Wt*ui),ed=f(rn-Wt*os,xn+Pt*os),td=f(rn+Wt*os,xn-Pt*os),Xm=M.dead?Math.pow(M.sinkT,1.4)*.55:0;if(M.g.position.set(rn,(rs+Ho+ed+td)/4-(M.type==="me"?.35:.15)-Xm,xn),M.g.rotation.set(-Math.atan2(ed-td,os*2)*.7+(M.dead?Math.min(.5,M.sinkT*.07):0),M.head,Math.atan2(rs-Ho,ui*2)*.8+(M.v>8?.05:0)-(M.dead?Math.min(.35,M.sinkT*.05):0)),M.g.updateMatrixWorld(!0),M.dead){M.sinkT>9&&(M.gone=!0);return}if(ke<800&&M.v>2){const Rn=50*Math.min(1,M.v/10)*B;for(let Kn=Rn;Kn>0;Kn-=1)if(Kn>=1||Math.random()<Kn){const ii=rn-Pt*M.m.L*.48,Gi=xn-Wt*M.m.L*.48;if(s.emitW(ii+It(-1,1),M.g.position.y+.1,Gi+It(-1,1),-Pt*1.5,.4+Math.random()*1.4,-Wt*1.5,2+Math.random()*2,.5+Math.random()*.6*(M.m.B/4)),M.v>7){const Wi=Math.random()<.5?-1:1,qa=rn+Pt*M.m.L*.38,Hc=xn+Wt*M.m.L*.38;s.emitW(qa-Wt*Wi*M.m.B*.5,M.g.position.y+.2,Hc+Pt*Wi*M.m.B*.5,-Wt*Wi*2.6,1+Math.random()*2,Pt*Wi*2.6,.7,.4)}}}if(ke<420&&vS(M.m.flag,$,1+M.v/10),M.hp/M.hpMax<.4&&m.blackSmoke(d.set(rn,M.g.position.y+2.5,xn),M.type==="me"?1.6:1,B,Pt*M.v,Wt*M.v),M.burn>0&&(M.burn-=B,m.burn(d.set(rn+It(-1,1),M.g.position.y+1.6,xn+It(-1,1)),M.type==="me"?1.6:1,B,Pt*M.v,Wt*M.v),$t(M,4*B),M.dead))return;const qm=Math.atan2(-qe,Ue);for(const Rn of M.m.guns)Rn.yaw.rotation.y+=lr(qm-M.head-Rn.yaw.rotation.y)*(1-Math.exp(-B*4));if(!(p.dead||M.flee||o.over&&!T||!o.started)){if(M.burst-=B,M.burst<=0&&(M.burstOn=!M.burstOn,M.burst=M.burstOn?X.gun.on:X.gun.off),M.burstOn&&ke<X.gun.range&&M.m.guns.forEach((Rn,Kn)=>{for(M.gunT[Kn]-=B;M.gunT[Kn]<=0;){M.gunT[Kn]+=1/X.gun.rate;const ii=Rn.yaw.localToWorld(Rn.muzzle.clone()),Gi=X.gun.acc*(p.smokeT>0?.25:1)*(1-.35*ke/X.gun.range)*(1-Math.min(.35,Math.abs(i.v)/40)),Wi=ut(ii,null,Gi,380,X.gun.dmg,[3.2,.7,.4],.03);m.muzzle(ii,Wi,M.type==="xuong"?.8:1),Ie("foe",Te(ke))}}),X.rocket&&(M.rocketT-=B,M.rocketT<=0&&ke<X.rocket.range&&ke>40&&(M.rocketT=X.rocket.every,M.salvo=X.rocket.n,M.salvoT=0),M.salvo>0&&(M.salvoT-=B,M.salvoT<=0))){M.salvo--,M.salvoT=.28;const Rn=M.m.pods[M.salvo%M.m.pods.length];Tt(M,M.g.localToWorld(Rn.clone()))}X.launch&&(M.launchT-=B,M.launchT<=0&&(M.launchT=X.launch,be.filter(Rn=>!Rn.dead).length<6&&(Yt("xuong",rn-Pt*22,xn-Wt*22),s.toast("Tàu mẹ Hắc Long thả thêm một xuồng cướp!","bad"))))}}let Ut=0,Wn=0,ns=0,ni=0;const bs=(M,B,$)=>(n.worldToLocal(v.copy(M)),Math.atan2(-(v.z-$),v.x-B));function cn(M){const B=p.firing&&!p.dead&&o.started,$=p.wp.smg?We(Sn.smg.range):null;if(s.sailors.forEach(ue=>{ue.userData.aim=$?1:0;const ge=$?bs(d.set($.pos.x,$.g.position.y+1,$.pos.z),ue.position.x,ue.position.z):ue.userData.ry0;ue.rotation.y+=lr(ge-ue.rotation.y)*(1-Math.exp(-M*8))}),B&&$)for(Ut-=M;Ut<=0;){Ut+=1/(Sn.smg.rate*(1+.25*(p.wp.smg-1)));const ue=s.sailors[ni++%s.sailors.length];ue.updateMatrixWorld(!0);const ge=(ue.userData.rifle?ue.userData.rifle.localToWorld(x.set(.64,.01,0)):ue.localToWorld(x.set(.85,1.34,-.06))).clone(),Ue=ut(ge,$,Sn.smg.acc,Sn.smg.speed,Sn.smg.dmg*p.fire*(1+.5*(p.wp.smg-1)),[3.2,2.6,1.2]);m.muzzle(ge,Ue,.45),Ie("smg"),ue.userData.kick=1}else Ut=Math.max(Ut,0);const X=p.wp.mg?We(Sn.mg.range):null;if(p.wp.mg){const ue=X?bs(d.set(X.pos.x,X.g.position.y+1,X.pos.z),ye.position.x,0):0;if(W.rotation.y+=lr(ue-W.rotation.y)*(1-Math.exp(-M*6)),B&&X&&p.ammo>0)for(Wn-=M;Wn<=0&&p.ammo>0;){Wn+=1/Sn.mg.rate,p.ammo--,W.updateMatrixWorld(!0);const ge=W.localToWorld(F.clone()),Ue=ut(ge,X,Sn.mg.acc,Sn.mg.speed,Sn.mg.dmg*p.fire*(1+.35*(p.wp.mg-1)),[4,2.6,.9]);m.muzzle(ge,Ue,1.1),Ie("mg"),l.shake=Math.max(l.shake,.06),p.ammo===0&&s.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".',"bad")}else Wn=Math.max(Wn,0)}if(p.wp.water){const ue=Sn.water.range,ge=We(ue),Ue=!ge&&p.burning>0,qe=ge?bs(d.set(ge.pos.x,0,ge.pos.z),ie.position.x,0):Ue?Math.PI:0;if(ce.rotation.y+=lr(qe-ce.rotation.y)*(1-Math.exp(-M*5)),B&&(ge||Ue)){q.updateMatrixWorld(!0);const ke=q.localToWorld(re.clone()),Pt=ge?d.set(ge.pos.x,ge.g.position.y+1.5,ge.pos.z):n.localToWorld(d.set(-3,3.5,0)),Wt=Pt.x-ke.x,Zt=Pt.z-ke.z,rn=Math.hypot(Wt,Zt)||1,xn=34,ui=rn/xn,os=(Pt.y-ke.y+4.9*ui*ui)/ui;let rs=120*M*(h?.6:1);for(;rs>0;rs-=1)(rs>=1||Math.random()<rs)&&s.emitW(ke.x,ke.y,ke.z,Wt/rn*xn*It(.95,1.05)+s.shipVel.x,os*It(.95,1.05),Zt/rn*xn*It(.95,1.05)+s.shipVel.z,ui+It(.2,.6),It(.3,.6));if(ns-=M,ns<=0&&(ns=.25,Ie("nuoc")),ge&&ui<4){const Ho=(ge.isFoe?4:10)*p.fire*(1+.4*(p.wp.water-1));ge.isFoe?(ge.slow=1.2,ge.burn=0,$t(ge,Ho*M),p.dealt+=Ho*M):gt(ge,Ho*M)}p.burning>0&&(p.burning=Math.max(0,p.burning-M*(Ue?6:2)))}}b-=M}function Ri(M){for(const B of r)if(B.hp!==void 0&&B.hp<B.hpMax*.5&&B.d<900&&m.blackSmoke(d.set(B.pos.x,B.g.position.y+2.2,B.pos.z),.7,M,Math.cos(B.head)*B.v,-Math.sin(B.head)*B.v),!(_<2||!B.lau||B.state!=="chay"||B.d>150||p.dead||!o.started||o.over)&&(B.gunT=(B.gunT??It(0,1))-M,B.gunT<=0)){B.gunT=It(.35,.8);const $=x.set(B.pos.x-Math.cos(B.head)*2,B.g.position.y+2.2,B.pos.z+Math.sin(B.head)*2).clone(),X=ut($,null,.3*(p.smokeT>0?.25:1),360,1.5,[3,1.6,.6]);m.muzzle($,X,.4),Ie("foe",Te(B.d)*.7)}}function vo(M,B){const $=innerWidth,X=innerHeight,ue=lt(),ge=ue&&!p.dead&&o.started?We(ue):null;for(const qe of be){const ke=qe.el;if(qe.dead||qe.d>1200){ke.style.display="none";continue}if(d.set(qe.pos.x,qe.g.position.y+(qe.type==="me"?15:qe.type==="vutrang"?10:6.5),qe.pos.z).project(t),d.z>1||Math.abs(d.x)>1.05||Math.abs(d.y)>1.05){ke.style.display="none";continue}const Pt=`${na[qe.type].ten} · ${Math.round(qe.d)} m`;Pt!==qe.txt&&(qe.txt=Pt,ke.querySelector("span").textContent=Pt),ke.querySelector("u").style.width=(yi(qe.hp/qe.hpMax,0,1)*100).toFixed(1)+"%",ke.style.display="",ke.classList.toggle("hit",qe.hitT>0);const Wt=(ke.offsetWidth||20)/2+4,Zt=yi((d.x*.5+.5)*$,Wt,$-Wt);ke.style.transform=`translate(${Zt|0}px,${(-d.y*.5+.5)*X|0}px) translate(-50%,-100%)`,Rf(ke,qe.d,qe===ge,"#ff3b30")}if(ge)if(d.set(ge.pos.x,ge.g.position.y+2,ge.pos.z).project(t),d.z<1){const qe=yi(2600/Math.max(ge.d,20),34,110)*(ge.isFoe&&ge.type==="me"?1.6:1);Y.style.display="",Y.style.width=Y.style.height=qe+"px",Y.style.transform=`translate(${(d.x*.5+.5)*$|0}px,${(-d.y*.5+.5)*X|0}px) translate(-50%,-50%) rotate(${(Math.sin(B*2)*6).toFixed(1)}deg)`,Y.classList.toggle("fire",p.firing),Y.querySelector("b").textContent=`${Math.round(ge.d)} m`}else Y.style.display="none";else Y.style.display="none";xt.classList.toggle("ready",!!ge),xt.classList.toggle("down",p.firing),E&&(Ve.querySelector("u").style.width=(yi(E.hp/E.hpMax,0,1)*100).toFixed(1)+"%",Ve.querySelector("span").textContent=`${Math.max(0,Math.ceil(E.hp))}/${E.hpMax} · ${Math.round(E.d)} m`),p.flash*=Math.exp(-M*3.2);const Ue=p.dead?0:yi(1-p.hp/(p.hpMax*.3),0,1)*(.55+.45*Math.sin(B*6));xe.r.style.opacity=Math.min(1,p.flash+Ue*.7).toFixed(3),xe.o.style.opacity=p.burning>0?(.55+.35*Math.sin(B*9)).toFixed(3):0,xe.w.style.opacity=p.inv>0?(.35+.25*Math.sin(B*12)).toFixed(3):0,u("cdItems").querySelector('[data-k="ext"]').classList.toggle("blink",p.burning>0&&p.items.ext>0),Xe>0&&(Xe-=M,Xe<=0&&wt.classList.remove("in"))}const jn=[new C(-1.5,3.45,.8),new C(5.2,s.deckY(5.2)+.1,-.4),new C(-7,s.deckY(-7)+.1,.5)];function is(M,B,$){if(p.firing=!!((c.KeyF||p.btnFire||S)&&o.started),o.started&&!o.over){const X=B-o.t0;_===1&&(o.caught>=1||X>180)&&Se(2),_===2&&(o.caught>=2||X>330)&&Se(3),_===3&&o.caught>=3&&Se(4),(_===3||_===5)&&(A-=M,A<=0&&(D++,A=_===5?Math.max(32,60-D*2):70,_===5&&D%5===0&&!E?(k++,ht(650),s.toast(`Đợt ${D}: tàu mẹ Hắc Long thứ ${k} kéo tới!`,"bad")):kt(D),_===5&&K(`ĐỢT ${D}`,D%5===0?"Tàu mẹ Hắc Long":"Hải tặc Hắc Long",I==="votan"?`Còn ${U} mạng · kỷ lục ${O().dot} đợt`:"Các đợt hải tặc mạnh dần. Giữ vững vùng biển!",!0)))}if(o.started&&!p.dead&&s.baseDist&&s.baseDist()<46&&Math.abs(i.v)<6?(p.hp<p.hpMax-.5||p.burning>0)&&(p.healing||(p.healing=!0,s.toast("Cập cầu cảng trụ sở: tổ kỹ thuật đang sửa tàu…","info")),p.burning=0,p.hp=Math.min(p.hpMax,p.hp+p.hpMax*.34*M),Ae=!0,p.hp>=p.hpMax-.5&&(p.hp=p.hpMax,p.healing=!1,s.toast("Đã sửa đầy thân tàu. Ra khơi!","good"),Ie("nhat",0))):p.healing&&(p.healing=!1),o.started&&!p.dead&&p.hp<p.hpMax*.3&&s.baseDist&&s.baseDist()>120&&$-(p.hintT||-99)>45&&(p.hintT=$,s.toast("Thân tàu yếu! Về cầu cảng trụ sở (⌂ trên radar, hải đồ) để sửa đầy.","bad")),p.dead){if(p.deadT+=M,i.throttle=0,i.v*=Math.exp(-M*1.2),n.position.y-=Math.min(6.5,Math.pow(p.deadT,1.5)*.45),n.rotation.x+=Math.min(.32,p.deadT*.06),n.rotation.z-=Math.min(.2,p.deadT*.03),p.deadT<9)for(let X=0;X<3;X++)m.burn(n.localToWorld(d.copy(jn[X])),1.5,M);n.updateMatrixWorld(),p.deadT>3.2&&!p.deadShown&&(p.deadShown=!0,yn())}else{if(p.burning>0){p.burning-=M,p.hp-=2.5*M,p.burning<=0&&s.toast("Thuỷ thủ đã dập được đám cháy.","info");for(let X=0;X<2;X++)m.burn(n.localToWorld(d.copy(jn[X])),1.1,M,s.shipVel.x,s.shipVel.z);p.hp<=0&&Qt()}else p.hp<p.hpMax*.4&&m.blackSmoke(n.localToWorld(d.copy(jn[0])),1.1,M,s.shipVel.x,s.shipVel.z);p.fireproof-=M,p.smokeT-=M,p.smokeT>0&&m.whiteScreen(i.pos,M),p.inv>0&&(p.inv-=M,n.visible=p.inv<=0||Math.sin($*30)>-.3)}for(let X=be.length-1;X>=0;X--){const ue=be[X];Vi(ue,M,$),ue.gone&&(e.remove(ue.g),ue.el.remove(),ue.g.traverse(ge=>{ge.isMesh&&ge.geometry&&ge.geometry.dispose()}),be.splice(X,1),ue===E&&(E=null,Ve.hidden=!0))}Ri(M),cn(M),ft(M),St(M),He.update(M,$),m.update(M,s.renderer.domElement.height/(2*Math.tan(Ei.degToRad(t.fov/2)))),!o.over&&be.some(X=>!X.dead&&X.d<600)&&(o.mood="duoi"),s.gaChoi&&!y&&o.started&&Math.hypot(i.pos.x-s.gaChoi.position.x,i.pos.z-s.gaChoi.position.z)<250&&(y=!0,s.toast("Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.","info")),Ge(M),vo(M,$)}function ss(M="truyen"){if(I=M,I==="votan"){T=!0,He.chapterOne(),Se(5),A=30,K("VÔ TẬN","Tàn quân Hắc Long",`3 mạng · kỷ lục ${O().dot} đợt · ${O().diem} điểm`,!0);return}Se(1),He.chapterOne();const B=s.QS;B.get("thu")==="1"&&(Object.assign(p.wp,{smg:2,mg:2,water:1,missile:!0}),p.ammo=800,p.missiles=12,p.items={ext:3,rep:3,smoke:3},p.radar=!0,p.armor=.3,p.hpMax=p.hp=p.hpShow=150,P(),Ae=!0),B.get("haitac")==="1"&&(_=3,D=1,A=70,kt(1,320)),B.get("trum")==="1"&&(_=4,ht(420))}function Xa(){_<4.5||(T=!0,o.over=!1,Se(5))}return{me:p,foes:be,fx:m,vp:He,update:is,start:ss,endless:Xa,mode:()=>I,radar(M,B,$,X){He.radar(M,B,$,X,p.radar);for(const ue of be){if(ue.dead)continue;let[ge,Ue]=B(ue.pos.x,ue.pos.z);const qe=Math.hypot(ge-$,Ue-$)>$-6;if(qe){if(!p.radar&&ue.type!=="me")continue;const rn=Math.atan2(Ue-$,ge-$);ge=$+Math.cos(rn)*($-6),Ue=$+Math.sin(rn)*($-6)}const[ke,Pt]=B(ue.pos.x+Math.cos(ue.head)*10,ue.pos.z-Math.sin(ue.head)*10),Wt=Math.atan2(Pt-Ue,ke-ge),Zt=ue.type==="me"?7:5;M.save(),M.translate(ge,Ue),M.rotate(Wt),M.fillStyle="#ff3b30",M.shadowColor="#ff3b30",M.shadowBlur=8,M.globalAlpha=qe?.7:1,M.beginPath(),M.moveTo(Zt,0),M.lineTo(-Zt*.7,Zt*.65),M.lineTo(-Zt*.7,-Zt*.65),M.closePath(),M.fill(),M.restore()}},map(M,B){He.map(M,B),M.font="700 12px -apple-system,Segoe UI,Roboto,Arial",M.textAlign="center";for(const $ of be){if($.dead)continue;const[X,ue]=B($.pos.x,$.pos.z);M.fillStyle="#ff3b30",M.beginPath(),M.moveTo(X,ue-7),M.lineTo(X+6,ue+5),M.lineTo(X-6,ue+5),M.fill(),M.fillText(na[$.type].ten,X,ue-11)}},obj(){if(!o.started)return"";const M=be.filter(B=>!B.dead).length;return I==="votan"?`Đợt <b>${D}</b> · ${"♥".repeat(Math.max(0,U))}${E?` · <b>Tàu mẹ ${Math.round(100*E.hp/E.hpMax)} %</b>`:M?` · Hải tặc <b>${M}</b>`:""}`:E?` · <b>Tàu mẹ ${Math.round(100*E.hp/E.hpMax)} %</b>`:M?` · Hải tặc <b>${M}</b>`:""},endStats:()=>`<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${p.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${p.picked}</b></div>`,aoHide:()=>[...m.objects,...He.objects(),...te.map(M=>M.m),...Oe.map(M=>M.m)],snap:()=>({chap:_,hp:Math.round(p.hp),hpMax:p.hpMax,armor:p.armor,fire:p.fire,spd:p.spd,lai:p.lai,burning:p.burning>0,dead:p.dead,wp:{...p.wp},ammo:p.ammo,missiles:p.missiles,items:{...p.items},kills:p.kills,picked:p.picked,foes:be.filter(M=>!M.dead).map(M=>[M.type,Math.round(M.d),Math.round(M.hp)]),crates:He.crates.filter(M=>!M.picked).map(M=>[M.id,Math.round(Math.hypot(M.root.position.x-i.pos.x,M.root.position.z-i.pos.z))])})}}const yS={caheo:["🐬","Bạn đồng hành của vịnh","Đàn cá heo chạy theo mũi tàu"],buom:["⛵","Cánh buồm nâu","Gặp thuyền buồm truyền thống trên vịnh"],dulich:["📣","Thân thiện với du khách","Kéo còi chào tàu du lịch"],phaohoa:["🎆","Bình yên cho vịnh","Đánh chìm tàu mẹ Hắc Long"],gachoi:["🐓","Qua Hòn Gà Chọi","Đi ngang biểu tượng của vịnh Hạ Long"],diet10:["⚓","Lá chắn vùng biển","Đánh chìm 10 tàu hải tặc"]},Op="tuantravinh.thanhtich";function SS(s){const{scene:e,boat:t,ship:n,game:i,CD:o}=s,r=(K,Se)=>s.waveH(K,Se),a=Math.random,l=s.QS.get("batngo");let c=0;const h=()=>{const K=s.getAudio();return K&&s.soundOn()?K:null};function f(K,Se,Ge,be="sine",We=.06,nt=0,lt=0){const Je=h();if(!Je)return;const ut=Je.ctx,ft=ut.currentTime+nt,Ct=ut.createOscillator(),gt=ut.createGain();if(Ct.type=be,Ct.frequency.setValueAtTime(K,ft),Se!==K&&Ct.frequency.exponentialRampToValueAtTime(Se,ft+Ge),lt){const $t=ut.createOscillator(),dn=ut.createGain();$t.frequency.value=5.5,dn.gain.value=lt,$t.connect(dn).connect(Ct.frequency),$t.start(ft),$t.stop(ft+Ge+.05)}gt.gain.setValueAtTime(1e-4,ft),gt.gain.exponentialRampToValueAtTime(We,ft+Math.min(.06,Ge*.3)),gt.gain.exponentialRampToValueAtTime(1e-4,ft+Ge),Ct.connect(gt).connect(ut.destination),Ct.start(ft),Ct.stop(ft+Ge+.05)}function u(K,Se,Ge,be,We=0,nt=.8,lt=.005){const Je=h();if(!Je)return;const ut=Je.ctx,ft=ut.currentTime+We,Ct=ut.createBufferSource();Ct.buffer=Je.buf,Ct.loop=!0;const gt=ut.createBiquadFilter();gt.type=Se,gt.frequency.value=Ge,gt.Q.value=nt;const $t=ut.createGain();$t.gain.setValueAtTime(1e-4,ft),$t.gain.exponentialRampToValueAtTime(be,ft+lt),$t.gain.exponentialRampToValueAtTime(1e-4,ft+K),Ct.connect(gt).connect($t).connect(ut.destination),Ct.start(ft,a()*1.5),Ct.stop(ft+K+.05)}const g=(K,Se,Ge=400)=>Math.max(.12,Math.min(1,1-Math.hypot(K-n.pos.x,Se-n.pos.z)/Ge)),d=(K,Se,Ge)=>(Se.position.y=Ge,K.add(Se),Se),x=(K,Se,Ge)=>s.towers.every(be=>Math.hypot(K-be.grp.position.x-be.ox,Se-be.grp.position.z-be.oz)>be.R+Ge);let v={};try{v=JSON.parse(localStorage.getItem(Op)||"{}")}catch{v={}}const m=document.createElement("div");m.id="bnBadge",m.innerHTML="<i></i><div><em>Thành tích mới</em><b></b><span></span></div>",document.body.appendChild(m);const p=[];let S=0,_=!1;function D(K){if(!(v[K]&&l!==K)){v[K]=Date.now();try{localStorage.setItem(Op,JSON.stringify(v))}catch{}p.push(K)}}function A(K){const[Se,Ge,be]=yS[K];m.querySelector("i").textContent=Se,m.querySelector("b").textContent=Ge,m.querySelector("span").textContent=be,m.classList.remove("in"),m.offsetWidth,m.classList.add("in"),_=!0,S=0,[784,988,1175,1568].forEach((We,nt)=>f(We,We,.5,"triangle",.05,nt*.09))}const T=5e3,E=new Float32Array(T*3),b=new Float32Array(T*3),y=new Float32Array(T),I=new Float32Array(T),U=new Float32Array(T*3),k=new Float32Array(T),G=new Float32Array(T),O=new Float32Array(T),N=new Float32Array(T);let H=0;const z=new qt;z.setAttribute("position",new Nt(E,3).setUsage(Bn)),z.setAttribute("aCol",new Nt(b,3).setUsage(Bn)),z.setAttribute("aA",new Nt(y,1).setUsage(Bn)),z.setAttribute("aS",new Nt(I,1).setUsage(Bn));const Q=new Jt({uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec3 aCol; attribute float aA, aS; uniform float uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aS * uScale / max(-mv.z, 1.), 0., 48.); vC = aCol; vA = aA; }`,fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; float d2 = dot(q, q) * 4.; float a = exp(-d2 * 3.) * vA; if (a < .01) discard;
        gl_FragColor = vec4(vC * (1. + 2.5 * exp(-d2 * 14.)), a); }`}),V=new Fr(z,Q);V.frustumCulled=!1,V.renderOrder=4,e.add(V);function ee(K,Se,Ge,be,We,nt,lt,Je,ut,ft=.985,Ct=6){const gt=H;H=(H+1)%T,E[gt*3]=K,E[gt*3+1]=Se,E[gt*3+2]=Ge,U[gt*3]=be,U[gt*3+1]=We,U[gt*3+2]=nt,k[gt]=0,G[gt]=lt,I[gt]=Je,b[gt*3]=ut.r,b[gt*3+1]=ut.g,b[gt*3+2]=ut.b,O[gt]=ft,N[gt]=Ct}function ye(K){for(let Se=0;Se<T;Se++){if(k[Se]>=G[Se]){y[Se]=0;continue}k[Se]+=K;const Ge=k[Se]/G[Se],be=Math.pow(O[Se],K*60);U[Se*3]*=be,U[Se*3+1]=U[Se*3+1]*be-N[Se]*K,U[Se*3+2]*=be,E[Se*3]+=U[Se*3]*K,E[Se*3+1]+=U[Se*3+1]*K,E[Se*3+2]+=U[Se*3+2]*K,y[Se]=(1-Ge)*(Ge>.6?.65+.35*Math.sin(k[Se]*38+Se):1)}z.attributes.position.needsUpdate=z.attributes.aA.needsUpdate=z.attributes.aS.needsUpdate=z.attributes.aCol.needsUpdate=!0,Q.uniforms.uScale.value=s.renderer.domElement.height/(2*Math.tan(Ei.degToRad(s.camera.fov/2)))}function W(){const K=new gn(1,28,16),Se=K.attributes.position,Ge=[],be=new Ne(5664906),We=new Ne(13489886),nt=new Ne;for(let lt=0;lt<Se.count;lt++){let Je=Se.getX(lt),ut=Se.getY(lt),ft=Se.getZ(lt);const Ct=Je<0?1-.8*Math.pow(-Je,1.25):1-.3*Je*Je;let gt=1.2;Je>.8&&(gt=1.2+(Je-.8)*.9,ut*=.6,ft*=.6),ut*=.36*Ct,ft*=.32*Ct,Je*=gt,Se.setXYZ(lt,Je,ut+(Je>.85?-.05:0),ft),nt.copy(We).lerp(be,Ei.smoothstep(ut,-.12,.06)),Ge.push(nt.r,nt.g,nt.b)}return K.setAttribute("color",new _t(Ge,3)),K.computeVertexNormals(),K}const F=new Re({vertexColors:!0,roughness:.22,metalness:.05,emissive:1713712,emissiveIntensity:.4}),ie=new Re({color:6980246,roughness:.3,side:_n}),ce=W(),q=new Fs;q.moveTo(-.28,0),q.quadraticCurveTo(-.2,.32,-.42,.46),q.quadraticCurveTo(.02,.2,.2,0),q.lineTo(-.28,0);const re=new Rr(q,{depth:.05,bevelEnabled:!1});re.translate(0,0,-.025);const Pe=new Fs;Pe.moveTo(0,0),Pe.quadraticCurveTo(-.25,.42,-.42,.5),Pe.quadraticCurveTo(-.22,.1,-.3,0),Pe.quadraticCurveTo(-.22,-.1,-.42,-.5),Pe.quadraticCurveTo(-.25,-.42,0,0);const Fe=new Da(Pe);Fe.rotateX(Math.PI/2);const at=[];for(let K=0;K<6;K++){const Se=new vt,Ge=new ve(ce,F);Se.add(Ge);const be=new ve(re,ie);be.position.set(-.05,.28,0),Se.add(be);const We=new ve(Fe,ie);We.position.set(-1.12,0,0),Se.add(We);for(const lt of[-1,1]){const Je=new ve(re,ie);Je.scale.setScalar(.55),Je.position.set(.35,-.16,.2*lt),Je.rotation.set(lt*1.2,0,-.5),Se.add(Je)}Se.traverse(lt=>{lt.isMesh&&(lt.castShadow=!0)});const nt=.95+a()*.3;Se.scale.setScalar(nt*2.3),Se.visible=!1,e.add(Se),at.push({g:Se,fl:We,side:K%2?1:-1,ahead:4+K*4.2+a()*2,lat:9+a()*6,per:2.3,ph:K%3*.22+a()*.1,H:4+a()*1.5,wasUp:!1})}const Me={on:!1,t:0,life:26,next:75+a()*40};function Z(){Me.on=!0,Me.t=0;for(const K of at)K.g.visible=!0;s.toast("Cá heo! Cả đàn đang nhảy theo mũi tàu.","good"),D("caheo"),f(2600,4200,.2,"sine",.025),f(3e3,4800,.18,"sine",.02,.3)}function R(K){if(!Me.on){Me.next-=K,Me.next<0&&i.started&&!i.over&&n.v>6&&!o.foes.some(Je=>!Je.dead&&Je.d<450)&&x(n.pos.x+s.fwd.x*40,n.pos.z+s.fwd.z*40,40)&&(Z(),Me.next=220+a()*120);return}Me.t+=K;const Se=s.fwd.x,Ge=s.fwd.z,be=Ge,We=-Se,nt=Math.min(1,Me.t/3),lt=Math.max(0,(Me.t-(Me.life-4))/4);for(const Je of at){const ut=(c+Je.ph)%Je.per/Je.per,ft=ut<.55&&lt<.5,Ct=ut/.55,gt=Je.side*(Je.lat+(1-nt)*30+lt*40),$t=Je.ahead+Math.sin(c*.7+Je.ph)*1.5,dn=n.pos.x+Se*$t+be*gt,Vn=n.pos.z+Ge*$t+We*gt,zt=r(dn,Vn),Qt=ft?zt+Je.H*Math.sin(Math.PI*Ct)-.2:zt-.9-lt*3;if(Je.g.position.set(dn,Qt,Vn),Je.g.rotation.set(0,n.head+Je.side*.55+Math.sin(c*1.3+Je.ph)*.06,ft?Math.cos(Math.PI*Ct)*.7:0,"YXZ"),Je.fl.rotation.z=Math.sin(c*9+Je.ph)*.25,ft!==Je.wasUp){Je.wasUp=ft;for(let yn=0;yn<22;yn++)s.emitW(dn+(a()-.5)*1.6,zt,Vn+(a()-.5)*1.6,(a()-.5)*3+Se*n.v,3+a()*4,(a()-.5)*3+Ge*n.v,1+a()*.6,.8+a()*.7);a()<.6&&u(.35,"bandpass",1300+a()*500,.1*g(dn,Vn,150),0,.7),ft&&a()<.25&&f(2400+a()*600,4200,.16,"sine",.02)}}if(Me.t>Me.life){Me.on=!1;for(const Je of at)Je.g.visible=!1}}function ae(){const K=new vt,Se=new Re({color:4860953,roughness:.85}),Ge=new Re({color:2299405,roughness:.9}),be=new Fs;be.moveTo(-11,2.9),be.quadraticCurveTo(-10,.2,-7,-1.1),be.lineTo(8,-1.1),be.quadraticCurveTo(10.6,-.4,11.4,2.2),be.lineTo(10,1.2),be.quadraticCurveTo(0,.8,-9.6,1.7),be.lineTo(-11,2.9);const We=new Rr(be,{depth:5.4,bevelEnabled:!0,bevelSize:.2,bevelThickness:.2,bevelSegments:2,steps:1,curveSegments:10});We.translate(0,0,-2.7);const nt=We.attributes.position;for(let zt=0;zt<nt.count;zt++){const Qt=nt.getX(zt);nt.setZ(zt,nt.getZ(zt)*(1-.62*Math.pow(Math.min(1,Math.abs(Qt)/11.4),2.2)))}We.computeVertexNormals();const lt=new ve(We,Se);K.add(lt);const Je=new ve(new Ht(5,1.7,3.4),Ge);Je.position.set(-6.2,2.2,0),K.add(Je);const ut=new ve(new pn(1.9,1.9,5.4,12,1,!1,0,Math.PI),new Re({color:8084018,roughness:.95}));ut.rotation.z=Math.PI/2,ut.scale.set(.45,1,1),ut.position.set(-6.2,3.05,0),K.add(ut);const ft=new Re({color:10175522,roughness:.92,side:_n,emissive:5904904,emissiveIntensity:.35}),Ct=new Re({color:2824976,roughness:.9}),gt=[];for(const[zt,Qt,yn]of[[2,15,8.4],[7.4,11.5,6.2],[-4.2,9.5,5.2]]){const Xs=new ve(new pn(.11,.16,Qt+2,8),Ct);Xs.position.set(zt,1+(Qt+2)/2,0),K.add(Xs);const An=new Fs;An.moveTo(0,0),An.lineTo(yn*.95,0),An.quadraticCurveTo(yn*1.12,Qt*.45,yn*.88,Qt*.85),An.lineTo(yn*.42,Qt),An.lineTo(0,Qt*.92),An.lineTo(0,0);const L=new Da(An,12);L.translate(-yn*.72,0,0);const J=new vt;J.position.set(zt,2.2,0),K.add(J);const de=new ve(L,ft);J.add(de);for(let pe=0;pe<=6;pe++){const te=Qt*pe/6.6,Oe=yn*(pe<4?1:1-(pe-3)*.17),Ye=new ve(new Ht(Oe,.09,.09),Ct);Ye.position.set(-yn*.72+Oe/2,te,.06),J.add(Ye)}J.rotation.y=.32,gt.push(J)}const $t=new vt;$t.position.set(-9.4,2.4,.6),K.add($t),d($t,new ve(new gs(.22,.6,4,8),new Re({color:3885658,roughness:.9})),.5);const dn=new ve(new Bo(.5,.32,16),new Re({color:14205066,roughness:.8}));dn.position.y=1.18,$t.add(dn);const Vn=new ve(new gn(.28,12,8),new Re({color:16726554,emissive:16723984,emissiveIntensity:2.2}));return Vn.position.set(-10.6,3.7,0),K.add(Vn),K.traverse(zt=>{zt.isMesh&&(zt.castShadow=!0,zt.receiveShadow=!0)}),K.visible=!1,e.add(K),{g:K,sails:gt}}const ne=ae(),se={on:!1,x:0,z:0,h:0,v:2.6,met:!1,next:50+a()*30};function le(K=300,Se=!1){for(let Ge=0;Ge<8;Ge++){const be=a()<.5?1:-1,We=n.head+be*(.14+a()*.18),nt=n.pos.x+Math.cos(We)*K,lt=n.pos.z-Math.sin(We)*K,Je=n.head-be*Math.PI/2;if([0,60,120,180].every(ft=>x(nt+Math.cos(Je)*ft,lt-Math.sin(Je)*ft,25))||Se)return Object.assign(se,{on:!0,x:nt,z:lt,h:Je,met:!1}),ne.g.visible=!0,!0}return!1}function Le(K){if(!se.on){se.next-=K;const be=s.buoi(),We=be==="chieu"||be==="hoanghon"||be==="binhminh";se.next<0&&i.started&&((We||a()<.3)&&le()?se.next=320+a()*120:se.next=40);return}se.x+=Math.cos(se.h)*se.v*K,se.z-=Math.sin(se.h)*se.v*K;const Se=r(se.x,se.z);ne.g.position.set(se.x,Se-.15,se.z),ne.g.rotation.set(Math.sin(c*.8)*.035,se.h,Math.sin(c*.6+1)*.025,"YXZ"),ne.sails.forEach((be,We)=>{be.rotation.y=.32+Math.sin(c*.5+We)*.04});const Ge=Math.hypot(se.x-n.pos.x,se.z-n.pos.z);if(!se.met&&Ge<140){se.met=!0,s.toast("Thuyền buồm nâu trôi ngang — dáng xưa của vịnh Hạ Long.","info"),D("buom");const be=[[587,.5],[659,.35],[784,.7],[880,.4],[784,.4],[659,.6],[587,.9],[523,.5],[587,1.2]];let We=.1;for(const[nt,lt]of be)f(nt,nt,lt*1.1,"sine",.055,We,7),u(lt,"highpass",5e3,.006,We,.5,.05),We+=lt}Ge>1100&&(se.on=!1,ne.g.visible=!1)}function _e(){const K=new vt,Se=new Re({color:15920870,roughness:.5}),Ge=new Re({color:2047339,roughness:.5}),be=new Re({color:1384492,roughness:.15,metalness:.6}),We=new Re({color:9329457,roughness:.75}),nt=new ve(new Ht(24,2.2,6.4),Se);nt.position.y=.4,K.add(nt);const lt=new ve(new pn(3.2,3.2,2.2,3,1),Se);lt.rotation.y=Math.PI/6,lt.scale.set(1.3,1,1),lt.position.set(12,.4,0),K.add(lt);const Je=new ve(new Ht(24.2,.35,6.5),Ge);Je.position.y=.1,K.add(Je);const ut=new ve(new Ht(18,2.4,5.6),Se);ut.position.set(-1.5,2.7,0),K.add(ut);const ft=new ve(new Ht(18.1,1,5.7),be);ft.position.set(-1.5,2.9,0),K.add(ft);const Ct=new ve(new Ht(18.6,.2,6),We);Ct.position.set(-1.5,4,0),K.add(Ct);const gt=new ve(new Ht(12,.18,6.1),new Re({color:12010284,roughness:.7}));gt.position.set(-4,6.6,0),K.add(gt);for(const zt of[-9.6,-4,1.6])for(const Qt of[-2.8,2.8]){const yn=new ve(new pn(.07,.07,2.5,6),We);yn.position.set(zt,5.3,Qt),K.add(yn)}for(const zt of[-3,3]){const Qt=new ve(new Ht(18.6,.06,.06),Se);Qt.position.set(-1.5,4.9,zt),K.add(Qt)}const $t=[16734810,16763210,5227511,8315018,16777215,16747224,16752704],dn=new Re({color:14726284,roughness:.8}),Vn=[];for(let zt=0;zt<12;zt++){const Qt=new vt,yn=zt%2?1:-1;Qt.position.set(-9.5+(zt>>1)*3.1+a()*.6,4.1,yn*(2.3+a()*.3)),K.add(Qt);const Xs=new Re({color:$t[zt%$t.length],roughness:.8});d(Qt,new ve(new gs(.22,.55,4,8),Xs),.55),d(Qt,new ve(new gn(.17,10,8),dn),1.2);const An=new vt;An.position.set(0,.95,yn*.24),Qt.add(An),d(An,new ve(new Ht(.09,.62,.09),dn),.3),Vn.push({p:Qt,arm:An,ph:a()*6,side:yn})}return K.traverse(zt=>{zt.isMesh&&(zt.castShadow=!0,zt.receiveShadow=!0)}),K.visible=!1,e.add(K),{g:K,people:Vn}}const P=_e(),w={on:!1,x:0,z:0,h:0,v:4,honked:!1,cheer:0,next:120+a()*60,seen:!1};function j(K=320,Se=!1){for(let Ge=0;Ge<8;Ge++){const We=Math.sin(n.head),nt=Math.cos(n.head),lt=1*(30+a()*14),Je=n.pos.x+s.fwd.x*K-We*lt,ut=n.pos.z+s.fwd.z*K-nt*lt,ft=n.head+Math.PI;if([0,100,200,300].every(gt=>x(Je+Math.cos(ft)*gt,ut-Math.sin(ft)*gt,30))||Se)return Object.assign(w,{on:!0,x:Je,z:ut,h:ft,honked:!1,cheer:0,seen:!1}),P.g.visible=!0,!0}return!1}function he(){for(let K=0;K<5;K++)u(1.6+a(),"bandpass",700+a()*900,.07,K*.22,1.2,.25);for(let K=0;K<7;K++){const Se=420+a()*300;f(Se,Se*1.8,.45,"triangle",.025,.1+a()*1.4,12)}for(let K=0;K<34;K++)u(.05,"highpass",1800+a()*1500,.08,.15+a()*2.2,.6,.002)}function fe(K){if(!w.on){w.next-=K,w.next<0&&i.started&&!i.over&&!o.foes.some(We=>!We.dead&&We.d<500)&&(j()?w.next=300+a()*120:w.next=30);return}w.x+=Math.cos(w.h)*w.v*K,w.z-=Math.sin(w.h)*w.v*K;const Se=r(w.x,w.z),Ge=Math.hypot(w.x-n.pos.x,w.z-n.pos.z);P.g.position.set(w.x,Se-.3,w.z),P.g.rotation.set(Math.sin(c*.7)*.02,w.h,Math.sin(c*.5)*.015,"YXZ"),w.cheer=Math.max(0,w.cheer-K);const be=w.cheer>0;for(const We of P.people)We.arm.rotation.x=We.side*(Ge<220||be?.35+Math.sin(c*(be?14:6)+We.ph)*.45:2.9),We.p.position.y=4.1+(be?Math.abs(Math.sin(c*9+We.ph))*.35:0);if(be&&a()<K*30){const We=[16730698,16766282,5227511,8315018,16747224].map(nt=>new Ne(nt));for(let nt=0;nt<6;nt++)ee(w.x+(a()-.5)*14,Se+5.5,w.z+(a()-.5)*5,(a()-.5)*4,5+a()*4,(a()-.5)*4,2.6,.32,We[nt%5],.95,3.5)}Ge>1200&&(w.on=!1,P.g.visible=!1)}function me(){!w.on||w.honked||Math.hypot(w.x-n.pos.x,w.z-n.pos.z)>170||(w.honked=!0,w.cheer=5,setTimeout(he,500),i.score+=100,o.me.items.rep+=1,s.toast("Du khách hò reo chào tàu Hải quan! +100 điểm, +1 bộ sửa chữa","good"),D("dulich"))}const Ie=new vt;Ie.position.set(-9.3,1.45,0),Ie.visible=!1,t.add(Ie);const Te=new ve(new pn(.06,.08,8,8),new Re({color:14278114,metalness:.7,roughness:.3}));Te.position.y=4,Ie.add(Te);const De=new Ti(3.6,2.4,24,10);De.translate(-1.8,-1.2,0);const st=De.attributes.position.array.slice(),Ee=(()=>{const K=document.createElement("canvas");K.width=360,K.height=240;const Se=K.getContext("2d");Se.fillStyle="#da251d",Se.fillRect(0,0,360,240),Se.fillStyle="#ffde00",Se.beginPath();for(let be=0;be<10;be++){const We=-Math.PI/2+be*Math.PI/5,nt=be%2?31:80;Se.lineTo(180+Math.cos(We)*nt,126+Math.sin(We)*nt)}Se.fill();const Ge=new vn(K);return Ge.colorSpace=Gt,Ge})(),He=new ve(De,new Re({map:Ee,side:_n,roughness:.65,emissive:16777215,emissiveMap:Ee,emissiveIntensity:.25}));He.castShadow=!0,Ie.add(He);const Be={on:!1,t:0,next:0,rockets:[],flagT:0,n:0};let et=null,Ze={phaohoa:!1};const xt=[16726832,16766282,16777215,16738874,16770688].map(K=>new Ne(K).multiplyScalar(1.6));function mt(){Be.on=!0,Be.t=0,Be.next=0,Be.n=0,Ie.visible=!0,Be.flagT=0,s.toast("Pháo hoa rực sáng trên vịnh — cờ đỏ sao vàng tung bay!","good"),D("phaohoa")}const wt=new C;function Y(){const K=s.camera,Se=K.getWorldDirection(wt),Ge=Math.atan2(-Se.z,Se.x)+(a()-.5)*.38,be=120+a()*100,We=K.position.x+Math.cos(Ge)*be,nt=K.position.z-Math.sin(Ge)*be;Be.rockets.push({x:We,y:2,z:nt,vy:30+a()*9,t:0,burst:1.15+a()*.4,col:xt[a()*xt.length|0],col2:xt[a()*xt.length|0]}),f(500,1500,1.1,"sine",.018*g(We,nt,300))}function Ve(K){const Se=s.isMobile?140:220,Ge=20+a()*8,be=a()<.3;for(let lt=0;lt<Se;lt++){let Je,ut,ft;if(be){const gt=lt/Se*Math.PI*2;Je=Math.cos(gt),ut=Math.sin(gt)*.3,ft=Math.sin(gt)}else{const gt=a()*2-1,$t=a()*Math.PI*2,dn=Math.sqrt(1-gt*gt);Je=dn*Math.cos($t),ut=gt,ft=dn*Math.sin($t)}const Ct=Ge*(.85+a()*.3);ee(K.x,K.y,K.z,Je*Ct,ut*Ct,ft*Ct,1.8+a()*.9,1.5,lt%3?K.col:K.col2,.955,7)}const We=Math.hypot(K.x-n.pos.x,K.z-n.pos.z)/340,nt=g(K.x,K.z,500);u(1.4,"lowpass",260,.32*nt,We,.7,.01);for(let lt=0;lt<14;lt++)u(.03,"highpass",4500,.05*nt,We+.4+a()*1.2,.5,.002)}function xe(K){if(et)et.dead&&!Ze.phaohoa&&(Ze.phaohoa=!0,setTimeout(mt,1800));else{const Ge=o.foes.find(be=>be.type==="me"&&!be.dead);Ge&&(et=Ge)}if(Ie.visible){Be.flagT+=K;const Ge=Math.min(1,Be.flagT/3.2),be=Ge*Ge*(3-2*Ge);He.position.y=2.6+be*5.3;const We=De.attributes.position,nt=.6+Math.min(1,Math.abs(n.v)/12);for(let lt=0;lt<We.count;lt++){const Je=st[lt*3],ut=st[lt*3+1],ft=-Je;We.setZ(lt,Math.sin(ft*1.9-c*7.5*nt)*.2*ft*.5+Math.sin(ft*3.1-c*11+ut)*.05*ft),We.setY(lt,ut-ft*ft*.012)}We.needsUpdate=!0,De.computeVertexNormals()}if(!Be.on)return;Be.t+=K,Be.next-=K;const Se=l==="phaohoa"?60:20;Be.next<0&&Be.t<Se&&(Y(),a()<.4&&Y(),Be.next=.45+a()*.6);for(let Ge=Be.rockets.length-1;Ge>=0;Ge--){const be=Be.rockets[Ge];be.t+=K,be.vy-=9*K,be.y+=be.vy*K,ee(be.x+(a()-.5)*.3,be.y,be.z+(a()-.5)*.3,0,-2,0,.5,.7,xt[1],.95,2),be.t>be.burst&&(Ve(be),Be.rockets.splice(Ge,1))}Be.t>Se+3&&!Be.rockets.length&&(Be.on=!1)}function Ae(){i.started&&(s.gaChoi&&!v.gachoi&&Math.hypot(n.pos.x-s.gaChoi.position.x,n.pos.z-s.gaChoi.position.z)<250&&D("gachoi"),!v.diet10&&o.me.kills>=10&&D("diet10"))}function $e(K){K==="caheo"?Z():K==="buom"?(le(110,!0),se.v=3.2):K==="dulich"?j(150,!0):K==="phaohoa"&&mt()}let Xe=!l;return{onHorn:me,trigger:$e,snap:()=>({test:l,caheo:Me.on,buom:se.on,dulich:w.on,phaohoa:Be.on,co:Ie.visible,huyhieu:_?m.querySelector("b").textContent:"",chao:w.honked,tauDL:w.on?[Math.round(w.x-n.pos.x),Math.round(w.z-n.pos.z),P.g.visible]:null,ca:at[0].g.visible?at.map(K=>[Math.round(K.g.position.x-n.pos.x),Math.round(K.g.position.y*10)/10,Math.round(K.g.position.z-n.pos.z)]).slice(0,2):[]}),update(K,Se){c=Se,!Xe&&i.started&&c>1.5&&(Xe=!0,$e(l)),R(K),Le(K),fe(K),xe(K),Ae(),ye(K),!_&&p.length&&A(p.shift()),_&&(S+=K,S>(l?12:3.4)&&(m.classList.remove("in"),_=!1))}}}const Il=[[0,.8],[.035,.58],[.09,.66],[.2,.93],[.33,1],[.46,.9],[.58,.7],[.68,.57],[.76,.6],[.84,.63],[.91,.53],[.96,.36],[.99,.14],[1,0]],bS=s=>{for(let e=1;e<Il.length;e++)if(s<=Il[e][0]){const[t,n]=Il[e-1],[i,o]=Il[e],r=(s-t)/(i-t),a=r*r*(3-2*r);return n+(o-n)*a}return 0};function wS(s){const{ROCK_MAT:e,TREE_GEO:t,TREE_MAT:n,fbm3:i,hash3:o,smooth:r,isMobile:a}=s,l=new vt;function c(u,g,d,x){const v=a?56:104,m=a?50:96,p=new pn(1,1,1,v,m,!1);p.translate(0,.5,0);const S=p.attributes.position,_=new Float32Array(S.count);for(let H=0;H<S.count;H++){const z=S.getX(H),Q=Math.min(1,Math.max(0,S.getY(H))),V=S.getZ(H),ee=Math.atan2(V,z),ye=Math.cos(ee),W=Math.sin(ee),F=Math.hypot(z,V),ie=i(ye*1.7+d,Q*3,W*1.7)-.47,ce=1-Math.abs(2*i(ye*8+d,Q*1.6,W*8)-1),q=i(ye*6+d,Q*14,W*6)-.47;let re=bS(Q);re+=.46*Math.exp(-Math.pow((Q-.83)/.032,2))*Math.pow(Math.max(0,ye),10),re+=.1*Math.exp(-Math.pow((Q-.3)/.12,2))*Math.max(0,ye),re+=.2*Math.exp(-Math.pow((Q-.6)/.08,2))*Math.pow(Math.max(0,-ye),3),re+=.06*r(.9,.97,Q)*(1-r(.97,1,Q))*Math.abs(Math.sin(ye*9))*(1-Math.abs(W));const Pe=1-.16*Math.exp(-Math.pow((Q-.03)/.025,2)),Fe=Math.max(0,re*Pe*(1+ie*.32+(ce-.7)*.2+q*.09))*F,at=x*Math.pow(r(.3,1,Q),1.25);S.setXYZ(H,(ye*Fe+at)*g,Q*u*(1+.04*ie),W*Fe*.74*g),_[H]=Q}p.computeVertexNormals();const D=p.attributes.normal,A=[],T=[],E=new Ne(14866104),b=new Ne(10392186),y=new Ne(4012593),I=new Ne(4871732),U=new Ne(6064694),k=new Ne(2837023);for(let H=0;H<S.count;H++){const z=S.getX(H),Q=_[H],V=S.getZ(H),ee=E.clone().lerp(b,i(z*.4,Q*9+d,V*.4)*.95);Q<.07&&ee.lerp(Q<.025?I:y,1-Q/.07);const ye=Ei.clamp((D.getY(H)-.3)*2.4+(i(z*.35+d,Q*5,V*.35)-.5)*3,0,1)*r(.5,.7,Q);ee.lerp(U.clone().lerp(k,i(z*.5,Q*7,V*.5+d)),ye*.9),A.push(ee.r,ee.g,ee.b),ye>.45&&o(z*3.1+d,Q*41,V*2.7)<.08&&T.push(H)}p.setAttribute("color",new _t(A,3));const G=new ve(p,e);G.castShadow=G.receiveShadow=!0;const O=new vt;O.add(G);const N=Math.min(T.length,a?26:48);if(N){const H=new us(t,n,N),z=new dt,Q=new xi,V=new C(0,1,0),ee=new C,ye=new C,W=new Ne;for(let F=0;F<N;F++){const ie=T[Math.floor(o(F*1.3,d,7.7)*T.length)];ee.set(D.getX(ie),D.getY(ie),D.getZ(ie)),Q.setFromUnitVectors(V,ee.lerp(V,.6).normalize());const ce=.7+Math.pow(o(F,d,2.2),2)*1.3;ye.set(ce*(1+.5*o(F,1,d)),ce*.9,ce*(1+.5*o(F,2,d))),z.compose(new C(S.getX(ie),S.getY(ie)+ce*.3,S.getZ(ie)),Q,ye),H.setMatrixAt(F,z),H.setColorAt(F,W.setHex(4024874).lerp(new Ne(1915415),o(F,d,5.5)).lerp(new Ne(8034882),o(d,F,1.1)*.4))}H.castShadow=!0,O.add(H)}return O}const h=c(42,8,3.7,.36);h.position.set(0,-1.5,-10.5),h.rotation.y=-Math.PI/2,l.add(h);const f=c(33,6.5,8.3,.36);return f.position.set(0,-1.5,9),f.rotation.y=Math.PI/2,l.add(f),l.userData.model="ga-choi",{grp:l,cols:[{ox:0,oz:-10.5,R:7.4},{ox:0,oz:9,R:6}]}}const bt={x:0,z:0,quayZ:-4.5,x0:-450,x1:150},TS="./";function ES(s){return new Promise(e=>{const t=new Image;t.onload=()=>e(t),t.onerror=()=>e(null),t.src=s})}function AS(s){const{scene:e,towers:t,renderer:n,isMobile:i}=s,o=s.vr||Math.random,r=new vt;r.name="tru-so",e.add(r);const a=n.capabilities.getMaxAnisotropy(),l=Z=>(Z.castShadow=Z.receiveShadow=!0,Z),c=(Z,R,ae,ne,se=r)=>(Z.position.set(R,ae,ne),se.add(l(Z)),Z),h=(Z,R,ae,ne)=>new ve(new Ht(Z,R,ae),ne),f=(Z,R,ae,ne,se=16)=>new ve(new pn(Z,R,ae,se),ne),u=(Z,R=!0,ae)=>{const ne=new vn(Z);return R&&(ne.colorSpace=Gt),ne.anisotropy=a,ae&&(ne.wrapS=ne.wrapT=Hn,ne.repeat.set(ae[0],ae[1])),ne},g=(Z,R)=>{const ae=document.createElement("canvas");return ae.width=Z,ae.height=R,[ae,ae.getContext("2d")]},d=(()=>{const[Z,R]=g(512,512);R.fillStyle="#b9b6ad",R.fillRect(0,0,512,512);for(let ae=0;ae<9e3;ae++){const ne=150+o()*70|0;R.fillStyle=`rgba(${ne},${ne-2},${ne-8},0.35)`,R.fillRect(o()*512,o()*512,2,2)}for(let ae=0;ae<60;ae++)R.fillStyle=`rgba(70,66,58,${(.03+o()*.06).toFixed(2)})`,R.beginPath(),R.arc(o()*512,o()*512,10+o()*60,0,7),R.fill();R.strokeStyle="rgba(60,58,52,0.45)",R.lineWidth=2;for(let ae=0;ae<=512;ae+=128)R.beginPath(),R.moveTo(ae,0),R.lineTo(ae,512),R.moveTo(0,ae),R.lineTo(512,ae),R.stroke();return u(Z,!0,[1,1])})(),x=2.2;{const Z=bt.x1-bt.x0,R=230,ae=d.clone();ae.repeat.set(Z/16,R/16),ae.needsUpdate=!0;const ne=new Re({map:ae,roughness:.92,bumpMap:ae,bumpScale:.6}),se=c(h(Z,8,R,ne),(bt.x0+bt.x1)/2,x-4,bt.quayZ-R/2);se.castShadow=!1;const[le,Le]=g(1024,128),_e=Le.createLinearGradient(0,0,0,128);_e.addColorStop(0,"#a9a69c"),_e.addColorStop(.45,"#8e8b80"),_e.addColorStop(.62,"#4d5a49"),_e.addColorStop(1,"#1e2a24"),Le.fillStyle=_e,Le.fillRect(0,0,1024,128);for(let Be=0;Be<260;Be++){Le.fillStyle=`rgba(30,40,32,${(.1+o()*.2).toFixed(2)})`;const et=o()*1024;Le.fillRect(et,60+o()*20,1+o()*3,20+o()*48)}const P=u(le,!0,[Z/24,1]),w=c(new ve(new Ti(Z,7),new Re({map:P,roughness:.95})),(bt.x0+bt.x1)/2,x-3.5,bt.quayZ+.02);w.castShadow=!1,c(h(Z,.03,.35,new Re({color:15184918,roughness:.6})),(bt.x0+bt.x1)/2,x+.016,bt.quayZ-.4).castShadow=!1;const j=new pn(.42,.42,2.6,14,1,!1,0,Math.PI),he=new Re({color:1382170,roughness:.85}),fe=Math.floor(Z/7),me=new us(j,he,fe),Ie=new pn(.22,.28,.7,14),Te=new Re({color:2830133,roughness:.55,metalness:.6}),De=new us(Ie,Te,Math.ceil(fe/2)),st=new dt,Ee=new xi().setFromAxisAngle(new C(0,1,0),-Math.PI/2);let He=0;for(let Be=0;Be<fe;Be++){const et=bt.x0+4+Be*7;st.compose(new C(et,x-1.6,bt.quayZ),Ee,new C(1,1,1)),me.setMatrixAt(Be,st),Be%2===0&&(st.makeTranslation(et+3.5,x+.35,bt.quayZ-.9),De.setMatrixAt(He++,st))}De.count=He,r.add(l(me),l(De))}{const Z=new Ti(1400,900,120,80);Z.rotateX(-Math.PI/2);const R=Z.attributes.position,ae=new Float32Array(R.count*3);for(let se=0;se<R.count;se++){const le=R.getX(se),Le=R.getZ(se)-450,_e=-Le,P=Math.sin(le*.011)*.5+Math.sin(le*.027+1.3)*.3+Math.sin(le*.004-.7)*.6,w=Math.max(0,Math.min(1,_e/260))*(38+70*(.5+.5*P))+Math.sin(le*.06+Le*.05)*2.5;R.setY(se,w),R.setZ(se,Le);const j=.75+o()*.25,he=w>4?1:.6;ae.set([.13*j*he+(1-he)*.45,.24*j*he+(1-he)*.43,.11*j*he+(1-he)*.38],se*3)}Z.setAttribute("color",new Nt(ae,3)),Z.computeVertexNormals();const ne=new ve(Z,new Re({vertexColors:!0,roughness:1}));if(ne.position.set((bt.x0+bt.x1)/2,x-.3,bt.quayZ-226),ne.receiveShadow=!0,r.add(ne),s.TREE_GEO){const se=i?500:1400,le=new us(s.TREE_GEO,s.TREE_MAT,se),Le=new Ne;let _e=0;for(let P=0;P<se*3&&_e<se;P++){const w=(o()-.5)*1380,j=-o()*880+450,he=Math.round((w+700)/1400*120)+Math.round((j+450)/900*80)*121,fe=R.getY(Math.max(0,Math.min(R.count-1,he)));if(fe<5)continue;const me=5+o()*6;Bp.compose(kp(ne.position.x+w,ne.position.y+fe-1,ne.position.z+R.getZ(Math.max(0,Math.min(R.count-1,he)))),RS,kp(me,me*(.9+o()*.6),me)),le.setMatrixAt(_e,Bp),le.setColorAt(_e,Le.setRGB(.16+o()*.08,.3+o()*.12,.12+o()*.05)),_e++}le.count=_e,le.castShadow=!1,r.add(le)}}const v=-12,m=-56,p=52,S=18,_=3.7,D=6,A=D*_+1.2,T=m+S/2;function E(Z,R,ae){const se=Math.round(Z*40),le=Math.round(A*40),[Le,_e]=g(se,le),[P,w]=g(se,le),[j,he]=g(se,le),fe=Te=>le-Te*40;_e.fillStyle="#e8dcb9",_e.fillRect(0,0,se,le);for(let Te=0;Te<se*le/60;Te++){const De=o()<.5?255:120;_e.fillStyle=`rgba(${De},${De},${De-20},0.03)`,_e.fillRect(o()*se,o()*le,3,3)}w.fillStyle="rgb(0,235,0)",w.fillRect(0,0,se,le),he.fillStyle="#000",he.fillRect(0,0,se,le);const me=(Te,De,st,Ee)=>{const He=_e.createLinearGradient(0,fe(De+Ee),0,fe(De));He.addColorStop(0,"#8ea7b8"),He.addColorStop(.5,"#4b6476"),He.addColorStop(1,"#2b3c4a"),_e.fillStyle=He,_e.fillRect(Te*40,fe(De+Ee),st*40,Ee*40),w.fillStyle="rgb(0,18,150)",w.fillRect(Te*40,fe(De+Ee),st*40,Ee*40);for(let Be=Te;Be<Te+st-.1;Be+=1.3)o()<.55&&(he.fillStyle=`rgba(255,${200+o()*40|0},${130+o()*50|0},${(.55+o()*.45).toFixed(2)})`,he.fillRect(Be*40,fe(De+Ee),1.3*40,Ee*40));_e.fillStyle="#d9d5cc",w.fillStyle="rgb(0,120,60)";for(let Be=Te;Be<=Te+st+.01;Be+=1.3)_e.fillRect(Be*40-2,fe(De+Ee),4,Ee*40),w.fillRect(Be*40-2,fe(De+Ee),4,Ee*40);_e.fillRect(Te*40,fe(De+Ee*.72)-2,st*40,4)},Ie=R?[[1.2,R[0]-.6],[R[1]+.6,Z-1.2]]:[[1.2,Z-1.2]];ae&&(Ie[0][0]=5.2);for(let Te=1;Te<D;Te++){const De=Te*_;for(const[st,Ee]of Ie)me(st,De+.9,Ee-st,1.9);_e.fillStyle="#6f513c",_e.fillRect(0,fe(De+.75),se,.38*40),_e.fillStyle="rgba(40,28,20,0.5)",_e.fillRect(0,fe(De+.38),se,3)}for(const[Te,De]of Ie)me(Te,.4,De-Te,2.9);if(ae){_e.fillStyle="#373c43",_e.fillRect(0,fe(A-.6),4.6*40,(A-.6-_)*40),w.fillStyle="rgb(0,90,90)",w.fillRect(0,fe(A-.6),4.6*40,(A-.6-_)*40);for(let Te=0;Te<4.6;Te+=.55)_e.fillStyle="rgba(0,0,0,0.35)",_e.fillRect(Te*40,fe(A-.6),3,(A-.6-_)*40)}return _e.fillStyle="#d6c9a6",_e.fillRect(0,0,se,.6*40),[u(Le),u(P,!1),u(j)]}const b=[],y=([Z,R,ae])=>{const ne=new Re({map:Z,roughnessMap:R,metalnessMap:R,roughness:1,metalness:1,emissiveMap:ae,emissive:16777215,emissiveIntensity:0,envMapIntensity:1.2});return b.push(ne),ne},I=[p/2-4.6,p/2+4.6],U=y(E(p,I,!0)),k=y(E(p,null,!1)),G=y(E(S,null,!1)),O=new Re({color:14866099,roughness:.85});c(new ve(new Ht(p,A,S),[G,G,O,O,U,k]),v,x+A/2,m);const N=new Re({color:7032120,roughness:.6,metalness:.2});for(let Z=1;Z<D;Z++){const R=x+Z*_+.56;c(h(p+.6,.18,.7,N),v,R,T+.32),c(h(p+.6,.06,.5,N),v,R+2.95,T+.24);for(const ae of[-1,1])c(h(.7,.18,S+.6,N),v+ae*(p/2+.32),R,m)}const H=(()=>{const[Z,R]=g(256,512);R.fillStyle="#2c3036",R.fillRect(0,0,256,512);for(let ae=0;ae<256;ae+=16)R.fillStyle="#4a5058",R.fillRect(ae,0,6,512),R.fillStyle="rgba(0,0,0,0.45)",R.fillRect(ae+6,0,3,512);return u(Z,!0,[3,6])})(),z=9.2,Q=A+2.4;c(h(z,Q,2.2,new Re({map:H,roughness:.5,metalness:.5})),v,x+Q/2,T+.6);const V=c(h(5.2,5.2,.3,new Re({color:16052972,roughness:.4})),v,x+A-3.6,T+1.8),ee=new Re({transparent:!0,roughness:.35,metalness:.25,alphaTest:.1}),ye=c(new ve(new wc(2.15,48),ee),v,V.position.y,T+1.97);ye.castShadow=!1;const W=new Re({color:13148750,roughness:.28,metalness:.85});for(let Z=-3;Z<=3;Z++)Z!==0&&c(f(.42,.42,_-.1,W,24),v+Z*7.2,x+(_-.1)/2,T+1.6);c(h(z+4,.5,6,new Re({color:15525590,roughness:.5})),v,x+_+.1,T+3.2);const F=(()=>{const[Z,R]=g(2048,256);return R.fillStyle="#1b2d57",R.fillRect(0,0,2048,256),R.fillStyle="#f3cf6a",R.textAlign="center",R.textBaseline="middle",R.font='900 92px "Be Vietnam Pro", Arial, sans-serif',R.fillText("CHI CỤC HẢI QUAN KHU VỰC VIII",1024,96),R.font='800 62px "Be Vietnam Pro", Arial, sans-serif',R.fillStyle="#ffffff",R.fillText("ĐỘI KIỂM SOÁT HẢI QUAN",1024,196),u(Z)})();c(h(z+4,1.3,.12,new Re({map:F,roughness:.4,metalness:.2})),v,x+_-.45,T+6.22);for(const Z of[-1,1])c(f(.18,.18,_,W),v+Z*(z/2+1.6),x+_/2,T+5.9);const ie=x+A;c(h(8,3,6,O),v-14,ie+1.5,m-2);for(let Z=0;Z<6;Z++)c(h(1.6,1.2,1.1,new Re({color:14211804,roughness:.5,metalness:.4})),v+6+Z*2.4,ie+.6,m-4);c(h(p,1.1,.25,O),v,ie+.55,T-.1);const ce=[];function q(Z,R,ae,ne=9){c(f(.09,.12,ne,new Re({color:15265007,roughness:.25,metalness:.9}),12),R,ie+ne/2,ae),c(new ve(new gn(.18,12,8),W),R,ie+ne+.1,ae);const se=new Ti(4.5,3,24,14);se.translate(2.25,-1.5,0);const le=c(new ve(se,new Re({map:Z,side:_n,roughness:.75})),R+.1,ie+ne-.2,ae);ce.push({geo:se,base:se.attributes.position.array.slice(),mesh:le,ph:o()*6})}const re=(()=>{const[Z,R]=g(450,300);R.fillStyle="#da251d",R.fillRect(0,0,450,300),R.fillStyle="#ffde00",R.beginPath();for(let ae=0;ae<10;ae++){const ne=-Math.PI/2+ae*Math.PI/5,se=ae%2?39:99;R.lineTo(225+Math.cos(ne)*se,156+Math.sin(ne)*se)}return R.fill(),u(Z)})(),[Pe,Fe]=g(450,300),at=u(Pe),Me=Z=>{const R=Fe.createLinearGradient(0,0,0,300);R.addColorStop(0,"#1f56b0"),R.addColorStop(1,"#173f86"),Fe.fillStyle=R,Fe.fillRect(0,0,450,300),Z&&Fe.drawImage(Z,130,22,190,190),Fe.fillStyle="#ffd64a",Fe.textAlign="center",Fe.font='900 34px "Be Vietnam Pro", Arial, sans-serif',Fe.fillText("HẢI QUAN VIỆT NAM",225,262),at.needsUpdate=!0};Me(null),q(re,v-3.2,T-1.2),q(at,v+3.2,T-1.2),ES(TS+"tex/huy-hieu-hq.png").then(Z=>{if(!Z)return;Me(Z);const[R,ae]=g(512,512);ae.drawImage(Z,0,0,512,512),ee.map=u(R),ee.needsUpdate=!0});{const Z=new Re({color:4014664,roughness:.5,metalness:.6}),R=bt.quayZ-22;for(const[le,Le]of[[v-40,v-6],[v+6,v+40]]){c(h(Le-le,.6,.35,new Re({color:13617336,roughness:.8})),(le+Le)/2,x+.3,R);const _e=Math.round((Le-le)/.25),P=new us(new Ht(.05,1.6,.05),Z,_e),w=new dt;for(let j=0;j<_e;j++)w.makeTranslation(le+j*.25,x+1.4,R),P.setMatrixAt(j,w);r.add(l(P)),c(h(Le-le,.08,.08,Z),(le+Le)/2,x+2.2,R)}for(const le of[-1,1])c(h(1.1,3.2,1.1,new Re({color:5916214,roughness:.6})),v+le*6.6,x+1.6,R);const ae=new Re({color:3832368,roughness:.85}),ne=new Re({color:4863526,roughness:.9});for(let le=0;le<9;le++){const Le=v-44+le*11+(o()-.5)*3;if(Math.abs(Le-v)<9)continue;const _e=R+4+o()*3,P=2.6+o()*1.4;c(f(.22,.3,3.2,ne,8),Le,x+1.6,_e);for(let w=0;w<4;w++){const j=P*(w?.62+o()*.2:.85),he=w*2.1+o(),fe=c(new ve(new Ec(j,3),ae),Le+(w?Math.cos(he)*P*.55:0),x+3.4+P*.6+(w?o()*P*.5:0),_e+(w?Math.sin(he)*P*.55:0));fe.scale.y=.82}}const se=new Re({color:16773583,emissive:16767370,emissiveIntensity:0});b.push({lamp:se});for(let le=bt.x0+30;le<bt.x1-10;le+=32)c(f(.09,.12,7,new Re({color:10134443,roughness:.3,metalness:.9}),8),le,x+3.5,bt.quayZ-3),c(h(.9,.16,.4,se),le+.35,x+7,bt.quayZ-3)}{const R=["#b23a2e","#1f5aa6","#2f7d4f","#d08a22","#6d6f73","#8a3d6a","#e2e2dc"].map(_e=>{const[P,w]=g(256,128);w.fillStyle=_e,w.fillRect(0,0,256,128);for(let j=0;j<256;j+=8)w.fillStyle="rgba(0,0,0,0.22)",w.fillRect(j,0,3,128),w.fillStyle="rgba(255,255,255,0.12)",w.fillRect(j+3,0,2,128);w.strokeStyle="rgba(0,0,0,0.5)",w.lineWidth=6,w.strokeRect(0,0,256,128);for(let j=0;j<40;j++)w.fillStyle=`rgba(110,60,30,${(.05+o()*.12).toFixed(2)})`,w.fillRect(o()*256,o()*128,2+o()*10,2+o()*20);return new Re({map:u(P),roughness:.6,metalness:.3})}),ae=new Ht(12.2,2.6,2.45);for(const[_e,P,w,j,he]of[[62,-40,4,3,3],[-200,-45,5,3,2],[-320,-60,4,4,3]])for(let fe=0;fe<w;fe++)for(let me=0;me<j;me++){const Ie=1+Math.floor(o()*he);for(let Te=0;Te<Ie;Te++)c(new ve(ae,R[Math.floor(o()*R.length)]),_e+me*12.8,x+1.3+Te*2.6,P-fe*2.7)}const ne=new Re({color:14706204,roughness:.45,metalness:.4}),se=new Re({color:15330543,roughness:.5,metalness:.3}),le=-128,Le=bt.quayZ-14;for(const[_e,P]of[[-8,-9],[8,-9],[-8,9],[8,9]])c(h(1.2,34,1.2,ne),le+_e,x+17,Le+P);for(const _e of[-8,8])c(h(1.1,1.4,70,se),le+_e,x+33,Le+18),c(h(1.1,1.1,20,ne),le+_e,x+12,Le);c(h(17.2,1.2,1.2,ne),le,x+33,Le-9),c(h(17.2,1.2,1.2,ne),le,x+33,Le+9),c(h(5,3.4,4,se),le,x+30,Le+24);for(const _e of[-8,8]){const P=new C(le+_e,x+34,Le-9),w=new C(le+_e,x+46,Le-2),j=new C(le+_e,x+34,Le+50);for(const[he,fe]of[[P,w],[w,j]]){const me=fe.clone().sub(he),Ie=f(.08,.08,me.length(),se,6);Ie.quaternion.setFromUnitVectors(new C(0,1,0),me.normalize()),c(Ie,(he.x+fe.x)/2,(he.y+fe.y)/2,(he.z+fe.z)/2)}}c(h(1.2,12,1.2,ne),le-8,x+40,Le-4),c(h(1.2,12,1.2,ne),le+8,x+40,Le-4)}{const Z=r;for(let ne=t.length-1;ne>=0;ne--){const se=t[ne],le=se.grp.position.x+se.ox,Le=se.grp.position.z+se.oz;if(le>bt.x0-se.R-60&&le<bt.x1+se.R+60&&Le<bt.quayZ+se.R+60){const _e=se.grp.children.find(P=>P.position.x===se.ox&&P.position.z===se.oz);_e&&(_e.visible=!1),t.splice(ne,1)}}const R=40;for(let ne=bt.x0+R;ne<=bt.x1-R+.1;ne+=20)t.push({grp:Z,ox:ne,oz:bt.quayZ+2.9-R-3,R,land:!0});const ae=60;for(let ne=bt.quayZ-ae;ne>-1100;ne-=40)for(const se of[bt.x0+ae,bt.x1-ae])t.push({grp:Z,ox:se,oz:ne,R:ae,land:!0})}return new C,{group:r,update(Z,R,ae=.7){for(const se of ce){const le=se.geo.attributes.position;for(let Le=0;Le<le.count;Le++){const _e=se.base[Le*3],P=se.base[Le*3+1],w=_e/4.5;le.setZ(Le,Math.sin(_e*1.6-Z*(3.2+ae*2)+se.ph)*.32*w*(.6+ae*.5)+Math.sin(P*2.1-Z*2.3)*.08*w),le.setY(Le,P-w*w*.25*(1.2-Math.min(1,ae)))}le.needsUpdate=!0,se.geo.computeVertexNormals()}const ne=Math.max(0,R-.35)/.65;for(const se of b)se.lamp?se.lamp.emissiveIntensity=ne*6:se.emissiveIntensity=ne*1.6},dist:(Z,R)=>Math.hypot(Z-bt.x,R-bt.z)}}const Bp=new dt,RS=new xi,kp=(s,e,t)=>new C(s,e,t);await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"','800 40px "Be Vietnam Pro"'].map(s=>document.fonts.load(s))),new Promise(s=>setTimeout(s,2500))]).catch(()=>{});const zn=matchMedia("(pointer: coarse)").matches,yt=s=>document.getElementById(s),Mn=new KM({antialias:!1,powerPreference:"high-performance"});Mn.setPixelRatio(Math.min(devicePixelRatio,2));Mn.setSize(innerWidth,innerHeight);Mn.toneMapping=Qu;Mn.toneMappingExposure=.6;Mn.shadowMap.enabled=!0;Mn.shadowMap.type=l0;document.body.prepend(Mn.domElement);const hn=new X0;hn.fog=new pf(12766678,5e-4);const vm=()=>innerWidth<innerHeight?62:42,Et=new li(vm(),innerWidth/innerHeight,.3,2e4);Et.position.set(-20,9,25);const Lf=s=>{let e=s;return()=>(e=e*16807%2147483647)/2147483647};let Vt=Lf(12345);const tt=Lf(4242),Qn=(s,e,t)=>{const n=Math.min(1,Math.max(0,(t-s)/(e-s)));return n*n*(3-2*n)},ds=new Rc;ds.scale.setScalar(1e4);hn.add(ds);const Po=ds.material.uniforms;Po.mieDirectionalG.value=.8;Po.skyGain={value:.3};ds.material.fragmentShader=`uniform float skyGain;
`+ds.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * skyGain, 1.0 );");const ts=new am(16777215,3);ts.castShadow=!0;ts.shadow.mapSize.set(zn?2048:4096,zn?2048:4096);Object.assign(ts.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:200});ts.shadow.bias=-3e-4;ts.shadow.normalBias=.025;hn.add(ts,ts.target);const If=new Ky(12572415,1915460,.4);hn.add(If);const CS=[[18,52,.11],[38,33,.1],[-12,22,.09],[62,14.5,.08],[4,9.8,.08],[-42,6.6,.07],[82,4.4,.06],[26,3,.05]],xm=CS.map(([s,e,t])=>{const n=Ei.degToRad(s);return new Xt(Math.cos(n),Math.sin(n),2*Math.PI/e,t)});function di(s,e,t,n){let i=0;for(const o of xm){const r=o.z,a=o.w*n/r;i+=a*Math.sin(r*(o.x*s+o.y*e)-Math.sqrt(9.8*r)*t)}return i}function PS(){const e=document.createElement("canvas");e.width=e.height=256;const t=e.getContext("2d"),n=t.createImageData(256,256),i=[];for(let d=0;d<70;d++){let x=Math.round((Vt()*2-1)*26),v=Math.round((Vt()*2-1)*26);!x&&!v&&(x=1),i.push([x,v,1/Math.pow(Math.hypot(x,v),1.3),Vt()*6.283])}const o=new Float32Array(256*256);for(let d=0;d<256;d++)for(let x=0;x<256;x++){let v=0;for(const m of i)v+=m[2]*Math.sin(6.2832*(m[0]*x+m[1]*d)/256+m[3]);o[d*256+x]=v}const r=2.2;for(let d=0;d<256;d++)for(let x=0;x<256;x++){const v=o[d*256+(x+1)%256]-o[d*256+(x-1+256)%256],m=o[(d+1)%256*256+x]-o[(d-1+256)%256*256+x];let p=-v*r,S=-m*r,_=1;const D=Math.hypot(p,S,_),A=(d*256+x)*4;n.data[A]=(p/D*.5+.5)*255,n.data[A+1]=(S/D*.5+.5)*255,n.data[A+2]=(_/D*.5+.5)*255,n.data[A+3]=255}t.putImageData(n,0,0);const a=new vn(e);a.wrapS=a.wrapT=Hn;let l=1e9,c=-1e9;for(const d of o)l=Math.min(l,d),c=Math.max(c,d);const h=document.createElement("canvas");h.width=h.height=256;const f=h.getContext("2d"),u=f.createImageData(256,256);for(let d=0;d<256*256;d++){const x=(o[d]-l)/(c-l)*255;u.data.set([x,x,x,255],d*4)}f.putImageData(u,0,0);const g=new vn(h);return g.wrapS=g.wrapT=Hn,{normal:a,height:g}}const Hp=PS();function LS(){const s=zn?192:256,e=[];for(let o=.35;o<40;o+=zn?.45:.35)e.push(o);for(let o=40;o<1e4;o*=1.05)e.push(o);const t=[0,0,0],n=[];for(const o of e)for(let r=0;r<s;r++){const a=r/s*Math.PI*2;t.push(Math.cos(a)*o,0,Math.sin(a)*o)}for(let o=0;o<s;o++)n.push(0,1+(o+1)%s,1+o);for(let o=0;o<e.length-1;o++)for(let r=0;r<s;r++){const a=1+o*s+r,l=1+o*s+(r+1)%s,c=a+s,h=l+s;n.push(a,l,c,l,h,c)}const i=new qt;return i.setAttribute("position",new _t(t,3)),i.setIndex(n),i}const Kl=48,co=new Jt({uniforms:{uTime:{value:0},uAmp:{value:.45},uW:{value:xm},uEnv:{value:null},uNorm:{value:Hp.normal},uFoamTex:{value:Hp.height},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Ne},uDeep:{value:new Ne},uFogC:{value:new Ne},uFogD:{value:0},uSSS:{value:new Ne},uFoamCol:{value:new Ne},uCrest:{value:.2},uBoat:{value:new we},uFwd:{value:new we(1,0)},uSpeed:{value:0},uTrail:{value:Array.from({length:Kl},()=>new Xt)},uTrailN:{value:0},uSpotPos:{value:new C},uSpotDir:{value:new C(1,0,0)},uSpotI:{value:0}},vertexShader:`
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
    uniform vec4 uTrail[${Kl}]; uniform int uTrailN;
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
        for (int i = 0; i < ${Kl-1}; i++) {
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
    }`}),Pc=new ve(LS(),co);Pc.frustumCulled=!1;hn.add(Pc);const Lc=new Jt({uniforms:{uTime:{value:0},uCover:{value:.52},uSun:{value:new C(0,1,0)},uLit:{value:new Ne},uShade:{value:new Ne}},side:$n,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
    }`}),ho=new ve(new gn(4e3,48,24),Lc);ho.frustumCulled=!1;ho.renderOrder=-2;hn.add(ho);const IS=new Iu(Mn),Vp=new X0,Vu=new B0(256,{type:wi}),DS=new z0(1,3e4,Vu);let Dh=null;function _m(){ds.position.set(0,0,0),ho.position.set(0,0,0),Vp.add(ds,ho),DS.update(Mn,Vp),hn.add(ds,ho);const s=IS.fromCubemap(Vu.texture);Dh&&Dh.dispose(),Dh=s,hn.environment=s.texture,co.uniforms.uEnv.value=Vu.texture}const Oi=-11,Df=11,fs=Df-Oi,oc=-1.3,Mm=2.8,gi=s=>{if(s<=2.5)return 2.9-(s<-9?(-9-s)/2*.12:0);const e=(s-2.5)/(Df-2.5);return 2.9*Math.pow(Math.max(0,1-e*e),.75)},En=s=>1.45+1.25*Math.pow(Math.max(0,(s-Oi)/fs),3.2),NS=s=>s>4?-1.15+1.45*Math.pow((s-4)/7,2):-1.15+(s<-8?.35*((-8-s)/3):0),Dl=.55,rc=(s,e,t)=>{const n=Math.max(gi(s),.03),i=En(s),o=NS(s),r=Qn(-1,10.5,s),a=Math.min(.1+1.15*r*r,i-.3),l=n*(.9-.1*r);if(e<=Dl){const h=e/Dl;return[i+(a-i)*h,t*(l+(n*1.02-l)*Math.pow(1-h,1.2+1.6*r))]}const c=(e-Dl)/(1-Dl);return[a+(o-a)*(.82*c+.18*c*c),t*l*(1-Math.pow(c,1.12))]},Gp=await new Promise(s=>{const e=new Image;e.onload=()=>s(e),e.onerror=()=>s(null),e.src="./tex/huy-hieu-hq.png",setTimeout(()=>s(null),4e3)});function ym(s,e,t,n){if(Gp){s.drawImage(Gp,e-n,t-n,n*2,n*2);return}s.fillStyle="#e0b43a",s.beginPath(),s.arc(e,t,n,0,7),s.fill(),s.fillStyle="#1c4fa0",s.beginPath(),s.arc(e,t,n*.8,0,7),s.fill(),s.fillStyle="#ffd54a",s.beginPath();for(let i=0;i<10;i++){const o=-Math.PI/2+i*Math.PI/5,r=i%2?n*.25:n*.6;s.lineTo(e+Math.cos(o)*r,t+Math.sin(o)*r)}s.closePath(),s.fill()}function US(s){const n=document.createElement("canvas");n.width=4096,n.height=768;const i=n.getContext("2d"),o=d=>(s>0?(d-Oi)/fs:1-(d-Oi)/fs)*4096,r=d=>(1-(d-oc)/(Mm-oc))*768,a=4096/fs,l=tt,c=i.createLinearGradient(0,0,0,768);c.addColorStop(0,"#1d2767"),c.addColorStop(.55,"#161e55"),c.addColorStop(1,"#10173f"),i.fillStyle=c,i.fillRect(0,0,4096,768),i.fillStyle="#8e2420",i.fillRect(0,r(-.02),4096,768),i.fillStyle="#c62f24",i.fillRect(0,r(.1),4096,r(-.02)-r(.1));const h=s*0,f=(d,x)=>{const v=En(d)-.1,m=.12,p=.22*(v-m);i.fillStyle="#f5c518",i.beginPath(),i.moveTo(o(d),r(m)),i.lineTo(o(d+x),r(m)),i.lineTo(o(d+x-p+h),r(v)),i.lineTo(o(d-p+h),r(v)),i.closePath(),i.fill(),i.strokeStyle="rgba(120,80,0,0.35)",i.lineWidth=3,i.stroke()};f(5,.95),f(4.45,.36),f(3.92,.36),ym(i,o(5.38),r(.95),.36*a),i.fillStyle="rgba(6,8,20,0.9)";for(let d=-9.6;d<3;d+=2.2){const x=En(d)-.3;i.beginPath(),i.roundRect(o(d)-.2*a,r(x+.07),.4*a,.14*a,6),i.fill()}{const d=o(9.25),x=r(En(9.25)-.45);i.beginPath(),i.ellipse(d,x,.2*a,.15*a,0,0,7),i.fill(),i.strokeStyle="#8a96a3",i.lineWidth=8,i.stroke()}{const d=o(7.7),x=r(En(7.7)-.62),v=1.55*a,m=.34*a;i.fillStyle="#c8102e",i.fillRect(d-v/2,x-m/2,v,m),i.strokeStyle="#fff",i.lineWidth=4,i.strokeRect(d-v/2+6,x-m/2+6,v-12,m-12),i.fillStyle="#fff",i.font=`900 ${.25*a}px "Be Vietnam Pro", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillText("HQ 14-01-09",d,x+3)}const u=(d,x,v,m,p,S=900)=>{i.font=`${S} ${m}px "Be Vietnam Pro", "Arial Black", Arial, sans-serif`;const _=[...d].map(A=>i.measureText(A).width+p);let D=x-_.reduce((A,T)=>A+T,0)/2;i.textAlign="left",i.textBaseline="middle",[...d].forEach((A,T)=>{i.fillText(A,D,v),D+=_[T]})};i.fillStyle="#f4f6fa",u("HẢI QUAN VIỆT NAM",o(-5),r(1.02),.4*a,.42*a),u("VIETNAM CUSTOMS",o(-4.4),r(.6),.21*a,.2*a,800);for(let d=0;d<60;d++){const x=Oi+.5+l()*(fs-1.5),v=r(En(x)-.12),m=(.25+l()*.8)*a,p=1+l()*2.5,S=i.createLinearGradient(0,v,0,v+m);S.addColorStop(0,`rgba(200,210,230,${(.04+l()*.06).toFixed(2)})`),S.addColorStop(1,"rgba(200,210,230,0)"),i.fillStyle=S,i.fillRect(o(x),v,p,m)}for(let d=0;d<2400;d++)i.fillStyle=`rgba(${l()<.5?"255,255,255":"0,0,10"},${(.008+l()*.015).toFixed(3)})`,i.fillRect(l()*4096,l()*768,4+l()*40,2+l()*14);const g=new vn(n);return g.colorSpace=Gt,g.anisotropy=Mn.capabilities.getMaxAnisotropy(),g}const FS=(()=>{const t=document.createElement("canvas");t.width=256,t.height=128;const n=t.getContext("2d"),i=n.createImageData(256,128),o=new Float32Array(256*128),r=[];for(let l=0;l<18;l++)r.push([Math.round((Vt()*2-1)*3)||1,Math.round((Vt()*2-1)*2),Vt()*6.28,.3+Vt()*.7]);for(let l=0;l<128;l++)for(let c=0;c<256;c++){let h=0;for(const f of r)h+=f[3]*Math.sin(6.2832*(f[0]*c/256+f[1]*l/128)+f[2]);(c<2||c>253)&&(h-=3.5),l<2&&(h-=3.5),o[l*256+c]=h}for(let l=0;l<128;l++)for(let c=0;c<256;c++){const h=o[l*256+(c+1)%256]-o[l*256+(c-1+256)%256],f=o[(l+1)%128*256+c]-o[(l-1+128)%128*256+c],u=-h*.5,g=-f*.5,d=Math.hypot(u,g,1),x=(l*256+c)*4;i.data.set([(u/d*.5+.5)*255,(g/d*.5+.5)*255,(1/d*.5+.5)*255,255],x)}n.putImageData(i,0,0);const a=new vn(t);return a.wrapS=a.wrapT=Hn,a.repeat.set(6,2.2),a})(),zs=(()=>{const s=document.createElement("canvas");s.width=s.height=256;const e=s.getContext("2d");e.fillStyle="#9a9a9a",e.fillRect(0,0,256,256);for(let n=0;n<900;n++){const i=90+Vt()*140|0;e.fillStyle=`rgba(${i},${i},${i},0.25)`,e.beginPath(),e.arc(Vt()*256,Vt()*256,2+Vt()*14,0,7),e.fill()}const t=new vn(s);return t.wrapS=t.wrapT=Hn,t.repeat.set(.35,.35),t})(),ze={frame:new Re({color:2767450,roughness:.4,metalness:.3}),winFrame:new ln({color:15988472,roughness:.3,clearcoat:.8,clearcoatRoughness:.1}),blue:new ln({color:4169190,roughness:.32,roughnessMap:zs,metalness:0,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.15}),white:new ln({color:15856886,roughness:.4,roughnessMap:zs,clearcoat:.8,clearcoatRoughness:.12}),navy:new ln({color:1449557,roughness:.3,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),deck:new Re({color:6255497,roughness:.85,roughnessMap:zs}),steel:new Re({color:13226972,roughness:.22,metalness:1}),railBlue:new ln({color:3114710,roughness:.3,metalness:.2,clearcoat:.9,clearcoatRoughness:.1}),black:new Re({color:1316893,roughness:.7}),roof:new Re({color:1513756,roughness:.85}),rubber:new Re({color:1053205,roughness:.9}),glass:new ln({color:659995,roughness:.03,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16761466,emissiveIntensity:0}),win:new ln({color:726046,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16764810,emissiveIntensity:0}),orange:new ln({color:16734751,roughness:.35,clearcoat:.6})},sn=new vt;sn.rotation.order="YXZ";hn.add(sn);const un=s=>(s.castShadow=s.receiveShadow=!0,s),Ke=(s,e=0,t=0,n=0,i=sn)=>(s.position.set(e,t,n),i.add(s),un(s)),Mt=(s,e,t,n)=>new ve(new Ht(s,e,t),n),Kt=(s,e,t,n,i=12)=>new ve(new pn(s,e,t,i),n);function Sm(s){const n=[],i=[],o=[];for(let c=0;c<=140;c++){const h=Oi+fs*c/140;for(let f=0;f<=20;f++){const[u,g]=rc(h,f/20,s);n.push(h,u,g),i.push(s>0?(h-Oi)/fs:1-(h-Oi)/fs,(u-oc)/(Mm-oc))}}for(let c=0;c<140;c++)for(let h=0;h<20;h++){const f=c*21+h,u=f+20+1,g=f+1,d=u+1;s>0?o.push(f,g,u,g,d,u):o.push(f,u,g,g,u,d)}const r=new qt;r.setAttribute("position",new _t(n,3)),r.setAttribute("uv",new _t(i,2)),r.setIndex(o);const a=um(r,.45),l=new ln({map:US(s),normalMap:FS,normalScale:new we(.22,.22),roughness:.3,roughnessMap:zs,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1});return Ke(new ve(a,l))}Sm(1);Sm(-1);const bm=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#e6e6e6",t.fillRect(0,0,512,512);for(let i=0;i<26e3;i++){const o=180+tt()*75|0;t.fillStyle=`rgb(${o},${o},${o})`,t.fillRect(tt()*512,tt()*512,1.5,1.5)}t.fillStyle="rgba(40,40,40,0.35)",t.fillRect(0,0,512,3),t.fillRect(0,0,3,512);for(let i=0;i<40;i++)t.fillStyle=`rgba(70,60,50,${(.04+tt()*.06).toFixed(2)})`,t.beginPath(),t.arc(tt()*512,tt()*512,10+tt()*50,0,7),t.fill();const n=new vn(e);return n.colorSpace=Gt,n.wrapS=n.wrapT=Hn,n.anisotropy=8,n})();ze.deck.map=bm;ze.deck.bumpMap=bm;ze.deck.bumpScale=1.5;{const s=[],e=[],t=[];for(let r=0;r<=140;r++){const a=Oi+fs*r/140,l=gi(a)*1.03,c=En(a)-.03;s.push(a,c,-l,a,c,l),e.push(a/2.2,-l/2.2,a/2.2,l/2.2)}for(let r=0;r<140;r++){const a=r*2;t.push(a,a+1,a+2,a+1,a+3,a+2)}const i=new qt;i.setAttribute("position",new _t(s,3)),i.setAttribute("uv",new _t(e,2)),i.setIndex(t),i.computeVertexNormals(),Ke(new ve(i,ze.deck));const o=new Re({color:15249946,roughness:.6});for(const r of[1,-1]){const a=[];for(let c=-10.5;c<=2.6;c+=.5)a.push(new C(c,En(c)-.012,r*gi(c)*.84));const l=Ke(new ve(new Ai(new ki(a),60,.05,3),o));l.scale.y=1,l.castShadow=!1}}{const s=Oi,e=[];for(let n=0;n<=16;n++){const[i,o]=rc(s,n/16,1);e.push(new we(o*1.01,i))}for(let n=16;n>=0;n--){const[i,o]=rc(s,n/16,-1);e.push(new we(o*1.01,i))}const t=new ve(new Da(new Fs(e)),ze.navy.clone());t.material.side=_n,t.rotation.y=Math.PI/2,Ke(t,s,0,0)}for(const s of[1,-1]){const e=[];for(let t=-10.95;t<=10.4;t+=.3){const[n,i]=rc(t,.05,s);e.push(new C(t,n,i+s*.03))}Ke(new ve(new Ai(new ki(e),220,.06,8),ze.navy))}const uo=2.4,Wp=s=>.95*Qn(uo,uo+1.6,s),Nl=(s,e)=>{const t=gi(s)*1.02;return t+e*.16*Qn(uo,9,s)*Math.min(1,t/.6)};{const s=ze.navy.clone();s.side=_n;for(const e of[1,-1]){const t=[],n=[],o=[];for(let c=0;c<=70;c++){const h=uo+(Df-.02-uo)*c/70,f=Wp(h),u=En(h)-.03;t.push(h,u,e*gi(h)*1.02,h,u+f,e*Nl(h,f)),o.push(new C(h,u+f,e*Nl(h,f)))}for(let c=0;c<70;c++){const h=c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}const r=new qt;r.setAttribute("position",new _t(t,3)),r.setIndex(n),r.computeVertexNormals(),Ke(new ve(r,s)),Ke(new ve(new Ai(new ki(o),120,.055,8),ze.railBlue));for(let c=uo+1.2;c<10;c+=.9){const h=Wp(c),f=Ke(Mt(.06,h,.1,ze.navy),c,En(c)+h/2,e*(Nl(c,h/2)-.07));f.rotation.x=-e*.16}const a=8.6,l=Ke(new ve(new ks(.16,.045,8,20),ze.steel),a,En(a)+.55,e*(Nl(a,.55)+.01));l.scale.set(1.5,1,1),l.rotation.x=-e*.16}}{for(const i of[1,-1]){const o=[];for(let r=-10.75;r<=uo+1.6;r+=.4)o.push(new C(r,En(r)+.95,i*gi(r)*1));Ke(new ve(new Ai(new ki(o),140,.035,8),ze.railBlue));for(const r of[.36,.68])Ke(new ve(new Ai(new ki(o.map(a=>a.clone().setY(a.y-.95*r))),140,.018,6),ze.railBlue))}for(const i of[1,-1]){const o=i*gi(-10.75)*1,r=i*.7,a=En(-10.75);for(const l of[1,.64,.32]){const c=Ke(Kt(l===1?.035:.018,l===1?.035:.018,Math.abs(o-r),ze.railBlue,8),-10.75,a+.95*l,(o+r)/2);c.rotation.x=Math.PI/2}Ke(Kt(.03,.03,.95,ze.railBlue,6),-10.75,a+.95/2,r)}const e=new us(new pn(.028,.034,.95,8),ze.railBlue,40);let t=0;const n=new dt;for(const i of[1,-1])for(let o=-10.75;o<=uo+1.5;o+=.8)n.makeTranslation(o,En(o)+.95/2,i*gi(o)*1),e.setMatrixAt(t++,n);e.count=t,Ke(e)}function Ic(s,e,t,n=.07,i=0,o=0){const r=new Fs(s.map(l=>new we(l[0],l[1]))),a=new Rr(r,{depth:e-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:4});if(a.translate(0,0,-(e-2*n)/2),o){const l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)*(1-o*(l.getY(c)-i)));a.computeVertexNormals()}return Ke(new ve(a,t))}const fi={y0:1.35,half:2.2,tum:.04},Na={y0:3.3,half:1.9,tum:.05},Os=(s,e)=>s.half*(1-s.tum*(e-s.y0));Ic([[-6.6,1.35],[2.8,1.35],[2.1,3.3],[-6.6,3.3]],4.4,ze.blue,.07,fi.y0,fi.tum);Ic([[-3.6,3.3],[2,3.3],[1.2,4.7],[-3.6,4.7]],3.8,ze.blue,.07,Na.y0,Na.tum);Ic([[-3.7,4.7],[1.3,4.7],[1.25,4.82],[-3.7,4.82]],2*Os(Na,4.7)+.1,ze.blue,.03);Ke(Mt(.75,.05,2*Os(Na,4.7)+.2,ze.blue),1.5,4.76,0).rotation.z=-.14;Ic([[-6.65,3.3],[2.12,3.3],[2.08,3.38],[-6.65,3.38]],2*Os(fi,3.3)+.08,ze.blue,.025);for(const s of[1,-1]);const zS=(()=>{const s=document.createElement("canvas");s.width=128,s.height=128;const e=s.getContext("2d"),t=e.createLinearGradient(0,0,0,128);t.addColorStop(0,"#9fb4c4"),t.addColorStop(.35,"#3d5466"),t.addColorStop(1,"#0c151d"),e.fillStyle=t,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,0.22)",e.beginPath(),e.moveTo(30,0),e.lineTo(62,0),e.lineTo(28,128),e.lineTo(-4,128),e.fill(),e.fillStyle="rgba(255,255,255,0.1)",e.beginPath(),e.moveTo(76,0),e.lineTo(86,0),e.lineTo(52,128),e.lineTo(42,128),e.fill();const n=new vn(s);return n.colorSpace=Gt,n})();for(const s of[ze.glass,ze.win])s.map=zS,s.color.set(12109004);ze.buoy=(()=>{const s=document.createElement("canvas");s.width=256,s.height=8;const e=s.getContext("2d");for(let n=0;n<8;n++)e.fillStyle=n%2?"#f4f4f0":"#ff5a1f",e.fillRect(n*32,0,32,8);const t=new vn(s);return t.colorSpace=Gt,new ln({map:t,roughness:.4,clearcoat:.5})})();function Nh(s,e,t,n,i,o,r){const a=Ke(Mt(s,e,.04,r),t,n,i*(Os(o,n)+.03));return a.rotation.x=-i*Math.atan(o.tum*o.half),a}{const s=Math.atan2(.8,1.4),e=new we(1.4,.8).normalize(),t=.55,n=2-.8*t+e.x*.09,i=3.3+1.4*t+e.y*.09;for(let c=0;c<5;c++){const h=-1.36+c*.68;Ke(Mt(.04,.66,.6,ze.glass),n,i,h).rotation.z=s,Ke(Mt(.015,.5,.025,ze.black),n+e.x*.03,i+e.y*.03,h-.12).rotation.set(.5,0,s)}const o=Math.atan2(.7,1.95),r=new we(1.95,.7).normalize(),a=2.8-.7*.62+r.x*.09,l=1.35+1.95*.62+r.y*.09;for(let c=0;c<4;c++)Ke(Mt(.04,.42,.5,ze.win),a,l,-1.2+c*.8).rotation.z=o}for(const s of[1,-1]){for(let r=0;r<5;r++)Nh(.7,.5,-5.6+r*1.15,2.6,s,fi,ze.win);Nh(.75,1.45,1.25,2.1,s,fi,ze.white),Ke(Mt(.05,.16,.05,ze.steel),.95,2.15,s*(Os(fi,2.15)+.06));for(let r=0;r<4;r++)Nh(.72,.55,-2.9+r*.95,4.08,s,Na,ze.glass);const e=-s*Math.atan(fi.tum*fi.half),t=Ke(Kt(.13,.13,.03,ze.win,20),1.25,2.45,s*(Os(fi,2.45)+.06));t.rotation.x=Math.PI/2+e;const n=Ke(new ve(new ks(.135,.025,8,24),ze.steel),1.25,2.45,s*(Os(fi,2.45)+.07));n.rotation.x=e;const i=Ke(new ve(new ks(.3,.075,10,28),ze.buoy),-.35,2.55,s*(Os(fi,2.55)+.08));i.rotation.x=e;const o=Ke(new ve(new gs(.32,.9,6,18),ze.white),-7.6,1.95,s*2.2);o.rotation.z=Math.PI/2;for(const r of[-.38,0,.38])Ke(Kt(.335,.335,.05,ze.navy,18),-7.6+r,1.95,s*2.2).rotation.z=Math.PI/2;for(const r of[-.35,.35])Ke(Mt(.08,.3,.6,ze.frame),-7.6+r,1.6,s*2.2);for(const r of[-9.9,-4.6])Ke(new ve(new ks(.3,.075,10,28),ze.buoy),r,En(r)+.55,s*(gi(r)+.09))}{const s=(n,i,o)=>{const r=document.createElement("canvas");r.width=Math.round(n*400),r.height=Math.round(i*400),o(r.getContext("2d"),r.width,r.height);const a=new vn(r);return a.colorSpace=Gt,a.anisotropy=8,new ln({map:a,transparent:!0,roughness:.3,clearcoat:1,clearcoatRoughness:.08,polygonOffset:!0,polygonOffsetFactor:-2})},e=s(.6,.6,(n,i)=>ym(n,i/2,i/2,i/2-2)),t=s(.95,.26,(n,i,o)=>{n.fillStyle="#c8102e",n.fillRect(0,0,i,o),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(8,8,i-16,o-16),n.fillStyle="#fff",n.font=`900 ${o*.56}px "Be Vietnam Pro", Arial, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("HQ 14-01-09",i/2,o/2+3)});for(const n of[1,-1]){const i=-n*Math.atan(fi.tum*fi.half);for(const[o,r,a,l]of[[e,.6,.6,-.6],[t,.95,.26,.32]]){const c=Ke(new ve(new Ti(r,a),o),l,1.95,n*(Os(fi,1.95)+.032));c.rotation.set(i,n>0?0:Math.PI,0),c.castShadow=!1}}}for(const s of[...sn.children]){if(s.material!==ze.glass&&s.material!==ze.win||s.geometry.type!=="BoxGeometry")continue;const e=s.geometry.parameters,t=[e.width,e.height,e.depth],n=t.indexOf(Math.min(...t)),i=new ve(new Ht(...t.map((o,r)=>r===n?o*.5:o+.11)),ze.winFrame);i.position.copy(s.position),i.rotation.copy(s.rotation),sn.add(un(i))}for(const s of[.95,1.45])Ke(Kt(.025,.025,2,ze.steel,8),-6.75,2.35,s);for(let s=1.6;s<3.3;s+=.28)Ke(Kt(.018,.018,.5,ze.steel,6),-6.75,s,1.2).rotation.x=Math.PI/2;Ke(Mt(3.4,.06,3.5,ze.roof),-.8,6.15,0);for(const[s,e]of[[-2.4,1.6],[-2.4,-1.6],[.8,1.6],[.8,-1.6]])Ke(Kt(.04,.04,1.33,ze.steel,8),s,5.48,e);{const s=[[-3.4,1.65],[1.1,1.65],[1.1,-1.65],[-3.4,-1.65],[-3.4,1.65]].map(([e,t])=>new C(e,5.6,t));Ke(new ve(new Ai(new ki(s,!1,"catmullrom",.01),80,.03,6),ze.railBlue))}function fo(s,e,t,n,i=sn){const o=new C().subVectors(e,s),r=Kt(t,t,o.length(),n,10);return r.quaternion.setFromUnitVectors(new C(0,1,0),o.normalize()),Ke(r,(s.x+e.x)/2,(s.y+e.y)/2,(s.z+e.z)/2,i)}const On=(s,e,t)=>new C(s,e,t),Hs=s=>-.75-.25*(s-4.82)/4.55;fo(On(-.75,4.82,0),On(-1,9.37,0),.085,ze.railBlue);Ke(Kt(.12,.14,.12,ze.white,14),-.75,4.88,0);for(const s of[1,-1])fo(On(-2.35,6.18,s*1.05),On(Hs(8)-.04,8,s*.08),.055,ze.railBlue),fo(On(-2,6.9,s*.83),On(Hs(6.9)-.05,6.9,0),.028,ze.railBlue),Ke(Mt(.22,.05,.22,ze.white),-2.35,6.2,s*1.05);Ke(Mt(1.15,.05,1.05,ze.frame),.42,7.02,0);fo(On(Hs(6.55),6.55,0),On(.85,7,0),.035,ze.white);for(const s of[1,-1])fo(On(Hs(7),7,s*.05),On(.4,7,s*.5),.03,ze.white);{const s=[[-.12,.5],[.97,.5],[.97,-.5],[-.12,-.5]].map(([e,t])=>On(e,7.42,t));Ke(new ve(new Ai(new ki([...s,s[0]],!1,"catmullrom",.01),60,.02,6),ze.railBlue));for(const e of s)Ke(Kt(.018,.018,.4,ze.railBlue,6),e.x,7.22,e.z)}Ke(Mt(.42,.3,.36,ze.white),.45,7.2,0);Ke(Kt(.09,.12,.16,ze.frame,12),.45,7.42,0);const kr=new vt;kr.position.set(.45,7.56,0);sn.add(kr);Ke(Mt(.14,.22,2.3,ze.white),0,.02,0,kr);Ke(Mt(.03,.18,2.24,ze.navy),.08,.02,0,kr);Ke(Mt(.2,.06,.3,ze.white),-.02,-.12,0,kr);Ke(Mt(.12,.1,2.7,ze.railBlue),Hs(8.3)-.02,8.3,0);for(const s of[1,-1])Ke(Mt(.14,.2,.14,ze.black),Hs(8.3)-.02,8.18,s*1.25),Ke(Kt(.012,.025,1.8,ze.white,6),Hs(8.3)-.02,9.25,s*1.3),Ke(new ve(new gn(.13,16,10,0,Math.PI*2,0,Math.PI/2),ze.white),Hs(8.3)-.02,8.36,s*.65),Ke(Kt(.17,.2,.36,ze.steel,16),.9,5.05,s*1.25).rotation.z=Math.PI/2,Ke(Kt(.21,.21,.04,ze.glass,16),1.09,5.05,s*1.25).rotation.z=Math.PI/2,Ke(Kt(.015,.03,4,ze.white,6),-3.3,6.8,s*1.55).rotation.z=.12;Ke(new ve(new gn(.48,24,16),ze.white),-3,5.35,1.05);Ke(Kt(.22,.26,.5,ze.white,14),-3,5,1.05);Ke(new ve(new Bo(.1,.4,14,1,!0),ze.steel),Hs(8.7)+.2,8.7,0).rotation.z=-Math.PI/2;Ke(Kt(.04,.04,1.1,ze.white,8),-1.4,7.35,0).rotation.z=Math.PI/2;Ke(Mt(.9,.45,.7,ze.white),-5.4,3.6,.9);Ke(Mt(.86,.04,.66,ze.frame),-5.4,3.83,.9);for(const[s,e]of[[-5.6,-1],[-4.6,-1.2]])Ke(Kt(.12,.12,.5,ze.white,12),s,3.62,e),Ke(new ve(new ks(.12,.04,8,14,Math.PI),ze.white),s+.12,3.87,e).rotation.y=0;Ke(Mt(3.6,.06,5.2,ze.roof),-8.7,3.55,0);for(const[s,e]of[[-10.3,2.4],[-10.3,-2.4],[-7.1,2.4],[-7.1,-2.4]])Ke(Kt(.04,.04,2.1,ze.steel,8),s,2.5,e);{const s=new vt;s.position.set(-9,1.95,0),sn.add(s);const e=new ln({color:16734751,roughness:.55,clearcoat:.3}),t=[];for(let n=0;n<=40;n++){const i=n/40*Math.PI*2,o=Math.cos(i);t.push(On(o>0?1.35*Math.pow(o,.6):1.25*o,0,.62*Math.sin(i)))}Ke(new ve(new Ai(new ki(t,!0),80,.22,14,!0),e),0,0,0,s),Ke(Mt(2.3,.08,.95,ze.white),-.05,-.16,0,s),Ke(Mt(.4,.35,.35,ze.white),.1,.05,0,s),Ke(Mt(.04,.2,.3,ze.glass),.32,.27,0,s).rotation.z=-.4,Ke(Mt(.3,.42,.2,ze.black),-1.32,.12,0,s);for(const n of[-.45,.45])Ke(Mt(.25,.28,.1,ze.frame),0,-.35,n,s);fo(On(-6.9,En(-6.9),-1.9),On(-6.9,3.2,-1.9),.07,ze.white),fo(On(-6.9,3.2,-1.9),On(-8.9,3.3,-.2),.055,ze.white),fo(On(-8.9,3.3,-.2),On(-8.9,2.25,-.05),.008,ze.black)}for(const s of[1,-1])for(const e of[-9.8,8.4])Ke(Kt(.1,.12,.35,ze.black),e,En(e)+.17,s*gi(e)*.7);Ke(Mt(.6,.35,.8,ze.black),9.3,En(9.3)+.17,0);const Qs={vest:new Re({color:16742938,roughness:.6}),camo:new Re({color:4870710,roughness:.9}),skin:new Re({color:13145204,roughness:.7}),cap:new Re({color:4015152,roughness:.9})};function Uh(s,e,t,n){const i=new vt,o=(x,v,m)=>un(new ve(new gs(x,v,4,12),m));for(const x of[.11,-.11]){const v=o(.085,.62,Qs.camo);v.position.set(0,.42,x),i.add(v);const m=un(new ve(new Ht(.24,.1,.12),ze.black));m.position.set(.04,.05,x),i.add(m)}const r=new vt;r.position.y=.8,i.add(r);const a=o(.2,.42,Qs.vest);a.position.y=.32,r.add(a);const l=un(new ve(new pn(.1,.13,.08,12),Qs.camo));l.position.y=.66,r.add(l);const c=new vt;c.position.y=.76,r.add(c);const h=un(new ve(new gn(.115,18,14),Qs.skin));h.position.y=0,c.add(h);const f=un(new ve(new pn(.125,.13,.09,18),Qs.cap));f.position.y=.11,c.add(f);const u=new ve(new Ht(.15,.015,.2),Qs.cap);u.position.set(.13,.07,0),c.add(u);const g=[];for(const x of[1,-1]){const v=new vt;v.position.set(0,.55,x*.27),r.add(v);const m=o(.062,.46,Qs.camo);m.position.y=-.27,v.add(m);const p=un(new ve(new gn(.055,10,8),Qs.skin));p.position.y=-.55,v.add(p),g.push(v)}let d=null;return n&&(d=new ve(new Ht(.12,.08,.18),ze.black),d.position.set(.17,-.01,0),c.add(d)),i.position.set(s,En(s)-.02,e),i.rotation.y=t,sn.add(i),i.userData={torso:r,headG:c,arms:g,bino:d,binoc:n,aim:0,kick:0,look:0,lookTo:0,lookT:0,ph:tt()*6,binoT:tt()*8},i}function OS(s,e,t){for(const n of wm){const i=n.userData,o=1-Math.exp(-s*7);i.aimS=(i.aimS||0)+((i.aim||0)-(i.aimS||0))*o,i.kick=Math.max(0,(i.kick||0)-s*9),i.binoT-=s,i.binoT<0&&(i.binoUp=!i.binoUp,i.binoT=i.binoUp?3+tt()*2:6+tt()*8);const r=i.binoc&&i.binoUp&&i.aimS<.2?1:0;i.binoS=(i.binoS||0)+(r-(i.binoS||0))*o,i.lookT-=s,i.lookT<0&&(i.lookTo=(tt()-.5)*1.1,i.lookT=1.5+tt()*3),i.look+=((i.aimS>.3?0:i.lookTo)-i.look)*(1-Math.exp(-s*3));const a=Math.sin(e*1.7+i.ph);i.torso.position.y=.8+a*.006-i.kick*.01,i.torso.rotation.z=-.06*i.aimS+i.kick*.07+a*.01,i.torso.rotation.x=-t*.6+Math.sin(e*.9+i.ph)*.02,i.headG.rotation.y=i.look,i.headG.rotation.z=-.1*i.binoS;const[l,c]=i.arms,h=.08,f=1.35,u=1.55,g=2.45;l.rotation.z=h+(f-h)*i.aimS+(g-h)*i.binoS*(1-i.aimS)+i.kick*.18,c.rotation.z=h+(u-h)*i.aimS+(g-h)*i.binoS*(1-i.aimS)+i.kick*.18,l.rotation.x=-.25*i.aimS-.35*i.binoS+.05*Math.sin(e*1.3+i.ph)*(1-i.aimS),c.rotation.x=.5*i.aimS+.35*i.binoS-.05*Math.sin(e*1.3+i.ph)*(1-i.aimS),i.bino&&(i.bino.visible=i.binoS>.5),i.rifle&&(i.rifle.rotation.z=-.9*(1-i.aimS)+i.kick*.22,i.rifle.rotation.y=.35*(1-i.aimS),i.rifle.position.set(.22-.06*(1-i.aimS)-i.kick*.04,.53-.16*(1-i.aimS),-.06))}}const wm=[Uh(7.4,.75,.25,!0),Uh(6.6,-.4,-.12,!0),Uh(5.6,1,.5,!1)],Ua=new Ti(1.5,1,20,10);Ua.translate(-.75,-.5,0);const Xp=Ua.attributes.position.array.slice();{const s=document.createElement("canvas");s.width=300,s.height=200;const e=s.getContext("2d");e.fillStyle="#da251d",e.fillRect(0,0,300,200),e.fillStyle="#ffde00",e.beginPath();for(let n=0;n<10;n++){const i=-Math.PI/2+n*Math.PI/5,o=n%2?26:66;e.lineTo(150+Math.cos(i)*o,104+Math.sin(i)*o)}e.fill();const t=new vn(s);t.colorSpace=Gt,Ke(new ve(Ua,new Re({map:t,side:_n,roughness:.7})),-1.95,7.4,0)}const BS=sn.children.slice(),Tm=[],Dc=(s,e,t,n)=>{const i=new ve(new gn(.09,12,8),new Ln({color:s}));i.position.set(e,t,n),sn.add(i),Tm.push({m:i,base:new Ne(s)})};Dc(2293589,1.15,4.5,2);Dc(16720418,1.15,4.5,-2);Dc(16777215,-.9,9.45,0);Dc(16777215,Oi-.02,2,0);const Nf=new Ha(3407718,0,6);Nf.position.set(1.4,4.5,2.2);sn.add(Nf);const Uf=new Ha(16724787,0,6);Uf.position.set(1.4,4.5,-2.2);sn.add(Uf);const mo=new rm(16773590,0,90,.22,.6,1.2);mo.position.set(1.1,5.05,1.25);mo.target.position.set(40,-2,3);sn.add(mo,mo.target);const Em=new Bo(5.5,48,32,1,!0);Em.translate(0,-24,0);const kS=new Jt({uniforms:{uOp:{value:0}},transparent:!0,depthWrite:!1,blending:bi,side:_n,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(max(abs(dot(n,normalize(-mv.xyz))),1e-4),2.5); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(max(vUv.y,1e-4),2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }"}),Ff=new ve(Em,kS);Ff.position.copy(mo.position);Ff.quaternion.setFromUnitVectors(new C(0,-1,0),new C(39,-7,2).normalize());const ys=2600,Ni=new Float32Array(ys*3),Gu=new Float32Array(ys),Am=new Float32Array(ys),Ki=new Float32Array(ys*3),fr=new Float32Array(ys),ac=new Float32Array(ys),zf=new Float32Array(ys);let xr=0;const Io=new qt;Io.setAttribute("position",new Nt(Ni,3).setUsage(Bn));Io.setAttribute("aAlpha",new Nt(Gu,1).setUsage(Bn));Io.setAttribute("aSize",new Nt(Am,1).setUsage(Bn));const lc=new Jt({uniforms:{uScale:{value:500},uCol:{value:new Ne(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`}),Of=new Fr(Io,lc);Of.frustumCulled=!1;hn.add(Of);const bn=new C,Ul=new C,Bf=new C;function Fl(s,e,t,n,i,o,r,a,l){const c=xr;xr=(xr+1)%ys,bn.set(s,e,t),sn.localToWorld(bn),Ul.set(n,i,o).applyQuaternion(sn.quaternion).addScaledVector(Bf,l),Ni.set([bn.x,bn.y,bn.z],c*3),Ki.set([Ul.x,Ul.y,Ul.z],c*3),fr[c]=0,ac[c]=r,zf[c]=a}for(const s of[-1.25,1.25])Ke(Kt(.16,.19,1,ze.navy,14),-5.9,3.8,s),Ke(Kt(.17,.17,.08,ze.black,14),-5.9,4.32,s);const go=420,Sa=new Float32Array(go*3),Ao=new Float32Array(go*3),ha=new Float32Array(go),Wu=new Float32Array(go).fill(1),Xu=new Float32Array(go),kf=new Float32Array(go);let Fh=0;const Do=new qt;Do.setAttribute("position",new Nt(Sa,3).setUsage(Bn));Do.setAttribute("aAlpha",new Nt(Xu,1).setUsage(Bn));Do.setAttribute("aSize",new Nt(kf,1).setUsage(Bn));const Hf=new Jt({uniforms:{uScale:{value:500},uCol:{value:new Ne(.5,.5,.5)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=(1.-smoothstep(.1,.5,d*puff))*vA; /* ngưỡng smoothstep phải tăng dần: smoothstep(.5,.1,x) không xác định theo chuẩn GLSL → NaN → ô vuông đen (05/12/2026) */ if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`}),Vf=new Fr(Do,Hf);Vf.frustumCulled=!1;hn.add(Vf);function qp(s,e,t,n){const i=Fh;Fh=(Fh+1)%go,bn.set(s,e,t),sn.localToWorld(bn),Sa.set([bn.x,bn.y,bn.z],i*3),Ao.set([(Math.random()-.5)*.4,1.2+Math.random()*1.2,(Math.random()-.5)*.4],i*3),ha[i]=0,Wu[i]=2.5+Math.random()*2.5+n*1.5,kf[i]=.5}function HS(s,e){let t=(5+e*26)*s;for(;t>0;)(t>=1||Math.random()<t)&&(qp(-5.9,4.45,-1.25,e),qp(-5.9,4.45,1.25,e)),t-=1;for(let n=0;n<go;n++){if(ha[n]>=Wu[n]){Xu[n]=0;continue}ha[n]+=s;const i=n*3,o=ha[n]/Wu[n];Ao[i+1]*=Math.exp(-s*.6),Ao[i]+=.35*s,Ao[i+2]+=.2*s,Sa[i]+=Ao[i]*s,Sa[i+1]+=Ao[i+1]*s,Sa[i+2]+=Ao[i+2]*s,Xu[n]=Math.min(1,ha[n]*5)*Math.pow(Math.max(0,1-o),1.6)*(.16+.2*e),kf[n]=.6+o*(3.2+e*2.5)}Do.attributes.position.needsUpdate=Do.attributes.aAlpha.needsUpdate=Do.attributes.aSize.needsUpdate=!0}const VS=(()=>{const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.12)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),e.globalCompositeOperation="lighter",e.fillStyle="rgba(255,255,255,.35)",e.fillRect(0,62,128,4);const n=new vn(s);return n.colorSpace=Gt,n})(),Rm=s=>{const e=new yc(new Ba({map:VS,color:s,blending:bi,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return e.scale.setScalar(2.4),e},Tn=(s,e,t)=>{const n=Math.sin(s*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)};function zl(s,e,t){const n=Math.floor(s),i=Math.floor(e),o=Math.floor(t),r=s-n,a=e-i,l=t-o,c=r*r*(3-2*r),h=a*a*(3-2*a),f=l*l*(3-2*l),u=(d,x,v)=>d+(x-d)*v,g=(d,x,v)=>Tn(n+d,i+x,o+v);return u(u(u(g(0,0,0),g(1,0,0),c),u(g(0,1,0),g(1,1,0),c),h),u(u(g(0,0,1),g(1,0,1),c),u(g(0,1,1),g(1,1,1),c),h),f)}const as=(s,e,t)=>zl(s,e,t)*.5+zl(s*2.1,e*2.1,t*2.1)*.25+zl(s*4.3,e*4.3,t*4.3)*.125+zl(s*8.7,e*8.7,t*8.7)*.0625,$p=(()=>{const e=document.createElement("canvas");e.width=e.height=512;const t=e.getContext("2d");t.fillStyle="#cfc9bb",t.fillRect(0,0,512,512);for(let i=0;i<700;i++){const o=150+tt()*90|0;t.fillStyle=`rgba(${o},${o-4},${o-12},0.18)`,t.beginPath(),t.arc(tt()*512,tt()*512,3+tt()*22,0,7),t.fill()}for(let i=0;i<26;i++){const o=tt()*512;t.fillStyle=`rgba(70,64,54,${(.05+tt()*.08).toFixed(2)})`,t.fillRect(0,o,512,1+tt()*3)}for(let i=0;i<230;i++){const o=tt()*512,r=tt()*512*.9,a=40+tt()*380,l=1+tt()*(tt()<.15?14:5),c=tt()<.22,h=t.createLinearGradient(0,r,0,r+a);h.addColorStop(0,c?`rgba(150,96,52,${(.12+tt()*.18).toFixed(2)})`:`rgba(32,30,27,${(.12+tt()*.35).toFixed(2)})`),h.addColorStop(1,"rgba(32,30,27,0)"),t.fillStyle=h;for(let f=-1;f<=1;f++)t.fillRect(o+f*512,r,l,a);if(r+a>512)for(let f=-1;f<=1;f++)t.fillRect(o+f*512,r-512,l,a)}const n=new vn(e);return n.colorSpace=Gt,n.wrapS=n.wrapT=Hn,n.repeat.set(5,2),n.anisotropy=8,n})(),Zl=new Re({vertexColors:!0,map:$p,bumpMap:$p,bumpScale:3,roughness:.93}),Nc=new Re({color:16777215,roughness:.95}),Uc=(()=>{const s=new Ec(1,0),e=s.attributes.position;for(let n=0;n<e.count;n++){const i=.82+.3*Tn(e.getX(n)*3.1,e.getY(n)*2.7,e.getZ(n)*1.9);e.setXYZ(n,e.getX(n)*i,e.getY(n)*i*.72,e.getZ(n)*i)}s.deleteAttribute("normal");const t=b2(s);return t.computeVertexNormals(),t})(),dr=2.4,GS=s=>Math.atan2(Math.sin(s),Math.cos(s));function zh(s,e,t,n){const i=new pn(1,1,1,t,n,!1),o=i.attributes.position;i.translate(0,.5,0);const r=[[Tn(e,1.1,2.3)*6.28,.2+.16*Tn(e,3.1,.7),.07+.06*Tn(e,5.3,1.9)]];Tn(e,7.7,4.1)<.65&&r.push([r[0][0]+2+2*Tn(e,2.2,8.8),.12+.1*Tn(e,6.6,3.3),.045+.04*Tn(e,9.9,1.2)]);const a=[.27,.45,.62].map((A,T)=>A+.08*(Tn(e,T,4.4)-.5)),l=new Float32Array(o.count),c=new Float32Array(o.count);for(let A=0;A<o.count;A++){const T=o.getX(A),E=o.getY(A),b=o.getZ(A),y=Math.atan2(b,T),I=Math.cos(y),U=Math.sin(y),k=as(I*1.6+e,E*2.2,U*1.6)-.47,G=1-Math.abs(2*as(I*9+e,E*1.1,U*9)-1),O=as(I*6+e,E*10,U*6)-.47;let N,H=1;if(s===1)N=Math.pow(Math.max(0,1-Math.pow(E,2.4)),.42)*1.15;else{N=1-.07*E,s===2&&(H=.74+.26*Math.pow(Math.abs(Math.cos(y+e)),.7));const W=.8*H;N*=E>W?Math.sqrt(Math.max(0,1-Math.pow((E-W)/(1.02-W),2))):1}const z=as(I*2.4+e*1.3,2.7,U*2.4);for(let W=0;W<3;W++)N*=1-.055*Qn(a[W]-.004,a[W]+.02,E)*Qn(.42,.58,z+.06*W);const Q=1-.24*Math.exp(-Math.pow((E-.035)/.03,2));let V=0;for(const[W,F,ie]of r){const ce=GS(y-W)/F;if(Math.abs(ce)>=1)continue;const q=ie*Math.sqrt(1-ce*ce);V=Math.max(V,(1-Qn(q-.014,q+.004,E))*(1-Qn(.72,1,Math.abs(ce))))}const ee=Math.max(0,(1+k*.85+(G-.7)*.42+O*.14)*N*Q*(1-.55*V)),ye=s===3?E*E*.45:0;o.setXYZ(A,T*ee+ye,(Math.min(E,H)-.02)*dr*(1+.1*k),b*ee),l[A]=V,c[A]=ee}i.computeVertexNormals();const h=i.attributes.normal,f=new Float32Array(o.count);for(let A=0;A<o.count;A++){const T=o.getX(A),E=o.getY(A)/dr,b=o.getZ(A);f[A]=Ei.clamp((h.getY(A)-.22)*2.6+(as(T*3+e,E*6,b*3)-.46)*2.6+Qn(.78,.95,E)*.9,0,1)*Qn(.08,.15,E)*(1-l[A])}for(let A=0;A<o.count;A++){if(f[A]<.05)continue;const T=o.getX(A),E=o.getY(A),b=o.getZ(A),y=Math.hypot(T,b),I=Math.min(1,y*3)/Math.max(y,1e-4),U=f[A]*(.012+.04*as(T*17+e,E*9,b*17)),k=T*I,G=b*I,O=Math.hypot(k,.75,G);o.setXYZ(A,T+k/O*U,E+.75/O*U*dr*.5,b+G/O*U)}i.computeVertexNormals();const u=[],g=[],d=new Ne(15921128),x=new Ne(9275260),v=new Ne(3947059),m=new Ne(5200442),p=new Ne(1315343),S=new Ne(6261306),_=new Ne(3034914),D=new Ne(8032069);for(let A=0;A<o.count;A++){const T=o.getX(A),E=o.getY(A)/dr,b=o.getZ(A),y=d.clone().lerp(x,as(T*8,E*12+e,b*8)*.9);E<.075&&y.lerp(E<.03?m:v,1-E/.075),y.lerp(p,l[A]*.9);const I=S.clone().lerp(_,as(T*5+e,E*7,b*5)).lerp(D,Math.max(0,as(T*11,E*13,b*11+e)-.55)*1.5);y.lerp(I,f[A]),u.push(y.r,y.g,y.b),f[A]>.55&&E>.12&&Tn(T*17.3+e,E*41.1,b*23.7)<.16&&g.push(A)}return i.setAttribute("color",new _t(u,3)),{geo:i,spots:g}}function WS(s,e){const t=zh(s,e,zn?64:112,zn?40:72),n=zh(s,e,zn?40:60,zn?24:36),i=zh(s,e,zn?24:32,zn?14:18),o=t.geo.attributes.position,r=t.geo.attributes.normal,a=t.spots,l=Math.min(a.length,zn?70:240),c=new us(Uc,Nc,Math.max(1,l)),h=new dt,f=new xi,u=new C(0,1,0),g=new C,d=new C,x=new Ne;for(let v=0;v<l;v++){const m=a[Math.floor(Tn(v*1.7,e,3.3)*a.length)];g.set(r.getX(m),r.getY(m),r.getZ(m)),f.setFromUnitVectors(u,g.lerp(u,.55).normalize());const p=.03+Math.pow(Tn(v,e*2.1,9.1),2)*.08;d.set(p*(1+Tn(v,1,e)),p,p*(1+Tn(v,2,e))),h.compose(new C(o.getX(m),o.getY(m)+p*.3,o.getZ(m)),f,d),c.setMatrixAt(v,h),c.setColorAt(v,x.setHex(4024874).lerp(new Ne(1915415),Tn(v,e,5.5)).lerp(new Ne(7047738),Tn(e,v,1.1)*.35).multiplyScalar(.9+Tn(v,7,e)*.3))}return c.count=l,{hi:t.geo,mid:n.geo,lo:i.geo,trees:c}}const Oh=[[0,1.3],[1,4.1],[2,7.7],[3,9.9],[0,13.2]].map(([s,e])=>WS(s,e));function XS(s,e,t){const n=Oh[Math.floor(Tn(s,2.2,7.1)*Oh.length)],i=new vt,o=new ZM,r=()=>{const c=new us(Uc,Nc,n.trees.count);return c.instanceMatrix=n.trees.instanceMatrix,c.instanceColor=n.trees.instanceColor,c.count=n.trees.count,c.computeBoundingSphere(),c},a=new vt;a.add(new ve(n.hi,Zl),r());const l=new vt;return l.add(new ve(n.mid,Zl),r()),o.addLevel(a,0),o.addLevel(l,380+4*e),o.addLevel(new ve(n.lo,Zl),1300),i.add(o),i.scale.set(e,t/dr,e),i.userData.model="nui-da-"+(Oh.indexOf(n)%3+1),i}Vt=Lf(777);const Fc=[],ci=[],ls=4400;for(let s=0;s<22;s++){let e,t;do e=(Vt()*2-1)*ls/2,t=(Vt()*2-1)*ls/2;while(Math.hypot(e,t)<420||e>-150&&e<1500&&Math.abs(t)<260);const n=new vt,i=1+Math.floor(Vt()*4);for(let o=0;o<i;o++){const r=30+Vt()*60,a=XS(s*3.7+o*1.3,r,70+Vt()*160),l=(Vt()-.5)*200,c=(Vt()-.5)*150;a.position.set(l,-1,c),a.rotation.y=Vt()*6.28,n.add(a),ci.push({grp:n,ox:l,oz:c,R:r*1.25})}n.position.set(e,0,t),hn.add(n),Fc.push(n)}const cc=(()=>{const{grp:s,cols:e}=wS({ROCK_MAT:Zl,TREE_GEO:Uc,TREE_MAT:Nc,fbm3:as,hash3:Tn,smooth:Qn,isMobile:zn});s.position.set(600,0,-230);for(let t=ci.length-1;t>=0;t--){const n=ci[t];if(Math.hypot(n.grp.position.x+n.ox-600,n.grp.position.z+n.oz+230)<n.R+70){const i=n.grp.children.find(o=>o.position.x===n.ox&&o.position.z===n.oz);i&&(i.visible=!1),ci.splice(t,1)}}for(const t of e)ci.push({grp:s,...t});return hn.add(s),Fc.push(s),s})(),Cm=AS({scene:hn,towers:ci,renderer:Mn,isMobile:zn,TREE_GEO:Uc,TREE_MAT:Nc,vr:tt}),hc=[];function qS(s){const e=new vt,t=new ln({color:s?12986408:3046706,roughness:.45,roughnessMap:zs,clearcoat:.5}),n=Kt(.6,.72,1.6,t,24);n.position.y=.3,e.add(un(n));const i=Kt(.62,.62,.14,ze.white,24);i.position.y=.85,e.add(i);const o=s?Kt(.38,.38,.6,t,20):new ve(new Bo(.45,.7,20),t);o.position.y=1.45,e.add(un(o));const r=new Ln({color:s?16724016:3211104}),a=new ve(new gn(.1,10,8),r);return a.position.y=1.9,e.add(a),e.userData={lm:r,base:new Ne(s?16724016:3211104),ph:Vt()*6},e}for(let s=0;s<8;s++)for(const e of[!0,!1]){const t=qS(e);t.position.set(160+s*140,0,(e?-1:1)*(32+s%3*6)+Math.sin(s)*25),hn.add(t),hc.push(t)}const zc=(()=>{const e=new Float32Array(4200);for(let i=0;i<1400;i++){const o=Vt()*2-1,r=Vt()*6.283,a=Math.abs(o)*.95+.05,l=Math.sqrt(1-a*a);e.set([Math.cos(r)*l*3800,a*3800,Math.sin(r)*l*3800],i*3)}const t=new qt;t.setAttribute("position",new Nt(e,3));const n=new Fr(t,new xf({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));return hn.add(n),n})(),$S=3,ba=7,Ce={mode:"truyen",started:!1,over:!1,t0:0,tEnd:0,score:0,caught:0,checked:0,act:!1,focus:null,storm:1,stormTo:1,bolt:!0,flash:0,flash2:0,nextBolt:6,siren:!1,mood:"tuan",perf:{acc:0,n:0,pr:Mn.getPixelRatio()}},Bh=yt("toasts"),No=yt("act"),Yp=No.querySelector("span"),jp=yt("obj");function ti(s,e=""){const t=document.createElement("div");for(t.className="toast "+e,t.textContent=s,Bh.appendChild(t);Bh.children.length>2;)Bh.firstChild.remove();setTimeout(()=>{t.style.opacity=0,setTimeout(()=>t.remove(),600)},Math.min(3800,1800+s.length*20))}function uc(s,e,t,n,i,o,r,a){const l=xr;xr=(xr+1)%ys,Ni[l*3]=s,Ni[l*3+1]=e,Ni[l*3+2]=t,Ki[l*3]=n,Ki[l*3+1]=i,Ki[l*3+2]=o,fr[l]=0,ac[l]=r,zf[l]=a}const an={cabin:new Re({color:15328470,roughness:.75,roughnessMap:zs}),white:new Re({color:15790314,roughness:.55,roughnessMap:zs}),win:new Re({color:1775378,emissive:16760944,emissiveIntensity:1.4,roughness:.2}),glass:new ln({color:726560,roughness:.05,transmission:0,clearcoat:1,envMapIntensity:1.5}),tarp:[1920908,3099178,8018474].map(s=>new Re({color:s,roughness:.92})),net:new Re({color:3103290,roughness:1}),pole:new Re({color:6112816,roughness:.8}),steel:new Re({color:9081755,roughness:.45,metalness:.7}),dark:new Re({color:1842979,roughness:.55,metalness:.2}),hatch:new Re({color:3104074,roughness:.7,roughnessMap:zs}),box:[11879724,2781096,13213754].map(s=>new Re({color:s,roughness:.6,roughnessMap:zs}))},YS={},jS=s=>YS[s]||=new Ln({color:new Ne(s).multiplyScalar(4)}),Gf=new gn(1,8,6);function kh(s,e){const i=document.createElement("canvas");i.width=1024,i.height=256;const o=i.getContext("2d"),r=256*.62;if(s==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<256;c+=22)o.fillStyle=l[(c/22|0)%4],o.fillRect(0,c,1024,22),o.fillStyle="rgba(20,10,4,.55)",o.fillRect(0,c,1024,2);for(let c=0;c<900;c++){const h=tt()*256;o.strokeStyle=`rgba(${tt()<.5?"30,16,6":"150,100,60"},${(.08+tt()*.15).toFixed(2)})`,o.lineWidth=1+tt()*1.5,o.beginPath(),o.moveTo(tt()*1024,h),o.bezierCurveTo(tt()*1024,h+(tt()-.5)*6,tt()*1024,h+(tt()-.5)*6,tt()*1024,h),o.stroke()}for(let c=30;c<1024;c+=70+tt()*40)o.fillStyle="rgba(15,8,3,.35)",o.fillRect(c,0,2,256);o.fillStyle="#1f5f9a",o.fillRect(0,0,1024,16),o.fillStyle="#e8e2d0",o.fillRect(0,16,1024,5),o.fillStyle="rgba(25,30,20,.55)",o.fillRect(0,r+10,1024,256)}else if(s==="hang"){o.fillStyle="#20303f",o.fillRect(0,0,1024,256),o.fillStyle="#8a2a22",o.fillRect(0,r,1024,256),o.fillStyle="#e7e7e2",o.fillRect(0,r-5,1024,4),o.fillStyle="#d8d4c8",o.fillRect(0,0,1024,10);for(let l=0;l<1024;l+=64)o.fillStyle="rgba(0,0,0,.25)",o.fillRect(l,10,2,r-15);for(let l=0;l<90;l++){const c=tt()*1024,h=20+tt()*90,f=o.createLinearGradient(0,10,0,10+h);f.addColorStop(0,`rgba(150,80,40,${(.2+tt()*.3).toFixed(2)})`),f.addColorStop(1,"rgba(150,80,40,0)"),o.fillStyle=f,o.fillRect(c,10,1+tt()*3,h)}}else o.fillStyle="#3a4048",o.fillRect(0,0,1024,256),o.fillStyle="#121417",o.fillRect(0,r-10,1024,256),o.fillStyle="#d0661c",o.fillRect(0,26,1024,7),o.fillStyle="#c9ccd0",o.fillRect(0,0,1024,8);for(let l=0;l<500;l++)o.fillStyle=`rgba(${tt()<.5?"255,255,255":"0,0,0"},${(.015+tt()*.03).toFixed(3)})`,o.fillRect(tt()*1024,tt()*256,3+tt()*25,2+tt()*8);e&&(o.save(),o.font=`800 ${s==="toc"?30:34}px "Be Vietnam Pro", Arial, sans-serif`,o.textBaseline="middle",o.fillStyle=s==="go"?"#f3ecd8":"#f2f2f2",o.fillText(e,1024*.66,256*(s==="go"?.28:.3)),o.restore());const a=new vn(i);return a.colorSpace=Gt,a.anisotropy=8,a}const KS=(()=>{const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.fillStyle="#9c7a4a",e.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let i=0;i<128;i+=8)e.fillStyle=(i+n)/8%2?"rgba(60,40,15,.35)":"rgba(255,230,180,.12)",e.fillRect(i,n,8,8);const t=new vn(s);return t.colorSpace=Gt,t.wrapS=t.wrapT=Hn,t.repeat.set(6,3),t})();function Jl(s,e,t,n=.75){const i=-s/2,o=s/2,r=28,a=x=>1.3+n*Math.pow(Math.max(0,(x-i)/s),2.2),l=x=>{const v=(x-(o-.38*s))/(.38*s);return v>0?-.75+1.9*Math.pow(v,1.7):-.75+.3*Math.max(0,1-(x-i)/2)},c=[];for(let x=0;x<=r;x++){const v=i+s*x/r;c.push(new we(v,a(v)))}for(let x=r;x>=0;x--){const v=i+s*x/r;c.push(new we(v,l(v)))}let h=new Rr(new Fs(c),{depth:e,bevelEnabled:!1,steps:1});h.translate(0,0,-e/2);const f=h.attributes.position;for(let x=0;x<f.count;x++){const v=f.getX(x),m=f.getY(x),p=(v-(o-.42*s))/(.42*s),S=p>0?Math.sqrt(Math.max(.0025,1-p*p)):1,_=.86+.14*Qn(i,i+2.5,v),D=Math.min(1,Math.max(0,(m-l(v))/(a(v)-l(v))));f.setZ(x,f.getZ(x)*S*_*(.3+.7*Math.sqrt(D)))}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=um(h,.7);const u=h.attributes.position,g=new Float32Array(u.count*2),d=1.3+n;for(let x=0;x<u.count;x++)g[x*2]=(u.getX(x)-i)/s,g[x*2+1]=(u.getY(x)+.75)/(d+.75);return h.setAttribute("uv",new Nt(g,2)),new ve(h,t)}function ZS(s,e,t){const n=new vt;n.rotation.order="YXZ";const i=(c,h,f,u)=>(c.position.set(h,f,u),n.add(c),c),o=(c,h,f,u,g)=>{const d=i(new ve(Gf,jS(c)),f,u,g);return d.scale.setScalar(h),d.userData.lamp=!0,d},r=c=>new Re({roughness:e==="toc"?.35:.8,metalness:e==="hang"?.25:0,...c}),a=(c,h,f,u)=>{for(let g=0;g<h;g++){const d=1.5+tt(),x=.7+tt()*.6;un(i(Mt(d,x,f,an.tarp[Math.floor(tt()*3)]),c+g*2,u+x/2,(tt()-.5)*.3)).rotation.y=(tt()-.5)*.12}};let l;if(e==="toc"){l=11+tt()*1.5;const c=3.3,h=kh("toc",t),f=un(Jl(l,c,r({map:h}),.45));f.scale.y=.62,n.add(f),i(Mt(l*.9,.06,c*.8,an.dark),0,.82,0);const u=-l*.08;un(i(Mt(1.3,.9,1.6,an.white),u,1.25,0));const g=i(Mt(.06,.6,1.7,an.glass),u+.75,1.85,0);g.rotation.z=-.6,i(Mt(1.8,.08,2,an.dark),u-.3,2.5,0);for(const d of[-.9,.9])i(Kt(.03,.03,.9,an.steel,6),u-1.1,2.05,d);for(const d of s?[-.75,0,.75]:[-.5,.5])un(i(Mt(.55,.9,.42,an.dark),-l/2-.1,1.05,d)),i(Mt(.2,.9,.12,an.dark),-l/2-.15,.3,d);s&&a(u+1.6,2,c*.6,.85),o(16722474,.08,u+.4,1.75,-.85),o(2817898,.08,u+.4,1.75,.85),o(16777215,.08,u-1.1,2.6,0)}else if(e==="hang"){l=15+tt()*2.5;const c=4.6;un(i(Jl(l,c,r({map:kh("hang",t)}),.6),0,0,0)),i(Mt(l*.92,.06,c*.86,an.hatch),0,1.38,0);const h=-l/2+2;un(i(Mt(3,1.6,c*.8,an.white),h,2.2,0)),un(i(Mt(2.3,1.1,c*.66,an.white),h+.2,3.55,0)),i(Mt(.05,.45,c*.6,an.win),h+1.37,3.65,0);for(const d of[-1,1])i(Mt(1.8,.4,.05,an.win),h+.2,3.65,d*(c*.33+.03)),i(Mt(2.2,.35,.05,an.win),h,2.4,d*(c*.4+.03));i(Mt(2.6,.1,c*.74,an.dark),h+.2,4.15,0),un(i(Kt(.32,.38,1.4,an.box[0],12),h-.9,4.6,0)),i(Kt(.33,.33,.25,an.dark,12),h-.9,5.25,0);const f=1.2;if(un(i(Mt(l*.42,.75,c*.7,an.hatch),f,1.75,0)),s)a(f-2.5,3,c*.62,2.1);else for(let d=0;d<2;d++)un(i(Mt(2.6,1.1,1.3,an.box[Math.floor(tt()*3)]),f-1.6+d*3,2.68,(tt()-.5)*1.2));const u=l/2-3.6;un(i(Kt(.12,.16,5.2,an.box[2],10),u,3.9,0));const g=i(Kt(.07,.09,5,an.box[2],8),u-2.1,3.4,0);g.rotation.z=-1.2,o(16777215,.13,u,6.6,0),o(16722474,.1,h+1.2,4.25,-c*.37),o(2817898,.1,h+1.2,4.25,c*.37),o(16777215,.09,-l/2+.2,2,0)}else{l=13+tt()*3.5;const c=4+tt()*.8;un(i(Jl(l,c,r({map:kh("go",t),bumpMap:null})),0,0,0)),i(Mt(l*.9,.06,c*.82,an.pole),0,1.35,0);const h=-l/2+2.3,f=c*.7;un(i(Mt(2.6,1.8,f,an.cabin),h,2.2,0)),i(Mt(3,.12,f+.35,an.pole),h,3.15,0),i(Mt(.05,.55,f*.8,an.win),h+1.32,2.6,0);for(const x of[-1,1])i(Mt(1.5,.45,.05,an.win),h,2.6,x*(f/2+.03));const u=l*.36,g=new ve(new pn(c*.42,c*.42,u,20,1,!0,0,Math.PI),new Re({map:KS,roughness:.95,side:_n}));g.rotation.z=Math.PI/2,g.scale.set(.7,1,.78),un(i(g,h+1.3+u/2,1.55,0));const d=l*.14;if(un(i(Kt(.07,.1,6.5,an.pole,8),d,4.4,0)),o(16777215,.14,d,7.7,0),o(16722474,.11,h+1,3.3,-f/2),o(2817898,.11,h+1,3.3,f/2),o(16777215,.09,-l/2+.2,1.9,0),s)a(l*.2,2,c*.55,1.35);else if(i(new ve(new gn(1,12,8),an.net),l*.3,1.45,0).scale.set(1.4,.45,1),tt()<.8)for(const[v,m]of[[l/2-.6,2.4],[h-1.4,3.4]])for(let p=1;p<=5;p++){const S=p/6;o(16773320,.13,d+(v-d)*S,7.5+(m-7.5)*S-Math.sin(S*Math.PI)*.5,0)}}return n.userData.kind=e,{g:n,L:l}}const Kp=["18.000 bao thuốc lá ngoại không hoá đơn","25.000 lít dầu DO không rõ nguồn gốc","3,2 tấn nội tạng động vật đông lạnh không kiểm dịch","1.200 kg pháo nổ"],JS=[!1,!0,!1,!1,!0,!1,!0],Hi=[],Zp=["go","hang","go","toc","go","hang","toc"];for(let s=0;s<ba;s++){const e=JS[s];let t=0,n=0,i=0,o;do{const f=s/ba*Math.PI*2+Vt()*.6,u=380+Vt()*1100;t=Math.cos(f)*u,n=Math.sin(f)*u,o=ci.every(g=>Math.hypot(t-g.grp.position.x-g.ox,n-g.grp.position.z-g.oz)>g.R+70)}while(!o&&++i<60);const r=`QN-${9e4+Math.floor(Vt()*9999)}-TS`,a=e&&Vt()<.5,{g:l,L:c}=ZS(e,Zp[s],a?"":r);hn.add(l);const h=document.createElement("div");h.className="mk",yt("marks").appendChild(h),Hi.push({g:l,L:c,lau:e,el:h,pos:new C(t,0,n),head:Vt()*6.28,v:1,vmax:11.5+Vt()*1.5,d:1e9,state:"troi",res:"",prog:0,wander:Vt()*100,known:!1,warned:!1,lost:!1,sneaky:e&&s===ba-1,name:a?"không số hiệu":r,kind:Zp[s],cargo:e?Kp.splice(Math.floor(Vt()*Kp.length),1)[0]:"",txt:""})}const Va=new vt;Va.position.set(.5,4.92,0);sn.add(Va);Va.add(Mt(.28,.1,1,ze.black));const Ga=new ve(Gf,new Ln({color:2117887})),Wa=new ve(Gf,new Ln({color:16719904}));Ga.scale.setScalar(.11);Wa.scale.setScalar(.11);Ga.position.set(0,.1,-.33);Wa.position.set(0,.1,.33);Va.add(Ga,Wa);const fc=new Ha(3170559,0,45,1.6);fc.position.set(.5,5.6,0);sn.add(fc);const dc=Rm(3828735),pc=Rm(16726570);dc.position.copy(Ga.position);pc.position.copy(Wa.position);Va.add(dc,pc);const qu=new Jt({uniforms:{uC:{value:new Ne},uA:{value:0}},side:$n,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`}),Oc=new ve(new gn(3e3,32,16),qu);Oc.renderOrder=1;hn.add(Oc);const Bc=zn?1800:3600,no=70,Ro=new Float32Array(Bc*3),Pm=new Float32Array(Bc*6);for(let s=0;s<Bc;s++)Ro.set([(Vt()*2-1)*no,Vt()*55-15,(Vt()*2-1)*no],s*3);const Wf=new qt;Wf.setAttribute("position",new Nt(Pm,3).setUsage(Bn));const Lm=new bc({color:11123919,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),_r=new vf(Wf,Lm);_r.frustumCulled=!1;hn.add(_r);function QS(s){if(_r.visible=Ce.storm>.03,Lm.opacity=.3*Ce.storm,!_r.visible)return;_r.position.copy(Et.position);const e=-6,t=3,n=24,i=o=>o>no?o-2*no:o<-no?o+2*no:o;for(let o=0;o<Bc;o++){const r=o*3;let a=Ro[r+1]-n*s,l=i(Ro[r]+e*s),c=i(Ro[r+2]+t*s);a<-15&&(a+=55,l=(Math.random()*2-1)*no,c=(Math.random()*2-1)*no),Ro[r]=l,Ro[r+1]=a,Ro[r+2]=c,Pm.set([l,a,c,l+e*.05,a-1.2,c+t*.05],o*6)}Wf.attributes.position.needsUpdate=!0}const Mr=s=>440*Math.pow(2,(s-69)/12),eb={tuan:[[50,53,57,60],[48,52,55,62],[47,50,55,59],[45,50,53,57]],duoi:[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],sang:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]]},Im={tuan:72,duoi:120,sang:80};function tb(s){const e=s.createGain();e.gain.value=0,e.connect(s.destination);const t=s.createBuffer(2,s.sampleRate*2.6,s.sampleRate);for(let g=0;g<2;g++){const d=t.getChannelData(g);for(let x=0;x<d.length;x++)d[x]=(Math.random()*2-1)*Math.pow(1-x/d.length,3)}const n=s.createConvolver();n.buffer=t;const i=s.createGain();i.gain.value=.4,n.connect(i).connect(e);const o=s.createGain();o.connect(e),o.connect(n);const r=s.createGain();r.gain.value=0,r.connect(s.destination);const a=(g,d,x)=>{const v=s.createBufferSource();v.buffer=Ot.buf,v.loop=!0,v.playbackRate.value=.7+Math.random()*.6;const m=s.createBiquadFilter();m.type=g,m.frequency.value=d,m.Q.value=x;const p=s.createGain();return p.gain.value=0,v.connect(m).connect(p).connect(r),v.start(),p},l=a("highpass",1600,.4),c=a("bandpass",380,.8),h=s.createOscillator();h.type="square";const f=s.createBiquadFilter();f.type="lowpass",f.frequency.value=1800;const u=s.createGain();u.gain.value=0,h.connect(f).connect(u).connect(s.destination),h.start(),Ot.mus={out:e,bus:o,next:s.currentTime+.2,step:0},Ot.wx={wout:r,rainG:l,windG:c,so:h,sirG:u},setInterval(nb,60)}function nb(){const s=Ot&&Ot.mus;if(!s)return;const e=Ot.ctx;for(s.next<e.currentTime&&(s.next=e.currentTime+.05);s.next<e.currentTime+.25;)ob(s.step,s.next),s.next+=30/Im[Ce.mood],s.step++}function po(s,e,t,n){const i=Ot.ctx.createGain();return i.gain.setValueAtTime(1e-4,s),i.gain.linearRampToValueAtTime(e,s+t),i.gain.exponentialRampToValueAtTime(1e-4,s+n),i.connect(Ot.mus.bus),i}function yr(s,e,t,n,i,o=0){const r=Ot.ctx.createOscillator();return r.type=s,r.frequency.value=e,r.detune.value=o,r.connect(i),r.start(t),r.stop(t+n+.1),r}function ib(s,e,t,n){const i=Ot.ctx,o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=n,o.connect(po(e,.026,.9,t+1.2));for(const r of[-7,7])yr("sawtooth",Mr(s),e,t+1.2,o,r)}function Hh(s,e,t){const n=po(e,t,.005,1.1);yr("triangle",Mr(s),e,1.1,n),yr("sine",Mr(s)*2,e,.6,po(e,t*.35,.005,.6))}function Jp(s,e,t,n,i,o){const r=Ot.ctx,a=r.createBufferSource();a.buffer=Ot.buf;const l=r.createBiquadFilter();l.type=s,l.frequency.value=e,l.Q.value=t,a.connect(l).connect(po(n,i,.002,o)),a.start(n,Math.random()),a.stop(n+o+.05)}function sb(s){const e=Ot.ctx,t=e.createOscillator();t.frequency.setValueAtTime(120,s),t.frequency.exponentialRampToValueAtTime(42,s+.14),t.connect(po(s,.45,.003,.3)),t.start(s),t.stop(s+.35)}function ob(s,e){const t=Ce.mood,n=s%8,i=eb[t][Math.floor(s/8)%4],o=240/Im[t];n===0&&i.forEach(r=>ib(r,e,o,t==="duoi"?1100:t==="sang"?1600:750)),t==="duoi"?(yr("triangle",Mr(i[0]-12),e,.2,po(e,.14,.005,.22)),(n===0||n===3||n===4)&&sb(e),(n===2||n===6)&&Jp("bandpass",1900,.8,e,.16,.16),Jp("highpass",7500,.5,e,n%2?.035:.06,.05),Hh(i[s*3%4]+12,e,.04)):t==="tuan"?(n===0&&yr("triangle",Mr(i[0]-12),e,o,po(e,.1,.05,o)),n%2===0&&Math.random()<.7&&Hh(i[(s/2|0)%4]+(Math.random()<.3?24:12),e,.035)):(n===0&&yr("triangle",Mr(i[0]-12),e,o,po(e,.09,.1,o)),Hh(i[n%4]+(n<4?12:24),e,.03))}function rb(s){if(!Ot||!Ot.wx)return;const e=Ot.ctx,t=e.currentTime+s;for(const[n,i,o,r]of[["lowpass",150,.9,4],["bandpass",900,s<1?.35:.08,.5]]){const a=e.createBufferSource();a.buffer=Ot.buf,a.playbackRate.value=.5;const l=e.createBiquadFilter();l.type=n,l.frequency.value=i;const c=e.createGain();c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(o,t+.06),c.gain.exponentialRampToValueAtTime(1e-4,t+r),a.connect(l).connect(c).connect(Ot.wx.wout),a.start(t),a.stop(t+r+.1)}}const ab=s=>Math.atan2(Math.sin(s),Math.cos(s));function lb(s){let e=!1;for(const t of Hi){const n=t.pos.x-oe.pos.x,i=t.pos.z-oe.pos.z,o=Math.hypot(n,i);t.d=o,o<260&&(t.known=!0),t.state==="troi"&&t.lau&&!t.sneaky&&Ce.started&&!Ce.over&&o<(t.lost?260:170)&&(t.state="chay",t.warned=!1,ti(`Tàu ${t.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`,"bad"));let r=t.head,a=1.2,l=.12;t.state==="troi"||t.state==="xong"&&t.res==="ok"?r=t.head+Math.sin(At*.07+t.wander)*.6:t.state==="chay"?(e=!0,l=.5,r=Math.atan2(-i,n)+Math.sin(At*.45+t.wander)*.55,a=o>700?6:t.vmax,o>1300&&(t.state="troi",t.lost=!0,ti(`Tàu ${t.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`,"info"))):a=0;let c=Math.cos(r),h=-Math.sin(r);for(const A of ci){const T=t.pos.x-A.grp.position.x-A.ox,E=t.pos.z-A.grp.position.z-A.oz,b=Math.hypot(T,E),y=A.R+90-b;y>0&&(c+=T/b*y/35,h+=E/b*y/35),b<A.R+8&&(t.pos.x+=T/b*(A.R+8-b),t.pos.z+=E/b*(A.R+8-b))}if(a>0){r=Math.atan2(-h,c);const A=ab(r-t.head);t.head+=Math.max(-l*s,Math.min(l*s,A))}t.v+=(a-t.v)*(1-Math.exp(-s*(a>t.v?.6:t.state==="dung"?.9:.35)));const f=Math.cos(t.head),u=-Math.sin(t.head);if(t.pos.x+=f*t.v*s,t.pos.z+=u*t.v*s,o<13&&o>.01){const A=n/o,T=i/o,E=13-o;t.pos.x+=A*E*.6,t.pos.z+=T*E*.6,oe.pos.x-=A*E*.4,oe.pos.z-=T*E*.4,Math.abs(oe.v)>2&&(jt.shake=Math.min(1,Math.abs(oe.v)/12)),oe.v*=.9}const g=t.pos.x,d=t.pos.z,x=it.amp,v=t.L*.35,m=di(g+f*v,d+u*v,At,x),p=di(g-f*v,d-u*v,At,x),S=di(g-u*2,d+f*2,At,x),_=di(g+u*2,d-f*2,At,x);t.g.position.set(g,(m+p+S+_)/4-.15,d),t.g.rotation.set(-Math.atan2(S-_,4)*.7,t.head,Math.atan2(m-p,v*2)*.8+(t.v>6?.04:0));const D=Math.min(1,t.v/9);if(o<900&&D>.1){let A=70*D*s;for(;A>0;){if(A>=1||Math.random()<A){const T=Math.random()<.5?-1:1,E=g-f*t.L*.48,b=d-u*t.L*.48;uc(E+(Math.random()-.5)*2,t.g.position.y+.1,b+(Math.random()-.5)*2,-f*1.5,.4+Math.random()*1.2*D,-u*1.5,2.2+Math.random()*2,.5+Math.random()*.6);const y=g+f*t.L*.38,I=d+u*t.L*.38;D>.5&&uc(y-u*T*1.6,t.g.position.y+.2,I+f*T*1.6,-u*T*2.5*D,1+Math.random()*2*D,f*T*2.5*D,.7,.35)}A-=1}}}Ce.over||(Ce.mood=e?"duoi":"tuan")}function cb(s){s.state="dung",Ce.score+=50,ti(`Tàu ${s.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`,"info")}function hb(s){Ce.checked++,s.state="xong",s.lau?(s.res="giu",Ce.caught++,Ce.score+=300,ti(`Kiểm tra tàu ${s.name}: phát hiện ${s.cargo}. Tạm giữ tàu, lập biên bản!`,"good")):(s.res="ok",Ce.score+=60,ti(`Tàu ${s.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`,"info"))}function ub(s){Ce.over=!0,Ce.tEnd=performance.now()/1e3,Ce.mood="sang",Ce.act=!1,Pn.w="quang",(Pn.t==="dem"||Pn.t==="hoanghon")&&(Pn.t="binhminh"),Hr(16),ti(s||"Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…","good"),setTimeout(Dm,8e3)}const $u=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;function Dm(){const s=Ce.tEnd-Ce.t0,e=Math.max(0,Math.round(900-s)),t=Ce.score+e,n=s<420?3:s<720?2:1;yt("endBody").innerHTML=`<p class="stars">${"★".repeat(n)}${"☆".repeat(3-n)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${$u(s)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${Ce.checked}/${ba}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${Ce.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${e}</b></div>
      ${kn.endStats()}
      <div class="stat total"><i>Tổng điểm</i><b>${t} điểm</b></div>
    </div>`,yt("end").hidden=!1}function fb(s){let e=null,t=1e9;for(const c of Hi)if(c.state!=="xong"&&c.d<450){const h=c.d-(c.state==="chay"?300:0);h<t&&(t=h,e=c)}Ce.focus=e;let n="Tìm tàu lạ trên radar",i=!1,o="";const r=Math.abs(oe.v)*1.944;e&&(e.state==="chay"?(o="dung",i=e.d<75,n=i?"Giữ: ra lệnh dừng tàu":`Đuổi tới dưới 75 m (còn ${Math.round(e.d)} m)`):(o="kt",e.d>=40?n=`Áp sát dưới 40 m (còn ${Math.round(e.d)} m)`:r>7?n="Giảm tốc dưới 7 hải lý/giờ":(i=!0,n="Giữ: kiểm tra tàu"))),Ce.over&&(i=!1,n="Đã hoàn thành chuyến tuần tra");const a=Ce.act&&i;Ce.siren=a&&o==="dung";for(const c of Hi)(c!==e||!a)&&(c.prog=Math.max(0,c.prog-s*.25));a&&(e.prog+=s/(o==="dung"?3.5:2.6),o==="dung"&&!e.warned&&(e.warned=!0,ti(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${e.name} dừng máy để kiểm tra!”`,"info")),o==="kt"&&e.sneaky&&e.prog>.45?(e.sneaky=!1,e.state="chay",e.prog=0,e.warned=!1,ti(`Tàu ${e.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`,"bad")):e.prog>=1&&(e.prog=0,o==="dung"?cb(e):hb(e)));const l=!!e&&!Ce.over&&(o==="dung"?e.d<75:e.d<40);No.classList.toggle("hide",!l&&!(e&&e.prog>0)),No.classList.toggle("off",!i),No.style.setProperty("--p",e?Math.min(1,e.prog).toFixed(3):0),Yp.textContent!==n&&(Yp.textContent=n)}const Xf={la:["Tàu lạ","#ffd54a"],troi:["chưa kiểm tra","#ffd54a"],chay:["đang bỏ chạy","#ff5252"],dung:["đã dừng máy","#ffa040"],giu:["đã tạm giữ","#4fc3f7"],ok:["hợp lệ","#3ddc84"]},qf=s=>s.state==="xong"?s.res:s.state==="troi"&&!s.known?"la":s.state;function db(){const s=innerWidth,e=innerHeight;Et.updateMatrixWorld();for(const t of Hi){const n=t.el,i=t===Ce.focus;if(t.d>1500||t.state==="xong"&&t.d>500){n.style.display="none";continue}bn.set(t.pos.x,t.g.position.y+9,t.pos.z).project(Et);let o=(bn.x*.5+.5)*s,r=(-bn.y*.5+.5)*e,a="";const l=bn.z>1;if(l||o<0||o>s||r<0||r>e){if(!i){n.style.display="none";continue}let d=o-s/2,x=r-e/2;l&&(d=-d,x=-x);const v=Math.min((s/2-70)/Math.max(Math.abs(d),.001),(e/2-100)/Math.max(Math.abs(x),.001));o=s/2+d*v,r=e/2+x*v,a=`<b style="display:inline-block;transform:rotate(${Math.atan2(x,d)}rad)">➜</b> `}const c=(n.offsetWidth||160)/2+6;o=Math.max(c,Math.min(s-c,o)),r=Math.max(40,r);const[h,f]=Xf[qf(t)],u=t.known?`Tàu ${t.name}`:"",g=a+(u?`${u} · ${h}`:h)+` · ${Math.round(t.d)} m`;g!==t.txt&&(t.txt=g,n.innerHTML=g),n.style.display="",n.style.borderLeftColor=f,Rf(n,t.d,i,f),n.style.transform=`translate(${o|0}px, ${r|0}px) translate(-50%, -100%)`+(i?" scale(1.12)":"")}}const pr=yt("radar"),pb=pr.getContext("2d");function mb(){const s=Math.min(devicePixelRatio,2),e=pr.clientWidth,t=e/2;pr.width!==e*s&&(pr.width=pr.height=e*s);const n=pb;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,e,e),n.save(),n.beginPath(),n.arc(t,t,t-1,0,7),n.clip();const i=n.createRadialGradient(t,t,0,t,t,t);i.addColorStop(0,"rgba(6,40,40,.32)"),i.addColorStop(1,"rgba(2,14,20,.55)"),n.fillStyle=i,n.fill();const o=1e3,r=(t-4)/o,a=Math.cos(oe.head),l=-Math.sin(oe.head),c=-l,h=a,f=(d,x)=>{const v=d-oe.pos.x,m=x-oe.pos.z;return[t+(v*c+m*h)*r,t-(v*a+m*l)*r]};n.fillStyle="rgba(170,200,170,.5)";for(const d of ci){if(d.land)continue;const[x,v]=f(d.grp.position.x+d.ox,d.grp.position.z+d.oz);n.beginPath(),n.arc(x,v,Math.max(1.5,d.R/1.25*r),0,7),n.fill()}n.beginPath(),[[bt.x0,bt.quayZ],[bt.x1,bt.quayZ],[bt.x1,-6e3],[bt.x0,-6e3]].forEach(([d,x],v)=>{const[m,p]=f(d,x);v?n.lineTo(m,p):n.moveTo(m,p)}),n.fill(),n.strokeStyle="rgba(95,224,200,.22)",n.lineWidth=1;for(const d of[1/3,2/3])n.beginPath(),n.arc(t,t,(t-4)*d,0,7),n.stroke();n.beginPath(),n.moveTo(t,4),n.lineTo(t,e-4),n.moveTo(4,t),n.lineTo(e-4,t),n.strokeStyle="rgba(95,224,200,.1)",n.stroke(),n.strokeStyle="rgba(95,224,200,.45)";for(let d=0;d<36;d++){const x=d*Math.PI/18+oe.head-Math.PI/2,v=t-2,m=t-(d%9===0?9:5);n.beginPath(),n.moveTo(t+Math.cos(x)*v,t+Math.sin(x)*v),n.lineTo(t+Math.cos(x)*m,t+Math.sin(x)*m),n.stroke()}{const d=oe.head-Math.PI/2,x=t-15;n.fillStyle="rgba(255,213,74,.9)",n.font='800 9px "Be Vietnam Pro",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("B",t+Math.cos(d)*x,t+Math.sin(d)*x)}const u=At*2.4%(Math.PI*2),g=n.createConicGradient?n.createConicGradient(u-Math.PI/2-.9,t,t):null;g&&(g.addColorStop(0,"rgba(95,224,200,0)"),g.addColorStop(.143,"rgba(95,224,200,.32)"),g.addColorStop(.144,"rgba(95,224,200,0)"),n.fillStyle=g,n.fillRect(0,0,e,e));for(const d of Hi){let[x,v]=f(d.pos.x,d.pos.z);const m=Math.atan2(x-t,-(v-t)),p=((u-m)%6.283+6.283)%6.283;if(Math.hypot(x-t,v-t)>t-6){if(d!==Ce.focus)continue;const _=Math.atan2(v-t,x-t);x=t+Math.cos(_)*(t-6),v=t+Math.sin(_)*(t-6)}n.globalAlpha=.35+.65*Math.exp(-p*1.3),n.fillStyle=Xf[qf(d)][1],n.shadowColor=n.fillStyle,n.shadowBlur=6,n.beginPath(),n.arc(x,v,d===Ce.focus?4:3,0,7),n.fill(),n.shadowBlur=0,d===Ce.focus&&(n.strokeStyle=n.fillStyle,n.globalAlpha=.8,n.beginPath(),n.arc(x,v,7+Math.sin(At*5)*1.5,0,7),n.stroke())}{let[d,x]=f(0,0);if(Math.hypot(d-t,x-t)>t-8){const m=Math.atan2(x-t,d-t);d=t+Math.cos(m)*(t-8),x=t+Math.sin(m)*(t-8)}n.globalAlpha=1,n.fillStyle="#ffd54a",n.font="900 10px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("⌂",d,x)}n.globalAlpha=1,kn.radar(n,f,t,r),n.globalAlpha=1,n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(t,t-6),n.lineTo(t-4,t+5),n.lineTo(t+4,t+5),n.fill(),n.strokeStyle="rgba(95,224,200,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(t,t,t-1,0,7),n.stroke()}const Fa=yt("map"),ua=Fa.querySelector("canvas"),gb=ua.getContext("2d");function Sr(){Fa.hidden=!Fa.hidden}function vb(){const s=Math.min(devicePixelRatio,2),e=innerWidth,t=innerHeight;(ua.width!==e*s||ua.height!==t*s)&&(ua.width=e*s,ua.height=t*s);const n=gb;n.setTransform(s,0,0,s,0,0),n.clearRect(0,0,e,t);const i=Math.min(e,t)/2/2e3,o=e/2,r=t/2,a=(d,x)=>[o+(d-oe.pos.x)*i,r+(x-oe.pos.z)*i];n.strokeStyle="rgba(120,170,220,.12)",n.lineWidth=1;const l=Math.floor((oe.pos.x-4e3)/500)*500,c=Math.floor((oe.pos.z-4e3)/500)*500;for(let d=0;d<17;d++){const[x]=a(l+d*500,0),[,v]=a(0,c+d*500);n.beginPath(),n.moveTo(x,0),n.lineTo(x,t),n.stroke(),n.beginPath(),n.moveTo(0,v),n.lineTo(e,v),n.stroke()}n.fillStyle="#4f6b4a";for(const d of ci){if(d.land)continue;const[x,v]=a(d.grp.position.x+d.ox,d.grp.position.z+d.oz);n.beginPath(),n.arc(x,v,d.R/1.25*i,0,7),n.fill()}{const[d,x]=a(bt.x0,-6e3),[v,m]=a(bt.x1,bt.quayZ);n.fillStyle="#5b6f4f",n.fillRect(d,x,v-d,m-x)}for(const d of hc){const[x,v]=a(d.position.x,d.position.z);n.fillStyle=d.userData.base.r>.5?"#e53935":"#43a047",n.fillRect(x-1.5,v-1.5,3,3)}n.font="600 12px -apple-system,Segoe UI,Roboto,Arial",n.textAlign="center";for(const d of Hi){const[x,v]=a(d.pos.x,d.pos.z),[m,p]=Xf[qf(d)];n.fillStyle=p,n.beginPath(),n.arc(x,v,5,0,7),n.fill(),n.fillText(d.known?`${d.name} · ${m}`:m,x,v-9)}kn.map(n,a);{const[d,x]=a(0,0);n.fillStyle="#ffd54a",n.font="800 13px -apple-system,Segoe UI,Roboto,Arial",n.fillText("⌂ Trụ sở · sửa tàu",d,x-14),n.beginPath(),n.arc(d,x,5,0,7),n.fill()}if(Qe.follow&&Qe.follow.kind==="diem"){const[d,x]=a(Qe.follow.ref.x,Qe.follow.ref.z),[v,m]=a(oe.pos.x,oe.pos.z);n.strokeStyle="rgba(255,213,74,.8)",n.setLineDash([6,6]),n.beginPath(),n.moveTo(v,m),n.lineTo(d,x),n.stroke(),n.setLineDash([]),n.beginPath(),n.arc(d,x,9,0,7),n.stroke()}const[h,f]=a(oe.pos.x,oe.pos.z),u=Math.cos(oe.head),g=-Math.sin(oe.head);n.fillStyle="#fff",n.beginPath(),n.moveTo(h+u*11,f+g*11),n.lineTo(h-u*7-g*6,f-g*7+u*6),n.lineTo(h-u*7+g*6,f-g*7-u*6),n.fill(),n.fillStyle="rgba(255,255,255,.85)",n.font="700 14px -apple-system,Segoe UI,Roboto,Arial",n.fillText("B",e-30,90),n.fillText("▲",e-30,74),n.textAlign="left",n.font="12px -apple-system,Segoe UI,Roboto,Arial",n.fillStyle="rgba(255,255,255,.7)",n.fillText("Hải đồ vịnh · ô lưới 500 m · chạm mặt biển để tàu tự chạy tới · ✕ để đóng",16,t-60)}function xb(s,e){lb(s),fb(s),Ce.storm+=(Ce.stormTo-Ce.storm)*(1-Math.exp(-s*.45)),Ce.nextBolt-=s,Ce.bolt&&Ce.storm>.3&&Ce.nextBolt<=0&&(Ce.nextBolt=5+Math.random()*11,Ce.flash=1,Ce.flash2=.1+Math.random()*.12,rb(.4+Math.random()*2.4)),Ce.flash2>0&&(Ce.flash2-=s,Ce.flash2<=0&&(Ce.flash=Math.max(Ce.flash,.85))),Ce.flash*=Math.exp(-s*7);const t=Ce.flash*Ce.storm;Mn.toneMappingExposure=it.exp+t*1.3,If.intensity=it.hemi+t*2.5,Lc.uniforms.uLit.value.setHex(it.sunCol).multiplyScalar(it.cbr).addScalar(t*.9),zc.material.opacity=Math.max(0,it.night-.3)*1.3*(1-Ce.storm)*it.starF,QS(s),Oc.position.copy(Et.position);const n=At*3.5%2<1;Ga.material.color.setRGB(.12,.3,1).multiplyScalar(Ce.siren&&n?8:.3),Wa.material.color.setRGB(1,.12,.1).multiplyScalar(Ce.siren&&!n?8:.3),fc.color.setHex(n?3170559:16724e3),fc.intensity=Ce.siren?40:0;const i=Math.pow(Math.max(0,Math.sin(At*22)),2),o=1.6+it.night*2.2;if(dc.material.opacity=Ce.siren&&n?.5+.5*i:0,pc.material.opacity=Ce.siren&&!n?.5+.5*i:0,dc.scale.setScalar(o*(.8+.4*i)),pc.scale.setScalar(o*(.8+.4*i)),Ot&&Ot.wx){const a=Ot.ctx.currentTime,l=Ot.wx,c=ps?1:0;Ot.mus.out.gain.setTargetAtTime(c*.6,a,.3),l.wout.gain.setTargetAtTime(c,a,.3),l.rainG.gain.setTargetAtTime(.13*Ce.storm,a,.5),l.windG.gain.setTargetAtTime(.09*Ce.storm*(.6+.4*Math.sin(At*.37)*Math.sin(At*.11)),a,.5),l.so.frequency.setTargetAtTime(At%1<.5?960:720,a,.01),l.sirG.gain.setTargetAtTime(Ce.siren&&ps?.06:0,a,.05)}if(db(),mb(),Fa.hidden||vb(),Ce.started){const a=(Ce.over?Ce.tEnd:e)-Ce.t0,l=kn.mode()==="votan"?`Vô tận · ${kn.obj()} · ${$u(a)} · ${Ce.score} đ`:`Bắt <b>${Ce.caught}/${$S}</b> · Kiểm ${Ce.checked}/${ba} · ${$u(a)} · ${Ce.score} đ`+kn.obj();jp.innerHTML!==l&&(jp.innerHTML=l)}const r=Ce.perf;if(r.acc+=s,r.n++,r.acc>2.5){const a=r.acc/r.n*1e3;r.acc=0,r.n=0,a>24&&Ce.started&&(vi.enabled?(vi.enabled=!1,yt("bAO").classList.remove("on")):r.pr>.75&&(r.pr=Math.max(.75,r.pr-.2),Mn.setPixelRatio(r.pr),Ws.setPixelRatio(r.pr)))}}addEventListener("keydown",s=>{(s.code==="Space"||s.code==="KeyE")&&(Ce.act=!0),s.code==="KeyB"&&Sr(),s.code==="KeyM"&&yt("bSnd").click()});addEventListener("keyup",s=>{(s.code==="Space"||s.code==="KeyE")&&(Ce.act=!1)});No.addEventListener("pointerdown",s=>{No.setPointerCapture(s.pointerId),Ce.act=!0,Ss()});for(const s of["pointerup","pointercancel"])No.addEventListener(s,()=>Ce.act=!1);Fa.addEventListener("pointerdown",s=>{if(s.target.closest("#mapClose")){Sr();return}if(!Ce.started){Sr();return}const e=Math.min(innerWidth,innerHeight)/2/2e3,t=oe.pos.x+(s.clientX-innerWidth/2)/e,n=oe.pos.z+(s.clientY-innerHeight/2)/e;if(ci.some(i=>Math.hypot(t-i.grp.position.x-i.ox,n-i.grp.position.z-i.oz)<i.R+8)){ti("Điểm đó là đất liền hoặc núi đá — chọn điểm trên mặt biển.","bad");return}Qe.follow={kind:"diem",ref:{x:t,z:n},name:"Điểm đã chọn trên hải đồ"},Qe.tapHead=null,Qe.holdHead=null,Ss(),gc(660,.08),Sr(),ti(`Tự chạy tới điểm đã chọn · ${Math.round(Math.hypot(t-oe.pos.x,n-oe.pos.z))} m. Chạm bánh lái hoặc ga để thôi.`,"info")});const _b="#cdFire, #cdMis, #cdItems button, #act, .pad, canvas:not(#radar)";document.addEventListener("touchstart",s=>{s.target.closest&&s.target.closest(_b)&&s.preventDefault()},{passive:!1});document.addEventListener("contextmenu",s=>s.preventDefault());yt("bMap").onclick=Sr;pr.addEventListener("click",Sr);const Yu=yt("menu");yt("bMenu").onclick=()=>Yu.classList.toggle("open");addEventListener("pointerdown",s=>{Yu.contains(s.target)||Yu.classList.remove("open")});yt("bAgain").onclick=()=>location.reload();yt("bMore").onclick=()=>{yt("end").hidden=!0,kn.endless()};const Ws=new p2(Mn,new mi(innerWidth,innerHeight,{type:wi,samples:4}));Ws.addPass(new m2(hn,Et));const vi=new cs(hn,Et,innerWidth,innerHeight);vi.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:16});vi.blendIntensity=1;{const s=[Pc,ho,ds,zc,Of,Vf,Ff,_r,Oc],e=vi.render.bind(vi);vi.render=(...t)=>{const n=s.concat(kn.aoHide()),i=n.map(o=>o.visible);n.forEach(o=>o.visible=!1),e(...t),n.forEach((o,r)=>o.visible=i[r])}}vi.enabled=!zn;Ws.addPass(vi);const Nm=new Af({uniforms:{tDiffuse:{value:null},uPx:{value:new we(1/innerWidth,1/innerHeight)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    uniform vec2 uPx;
    bool bad(vec4 c){ return any(isnan(c)) || any(isinf(c)); }
    // điểm lỗi (NaN/vô cực) → mượn màu điểm lành gần nhất (tìm xa dần tới 12 điểm ảnh) thay vì tô đen: không còn chấm/ô đen nhấp nháy
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (bad(c)) { c = vec4(0., 0., 0., 1.);
        for (int k = 1; k <= 4; k++) { float r = float(k * k) * .75; vec4 a = texture2D(tDiffuse, vUv + vec2(r, 0.) * uPx), b = texture2D(tDiffuse, vUv - vec2(r, 0.) * uPx), d = texture2D(tDiffuse, vUv + vec2(0., r) * uPx), e = texture2D(tDiffuse, vUv - vec2(0., r) * uPx);
          if (!bad(a)) { c = a; break; } if (!bad(b)) { c = b; break; } if (!bad(d)) { c = d; break; } if (!bad(e)) { c = e; break; } } }
      gl_FragColor = vec4(min(max(c.rgb, vec3(0.)), vec3(40.)), 1.); }`});Ws.addPass(Nm);const Um=new Ir(new we(innerWidth,innerHeight),.35,.55,.9);Ws.addPass(Um);Ws.addPass(new x2);const kc=new Af({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmt:{value:1},uPx:{value:new we(1/innerWidth,1/innerHeight)},uSharp:{value:.45}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uAmt, uSharp; uniform vec2 uPx; varying vec2 vUv;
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
      gl_FragColor=vec4(c,1.); }`});Ws.addPass(kc);let fa=!0;const Vs={binhminh:{gain:.45,elev:5,azim:95,turb:4,ray:2,mie:.005,sunCol:16757884,sunI:2.6,hemi:.4,fog:14205878,dens:3e-4,exp:.6,night:0,water:734274,bloom:.4,cover:.55,cbr:1.3,cshade:8220538,amp:.32},trua:{gain:.16,elev:58,azim:160,turb:2,ray:1.2,mie:.003,sunCol:16774372,sunI:3.4,hemi:.7,fog:11847375,dens:2e-4,exp:.6,night:0,water:673108,bloom:.22,cover:.5,cbr:2.2,cshade:8885930,amp:.42},chieu:{gain:.22,elev:14,azim:215,turb:2.5,ray:1.5,mie:.004,sunCol:16766632,sunI:3,hemi:.5,fog:12766678,dens:25e-5,exp:.6,night:0,water:670796,bloom:.32,cover:.52,cbr:1.8,cshade:9210520,amp:.45},hoanghon:{gain:.6,elev:1.5,azim:250,turb:8,ray:3,mie:.007,sunCol:16747084,sunI:2.2,hemi:.25,fog:12619900,dens:3e-4,exp:.7,night:.3,water:1190202,bloom:.5,cover:.54,cbr:1.1,cshade:6966876,amp:.38},bao:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.55,hemi:.16,fog:725275,dens:.0011,exp:.8,night:1,water:267807,bloom:.8,cover:.9,cbr:.12,cshade:856608,amp:.68},dem:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.4,hemi:.1,fog:461846,dens:8e-4,exp:.75,night:1,water:202016,bloom:.75,cover:.56,cbr:.05,cshade:658968,amp:.5}};for(const s in Vs)Vs[s]={veil:0,starF:1,...Vs[s]};Vs.bao.veil=.4;Vs.bao.starF=0;const Mb=["binhminh","trua","chieu","hoanghon","dem"],it={...Vs.bao},Ol=new C,da=new C,Qp=(s,e,t)=>t.setFromSphericalCoords(1,Ei.degToRad(90-s),Ei.degToRad(e)),pa=(s,e,t)=>new Ne(s).lerp(new Ne(e),t).getHex();function $f(){Qp(it.elev,it.azim,Ol),Po.sunPosition.value.copy(Ol),Po.skyGain.value=it.gain,Po.turbidity.value=it.turb,Po.rayleigh.value=it.ray,Po.mieCoefficient.value=it.mie,it.elev>1?da.copy(Ol):Qp(32,130,da),ts.color.setHex(it.sunCol),ts.intensity=it.sunI,If.intensity=it.hemi,hn.fog.color.setHex(it.fog),hn.fog.density=it.dens,qu.uniforms.uC.value.setHex(it.fog),qu.uniforms.uA.value=it.veil,co.uniforms.uFogC.value.setHex(it.fog),co.uniforms.uFogD.value=it.dens*Math.min(1,it.veil*2),Mn.toneMappingExposure=it.exp;const s=co.uniforms,e=Math.max(da.y,.05);s.uSunDir.value.copy(da),s.uSunCol.value.setHex(it.sunCol).multiplyScalar(it.sunI*(it.night>.9?.25:1)),s.uDeep.value.setHex(it.water).multiplyScalar(.25+it.sunI*e*.35+it.hemi*.5),s.uSSS.value.setHex(3116927).multiplyScalar(it.sunI*.12*(1-it.night)),s.uFoamCol.value.setRGB(1,1,1).multiplyScalar(.12+it.sunI*e*.35+it.hemi*.55),s.uAmp.value=it.amp,s.uCrest.value=.3*it.amp+.02;const t=Lc.uniforms;t.uSun.value.copy(Ol),t.uCover.value=it.cover,t.uLit.value.setHex(it.sunCol).multiplyScalar(it.cbr),t.uShade.value.setHex(it.cshade).multiplyScalar(it.cbr*.6);const n=it.night;ze.win.emissiveIntensity=n*1.6,ze.glass.emissiveIntensity=n*.35;for(const r of Tm)r.m.material.color.copy(r.base).multiplyScalar(.8+n*5);Nf.intensity=Uf.intensity=n*6,mo.intensity=n*120,s.uSpotI.value=n*3,zc.material.opacity=Math.max(0,n-.3)*1.3;const i=.25+.75*(1-n*.85);lc.uniforms.uCol.value.setRGB(i,i,i*1.05);const o=.1+it.sunI*e*.16+it.hemi*.35;Hf.uniforms.uCol.value.setHex(it.fog).lerp(new Ne(7040883),.6).multiplyScalar(Math.min(1.2,o*1.6)),Um.strength=fa?it.bloom:0}let Xn=null;function yb(s,e=2.2){Xn={from:{...it},to:typeof s=="string"?Vs[s]:s,t:0,lastEnv:0,dur:e},document.querySelectorAll("#tod button").forEach(t=>t.classList.toggle("on",t.dataset.p===s))}const Yf={giong:{ten:"Giông bão",veil:.55,starF:0,rain:1,bolt:!0,cover:.9,amp:.68,fog:3,fogCol:7305860,fogMix:.7,sun:.35,sky:.45,cbr:.5},mua:{ten:"Mưa",veil:.4,starF:0,rain:.5,bolt:!1,cover:.8,amp:.5,fog:2,fogCol:9082012,fogMix:.5,sun:.6,sky:.65,cbr:.7},suong:{ten:"Sương mù",veil:.93,starF:.05,rain:0,bolt:!1,cover:.9,amp:.3,fog:0,fogCol:12174024,fogMix:.8,sun:.7,sky:.8,cbr:.9},quang:{ten:"Quang đãng",veil:0,starF:1,rain:0,bolt:!1,cover:0,amp:0,fog:1,fogCol:0,fogMix:0,sun:1,sky:1,cbr:1}},Fm={dem:"Đêm",binhminh:"Bình minh",trua:"Trưa",chieu:"Chiều",hoanghon:"Hoàng hôn"},Pn={w:"giong",t:"dem"};function Sb(s,e){if(s==="dem"&&e==="giong")return{...Vs.bao};const t=Vs[s],n=Yf[e],i=1-t.night,o={...t};return o.cover=Math.max(t.cover,n.cover),n.amp&&(o.amp=n.amp),o.dens=e==="suong"?Math.max(t.dens*3,.0032):t.dens*n.fog,e==="suong"?o.fog=pa(t.fog,pa(2501942,n.fogCol,i),n.fogMix):n.fogMix&&(o.fog=pa(t.fog,n.fogCol,n.fogMix*i)),o.veil=n.veil,o.starF=n.starF,o.sunI=t.sunI*(1-(1-n.sun)*i),o.gain=t.gain*(1-(1-n.sky)*i),o.cbr=t.cbr*n.cbr,o.cshade=pa(t.cshade,3817544,(1-n.cbr)*i),o}function Hr(s=3){const e=Yf[Pn.w];yb(Sb(Pn.t,Pn.w),s),Ce.stormTo=e.rain,Ce.bolt=e.bolt,yt("sub").textContent=`Tàu HQ 14-01-09 · ${Fm[Pn.t]} · ${e.ten}`,document.querySelectorAll("#wxW button").forEach(t=>t.classList.toggle("on",t.dataset.w===Pn.w)),document.querySelectorAll("#wxT button").forEach(t=>t.classList.toggle("on",t.dataset.t===Pn.t))}document.querySelectorAll("#wxW button").forEach(s=>s.onclick=()=>{Pn.w=s.dataset.w,Hr()});document.querySelectorAll("#modeSel button").forEach(s=>s.onclick=()=>{Ce.mode=s.dataset.m,document.querySelectorAll("#modeSel button").forEach(e=>e.classList.toggle("on",e===s))});document.querySelectorAll("#wxT button").forEach(s=>s.onclick=()=>{Pn.t=s.dataset.t,Hr()});const jf=()=>{yt("wxPanel").hidden=!yt("wxPanel").hidden,yt("bWx").classList.toggle("on",!yt("wxPanel").hidden)};yt("bWx").onclick=jf;yt("wxClose").onclick=jf;let Ot=null,ps=!0;function Ss(){if(Ot){Ot.ctx.resume();return}const s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain();e.gain.value=0,e.connect(s.destination);const t=s.createBiquadFilter();t.type="lowpass",t.frequency.value=300,t.Q.value=2;const n=s.createOscillator();n.type="sawtooth";const i=s.createOscillator();i.type="square";const o=s.createGain();o.gain.value=.55,n.connect(t),i.connect(t),t.connect(o).connect(e);const r=s.createBuffer(1,s.sampleRate*2,s.sampleRate),a=r.getChannelData(0);for(let f=0;f<a.length;f++)a[f]=Math.random()*2-1;const l=s.createBufferSource();l.buffer=r,l.loop=!0;const c=s.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.5;const h=s.createGain();h.gain.value=0,l.connect(c).connect(h).connect(e),n.start(),i.start(),l.start(),Ot={ctx:s,master:e,o1:n,o2:i,lp:t,ng:h,buf:r},tb(s)}function zm(){if(Zf.onHorn(),!Ot||!ps)return;const{ctx:s,master:e}=Ot,t=s.createGain(),n=s.currentTime;t.gain.setValueAtTime(0,n),t.gain.linearRampToValueAtTime(.5,n+.08),t.gain.setValueAtTime(.5,n+1.1),t.gain.linearRampToValueAtTime(0,n+1.4);const i=s.createBiquadFilter();i.type="lowpass",i.frequency.value=900;for(const o of[138,174]){const r=s.createOscillator();r.type="sawtooth",r.frequency.value=o,r.connect(i),r.start(n),r.stop(n+1.5)}i.connect(t).connect(Ot.ctx.destination)}const oe={pos:new C(0,0,0),head:0,v:0,throttle:0,rudder:0,yawRate:0},Fn=new C(1,0,0),ji={};let ju=0,so=!1;const bb=["Bám đuôi","Tự do","Nóc buồng lái"],jt={mode:0,yaw:.45,pitch:.16,dist:innerWidth<innerHeight?44:30,lastDrag:-10,shake:0};function Om(){jt.mode=(jt.mode+1)%3,yt("bCam").textContent=bb[jt.mode]}addEventListener("keydown",s=>{ji[s.code]=!0,Ss(),s.code==="KeyC"&&Om(),s.code==="KeyH"&&zm();const e=/^Digit([1-5])$/.exec(s.code);e&&(Pn.t=Mb[+e[1]-1],Hr()),s.code==="KeyT"&&jf(),(s.code.startsWith("Arrow")||s.code==="Space")&&s.preventDefault()});addEventListener("keyup",s=>{ji[s.code]=!1});yt("bCam").onclick=Om;yt("bHorn").onclick=()=>{Ss(),zm()};yt("bSnd").onclick=()=>{ps=!ps,yt("bSnd").classList.toggle("on",ps),Ss()};yt("bAO").classList.toggle("on",vi.enabled);yt("bAO").onclick=()=>{vi.enabled=!vi.enabled,yt("bAO").classList.toggle("on",vi.enabled)};yt("bPost").onclick=()=>{fa=!fa,yt("bPost").classList.toggle("on",fa),kc.uniforms.uAmt.value=fa?1:0,$f()};const Qe={tapOn:zn||new URLSearchParams(location.search).get("laicham")==="1",tapHead:null,tapping:null,follow:null,holdHead:null,avoid:0,warnT:-99,auto:!1};function Kf(){Qe.tapHead=null,Qe.follow=null,Qe.holdHead=null}let Bm=null,km=null;{const s=yt("steer"),e=s.querySelector("i");Bm=e,km=s;const t=.12,n=o=>{const r=s.getBoundingClientRect(),a=Math.max(-1,Math.min(1,(o.clientX-(r.left+r.width/2))/(r.width/2-25)));ju=Math.abs(a)<t?0:Math.sign(a)*(Math.abs(a)-t)/(1-t),e.style.left=50+a*45+"px"};s.addEventListener("pointerdown",o=>{s.setPointerCapture(o.pointerId),so=!0,s.classList.add("drag"),Kf(),Ss(),n(o)}),s.addEventListener("pointermove",o=>{so&&n(o)});const i=()=>{so=!1,ju=0,s.classList.remove("drag"),e.style.left="50px"};s.addEventListener("pointerup",i),s.addEventListener("pointercancel",i)}const za=-.35,wa=5,Ku=115,Hm=s=>wa+(1-(s-za)/(1-za))*(Ku-wa);{const s=yt("thr"),e=s.querySelector("i");let t=!1;s.querySelector("b").style.top=Hm(0)+24+"px";const n=i=>{const o=s.getBoundingClientRect();let a=1-(Math.max(wa,Math.min(Ku,i.clientY-o.top-25))-wa)/(Ku-wa);a=za+a*(1-za),oe.throttle=Math.abs(a)<.05?0:a};s.addEventListener("pointerdown",i=>{s.setPointerCapture(i.pointerId),t=!0,Qe.follow=null,Ss(),n(i)}),s.addEventListener("pointermove",i=>{t&&n(i)}),s.addEventListener("pointerup",()=>t=!1),s.addEventListener("pointercancel",()=>t=!1);var wb=e}const Dr=new ve(new bf(3,4.2,48),new Ln({color:16766282,transparent:!0,opacity:0,depthWrite:!1,blending:bi,side:_n,fog:!1}));Dr.rotation.x=-Math.PI/2;Dr.renderOrder=3;hn.add(Dr);let Ql=9,Vm=1;const Bl=new cm,e0=new we,Tb=new to(new C(0,1,0),0),kl=new C;function t0(s){e0.set(s.clientX/innerWidth*2-1,-(s.clientY/innerHeight)*2+1),Bl.setFromCamera(e0,Et);let e,t;Bl.ray.intersectPlane(Tb,kl)&&kl.distanceTo(Et.position)<3e3?(e=kl.x,t=kl.z):(e=oe.pos.x+Bl.ray.direction.x*500,t=oe.pos.z+Bl.ray.direction.z*500),!(Math.hypot(e-oe.pos.x,t-oe.pos.z)<6)&&(Qe.tapHead=Math.atan2(-(t-oe.pos.z),e-oe.pos.x),Qe.follow=null,Qe.holdHead=null,Dr.position.set(e,.35,t),Ql=0,Vm=Math.min(8,Math.max(1,Math.hypot(e-Et.position.x,t-Et.position.z)/45)))}{const s=new Map;let e=0;const t=Mn.domElement;t.addEventListener("pointerdown",i=>{t.setPointerCapture(i.pointerId),s.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ss(),Qe.tapOn&&Ce.started&&s.size===1?(Qe.tapping=i.pointerId,t0(i)):s.size>1&&(Qe.tapping=null)}),t.addEventListener("pointermove",i=>{const o=s.get(i.pointerId);if(o&&(Qe.tapping===i.pointerId&&s.size===1?t0(i):s.size===1&&!Qe.tapOn&&(jt.yaw-=(i.clientX-o.x)*.006,jt.pitch=Math.max(.02,Math.min(1.2,jt.pitch+(i.clientY-o.y)*.004)),jt.lastDrag=performance.now()/1e3),o.x=i.clientX,o.y=i.clientY,s.size===2)){const[r,a]=[...s.values()],l=Math.hypot(r.x-a.x,r.y-a.y);e&&(jt.dist=Math.max(12,Math.min(140,jt.dist*e/l))),e=l}});const n=i=>{s.delete(i.pointerId),e=0,Qe.tapping===i.pointerId&&(Qe.tapping=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",i=>{jt.dist=Math.max(12,Math.min(140,jt.dist*(1+i.deltaY*.001)))},{passive:!0})}yt("go").onclick=()=>{Ss(),yt("wxSlot").appendChild(yt("wxBox")),Ce.started=!0,Ce.t0=performance.now()/1e3,oe.throttle=Math.max(oe.throttle,.35),kn.start(Ce.mode),setTimeout(()=>ti(Ce.mode==="votan"?"Chế độ vô tận: vớt thùng để trang bị, hải tặc kéo tới sau 30 giây. Thân tàu yếu thì quay về cầu cảng trụ sở để sửa đầy.":"Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!","info"),700);const s=yt("start");s.style.transition="opacity .5s",s.style.opacity=0,setTimeout(()=>s.remove(),500)};$f();_m();const ei=new URLSearchParams(location.search);ei.get("chedo")==="votan"&&(Ce.mode="votan");const ma=ei.get("nhin"),Eb=ma==="haitac";Yf[ei.get("tt")]&&(Pn.w=ei.get("tt"));Fm[ei.get("buoi")]&&(Pn.t=ei.get("buoi"));(ei.has("tt")||ei.has("buoi"))&&(Hr(.01),Ce.storm=Ce.stormTo);if(ei.has("gan")&&Hi[+ei.get("gan")]){const s=Hi[+ei.get("gan")];oe.pos.set(s.pos.x-38,0,s.pos.z+22),oe.head=Math.atan2(-(s.pos.z-oe.pos.z),s.pos.x-oe.pos.x),oe.v=2,oe.throttle=.1}ei.get("gachoi")==="1"&&(oe.pos.set(395,0,-95),oe.head=Math.atan2(-(cc.position.z-oe.pos.z),cc.position.x-oe.pos.x),oe.v=0,oe.throttle=0);const Gm=new lm,Li={y:0,p:0,r:0},ia=[];let Vh=0,n0=0,At=0,i0=!0;const s0=new C,sa=new C,Ab=new xi().setFromEuler(new Bi(-.06,-Math.PI/2,0,"YXZ")),Gh=17;let Zu=60;const Rb=yt("gauge"),Hl=(s,e)=>{const t=Math.cos(oe.head),n=Math.sin(oe.head);return di(oe.pos.x+s*t+e*n,oe.pos.z-s*n+e*t,At,it.amp)},kn=MS({scene:hn,camera:Et,renderer:Mn,boat:sn,ship:oe,fwd:Fn,shipVel:Bf,game:Ce,vessels:Hi,towers:ci,cam:jt,keys:ji,isMobile:zn,QS:ei,waveH:(s,e)=>di(s,e,At,it.amp),emitW:uc,toast:ti,vesselHull:Jl,shadowy:un,deckY:En,halfW:gi,sailors:wm,getAudio:()=>Ot,soundOn:()=>ps,win:ub,gaChoi:cc,baseDist:()=>Cm.dist(oe.pos.x,oe.pos.z),toBase:()=>{oe.pos.set(bt.x,0,bt.z),oe.head=0,oe.v=0,oe.throttle=.2,oe.rudder=0,oe.yawRate=0,Kf()}}),Zf=SS({scene:hn,boat:sn,ship:oe,fwd:Fn,game:Ce,toast:ti,emitW:uc,waveH:(s,e)=>di(s,e,At,it.amp),getAudio:()=>Ot,soundOn:()=>ps,buoi:()=>Pn.t,QS:ei,CD:kn,towers:ci,renderer:Mn,camera:Et,gaChoi:cc,isMobile:zn}),Jf=(s,e)=>{let t=(s-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t};function mc(s){const e=oe.v<-.3?-1:1;return Math.max(-1,Math.min(1,(Jf(s,oe.head)*2.4-oe.yawRate*1.6)*e))}const Cb={xuong:"Xuồng hải tặc",vutrang:"Tàu vũ trang",me:"Tàu mẹ Hắc Long"};function o0(){let s=null,e=600;for(const n of kn.foes)!n.dead&&n.d<e&&(e=n.d,s={kind:"foe",ref:n,name:Cb[n.type]||"Hải tặc"});if(s)return s;const t=Ce.focus;e=500,t&&t.state!=="xong"&&(s={kind:"tau",ref:t,name:t.known?`Tàu ${t.name}`:"Tàu lạ"},e=Math.min(e,t.d));for(const n of kn.vp.crates){if(n.picked)continue;const i=Math.hypot(n.root.position.x-oe.pos.x,n.root.position.z-oe.pos.z);i<e&&(e=i,s={kind:"thung",ref:n,name:Di[n.id]&&Di[n.id].ten||"Thùng hàng"})}return s}function Pb(){const s=Qe.follow,e=s.ref;let t,n,i=0,o=!1;if(s.kind==="foe"){if(e.dead)return null;t=e.pos.x,n=e.pos.z,i=e.type==="me"?160:70}else if(s.kind==="tau"){if(e.state==="xong")return null;t=e.pos.x,n=e.pos.z,o=e.state==="chay",i=24}else if(s.kind==="diem")t=e.x,n=e.z;else{if(e.picked)return null;t=e.root.position.x,n=e.root.position.z}const r=t-oe.pos.x,a=n-oe.pos.z,l=Math.hypot(r,a);if(s.kind==="diem")return l<25?(oe.throttle=.15,ti("Đã tới điểm chọn trên hải đồ.","good"),null):(oe.throttle=Math.max(.25,Math.min(1,l/120)),mc(Math.atan2(-a,r)));let c=Math.atan2(-a,r);return s.kind==="foe"&&l<i&&(c+=Math.PI/2*(Jf(c,oe.head)>=0?-1:1)),oe.throttle=o?1:s.kind==="thung"?Math.max(.45,Math.min(1,l/60)):Math.max(s.kind==="tau"?.05:.3,Math.min(1,(l-i)/90)),mc(c)}function Lb(s,e){const t=Math.max(0,oe.v);let n=0;if(t>1.5){const o=30+t*4;for(const r of ci){const a=r.grp.position.x+r.ox-oe.pos.x,l=r.grp.position.z+r.oz-oe.pos.z,c=a*Fn.x+l*Fn.z;if(c<=0||c>o+r.R)continue;const h=a*Fn.z-l*Fn.x,f=r.R+(r.land?1:9);Math.abs(h)>f||(n+=(h>=0?-1:1)*(1-Math.max(0,c-r.R)/o)*(1-Math.abs(h)/f)*2.2)}}Qe.avoid+=(n-Qe.avoid)*(1-Math.exp(-e*4));const i=Math.abs(Qe.avoid)>.2;return km.classList.toggle("warn",i),i&&At-Qe.warnT>6&&Ce.started&&(Qe.warnT=At,ti("Trợ lái: núi đá phía trước — tự bẻ lái tránh","bad"),gc(880,.12),setTimeout(()=>gc(880,.12),180)),Math.max(-1,Math.min(1,s+Qe.avoid))}function gc(s,e){if(!Ot||!ps)return;const t=Ot.ctx,n=t.createOscillator(),i=t.createGain(),o=t.currentTime;n.type="square",n.frequency.value=s,i.gain.setValueAtTime(.05,o),i.gain.exponentialRampToValueAtTime(.001,o+e),n.connect(i).connect(t.destination),n.start(o),n.stop(o+e+.02)}{const s=yt("bFollow"),e=yt("bTap");e.classList.toggle("on",Qe.tapOn),e.onclick=()=>{Qe.tapOn=!Qe.tapOn,e.classList.toggle("on",Qe.tapOn),ti(Qe.tapOn?"Lái chạm: chạm lên mặt biển để quay mũi tàu về đó.":"Đã tắt lái chạm: vuốt để xoay góc nhìn.","info")},s.onclick=()=>{if(Qe.follow){Qe.follow=null,Qe.holdHead=null;return}const i=o0();i&&(Qe.follow=i,Qe.tapHead=null,Qe.holdHead=null,Ss(),gc(660,.08))};let t=0,n=null;var Ib=i=>{if(t+=i,t<.25)return;t=0,n=Ce.started&&!Ce.over?o0():null;const o=!!Qe.follow,r=o||!!n;s.classList.toggle("hide",!r),s.classList.toggle("on",o);const a=o?`ĐANG BÁM<small>${Qe.follow.name}</small>`:`TỰ BÁM<small>${n?n.name:""}</small>`;s.innerHTML!==a&&(s.innerHTML=a)}}function Qf(s){const e=s||Gm.getDelta(),t=Math.min(e,.05);At+=t,Zu+=(1/Math.max(e,.001)-Zu)*.05;const n=performance.now()/1e3;if(Xn){Xn.t=Math.min(1,Xn.t+t/Xn.dur);const T=Xn.t*Xn.t*(3-2*Xn.t);for(const E in Xn.to){const b=Xn.from[E],y=Xn.to[E];it[E]=["sunCol","fog","water","cshade"].includes(E)?pa(b,y,T):b+(y-b)*T}$f(),Xn.lastEnv+=t,(Xn.lastEnv>.25||Xn.t>=1)&&(_m(),Xn.lastEnv=0),Xn.t>=1&&(Xn=null)}(ji.KeyW||ji.ArrowUp)&&(oe.throttle=Math.min(1,oe.throttle+t*.7)),(ji.KeyS||ji.ArrowDown)&&(oe.throttle=Math.max(za,oe.throttle-t*.7));const i=(ji.KeyA||ji.ArrowLeft?1:0)-(ji.KeyD||ji.ArrowRight?1:0);let o=0;if(Qe.auto=!1,so||i)i&&Kf(),o=so?-ju:i;else if(Qe.tapHead!==null)o=mc(Qe.tapHead),Qe.auto=!0,Qe.tapping===null&&Math.abs(Jf(Qe.tapHead,oe.head))<.03&&(Qe.holdHead=Qe.tapHead,Qe.tapHead=null);else if(Qe.follow){const T=Pb();T===null?(Qe.follow=null,Qe.holdHead=null):(o=T,Qe.auto=!0)}else Qe.holdHead===null&&Math.abs(oe.yawRate)<.03&&(Qe.holdHead=oe.head),Qe.holdHead!==null&&(o=mc(Qe.holdHead));o=Lb(o,t),Math.abs(Qe.avoid)>.06&&!so&&!i&&(Qe.holdHead=null);const r=kn.me.lai;oe.rudder+=(o-oe.rudder)*(1-Math.exp(-t*9*r));const a=oe.throttle>=0?oe.throttle*2.4:oe.throttle*2,l=Gh*kn.me.spd,c=2.4*oe.v*Math.abs(oe.v)/(l*l)+.06*oe.v;oe.v+=(a-c)*t;const h=Math.abs(oe.v),f=Math.min(1,h/2.5)*(oe.v<0?-1:1),u=.42-.16*Qn(6,14,h),g=!so&&!i&&!Qe.auto;oe.yawRate+=(oe.rudder*u*f*r-oe.yawRate)*(1-Math.exp(-t*(g?4.5:3))),oe.head+=oe.yawRate*t,so||(Bm.style.left=50-Math.max(-1,Math.min(1,oe.rudder))*40+"px"),Ib(t),Ql+=t,Dr.material.opacity=Math.max(0,.95-Ql*.45),Dr.scale.setScalar(Vm*(1+Ql*.35)),Fn.set(Math.cos(oe.head),0,-Math.sin(oe.head)),Bf.copy(Fn).multiplyScalar(oe.v),oe.pos.addScaledVector(Fn,oe.v*t);for(const T of ci){const E=T.grp.position.x+T.ox,b=T.grp.position.z+T.oz;for(const y of[9,0,-10]){const I=oe.pos.x+Fn.x*y,U=oe.pos.z+Fn.z*y,k=I-E,G=U-b,O=Math.hypot(k,G),N=T.R+3-O;if(N>0){oe.pos.x+=k/O*N,oe.pos.z+=G/O*N,Math.abs(oe.v)>1&&(jt.shake=Math.min(1,Math.abs(oe.v)/10)),oe.v*=-.25,oe.throttle*=.3;break}}}for(const T of hc)for(const E of[8,0,-9]){const b=oe.pos.x+Fn.x*E,y=oe.pos.z+Fn.z*E,I=T.position.x-b,U=T.position.z-y,k=Math.hypot(I,U);k<3.4&&k>.01&&(T.position.x+=I/k*(3.4-k),T.position.z+=U/k*(3.4-k),oe.v*=.985)}{const T=Hl(8,0),E=Hl(-9,0),b=Hl(0,-2.6),y=Hl(0,2.6),I=1-Math.exp(-t*2.5);Li.y+=((T+E+b+y)/4-Li.y)*I,Li.p+=(Math.atan2(T-E,17)-Li.p)*I,Li.r+=(-Math.atan2(y-b,5.2)-Li.r)*I;const U=Math.max(0,oe.v),k=.075*Qn(1.5,8,U)-.04*Qn(8,16,U),G=Math.max(-.16,Math.min(.16,oe.yawRate*oe.v*.03));sn.position.set(oe.pos.x,Li.y-.05-.12*Qn(2,9,U)+.1*Qn(9,16,U),oe.pos.z),sn.rotation.set(Li.r-G,oe.head,Li.p+k),OS(t,At,Li.r-G),sn.updateMatrixWorld()}const d=Math.max(0,-(Li.p-n0)/Math.max(t,.001))*25;n0=Li.p;const x=oe.pos.x-Fn.x*11,v=oe.pos.z-Fn.z*11;Vh+=t,Vh>.35&&(Vh=0,ia.unshift([x,v]),ia.length>Kl-1&&ia.pop());{const T=co.uniforms.uTrail.value;let E=0,b=x,y=v;T[0].set(x,v,0,0),ia.forEach(([I,U],k)=>{E+=Math.hypot(I-b,U-y),b=I,y=U,T[k+1].set(I,U,E,0)}),co.uniforms.uTrailN.value=ia.length+1}kr.rotation.y+=t*2.4,Cm.update(At,it.night,.5+Ce.storm*.8);{const T=Ua.attributes.position,E=.5+Math.min(1,Math.abs(oe.v)/12);for(let b=0;b<T.count;b++){const y=Xp[b*3],I=Xp[b*3+1],U=-y;T.setZ(b,Math.sin(U*4.2-At*9*E+I*1.5)*.12*U),T.setX(b,y+Math.sin(U*3-At*7)*.02*U)}T.needsUpdate=!0,Ua.computeVertexNormals()}const m=Math.min(1.6,Math.abs(oe.v)/9),p=(T,E)=>{let b=T*t;for(;b>0;)(b>=1||Math.random()<b)&&E(),b-=1};for(const T of[1,-1])p(150*m*(1+d),()=>{const E=6.2+Math.random()*3.2,b=gi(E);Fl(E,.12,T*b*1.02,1+Math.random(),1.2+Math.random()*2.6*m,T*(1.5+Math.random()*3)*m,.6+Math.random()*.5,.3+Math.random()*.35,.35)}),p(70*m,()=>{const E=-9+Math.random()*14,b=gi(E);Fl(E,.05,T*b*1.05,-.5,.1+Math.random()*.3,T*(.4+Math.random()*1.2),1.6+Math.random()*1.4,.45+Math.random()*.5,.15)});if(m>.7)for(const T of[1,-1])p(90*(m-.6)*(1+d*2),()=>{const E=8.4+Math.random()*1.8,b=gi(E);Fl(E,.4,T*b*1.05,2+Math.random()*2,3+Math.random()*4*m,T*(3+Math.random()*4)*m,.7+Math.random()*.5,.18+Math.random()*.25,.6)});p(150*m,()=>{const T=(Math.random()*2-1)*2.6;Fl(Oi-.2,.15,T,-1-Math.random()*2,.6+Math.random()*1.6*m,T*.5+(Math.random()-.5),3.5+Math.random()*3,.6+Math.random()*.8,0)});for(let T=0;T<ys;T++){if(fr[T]>=ac[T]){Gu[T]=0;continue}fr[T]+=t;const E=T*3,b=di(Ni[E],Ni[E+2],At,it.amp)+.04;Ni[E+1]>b?Ki[E+1]-=9.8*t:(Ni[E+1]=b,Ki[E+1]=0,Ki[E]*=.96,Ki[E+2]*=.96),Ni[E]+=Ki[E]*t,Ni[E+1]+=Ki[E+1]*t,Ni[E+2]+=Ki[E+2]*t;const y=fr[T]/ac[T];Gu[T]=Math.min(1,fr[T]*8)*(1-y)*(1-y)*.75,Am[T]=zf[T]*(1+y*1.3)}Io.attributes.position.needsUpdate=Io.attributes.aAlpha.needsUpdate=Io.attributes.aSize.needsUpdate=!0,HS(t,Math.max(0,Math.abs(oe.throttle)));for(const T of hc){const E=T.position.x,b=T.position.z;T.position.y=di(E,b,At,it.amp)-.25,T.rotation.set((di(E,b+1,At,it.amp)-di(E,b-1,At,it.amp))*.35,0,-(di(E+1,b,At,it.amp)-di(E-1,b,At,it.amp))*.35);const y=T.userData,I=Math.sin(At*2.2+y.ph)>.75;y.lm.color.copy(y.base).multiplyScalar(I?1+it.night*6:.25)}for(const T of Fc)T.position.x-oe.pos.x>ls/2?T.position.x-=ls:T.position.x-oe.pos.x<-ls/2&&(T.position.x+=ls),T.position.z-oe.pos.z>ls/2?T.position.z-=ls:T.position.z-oe.pos.z<-ls/2&&(T.position.z+=ls);if(jt.mode===2)Et.position.set(.9,5.7,0),sn.localToWorld(Et.position),Et.quaternion.copy(sn.quaternion).multiply(Ab);else{jt.mode===1?jt.yaw+=t*.12:n-jt.lastDrag>2.5&&(jt.yaw+=(.45-jt.yaw)*(1-Math.exp(-t*.7)));const T=oe.head+Math.PI+jt.yaw;s0.copy(oe.pos).addScaledVector(Fn,4).setY(3),sa.set(Math.cos(T)*Math.cos(jt.pitch),0,-Math.sin(T)*Math.cos(jt.pitch)).multiplyScalar(jt.dist).add(oe.pos),sa.y=Math.max(jt.dist*Math.sin(jt.pitch)+2.5,di(sa.x,sa.z,At,it.amp)+1.2);const E=n-jt.lastDrag<.15;if(Et.position.lerp(sa,1-Math.exp(-t*(E?14:4))),Et.lookAt(s0),Eb){const b=I=>I.d-(I.type==="me"?1e3:0);let y=null;for(const I of kn.foes)!I.dead&&I.d<400&&(!y||b(I)<b(y))&&(y=I);if(y){bn.set(y.pos.x-oe.pos.x,0,y.pos.z-oe.pos.z).normalize();const I=y.type==="me"?2.4:y.type==="vutrang"?1.5:1;Et.position.set(y.pos.x+(-bn.x*15+bn.z*9)*I,3.5*I,y.pos.z+(-bn.z*15-bn.x*9)*I),Et.lookAt(y.pos.x,1.6*I,y.pos.z)}}ma==="truso"&&(Et.position.set(-12,14,40),Et.lookAt(-12,14,-70)),ma==="truso2"&&(Et.position.set(70,9,70),Et.lookAt(-15,10,-60)),ma==="tau"&&(Et.position.set(oe.pos.x+13,4.2,oe.pos.z+17),Et.lookAt(oe.pos.x-1,3,oe.pos.z)),ma==="tau2"&&(Et.position.set(oe.pos.x-16,7,oe.pos.z+12),Et.lookAt(oe.pos.x,3,oe.pos.z))}Pc.position.set(Et.position.x,0,Et.position.z);const S=co.uniforms;S.uTime.value=At,S.uBoat.value.set(oe.pos.x,oe.pos.z),S.uFwd.value.set(Fn.x,Fn.z),S.uSpeed.value=Math.abs(oe.v),mo.getWorldPosition(S.uSpotPos.value),mo.target.getWorldPosition(bn),S.uSpotDir.value.copy(bn).sub(S.uSpotPos.value).normalize(),ho.position.copy(Et.position),Lc.uniforms.uTime.value=At,ds.position.copy(Et.position),zc.position.copy(Et.position),ts.position.copy(sn.position).addScaledVector(da,80),ts.target.position.copy(sn.position),yt("spd").textContent=Math.round(Math.abs(oe.v)*1.944),Rb.style.setProperty("--p",Math.min(1,Math.abs(oe.v)/Gh).toFixed(3));const _=((90-Ei.radToDeg(oe.head))%360+360)%360;if(yt("hd").textContent=`Hướng ${String(Math.round(_)).padStart(3,"0")}° · Ga ${Math.round(oe.throttle*100)}%`,wb.style.top=Hm(oe.throttle)+"px",Ot){const T=Ot,E=T.ctx.currentTime,b=Math.abs(oe.throttle),y=34+b*62+Math.abs(oe.v)*1.6;T.o1.frequency.setTargetAtTime(y,E,.15),T.o2.frequency.setTargetAtTime(y*.502,E,.15),T.lp.frequency.setTargetAtTime(220+b*900,E,.2),T.ng.gain.setTargetAtTime(Math.min(1,Math.abs(oe.v)/Gh)*.35,E,.3),T.master.gain.setTargetAtTime(ps?.16:0,E,.1)}xb(t,n),kn.update(t,n,At),Zf.update(t,At),lS(),lc.uniforms.uScale.value=Mn.domElement.height/(2*Math.tan(Ei.degToRad(Et.fov/2))),Hf.uniforms.uScale.value=lc.uniforms.uScale.value,kc.uniforms.uTime.value=At%10,jt.shake*=Math.exp(-t*3);const D=Et.quaternion.clone(),A=1+jt.shake*12;jt.mode!==2&&(Et.rotateX((Math.sin(At*1.7)*.0018+Math.sin(At*4.3)*7e-4)*A+(Math.random()-.5)*jt.shake*.03),Et.rotateY((Math.sin(At*1.3+1)*.002+Math.sin(At*3.7)*6e-4)*A),Et.rotateZ(Math.sin(At*.9)*.003)),Ws.render(),Et.quaternion.copy(D),i0&&(i0=!1,yt("go").disabled=!1,yt("go").textContent="Bắt đầu lái",ei.get("vao")==="1"&&yt("go").onclick(),ei.get("ket")==="1"&&(Ce.tEnd=Ce.t0+386,Ce.score=650,Ce.checked=7,Ce.caught=3,Dm())),s||requestAnimationFrame(()=>Qf())}const Wm=[],r0={go:"thuyen-go",hang:"tau-hang",toc:"xuong-cao-toc"};function Wh(s,{len:e,h:t,rotY:n=0,yMin:i=0}){const o=new vt;s.rotation.y=Ei.degToRad(n),o.add(s);const r=new vs().setFromObject(o),a=r.getSize(new C),l=e?e/Math.max(a.x,.001):Math.min(2/Math.max(a.x,a.z,.001),t/Math.max(a.y,.001));s.scale.multiplyScalar(l),r.setFromObject(o);const c=r.getCenter(new C);return s.position.x-=c.x,s.position.z-=c.z,s.position.y+=i-r.min.y,o.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),o}(async()=>{let s;try{const t=await fetch("./models/manifest.json",{cache:"no-cache"});if(!t.ok)return;s=(await t.json()).models||{}}catch{return}const e=new w2;for(const[t,n]of Object.entries(s)){let i;try{i=await e.loadAsync("./models/"+n.file)}catch{console.warn("Không nạp được mô hình",t,"— giữ mô hình dựng bằng mã.");continue}const o=i.scene;if(t==="tau-hq")BS.forEach(r=>r.visible=!1),sn.add(Wh(o,{len:fs,rotY:n.rotY,yMin:n.yMin??-1.2}));else if(t.startsWith("nui-da-")){const r=Wh(o,{h:dr,rotY:n.rotY,yMin:-.05});for(const a of Fc)for(const l of a.children)l.userData.model===t&&(l.children.forEach(c=>c.visible=!1),l.add(r.clone()))}else{const r=Object.keys(r0).find(a=>r0[a]===t);if(!r)continue;for(const a of Hi)a.kind===r&&(a.g.children.forEach(l=>{l.userData.lamp||(l.visible=!1)}),a.g.add(Wh(o.clone(),{len:a.L,rotY:n.rotY,yMin:n.yMin??-.75})))}Wm.push(t)}})();window.__g={game:Ce,vessels:Hi,ship:oe,cam:jt,choice:Pn,applyChoice:Hr,CD:kn,pilot:Qe,pickAt:(s,e)=>{const t=new cm;t.setFromCamera(new we(s/innerWidth*2-1,-e/innerHeight*2+1),Et);const n=i=>{for(;i;i=i.parent)if(!i.visible)return!1;return!0};return t.intersectObjects(hn.children,!0).filter(i=>n(i.object)).slice(0,4).map(i=>`${i.object.type}:${i.object.geometry&&i.object.geometry.type}:${i.object.material&&i.object.material.type+"#"+(i.object.material.color?i.object.material.color.getHexString():"")}:${i.distance.toFixed(0)}:${i.object.parent&&i.object.parent.name}:${i.point.x.toFixed(0)},${i.point.y.toFixed(0)},${i.point.z.toFixed(0)}`)}};globalThis.__OHMYGAME_PLAYTEST__={snapshot:()=>({buoi:Pn.t,thoiTiet:Pn.w,started:!!Ce.started,over:!!Ce.over,caught:Ce.caught,checked:Ce.checked,score:Ce.score,speedKn:Math.round(Math.abs(oe.v)*1.944),pos:[Math.round(oe.pos.x),Math.round(oe.pos.z)],models:Wm.slice(),pixelRatio:Mn.getPixelRatio(),ao:vi.enabled,fps:Math.round(Zu),hc:kn.snap(),bn:Zf.snap(),lai:{tap:Qe.tapOn,theo:Qe.follow?Qe.follow.name:"",giu:Qe.holdHead!==null,ne:Math.round(Qe.avoid*100)/100,banhLai:Math.round(oe.rudder*100)/100}}),step:s=>{Ce.perf.acc=-1e9;for(let e=0;e<Math.round(s/33.3);e++)Qf(1/30);Gm.getDelta(),Ce.perf.acc=0,Ce.perf.n=0}};Qf();addEventListener("resize",()=>{Et.aspect=innerWidth/innerHeight,Et.fov=vm(),Et.updateProjectionMatrix(),Mn.setSize(innerWidth,innerHeight),Ws.setSize(innerWidth,innerHeight),Nm.uniforms.uPx.value.set(1/innerWidth,1/innerHeight),kc.uniforms.uPx.value.set(1/innerWidth,1/innerHeight)});
