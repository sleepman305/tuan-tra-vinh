(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yf="170",Og=0,Pd=1,Bg=2,G0=1,W0=2,Os=3,js=0,ei=1,bn=2,ti=0,Bo=1,Ni=2,Ld=3,Id=4,X0=5,rs=100,Hg=101,Vg=102,Gg=103,Wg=104,xa=200,Xg=201,qg=202,$g=203,fu=204,du=205,pu=206,Yg=207,mu=208,jg=209,Kg=210,Zg=211,Jg=212,Qg=213,t1=214,gu=0,vu=1,xu=2,Ur=3,Mu=4,yu=5,_u=6,bu=7,q0=0,e1=1,n1=2,po=0,$0=1,Y0=2,j0=3,_f=4,i1=5,K0=6,Z0=7,Dd="attached",s1="detached",J0=300,zr=301,Fr=302,Su=303,wu=304,Nc=306,Wn=1e3,uo=1001,vc=1002,ni=1003,Q0=1004,Ma=1005,wi=1006,oc=1007,Hs=1008,Ss=1009,tm=1010,em=1011,Fa=1012,bf=1013,Wo=1014,cs=1015,Ui=1016,Sf=1017,wf=1018,Xo=1020,nm=35902,im=1021,sm=1022,Di=1023,om=1024,rm=1025,Er=1026,qo=1027,Tf=1028,Ef=1029,am=1030,Af=1031,Rf=1033,rc=33776,ac=33777,lc=33778,cc=33779,Tu=35840,Eu=35841,Au=35842,Ru=35843,Cu=36196,Pu=37492,Lu=37496,Iu=37808,Du=37809,Nu=37810,Uu=37811,zu=37812,Fu=37813,ku=37814,Ou=37815,Bu=37816,Hu=37817,Vu=37818,Gu=37819,Wu=37820,Xu=37821,hc=36492,qu=36494,$u=36495,lm=36283,Yu=36284,ju=36285,Ku=36286,ka=2300,Oa=2301,ah=2302,Nd=2400,Ud=2401,zd=2402,o1=2500,r1=0,cm=1,Zu=2,a1=3200,l1=3201,Cf=0,c1=1,co="",ke="srgb",gi="srgb-linear",Uc="linear",ln="srgb",Jo=7680,Fd=519,h1=512,u1=513,f1=514,hm=515,d1=516,p1=517,m1=518,g1=519,Ju=35044,Jn=35048,kd="300 es",Vs=2e3,xc=2001;class $r{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Od=1234567;const Ca=Math.PI/180,kr=180/Math.PI;function $i(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function Hn(i,t,e){return Math.max(t,Math.min(e,i))}function Pf(i,t){return(i%t+t)%t}function v1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function x1(i,t,e){return i!==t?(e-i)/(t-i):0}function Pa(i,t,e){return(1-e)*i+e*t}function M1(i,t,e,n){return Pa(i,t,1-Math.exp(-e*n))}function y1(i,t=1){return t-Math.abs(Pf(i,t*2)-t)}function _1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function b1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function S1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function w1(i,t){return i+Math.random()*(t-i)}function T1(i){return i*(.5-Math.random())}function E1(i){i!==void 0&&(Od=i);let t=Od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A1(i){return i*Ca}function R1(i){return i*kr}function C1(i){return(i&i-1)===0&&i!==0}function P1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I1(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),m=o((n-t)/2),p=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function as(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zi={DEG2RAD:Ca,RAD2DEG:kr,generateUUID:$i,clamp:Hn,euclideanModulo:Pf,mapLinear:v1,inverseLerp:x1,lerp:Pa,damp:M1,pingpong:y1,smoothstep:_1,smootherstep:b1,randInt:S1,randFloat:w1,randFloatSpread:T1,seededRandom:E1,degToRad:A1,radToDeg:R1,isPowerOfTwo:C1,ceilPowerOfTwo:P1,floorPowerOfTwo:L1,setQuaternionFromProperEuler:I1,normalize:cn,denormalize:as};class Rt{constructor(t=0,e=0){Rt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class De{constructor(t,e,n,s,o,r,a,l,c){De.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],p=n[8],x=s[0],v=s[3],g=s[6],u=s[1],_=s[4],y=s[7],P=s[2],A=s[5],w=s[8];return o[0]=r*x+a*u+l*P,o[3]=r*v+a*_+l*A,o[6]=r*g+a*y+l*w,o[1]=c*x+h*u+d*P,o[4]=c*v+h*_+d*A,o[7]=c*g+h*y+d*w,o[2]=f*x+m*u+p*P,o[5]=f*v+m*_+p*A,o[8]=f*g+m*y+p*w,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,f=a*l-h*o,m=c*o-r*l,p=e*d+n*f+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/p;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*r)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*o-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(r*e-n*o)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(lh.makeScale(t,e)),this}rotate(t){return this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const lh=new De;function um(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ba(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function D1(){const i=Ba("canvas");return i.style.display="block",i}const Bd={};function ya(i){i in Bd||(Bd[i]=!0,console.warn(i))}function N1(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function U1(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function z1(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ge={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ln&&(i.r=qs(i.r),i.g=qs(i.g),i.b=qs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ln&&(i.r=Ar(i.r),i.g=Ar(i.g),i.b=Ar(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===co?Uc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function qs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Hd=[.64,.33,.3,.6,.15,.06],Vd=[.2126,.7152,.0722],Gd=[.3127,.329],Wd=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xd=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ge.define({[gi]:{primaries:Hd,whitePoint:Gd,transfer:Uc,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:Vd,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:Hd,whitePoint:Gd,transfer:ln,toXYZ:Wd,fromXYZ:Xd,luminanceCoefficients:Vd,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});let Qo;class F1{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qo===void 0&&(Qo=Ba("canvas")),Qo.width=t.width,Qo.height=t.height;const n=Qo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ba("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=qs(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qs(e[n]/255)*255):e[n]=qs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let k1=0;class fm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ch(s[r].image)):o.push(ch(s[r]))}else o=ch(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?F1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let O1=0;class Gn extends $r{constructor(t=Gn.DEFAULT_IMAGE,e=Gn.DEFAULT_MAPPING,n=uo,s=uo,o=wi,r=Hs,a=Di,l=Ss,c=Gn.DEFAULT_ANISOTROPY,h=co){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=$i(),this.name="",this.source=new fm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==J0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wn:t.x=t.x-Math.floor(t.x);break;case uo:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wn:t.y=t.y-Math.floor(t.y);break;case uo:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=J0;Gn.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,n=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],p=l[9],x=l[2],v=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(p+v)<.1&&Math.abs(c+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,y=(m+1)/2,P=(g+1)/2,A=(h+f)/4,w=(d+x)/4,T=(p+v)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=A/n,o=w/n):y>P?y<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(y),n=A/s,o=T/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=w/o,s=T/o),this.set(n,s,o,e),this}let u=Math.sqrt((v-p)*(v-p)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(u)<.001&&(u=1),this.x=(v-p)/u,this.y=(d-x)/u,this.z=(f-h)/u,this.w=Math.acos((c+m+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class B1 extends $r{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new fm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends B1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dm extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class H1 extends Gn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=uo,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=o[r+0],m=o[r+1],p=o[r+2],x=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=p,t[e+3]=x;return}if(d!==x||l!==f||c!==m||h!==p){let v=1-a;const g=l*f+c*m+h*p+d*x,u=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){const P=Math.sqrt(_),A=Math.atan2(P,g*u);v=Math.sin(v*A)/P,a=Math.sin(a*A)/P}const y=a*u;if(l=l*v+f*y,c=c*v+m*y,h=h*v+p*y,d=d*v+x*y,v===1-a){const P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=o[r],f=o[r+1],m=o[r+2],p=o[r+3];return t[e]=a*p+h*d+l*m-c*f,t[e+1]=l*p+h*f+c*d-a*m,t[e+2]=c*p+h*m+a*f-l*d,t[e+3]=h*p-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(o/2),f=l(n/2),m=l(s/2),p=l(o/2);switch(r){case"XYZ":this._x=f*h*d+c*m*p,this._y=c*m*d-f*h*p,this._z=c*h*p+f*m*d,this._w=c*h*d-f*m*p;break;case"YXZ":this._x=f*h*d+c*m*p,this._y=c*m*d-f*h*p,this._z=c*h*p-f*m*d,this._w=c*h*d+f*m*p;break;case"ZXY":this._x=f*h*d-c*m*p,this._y=c*m*d+f*h*p,this._z=c*h*p+f*m*d,this._w=c*h*d-f*m*p;break;case"ZYX":this._x=f*h*d-c*m*p,this._y=c*m*d+f*h*p,this._z=c*h*p-f*m*d,this._w=c*h*d+f*m*p;break;case"YZX":this._x=f*h*d+c*m*p,this._y=c*m*d+f*h*p,this._z=c*h*p-f*m*d,this._w=c*h*d-f*m*p;break;case"XZY":this._x=f*h*d-c*m*p,this._y=c*m*d-f*h*p,this._z=c*h*p+f*m*d,this._w=c*h*d+f*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Hn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hh.copy(this).projectOnVector(t),this.sub(hh)}reflect(t){return this.sub(hh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Hn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hh=new C,qd=new Ri;class ws{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ts.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ts.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ts.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ts):ts.fromBufferAttribute(o,r),ts.applyMatrix4(t.matrixWorld),this.expandByPoint(ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),cl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cl.copy(n.boundingBox)),cl.applyMatrix4(t.matrixWorld),this.union(cl)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ts),ts.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ea),hl.subVectors(this.max,ea),tr.subVectors(t.a,ea),er.subVectors(t.b,ea),nr.subVectors(t.c,ea),Zs.subVectors(er,tr),Js.subVectors(nr,er),Ao.subVectors(tr,nr);let e=[0,-Zs.z,Zs.y,0,-Js.z,Js.y,0,-Ao.z,Ao.y,Zs.z,0,-Zs.x,Js.z,0,-Js.x,Ao.z,0,-Ao.x,-Zs.y,Zs.x,0,-Js.y,Js.x,0,-Ao.y,Ao.x,0];return!uh(e,tr,er,nr,hl)||(e=[1,0,0,0,1,0,0,0,1],!uh(e,tr,er,nr,hl))?!1:(ul.crossVectors(Zs,Js),e=[ul.x,ul.y,ul.z],uh(e,tr,er,nr,hl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Is=[new C,new C,new C,new C,new C,new C,new C,new C],ts=new C,cl=new ws,tr=new C,er=new C,nr=new C,Zs=new C,Js=new C,Ao=new C,ea=new C,hl=new C,ul=new C,Ro=new C;function uh(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ro.fromArray(i,o);const a=s.x*Math.abs(Ro.x)+s.y*Math.abs(Ro.y)+s.z*Math.abs(Ro.z),l=t.dot(Ro),c=e.dot(Ro),h=n.dot(Ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const V1=new ws,na=new C,fh=new C;class Ts{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):V1.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;na.subVectors(t,this.center);const e=na.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(na,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(na.copy(t.center).add(fh)),this.expandByPoint(na.copy(t.center).sub(fh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ds=new C,dh=new C,fl=new C,Qs=new C,ph=new C,dl=new C,mh=new C;class Za{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ds)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ds.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ds.copy(this.origin).addScaledVector(this.direction,e),Ds.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){dh.copy(t).add(e).multiplyScalar(.5),fl.copy(e).sub(t).normalize(),Qs.copy(this.origin).sub(dh);const o=t.distanceTo(e)*.5,r=-this.direction.dot(fl),a=Qs.dot(this.direction),l=-Qs.dot(fl),c=Qs.lengthSq(),h=Math.abs(1-r*r);let d,f,m,p;if(h>0)if(d=r*l-a,f=r*a-l,p=o*h,d>=0)if(f>=-p)if(f<=p){const x=1/h;d*=x,f*=x,m=d*(d+r*f+2*a)+f*(r*d+f+2*l)+c}else f=o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f=-o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-o,-l),o),m=f*(f+2*l)+c):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+f*(f+2*l)+c);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(dh).addScaledVector(fl,f),m}intersectSphere(t,e){Ds.subVectors(t.center,this.origin);const n=Ds.dot(this.direction),s=Ds.dot(Ds)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ds)!==null}intersectTriangle(t,e,n,s,o){ph.subVectors(e,t),dl.subVectors(n,t),mh.crossVectors(ph,dl);let r=this.direction.dot(mh),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Qs.subVectors(this.origin,t);const l=a*this.direction.dot(dl.crossVectors(Qs,dl));if(l<0)return null;const c=a*this.direction.dot(ph.cross(Qs));if(c<0||l+c>r)return null;const h=-a*Qs.dot(mh);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,o,r,a,l,c,h,d,f,m,p,x,v){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,d,f,m,p,x,v)}set(t,e,n,s,o,r,a,l,c,h,d,f,m,p,x,v){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=o,g[5]=r,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=m,g[7]=p,g[11]=x,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ir.setFromMatrixColumn(t,0).length(),o=1/ir.setFromMatrixColumn(t,1).length(),r=1/ir.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*h,m=r*d,p=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+m*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*h,m=l*d,p=c*h,x=c*d;e[0]=f+x*a,e[4]=p*a-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=m*a-p,e[6]=x+f*a,e[10]=r*l}else if(t.order==="ZXY"){const f=l*h,m=l*d,p=c*h,x=c*d;e[0]=f-x*a,e[4]=-r*d,e[8]=p+m*a,e[1]=m+p*a,e[5]=r*h,e[9]=x-f*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const f=r*h,m=r*d,p=a*h,x=a*d;e[0]=l*h,e[4]=p*c-m,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=m*c-p,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,m=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=p*d+m,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+p,e[10]=f-x*d}else if(t.order==="XZY"){const f=r*l,m=r*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=r*h,e[9]=m*d-p,e[2]=p*d-m,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G1,t,W1)}lookAt(t,e,n){const s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),to.crossVectors(n,Li),to.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),to.crossVectors(n,Li)),to.normalize(),pl.crossVectors(Li,to),s[0]=to.x,s[4]=pl.x,s[8]=Li.x,s[1]=to.y,s[5]=pl.y,s[9]=Li.y,s[2]=to.z,s[6]=pl.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],p=n[2],x=n[6],v=n[10],g=n[14],u=n[3],_=n[7],y=n[11],P=n[15],A=s[0],w=s[4],T=s[8],S=s[12],b=s[1],L=s[5],z=s[9],W=s[13],Y=s[2],G=s[6],F=s[10],$=s[14],I=s[3],q=s[7],H=s[11],X=s[15];return o[0]=r*A+a*b+l*Y+c*I,o[4]=r*w+a*L+l*G+c*q,o[8]=r*T+a*z+l*F+c*H,o[12]=r*S+a*W+l*$+c*X,o[1]=h*A+d*b+f*Y+m*I,o[5]=h*w+d*L+f*G+m*q,o[9]=h*T+d*z+f*F+m*H,o[13]=h*S+d*W+f*$+m*X,o[2]=p*A+x*b+v*Y+g*I,o[6]=p*w+x*L+v*G+g*q,o[10]=p*T+x*z+v*F+g*H,o[14]=p*S+x*W+v*$+g*X,o[3]=u*A+_*b+y*Y+P*I,o[7]=u*w+_*L+y*G+P*q,o[11]=u*T+_*z+y*F+P*H,o[15]=u*S+_*W+y*$+P*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],p=t[3],x=t[7],v=t[11],g=t[15];return p*(+o*l*d-s*c*d-o*a*f+n*c*f+s*a*m-n*l*m)+x*(+e*l*m-e*c*f+o*r*f-s*r*m+s*c*h-o*l*h)+v*(+e*c*d-e*a*m-o*r*d+n*r*m+o*a*h-n*c*h)+g*(-s*a*h-e*l*d+e*a*f+s*r*d-n*r*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],p=t[12],x=t[13],v=t[14],g=t[15],u=d*v*c-x*f*c+x*l*m-a*v*m-d*l*g+a*f*g,_=p*f*c-h*v*c-p*l*m+r*v*m+h*l*g-r*f*g,y=h*x*c-p*d*c+p*a*m-r*x*m-h*a*g+r*d*g,P=p*d*l-h*x*l-p*a*f+r*x*f+h*a*v-r*d*v,A=e*u+n*_+s*y+o*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return t[0]=u*w,t[1]=(x*f*o-d*v*o-x*s*m+n*v*m+d*s*g-n*f*g)*w,t[2]=(a*v*o-x*l*o+x*s*c-n*v*c-a*s*g+n*l*g)*w,t[3]=(d*l*o-a*f*o-d*s*c+n*f*c+a*s*m-n*l*m)*w,t[4]=_*w,t[5]=(h*v*o-p*f*o+p*s*m-e*v*m-h*s*g+e*f*g)*w,t[6]=(p*l*o-r*v*o-p*s*c+e*v*c+r*s*g-e*l*g)*w,t[7]=(r*f*o-h*l*o+h*s*c-e*f*c-r*s*m+e*l*m)*w,t[8]=y*w,t[9]=(p*d*o-h*x*o-p*n*m+e*x*m+h*n*g-e*d*g)*w,t[10]=(r*x*o-p*a*o+p*n*c-e*x*c-r*n*g+e*a*g)*w,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*m-e*a*m)*w,t[12]=P*w,t[13]=(h*x*s-p*d*s+p*n*f-e*x*f-h*n*v+e*d*v)*w,t[14]=(p*a*s-r*x*s-p*n*l+e*x*l+r*n*v-e*a*v)*w,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*f+e*a*f)*w,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,f=o*c,m=o*h,p=o*d,x=r*h,v=r*d,g=a*d,u=l*c,_=l*h,y=l*d,P=n.x,A=n.y,w=n.z;return s[0]=(1-(x+g))*P,s[1]=(m+y)*P,s[2]=(p-_)*P,s[3]=0,s[4]=(m-y)*A,s[5]=(1-(f+g))*A,s[6]=(v+u)*A,s[7]=0,s[8]=(p+_)*w,s[9]=(v-u)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ir.set(s[0],s[1],s[2]).length();const r=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],es.copy(this);const c=1/o,h=1/r,d=1/a;return es.elements[0]*=c,es.elements[1]*=c,es.elements[2]*=c,es.elements[4]*=h,es.elements[5]*=h,es.elements[6]*=h,es.elements[8]*=d,es.elements[9]*=d,es.elements[10]*=d,e.setFromRotationMatrix(es),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Vs){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,p;if(a===Vs)m=-(r+o)/(r-o),p=-2*r*o/(r-o);else if(a===xc)m=-r/(r-o),p=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Vs){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(r-o),f=(e+t)*c,m=(n+s)*h;let p,x;if(a===Vs)p=(r+o)*d,x=-2*d;else if(a===xc)p=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ir=new C,es=new xe,G1=new C(0,0,0),W1=new C(1,1,1),to=new C,pl=new C,Li=new C,$d=new xe,Yd=new Ri;class Ki{constructor(t=0,e=0,n=0,s=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Hn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Hn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";class Lf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let X1=0;const jd=new C,sr=new Ri,Ns=new xe,ml=new C,ia=new C,q1=new C,$1=new Ri,Kd=new C(1,0,0),Zd=new C(0,1,0),Jd=new C(0,0,1),Qd={type:"added"},Y1={type:"removed"},or={type:"childadded",child:null},gh={type:"childremoved",child:null};class yn extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new C,e=new Ki,n=new Ri,s=new C(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new De}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(Kd,t)}rotateY(t){return this.rotateOnAxis(Zd,t)}rotateZ(t){return this.rotateOnAxis(Jd,t)}translateOnAxis(t,e){return jd.copy(t).applyQuaternion(this.quaternion),this.position.add(jd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kd,t)}translateY(t){return this.translateOnAxis(Zd,t)}translateZ(t){return this.translateOnAxis(Jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ml.copy(t):ml.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ns.lookAt(ia,ml,this.up):Ns.lookAt(ml,ia,this.up),this.quaternion.setFromRotationMatrix(Ns),s&&(Ns.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Ns),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qd),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Y1),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qd),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,t,q1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,$1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),m=r(t.animations),p=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}yn.DEFAULT_UP=new C(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ns=new C,Us=new C,vh=new C,zs=new C,rr=new C,ar=new C,tp=new C,xh=new C,Mh=new C,yh=new C,_h=new Ze,bh=new Ze,Sh=new Ze;class qi{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ns.subVectors(t,e),s.cross(ns);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ns.subVectors(s,e),Us.subVectors(n,e),vh.subVectors(t,e);const r=ns.dot(ns),a=ns.dot(Us),l=ns.dot(vh),c=Us.dot(Us),h=Us.dot(vh),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,m=(c*l-a*h)*f,p=(r*h-a*l)*f;return o.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,zs.x),l.addScaledVector(r,zs.y),l.addScaledVector(a,zs.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return _h.setScalar(0),bh.setScalar(0),Sh.setScalar(0),_h.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(_h,o.x),r.addScaledVector(bh,o.y),r.addScaledVector(Sh,o.z),r}static isFrontFacing(t,e,n,s){return ns.subVectors(n,e),Us.subVectors(t,e),ns.cross(Us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ns.subVectors(this.c,this.b),Us.subVectors(this.a,this.b),ns.cross(Us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return qi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return qi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return qi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;rr.subVectors(s,n),ar.subVectors(o,n),xh.subVectors(t,n);const l=rr.dot(xh),c=ar.dot(xh);if(l<=0&&c<=0)return e.copy(n);Mh.subVectors(t,s);const h=rr.dot(Mh),d=ar.dot(Mh);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(rr,r);yh.subVectors(t,o);const m=rr.dot(yh),p=ar.dot(yh);if(p>=0&&m<=p)return e.copy(o);const x=m*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(ar,a);const v=h*p-m*d;if(v<=0&&d-h>=0&&m-p>=0)return tp.subVectors(o,s),a=(d-h)/(d-h+(m-p)),e.copy(s).addScaledVector(tp,a);const g=1/(v+x+f);return r=x*g,a=f*g,e.copy(n).addScaledVector(rr,r).addScaledVector(ar,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},eo={h:0,s:0,l:0},gl={h:0,s:0,l:0};function wh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ft{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=Pf(t,1),e=Hn(e,0,1),n=Hn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=wh(r,o,t+1/3),this.g=wh(r,o,t),this.b=wh(r,o,t-1/3)}return Ge.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=pm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qs(t.r),this.g=qs(t.g),this.b=qs(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Ge.fromWorkingColorSpace(oi.copy(this),t),Math.round(Hn(oi.r*255,0,255))*65536+Math.round(Hn(oi.g*255,0,255))*256+Math.round(Hn(oi.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.fromWorkingColorSpace(oi.copy(this),e);const n=oi.r,s=oi.g,o=oi.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.fromWorkingColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=ke){Ge.fromWorkingColorSpace(oi.copy(this),t);const e=oi.r,n=oi.g,s=oi.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(eo),this.setHSL(eo.h+t,eo.s+e,eo.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(eo),t.getHSL(gl);const n=Pa(eo.h,gl.h,e),s=Pa(eo.s,gl.s,e),o=Pa(eo.l,gl.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const oi=new Ft;Ft.NAMES=pm;let j1=0;class Yi extends $r{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=$i(),this.name="",this.blending=Bo,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fu,this.blendDst=du,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bo&&(n.blending=this.blending),this.side!==js&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fu&&(n.blendSrc=this.blendSrc),this.blendDst!==du&&(n.blendDst=this.blendDst),this.blendEquation!==rs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class En extends Yi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=q0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Un=new C,vl=new Rt;class Oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ju,this.updateRanges=[],this.gpuType=cs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vl.fromBufferAttribute(this,e),vl.applyMatrix3(t),this.setXY(e,vl.x,vl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix3(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=as(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=as(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=as(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=as(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),o=cn(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ju&&(t.usage=this.usage),t}}class mm extends Oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gm extends Oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends Oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let K1=0;const Hi=new xe,Th=new yn,lr=new C,Ii=new ws,sa=new ws,$n=new C;class Je extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?gm:mm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new De().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,n){return Hi.makeTranslation(t,e,n),this.applyMatrix4(Hi),this}scale(t,e,n){return Hi.makeScale(t,e,n),this.applyMatrix4(Hi),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new be(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Ii.setFromBufferAttribute(o),this.morphTargetsRelative?($n.addVectors(this.boundingBox.min,Ii.min),this.boundingBox.expandByPoint($n),$n.addVectors(this.boundingBox.max,Ii.max),this.boundingBox.expandByPoint($n)):(this.boundingBox.expandByPoint(Ii.min),this.boundingBox.expandByPoint(Ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Ii.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];sa.setFromBufferAttribute(a),this.morphTargetsRelative?($n.addVectors(Ii.min,sa.min),Ii.expandByPoint($n),$n.addVectors(Ii.max,sa.max),Ii.expandByPoint($n)):(Ii.expandByPoint(sa.min),Ii.expandByPoint(sa.max))}Ii.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)$n.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared($n));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$n.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(t,c),$n.add(lr)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new C,l[T]=new C;const c=new C,h=new C,d=new C,f=new Rt,m=new Rt,p=new Rt,x=new C,v=new C;function g(T,S,b){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),f.fromBufferAttribute(o,T),m.fromBufferAttribute(o,S),p.fromBufferAttribute(o,b),h.sub(c),d.sub(c),m.sub(f),p.sub(f);const L=1/(m.x*p.y-p.x*m.y);isFinite(L)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-m.y).multiplyScalar(L),v.copy(d).multiplyScalar(m.x).addScaledVector(h,-p.x).multiplyScalar(L),a[T].add(x),a[S].add(x),a[b].add(x),l[T].add(v),l[S].add(v),l[b].add(v))}let u=this.groups;u.length===0&&(u=[{start:0,count:t.count}]);for(let T=0,S=u.length;T<S;++T){const b=u[T],L=b.start,z=b.count;for(let W=L,Y=L+z;W<Y;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const _=new C,y=new C,P=new C,A=new C;function w(T){P.fromBufferAttribute(s,T),A.copy(P);const S=a[T];_.copy(S),_.sub(P.multiplyScalar(P.dot(S))).normalize(),y.crossVectors(A,S);const L=y.dot(l[T])<0?-1:1;r.setXYZW(T,_.x,_.y,_.z,L)}for(let T=0,S=u.length;T<S;++T){const b=u[T],L=b.start,z=b.count;for(let W=L,Y=L+z;W<Y;W+=3)w(t.getX(W+0)),w(t.getX(W+1)),w(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new C,o=new C,r=new C,a=new C,l=new C,c=new C,h=new C,d=new C;if(t)for(let f=0,m=t.count;f<m;f+=3){const p=t.getX(f+0),x=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$n.fromBufferAttribute(t,e),$n.normalize(),t.setXYZ(e,$n.x,$n.y,$n.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let m=0,p=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let g=0;g<h;g++)f[p++]=c[m++]}return new Oe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Je,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ep=new xe,Co=new Za,xl=new Ts,np=new C,Ml=new C,yl=new C,_l=new C,Eh=new C,bl=new C,ip=new C,Sl=new C;class ht extends yn{constructor(t=new Je,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){bl.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(Eh.fromBufferAttribute(d,t),r?bl.addScaledVector(Eh,h):bl.addScaledVector(Eh.sub(e),h))}e.add(bl)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(o),Co.copy(t.ray).recast(t.near),!(xl.containsPoint(Co.origin)===!1&&(Co.intersectSphere(xl,np)===null||Co.origin.distanceToSquared(np)>(t.far-t.near)**2))&&(ep.copy(o).invert(),Co.copy(t.ray).applyMatrix4(ep),!(n.boundingBox!==null&&Co.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Co)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const v=f[p],g=r[v.materialIndex],u=Math.max(v.start,m.start),_=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let y=u,P=_;y<P;y+=3){const A=a.getX(y),w=a.getX(y+1),T=a.getX(y+2);s=wl(this,g,t,n,c,h,d,A,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const p=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let v=p,g=x;v<g;v+=3){const u=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);s=wl(this,r,t,n,c,h,d,u,_,y),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,x=f.length;p<x;p++){const v=f[p],g=r[v.materialIndex],u=Math.max(v.start,m.start),_=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let y=u,P=_;y<P;y+=3){const A=y,w=y+1,T=y+2;s=wl(this,g,t,n,c,h,d,A,w,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const p=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let v=p,g=x;v<g;v+=3){const u=v,_=v+1,y=v+2;s=wl(this,r,t,n,c,h,d,u,_,y),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}}function Z1(i,t,e,n,s,o,r,a){let l;if(t.side===ei?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===js,a),l===null)return null;Sl.copy(a),Sl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Sl);return c<e.near||c>e.far?null:{distance:c,point:Sl.clone(),object:i}}function wl(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Ml),i.getVertexPosition(l,yl),i.getVertexPosition(c,_l);const h=Z1(i,t,e,n,Ml,yl,_l,ip);if(h){const d=new C;qi.getBarycoord(ip,Ml,yl,_l,d),s&&(h.uv=qi.getInterpolatedAttribute(s,a,l,c,d,new Rt)),o&&(h.uv1=qi.getInterpolatedAttribute(o,a,l,c,d,new Rt)),r&&(h.normal=qi.getInterpolatedAttribute(r,a,l,c,d,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new C,materialIndex:0};qi.getNormal(Ml,yl,_l,f.normal),h.face=f,h.barycoord=d}return h}class ze extends Je{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let f=0,m=0;p("z","y","x",-1,-1,n,e,t,r,o,0),p("z","y","x",1,-1,n,e,-t,r,o,1),p("x","z","y",1,1,t,n,e,s,r,2),p("x","z","y",1,-1,t,n,-e,s,r,3),p("x","y","z",1,-1,t,e,n,s,o,4),p("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(d,2));function p(x,v,g,u,_,y,P,A,w,T,S){const b=y/w,L=P/T,z=y/2,W=P/2,Y=A/2,G=w+1,F=T+1;let $=0,I=0;const q=new C;for(let H=0;H<F;H++){const X=H*L-W;for(let Z=0;Z<G;Z++){const B=Z*b-z;q[x]=B*u,q[v]=X*_,q[g]=Y,c.push(q.x,q.y,q.z),q[x]=0,q[v]=0,q[g]=A>0?1:-1,h.push(q.x,q.y,q.z),d.push(Z/w),d.push(1-H/T),$+=1}}for(let H=0;H<T;H++)for(let X=0;X<w;X++){const Z=f+X+G*H,B=f+X+G*(H+1),k=f+(X+1)+G*(H+1),Q=f+(X+1)+G*H;l.push(Z,B,Q),l.push(B,k,Q),I+=6}a.addGroup(m,I,S),m+=I,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Or(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function di(i){const t={};for(let e=0;e<i.length;e++){const n=Or(i[e]);for(const s in n)t[s]=n[s]}return t}function J1(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}const ls={clone:Or,merge:di};var Q1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Yi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q1,this.fragmentShader=tv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=J1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class xm extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Vs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const no=new C,sp=new Rt,op=new Rt;class pi extends xm{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){no.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(no.x,no.y).multiplyScalar(-t/no.z),no.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(no.x,no.y).multiplyScalar(-t/no.z)}getViewSize(t,e){return this.getViewBounds(t,sp,op),e.subVectors(op,sp)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ca*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cr=-90,hr=1;class Mm extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pi(cr,hr,t,e);s.layers=this.layers,this.add(s);const o=new pi(cr,hr,t,e);o.layers=this.layers,this.add(o);const r=new pi(cr,hr,t,e);r.layers=this.layers,this.add(r);const a=new pi(cr,hr,t,e);a.layers=this.layers,this.add(a);const l=new pi(cr,hr,t,e);l.layers=this.layers,this.add(l);const c=new pi(cr,hr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Vs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class ym extends Gn{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zr,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class _m extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ym(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:wi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ze(5,5,5),o=new on({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ei,blending:ti});o.uniforms.tEquirect.value=e;const r=new ht(s,o),a=e.minFilter;return e.minFilter===Hs&&(e.minFilter=wi),new Mm(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Ah=new C,ev=new C,nv=new De;class ao{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ah.subVectors(n,e).cross(ev.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ah),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nv.getNormalMatrix(t),s=this.coplanarPoint(Ah).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Po=new Ts,Tl=new C;class If{constructor(t=new ao,e=new ao,n=new ao,s=new ao,o=new ao,r=new ao){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vs){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],p=s[9],x=s[10],v=s[11],g=s[12],u=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-o,f-c,v-m,y-g).normalize(),n[1].setComponents(l+o,f+c,v+m,y+g).normalize(),n[2].setComponents(l+r,f+h,v+p,y+u).normalize(),n[3].setComponents(l-r,f-h,v-p,y-u).normalize(),n[4].setComponents(l-a,f-d,v-x,y-_).normalize(),e===Vs)n[5].setComponents(l+a,f+d,v+x,y+_).normalize();else if(e===xc)n[5].setComponents(a,d,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Po.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Po.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Po)}intersectsSprite(t){return Po.center.set(0,0,0),Po.radius=.7071067811865476,Po.applyMatrix4(t.matrixWorld),this.intersectsSphere(Po)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Tl.x=s.normal.x>0?t.max.x:t.min.x,Tl.y=s.normal.y>0?t.max.y:t.min.y,Tl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Tl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bm(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function iv(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,p)=>m.start-p.start);let f=0;for(let m=1;m<d.length;m++){const p=d[f],x=d[m];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,p=d.length;m<p;m++){const x=d[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ai extends Je{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],p=[],x=[],v=[];for(let g=0;g<h;g++){const u=g*f-r;for(let _=0;_<c;_++){const y=_*d-o;p.push(y,-u,0),x.push(0,0,1),v.push(_/a),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let u=0;u<a;u++){const _=u+c*g,y=u+c*(g+1),P=u+1+c*(g+1),A=u+1+c*g;m.push(_,y,A),m.push(y,P,A)}this.setIndex(m),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ai(t.width,t.height,t.widthSegments,t.heightSegments)}}var sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ov=`#ifdef USE_ALPHAHASH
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
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hv=`#ifdef USE_AOMAP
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
#endif`,uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fv=`#ifdef USE_BATCHING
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
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vv=`#ifdef USE_IRIDESCENCE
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
#endif`,xv=`#ifdef USE_BUMPMAP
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
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ev=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Av=`#define PI 3.141592653589793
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
} // validated`,Rv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cv=`vec3 transformedNormal = objectNormal;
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
#endif`,Pv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kv=`#ifdef USE_ENVMAP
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
#endif`,Ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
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
#endif`,Hv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xv=`#ifdef USE_GRADIENTMAP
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
}`,qv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$v=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jv=`uniform bool receiveShadow;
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
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ex=`PhysicalMaterial material;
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
#endif`,nx=`struct PhysicalMaterial {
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
}`,ix=`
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ax=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ux=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dx=`#if defined( USE_POINTS_UV )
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
#endif`,px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mx=`#ifdef USE_MORPHTARGETS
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
#endif`,yx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,Ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vx=`float getShadowMask() {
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
}`,Gx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qx=`#ifdef USE_SKINNING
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
#endif`,$x=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const i2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s2=`uniform sampler2D t2D;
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
}`,o2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`#include <common>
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
}`,h2=`#if DEPTH_PACKING == 3200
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
}`,u2=`#define DISTANCE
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
}`,f2=`#define DISTANCE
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
}`,d2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m2=`uniform float scale;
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
}`,g2=`uniform vec3 diffuse;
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
}`,v2=`#include <common>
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
}`,x2=`uniform vec3 diffuse;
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
}`,M2=`#define LAMBERT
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
}`,y2=`#define LAMBERT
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
}`,_2=`#define MATCAP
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
}`,b2=`#define MATCAP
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
}`,S2=`#define NORMAL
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
}`,w2=`#define NORMAL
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
}`,T2=`#define PHONG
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
}`,E2=`#define PHONG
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
}`,A2=`#define STANDARD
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
}`,R2=`#define STANDARD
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
}`,C2=`#define TOON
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
}`,P2=`#define TOON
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
}`,L2=`uniform float size;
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
}`,I2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,N2=`uniform vec3 color;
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
}`,U2=`uniform float rotation;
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
}`,z2=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:sv,alphahash_pars_fragment:ov,alphamap_fragment:rv,alphamap_pars_fragment:av,alphatest_fragment:lv,alphatest_pars_fragment:cv,aomap_fragment:hv,aomap_pars_fragment:uv,batching_pars_vertex:fv,batching_vertex:dv,begin_vertex:pv,beginnormal_vertex:mv,bsdfs:gv,iridescence_fragment:vv,bumpmap_pars_fragment:xv,clipping_planes_fragment:Mv,clipping_planes_pars_fragment:yv,clipping_planes_pars_vertex:_v,clipping_planes_vertex:bv,color_fragment:Sv,color_pars_fragment:wv,color_pars_vertex:Tv,color_vertex:Ev,common:Av,cube_uv_reflection_fragment:Rv,defaultnormal_vertex:Cv,displacementmap_pars_vertex:Pv,displacementmap_vertex:Lv,emissivemap_fragment:Iv,emissivemap_pars_fragment:Dv,colorspace_fragment:Nv,colorspace_pars_fragment:Uv,envmap_fragment:zv,envmap_common_pars_fragment:Fv,envmap_pars_fragment:kv,envmap_pars_vertex:Ov,envmap_physical_pars_fragment:Kv,envmap_vertex:Bv,fog_vertex:Hv,fog_pars_vertex:Vv,fog_fragment:Gv,fog_pars_fragment:Wv,gradientmap_pars_fragment:Xv,lightmap_pars_fragment:qv,lights_lambert_fragment:$v,lights_lambert_pars_fragment:Yv,lights_pars_begin:jv,lights_toon_fragment:Zv,lights_toon_pars_fragment:Jv,lights_phong_fragment:Qv,lights_phong_pars_fragment:tx,lights_physical_fragment:ex,lights_physical_pars_fragment:nx,lights_fragment_begin:ix,lights_fragment_maps:sx,lights_fragment_end:ox,logdepthbuf_fragment:rx,logdepthbuf_pars_fragment:ax,logdepthbuf_pars_vertex:lx,logdepthbuf_vertex:cx,map_fragment:hx,map_pars_fragment:ux,map_particle_fragment:fx,map_particle_pars_fragment:dx,metalnessmap_fragment:px,metalnessmap_pars_fragment:mx,morphinstance_vertex:gx,morphcolor_vertex:vx,morphnormal_vertex:xx,morphtarget_pars_vertex:Mx,morphtarget_vertex:yx,normal_fragment_begin:_x,normal_fragment_maps:bx,normal_pars_fragment:Sx,normal_pars_vertex:wx,normal_vertex:Tx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Ax,clearcoat_normal_fragment_maps:Rx,clearcoat_pars_fragment:Cx,iridescence_pars_fragment:Px,opaque_fragment:Lx,packing:Ix,premultiplied_alpha_fragment:Dx,project_vertex:Nx,dithering_fragment:Ux,dithering_pars_fragment:zx,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:kx,shadowmap_pars_fragment:Ox,shadowmap_pars_vertex:Bx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Vx,skinbase_vertex:Gx,skinning_pars_vertex:Wx,skinning_vertex:Xx,skinnormal_vertex:qx,specularmap_fragment:$x,specularmap_pars_fragment:Yx,tonemapping_fragment:jx,tonemapping_pars_fragment:Kx,transmission_fragment:Zx,transmission_pars_fragment:Jx,uv_pars_fragment:Qx,uv_pars_vertex:t2,uv_vertex:e2,worldpos_vertex:n2,background_vert:i2,background_frag:s2,backgroundCube_vert:o2,backgroundCube_frag:r2,cube_vert:a2,cube_frag:l2,depth_vert:c2,depth_frag:h2,distanceRGBA_vert:u2,distanceRGBA_frag:f2,equirect_vert:d2,equirect_frag:p2,linedashed_vert:m2,linedashed_frag:g2,meshbasic_vert:v2,meshbasic_frag:x2,meshlambert_vert:M2,meshlambert_frag:y2,meshmatcap_vert:_2,meshmatcap_frag:b2,meshnormal_vert:S2,meshnormal_frag:w2,meshphong_vert:T2,meshphong_frag:E2,meshphysical_vert:A2,meshphysical_frag:R2,meshtoon_vert:C2,meshtoon_frag:P2,points_vert:L2,points_frag:I2,shadow_vert:D2,shadow_frag:N2,sprite_vert:U2,sprite_frag:z2},Zt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},xs={basic:{uniforms:di([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:di([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:di([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:di([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:di([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:di([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:di([Zt.points,Zt.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:di([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:di([Zt.common,Zt.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:di([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:di([Zt.sprite,Zt.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:di([Zt.common,Zt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:di([Zt.lights,Zt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};xs.physical={uniforms:di([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const El={r:0,b:0,g:0},Lo=new Ki,F2=new xe;function k2(i,t,e,n,s,o,r){const a=new Ft(0);let l=o===!0?0:1,c,h,d=null,f=0,m=null;function p(u){let _=u.isScene===!0?u.background:null;return _&&_.isTexture&&(_=(u.backgroundBlurriness>0?e:t).get(_)),_}function x(u){let _=!1;const y=p(u);y===null?g(a,l):y&&y.isColor&&(g(y,1),_=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(u,_){const y=p(_);y&&(y.isCubeTexture||y.mapping===Nc)?(h===void 0&&(h=new ht(new ze(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Or(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Lo.copy(_.backgroundRotation),Lo.x*=-1,Lo.y*=-1,Lo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Lo.y*=-1,Lo.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F2.makeRotationFromEuler(Lo)),h.material.toneMapped=Ge.getTransfer(y.colorSpace)!==ln,(d!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),u.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ht(new ai(2,2),new on({name:"BackgroundMaterial",uniforms:Or(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(y.colorSpace)!==ln,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||f!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=y,f=y.version,m=i.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null))}function g(u,_){u.getRGB(El,vm(i)),n.buffers.color.setClear(El.r,El.g,El.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(u,_=1){a.set(u),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(u){l=u,g(a,l)},render:x,addToRenderList:v}}function O2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(b,L,z,W,Y){let G=!1;const F=d(W,z,L);o!==F&&(o=F,c(o.object)),G=m(b,W,z,Y),G&&p(b,W,z,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,y(b,L,z,W),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,L,z){const W=z.wireframe===!0;let Y=n[b.id];Y===void 0&&(Y={},n[b.id]=Y);let G=Y[L.id];G===void 0&&(G={},Y[L.id]=G);let F=G[W];return F===void 0&&(F=f(l()),G[W]=F),F}function f(b){const L=[],z=[],W=[];for(let Y=0;Y<e;Y++)L[Y]=0,z[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:W,object:b,attributes:{},index:null}}function m(b,L,z,W){const Y=o.attributes,G=L.attributes;let F=0;const $=z.getAttributes();for(const I in $)if($[I].location>=0){const H=Y[I];let X=G[I];if(X===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),H===void 0||H.attribute!==X||X&&H.data!==X.data)return!0;F++}return o.attributesNum!==F||o.index!==W}function p(b,L,z,W){const Y={},G=L.attributes;let F=0;const $=z.getAttributes();for(const I in $)if($[I].location>=0){let H=G[I];H===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(H=b.instanceColor));const X={};X.attribute=H,H&&H.data&&(X.data=H.data),Y[I]=X,F++}o.attributes=Y,o.attributesNum=F,o.index=W}function x(){const b=o.newAttributes;for(let L=0,z=b.length;L<z;L++)b[L]=0}function v(b){g(b,0)}function g(b,L){const z=o.newAttributes,W=o.enabledAttributes,Y=o.attributeDivisors;z[b]=1,W[b]===0&&(i.enableVertexAttribArray(b),W[b]=1),Y[b]!==L&&(i.vertexAttribDivisor(b,L),Y[b]=L)}function u(){const b=o.newAttributes,L=o.enabledAttributes;for(let z=0,W=L.length;z<W;z++)L[z]!==b[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function _(b,L,z,W,Y,G,F){F===!0?i.vertexAttribIPointer(b,L,z,Y,G):i.vertexAttribPointer(b,L,z,W,Y,G)}function y(b,L,z,W){x();const Y=W.attributes,G=z.getAttributes(),F=L.defaultAttributeValues;for(const $ in G){const I=G[$];if(I.location>=0){let q=Y[$];if(q===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){const H=q.normalized,X=q.itemSize,Z=t.get(q);if(Z===void 0)continue;const B=Z.buffer,k=Z.type,Q=Z.bytesPerElement,ct=k===i.INT||k===i.UNSIGNED_INT||q.gpuType===bf;if(q.isInterleavedBufferAttribute){const j=q.data,K=j.stride,bt=q.offset;if(j.isInstancedInterleavedBuffer){for(let Tt=0;Tt<I.locationSize;Tt++)g(I.location+Tt,j.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Tt=0;Tt<I.locationSize;Tt++)v(I.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,B);for(let Tt=0;Tt<I.locationSize;Tt++)_(I.location+Tt,X/I.locationSize,k,H,K*Q,(bt+X/I.locationSize*Tt)*Q,ct)}else{if(q.isInstancedBufferAttribute){for(let j=0;j<I.locationSize;j++)g(I.location+j,q.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let j=0;j<I.locationSize;j++)v(I.location+j);i.bindBuffer(i.ARRAY_BUFFER,B);for(let j=0;j<I.locationSize;j++)_(I.location+j,X/I.locationSize,k,H,X*Q,X/I.locationSize*j*Q,ct)}}else if(F!==void 0){const H=F[$];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(I.location,H);break;case 3:i.vertexAttrib3fv(I.location,H);break;case 4:i.vertexAttrib4fv(I.location,H);break;default:i.vertexAttrib1fv(I.location,H)}}}}u()}function P(){T();for(const b in n){const L=n[b];for(const z in L){const W=L[z];for(const Y in W)h(W[Y].object),delete W[Y];delete L[z]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;const L=n[b.id];for(const z in L){const W=L[z];for(const Y in W)h(W[Y].object),delete W[Y];delete L[z]}delete n[b.id]}function w(b){for(const L in n){const z=n[L];if(z[b.id]===void 0)continue;const W=z[b.id];for(const Y in W)h(W[Y].object),delete W[Y];delete z[b.id]}}function T(){S(),r=!0,o!==s&&(o=s,c(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:v,disableUnusedAttributes:u}}function B2(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let p=0;p<d;p++)m+=h[p];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<c.length;p++)r(c[p],h[p],f[p]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x]*f[x];e.update(p,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function H2(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(w){return!(w!==Di&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const T=w===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ss&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==cs&&!T)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),u=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=p>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:u,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:A}}function V2(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ao,a=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const p=d.clippingPlanes,x=d.clipIntersection,v=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||o&&!v)o?h(null):c();else{const u=o?0:n,_=u*4;let y=g.clippingState||null;l.value=y,y=h(p,f,_,m);for(let P=0;P!==_;++P)y[P]=e[P];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=u}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,p){const x=d!==null?d.length:0;let v=null;if(x!==0){if(v=l.value,p!==!0||v===null){const g=m+x*4,u=f.matrixWorldInverse;a.getNormalMatrix(u),(v===null||v.length<g)&&(v=new Float32Array(g));for(let _=0,y=m;_!==x;++_,y+=4)r.copy(d[_]).applyMatrix4(u,a),r.normal.toArray(v,y),v[y+3]=r.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,v}}function G2(i){let t=new WeakMap;function e(r,a){return a===Su?r.mapping=zr:a===wu&&(r.mapping=Fr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Su||a===wu)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new _m(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class zc extends xm{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const yr=4,rp=[.125,.215,.35,.446,.526,.582],ko=20,Rh=new zc,ap=new Ft;let Ch=null,Ph=0,Lh=0,Ih=!1;const Uo=(1+Math.sqrt(5))/2,ur=1/Uo,lp=[new C(-Uo,ur,0),new C(Uo,ur,0),new C(-ur,0,Uo),new C(ur,0,Uo),new C(0,Uo,-ur),new C(0,Uo,ur),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class Qu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ch,Ph,Lh),this._renderer.xr.enabled=Ih,t.scissorTest=!1,Al(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ch=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:Ui,format:Di,colorSpace:gi,depthBuffer:!1},s=cp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W2(o)),this._blurMaterial=X2(o,t,e)}return s}_compileMaterial(t){const e=new ht(this._lodPlanes[0],t);this._renderer.compile(e,Rh)}_sceneToCubeUV(t,e,n,s){const a=new pi(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(ap),h.toneMapping=po,h.autoClear=!1;const m=new En({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),p=new ht(new ze,m);let x=!1;const v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,x=!0):(m.color.copy(ap),x=!0);for(let g=0;g<6;g++){const u=g%3;u===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):u===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const _=this._cubeSize;Al(s,u*_,g>2?_:0,_,_),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=v}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zr||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=up()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new ht(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Al(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Rh)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=lp[(s-o-1)%lp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new ht(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,p=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*ko-1),x=o/p,v=isFinite(o)?1+Math.floor(h*x):ko;v>ko&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ko}`);const g=[];let u=0;for(let w=0;w<ko;++w){const T=w/x,S=Math.exp(-T*T/2);g.push(S),w===0?u+=S:w<v&&(u+=2*S)}for(let w=0;w<g.length;w++)g[w]=g[w]/u;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=g,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-n;const y=this._sizeLods[s],P=3*y*(s>_-yr?s-_+yr:0),A=4*(this._cubeSize-y);Al(e,P,A,3*y,2*y),l.setRenderTarget(e),l.render(d,Rh)}}function W2(i){const t=[],e=[],n=[];let s=i;const o=i-yr+1+rp.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-yr?l=rp[r-i+yr-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,p=6,x=3,v=2,g=1,u=new Float32Array(x*p*m),_=new Float32Array(v*p*m),y=new Float32Array(g*p*m);for(let A=0;A<m;A++){const w=A%3*2/3-1,T=A>2?0:-1,S=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];u.set(S,x*p*A),_.set(f,v*p*A);const b=[A,A,A,A,A,A];y.set(b,g*p*A)}const P=new Je;P.setAttribute("position",new Oe(u,x)),P.setAttribute("uv",new Oe(_,v)),P.setAttribute("faceIndex",new Oe(y,g)),t.push(P),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cp(i,t,e){const n=new Ti(i,t,e);return n.texture.mapping=Nc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Al(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function X2(i,t,e){const n=new Float32Array(ko),s=new C(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ko,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Df(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function hp(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function up(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Df(){return`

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
	`}function q2(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Su||l===wu,h=l===zr||l===Fr;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qu(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Qu(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function $2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ya("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y2(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const p in f.attributes)t.remove(f.attributes[p]);for(const p in f.morphAttributes){const x=f.morphAttributes[p];for(let v=0,g=x.length;v<g;v++)t.remove(x[v])}f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(t.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const p in m){const x=m[p];for(let v=0,g=x.length;v<g;v++)t.update(x[v],i.ARRAY_BUFFER)}}function c(d){const f=[],m=d.index,p=d.attributes.position;let x=0;if(m!==null){const u=m.array;x=m.version;for(let _=0,y=u.length;_<y;_+=3){const P=u[_+0],A=u[_+1],w=u[_+2];f.push(P,A,A,w,w,P)}}else if(p!==void 0){const u=p.array;x=p.version;for(let _=0,y=u.length/3-1;_<y;_+=3){const P=_+0,A=_+1,w=_+2;f.push(P,A,A,w,w,P)}}else return;const v=new(um(f)?gm:mm)(f,1);v.version=x;const g=o.get(d);g&&t.remove(g),o.set(d,v)}function h(d){const f=o.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function j2(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function l(f,m){i.drawElements(n,m,o,f*r),e.update(m,n,1)}function c(f,m,p){p!==0&&(i.drawElementsInstanced(n,m,o,f*r,p),e.update(m,n,p))}function h(f,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,p);let v=0;for(let g=0;g<p;g++)v+=m[g];e.update(v,n,1)}function d(f,m,p,x){if(p===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<f.length;g++)c(f[g]/r,m[g],x[g]);else{v.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,x,0,p);let g=0;for(let u=0;u<p;u++)g+=m[u]*x[u];e.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function K2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z2(i,t,e){const n=new WeakMap,s=new Ze;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],u=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const A=new Float32Array(y*P*4*d),w=new dm(A,y,P,d);w.type=cs,w.needsUpdate=!0;const T=_*4;for(let b=0;b<d;b++){const L=v[b],z=g[b],W=u[b],Y=y*P*4*b;for(let G=0;G<L.count;G++){const F=G*T;m===!0&&(s.fromBufferAttribute(L,G),A[Y+F+0]=s.x,A[Y+F+1]=s.y,A[Y+F+2]=s.z,A[Y+F+3]=0),p===!0&&(s.fromBufferAttribute(z,G),A[Y+F+4]=s.x,A[Y+F+5]=s.y,A[Y+F+6]=s.z,A[Y+F+7]=0),x===!0&&(s.fromBufferAttribute(W,G),A[Y+F+8]=s.x,A[Y+F+9]=s.y,A[Y+F+10]=s.z,A[Y+F+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new Rt(y,P)},n.set(a,f),a.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];const p=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function J2(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Nf extends Gn{constructor(t,e,n,s,o,r,a,l,c,h=Er){if(h!==Er&&h!==qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Er&&(n=Wo),n===void 0&&h===qo&&(n=Xo),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ni,this.minFilter=l!==void 0?l:ni,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Sm=new Gn,fp=new Nf(1,1),wm=new dm,Tm=new H1,Em=new ym,dp=[],pp=[],mp=new Float32Array(16),gp=new Float32Array(9),vp=new Float32Array(4);function Yr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=dp[s];if(o===void 0&&(o=new Float32Array(s),dp[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fc(i,t){let e=pp[t];e===void 0&&(e=new Int32Array(t),pp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Q2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function tM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;i.uniform2fv(this.addr,t),qn(e,t)}}function eM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xn(e,t))return;i.uniform3fv(this.addr,t),qn(e,t)}}function nM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;i.uniform4fv(this.addr,t),qn(e,t)}}function iM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,n))return;vp.set(n),i.uniformMatrix2fv(this.addr,!1,vp),qn(e,n)}}function sM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,n))return;gp.set(n),i.uniformMatrix3fv(this.addr,!1,gp),qn(e,n)}}function oM(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qn(e,t)}else{if(Xn(e,n))return;mp.set(n),i.uniformMatrix4fv(this.addr,!1,mp),qn(e,n)}}function rM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function aM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;i.uniform2iv(this.addr,t),qn(e,t)}}function lM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xn(e,t))return;i.uniform3iv(this.addr,t),qn(e,t)}}function cM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;i.uniform4iv(this.addr,t),qn(e,t)}}function hM(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function uM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xn(e,t))return;i.uniform2uiv(this.addr,t),qn(e,t)}}function fM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xn(e,t))return;i.uniform3uiv(this.addr,t),qn(e,t)}}function dM(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xn(e,t))return;i.uniform4uiv(this.addr,t),qn(e,t)}}function pM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(fp.compareFunction=hm,o=fp):o=Sm,e.setTexture2D(t||o,s)}function mM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tm,s)}function gM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Em,s)}function vM(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wm,s)}function xM(i){switch(i){case 5126:return Q2;case 35664:return tM;case 35665:return eM;case 35666:return nM;case 35674:return iM;case 35675:return sM;case 35676:return oM;case 5124:case 35670:return rM;case 35667:case 35671:return aM;case 35668:case 35672:return lM;case 35669:case 35673:return cM;case 5125:return hM;case 36294:return uM;case 36295:return fM;case 36296:return dM;case 35678:case 36198:case 36298:case 36306:case 35682:return pM;case 35679:case 36299:case 36307:return mM;case 35680:case 36300:case 36308:case 36293:return gM;case 36289:case 36303:case 36311:case 36292:return vM}}function MM(i,t){i.uniform1fv(this.addr,t)}function yM(i,t){const e=Yr(t,this.size,2);i.uniform2fv(this.addr,e)}function _M(i,t){const e=Yr(t,this.size,3);i.uniform3fv(this.addr,e)}function bM(i,t){const e=Yr(t,this.size,4);i.uniform4fv(this.addr,e)}function SM(i,t){const e=Yr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function wM(i,t){const e=Yr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function TM(i,t){const e=Yr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function EM(i,t){i.uniform1iv(this.addr,t)}function AM(i,t){i.uniform2iv(this.addr,t)}function RM(i,t){i.uniform3iv(this.addr,t)}function CM(i,t){i.uniform4iv(this.addr,t)}function PM(i,t){i.uniform1uiv(this.addr,t)}function LM(i,t){i.uniform2uiv(this.addr,t)}function IM(i,t){i.uniform3uiv(this.addr,t)}function DM(i,t){i.uniform4uiv(this.addr,t)}function NM(i,t,e){const n=this.cache,s=t.length,o=Fc(e,s);Xn(n,o)||(i.uniform1iv(this.addr,o),qn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Sm,o[r])}function UM(i,t,e){const n=this.cache,s=t.length,o=Fc(e,s);Xn(n,o)||(i.uniform1iv(this.addr,o),qn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Tm,o[r])}function zM(i,t,e){const n=this.cache,s=t.length,o=Fc(e,s);Xn(n,o)||(i.uniform1iv(this.addr,o),qn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Em,o[r])}function FM(i,t,e){const n=this.cache,s=t.length,o=Fc(e,s);Xn(n,o)||(i.uniform1iv(this.addr,o),qn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||wm,o[r])}function kM(i){switch(i){case 5126:return MM;case 35664:return yM;case 35665:return _M;case 35666:return bM;case 35674:return SM;case 35675:return wM;case 35676:return TM;case 5124:case 35670:return EM;case 35667:case 35671:return AM;case 35668:case 35672:return RM;case 35669:case 35673:return CM;case 5125:return PM;case 36294:return LM;case 36295:return IM;case 36296:return DM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return UM;case 35680:case 36300:case 36308:case 36293:return zM;case 36289:case 36303:case 36311:case 36292:return FM}}class OM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xM(e.type)}}class BM{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kM(e.type)}}class HM{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Dh=/(\w+)(\])?(\[|\.)?/g;function xp(i,t){i.seq.push(t),i.map[t.id]=t}function VM(i,t,e){const n=i.name,s=n.length;for(Dh.lastIndex=0;;){const o=Dh.exec(n),r=Dh.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){xp(e,c===void 0?new OM(a,i,t):new BM(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new HM(a),xp(e,d)),e=d}}}class uc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);VM(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Mp(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const GM=37297;let WM=0;function XM(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const yp=new De;function qM(i){Ge._getMatrix(yp,Ge.workingColorSpace,i);const t=`mat3( ${yp.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Uc:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _p(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+XM(i.getShaderSource(t),r)}else return s}function $M(i,t){const e=qM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function YM(i,t){let e;switch(t){case $0:e="Linear";break;case Y0:e="Reinhard";break;case j0:e="Cineon";break;case _f:e="ACESFilmic";break;case K0:e="AgX";break;case Z0:e="Neutral";break;case i1:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Rl=new C;function jM(){Ge.getLuminanceCoefficients(Rl);const i=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function ZM(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function JM(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function _a(i){return i!==""}function bp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Sp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const QM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(QM,ey)}const ty=new Map;function ey(i,t){let e=Ne[t];if(e===void 0){const n=ty.get(t);if(n!==void 0)e=Ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tf(e)}const ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wp(i){return i.replace(ny,iy)}function iy(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Tp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function sy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===G0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===W0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Os&&(t="SHADOWMAP_TYPE_VSM"),t}function oy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zr:case Fr:t="ENVMAP_TYPE_CUBE";break;case Nc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ry(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fr:t="ENVMAP_MODE_REFRACTION";break}return t}function ay(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case q0:t="ENVMAP_BLENDING_MULTIPLY";break;case e1:t="ENVMAP_BLENDING_MIX";break;case n1:t="ENVMAP_BLENDING_ADD";break}return t}function ly(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function cy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=sy(e),c=oy(e),h=ry(e),d=ay(e),f=ly(e),m=KM(e),p=ZM(o),x=s.createProgram();let v,g,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_a).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(_a).join(`
`),g.length>0&&(g+=`
`)):(v=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),g=[Tp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==po?"#define TONE_MAPPING":"",e.toneMapping!==po?Ne.tonemapping_pars_fragment:"",e.toneMapping!==po?YM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,$M("linearToOutputTexel",e.outputColorSpace),jM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_a).join(`
`)),r=tf(r),r=bp(r,e),r=Sp(r,e),a=tf(a),a=bp(a,e),a=Sp(a,e),r=wp(r),a=wp(a),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=u+v+r,y=u+g+a,P=Mp(s,s.VERTEX_SHADER,_),A=Mp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,P),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(L){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),W=s.getShaderInfoLog(P).trim(),Y=s.getShaderInfoLog(A).trim();let G=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,P,A);else{const $=_p(s,P,"vertex"),I=_p(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+$+`
`+I)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(W===""||Y==="")&&(F=!1);F&&(L.diagnostics={runnable:G,programLog:z,vertexShader:{log:W,prefix:v},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(P),s.deleteShader(A),T=new uc(s,x),S=JM(s,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,GM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=WM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=P,this.fragmentShader=A,this}let hy=0;class uy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new fy(t),e.set(t,n)),n}}class fy{constructor(t){this.id=hy++,this.code=t,this.usedTimes=0}}function dy(i,t,e,n,s,o,r){const a=new Lf,l=new uy,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function v(S,b,L,z,W){const Y=z.fog,G=W.geometry,F=S.isMeshStandardMaterial?z.environment:null,$=(S.isMeshStandardMaterial?e:t).get(S.envMap||F),I=$&&$.mapping===Nc?$.image.height:null,q=p[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const H=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,X=H!==void 0?H.length:0;let Z=0;G.morphAttributes.position!==void 0&&(Z=1),G.morphAttributes.normal!==void 0&&(Z=2),G.morphAttributes.color!==void 0&&(Z=3);let B,k,Q,ct;if(q){const St=xs[q];B=St.vertexShader,k=St.fragmentShader}else B=S.vertexShader,k=S.fragmentShader,l.update(S),Q=l.getVertexShaderID(S),ct=l.getFragmentShaderID(S);const j=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),bt=W.isInstancedMesh===!0,Tt=W.isBatchedMesh===!0,Wt=!!S.map,Mt=!!S.matcap,nt=!!$,R=!!S.aoMap,ft=!!S.lightMap,at=!!S.bumpMap,lt=!!S.normalMap,dt=!!S.displacementMap,Ut=!!S.emissiveMap,_t=!!S.metalnessMap,N=!!S.roughnessMap,E=S.anisotropy>0,tt=S.clearcoat>0,pt=S.dispersion>0,mt=S.iridescence>0,vt=S.sheen>0,Nt=S.transmission>0,Pt=E&&!!S.anisotropyMap,zt=tt&&!!S.clearcoatMap,ae=tt&&!!S.clearcoatNormalMap,It=tt&&!!S.clearcoatRoughnessMap,Ht=mt&&!!S.iridescenceMap,Bt=mt&&!!S.iridescenceThicknessMap,ne=vt&&!!S.sheenColorMap,te=vt&&!!S.sheenRoughnessMap,_e=!!S.specularMap,ye=!!S.specularColorMap,Pe=!!S.specularIntensityMap,J=Nt&&!!S.transmissionMap,Gt=Nt&&!!S.thicknessMap,yt=!!S.gradientMap,Lt=!!S.alphaMap,Kt=S.alphaTest>0,Yt=!!S.alphaHash,et=!!S.extensions;let wt=po;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(wt=i.toneMapping);const Xt={shaderID:q,shaderType:S.type,shaderName:S.name,vertexShader:B,fragmentShader:k,defines:S.defines,customVertexShaderID:Q,customFragmentShaderID:ct,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:Tt,batchingColor:Tt&&W._colorsTexture!==null,instancing:bt,instancingColor:bt&&W.instanceColor!==null,instancingMorph:bt&&W.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:gi,alphaToCoverage:!!S.alphaToCoverage,map:Wt,matcap:Mt,envMap:nt,envMapMode:nt&&$.mapping,envMapCubeUVHeight:I,aoMap:R,lightMap:ft,bumpMap:at,normalMap:lt,displacementMap:f&&dt,emissiveMap:Ut,normalMapObjectSpace:lt&&S.normalMapType===c1,normalMapTangentSpace:lt&&S.normalMapType===Cf,metalnessMap:_t,roughnessMap:N,anisotropy:E,anisotropyMap:Pt,clearcoat:tt,clearcoatMap:zt,clearcoatNormalMap:ae,clearcoatRoughnessMap:It,dispersion:pt,iridescence:mt,iridescenceMap:Ht,iridescenceThicknessMap:Bt,sheen:vt,sheenColorMap:ne,sheenRoughnessMap:te,specularMap:_e,specularColorMap:ye,specularIntensityMap:Pe,transmission:Nt,transmissionMap:J,thicknessMap:Gt,gradientMap:yt,opaque:S.transparent===!1&&S.blending===Bo&&S.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Kt,alphaHash:Yt,combine:S.combine,mapUv:Wt&&x(S.map.channel),aoMapUv:R&&x(S.aoMap.channel),lightMapUv:ft&&x(S.lightMap.channel),bumpMapUv:at&&x(S.bumpMap.channel),normalMapUv:lt&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:Ut&&x(S.emissiveMap.channel),metalnessMapUv:_t&&x(S.metalnessMap.channel),roughnessMapUv:N&&x(S.roughnessMap.channel),anisotropyMapUv:Pt&&x(S.anisotropyMap.channel),clearcoatMapUv:zt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Ht&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:te&&x(S.sheenRoughnessMap.channel),specularMapUv:_e&&x(S.specularMap.channel),specularColorMapUv:ye&&x(S.specularColorMap.channel),specularIntensityMapUv:Pe&&x(S.specularIntensityMap.channel),transmissionMapUv:J&&x(S.transmissionMap.channel),thicknessMapUv:Gt&&x(S.thicknessMap.channel),alphaMapUv:Lt&&x(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(lt||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!G.attributes.uv&&(Wt||Lt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:K,skinning:W.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Z,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Wt&&S.map.isVideoTexture===!0&&Ge.getTransfer(S.map.colorSpace)===ln,decodeVideoTextureEmissive:Ut&&S.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(S.emissiveMap.colorSpace)===ln,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bn,flipSided:S.side===ei,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:et&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function g(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(u(b,S),_(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function u(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const b=p[S.type];let L;if(b){const z=xs[b];L=ls.clone(z.uniforms)}else L=S.uniforms;return L}function P(S,b){let L;for(let z=0,W=h.length;z<W;z++){const Y=h[z];if(Y.cacheKey===b){L=Y,++L.usedTimes;break}}return L===void 0&&(L=new cy(i,b,S,o),h.push(L)),L}function A(S){if(--S.usedTimes===0){const b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:y,acquireProgram:P,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:T}}function py(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function my(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ap(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,m,p,x,v){let g=i[t];return g===void 0?(g={id:d.id,object:d,geometry:f,material:m,groupOrder:p,renderOrder:d.renderOrder,z:x,group:v},i[t]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=m,g.groupOrder=p,g.renderOrder=d.renderOrder,g.z=x,g.group=v),t++,g}function a(d,f,m,p,x,v){const g=r(d,f,m,p,x,v);m.transmission>0?n.push(g):m.transparent===!0?s.push(g):e.push(g)}function l(d,f,m,p,x,v){const g=r(d,f,m,p,x,v);m.transmission>0?n.unshift(g):m.transparent===!0?s.unshift(g):e.unshift(g)}function c(d,f){e.length>1&&e.sort(d||my),n.length>1&&n.sort(f||Ep),s.length>1&&s.sort(f||Ep)}function h(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function gy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ap,i.set(n,[r])):s>=o.length?(r=new Ap,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function vy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Ft};break;case"SpotLight":e={position:new C,direction:new C,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function xy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let My=0;function yy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _y(i){const t=new vy,e=xy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);const s=new C,o=new xe,r=new xe;function a(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,p=0,x=0,v=0,g=0,u=0,_=0,y=0,P=0,A=0,w=0;c.sort(yy);for(let S=0,b=c.length;S<b;S++){const L=c[S],z=L.color,W=L.intensity,Y=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*W,d+=z.g*W,f+=z.b*W;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],W);w++}else if(L.isDirectionalLight){const F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const $=L.shadow,I=e.get(L);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,n.directionalShadow[m]=I,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=L.shadow.matrix,u++}n.directional[m]=F,m++}else if(L.isSpotLight){const F=t.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(z).multiplyScalar(W),F.distance=Y,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[x]=F;const $=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,$.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[x]=$.matrix,L.castShadow){const I=e.get(L);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,n.spotShadow[x]=I,n.spotShadowMap[x]=G,y++}x++}else if(L.isRectAreaLight){const F=t.get(L);F.color.copy(z).multiplyScalar(W),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[v]=F,v++}else if(L.isPointLight){const F=t.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){const $=L.shadow,I=e.get(L);I.shadowIntensity=$.intensity,I.shadowBias=$.bias,I.shadowNormalBias=$.normalBias,I.shadowRadius=$.radius,I.shadowMapSize=$.mapSize,I.shadowCameraNear=$.camera.near,I.shadowCameraFar=$.camera.far,n.pointShadow[p]=I,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=L.shadow.matrix,_++}n.point[p]=F,p++}else if(L.isHemisphereLight){const F=t.get(L);F.skyColor.copy(L.color).multiplyScalar(W),F.groundColor.copy(L.groundColor).multiplyScalar(W),n.hemi[g]=F,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==m||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==v||T.hemiLength!==g||T.numDirectionalShadows!==u||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==P||T.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=v,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=u,n.directionalShadowMap.length=u,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=u,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-A,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=w,T.directionalLength=m,T.pointLength=p,T.spotLength=x,T.rectAreaLength=v,T.hemiLength=g,T.numDirectionalShadows=u,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=P,T.numLightProbes=w,n.version=My++)}function l(c,h){let d=0,f=0,m=0,p=0,x=0;const v=h.matrixWorldInverse;for(let g=0,u=c.length;g<u;g++){const _=c[g];if(_.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(_.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),m++}else if(_.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),r.identity(),o.copy(_.matrixWorld),o.premultiply(v),r.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),p++}else if(_.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),f++}else if(_.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:n}}function Rp(i){const t=new _y(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function by(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Rp(i),t.set(s,[a])):o>=r.length?(a=new Rp(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Sy extends Yi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=a1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class wy extends Yi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function Ay(i,t,e){let n=new If;const s=new Rt,o=new Rt,r=new Ze,a=new Sy({depthPacking:l1}),l=new wy,c={},h=e.maxTextureSize,d={[js]:ei,[ei]:js,[bn]:bn},f=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Ty,fragmentShader:Ey}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const p=new Je;p.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new ht(p,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=G0;let g=this.type;this.render=function(A,w,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||A.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(ti),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const W=g!==Os&&this.type===Os,Y=g===Os&&this.type!==Os;for(let G=0,F=A.length;G<F;G++){const $=A[G],I=$.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;s.copy(I.mapSize);const q=I.getFrameExtents();if(s.multiply(q),o.copy(I.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/q.x),s.x=o.x*q.x,I.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/q.y),s.y=o.y*q.y,I.mapSize.y=o.y)),I.map===null||W===!0||Y===!0){const X=this.type!==Os?{minFilter:ni,magFilter:ni}:{};I.map!==null&&I.map.dispose(),I.map=new Ti(s.x,s.y,X),I.map.texture.name=$.name+".shadowMap",I.camera.updateProjectionMatrix()}i.setRenderTarget(I.map),i.clear();const H=I.getViewportCount();for(let X=0;X<H;X++){const Z=I.getViewport(X);r.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),z.viewport(r),I.updateMatrices($,X),n=I.getFrustum(),y(w,T,I.camera,$,this.type)}I.isPointLightShadow!==!0&&this.type===Os&&u(I,T),I.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(S,b,L)};function u(A,w){const T=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(w,null,T,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(w,null,T,m,x,null)}function _(A,w,T,S){let b=null;const L=T.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)b=L;else if(b=T.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const z=b.uuid,W=w.uuid;let Y=c[z];Y===void 0&&(Y={},c[z]=Y);let G=Y[W];G===void 0&&(G=b.clone(),Y[W]=G,w.addEventListener("dispose",P)),b=G}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Os?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:d[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=i.properties.get(b);z.light=T}return b}function y(A,w,T,S,b){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Os)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,A.matrixWorld);const W=t.update(A),Y=A.material;if(Array.isArray(Y)){const G=W.groups;for(let F=0,$=G.length;F<$;F++){const I=G[F],q=Y[I.materialIndex];if(q&&q.visible){const H=_(A,q,S,b);A.onBeforeShadow(i,A,w,T,W,H,I),i.renderBufferDirect(T,null,W,H,A,I),A.onAfterShadow(i,A,w,T,W,H,I)}}}else if(Y.visible){const G=_(A,Y,S,b);A.onBeforeShadow(i,A,w,T,W,G,null),i.renderBufferDirect(T,null,W,G,A,null),A.onAfterShadow(i,A,w,T,W,G,null)}}const z=A.children;for(let W=0,Y=z.length;W<Y;W++)y(z[W],w,T,S,b)}function P(A){A.target.removeEventListener("dispose",P);for(const T in c){const S=c[T],b=A.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Ry={[gu]:vu,[xu]:_u,[Mu]:bu,[Ur]:yu,[vu]:gu,[_u]:xu,[bu]:Mu,[yu]:Ur};function Cy(i,t){function e(){let J=!1;const Gt=new Ze;let yt=null;const Lt=new Ze(0,0,0,0);return{setMask:function(Kt){yt!==Kt&&!J&&(i.colorMask(Kt,Kt,Kt,Kt),yt=Kt)},setLocked:function(Kt){J=Kt},setClear:function(Kt,Yt,et,wt,Xt){Xt===!0&&(Kt*=wt,Yt*=wt,et*=wt),Gt.set(Kt,Yt,et,wt),Lt.equals(Gt)===!1&&(i.clearColor(Kt,Yt,et,wt),Lt.copy(Gt))},reset:function(){J=!1,yt=null,Lt.set(-1,0,0,0)}}}function n(){let J=!1,Gt=!1,yt=null,Lt=null,Kt=null;return{setReversed:function(Yt){if(Gt!==Yt){const et=t.get("EXT_clip_control");Gt?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT);const wt=Kt;Kt=null,this.setClear(wt)}Gt=Yt},getReversed:function(){return Gt},setTest:function(Yt){Yt?j(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Yt){yt!==Yt&&!J&&(i.depthMask(Yt),yt=Yt)},setFunc:function(Yt){if(Gt&&(Yt=Ry[Yt]),Lt!==Yt){switch(Yt){case gu:i.depthFunc(i.NEVER);break;case vu:i.depthFunc(i.ALWAYS);break;case xu:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Mu:i.depthFunc(i.EQUAL);break;case yu:i.depthFunc(i.GEQUAL);break;case _u:i.depthFunc(i.GREATER);break;case bu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Yt}},setLocked:function(Yt){J=Yt},setClear:function(Yt){Kt!==Yt&&(Gt&&(Yt=1-Yt),i.clearDepth(Yt),Kt=Yt)},reset:function(){J=!1,yt=null,Lt=null,Kt=null,Gt=!1}}}function s(){let J=!1,Gt=null,yt=null,Lt=null,Kt=null,Yt=null,et=null,wt=null,Xt=null;return{setTest:function(St){J||(St?j(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(St){Gt!==St&&!J&&(i.stencilMask(St),Gt=St)},setFunc:function(St,qt,oe){(yt!==St||Lt!==qt||Kt!==oe)&&(i.stencilFunc(St,qt,oe),yt=St,Lt=qt,Kt=oe)},setOp:function(St,qt,oe){(Yt!==St||et!==qt||wt!==oe)&&(i.stencilOp(St,qt,oe),Yt=St,et=qt,wt=oe)},setLocked:function(St){J=St},setClear:function(St){Xt!==St&&(i.clearStencil(St),Xt=St)},reset:function(){J=!1,Gt=null,yt=null,Lt=null,Kt=null,Yt=null,et=null,wt=null,Xt=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],p=null,x=!1,v=null,g=null,u=null,_=null,y=null,P=null,A=null,w=new Ft(0,0,0),T=0,S=!1,b=null,L=null,z=null,W=null,Y=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,$=0;const I=i.getParameter(i.VERSION);I.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(I)[1]),F=$>=1):I.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),F=$>=2);let q=null,H={};const X=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),B=new Ze().fromArray(X),k=new Ze().fromArray(Z);function Q(J,Gt,yt,Lt){const Kt=new Uint8Array(4),Yt=i.createTexture();i.bindTexture(J,Yt),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<yt;et++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Gt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Kt):i.texImage2D(Gt+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Kt);return Yt}const ct={};ct[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),j(i.DEPTH_TEST),r.setFunc(Ur),at(!1),lt(Pd),j(i.CULL_FACE),R(ti);function j(J){h[J]!==!0&&(i.enable(J),h[J]=!0)}function K(J){h[J]!==!1&&(i.disable(J),h[J]=!1)}function bt(J,Gt){return d[J]!==Gt?(i.bindFramebuffer(J,Gt),d[J]=Gt,J===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Gt),J===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Tt(J,Gt){let yt=m,Lt=!1;if(J){yt=f.get(Gt),yt===void 0&&(yt=[],f.set(Gt,yt));const Kt=J.textures;if(yt.length!==Kt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Yt=0,et=Kt.length;Yt<et;Yt++)yt[Yt]=i.COLOR_ATTACHMENT0+Yt;yt.length=Kt.length,Lt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(yt)}function Wt(J){return p!==J?(i.useProgram(J),p=J,!0):!1}const Mt={[rs]:i.FUNC_ADD,[Hg]:i.FUNC_SUBTRACT,[Vg]:i.FUNC_REVERSE_SUBTRACT};Mt[Gg]=i.MIN,Mt[Wg]=i.MAX;const nt={[xa]:i.ZERO,[Xg]:i.ONE,[qg]:i.SRC_COLOR,[fu]:i.SRC_ALPHA,[Kg]:i.SRC_ALPHA_SATURATE,[mu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[$g]:i.ONE_MINUS_SRC_COLOR,[du]:i.ONE_MINUS_SRC_ALPHA,[jg]:i.ONE_MINUS_DST_COLOR,[Yg]:i.ONE_MINUS_DST_ALPHA,[Zg]:i.CONSTANT_COLOR,[Jg]:i.ONE_MINUS_CONSTANT_COLOR,[Qg]:i.CONSTANT_ALPHA,[t1]:i.ONE_MINUS_CONSTANT_ALPHA};function R(J,Gt,yt,Lt,Kt,Yt,et,wt,Xt,St){if(J===ti){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),J!==X0){if(J!==v||St!==S){if((g!==rs||y!==rs)&&(i.blendEquation(i.FUNC_ADD),g=rs,y=rs),St)switch(J){case Bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.ONE,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ni:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ld:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Id:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}u=null,_=null,P=null,A=null,w.set(0,0,0),T=0,v=J,S=St}return}Kt=Kt||Gt,Yt=Yt||yt,et=et||Lt,(Gt!==g||Kt!==y)&&(i.blendEquationSeparate(Mt[Gt],Mt[Kt]),g=Gt,y=Kt),(yt!==u||Lt!==_||Yt!==P||et!==A)&&(i.blendFuncSeparate(nt[yt],nt[Lt],nt[Yt],nt[et]),u=yt,_=Lt,P=Yt,A=et),(wt.equals(w)===!1||Xt!==T)&&(i.blendColor(wt.r,wt.g,wt.b,Xt),w.copy(wt),T=Xt),v=J,S=!1}function ft(J,Gt){J.side===bn?K(i.CULL_FACE):j(i.CULL_FACE);let yt=J.side===ei;Gt&&(yt=!yt),at(yt),J.blending===Bo&&J.transparent===!1?R(ti):R(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),o.setMask(J.colorWrite);const Lt=J.stencilWrite;a.setTest(Lt),Lt&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ut(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(J){b!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),b=J)}function lt(J){J!==Og?(j(i.CULL_FACE),J!==L&&(J===Pd?i.cullFace(i.BACK):J===Bg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),L=J}function dt(J){J!==z&&(F&&i.lineWidth(J),z=J)}function Ut(J,Gt,yt){J?(j(i.POLYGON_OFFSET_FILL),(W!==Gt||Y!==yt)&&(i.polygonOffset(Gt,yt),W=Gt,Y=yt)):K(i.POLYGON_OFFSET_FILL)}function _t(J){J?j(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function N(J){J===void 0&&(J=i.TEXTURE0+G-1),q!==J&&(i.activeTexture(J),q=J)}function E(J,Gt,yt){yt===void 0&&(q===null?yt=i.TEXTURE0+G-1:yt=q);let Lt=H[yt];Lt===void 0&&(Lt={type:void 0,texture:void 0},H[yt]=Lt),(Lt.type!==J||Lt.texture!==Gt)&&(q!==yt&&(i.activeTexture(yt),q=yt),i.bindTexture(J,Gt||ct[J]),Lt.type=J,Lt.texture=Gt)}function tt(){const J=H[q];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function pt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function vt(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function zt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ae(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function It(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ht(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ne(J){B.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),B.copy(J))}function te(J){k.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),k.copy(J))}function _e(J,Gt){let yt=c.get(Gt);yt===void 0&&(yt=new WeakMap,c.set(Gt,yt));let Lt=yt.get(J);Lt===void 0&&(Lt=i.getUniformBlockIndex(Gt,J.name),yt.set(J,Lt))}function ye(J,Gt){const Lt=c.get(Gt).get(J);l.get(Gt)!==Lt&&(i.uniformBlockBinding(Gt,Lt,J.__bindingPointIndex),l.set(Gt,Lt))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},q=null,H={},d={},f=new WeakMap,m=[],p=null,x=!1,v=null,g=null,u=null,_=null,y=null,P=null,A=null,w=new Ft(0,0,0),T=0,S=!1,b=null,L=null,z=null,W=null,Y=null,B.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:j,disable:K,bindFramebuffer:bt,drawBuffers:Tt,useProgram:Wt,setBlending:R,setMaterial:ft,setFlipSided:at,setCullFace:lt,setLineWidth:dt,setPolygonOffset:Ut,setScissorTest:_t,activeTexture:N,bindTexture:E,unbindTexture:tt,compressedTexImage2D:pt,compressedTexImage3D:mt,texImage2D:Ht,texImage3D:Bt,updateUBOMapping:_e,uniformBlockBinding:ye,texStorage2D:ae,texStorage3D:It,texSubImage2D:vt,texSubImage3D:Nt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:zt,scissor:ne,viewport:te,reset:Pe}}function Cp(i,t,e,n){const s=Py(n);switch(e){case im:return i*t;case om:return i*t;case rm:return i*t*2;case Tf:return i*t/s.components*s.byteLength;case Ef:return i*t/s.components*s.byteLength;case am:return i*t*2/s.components*s.byteLength;case Af:return i*t*2/s.components*s.byteLength;case sm:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case Rf:return i*t*4/s.components*s.byteLength;case rc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case lc:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Eu:case Ru:return Math.max(i,16)*Math.max(t,8)/4;case Tu:case Au:return Math.max(i,8)*Math.max(t,8)/2;case Cu:case Pu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Du:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zu:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ku:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ou:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case qu:case $u:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lm:case Yu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ju:case Ku:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Py(i){switch(i){case Ss:case tm:return{byteLength:1,components:1};case Fa:case em:case Ui:return{byteLength:2,components:1};case Sf:case wf:return{byteLength:2,components:4};case Wo:case bf:case cs:return{byteLength:4,components:1};case nm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ly(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,E){return m?new OffscreenCanvas(N,E):Ba("canvas")}function x(N,E,tt){let pt=1;const mt=_t(N);if((mt.width>tt||mt.height>tt)&&(pt=tt/Math.max(mt.width,mt.height)),pt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const vt=Math.floor(pt*mt.width),Nt=Math.floor(pt*mt.height);d===void 0&&(d=p(vt,Nt));const Pt=E?p(vt,Nt):d;return Pt.width=vt,Pt.height=Nt,Pt.getContext("2d").drawImage(N,0,0,vt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+vt+"x"+Nt+")."),Pt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),N;return N}function v(N){return N.generateMipmaps}function g(N){i.generateMipmap(N)}function u(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(N,E,tt,pt,mt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let vt=E;if(E===i.RED&&(tt===i.FLOAT&&(vt=i.R32F),tt===i.HALF_FLOAT&&(vt=i.R16F),tt===i.UNSIGNED_BYTE&&(vt=i.R8)),E===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(vt=i.R8UI),tt===i.UNSIGNED_SHORT&&(vt=i.R16UI),tt===i.UNSIGNED_INT&&(vt=i.R32UI),tt===i.BYTE&&(vt=i.R8I),tt===i.SHORT&&(vt=i.R16I),tt===i.INT&&(vt=i.R32I)),E===i.RG&&(tt===i.FLOAT&&(vt=i.RG32F),tt===i.HALF_FLOAT&&(vt=i.RG16F),tt===i.UNSIGNED_BYTE&&(vt=i.RG8)),E===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(vt=i.RG8UI),tt===i.UNSIGNED_SHORT&&(vt=i.RG16UI),tt===i.UNSIGNED_INT&&(vt=i.RG32UI),tt===i.BYTE&&(vt=i.RG8I),tt===i.SHORT&&(vt=i.RG16I),tt===i.INT&&(vt=i.RG32I)),E===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(vt=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(vt=i.RGB16UI),tt===i.UNSIGNED_INT&&(vt=i.RGB32UI),tt===i.BYTE&&(vt=i.RGB8I),tt===i.SHORT&&(vt=i.RGB16I),tt===i.INT&&(vt=i.RGB32I)),E===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(vt=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(vt=i.RGBA16UI),tt===i.UNSIGNED_INT&&(vt=i.RGBA32UI),tt===i.BYTE&&(vt=i.RGBA8I),tt===i.SHORT&&(vt=i.RGBA16I),tt===i.INT&&(vt=i.RGBA32I)),E===i.RGB&&tt===i.UNSIGNED_INT_5_9_9_9_REV&&(vt=i.RGB9_E5),E===i.RGBA){const Nt=mt?Uc:Ge.getTransfer(pt);tt===i.FLOAT&&(vt=i.RGBA32F),tt===i.HALF_FLOAT&&(vt=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(vt=Nt===ln?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(vt=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(vt=i.RGB5_A1)}return(vt===i.R16F||vt===i.R32F||vt===i.RG16F||vt===i.RG32F||vt===i.RGBA16F||vt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),vt}function y(N,E){let tt;return N?E===null||E===Wo||E===Xo?tt=i.DEPTH24_STENCIL8:E===cs?tt=i.DEPTH32F_STENCIL8:E===Fa&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wo||E===Xo?tt=i.DEPTH_COMPONENT24:E===cs?tt=i.DEPTH_COMPONENT32F:E===Fa&&(tt=i.DEPTH_COMPONENT16),tt}function P(N,E){return v(N)===!0||N.isFramebufferTexture&&N.minFilter!==ni&&N.minFilter!==wi?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function A(N){const E=N.target;E.removeEventListener("dispose",A),T(E),E.isVideoTexture&&h.delete(E)}function w(N){const E=N.target;E.removeEventListener("dispose",w),b(E)}function T(N){const E=n.get(N);if(E.__webglInit===void 0)return;const tt=N.source,pt=f.get(tt);if(pt){const mt=pt[E.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&S(N),Object.keys(pt).length===0&&f.delete(tt)}n.remove(N)}function S(N){const E=n.get(N);i.deleteTexture(E.__webglTexture);const tt=N.source,pt=f.get(tt);delete pt[E.__cacheKey],r.memory.textures--}function b(N){const E=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let pt=0;pt<6;pt++){if(Array.isArray(E.__webglFramebuffer[pt]))for(let mt=0;mt<E.__webglFramebuffer[pt].length;mt++)i.deleteFramebuffer(E.__webglFramebuffer[pt][mt]);else i.deleteFramebuffer(E.__webglFramebuffer[pt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[pt])}else{if(Array.isArray(E.__webglFramebuffer))for(let pt=0;pt<E.__webglFramebuffer.length;pt++)i.deleteFramebuffer(E.__webglFramebuffer[pt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let pt=0;pt<E.__webglColorRenderbuffer.length;pt++)E.__webglColorRenderbuffer[pt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[pt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const tt=N.textures;for(let pt=0,mt=tt.length;pt<mt;pt++){const vt=n.get(tt[pt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),r.memory.textures--),n.remove(tt[pt])}n.remove(N)}let L=0;function z(){L=0}function W(){const N=L;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),L+=1,N}function Y(N){const E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function G(N,E){const tt=n.get(N);if(N.isVideoTexture&&dt(N),N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){const pt=N.image;if(pt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(tt,N,E);return}}e.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+E)}function F(N,E){const tt=n.get(N);if(N.version>0&&tt.__version!==N.version){k(tt,N,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+E)}function $(N,E){const tt=n.get(N);if(N.version>0&&tt.__version!==N.version){k(tt,N,E);return}e.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+E)}function I(N,E){const tt=n.get(N);if(N.version>0&&tt.__version!==N.version){Q(tt,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+E)}const q={[Wn]:i.REPEAT,[uo]:i.CLAMP_TO_EDGE,[vc]:i.MIRRORED_REPEAT},H={[ni]:i.NEAREST,[Q0]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[oc]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},X={[h1]:i.NEVER,[g1]:i.ALWAYS,[u1]:i.LESS,[hm]:i.LEQUAL,[f1]:i.EQUAL,[m1]:i.GEQUAL,[d1]:i.GREATER,[p1]:i.NOTEQUAL};function Z(N,E){if(E.type===cs&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===wi||E.magFilter===oc||E.magFilter===Ma||E.magFilter===Hs||E.minFilter===wi||E.minFilter===oc||E.minFilter===Ma||E.minFilter===Hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,q[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,q[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,q[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,H[E.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,H[E.minFilter]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,X[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ni||E.minFilter!==Ma&&E.minFilter!==Hs||E.type===cs&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function B(N,E){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",A));const pt=E.source;let mt=f.get(pt);mt===void 0&&(mt={},f.set(pt,mt));const vt=Y(E);if(vt!==N.__cacheKey){mt[vt]===void 0&&(mt[vt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,tt=!0),mt[vt].usedTimes++;const Nt=mt[N.__cacheKey];Nt!==void 0&&(mt[N.__cacheKey].usedTimes--,Nt.usedTimes===0&&S(E)),N.__cacheKey=vt,N.__webglTexture=mt[vt].texture}return tt}function k(N,E,tt){let pt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(pt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(pt=i.TEXTURE_3D);const mt=B(N,E),vt=E.source;e.bindTexture(pt,N.__webglTexture,i.TEXTURE0+tt);const Nt=n.get(vt);if(vt.version!==Nt.__version||mt===!0){e.activeTexture(i.TEXTURE0+tt);const Pt=Ge.getPrimaries(Ge.workingColorSpace),zt=E.colorSpace===co?null:Ge.getPrimaries(E.colorSpace),ae=E.colorSpace===co||Pt===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let It=x(E.image,!1,s.maxTextureSize);It=Ut(E,It);const Ht=o.convert(E.format,E.colorSpace),Bt=o.convert(E.type);let ne=_(E.internalFormat,Ht,Bt,E.colorSpace,E.isVideoTexture);Z(pt,E);let te;const _e=E.mipmaps,ye=E.isVideoTexture!==!0,Pe=Nt.__version===void 0||mt===!0,J=vt.dataReady,Gt=P(E,It);if(E.isDepthTexture)ne=y(E.format===qo,E.type),Pe&&(ye?e.texStorage2D(i.TEXTURE_2D,1,ne,It.width,It.height):e.texImage2D(i.TEXTURE_2D,0,ne,It.width,It.height,0,Ht,Bt,null));else if(E.isDataTexture)if(_e.length>0){ye&&Pe&&e.texStorage2D(i.TEXTURE_2D,Gt,ne,_e[0].width,_e[0].height);for(let yt=0,Lt=_e.length;yt<Lt;yt++)te=_e[yt],ye?J&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,te.width,te.height,Ht,Bt,te.data):e.texImage2D(i.TEXTURE_2D,yt,ne,te.width,te.height,0,Ht,Bt,te.data);E.generateMipmaps=!1}else ye?(Pe&&e.texStorage2D(i.TEXTURE_2D,Gt,ne,It.width,It.height),J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It.width,It.height,Ht,Bt,It.data)):e.texImage2D(i.TEXTURE_2D,0,ne,It.width,It.height,0,Ht,Bt,It.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ye&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,ne,_e[0].width,_e[0].height,It.depth);for(let yt=0,Lt=_e.length;yt<Lt;yt++)if(te=_e[yt],E.format!==Di)if(Ht!==null)if(ye){if(J)if(E.layerUpdates.size>0){const Kt=Cp(te.width,te.height,E.format,E.type);for(const Yt of E.layerUpdates){const et=te.data.subarray(Yt*Kt/te.data.BYTES_PER_ELEMENT,(Yt+1)*Kt/te.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Yt,te.width,te.height,1,Ht,et)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,te.width,te.height,It.depth,Ht,te.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,ne,te.width,te.height,It.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,te.width,te.height,It.depth,Ht,Bt,te.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,ne,te.width,te.height,It.depth,0,Ht,Bt,te.data)}else{ye&&Pe&&e.texStorage2D(i.TEXTURE_2D,Gt,ne,_e[0].width,_e[0].height);for(let yt=0,Lt=_e.length;yt<Lt;yt++)te=_e[yt],E.format!==Di?Ht!==null?ye?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,te.width,te.height,Ht,te.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,ne,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?J&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,te.width,te.height,Ht,Bt,te.data):e.texImage2D(i.TEXTURE_2D,yt,ne,te.width,te.height,0,Ht,Bt,te.data)}else if(E.isDataArrayTexture)if(ye){if(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,ne,It.width,It.height,It.depth),J)if(E.layerUpdates.size>0){const yt=Cp(It.width,It.height,E.format,E.type);for(const Lt of E.layerUpdates){const Kt=It.data.subarray(Lt*yt/It.data.BYTES_PER_ELEMENT,(Lt+1)*yt/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,It.width,It.height,1,Ht,Bt,Kt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,Ht,Bt,It.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,It.width,It.height,It.depth,0,Ht,Bt,It.data);else if(E.isData3DTexture)ye?(Pe&&e.texStorage3D(i.TEXTURE_3D,Gt,ne,It.width,It.height,It.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,Ht,Bt,It.data)):e.texImage3D(i.TEXTURE_3D,0,ne,It.width,It.height,It.depth,0,Ht,Bt,It.data);else if(E.isFramebufferTexture){if(Pe)if(ye)e.texStorage2D(i.TEXTURE_2D,Gt,ne,It.width,It.height);else{let yt=It.width,Lt=It.height;for(let Kt=0;Kt<Gt;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,ne,yt,Lt,0,Ht,Bt,null),yt>>=1,Lt>>=1}}else if(_e.length>0){if(ye&&Pe){const yt=_t(_e[0]);e.texStorage2D(i.TEXTURE_2D,Gt,ne,yt.width,yt.height)}for(let yt=0,Lt=_e.length;yt<Lt;yt++)te=_e[yt],ye?J&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Ht,Bt,te):e.texImage2D(i.TEXTURE_2D,yt,ne,Ht,Bt,te);E.generateMipmaps=!1}else if(ye){if(Pe){const yt=_t(It);e.texStorage2D(i.TEXTURE_2D,Gt,ne,yt.width,yt.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ht,Bt,It)}else e.texImage2D(i.TEXTURE_2D,0,ne,Ht,Bt,It);v(E)&&g(pt),Nt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Q(N,E,tt){if(E.image.length!==6)return;const pt=B(N,E),mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+tt);const vt=n.get(mt);if(mt.version!==vt.__version||pt===!0){e.activeTexture(i.TEXTURE0+tt);const Nt=Ge.getPrimaries(Ge.workingColorSpace),Pt=E.colorSpace===co?null:Ge.getPrimaries(E.colorSpace),zt=E.colorSpace===co||Nt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const ae=E.isCompressedTexture||E.image[0].isCompressedTexture,It=E.image[0]&&E.image[0].isDataTexture,Ht=[];for(let Lt=0;Lt<6;Lt++)!ae&&!It?Ht[Lt]=x(E.image[Lt],!0,s.maxCubemapSize):Ht[Lt]=It?E.image[Lt].image:E.image[Lt],Ht[Lt]=Ut(E,Ht[Lt]);const Bt=Ht[0],ne=o.convert(E.format,E.colorSpace),te=o.convert(E.type),_e=_(E.internalFormat,ne,te,E.colorSpace),ye=E.isVideoTexture!==!0,Pe=vt.__version===void 0||pt===!0,J=mt.dataReady;let Gt=P(E,Bt);Z(i.TEXTURE_CUBE_MAP,E);let yt;if(ae){ye&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,_e,Bt.width,Bt.height);for(let Lt=0;Lt<6;Lt++){yt=Ht[Lt].mipmaps;for(let Kt=0;Kt<yt.length;Kt++){const Yt=yt[Kt];E.format!==Di?ne!==null?ye?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt,0,0,Yt.width,Yt.height,ne,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt,_e,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt,0,0,Yt.width,Yt.height,ne,te,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt,_e,Yt.width,Yt.height,0,ne,te,Yt.data)}}}else{if(yt=E.mipmaps,ye&&Pe){yt.length>0&&Gt++;const Lt=_t(Ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,_e,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(It){ye?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,Ht[Lt].width,Ht[Lt].height,ne,te,Ht[Lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,_e,Ht[Lt].width,Ht[Lt].height,0,ne,te,Ht[Lt].data);for(let Kt=0;Kt<yt.length;Kt++){const et=yt[Kt].image[Lt].image;ye?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt+1,0,0,et.width,et.height,ne,te,et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt+1,_e,et.width,et.height,0,ne,te,et.data)}}else{ye?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,ne,te,Ht[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,_e,ne,te,Ht[Lt]);for(let Kt=0;Kt<yt.length;Kt++){const Yt=yt[Kt];ye?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt+1,0,0,ne,te,Yt.image[Lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Kt+1,_e,ne,te,Yt.image[Lt])}}}v(E)&&g(i.TEXTURE_CUBE_MAP),vt.__version=mt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function ct(N,E,tt,pt,mt,vt){const Nt=o.convert(tt.format,tt.colorSpace),Pt=o.convert(tt.type),zt=_(tt.internalFormat,Nt,Pt,tt.colorSpace),ae=n.get(E),It=n.get(tt);if(It.__renderTarget=E,!ae.__hasExternalTextures){const Ht=Math.max(1,E.width>>vt),Bt=Math.max(1,E.height>>vt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,vt,zt,Ht,Bt,E.depth,0,Nt,Pt,null):e.texImage2D(mt,vt,zt,Ht,Bt,0,Nt,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pt,mt,It.__webglTexture,0,at(E)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pt,mt,It.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(N,E,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){const pt=E.depthTexture,mt=pt&&pt.isDepthTexture?pt.type:null,vt=y(E.stencilBuffer,mt),Nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=at(E);lt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,vt,E.width,E.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,vt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,vt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,N)}else{const pt=E.textures;for(let mt=0;mt<pt.length;mt++){const vt=pt[mt],Nt=o.convert(vt.format,vt.colorSpace),Pt=o.convert(vt.type),zt=_(vt.internalFormat,Nt,Pt,vt.colorSpace),ae=at(E);tt&&lt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,zt,E.width,E.height):lt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,zt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,zt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(N,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pt=n.get(E.depthTexture);pt.__renderTarget=E,(!pt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const mt=pt.__webglTexture,vt=at(E);if(E.depthTexture.format===Er)lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(E.depthTexture.format===qo)lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,vt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function bt(N){const E=n.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){const pt=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),pt){const mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,pt.removeEventListener("dispose",mt)};pt.addEventListener("dispose",mt),E.__depthDisposeCallback=mt}E.__boundDepthTexture=pt}if(N.depthTexture&&!E.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");K(E.__webglFramebuffer,N)}else if(tt){E.__webglDepthbuffer=[];for(let pt=0;pt<6;pt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[pt]),E.__webglDepthbuffer[pt]===void 0)E.__webglDepthbuffer[pt]=i.createRenderbuffer(),j(E.__webglDepthbuffer[pt],N,!1);else{const mt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=E.__webglDepthbuffer[pt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,vt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),j(E.__webglDepthbuffer,N,!1);else{const pt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(N,E,tt){const pt=n.get(N);E!==void 0&&ct(pt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&bt(N)}function Wt(N){const E=N.texture,tt=n.get(N),pt=n.get(E);N.addEventListener("dispose",w);const mt=N.textures,vt=N.isWebGLCubeRenderTarget===!0,Nt=mt.length>1;if(Nt||(pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture()),pt.__version=E.version,r.memory.textures++),vt){tt.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer[Pt]=[];for(let zt=0;zt<E.mipmaps.length;zt++)tt.__webglFramebuffer[Pt][zt]=i.createFramebuffer()}else tt.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)tt.__webglFramebuffer[Pt]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let Pt=0,zt=mt.length;Pt<zt;Pt++){const ae=n.get(mt[Pt]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),r.memory.textures++)}if(N.samples>0&&lt(N)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Pt=0;Pt<mt.length;Pt++){const zt=mt[Pt];tt.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[Pt]);const ae=o.convert(zt.format,zt.colorSpace),It=o.convert(zt.type),Ht=_(zt.internalFormat,ae,It,zt.colorSpace,N.isXRRenderTarget===!0),Bt=at(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Ht,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,tt.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),j(tt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,pt.__webglTexture),Z(i.TEXTURE_CUBE_MAP,E);for(let Pt=0;Pt<6;Pt++)if(E.mipmaps&&E.mipmaps.length>0)for(let zt=0;zt<E.mipmaps.length;zt++)ct(tt.__webglFramebuffer[Pt][zt],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,zt);else ct(tt.__webglFramebuffer[Pt],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);v(E)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let Pt=0,zt=mt.length;Pt<zt;Pt++){const ae=mt[Pt],It=n.get(ae);e.bindTexture(i.TEXTURE_2D,It.__webglTexture),Z(i.TEXTURE_2D,ae),ct(tt.__webglFramebuffer,N,ae,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),v(ae)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Pt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,pt.__webglTexture),Z(Pt,E),E.mipmaps&&E.mipmaps.length>0)for(let zt=0;zt<E.mipmaps.length;zt++)ct(tt.__webglFramebuffer[zt],N,E,i.COLOR_ATTACHMENT0,Pt,zt);else ct(tt.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,Pt,0);v(E)&&g(Pt),e.unbindTexture()}N.depthBuffer&&bt(N)}function Mt(N){const E=N.textures;for(let tt=0,pt=E.length;tt<pt;tt++){const mt=E[tt];if(v(mt)){const vt=u(N),Nt=n.get(mt).__webglTexture;e.bindTexture(vt,Nt),g(vt),e.unbindTexture()}}}const nt=[],R=[];function ft(N){if(N.samples>0){if(lt(N)===!1){const E=N.textures,tt=N.width,pt=N.height;let mt=i.COLOR_BUFFER_BIT;const vt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(N),Pt=E.length>1;if(Pt)for(let zt=0;zt<E.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let zt=0;zt<E.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[zt]);const ae=n.get(E[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,tt,pt,0,0,tt,pt,mt,i.NEAREST),l===!0&&(nt.length=0,R.length=0,nt.push(i.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(nt.push(vt),R.push(vt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let zt=0;zt<E.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[zt]);const ae=n.get(E[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){const E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function at(N){return Math.min(s.maxSamples,N.samples)}function lt(N){const E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(N){const E=r.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function Ut(N,E){const tt=N.colorSpace,pt=N.format,mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==gi&&tt!==co&&(Ge.getTransfer(tt)===ln?(pt!==Di||mt!==Ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),E}function _t(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=z,this.setTexture2D=G,this.setTexture2DArray=F,this.setTexture3D=$,this.setTextureCube=I,this.rebindTextures=Tt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=lt}function Iy(i,t){function e(n,s=co){let o;const r=Ge.getTransfer(s);if(n===Ss)return i.UNSIGNED_BYTE;if(n===Sf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tm)return i.BYTE;if(n===em)return i.SHORT;if(n===Fa)return i.UNSIGNED_SHORT;if(n===bf)return i.INT;if(n===Wo)return i.UNSIGNED_INT;if(n===cs)return i.FLOAT;if(n===Ui)return i.HALF_FLOAT;if(n===im)return i.ALPHA;if(n===sm)return i.RGB;if(n===Di)return i.RGBA;if(n===om)return i.LUMINANCE;if(n===rm)return i.LUMINANCE_ALPHA;if(n===Er)return i.DEPTH_COMPONENT;if(n===qo)return i.DEPTH_STENCIL;if(n===Tf)return i.RED;if(n===Ef)return i.RED_INTEGER;if(n===am)return i.RG;if(n===Af)return i.RG_INTEGER;if(n===Rf)return i.RGBA_INTEGER;if(n===rc||n===ac||n===lc||n===cc)if(r===ln)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===rc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ac)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===lc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===rc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ac)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===lc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tu||n===Eu||n===Au||n===Ru)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Tu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Au)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ru)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cu||n===Pu||n===Lu)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Cu||n===Pu)return r===ln?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Lu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Iu||n===Du||n===Nu||n===Uu||n===zu||n===Fu||n===ku||n===Ou||n===Bu||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Iu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Du)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ku)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ou)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xu)return r===ln?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===qu||n===$u)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===hc)return r===ln?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qu)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$u)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lm||n===Yu||n===ju||n===Ku)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===hc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Yu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ju)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ku)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Dy extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class me extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ny={type:"move"};class Nh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const x of t.hand.values()){const v=e.getJointPose(x,n),g=this._getHandJoint(c,x);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,p=.005;c.inputState.pinching&&f>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ny)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zy=`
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

}`;class Fy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Gn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:Uy,fragmentShader:zy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ht(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ky extends $r{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,p=null;const x=new Fy,v=e.getContextAttributes();let g=null,u=null;const _=[],y=[],P=new Rt;let A=null;const w=new pi;w.viewport=new Ze;const T=new pi;T.viewport=new Ze;const S=[w,T],b=new Dy;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=_[k];return Q===void 0&&(Q=new Nh,_[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=_[k];return Q===void 0&&(Q=new Nh,_[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=_[k];return Q===void 0&&(Q=new Nh,_[k]=Q),Q.getHandSpace()};function W(k){const Q=y.indexOf(k.inputSource);if(Q===-1)return;const ct=_[Q];ct!==void 0&&(ct.update(k.inputSource,k.frame,c||r),ct.dispatchEvent({type:k.type,data:k.inputSource}))}function Y(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",G);for(let k=0;k<_.length;k++){const Q=y[k];Q!==null&&(y[k]=null,_[k].disconnect(Q))}L=null,z=null,x.reset(),t.setRenderTarget(g),m=null,f=null,d=null,s=null,u=null,B.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){o=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new Ti(m.framebufferWidth,m.framebufferHeight,{format:Di,type:Ss,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let Q=null,ct=null,j=null;v.depth&&(j=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=v.stencil?qo:Er,ct=v.stencil?Xo:Wo);const K={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(K),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new Ti(f.textureWidth,f.textureHeight,{format:Di,type:Ss,depthTexture:new Nf(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),B.setContext(s),B.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(k){for(let Q=0;Q<k.removed.length;Q++){const ct=k.removed[Q],j=y.indexOf(ct);j>=0&&(y[j]=null,_[j].disconnect(ct))}for(let Q=0;Q<k.added.length;Q++){const ct=k.added[Q];let j=y.indexOf(ct);if(j===-1){for(let bt=0;bt<_.length;bt++)if(bt>=y.length){y.push(ct),j=bt;break}else if(y[bt]===null){y[bt]=ct,j=bt;break}if(j===-1)break}const K=_[j];K&&K.connect(ct)}}const F=new C,$=new C;function I(k,Q,ct){F.setFromMatrixPosition(Q.matrixWorld),$.setFromMatrixPosition(ct.matrixWorld);const j=F.distanceTo($),K=Q.projectionMatrix.elements,bt=ct.projectionMatrix.elements,Tt=K[14]/(K[10]-1),Wt=K[14]/(K[10]+1),Mt=(K[9]+1)/K[5],nt=(K[9]-1)/K[5],R=(K[8]-1)/K[0],ft=(bt[8]+1)/bt[0],at=Tt*R,lt=Tt*ft,dt=j/(-R+ft),Ut=dt*-R;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ut),k.translateZ(dt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),K[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const _t=Tt+dt,N=Wt+dt,E=at-Ut,tt=lt+(j-Ut),pt=Mt*Wt/N*_t,mt=nt*Wt/N*_t;k.projectionMatrix.makePerspective(E,tt,pt,mt,_t,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function q(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,ct=k.far;x.texture!==null&&(x.depthNear>0&&(Q=x.depthNear),x.depthFar>0&&(ct=x.depthFar)),b.near=T.near=w.near=Q,b.far=T.far=w.far=ct,(L!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,z=b.far),w.layers.mask=k.layers.mask|2,T.layers.mask=k.layers.mask|4,b.layers.mask=w.layers.mask|T.layers.mask;const j=k.parent,K=b.cameras;q(b,j);for(let bt=0;bt<K.length;bt++)q(K[bt],j);K.length===2?I(b,w,T):b.projectionMatrix.copy(w.projectionMatrix),H(k,b,j)};function H(k,Q,ct){ct===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(ct.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=kr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let X=null;function Z(k,Q){if(h=Q.getViewerPose(c||r),p=Q,h!==null){const ct=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let j=!1;ct.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let bt=0;bt<ct.length;bt++){const Tt=ct[bt];let Wt=null;if(m!==null)Wt=m.getViewport(Tt);else{const nt=d.getViewSubImage(f,Tt);Wt=nt.viewport,bt===0&&(t.setRenderTargetTextures(u,nt.colorTexture,f.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(u))}let Mt=S[bt];Mt===void 0&&(Mt=new pi,Mt.layers.enable(bt),Mt.viewport=new Ze,S[bt]=Mt),Mt.matrix.fromArray(Tt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(Tt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),bt===0&&(b.matrix.copy(Mt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(Mt)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){const bt=d.getDepthInformation(ct[0]);bt&&bt.isValid&&bt.texture&&x.init(t,bt,s.renderState)}}for(let ct=0;ct<_.length;ct++){const j=y[ct],K=_[ct];j!==null&&K!==void 0&&K.update(j,Q,c||r)}X&&X(k,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}const B=new bm;B.setAnimationLoop(Z),this.setAnimationLoop=function(k){X=k},this.dispose=function(){}}}const Io=new Ki,Oy=new xe;function By(i,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,vm(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,u,_,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?o(v,g):g.isMeshToonMaterial?(o(v,g),d(v,g)):g.isMeshPhongMaterial?(o(v,g),h(v,g)):g.isMeshStandardMaterial?(o(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,y)):g.isMeshMatcapMaterial?(o(v,g),p(v,g)):g.isMeshDepthMaterial?o(v,g):g.isMeshDistanceMaterial?(o(v,g),x(v,g)):g.isMeshNormalMaterial?o(v,g):g.isLineBasicMaterial?(r(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?l(v,g,u,_):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===ei&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===ei&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);const u=t.get(g),_=u.envMap,y=u.envMapRotation;_&&(v.envMap.value=_,Io.copy(y),Io.x*=-1,Io.y*=-1,Io.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Io.y*=-1,Io.z*=-1),v.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(Io)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function r(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,u,_){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*u,v.scale.value=_*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,u){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ei&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=u.texture,v.transmissionSamplerSize.value.set(u.width,u.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function p(v,g){g.matcap&&(v.matcap.value=g.matcap)}function x(v,g){const u=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(u.matrixWorld),v.nearDistance.value=u.shadow.camera.near,v.farDistance.value=u.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hy(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,_){const y=_.program;n.uniformBlockBinding(u,y)}function c(u,_){let y=s[u.id];y===void 0&&(p(u),y=h(u),s[u.id]=y,u.addEventListener("dispose",v));const P=_.program;n.updateUBOMapping(u,P);const A=t.render.frame;o[u.id]!==A&&(f(u),o[u.id]=A)}function h(u){const _=d();u.__bindingPointIndex=_;const y=i.createBuffer(),P=u.__size,A=u.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function d(){for(let u=0;u<a;u++)if(r.indexOf(u)===-1)return r.push(u),u;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(u){const _=s[u.id],y=u.uniforms,P=u.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let A=0,w=y.length;A<w;A++){const T=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,b=T.length;S<b;S++){const L=T[S];if(m(L,A,S,P)===!0){const z=L.__offset,W=Array.isArray(L.value)?L.value:[L.value];let Y=0;for(let G=0;G<W.length;G++){const F=W[G],$=x(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,z+Y,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,Y),Y+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(u,_,y,P){const A=u.value,w=_+"_"+y;if(P[w]===void 0)return typeof A=="number"||typeof A=="boolean"?P[w]=A:P[w]=A.clone(),!0;{const T=P[w];if(typeof A=="number"||typeof A=="boolean"){if(T!==A)return P[w]=A,!0}else if(T.equals(A)===!1)return T.copy(A),!0}return!1}function p(u){const _=u.uniforms;let y=0;const P=16;for(let w=0,T=_.length;w<T;w++){const S=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,L=S.length;b<L;b++){const z=S[b],W=Array.isArray(z.value)?z.value:[z.value];for(let Y=0,G=W.length;Y<G;Y++){const F=W[Y],$=x(F),I=y%P,q=I%$.boundary,H=I+q;y+=q,H!==0&&P-H<$.storage&&(y+=P-H),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=y,y+=$.storage}}}const A=y%P;return A>0&&(y+=P-A),u.__size=y,u.__cache={},this}function x(u){const _={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(_.boundary=4,_.storage=4):u.isVector2?(_.boundary=8,_.storage=8):u.isVector3||u.isColor?(_.boundary=16,_.storage=12):u.isVector4?(_.boundary=16,_.storage=16):u.isMatrix3?(_.boundary=48,_.storage=48):u.isMatrix4?(_.boundary=64,_.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),_}function v(u){const _=u.target;_.removeEventListener("dispose",v);const y=r.indexOf(_.__bindingPointIndex);r.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function g(){for(const u in s)i.deleteBuffer(s[u]);r=[],s={},o={}}return{bind:l,update:c,dispose:g}}class Vy{constructor(t={}){const{canvas:e=D1(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const p=new Uint32Array(4),x=new Int32Array(4);let v=null,g=null;const u=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=po,this.toneMappingExposure=1;const y=this;let P=!1,A=0,w=0,T=null,S=-1,b=null;const L=new Ze,z=new Ze;let W=null;const Y=new Ft(0);let G=0,F=e.width,$=e.height,I=1,q=null,H=null;const X=new Ze(0,0,F,$),Z=new Ze(0,0,F,$);let B=!1;const k=new If;let Q=!1,ct=!1;const j=new xe,K=new xe,bt=new C,Tt=new Ze,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function nt(){return T===null?I:1}let R=n;function ft(U,it){return e.getContext(U,it)}try{const U={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yf}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),R===null){const it="webgl2";if(R=ft(it,U),R===null)throw ft(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let at,lt,dt,Ut,_t,N,E,tt,pt,mt,vt,Nt,Pt,zt,ae,It,Ht,Bt,ne,te,_e,ye,Pe,J;function Gt(){at=new $2(R),at.init(),ye=new Iy(R,at),lt=new H2(R,at,t,ye),dt=new Cy(R,at),lt.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),Ut=new K2(R),_t=new py,N=new Ly(R,at,dt,_t,lt,ye,Ut),E=new G2(y),tt=new q2(y),pt=new iv(R),Pe=new O2(R,pt),mt=new Y2(R,pt,Ut,Pe),vt=new J2(R,mt,pt,Ut),ne=new Z2(R,lt,N),It=new V2(_t),Nt=new dy(y,E,tt,at,lt,Pe,It),Pt=new By(y,_t),zt=new gy,ae=new by(at),Bt=new k2(y,E,tt,dt,vt,m,l),Ht=new Ay(y,vt,lt),J=new Hy(R,Ut,lt,dt),te=new B2(R,at,Ut),_e=new j2(R,at,Ut),Ut.programs=Nt.programs,y.capabilities=lt,y.extensions=at,y.properties=_t,y.renderLists=zt,y.shadowMap=Ht,y.state=dt,y.info=Ut}Gt();const yt=new ky(y,R);this.xr=yt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const U=at.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=at.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(U){U!==void 0&&(I=U,this.setSize(F,$,!1))},this.getSize=function(U){return U.set(F,$)},this.setSize=function(U,it,xt=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=U,$=it,e.width=Math.floor(U*I),e.height=Math.floor(it*I),xt===!0&&(e.style.width=U+"px",e.style.height=it+"px"),this.setViewport(0,0,U,it)},this.getDrawingBufferSize=function(U){return U.set(F*I,$*I).floor()},this.setDrawingBufferSize=function(U,it,xt){F=U,$=it,I=xt,e.width=Math.floor(U*xt),e.height=Math.floor(it*xt),this.setViewport(0,0,U,it)},this.getCurrentViewport=function(U){return U.copy(L)},this.getViewport=function(U){return U.copy(X)},this.setViewport=function(U,it,xt,gt){U.isVector4?X.set(U.x,U.y,U.z,U.w):X.set(U,it,xt,gt),dt.viewport(L.copy(X).multiplyScalar(I).round())},this.getScissor=function(U){return U.copy(Z)},this.setScissor=function(U,it,xt,gt){U.isVector4?Z.set(U.x,U.y,U.z,U.w):Z.set(U,it,xt,gt),dt.scissor(z.copy(Z).multiplyScalar(I).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(U){dt.setScissorTest(B=U)},this.setOpaqueSort=function(U){q=U},this.setTransparentSort=function(U){H=U},this.getClearColor=function(U){return U.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(U=!0,it=!0,xt=!0){let gt=0;if(U){let rt=!1;if(T!==null){const Vt=T.texture.format;rt=Vt===Rf||Vt===Af||Vt===Ef}if(rt){const Vt=T.texture.type,$t=Vt===Ss||Vt===Wo||Vt===Fa||Vt===Xo||Vt===Sf||Vt===wf,ie=Bt.getClearColor(),ce=Bt.getClearAlpha(),Te=ie.r,Re=ie.g,he=ie.b;$t?(p[0]=Te,p[1]=Re,p[2]=he,p[3]=ce,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=Te,x[1]=Re,x[2]=he,x[3]=ce,R.clearBufferiv(R.COLOR,0,x))}else gt|=R.COLOR_BUFFER_BIT}it&&(gt|=R.DEPTH_BUFFER_BIT),xt&&(gt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),zt.dispose(),ae.dispose(),_t.dispose(),E.dispose(),tt.dispose(),vt.dispose(),Pe.dispose(),J.dispose(),Nt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",le),yt.removeEventListener("sessionend",Jt),pe.stop()};function Lt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const U=Ut.autoReset,it=Ht.enabled,xt=Ht.autoUpdate,gt=Ht.needsUpdate,rt=Ht.type;Gt(),Ut.autoReset=U,Ht.enabled=it,Ht.autoUpdate=xt,Ht.needsUpdate=gt,Ht.type=rt}function Yt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function et(U){const it=U.target;it.removeEventListener("dispose",et),wt(it)}function wt(U){Xt(U),_t.remove(U)}function Xt(U){const it=_t.get(U).programs;it!==void 0&&(it.forEach(function(xt){Nt.releaseProgram(xt)}),U.isShaderMaterial&&Nt.releaseShaderCache(U))}this.renderBufferDirect=function(U,it,xt,gt,rt,Vt){it===null&&(it=Wt);const $t=rt.isMesh&&rt.matrixWorld.determinant()<0,ie=Cn(U,it,xt,gt,rt);dt.setMaterial(gt,$t);let ce=xt.index,Te=1;if(gt.wireframe===!0){if(ce=mt.getWireframeAttribute(xt),ce===void 0)return;Te=2}const Re=xt.drawRange,he=xt.attributes.position;let Xe=Re.start*Te,sn=(Re.start+Re.count)*Te;Vt!==null&&(Xe=Math.max(Xe,Vt.start*Te),sn=Math.min(sn,(Vt.start+Vt.count)*Te)),ce!==null?(Xe=Math.max(Xe,0),sn=Math.min(sn,ce.count)):he!=null&&(Xe=Math.max(Xe,0),sn=Math.min(sn,he.count));const gn=sn-Xe;if(gn<0||gn===1/0)return;Pe.setup(rt,gt,ie,xt,ce);let wn,qe=te;if(ce!==null&&(wn=pt.get(ce),qe=_e,qe.setIndex(wn)),rt.isMesh)gt.wireframe===!0?(dt.setLineWidth(gt.wireframeLinewidth*nt()),qe.setMode(R.LINES)):qe.setMode(R.TRIANGLES);else if(rt.isLine){let fe=gt.linewidth;fe===void 0&&(fe=1),dt.setLineWidth(fe*nt()),rt.isLineSegments?qe.setMode(R.LINES):rt.isLineLoop?qe.setMode(R.LINE_LOOP):qe.setMode(R.LINE_STRIP)}else rt.isPoints?qe.setMode(R.POINTS):rt.isSprite&&qe.setMode(R.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)qe.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))qe.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const fe=rt._multiDrawStarts,Ci=rt._multiDrawCounts,$e=rt._multiDrawCount,Pi=ce?pt.get(ce).bytesPerElement:1,ki=_t.get(gt).currentProgram.getUniforms();for(let kn=0;kn<$e;kn++)ki.setValue(R,"_gl_DrawID",kn),qe.render(fe[kn]/Pi,Ci[kn])}else if(rt.isInstancedMesh)qe.renderInstances(Xe,gn,rt.count);else if(xt.isInstancedBufferGeometry){const fe=xt._maxInstanceCount!==void 0?xt._maxInstanceCount:1/0,Ci=Math.min(xt.instanceCount,fe);qe.renderInstances(Xe,gn,Ci)}else qe.render(Xe,gn)};function St(U,it,xt){U.transparent===!0&&U.side===bn&&U.forceSinglePass===!1?(U.side=ei,U.needsUpdate=!0,Dn(U,it,xt),U.side=js,U.needsUpdate=!0,Dn(U,it,xt),U.side=bn):Dn(U,it,xt)}this.compile=function(U,it,xt=null){xt===null&&(xt=U),g=ae.get(xt),g.init(it),_.push(g),xt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(g.pushLight(rt),rt.castShadow&&g.pushShadow(rt))}),U!==xt&&U.traverseVisible(function(rt){rt.isLight&&rt.layers.test(it.layers)&&(g.pushLight(rt),rt.castShadow&&g.pushShadow(rt))}),g.setupLights();const gt=new Set;return U.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Vt=rt.material;if(Vt)if(Array.isArray(Vt))for(let $t=0;$t<Vt.length;$t++){const ie=Vt[$t];St(ie,xt,rt),gt.add(ie)}else St(Vt,xt,rt),gt.add(Vt)}),_.pop(),g=null,gt},this.compileAsync=function(U,it,xt=null){const gt=this.compile(U,it,xt);return new Promise(rt=>{function Vt(){if(gt.forEach(function($t){_t.get($t).currentProgram.isReady()&&gt.delete($t)}),gt.size===0){rt(U);return}setTimeout(Vt,10)}at.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let qt=null;function oe(U){qt&&qt(U)}function le(){pe.stop()}function Jt(){pe.start()}const pe=new bm;pe.setAnimationLoop(oe),typeof self<"u"&&pe.setContext(self),this.setAnimationLoop=function(U){qt=U,yt.setAnimationLoop(U),U===null?pe.stop():pe.start()},yt.addEventListener("sessionstart",le),yt.addEventListener("sessionend",Jt),this.render=function(U,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(it),it=yt.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,it,T),g=ae.get(U,_.length),g.init(it),_.push(g),K.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),k.setFromProjectionMatrix(K),ct=this.localClippingEnabled,Q=It.init(this.clippingPlanes,ct),v=zt.get(U,u.length),v.init(),u.push(v),yt.enabled===!0&&yt.isPresenting===!0){const Vt=y.xr.getDepthSensingMesh();Vt!==null&&ge(Vt,it,-1/0,y.sortObjects)}ge(U,it,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(q,H),Mt=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,Mt&&Bt.addToRenderList(v,U),this.info.render.frame++,Q===!0&&It.beginShadows();const xt=g.state.shadowsArray;Ht.render(xt,U,it),Q===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();const gt=v.opaque,rt=v.transmissive;if(g.setupLights(),it.isArrayCamera){const Vt=it.cameras;if(rt.length>0)for(let $t=0,ie=Vt.length;$t<ie;$t++){const ce=Vt[$t];ve(gt,rt,U,ce)}Mt&&Bt.render(U);for(let $t=0,ie=Vt.length;$t<ie;$t++){const ce=Vt[$t];Ue(v,U,ce,ce.viewport)}}else rt.length>0&&ve(gt,rt,U,it),Mt&&Bt.render(U),Ue(v,U,it);T!==null&&(N.updateMultisampleRenderTarget(T),N.updateRenderTargetMipmap(T)),U.isScene===!0&&U.onAfterRender(y,U,it),Pe.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(g=_[_.length-1],Q===!0&&It.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?v=u[u.length-1]:v=null};function ge(U,it,xt,gt){if(U.visible===!1)return;if(U.layers.test(it.layers)){if(U.isGroup)xt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(it);else if(U.isLight)g.pushLight(U),U.castShadow&&g.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||k.intersectsSprite(U)){gt&&Tt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(K);const $t=vt.update(U),ie=U.material;ie.visible&&v.push(U,$t,ie,xt,Tt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||k.intersectsObject(U))){const $t=vt.update(U),ie=U.material;if(gt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),Tt.copy(U.boundingSphere.center)):($t.boundingSphere===null&&$t.computeBoundingSphere(),Tt.copy($t.boundingSphere.center)),Tt.applyMatrix4(U.matrixWorld).applyMatrix4(K)),Array.isArray(ie)){const ce=$t.groups;for(let Te=0,Re=ce.length;Te<Re;Te++){const he=ce[Te],Xe=ie[he.materialIndex];Xe&&Xe.visible&&v.push(U,$t,Xe,xt,Tt.z,he)}}else ie.visible&&v.push(U,$t,ie,xt,Tt.z,null)}}const Vt=U.children;for(let $t=0,ie=Vt.length;$t<ie;$t++)ge(Vt[$t],it,xt,gt)}function Ue(U,it,xt,gt){const rt=U.opaque,Vt=U.transmissive,$t=U.transparent;g.setupLightsView(xt),Q===!0&&It.setGlobalState(y.clippingPlanes,xt),gt&&dt.viewport(L.copy(gt)),rt.length>0&&tn(rt,it,xt),Vt.length>0&&tn(Vt,it,xt),$t.length>0&&tn($t,it,xt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ve(U,it,xt,gt){if((xt.isScene===!0?xt.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[gt.id]===void 0&&(g.state.transmissionRenderTarget[gt.id]=new Ti(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Ui:Ss,minFilter:Hs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));const Vt=g.state.transmissionRenderTarget[gt.id],$t=gt.viewport||L;Vt.setSize($t.z,$t.w);const ie=y.getRenderTarget();y.setRenderTarget(Vt),y.getClearColor(Y),G=y.getClearAlpha(),G<1&&y.setClearColor(16777215,.5),y.clear(),Mt&&Bt.render(xt);const ce=y.toneMapping;y.toneMapping=po;const Te=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),g.setupLightsView(gt),Q===!0&&It.setGlobalState(y.clippingPlanes,gt),tn(U,xt,gt),N.updateMultisampleRenderTarget(Vt),N.updateRenderTargetMipmap(Vt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let he=0,Xe=it.length;he<Xe;he++){const sn=it[he],gn=sn.object,wn=sn.geometry,qe=sn.material,fe=sn.group;if(qe.side===bn&&gn.layers.test(gt.layers)){const Ci=qe.side;qe.side=ei,qe.needsUpdate=!0,Sn(gn,xt,gt,wn,qe,fe),qe.side=Ci,qe.needsUpdate=!0,Re=!0}}Re===!0&&(N.updateMultisampleRenderTarget(Vt),N.updateRenderTargetMipmap(Vt))}y.setRenderTarget(ie),y.setClearColor(Y,G),Te!==void 0&&(gt.viewport=Te),y.toneMapping=ce}function tn(U,it,xt){const gt=it.isScene===!0?it.overrideMaterial:null;for(let rt=0,Vt=U.length;rt<Vt;rt++){const $t=U[rt],ie=$t.object,ce=$t.geometry,Te=gt===null?$t.material:gt,Re=$t.group;ie.layers.test(xt.layers)&&Sn(ie,it,xt,ce,Te,Re)}}function Sn(U,it,xt,gt,rt,Vt){U.onBeforeRender(y,it,xt,gt,rt,Vt),U.modelViewMatrix.multiplyMatrices(xt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),rt.onBeforeRender(y,it,xt,gt,U,Vt),rt.transparent===!0&&rt.side===bn&&rt.forceSinglePass===!1?(rt.side=ei,rt.needsUpdate=!0,y.renderBufferDirect(xt,it,gt,rt,U,Vt),rt.side=js,rt.needsUpdate=!0,y.renderBufferDirect(xt,it,gt,rt,U,Vt),rt.side=bn):y.renderBufferDirect(xt,it,gt,rt,U,Vt),U.onAfterRender(y,it,xt,gt,rt,Vt)}function Dn(U,it,xt){it.isScene!==!0&&(it=Wt);const gt=_t.get(U),rt=g.state.lights,Vt=g.state.shadowsArray,$t=rt.state.version,ie=Nt.getParameters(U,rt.state,Vt,it,xt),ce=Nt.getProgramCacheKey(ie);let Te=gt.programs;gt.environment=U.isMeshStandardMaterial?it.environment:null,gt.fog=it.fog,gt.envMap=(U.isMeshStandardMaterial?tt:E).get(U.envMap||gt.environment),gt.envMapRotation=gt.environment!==null&&U.envMap===null?it.environmentRotation:U.envMapRotation,Te===void 0&&(U.addEventListener("dispose",et),Te=new Map,gt.programs=Te);let Re=Te.get(ce);if(Re!==void 0){if(gt.currentProgram===Re&&gt.lightsStateVersion===$t)return an(U,ie),Re}else ie.uniforms=Nt.getUniforms(U),U.onBeforeCompile(ie,y),Re=Nt.acquireProgram(ie,ce),Te.set(ce,Re),gt.uniforms=ie.uniforms;const he=gt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(he.clippingPlanes=It.uniform),an(U,ie),gt.needsLights=ii(U),gt.lightsStateVersion=$t,gt.needsLights&&(he.ambientLightColor.value=rt.state.ambient,he.lightProbe.value=rt.state.probe,he.directionalLights.value=rt.state.directional,he.directionalLightShadows.value=rt.state.directionalShadow,he.spotLights.value=rt.state.spot,he.spotLightShadows.value=rt.state.spotShadow,he.rectAreaLights.value=rt.state.rectArea,he.ltc_1.value=rt.state.rectAreaLTC1,he.ltc_2.value=rt.state.rectAreaLTC2,he.pointLights.value=rt.state.point,he.pointLightShadows.value=rt.state.pointShadow,he.hemisphereLights.value=rt.state.hemi,he.directionalShadowMap.value=rt.state.directionalShadowMap,he.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,he.spotShadowMap.value=rt.state.spotShadowMap,he.spotLightMatrix.value=rt.state.spotLightMatrix,he.spotLightMap.value=rt.state.spotLightMap,he.pointShadowMap.value=rt.state.pointShadowMap,he.pointShadowMatrix.value=rt.state.pointShadowMatrix),gt.currentProgram=Re,gt.uniformsList=null,Re}function Be(U){if(U.uniformsList===null){const it=U.currentProgram.getUniforms();U.uniformsList=uc.seqWithValue(it.seq,U.uniforms)}return U.uniformsList}function an(U,it){const xt=_t.get(U);xt.outputColorSpace=it.outputColorSpace,xt.batching=it.batching,xt.batchingColor=it.batchingColor,xt.instancing=it.instancing,xt.instancingColor=it.instancingColor,xt.instancingMorph=it.instancingMorph,xt.skinning=it.skinning,xt.morphTargets=it.morphTargets,xt.morphNormals=it.morphNormals,xt.morphColors=it.morphColors,xt.morphTargetsCount=it.morphTargetsCount,xt.numClippingPlanes=it.numClippingPlanes,xt.numIntersection=it.numClipIntersection,xt.vertexAlphas=it.vertexAlphas,xt.vertexTangents=it.vertexTangents,xt.toneMapping=it.toneMapping}function Cn(U,it,xt,gt,rt){it.isScene!==!0&&(it=Wt),N.resetTextureUnits();const Vt=it.fog,$t=gt.isMeshStandardMaterial?it.environment:null,ie=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:gi,ce=(gt.isMeshStandardMaterial?tt:E).get(gt.envMap||$t),Te=gt.vertexColors===!0&&!!xt.attributes.color&&xt.attributes.color.itemSize===4,Re=!!xt.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),he=!!xt.morphAttributes.position,Xe=!!xt.morphAttributes.normal,sn=!!xt.morphAttributes.color;let gn=po;gt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(gn=y.toneMapping);const wn=xt.morphAttributes.position||xt.morphAttributes.normal||xt.morphAttributes.color,qe=wn!==void 0?wn.length:0,fe=_t.get(gt),Ci=g.state.lights;if(Q===!0&&(ct===!0||U!==b)){const xi=U===b&&gt.id===S;It.setState(gt,U,xi)}let $e=!1;gt.version===fe.__version?(fe.needsLights&&fe.lightsStateVersion!==Ci.state.version||fe.outputColorSpace!==ie||rt.isBatchedMesh&&fe.batching===!1||!rt.isBatchedMesh&&fe.batching===!0||rt.isBatchedMesh&&fe.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&fe.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&fe.instancing===!1||!rt.isInstancedMesh&&fe.instancing===!0||rt.isSkinnedMesh&&fe.skinning===!1||!rt.isSkinnedMesh&&fe.skinning===!0||rt.isInstancedMesh&&fe.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&fe.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&fe.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&fe.instancingMorph===!1&&rt.morphTexture!==null||fe.envMap!==ce||gt.fog===!0&&fe.fog!==Vt||fe.numClippingPlanes!==void 0&&(fe.numClippingPlanes!==It.numPlanes||fe.numIntersection!==It.numIntersection)||fe.vertexAlphas!==Te||fe.vertexTangents!==Re||fe.morphTargets!==he||fe.morphNormals!==Xe||fe.morphColors!==sn||fe.toneMapping!==gn||fe.morphTargetsCount!==qe)&&($e=!0):($e=!0,fe.__version=gt.version);let Pi=fe.currentProgram;$e===!0&&(Pi=Dn(gt,it,rt));let ki=!1,kn=!1,Ls=!1;const vn=Pi.getUniforms(),vi=fe.uniforms;if(dt.useProgram(Pi.program)&&(ki=!0,kn=!0,Ls=!0),gt.id!==S&&(S=gt.id,kn=!0),ki||b!==U){dt.buffers.depth.getReversed()?(j.copy(U.projectionMatrix),U1(j),z1(j),vn.setValue(R,"projectionMatrix",j)):vn.setValue(R,"projectionMatrix",U.projectionMatrix),vn.setValue(R,"viewMatrix",U.matrixWorldInverse);const fs=vn.map.cameraPosition;fs!==void 0&&fs.setValue(R,bt.setFromMatrixPosition(U.matrixWorld)),lt.logarithmicDepthBuffer&&vn.setValue(R,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&vn.setValue(R,"isOrthographic",U.isOrthographicCamera===!0),b!==U&&(b=U,kn=!0,Ls=!0)}if(rt.isSkinnedMesh){vn.setOptional(R,rt,"bindMatrix"),vn.setOptional(R,rt,"bindMatrixInverse");const xi=rt.skeleton;xi&&(xi.boneTexture===null&&xi.computeBoneTexture(),vn.setValue(R,"boneTexture",xi.boneTexture,N))}rt.isBatchedMesh&&(vn.setOptional(R,rt,"batchingTexture"),vn.setValue(R,"batchingTexture",rt._matricesTexture,N),vn.setOptional(R,rt,"batchingIdTexture"),vn.setValue(R,"batchingIdTexture",rt._indirectTexture,N),vn.setOptional(R,rt,"batchingColorTexture"),rt._colorsTexture!==null&&vn.setValue(R,"batchingColorTexture",rt._colorsTexture,N));const wo=xt.morphAttributes;if((wo.position!==void 0||wo.normal!==void 0||wo.color!==void 0)&&ne.update(rt,xt,Pi),(kn||fe.receiveShadow!==rt.receiveShadow)&&(fe.receiveShadow=rt.receiveShadow,vn.setValue(R,"receiveShadow",rt.receiveShadow)),gt.isMeshGouraudMaterial&&gt.envMap!==null&&(vi.envMap.value=ce,vi.flipEnvMap.value=ce.isCubeTexture&&ce.isRenderTargetTexture===!1?-1:1),gt.isMeshStandardMaterial&&gt.envMap===null&&it.environment!==null&&(vi.envMapIntensity.value=it.environmentIntensity),kn&&(vn.setValue(R,"toneMappingExposure",y.toneMappingExposure),fe.needsLights&&Ps(vi,Ls),Vt&&gt.fog===!0&&Pt.refreshFogUniforms(vi,Vt),Pt.refreshMaterialUniforms(vi,gt,I,$,g.state.transmissionRenderTarget[U.id]),uc.upload(R,Be(fe),vi,N)),gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&(uc.upload(R,Be(fe),vi,N),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&vn.setValue(R,"center",rt.center),vn.setValue(R,"modelViewMatrix",rt.modelViewMatrix),vn.setValue(R,"normalMatrix",rt.normalMatrix),vn.setValue(R,"modelMatrix",rt.matrixWorld),gt.isShaderMaterial||gt.isRawShaderMaterial){const xi=gt.uniformsGroups;for(let fs=0,Oi=xi.length;fs<Oi;fs++){const ol=xi[fs];J.update(ol,Pi),J.bind(ol,Pi)}}return Pi}function Ps(U,it){U.ambientLightColor.needsUpdate=it,U.lightProbe.needsUpdate=it,U.directionalLights.needsUpdate=it,U.directionalLightShadows.needsUpdate=it,U.pointLights.needsUpdate=it,U.pointLightShadows.needsUpdate=it,U.spotLights.needsUpdate=it,U.spotLightShadows.needsUpdate=it,U.rectAreaLights.needsUpdate=it,U.hemisphereLights.needsUpdate=it}function ii(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(U,it,xt){_t.get(U.texture).__webglTexture=it,_t.get(U.depthTexture).__webglTexture=xt;const gt=_t.get(U);gt.__hasExternalTextures=!0,gt.__autoAllocateDepthBuffer=xt===void 0,gt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),gt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,it){const xt=_t.get(U);xt.__webglFramebuffer=it,xt.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(U,it=0,xt=0){T=U,A=it,w=xt;let gt=!0,rt=null,Vt=!1,$t=!1;if(U){const ce=_t.get(U);if(ce.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(R.FRAMEBUFFER,null),gt=!1;else if(ce.__webglFramebuffer===void 0)N.setupRenderTarget(U);else if(ce.__hasExternalTextures)N.rebindTextures(U,_t.get(U.texture).__webglTexture,_t.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const he=U.depthTexture;if(ce.__boundDepthTexture!==he){if(he!==null&&_t.has(he)&&(U.width!==he.image.width||U.height!==he.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(U)}}const Te=U.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&($t=!0);const Re=_t.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Re[it])?rt=Re[it][xt]:rt=Re[it],Vt=!0):U.samples>0&&N.useMultisampledRTT(U)===!1?rt=_t.get(U).__webglMultisampledFramebuffer:Array.isArray(Re)?rt=Re[xt]:rt=Re,L.copy(U.viewport),z.copy(U.scissor),W=U.scissorTest}else L.copy(X).multiplyScalar(I).floor(),z.copy(Z).multiplyScalar(I).floor(),W=B;if(dt.bindFramebuffer(R.FRAMEBUFFER,rt)&&gt&&dt.drawBuffers(U,rt),dt.viewport(L),dt.scissor(z),dt.setScissorTest(W),Vt){const ce=_t.get(U.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+it,ce.__webglTexture,xt)}else if($t){const ce=_t.get(U.texture),Te=it||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ce.__webglTexture,xt||0,Te)}S=-1},this.readRenderTargetPixels=function(U,it,xt,gt,rt,Vt,$t){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=_t.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&$t!==void 0&&(ie=ie[$t]),ie){dt.bindFramebuffer(R.FRAMEBUFFER,ie);try{const ce=U.texture,Te=ce.format,Re=ce.type;if(!lt.textureFormatReadable(Te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!lt.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=U.width-gt&&xt>=0&&xt<=U.height-rt&&R.readPixels(it,xt,gt,rt,ye.convert(Te),ye.convert(Re),Vt)}finally{const ce=T!==null?_t.get(T).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(U,it,xt,gt,rt,Vt,$t){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=_t.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&$t!==void 0&&(ie=ie[$t]),ie){const ce=U.texture,Te=ce.format,Re=ce.type;if(!lt.textureFormatReadable(Te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!lt.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(it>=0&&it<=U.width-gt&&xt>=0&&xt<=U.height-rt){dt.bindFramebuffer(R.FRAMEBUFFER,ie);const he=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,he),R.bufferData(R.PIXEL_PACK_BUFFER,Vt.byteLength,R.STREAM_READ),R.readPixels(it,xt,gt,rt,ye.convert(Te),ye.convert(Re),0);const Xe=T!==null?_t.get(T).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,Xe);const sn=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await N1(R,sn,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,he),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Vt),R.deleteBuffer(he),R.deleteSync(sn),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,it=null,xt=0){U.isTexture!==!0&&(ya("WebGLRenderer: copyFramebufferToTexture function signature has changed."),it=arguments[0]||null,U=arguments[1]);const gt=Math.pow(2,-xt),rt=Math.floor(U.image.width*gt),Vt=Math.floor(U.image.height*gt),$t=it!==null?it.x:0,ie=it!==null?it.y:0;N.setTexture2D(U,0),R.copyTexSubImage2D(R.TEXTURE_2D,xt,0,0,$t,ie,rt,Vt),dt.unbindTexture()},this.copyTextureToTexture=function(U,it,xt=null,gt=null,rt=0){U.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture function signature has changed."),gt=arguments[0]||null,U=arguments[1],it=arguments[2],rt=arguments[3]||0,xt=null);let Vt,$t,ie,ce,Te,Re,he,Xe,sn;const gn=U.isCompressedTexture?U.mipmaps[rt]:U.image;xt!==null?(Vt=xt.max.x-xt.min.x,$t=xt.max.y-xt.min.y,ie=xt.isBox3?xt.max.z-xt.min.z:1,ce=xt.min.x,Te=xt.min.y,Re=xt.isBox3?xt.min.z:0):(Vt=gn.width,$t=gn.height,ie=gn.depth||1,ce=0,Te=0,Re=0),gt!==null?(he=gt.x,Xe=gt.y,sn=gt.z):(he=0,Xe=0,sn=0);const wn=ye.convert(it.format),qe=ye.convert(it.type);let fe;it.isData3DTexture?(N.setTexture3D(it,0),fe=R.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(N.setTexture2DArray(it,0),fe=R.TEXTURE_2D_ARRAY):(N.setTexture2D(it,0),fe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,it.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,it.unpackAlignment);const Ci=R.getParameter(R.UNPACK_ROW_LENGTH),$e=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Pi=R.getParameter(R.UNPACK_SKIP_PIXELS),ki=R.getParameter(R.UNPACK_SKIP_ROWS),kn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,gn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,gn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ce),R.pixelStorei(R.UNPACK_SKIP_ROWS,Te),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Re);const Ls=U.isDataArrayTexture||U.isData3DTexture,vn=it.isDataArrayTexture||it.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){const vi=_t.get(U),wo=_t.get(it),xi=_t.get(vi.__renderTarget),fs=_t.get(wo.__renderTarget);dt.bindFramebuffer(R.READ_FRAMEBUFFER,xi.__webglFramebuffer),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,fs.__webglFramebuffer);for(let Oi=0;Oi<ie;Oi++)Ls&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_t.get(U).__webglTexture,rt,Re+Oi),U.isDepthTexture?(vn&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_t.get(it).__webglTexture,rt,sn+Oi),R.blitFramebuffer(ce,Te,Vt,$t,he,Xe,Vt,$t,R.DEPTH_BUFFER_BIT,R.NEAREST)):vn?R.copyTexSubImage3D(fe,rt,he,Xe,sn+Oi,ce,Te,Vt,$t):R.copyTexSubImage2D(fe,rt,he,Xe,sn+Oi,ce,Te,Vt,$t);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else vn?U.isDataTexture||U.isData3DTexture?R.texSubImage3D(fe,rt,he,Xe,sn,Vt,$t,ie,wn,qe,gn.data):it.isCompressedArrayTexture?R.compressedTexSubImage3D(fe,rt,he,Xe,sn,Vt,$t,ie,wn,gn.data):R.texSubImage3D(fe,rt,he,Xe,sn,Vt,$t,ie,wn,qe,gn):U.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,rt,he,Xe,Vt,$t,wn,qe,gn.data):U.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,rt,he,Xe,gn.width,gn.height,wn,gn.data):R.texSubImage2D(R.TEXTURE_2D,rt,he,Xe,Vt,$t,wn,qe,gn);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ci),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,$e),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pi),R.pixelStorei(R.UNPACK_SKIP_ROWS,ki),R.pixelStorei(R.UNPACK_SKIP_IMAGES,kn),rt===0&&it.generateMipmaps&&R.generateMipmap(fe),dt.unbindTexture()},this.copyTextureToTexture3D=function(U,it,xt=null,gt=null,rt=0){return U.isTexture!==!0&&(ya("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xt=arguments[0]||null,gt=arguments[1]||null,U=arguments[2],it=arguments[3],rt=arguments[4]||0),ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,it,xt,gt,rt)},this.initRenderTarget=function(U){_t.get(U).__webglFramebuffer===void 0&&N.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?N.setTextureCube(U,0):U.isData3DTexture?N.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?N.setTexture2DArray(U,0):N.setTexture2D(U,0),dt.unbindTexture()},this.resetState=function(){A=0,w=0,T=null,dt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}}class Uf{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ft(t),this.density=e}clone(){return new Uf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Am extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ju,this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ui=new C;class Ha{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=as(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=cn(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=as(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=as(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=as(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=as(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=cn(e,this.array),n=cn(n,this.array),s=cn(s,this.array),o=cn(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Oe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ja extends Yi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let fr;const oa=new C,dr=new C,pr=new C,mr=new Rt,ra=new Rt,Cm=new xe,Cl=new C,aa=new C,Pl=new C,Pp=new Rt,Uh=new Rt,Lp=new Rt;class kc extends yn{constructor(t=new Ja){if(super(),this.isSprite=!0,this.type="Sprite",fr===void 0){fr=new Je;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Rm(e,5);fr.setIndex([0,1,2,0,2,3]),fr.setAttribute("position",new Ha(n,3,0,!1)),fr.setAttribute("uv",new Ha(n,2,3,!1))}this.geometry=fr,this.material=t,this.center=new Rt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),Cm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-pr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ll(Cl.set(-.5,-.5,0),pr,r,dr,s,o),Ll(aa.set(.5,-.5,0),pr,r,dr,s,o),Ll(Pl.set(.5,.5,0),pr,r,dr,s,o),Pp.set(0,0),Uh.set(1,0),Lp.set(1,1);let a=t.ray.intersectTriangle(Cl,aa,Pl,!1,oa);if(a===null&&(Ll(aa.set(-.5,.5,0),pr,r,dr,s,o),Uh.set(0,1),a=t.ray.intersectTriangle(Cl,Pl,aa,!1,oa),a===null))return;const l=t.ray.origin.distanceTo(oa);l<t.near||l>t.far||e.push({distance:l,point:oa.clone(),uv:qi.getInterpolation(oa,Cl,aa,Pl,Pp,Uh,Lp,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ll(i,t,e,n,s,o){mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ra.x=o*mr.x-s*mr.y,ra.y=s*mr.x+o*mr.y):ra.copy(mr),i.copy(t),i.x+=ra.x,i.y+=ra.y,i.applyMatrix4(Cm)}const Il=new C,Ip=new C;class Gy extends yn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,s=e.length;n<s;n++){const o=e[n];this.addLevel(o.object.clone(),o.distance,o.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const s=this.levels;let o;for(o=0;o<s.length&&!(e<s[o].distance);o++);return s.splice(o,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let o=e[n].distance;if(e[n].object.visible&&(o-=o*e[n].hysteresis),t<o)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Il.setFromMatrixPosition(this.matrixWorld);const s=t.ray.origin.distanceTo(Il);this.getObjectForDistance(s).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Il.setFromMatrixPosition(t.matrixWorld),Ip.setFromMatrixPosition(this.matrixWorld);const n=Il.distanceTo(Ip)/t.zoom;e[0].object.visible=!0;let s,o;for(s=1,o=e.length;s<o;s++){let r=e[s].distance;if(e[s].object.visible&&(r-=r*e[s].hysteresis),n>=r)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<o;s++)e[s].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let s=0,o=n.length;s<o;s++){const r=n[s];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}const Dp=new C,Np=new Ze,Up=new Ze,Wy=new C,zp=new xe,Dl=new C,zh=new Ts,Fp=new xe,Fh=new Za;class Xy extends ht{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dd,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ws),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Dl),this.boundingBox.expandByPoint(Dl)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ts),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Dl),this.boundingSphere.expandByPoint(Dl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zh.copy(this.boundingSphere),zh.applyMatrix4(s),t.ray.intersectsSphere(zh)!==!1&&(Fp.copy(s).invert(),Fh.copy(t.ray).applyMatrix4(Fp),!(this.boundingBox!==null&&Fh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Fh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ze,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);const o=1/t.manhattanLength();o!==1/0?t.multiplyScalar(o):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===s1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,s=this.geometry;Np.fromBufferAttribute(s.attributes.skinIndex,t),Up.fromBufferAttribute(s.attributes.skinWeight,t),Dp.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let o=0;o<4;o++){const r=Up.getComponent(o);if(r!==0){const a=Np.getComponent(o);zp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Wy.copy(Dp).applyMatrix4(zp),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Pm extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Oc extends Gn{constructor(t=null,e=1,n=1,s,o,r,a,l,c=ni,h=ni,d,f){super(null,r,a,l,c,h,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const kp=new xe,qy=new xe;class zf{constructor(t=[],e=[]){this.uuid=$i(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new xe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let o=0,r=t.length;o<r;o++){const a=t[o]?t[o].matrixWorld:qy;kp.multiplyMatrices(a,e[o]),kp.toArray(n,o*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new zf(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Oc(e,t,t,Di,cs);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){const o=t.bones[n];let r=e[o];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",o),r=new Pm),this.bones.push(r),this.boneInverses.push(new xe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let s=0,o=e.length;s<o;s++){const r=e[s];t.bones.push(r.uuid);const a=n[s];t.boneInverses.push(a.toArray())}return t}}class ef extends Oe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const gr=new xe,Op=new xe,Nl=[],Bp=new ws,$y=new xe,la=new ht,ca=new Ts;class Ms extends ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ef(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$y)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),Bp.copy(t.boundingBox).applyMatrix4(gr),this.boundingBox.union(Bp)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,gr),ca.copy(t.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,gr),Op.multiplyMatrices(n,gr),la.matrixWorld=Op,la.raycast(t,Nl);for(let r=0,a=Nl.length;r<a;r++){const l=Nl[r];l.instanceId=o,l.object=this,e.push(l)}Nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ef(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oc(new Float32Array(s*this.count),s,this.count,Tf,cs));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Bc extends Yi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ft(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mc=new C,yc=new C,Hp=new xe,ha=new Za,Ul=new Ts,kh=new C,Vp=new C;class Ff extends yn{constructor(t=new Je,e=new Bc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Mc.fromBufferAttribute(e,s-1),yc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Mc.distanceTo(yc);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=o,t.ray.intersectsSphere(Ul)===!1)return;Hp.copy(s).invert(),ha.copy(t.ray).applyMatrix4(Hp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let x=m,v=p-1;x<v;x+=c){const g=h.getX(x),u=h.getX(x+1),_=zl(this,t,ha,l,g,u);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(p-1),v=h.getX(m),g=zl(this,t,ha,l,x,v);g&&e.push(g)}}else{const m=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let x=m,v=p-1;x<v;x+=c){const g=zl(this,t,ha,l,x,x+1);g&&e.push(g)}if(this.isLineLoop){const x=zl(this,t,ha,l,p-1,m);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function zl(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(Mc.fromBufferAttribute(r,s),yc.fromBufferAttribute(r,o),e.distanceSqToSegment(Mc,yc,kh,Vp)>n)return;kh.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(kh);if(!(l<t.near||l>t.far))return{distance:l,point:Vp.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Gp=new C,Wp=new C;class kf extends Ff{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)Gp.fromBufferAttribute(e,s),Wp.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gp.distanceTo(Wp);t.setAttribute("lineDistance",new be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yy extends Ff{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Of extends Yi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Xp=new xe,nf=new Za,Fl=new Ts,kl=new C;class jr extends yn{constructor(t=new Je,e=new Of){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),Fl.radius+=o,t.ray.intersectsSphere(Fl)===!1)return;Xp.copy(s).invert(),nf.copy(t.ray).applyMatrix4(Xp);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let p=f,x=m;p<x;p++){const v=c.getX(p);kl.fromBufferAttribute(d,v),qp(kl,v,l,s,t,e,this)}}else{const f=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let p=f,x=m;p<x;p++)kl.fromBufferAttribute(d,p),qp(kl,p,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function qp(i,t,e,n,s,o,r){const a=nf.distanceSqToPoint(i);if(a<e){const l=new C;nf.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class mn extends Gn{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Es{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],f=n[s+1]-h,m=(r-h)/f;return(s+m)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new Rt:new C);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new C,s=[],o=[],r=[],a=new C,l=new xe;for(let m=0;m<=t;m++){const p=m/t;s[m]=this.getTangentAt(p,new C)}o[0]=new C,r[0]=new C;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),r[m]=r[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Hn(s[m-1].dot(s[m]),-1,1));o[m].applyMatrix4(l.makeRotationAxis(a,p))}r[m].crossVectors(s[m],o[m])}if(e===!0){let m=Math.acos(Hn(o[0].dot(o[t]),-1,1));m/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(m=-m);for(let p=1;p<=t;p++)o[p].applyMatrix4(l.makeRotationAxis(s[p],m*p)),r[p].crossVectors(s[p],o[p])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bf extends Es{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Rt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class jy extends Bf{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Hf(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let f=(r-o)/c-(a-o)/(c+h)+(a-r)/h,m=(a-r)/h-(l-r)/(h+d)+(l-a)/d;f*=h,m*=h,s(r,a,f,m)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Ol=new C,Oh=new Hf,Bh=new Hf,Hh=new Hf;class Zi extends Es{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Ol.subVectors(s[0],s[1]).add(s[0]),c=Ol);const d=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Ol.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Ol),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),p<1e-4&&(p=x),v<1e-4&&(v=x),Oh.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,x,v),Bh.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,x,v),Hh.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,x,v)}else this.curveType==="catmullrom"&&(Oh.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Bh.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Hh.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Oh.calc(l),Bh.calc(l),Hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $p(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function Ky(i,t){const e=1-i;return e*e*t}function Zy(i,t){return 2*(1-i)*i*t}function Jy(i,t){return i*i*t}function La(i,t,e,n){return Ky(i,t)+Zy(i,e)+Jy(i,n)}function Qy(i,t){const e=1-i;return e*e*e*t}function t_(i,t){const e=1-i;return 3*e*e*i*t}function e_(i,t){return 3*(1-i)*i*i*t}function n_(i,t){return i*i*i*t}function Ia(i,t,e,n,s){return Qy(i,t)+t_(i,e)+e_(i,n)+n_(i,s)}class Lm extends Es{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ia(t,s.x,o.x,r.x,a.x),Ia(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class i_ extends Es{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ia(t,s.x,o.x,r.x,a.x),Ia(t,s.y,o.y,r.y,a.y),Ia(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Im extends Es{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class s_ extends Es{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends Es{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(La(t,s.x,o.x,r.x),La(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nm extends Es{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(La(t,s.x,o.x,r.x),La(t,s.y,o.y,r.y),La(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Um extends Es{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set($p(a,l.x,c.x,h.x,d.x),$p(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}}var _c=Object.freeze({__proto__:null,ArcCurve:jy,CatmullRomCurve3:Zi,CubicBezierCurve:Lm,CubicBezierCurve3:i_,EllipseCurve:Bf,LineCurve:Im,LineCurve3:s_,QuadraticBezierCurve:Dm,QuadraticBezierCurve3:Nm,SplineCurve:Um});class o_ extends Es{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this}}class sf extends o_{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Im(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new Dm(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Lm(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Um(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new Bf(t,e,n,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vf extends Je{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Hn(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,d=new C,f=new Rt,m=new C,p=new C,x=new C;let v=0,g=0;for(let u=0;u<=t.length-1;u++)switch(u){case 0:v=t[u+1].x-t[u].x,g=t[u+1].y-t[u].y,m.x=g*1,m.y=-v,m.z=g*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:v=t[u+1].x-t[u].x,g=t[u+1].y-t[u].y,m.x=g*1,m.y=-v,m.z=g*0,p.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(p)}for(let u=0;u<=e;u++){const _=n+u*h*s,y=Math.sin(_),P=Math.cos(_);for(let A=0;A<=t.length-1;A++){d.x=t[A].x*y,d.y=t[A].y,d.z=t[A].x*P,r.push(d.x,d.y,d.z),f.x=u/e,f.y=A/(t.length-1),a.push(f.x,f.y);const w=l[3*A+0]*y,T=l[3*A+1],S=l[3*A+0]*P;c.push(w,T,S)}}for(let u=0;u<e;u++)for(let _=0;_<t.length-1;_++){const y=_+u*t.length,P=y,A=y+t.length,w=y+t.length+1,T=y+1;o.push(P,A,T),o.push(w,T,A)}this.setIndex(o),this.setAttribute("position",new be(r,3)),this.setAttribute("uv",new be(a,2)),this.setAttribute("normal",new be(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vf(t.points,t.segments,t.phiStart,t.phiLength)}}class li extends Vf{constructor(t=1,e=1,n=4,s=8){const o=new sf;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new li(t.radius,t.length,t.capSegments,t.radialSegments)}}class Qa extends Je{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new C,h=new Rt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new be(r,3)),this.setAttribute("normal",new be(a,3)),this.setAttribute("uv",new be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rn extends Je{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],m=[];let p=0;const x=[],v=n/2;let g=0;u(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(m,2));function u(){const y=new C,P=new C;let A=0;const w=(e-t)/n;for(let T=0;T<=o;T++){const S=[],b=T/o,L=b*(e-t)+t;for(let z=0;z<=s;z++){const W=z/s,Y=W*l+a,G=Math.sin(Y),F=Math.cos(Y);P.x=L*G,P.y=-b*n+v,P.z=L*F,d.push(P.x,P.y,P.z),y.set(G,w,F).normalize(),f.push(y.x,y.y,y.z),m.push(W,1-b),S.push(p++)}x.push(S)}for(let T=0;T<s;T++)for(let S=0;S<o;S++){const b=x[S][T],L=x[S+1][T],z=x[S+1][T+1],W=x[S][T+1];(t>0||S!==0)&&(h.push(b,L,W),A+=3),(e>0||S!==o-1)&&(h.push(L,z,W),A+=3)}c.addGroup(g,A,0),g+=A}function _(y){const P=p,A=new Rt,w=new C;let T=0;const S=y===!0?t:e,b=y===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,v*b,0),f.push(0,b,0),m.push(.5,.5),p++;const L=p;for(let z=0;z<=s;z++){const Y=z/s*l+a,G=Math.cos(Y),F=Math.sin(Y);w.x=S*F,w.y=v*b,w.z=S*G,d.push(w.x,w.y,w.z),f.push(0,b,0),A.x=G*.5+.5,A.y=F*.5*b+.5,m.push(A.x,A.y),p++}for(let z=0;z<s;z++){const W=P+z,Y=L+z;y===!0?h.push(Y,Y+1,W):h.push(Y+1,Y,W),T+=3}c.addGroup(g,T,y===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bo extends rn{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new bo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gf extends Je{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(o.slice(),3)),this.setAttribute("uv",new be(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(u){const _=new C,y=new C,P=new C;for(let A=0;A<e.length;A+=3)m(e[A+0],_),m(e[A+1],y),m(e[A+2],P),l(_,y,P,u)}function l(u,_,y,P){const A=P+1,w=[];for(let T=0;T<=A;T++){w[T]=[];const S=u.clone().lerp(y,T/A),b=_.clone().lerp(y,T/A),L=A-T;for(let z=0;z<=L;z++)z===0&&T===A?w[T][z]=S:w[T][z]=S.clone().lerp(b,z/L)}for(let T=0;T<A;T++)for(let S=0;S<2*(A-T)-1;S++){const b=Math.floor(S/2);S%2===0?(f(w[T][b+1]),f(w[T+1][b]),f(w[T][b])):(f(w[T][b+1]),f(w[T+1][b+1]),f(w[T+1][b]))}}function c(u){const _=new C;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(u),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function h(){const u=new C;for(let _=0;_<o.length;_+=3){u.x=o[_+0],u.y=o[_+1],u.z=o[_+2];const y=v(u)/2/Math.PI+.5,P=g(u)/Math.PI+.5;r.push(y,1-P)}p(),d()}function d(){for(let u=0;u<r.length;u+=6){const _=r[u+0],y=r[u+2],P=r[u+4],A=Math.max(_,y,P),w=Math.min(_,y,P);A>.9&&w<.1&&(_<.2&&(r[u+0]+=1),y<.2&&(r[u+2]+=1),P<.2&&(r[u+4]+=1))}}function f(u){o.push(u.x,u.y,u.z)}function m(u,_){const y=u*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){const u=new C,_=new C,y=new C,P=new C,A=new Rt,w=new Rt,T=new Rt;for(let S=0,b=0;S<o.length;S+=9,b+=6){u.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),y.set(o[S+6],o[S+7],o[S+8]),A.set(r[b+0],r[b+1]),w.set(r[b+2],r[b+3]),T.set(r[b+4],r[b+5]),P.copy(u).add(_).add(y).divideScalar(3);const L=v(P);x(A,b+0,u,L),x(w,b+2,_,L),x(T,b+4,y,L)}}function x(u,_,y,P){P<0&&u.x===1&&(r[_]=u.x-1),y.x===0&&y.z===0&&(r[_]=P/2/Math.PI+.5)}function v(u){return Math.atan2(u.z,-u.x)}function g(u){return Math.atan2(-u.y,Math.sqrt(u.x*u.x+u.z*u.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gf(t.vertices,t.indices,t.radius,t.details)}}class Gs extends sf{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new sf().fromJSON(s))}return this}}const r_={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let o=zm(i,0,s,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,f,m;if(n&&(o=u_(i,t,o,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let p=e;p<s;p+=e)d=i[p],f=i[p+1],d<a&&(a=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);m=Math.max(c-a,h-l),m=m!==0?32767/m:0}return Va(o,r,e,a,l,m,0),r}};function zm(i,t,e,n,s){let o,r;if(s===b_(i,t,e,n)>0)for(o=t;o<e;o+=n)r=Yp(o,i[o],i[o+1],r);else for(o=e-n;o>=t;o-=n)r=Yp(o,i[o],i[o+1],r);return r&&Hc(r,r.next)&&(Wa(r),r=r.next),r}function $o(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Hc(e,e.next)||Tn(e.prev,e,e.next)===0)){if(Wa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Va(i,t,e,n,s,o,r){if(!i)return;!r&&o&&g_(i,n,s,o);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,o?l_(i,n,s,o):a_(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Wa(i),i=c.next,a=c.next;continue}if(i=c,i===a){r?r===1?(i=c_($o(i),t,e),Va(i,t,e,n,s,o,2)):r===2&&h_(i,t,e,n,s,o):Va($o(i),t,e,n,s,o,1);break}}}function a_(i){const t=i.prev,e=i,n=i.next;if(Tn(t,e,n)>=0)return!1;const s=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=s<o?s<r?s:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,f=s>o?s>r?s:r:o>r?o:r,m=a>l?a>c?a:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=m&&_r(s,a,o,l,r,c,p.x,p.y)&&Tn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function l_(i,t,e,n){const s=i.prev,o=i,r=i.next;if(Tn(s,o,r)>=0)return!1;const a=s.x,l=o.x,c=r.x,h=s.y,d=o.y,f=r.y,m=a<l?a<c?a:c:l<c?l:c,p=h<d?h<f?h:f:d<f?d:f,x=a>l?a>c?a:c:l>c?l:c,v=h>d?h>f?h:f:d>f?d:f,g=of(m,p,t,e,n),u=of(x,v,t,e,n);let _=i.prevZ,y=i.nextZ;for(;_&&_.z>=g&&y&&y.z<=u;){if(_.x>=m&&_.x<=x&&_.y>=p&&_.y<=v&&_!==s&&_!==r&&_r(a,h,l,d,c,f,_.x,_.y)&&Tn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=x&&y.y>=p&&y.y<=v&&y!==s&&y!==r&&_r(a,h,l,d,c,f,y.x,y.y)&&Tn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=m&&_.x<=x&&_.y>=p&&_.y<=v&&_!==s&&_!==r&&_r(a,h,l,d,c,f,_.x,_.y)&&Tn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=u;){if(y.x>=m&&y.x<=x&&y.y>=p&&y.y<=v&&y!==s&&y!==r&&_r(a,h,l,d,c,f,y.x,y.y)&&Tn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function c_(i,t,e){let n=i;do{const s=n.prev,o=n.next.next;!Hc(s,o)&&Fm(s,n,n.next,o)&&Ga(s,o)&&Ga(o,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Wa(n),Wa(n.next),n=i=o),n=n.next}while(n!==i);return $o(n)}function h_(i,t,e,n,s,o){let r=i;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&M_(r,a)){let l=km(r,a);r=$o(r,r.next),l=$o(l,l.next),Va(r,t,e,n,s,o,0),Va(l,t,e,n,s,o,0);return}a=a.next}r=r.next}while(r!==i)}function u_(i,t,e,n){const s=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:i.length,c=zm(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(x_(c));for(s.sort(f_),o=0;o<s.length;o++)e=d_(s[o],e);return e}function f_(i,t){return i.x-t.x}function d_(i,t){const e=p_(i,t);if(!e)return t;const n=km(e,i);return $o(n,n.next),$o(e,e.next)}function p_(i,t){let e=t,n=-1/0,s;const o=i.x,r=i.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const f=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=o&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===o))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,d;e=s;do o>=e.x&&e.x>=l&&o!==e.x&&_r(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),Ga(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&m_(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function m_(i,t){return Tn(i.prev,i,t.prev)<0&&Tn(t.next,i,i.next)<0}function g_(i,t,e,n){let s=i;do s.z===0&&(s.z=of(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,v_(s)}function v_(i){let t,e,n,s,o,r,a,l,c=1;do{for(e=i,i=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),o?o.nextZ=s:i=s,s.prevZ=o,o=s;e=n}o.nextZ=null,c*=2}while(r>1);return i}function of(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function _r(i,t,e,n,s,o,r,a){return(s-r)*(t-a)>=(i-r)*(o-a)&&(i-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(s-r)*(n-a)}function M_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!y_(i,t)&&(Ga(i,t)&&Ga(t,i)&&__(i,t)&&(Tn(i.prev,i,t.prev)||Tn(i,t.prev,t))||Hc(i,t)&&Tn(i.prev,i,i.next)>0&&Tn(t.prev,t,t.next)>0)}function Tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Hc(i,t){return i.x===t.x&&i.y===t.y}function Fm(i,t,e,n){const s=Hl(Tn(i,t,e)),o=Hl(Tn(i,t,n)),r=Hl(Tn(e,n,i)),a=Hl(Tn(e,n,t));return!!(s!==o&&r!==a||s===0&&Bl(i,e,t)||o===0&&Bl(i,n,t)||r===0&&Bl(e,i,n)||a===0&&Bl(e,t,n))}function Bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hl(i){return i>0?1:i<0?-1:0}function y_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ga(i,t){return Tn(i.prev,i,i.next)<0?Tn(i,t,i.next)>=0&&Tn(i,i.prev,t)>=0:Tn(i,t,i.prev)<0||Tn(i,i.next,t)<0}function __(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,o=(i.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function km(i,t){const e=new rf(i.i,i.x,i.y),n=new rf(t.i,t.x,t.y),s=i.next,o=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Yp(i,t,e,n){const s=new rf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rf(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function b_(i,t,e,n){let s=0;for(let o=t,r=e-n;o<e;o+=n)s+=(i[r]-i[o])*(i[o+1]+i[r+1]),r=o;return s}class mo{static area(t){const e=t.length;let n=0;for(let s=e-1,o=0;o<e;s=o++)n+=t[s].x*t[o].y-t[o].x*t[s].y;return n*.5}static isClockWise(t){return mo.area(t)<0}static triangulateShape(t,e){const n=[],s=[],o=[];jp(t),Kp(n,t);let r=t.length;e.forEach(jp);for(let l=0;l<e.length;l++)s.push(r),r+=e[l].length,Kp(n,e[l]);const a=r_.triangulate(n,s);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function jp(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Br extends Je{constructor(t=new Gs([new Rt(.5,.5),new Rt(-.5,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:m-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,u=e.UVGenerator!==void 0?e.UVGenerator:S_;let _,y=!1,P,A,w,T;g&&(_=g.getSpacedPoints(h),y=!0,f=!1,P=g.computeFrenetFrames(h,!1),A=new C,w=new C,T=new C),f||(v=0,m=0,p=0,x=0);const S=a.extractPoints(c);let b=S.shape;const L=S.holes;if(!mo.isClockWise(b)){b=b.reverse();for(let Mt=0,nt=L.length;Mt<nt;Mt++){const R=L[Mt];mo.isClockWise(R)&&(L[Mt]=R.reverse())}}const W=mo.triangulateShape(b,L),Y=b;for(let Mt=0,nt=L.length;Mt<nt;Mt++){const R=L[Mt];b=b.concat(R)}function G(Mt,nt,R){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),Mt.clone().addScaledVector(nt,R)}const F=b.length,$=W.length;function I(Mt,nt,R){let ft,at,lt;const dt=Mt.x-nt.x,Ut=Mt.y-nt.y,_t=R.x-Mt.x,N=R.y-Mt.y,E=dt*dt+Ut*Ut,tt=dt*N-Ut*_t;if(Math.abs(tt)>Number.EPSILON){const pt=Math.sqrt(E),mt=Math.sqrt(_t*_t+N*N),vt=nt.x-Ut/pt,Nt=nt.y+dt/pt,Pt=R.x-N/mt,zt=R.y+_t/mt,ae=((Pt-vt)*N-(zt-Nt)*_t)/(dt*N-Ut*_t);ft=vt+dt*ae-Mt.x,at=Nt+Ut*ae-Mt.y;const It=ft*ft+at*at;if(It<=2)return new Rt(ft,at);lt=Math.sqrt(It/2)}else{let pt=!1;dt>Number.EPSILON?_t>Number.EPSILON&&(pt=!0):dt<-Number.EPSILON?_t<-Number.EPSILON&&(pt=!0):Math.sign(Ut)===Math.sign(N)&&(pt=!0),pt?(ft=-Ut,at=dt,lt=Math.sqrt(E)):(ft=dt,at=Ut,lt=Math.sqrt(E/2))}return new Rt(ft/lt,at/lt)}const q=[];for(let Mt=0,nt=Y.length,R=nt-1,ft=Mt+1;Mt<nt;Mt++,R++,ft++)R===nt&&(R=0),ft===nt&&(ft=0),q[Mt]=I(Y[Mt],Y[R],Y[ft]);const H=[];let X,Z=q.concat();for(let Mt=0,nt=L.length;Mt<nt;Mt++){const R=L[Mt];X=[];for(let ft=0,at=R.length,lt=at-1,dt=ft+1;ft<at;ft++,lt++,dt++)lt===at&&(lt=0),dt===at&&(dt=0),X[ft]=I(R[ft],R[lt],R[dt]);H.push(X),Z=Z.concat(X)}for(let Mt=0;Mt<v;Mt++){const nt=Mt/v,R=m*Math.cos(nt*Math.PI/2),ft=p*Math.sin(nt*Math.PI/2)+x;for(let at=0,lt=Y.length;at<lt;at++){const dt=G(Y[at],q[at],ft);j(dt.x,dt.y,-R)}for(let at=0,lt=L.length;at<lt;at++){const dt=L[at];X=H[at];for(let Ut=0,_t=dt.length;Ut<_t;Ut++){const N=G(dt[Ut],X[Ut],ft);j(N.x,N.y,-R)}}}const B=p+x;for(let Mt=0;Mt<F;Mt++){const nt=f?G(b[Mt],Z[Mt],B):b[Mt];y?(w.copy(P.normals[0]).multiplyScalar(nt.x),A.copy(P.binormals[0]).multiplyScalar(nt.y),T.copy(_[0]).add(w).add(A),j(T.x,T.y,T.z)):j(nt.x,nt.y,0)}for(let Mt=1;Mt<=h;Mt++)for(let nt=0;nt<F;nt++){const R=f?G(b[nt],Z[nt],B):b[nt];y?(w.copy(P.normals[Mt]).multiplyScalar(R.x),A.copy(P.binormals[Mt]).multiplyScalar(R.y),T.copy(_[Mt]).add(w).add(A),j(T.x,T.y,T.z)):j(R.x,R.y,d/h*Mt)}for(let Mt=v-1;Mt>=0;Mt--){const nt=Mt/v,R=m*Math.cos(nt*Math.PI/2),ft=p*Math.sin(nt*Math.PI/2)+x;for(let at=0,lt=Y.length;at<lt;at++){const dt=G(Y[at],q[at],ft);j(dt.x,dt.y,d+R)}for(let at=0,lt=L.length;at<lt;at++){const dt=L[at];X=H[at];for(let Ut=0,_t=dt.length;Ut<_t;Ut++){const N=G(dt[Ut],X[Ut],ft);y?j(N.x,N.y+_[h-1].y,_[h-1].x+R):j(N.x,N.y,d+R)}}}k(),Q();function k(){const Mt=s.length/3;if(f){let nt=0,R=F*nt;for(let ft=0;ft<$;ft++){const at=W[ft];K(at[2]+R,at[1]+R,at[0]+R)}nt=h+v*2,R=F*nt;for(let ft=0;ft<$;ft++){const at=W[ft];K(at[0]+R,at[1]+R,at[2]+R)}}else{for(let nt=0;nt<$;nt++){const R=W[nt];K(R[2],R[1],R[0])}for(let nt=0;nt<$;nt++){const R=W[nt];K(R[0]+F*h,R[1]+F*h,R[2]+F*h)}}n.addGroup(Mt,s.length/3-Mt,0)}function Q(){const Mt=s.length/3;let nt=0;ct(Y,nt),nt+=Y.length;for(let R=0,ft=L.length;R<ft;R++){const at=L[R];ct(at,nt),nt+=at.length}n.addGroup(Mt,s.length/3-Mt,1)}function ct(Mt,nt){let R=Mt.length;for(;--R>=0;){const ft=R;let at=R-1;at<0&&(at=Mt.length-1);for(let lt=0,dt=h+v*2;lt<dt;lt++){const Ut=F*lt,_t=F*(lt+1),N=nt+ft+Ut,E=nt+at+Ut,tt=nt+at+_t,pt=nt+ft+_t;bt(N,E,tt,pt)}}}function j(Mt,nt,R){l.push(Mt),l.push(nt),l.push(R)}function K(Mt,nt,R){Tt(Mt),Tt(nt),Tt(R);const ft=s.length/3,at=u.generateTopUV(n,s,ft-3,ft-2,ft-1);Wt(at[0]),Wt(at[1]),Wt(at[2])}function bt(Mt,nt,R,ft){Tt(Mt),Tt(nt),Tt(ft),Tt(nt),Tt(R),Tt(ft);const at=s.length/3,lt=u.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);Wt(lt[0]),Wt(lt[1]),Wt(lt[3]),Wt(lt[1]),Wt(lt[2]),Wt(lt[3])}function Tt(Mt){s.push(l[Mt*3+0]),s.push(l[Mt*3+1]),s.push(l[Mt*3+2])}function Wt(Mt){o.push(Mt.x),o.push(Mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return w_(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _c[s.type]().fromJSON(s)),new Br(n,t.options)}}const S_={generateTopUV:function(i,t,e,n,s){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Rt(o,r),new Rt(a,l),new Rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[s*3],m=t[s*3+1],p=t[s*3+2],x=t[o*3],v=t[o*3+1],g=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new Rt(r,1-l),new Rt(c,1-d),new Rt(f,1-p),new Rt(x,1-g)]:[new Rt(a,1-l),new Rt(h,1-d),new Rt(m,1-p),new Rt(v,1-g)]}};function w_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const o=i[n];e.shapes.push(o.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hr extends Gf{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Hr(t.radius,t.detail)}}class Wf extends Je{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,m=new C,p=new Rt;for(let x=0;x<=s;x++){for(let v=0;v<=n;v++){const g=o+v/n*r;m.x=d*Math.cos(g),m.y=d*Math.sin(g),l.push(m.x,m.y,m.z),c.push(0,0,1),p.x=(m.x/e+1)/2,p.y=(m.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let x=0;x<s;x++){const v=x*(n+1);for(let g=0;g<n;g++){const u=g+v,_=u,y=u+n+1,P=u+n+2,A=u+1;a.push(_,y,A),a.push(y,P,A)}}this.setIndex(a),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wf(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xa extends Je{constructor(t=new Gs([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],o=[],r=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(o,3)),this.setAttribute("uv",new be(r,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let m=f.shape;const p=f.holes;mo.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,g=p.length;v<g;v++){const u=p[v];mo.isClockWise(u)===!0&&(p[v]=u.reverse())}const x=mo.triangulateShape(m,p);for(let v=0,g=p.length;v<g;v++){const u=p[v];m=m.concat(u)}for(let v=0,g=m.length;v<g;v++){const u=m[v];s.push(u.x,u.y,0),o.push(0,0,1),r.push(u.x,u.y)}for(let v=0,g=x.length;v<g;v++){const u=x[v],_=u[0]+d,y=u[1]+d,P=u[2]+d;n.push(_,y,P),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return T_(e,t)}static fromJSON(t,e){const n=[];for(let s=0,o=t.shapes.length;s<o;s++){const r=e[t.shapes[s]];n.push(r)}return new Xa(n,t.curveSegments)}}function T_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class fn extends Je{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new C,f=new C,m=[],p=[],x=[],v=[];for(let g=0;g<=n;g++){const u=[],_=g/n;let y=0;g===0&&r===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){const A=P/e;d.x=-t*Math.cos(s+A*o)*Math.sin(r+_*a),d.y=t*Math.cos(r+_*a),d.z=t*Math.sin(s+A*o)*Math.sin(r+_*a),p.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),v.push(A+y,1-_),u.push(c++)}h.push(u)}for(let g=0;g<n;g++)for(let u=0;u<e;u++){const _=h[g][u+1],y=h[g][u],P=h[g+1][u],A=h[g+1][u+1];(g!==0||r>0)&&m.push(_,y,A),(g!==n-1||l<Math.PI)&&m.push(y,P,A)}this.setIndex(m),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(x,3)),this.setAttribute("uv",new be(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hs extends Je{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new C,d=new C,f=new C;for(let m=0;m<=n;m++)for(let p=0;p<=s;p++){const x=p/s*o,v=m/n*Math.PI*2;d.x=(t+e*Math.cos(v))*Math.cos(x),d.y=(t+e*Math.cos(v))*Math.sin(x),d.z=e*Math.sin(v),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){const x=(s+1)*m+p-1,v=(s+1)*(m-1)+p-1,g=(s+1)*(m-1)+p,u=(s+1)*m+p;r.push(x,v,u),r.push(v,g,u)}this.setIndex(r),this.setAttribute("position",new be(a,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Fi extends Je{constructor(t=new Nm(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,l=new C,c=new Rt;let h=new C;const d=[],f=[],m=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new be(d,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(m,2));function x(){for(let _=0;_<e;_++)v(_);v(o===!1?e:0),u(),g()}function v(_){h=t.getPointAt(_/e,h);const y=r.normals[_],P=r.binormals[_];for(let A=0;A<=s;A++){const w=A/s*Math.PI*2,T=Math.sin(w),S=-Math.cos(w);l.x=S*y.x+T*P.x,l.y=S*y.y+T*P.y,l.z=S*y.z+T*P.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){const P=(s+1)*(_-1)+(y-1),A=(s+1)*_+(y-1),w=(s+1)*_+y,T=(s+1)*(_-1)+y;p.push(P,A,T),p.push(A,w,T)}}function u(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Fi(new _c[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class E_ extends on{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Ct extends Yi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ke extends Ct{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ft(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ft(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ft(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class A_ extends Yi{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cf,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}function Vl(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function R_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function C_(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Zp(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let l=0;l!==t;++l)s[r++]=i[a+l]}return s}function Om(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class tl{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let l=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class P_ extends tl{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nd,endingEnd:Nd}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ud:o=t,a=2*e-n;break;case zd:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ud:r=t,l=2*n-e;break;case zd:r=1,l=n+s[1]-s[0];break;default:r=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),x=p*p,v=x*p,g=-f*v+2*f*x-f*p,u=(1+f)*v+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-m)*v+(1.5+m)*x+.5*p,y=m*v-m*x;for(let P=0;P!==a;++P)o[P]=g*r[h+P]+u*r[c+P]+_*r[l+P]+y*r[d+P];return o}}class L_ extends tl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)o[f]=r[c+f]*d+r[l+f]*h;return o}}class I_ extends tl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class As{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vl(e,this.TimeBufferType),this.values=Vl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Vl(t.times,Array),values:Vl(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new I_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new L_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new P_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ka:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case ah:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return ah}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&R_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ah,o=t.length-1;let r=1;for(let a=1;a<o;++a){let l=!1;const c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{const d=a*n,f=d-n,m=d+n;for(let p=0;p!==n;++p){const x=e[d+p];if(x!==e[f+p]||x!==e[m+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];const d=a*n,f=r*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,l=r*n,c=0;c!==n;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}As.prototype.TimeBufferType=Float32Array;As.prototype.ValueBufferType=Float32Array;As.prototype.DefaultInterpolation=Oa;class Kr extends As{constructor(t,e,n){super(t,e,n)}}Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=ka;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;class Bm extends As{}Bm.prototype.ValueTypeName="color";class Vr extends As{}Vr.prototype.ValueTypeName="number";class D_ extends tl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e);let c=t*a;for(let h=c+a;c!==h;c+=4)Ri.slerpFlat(o,0,r,c-a,r,c,l);return o}}class Gr extends As{InterpolantFactoryMethodLinear(t){return new D_(this.times,this.values,this.getValueSize(),t)}}Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zr extends As{constructor(t,e,n){super(t,e,n)}}Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=ka;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;class Wr extends As{}Wr.prototype.ValueTypeName="vector";class N_{constructor(t="",e=-1,n=[],s=o1){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=$i(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(z_(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(As.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let l=[],c=[];l.push((a+o-1)%o,a,(a+1)%o),c.push(0,1,0);const h=C_(l);l=Zp(l,1,h),c=Zp(c,1,h),!s&&l[0]===0&&(l.push(o),c.push(c[0])),r.push(new Vr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){const c=t[a],h=c.name.match(o);if(h&&h.length>1){const d=h[1];let f=s[d];f||(s[d]=f=[]),f.push(c)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(d,f,m,p,x){if(m.length!==0){const v=[],g=[];Om(m,v,g,p),v.length!==0&&x.push(new d(f,v,g))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let d=0;d<c.length;d++){const f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const m={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)m[f[p].morphTargets[x]]=-1;for(const x in m){const v=[],g=[];for(let u=0;u!==f[p].morphTargets.length;++u){const _=f[p];v.push(_.time),g.push(_.morphTarget===x?1:0)}s.push(new Vr(".morphTargetInfluence["+x+"]",v,g))}l=m.length*r}else{const m=".bones["+e[d].name+"]";n(Wr,m+".position",f,"pos",s),n(Gr,m+".quaternion",f,"rot",s),n(Wr,m+".scale",f,"scl",s)}}return s.length===0?null:new this(o,l,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function U_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vr;case"vector":case"vector2":case"vector3":case"vector4":return Wr;case"color":return Bm;case"quaternion":return Gr;case"bool":case"boolean":return Kr;case"string":return Zr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function z_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=U_(i.type);if(i.times===void 0){const e=[],n=[];Om(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class F_{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],p=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null}}}const k_=new F_;class Jr{constructor(t){this.manager=t!==void 0?t:k_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fs={};class O_ extends Error{constructor(t,e){super(t),this.response=e}}class Hm extends Jr{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=fo.get(t);if(o!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(o),this.manager.itemEnd(t)},0),o;if(Fs[t]!==void 0){Fs[t].push({onLoad:e,onProgress:n,onError:s});return}Fs[t]=[],Fs[t].push({onLoad:e,onProgress:n,onError:s});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Fs[t],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=f?parseInt(f):0,p=m!==0;let x=0;const v=new ReadableStream({start(g){u();function u(){d.read().then(({done:_,value:y})=>{if(_)g.close();else{x+=y.byteLength;const P=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:m});for(let A=0,w=h.length;A<w;A++){const T=h[A];T.onProgress&&T.onProgress(P)}g.enqueue(y),u()}},_=>{g.error(_)})}}});return new Response(v)}else throw new O_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(p=>m.decode(p))}}}).then(c=>{fo.add(t,c);const h=Fs[t];delete Fs[t];for(let d=0,f=h.length;d<f;d++){const m=h[d];m.onLoad&&m.onLoad(c)}}).catch(c=>{const h=Fs[t];if(h===void 0)throw this.manager.itemError(t),c;delete Fs[t];for(let d=0,f=h.length;d<f;d++){const m=h[d];m.onError&&m.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class B_ extends Jr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=fo.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ba("img");function l(){h(),fo.add(t,this),e&&e(this),o.manager.itemEnd(t)}function c(d){h(),s&&s(d),o.manager.itemError(t),o.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class H_ extends Jr{constructor(t){super(t)}load(t,e,n,s){const o=new Gn,r=new B_(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Vc extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class V_ extends Vc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Vh=new xe,Jp=new C,Qp=new C;class Xf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new If,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jp),Qp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qp),e.updateMatrixWorld(),Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class G_ extends Xf{constructor(){super(new pi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=kr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Vm extends Vc{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new G_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const t0=new xe,ua=new C,Gh=new C;class W_ extends Xf{constructor(){super(new pi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ua.setFromMatrixPosition(t.matrixWorld),n.position.copy(ua),Gh.copy(n.position),Gh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Gh),n.updateMatrixWorld(),s.makeTranslation(-ua.x,-ua.y,-ua.z),t0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(t0)}}class el extends Vc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new W_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class X_ extends Xf{constructor(){super(new zc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gm extends Vc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new X_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Da{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,s=t.length;n<s;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class q_ extends Jr{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=fo.get(t);if(r!==void 0){if(o.manager.itemStart(t),r.then){r.then(c=>{e&&e(c),o.manager.itemEnd(t)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(o.options,{colorSpaceConversion:"none"}))}).then(function(c){return fo.add(t,c),e&&e(c),o.manager.itemEnd(t),c}).catch(function(c){s&&s(c),fo.remove(t),o.manager.itemError(t),o.manager.itemEnd(t)});fo.add(t,l),o.manager.itemStart(t)}}class Wm{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=e0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=e0();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function e0(){return performance.now()}const qf="\\[\\]\\.:\\/",$_=new RegExp("["+qf+"]","g"),$f="[^"+qf+"]",Y_="[^"+qf.replace("\\.","")+"]",j_=/((?:WC+[\/:])*)/.source.replace("WC",$f),K_=/(WCOD+)?/.source.replace("WCOD",Y_),Z_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$f),J_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$f),Q_=new RegExp("^"+j_+K_+Z_+J_+"$"),tb=["material","materials","bones","map"];class eb{constructor(t,e,n){const s=n||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class hn{constructor(t,e,n){this.path=e,this.parsedPath=n||hn.parseTrackName(e),this.node=hn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new hn.Composite(t,e,n):new hn(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($_,"")}static parseTrackName(t){const e=Q_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);tb.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=hn.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[s];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}hn.Composite=eb;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const n0=new xe;class Xm{constructor(t,e,n=0,s=1/0){this.ray=new Za(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return n0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n0),this}intersectObject(t,e=!0,n=[]){return af(t,this,n,e),n.sort(i0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)af(t[s],this,n,e);return n.sort(i0),n}}function i0(i,t){return i.distance-t.distance}function af(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)af(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yf);class Gc extends ht{constructor(){const t=Gc.SkyShader,e=new on({name:t.name,uniforms:ls.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:ei,depthWrite:!1});super(new ze(1,1,1),e),this.isSky=!0}}Gc.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new C},up:{value:new C(0,1,0)}},vertexShader:`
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

		}`};const Na={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nb=new zc(-1,1,1,-1,0,1);class ib extends Je{constructor(){super(),this.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new be([0,2,0,0,2,0],2))}}const sb=new ib;class Wc{constructor(t){this._mesh=new ht(sb,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,nb)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Yf extends Yo{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ls.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Wc(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class s0 extends Yo{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class ob extends Yo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class rb{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Rt);this._width=n.width,this._height=n.height,e=new Ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ui}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yf(Na),this.copyPass.material.blending=ti,this.clock=new Wm}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}s0!==void 0&&(r instanceof s0?n=!0:r instanceof ob&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ab extends Yo{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ft}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const lb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ft(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Xr extends Yo{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Rt(t.x,t.y):new Rt(256,256),this.clearColor=new Ft(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ti(o,r,{type:Ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const f=new Ti(o,r,{type:Ui});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const m=new Ti(o,r,{type:Ui});m.texture.name="UnrealBloomPass.v"+d,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),o=Math.round(o/2),r=Math.round(r/2)}const a=lb;this.highPassUniforms=ls.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Rt(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=Na;this.copyUniforms=ls.clone(h.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Ni,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ft,this.oldClearAlpha=1,this.basic=new En,this.fsQuad=new Wc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new Rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new on({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Rt(.5,.5)},direction:{value:new Rt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(t){return new on({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Xr.BlurDirectionX=new Rt(1,0);Xr.BlurDirectionY=new Rt(0,1);const cb={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class hb extends Yo{constructor(){super();const t=cb;this.uniforms=ls.clone(t.uniforms),this.material=new E_({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Wc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ge.getTransfer(this._outputColorSpace)===ln&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Y0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===j0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_f?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===K0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Z0&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Gl={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Rt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new xe},cameraProjectionMatrixInverse:{value:new xe},cameraWorldMatrix:{value:new xe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new C(-1,-1,-1)},sceneBoxMax:{value:new C(1,1,1)}},vertexShader:`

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
		}`},Wl={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},Wh={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function ub(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=fb(t),n=e.length,s=new Uint8Array(n*4);for(let r=0;r<n;++r){const a=e[r],l=2*Math.PI*a/n,c=new C(Math.cos(l),Math.sin(l),0).normalize();s[r*4]=(c.x*.5+.5)*255,s[r*4+1]=(c.y*.5+.5)*255,s[r*4+2]=127,s[r*4+3]=255}const o=new Oc(s,t,t);return o.wrapS=Wn,o.wrapT=Wn,o.needsUpdate=!0,o}function fb(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),o=t-1;for(let r=1;r<=e;){if(s===-1&&o===t?(o=t-2,s=0):(o===t&&(o=0),s<0&&(s=t-1)),n[s*t+o]!==0){o-=2,s++;continue}else n[s*t+o]=r++;o++,s--}return n}const Xl={defines:{SAMPLES:16,SAMPLE_VECTORS:qm(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Rt},cameraProjectionMatrixInverse:{value:new xe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function qm(i,t,e){const n=db(i,t,e);let s="vec3[SAMPLES](";for(let o=0;o<i;o++){const r=n[o];s+=`vec3(${r.x}, ${r.y}, ${r.z})${o<i-1?",":")"}`}return s}function db(i,t,e){const n=[];for(let s=0;s<i;s++){const o=2*Math.PI*t*s/i,r=Math.pow(s/(i-1),e);n.push(new C(Math.cos(o),Math.sin(o),r))}return n}class pb{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,n){return t[0]*e+t[1]*n}dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}dot4(t,e,n,s,o){return t[0]*e+t[1]*n+t[2]*s+t[3]*o}noise(t,e){let n,s,o;const r=.5*(Math.sqrt(3)-1),a=(t+e)*r,l=Math.floor(t+a),c=Math.floor(e+a),h=(3-Math.sqrt(3))/6,d=(l+c)*h,f=l-d,m=c-d,p=t-f,x=e-m;let v,g;p>x?(v=1,g=0):(v=0,g=1);const u=p-v+h,_=x-g+h,y=p-1+2*h,P=x-1+2*h,A=l&255,w=c&255,T=this.perm[A+this.perm[w]]%12,S=this.perm[A+v+this.perm[w+g]]%12,b=this.perm[A+1+this.perm[w+1]]%12;let L=.5-p*p-x*x;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[T],p,x));let z=.5-u*u-_*_;z<0?s=0:(z*=z,s=z*z*this.dot(this.grad3[S],u,_));let W=.5-y*y-P*P;return W<0?o=0:(W*=W,o=W*W*this.dot(this.grad3[b],y,P)),70*(n+s+o)}noise3d(t,e,n){let s,o,r,a;const c=(t+e+n)*.3333333333333333,h=Math.floor(t+c),d=Math.floor(e+c),f=Math.floor(n+c),m=1/6,p=(h+d+f)*m,x=h-p,v=d-p,g=f-p,u=t-x,_=e-v,y=n-g;let P,A,w,T,S,b;u>=_?_>=y?(P=1,A=0,w=0,T=1,S=1,b=0):u>=y?(P=1,A=0,w=0,T=1,S=0,b=1):(P=0,A=0,w=1,T=1,S=0,b=1):_<y?(P=0,A=0,w=1,T=0,S=1,b=1):u<y?(P=0,A=1,w=0,T=0,S=1,b=1):(P=0,A=1,w=0,T=1,S=1,b=0);const L=u-P+m,z=_-A+m,W=y-w+m,Y=u-T+2*m,G=_-S+2*m,F=y-b+2*m,$=u-1+3*m,I=_-1+3*m,q=y-1+3*m,H=h&255,X=d&255,Z=f&255,B=this.perm[H+this.perm[X+this.perm[Z]]]%12,k=this.perm[H+P+this.perm[X+A+this.perm[Z+w]]]%12,Q=this.perm[H+T+this.perm[X+S+this.perm[Z+b]]]%12,ct=this.perm[H+1+this.perm[X+1+this.perm[Z+1]]]%12;let j=.6-u*u-_*_-y*y;j<0?s=0:(j*=j,s=j*j*this.dot3(this.grad3[B],u,_,y));let K=.6-L*L-z*z-W*W;K<0?o=0:(K*=K,o=K*K*this.dot3(this.grad3[k],L,z,W));let bt=.6-Y*Y-G*G-F*F;bt<0?r=0:(bt*=bt,r=bt*bt*this.dot3(this.grad3[Q],Y,G,F));let Tt=.6-$*$-I*I-q*q;return Tt<0?a=0:(Tt*=Tt,a=Tt*Tt*this.dot3(this.grad3[ct],$,I,q)),32*(s+o+r+a)}noise4d(t,e,n,s){const o=this.grad4,r=this.simplex,a=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,d,f,m,p;const x=(t+e+n+s)*l,v=Math.floor(t+x),g=Math.floor(e+x),u=Math.floor(n+x),_=Math.floor(s+x),y=(v+g+u+_)*c,P=v-y,A=g-y,w=u-y,T=_-y,S=t-P,b=e-A,L=n-w,z=s-T,W=S>b?32:0,Y=S>L?16:0,G=b>L?8:0,F=S>z?4:0,$=b>z?2:0,I=L>z?1:0,q=W+Y+G+F+$+I,H=r[q][0]>=3?1:0,X=r[q][1]>=3?1:0,Z=r[q][2]>=3?1:0,B=r[q][3]>=3?1:0,k=r[q][0]>=2?1:0,Q=r[q][1]>=2?1:0,ct=r[q][2]>=2?1:0,j=r[q][3]>=2?1:0,K=r[q][0]>=1?1:0,bt=r[q][1]>=1?1:0,Tt=r[q][2]>=1?1:0,Wt=r[q][3]>=1?1:0,Mt=S-H+c,nt=b-X+c,R=L-Z+c,ft=z-B+c,at=S-k+2*c,lt=b-Q+2*c,dt=L-ct+2*c,Ut=z-j+2*c,_t=S-K+3*c,N=b-bt+3*c,E=L-Tt+3*c,tt=z-Wt+3*c,pt=S-1+4*c,mt=b-1+4*c,vt=L-1+4*c,Nt=z-1+4*c,Pt=v&255,zt=g&255,ae=u&255,It=_&255,Ht=a[Pt+a[zt+a[ae+a[It]]]]%32,Bt=a[Pt+H+a[zt+X+a[ae+Z+a[It+B]]]]%32,ne=a[Pt+k+a[zt+Q+a[ae+ct+a[It+j]]]]%32,te=a[Pt+K+a[zt+bt+a[ae+Tt+a[It+Wt]]]]%32,_e=a[Pt+1+a[zt+1+a[ae+1+a[It+1]]]]%32;let ye=.6-S*S-b*b-L*L-z*z;ye<0?h=0:(ye*=ye,h=ye*ye*this.dot4(o[Ht],S,b,L,z));let Pe=.6-Mt*Mt-nt*nt-R*R-ft*ft;Pe<0?d=0:(Pe*=Pe,d=Pe*Pe*this.dot4(o[Bt],Mt,nt,R,ft));let J=.6-at*at-lt*lt-dt*dt-Ut*Ut;J<0?f=0:(J*=J,f=J*J*this.dot4(o[ne],at,lt,dt,Ut));let Gt=.6-_t*_t-N*N-E*E-tt*tt;Gt<0?m=0:(Gt*=Gt,m=Gt*Gt*this.dot4(o[te],_t,N,E,tt));let yt=.6-pt*pt-mt*mt-vt*vt-Nt*Nt;return yt<0?p=0:(yt*=yt,p=yt*yt*this.dot4(o[_e],pt,mt,vt,Nt)),27*(h+d+f+m+p)}}class vs extends Yo{constructor(t,e,n,s,o,r,a){super(),this.width=n!==void 0?n:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ub(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new Ti(this.width,this.height,{type:Ui}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new on({defines:Object.assign({},Gl.defines),uniforms:ls.clone(Gl.uniforms),vertexShader:Gl.vertexShader,fragmentShader:Gl.fragmentShader,blending:ti,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new A_,this.normalMaterial.blending=ti,this.pdMaterial=new on({defines:Object.assign({},Xl.defines),uniforms:ls.clone(Xl.uniforms),vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new on({defines:Object.assign({},Wl.defines),uniforms:ls.clone(Wl.uniforms),vertexShader:Wl.vertexShader,fragmentShader:Wl.fragmentShader,blending:ti}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new on({uniforms:ls.clone(Na.uniforms),vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:mu,blendDst:xa,blendEquation:rs,blendSrcAlpha:pu,blendDstAlpha:xa,blendEquationAlpha:rs}),this.blendMaterial=new on({uniforms:ls.clone(Wh.uniforms),vertexShader:Wh.vertexShader,fragmentShader:Wh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:X0,blendSrc:mu,blendDst:xa,blendEquation:rs,blendSrcAlpha:pu,blendDstAlpha:xa,blendEquationAlpha:rs}),this.fsQuad=new Wc(null),this.originalClearColor=new Ft,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),r!==void 0&&this.updateGtaoMaterial(r),a!==void 0&&this.updatePdMaterial(a)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new Nf,this.depthTexture.format=qo,this.depthTexture.type=Xo,this.normalRenderTarget=new Ti(this.width,this.height,{minFilter:ni,magFilter:ni,type:Ui,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=qm(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case vs.OUTPUT.Off:break;case vs.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ti,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case vs.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=ti,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case vs.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=ti,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case vs.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case vs.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ti,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case vs.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=ti,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(t,e,n,s,o){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}renderOverride(t,e,n,s,o){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),a=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,o=e.clearAlpha||o,s!=null&&(t.setClearColor(s),t.setClearAlpha(o||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=a,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){e.set(n,n.visible),(n.isPoints||n.isLine)&&(n.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){const s=e.get(n);n.visible=s}),e.clear()}generateNoise(t=64){const e=new pb,n=t*t*4,s=new Uint8Array(n);for(let r=0;r<t;r++)for(let a=0;a<t;a++){const l=r,c=a;s[(r*t+a)*4]=(e.noise(l,c)*.5+.5)*255,s[(r*t+a)*4+1]=(e.noise(l+t,c)*.5+.5)*255,s[(r*t+a)*4+2]=(e.noise(l,c+t)*.5+.5)*255,s[(r*t+a)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}const o=new Oc(s,t,t,Di,Ss);return o.wrapS=Wn,o.wrapT=Wn,o.needsUpdate=!0,o}}vs.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};function mb(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),s=i.getAttribute("position"),o=n?n.count:s.count;let r=0;const a=Object.keys(i.attributes),l={},c={},h=[],d=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let u=0,_=a.length;u<_;u++){const y=a[u],P=i.attributes[y];l[y]=new P.constructor(new P.array.constructor(P.count*P.itemSize),P.itemSize,P.normalized);const A=i.morphAttributes[y];A&&(c[y]||(c[y]=[]),A.forEach((w,T)=>{const S=new w.array.constructor(w.count*w.itemSize);c[y][T]=new w.constructor(S,w.itemSize,w.normalized)}))}const m=t*.5,p=Math.log10(1/t),x=Math.pow(10,p),v=m*x;for(let u=0;u<o;u++){const _=n?n.getX(u):u;let y="";for(let P=0,A=a.length;P<A;P++){const w=a[P],T=i.getAttribute(w),S=T.itemSize;for(let b=0;b<S;b++)y+=`${~~(T[d[b]](_)*x+v)},`}if(y in e)h.push(e[y]);else{for(let P=0,A=a.length;P<A;P++){const w=a[P],T=i.getAttribute(w),S=i.morphAttributes[w],b=T.itemSize,L=l[w],z=c[w];for(let W=0;W<b;W++){const Y=d[W],G=f[W];if(L[G](r,T[Y](_)),S)for(let F=0,$=S.length;F<$;F++)z[F][G](r,S[F][Y](_))}}e[y]=r,h.push(r),r++}}const g=i.clone();for(const u in i.attributes){const _=l[u];if(g.setAttribute(u,new _.constructor(_.array.slice(0,r*_.itemSize),_.itemSize,_.normalized)),u in c)for(let y=0;y<c[u].length;y++){const P=c[u][y];g.morphAttributes[u][y]=new P.constructor(P.array.slice(0,r*P.itemSize),P.itemSize,P.normalized)}}return g.setIndex(h),g}function o0(i,t){if(t===r1)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===Zu||t===cm){let e=i.getIndex();if(e===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)r.push(l);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=e.count-2,s=[];if(t===Zu)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const o=i.clone();return o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function $m(i,t=Math.PI/3){const e=Math.cos(t),n=(1+1e-10)*100,s=[new C,new C,new C],o=new C,r=new C,a=new C,l=new C;function c(x){const v=~~(x.x*n),g=~~(x.y*n),u=~~(x.z*n);return`${v},${g},${u}`}const h=i.index?i.toNonIndexed():i,d=h.attributes.position,f={};for(let x=0,v=d.count/3;x<v;x++){const g=3*x,u=s[0].fromBufferAttribute(d,g+0),_=s[1].fromBufferAttribute(d,g+1),y=s[2].fromBufferAttribute(d,g+2);o.subVectors(y,_),r.subVectors(u,_);const P=new C().crossVectors(o,r).normalize();for(let A=0;A<3;A++){const w=s[A],T=c(w);T in f||(f[T]=[]),f[T].push(P)}}const m=new Float32Array(d.count*3),p=new Oe(m,3,!1);for(let x=0,v=d.count/3;x<v;x++){const g=3*x,u=s[0].fromBufferAttribute(d,g+0),_=s[1].fromBufferAttribute(d,g+1),y=s[2].fromBufferAttribute(d,g+2);o.subVectors(y,_),r.subVectors(u,_),a.crossVectors(o,r).normalize();for(let P=0;P<3;P++){const A=s[P],w=c(A),T=f[w];l.set(0,0,0);for(let S=0,b=T.length;S<b;S++){const L=T[S];a.dot(L)>e&&l.add(L)}l.normalize(),p.setXYZ(g+P,l.x,l.y,l.z)}}return h.setAttribute("normal",p),h}class gb extends Jr{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new _b(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new Lb(e)}),this.register(function(e){return new Ib(e)}),this.register(function(e){return new Db(e)}),this.register(function(e){return new wb(e)}),this.register(function(e){return new Tb(e)}),this.register(function(e){return new Eb(e)}),this.register(function(e){return new Ab(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new Rb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new Pb(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new Nb(e)}),this.register(function(e){return new Ub(e)})}load(t,e,n,s){const o=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Da.extractUrlBase(t);r=Da.resolveURL(c,this.path)}else r=Da.extractUrlBase(t);this.manager.itemStart(t);const a=function(c){s?s(c):console.error(c),o.manager.itemError(t),o.manager.itemEnd(t)},l=new Hm(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{o.parse(c,r,function(h){e(h),o.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let o;const r={},a={},l=new TextDecoder;if(typeof t=="string")o=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Ym){try{r[Fe.KHR_BINARY_GLTF]=new zb(t)}catch(d){s&&s(d);return}o=JSON.parse(r[Fe.KHR_BINARY_GLTF].content)}else o=JSON.parse(l.decode(t));else o=t;if(o.asset===void 0||o.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new jb(o,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const d=this.pluginCallbacks[h](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,r[d.name]=!0}if(o.extensionsUsed)for(let h=0;h<o.extensionsUsed.length;++h){const d=o.extensionsUsed[h],f=o.extensionsRequired||[];switch(d){case Fe.KHR_MATERIALS_UNLIT:r[d]=new Mb;break;case Fe.KHR_DRACO_MESH_COMPRESSION:r[d]=new Fb(o,this.dracoLoader);break;case Fe.KHR_TEXTURE_TRANSFORM:r[d]=new kb;break;case Fe.KHR_MESH_QUANTIZATION:r[d]=new Ob;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(r),c.setPlugins(a),c.parse(n,s)}parseAsync(t,e){const n=this;return new Promise(function(s,o){n.parse(t,e,s,o)})}}function vb(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}const Fe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class xb{constructor(t){this.parser=t,this.name=Fe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){const o=e[n];o.extensions&&o.extensions[this.name]&&o.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,o.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let s=e.cache.get(n);if(s)return s;const o=e.json,l=((o.extensions&&o.extensions[this.name]||{}).lights||[])[t];let c;const h=new Ft(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],gi);const d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Gm(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new el(h),c.distance=d;break;case"spot":c=new Vm(h),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Bs(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),s=Promise.resolve(c),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,o=n.json.nodes[t],a=(o.extensions&&o.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(e.cache,a,l)})}}class Mb{constructor(){this.name=Fe.KHR_MATERIALS_UNLIT}getMaterialType(){return En}extendParams(t,e,n){const s=[];t.color=new Ft(1,1,1),t.opacity=1;const o=e.pbrMetallicRoughness;if(o){if(Array.isArray(o.baseColorFactor)){const r=o.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],gi),t.opacity=r[3]}o.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",o.baseColorTexture,ke))}return Promise.all(s)}}class yb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name].emissiveStrength;return o!==void 0&&(e.emissiveIntensity=o),Promise.resolve()}}class _b{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(o.push(n.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const a=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Rt(a,a)}return Promise.all(o)}}class bb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return e.dispersion=o.dispersion!==void 0?o.dispersion:0,Promise.resolve()}}class Sb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&o.push(n.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(o)}}class wb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[];e.sheenColor=new Ft(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=s.extensions[this.name];if(r.sheenColorFactor!==void 0){const a=r.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],gi)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&o.push(n.assignTexture(e,"sheenColorMap",r.sheenColorTexture,ke)),r.sheenRoughnessTexture!==void 0&&o.push(n.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(o)}}class Tb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&o.push(n.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(o)}}class Eb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&o.push(n.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const a=r.attenuationColor||[1,1,1];return e.attenuationColor=new Ft().setRGB(a[0],a[1],a[2],gi),Promise.all(o)}}class Ab{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const s=this.parser.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=s.extensions[this.name];return e.ior=o.ior!==void 0?o.ior:1.5,Promise.resolve()}}class Rb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&o.push(n.assignTexture(e,"specularIntensityMap",r.specularTexture));const a=r.specularColorFactor||[1,1,1];return e.specularColor=new Ft().setRGB(a[0],a[1],a[2],gi),r.specularColorTexture!==void 0&&o.push(n.assignTexture(e,"specularColorMap",r.specularColorTexture,ke)),Promise.all(o)}}class Cb{constructor(t){this.parser=t,this.name=Fe.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&o.push(n.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(o)}}class Pb{constructor(t){this.parser=t,this.name=Fe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Ke}extendMaterialParams(t,e){const n=this.parser,s=n.json.materials[t];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const o=[],r=s.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&o.push(n.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(o)}}class Lb{constructor(t){this.parser=t,this.name=Fe.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;const o=s.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,o.source,r)}}class Ib{constructor(t){this.parser=t,this.name=Fe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,s=n.json,o=s.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=s.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Db{constructor(t){this.parser=t,this.name=Fe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,s=n.json,o=s.textures[t];if(!o.extensions||!o.extensions[e])return null;const r=o.extensions[e],a=s.images[r.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(t,r.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Nb{constructor(t){this.name=Fe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],o=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return o.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,d=s.byteStride,f=new Uint8Array(a,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,d,f,s.mode,s.filter).then(function(m){return m.buffer}):r.ready.then(function(){const m=new ArrayBuffer(h*d);return r.decodeGltfBuffer(new Uint8Array(m),h,d,f,s.mode,s.filter),m})})}else return null}}class Ub{constructor(t){this.name=Fe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=e.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Wi.TRIANGLES&&c.mode!==Wi.TRIANGLE_STRIP&&c.mode!==Wi.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=n.extensions[this.name].attributes,a=[],l={};for(const c in r)a.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(c=>{const h=c.pop(),d=h.isGroup?h.children:[h],f=c[0].count,m=[];for(const p of d){const x=new xe,v=new C,g=new Ri,u=new C(1,1,1),_=new Ms(p.geometry,p.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,y),l.SCALE&&u.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,x.compose(v,g,u));for(const y in l)if(y==="_COLOR_0"){const P=l[y];_.instanceColor=new ef(P.array,P.itemSize,P.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,l[y]);yn.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),m.push(_)}return h.isGroup?(h.clear(),h.add(...m),h):m[0]}))}}const Ym="glTF",fa=12,r0={JSON:1313821514,BIN:5130562};class zb{constructor(t){this.name=Fe.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,fa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Ym)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-fa,o=new DataView(t,fa);let r=0;for(;r<s;){const a=o.getUint32(r,!0);r+=4;const l=o.getUint32(r,!0);if(r+=4,l===r0.JSON){const c=new Uint8Array(t,fa+r,a);this.content=n.decode(c)}else if(l===r0.BIN){const c=fa+r;this.body=t.slice(c,c+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Fb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Fe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,s=this.dracoLoader,o=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,a={},l={},c={};for(const h in r){const d=lf[h]||h.toLowerCase();a[d]=r[h]}for(const h in t.attributes){const d=lf[h]||h.toLowerCase();if(r[h]!==void 0){const f=n.accessors[t.attributes[h]],m=Rr[f.componentType];c[d]=m.name,l[d]=f.normalized===!0}}return e.getDependency("bufferView",o).then(function(h){return new Promise(function(d,f){s.decodeDracoFile(h,function(m){for(const p in m.attributes){const x=m.attributes[p],v=l[p];v!==void 0&&(x.normalized=v)}d(m)},a,c,gi,f)})})}}class kb{constructor(){this.name=Fe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Ob{constructor(){this.name=Fe.KHR_MESH_QUANTIZATION}}class jm extends tl{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s*3+s;for(let r=0;r!==s;r++)e[r]=n[o+r];return e}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-e,d=(n-e)/h,f=d*d,m=f*d,p=t*c,x=p-c,v=-2*m+3*f,g=m-f,u=1-v,_=g-f+d;for(let y=0;y!==a;y++){const P=r[x+y+a],A=r[x+y+l]*h,w=r[p+y+a],T=r[p+y]*h;o[y]=u*P+_*A+v*w+g*T}return o}}const Bb=new Ri;class Hb extends jm{interpolate_(t,e,n,s){const o=super.interpolate_(t,e,n,s);return Bb.fromArray(o).normalize().toArray(o),o}}const Wi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},a0={9728:ni,9729:wi,9984:Q0,9985:oc,9986:Ma,9987:Hs},l0={33071:uo,33648:vc,10497:Wn},Xh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},lf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},io={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vb={CUBICSPLINE:void 0,LINEAR:Oa,STEP:ka},qh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Gb(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:js})),i.DefaultMaterial}function Do(i,t,e){for(const n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Bs(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Wb(i,t,e){let n=!1,s=!1,o=!1;for(let c=0,h=t.length;c<h;c++){const d=t[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(o=!0),n&&s&&o)break}if(!n&&!s&&!o)return Promise.resolve(i);const r=[],a=[],l=[];for(let c=0,h=t.length;c<h;c++){const d=t[c];if(n){const f=d.POSITION!==void 0?e.getDependency("accessor",d.POSITION):i.attributes.position;r.push(f)}if(s){const f=d.NORMAL!==void 0?e.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(f)}if(o){const f=d.COLOR_0!==void 0?e.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l)]).then(function(c){const h=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=d),o&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Xb(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function qb(i){let t;const e=i.extensions&&i.extensions[Fe.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+$h(e.attributes):t=i.indices+":"+$h(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+$h(i.targets[n]);return t}function $h(i){let t="";const e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function cf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function $b(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Yb=new xe;class jb{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new vb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,o=!1,r=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,o=a.indexOf("Firefox")>-1,r=o?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||o&&r<98?this.textureLoader=new H_(this.options.manager):this.textureLoader=new q_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Hm(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,s=this.json,o=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){const a={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:n,userData:{}};return Do(o,a,s),Bs(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,o=e.length;s<o;s++){const r=e[s].joints;for(let a=0,l=r.length;a<l;a++)t[r[a]].isBone=!0}for(let s=0,o=t.length;s<o;s++){const r=t[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const s=n.clone(),o=(r,a)=>{const l=this.associations.get(r);l!=null&&this.associations.set(a,l);for(const[c,h]of r.children.entries())o(h,a.children[c])};return o(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const s=t(e[n]);if(s)return s}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let s=0;s<e.length;s++){const o=t(e[s]);o&&n.push(o)}return n}getDependency(t,e){const n=t+":"+e;let s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(o){return o.loadNode&&o.loadNode(e)});break;case"mesh":s=this._invokeOne(function(o){return o.loadMesh&&o.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(o){return o.loadBufferView&&o.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(o){return o.loadMaterial&&o.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(o){return o.loadTexture&&o.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(o){return o.loadAnimation&&o.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(o){return o!=this&&o.getDependency&&o.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(o,r){return n.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Fe.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(o,r){n.load(Da.resolveURL(e.uri,s.path),o,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const s=e.byteLength||0,o=e.byteOffset||0;return n.slice(o,o+s)})}loadAccessor(t){const e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){const r=Xh[s.type],a=Rr[s.componentType],l=s.normalized===!0,c=new a(s.count*r);return Promise.resolve(new Oe(c,r,l))}const o=[];return s.bufferView!==void 0?o.push(this.getDependency("bufferView",s.bufferView)):o.push(null),s.sparse!==void 0&&(o.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),o.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(o).then(function(r){const a=r[0],l=Xh[s.type],c=Rr[s.componentType],h=c.BYTES_PER_ELEMENT,d=h*l,f=s.byteOffset||0,m=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let x,v;if(m&&m!==d){const g=Math.floor(f/m),u="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let _=e.cache.get(u);_||(x=new c(a,g*m,s.count*m/h),_=new Rm(x,m/h),e.cache.add(u,_)),v=new Ha(_,l,f%m/h,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),v=new Oe(x,l,p);if(s.sparse!==void 0){const g=Xh.SCALAR,u=Rr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,P=new u(r[1],_,s.sparse.count*g),A=new c(r[2],y,s.sparse.count*l);a!==null&&(v=new Oe(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let w=0,T=P.length;w<T;w++){const S=P[w];if(v.setX(S,A[w*l]),l>=2&&v.setY(S,A[w*l+1]),l>=3&&v.setZ(S,A[w*l+2]),l>=4&&v.setW(S,A[w*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=p}return v})}loadTexture(t){const e=this.json,n=this.options,o=e.textures[t].source,r=e.images[o];let a=this.textureLoader;if(r.uri){const l=n.manager.getHandler(r.uri);l!==null&&(a=l)}return this.loadTextureImage(t,o,a)}loadTextureImage(t,e,n){const s=this,o=this.json,r=o.textures[t],a=o.images[e],l=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(o.samplers||{})[r.sampler]||{};return h.magFilter=a0[f.magFilter]||wi,h.minFilter=a0[f.minFilter]||Hs,h.wrapS=l0[f.wrapS]||Wn,h.wrapT=l0[f.wrapT]||Wn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==ni&&h.minFilter!==wi,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const n=this,s=this.json,o=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(d=>d.clone());const r=s.images[t],a=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=n.getDependency("bufferView",r.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:r.mimeType});return l=a.createObjectURL(f),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(d){return new Promise(function(f,m){let p=f;e.isImageBitmapLoader===!0&&(p=function(x){const v=new Gn(x);v.needsUpdate=!0,f(v)}),e.load(Da.resolveURL(d,o.path),p,void 0,m)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),Bs(d,r),d.userData.mimeType=r.mimeType||$b(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[t]=h,h}assignTexture(t,e,n,s){const o=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(r=r.clone(),r.channel=n.texCoord),o.extensions[Fe.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Fe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=o.associations.get(r);r=o.extensions[Fe.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),o.associations.set(r,l)}}return s!==void 0&&(r.colorSpace=s),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const s=e.attributes.tangent===void 0,o=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Of,Yi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(t.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Bc,Yi.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||o||r){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),o&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),o&&(l.vertexColors=!0),r&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}t.material=n}getMaterialType(){return Ct}loadMaterial(t){const e=this,n=this.json,s=this.extensions,o=n.materials[t];let r;const a={},l=o.extensions||{},c=[];if(l[Fe.KHR_MATERIALS_UNLIT]){const d=s[Fe.KHR_MATERIALS_UNLIT];r=d.getMaterialType(),c.push(d.extendParams(a,o,e))}else{const d=o.pbrMetallicRoughness||{};if(a.color=new Ft(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){const f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],gi),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(e.assignTexture(a,"map",d.baseColorTexture,ke)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(e.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),r=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}o.doubleSided===!0&&(a.side=bn);const h=o.alphaMode||qh.OPAQUE;if(h===qh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===qh.MASK&&(a.alphaTest=o.alphaCutoff!==void 0?o.alphaCutoff:.5)),o.normalTexture!==void 0&&r!==En&&(c.push(e.assignTexture(a,"normalMap",o.normalTexture)),a.normalScale=new Rt(1,1),o.normalTexture.scale!==void 0)){const d=o.normalTexture.scale;a.normalScale.set(d,d)}if(o.occlusionTexture!==void 0&&r!==En&&(c.push(e.assignTexture(a,"aoMap",o.occlusionTexture)),o.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=o.occlusionTexture.strength)),o.emissiveFactor!==void 0&&r!==En){const d=o.emissiveFactor;a.emissive=new Ft().setRGB(d[0],d[1],d[2],gi)}return o.emissiveTexture!==void 0&&r!==En&&c.push(e.assignTexture(a,"emissiveMap",o.emissiveTexture,ke)),Promise.all(c).then(function(){const d=new r(a);return o.name&&(d.name=o.name),Bs(d,o),e.associations.set(d,{materials:t}),o.extensions&&Do(s,d,o),d})}createUniqueName(t){const e=hn.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,s=this.primitiveCache;function o(a){return n[Fe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(l){return c0(l,a,e)})}const r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a],h=qb(c),d=s[h];if(d)r.push(d.promise);else{let f;c.extensions&&c.extensions[Fe.KHR_DRACO_MESH_COMPRESSION]?f=o(c):f=c0(new Je,c,e),s[h]={primitive:c,promise:f},r.push(f)}}return Promise.all(r)}loadMesh(t){const e=this,n=this.json,s=this.extensions,o=n.meshes[t],r=o.primitives,a=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?Gb(this.cache):this.getDependency("material",r[l].material);a.push(h)}return a.push(e.loadGeometries(r)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],d=[];for(let m=0,p=h.length;m<p;m++){const x=h[m],v=r[m];let g;const u=c[m];if(v.mode===Wi.TRIANGLES||v.mode===Wi.TRIANGLE_STRIP||v.mode===Wi.TRIANGLE_FAN||v.mode===void 0)g=o.isSkinnedMesh===!0?new Xy(x,u):new ht(x,u),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),v.mode===Wi.TRIANGLE_STRIP?g.geometry=o0(g.geometry,cm):v.mode===Wi.TRIANGLE_FAN&&(g.geometry=o0(g.geometry,Zu));else if(v.mode===Wi.LINES)g=new kf(x,u);else if(v.mode===Wi.LINE_STRIP)g=new Ff(x,u);else if(v.mode===Wi.LINE_LOOP)g=new Yy(x,u);else if(v.mode===Wi.POINTS)g=new jr(x,u);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(g.geometry.morphAttributes).length>0&&Xb(g,o),g.name=e.createUniqueName(o.name||"mesh_"+t),Bs(g,o),v.extensions&&Do(s,g,v),e.assignFinalMaterial(g),d.push(g)}for(let m=0,p=d.length;m<p;m++)e.associations.set(d[m],{meshes:t,primitives:m});if(d.length===1)return o.extensions&&Do(s,d[0],o),d[0];const f=new me;o.extensions&&Do(s,f,o),e.associations.set(f,{meshes:t});for(let m=0,p=d.length;m<p;m++)f.add(d[m]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new pi(zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new zc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Bs(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let s=0,o=e.joints.length;s<o;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const o=s.pop(),r=s,a=[],l=[];for(let c=0,h=r.length;c<h;c++){const d=r[c];if(d){a.push(d);const f=new xe;o!==null&&f.fromArray(o.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new zf(a,l)})}loadAnimation(t){const e=this.json,n=this,s=e.animations[t],o=s.name?s.name:"animation_"+t,r=[],a=[],l=[],c=[],h=[];for(let d=0,f=s.channels.length;d<f;d++){const m=s.channels[d],p=s.samplers[m.sampler],x=m.target,v=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,u=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(r.push(this.getDependency("node",v)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",u)),c.push(p),h.push(x))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(d){const f=d[0],m=d[1],p=d[2],x=d[3],v=d[4],g=[];for(let u=0,_=f.length;u<_;u++){const y=f[u],P=m[u],A=p[u],w=x[u],T=v[u];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const S=n._createAnimationTracks(y,P,A,w,T);if(S)for(let b=0;b<S.length;b++)g.push(S[b])}return new N_(o,void 0,g)})}createNodeMesh(t){const e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(o){const r=n._getNodeRef(n.meshCache,s.mesh,o);return s.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),r})}loadNode(t){const e=this.json,n=this,s=e.nodes[t],o=n._loadNodeShallow(t),r=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)r.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([o,Promise.all(r),l]).then(function(c){const h=c[0],d=c[1],f=c[2];f!==null&&h.traverse(function(m){m.isSkinnedMesh&&m.bind(f,Yb)});for(let m=0,p=d.length;m<p;m++)h.add(d[m]);return h})}_loadNodeShallow(t){const e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const o=e.nodes[t],r=o.name?s.createUniqueName(o.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&a.push(l),o.camera!==void 0&&a.push(s.getDependency("camera",o.camera).then(function(c){return s._getNodeRef(s.cameraCache,o.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){a.push(c)}),this.nodeCache[t]=Promise.all(a).then(function(c){let h;if(o.isBone===!0?h=new Pm:c.length>1?h=new me:c.length===1?h=c[0]:h=new yn,h!==c[0])for(let d=0,f=c.length;d<f;d++)h.add(c[d]);if(o.name&&(h.userData.name=o.name,h.name=r),Bs(h,o),o.extensions&&Do(n,h,o),o.matrix!==void 0){const d=new xe;d.fromArray(o.matrix),h.applyMatrix4(d)}else o.translation!==void 0&&h.position.fromArray(o.translation),o.rotation!==void 0&&h.quaternion.fromArray(o.rotation),o.scale!==void 0&&h.scale.fromArray(o.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],s=this,o=new me;n.name&&(o.name=s.createUniqueName(n.name)),Bs(o,n),n.extensions&&Do(e,o,n);const r=n.nodes||[],a=[];for(let l=0,c=r.length;l<c;l++)a.push(s.getDependency("node",r[l]));return Promise.all(a).then(function(l){for(let h=0,d=l.length;h<d;h++)o.add(l[h]);const c=h=>{const d=new Map;for(const[f,m]of s.associations)(f instanceof Yi||f instanceof Gn)&&d.set(f,m);return h.traverse(f=>{const m=s.associations.get(f);m!=null&&d.set(f,m)}),d};return s.associations=c(o),o})}_createAnimationTracks(t,e,n,s,o){const r=[],a=t.name?t.name:t.uuid,l=[];io[o.path]===io.weights?t.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(io[o.path]){case io.weights:c=Vr;break;case io.rotation:c=Gr;break;case io.position:case io.scale:c=Wr;break;default:switch(n.itemSize){case 1:c=Vr;break;case 2:case 3:default:c=Wr;break}break}const h=s.interpolation!==void 0?Vb[s.interpolation]:Oa,d=this._getArrayFromAccessor(n);for(let f=0,m=l.length;f<m;f++){const p=new c(l[f]+"."+io[o.path],e.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=cf(e.constructor),s=new Float32Array(e.length);for(let o=0,r=e.length;o<r;o++)s[o]=e[o]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const s=this instanceof Gr?Hb:jm;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Kb(i,t,e){const n=t.attributes,s=new ws;if(n.POSITION!==void 0){const a=e.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){const h=cf(Rr[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const o=t.targets;if(o!==void 0){const a=new C,l=new C;for(let c=0,h=o.length;c<h;c++){const d=o[c];if(d.POSITION!==void 0){const f=e.json.accessors[d.POSITION],m=f.min,p=f.max;if(m!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(m[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(m[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(m[2]),Math.abs(p[2]))),f.normalized){const x=cf(Rr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const r=new Ts;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=r}function c0(i,t,e){const n=t.attributes,s=[];function o(r,a){return e.getDependency("accessor",r).then(function(l){i.setAttribute(a,l)})}for(const r in n){const a=lf[r]||r.toLowerCase();a in i.attributes||s.push(o(n[r],a))}if(t.indices!==void 0&&!i.index){const r=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(r)}return Ge.workingColorSpace!==gi&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),Bs(i,t),Kb(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Wb(i,t.targets,e):i})}function da(i){const e=document.createElement("canvas");e.width=e.height=128;const n=e.getContext("2d"),s=Math.random;if(i==="smoke"){for(let a=0;a<46;a++){const l=s()*6.283,c=Math.pow(s(),.7)*34,h=64+Math.cos(l)*c,d=64+Math.sin(l)*c,f=14+s()*26,m=n.createRadialGradient(h,d,0,h,d,f),p=200+s()*55|0;m.addColorStop(0,`rgba(${p},${p},${p},${(.16+s()*.14).toFixed(2)})`),m.addColorStop(1,`rgba(${p},${p},${p},0)`),n.fillStyle=m,n.fillRect(0,0,128,128)}const r=n.createRadialGradient(64,64,20,64,64,63);r.addColorStop(0,"rgba(0,0,0,1)"),r.addColorStop(1,"rgba(0,0,0,0)"),n.globalCompositeOperation="destination-in",n.fillStyle=r,n.fillRect(0,0,128,128)}else if(i==="fire"){const r=n.createRadialGradient(64,64,0,64,64,62);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.25,"rgba(255,240,200,.85)"),r.addColorStop(.6,"rgba(255,200,120,.3)"),r.addColorStop(1,"rgba(255,160,80,0)"),n.fillStyle=r,n.fillRect(0,0,128,128),n.globalCompositeOperation="destination-out";for(let a=0;a<30;a++){const l=s()*6.283,c=34+s()*26,h=6+s()*12;n.fillStyle=`rgba(0,0,0,${(.3+s()*.5).toFixed(2)})`,n.beginPath(),n.arc(64+Math.cos(l)*c,64+Math.sin(l)*c,h,0,7),n.fill()}}else if(i==="spark"){const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.15,"rgba(255,255,255,.8)"),r.addColorStop(.4,"rgba(255,255,255,.15)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else if(i==="ring"){const r=n.createRadialGradient(64,64,30,64,64,63);r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.75,"rgba(255,255,255,.9)"),r.addColorStop(.88,"rgba(255,255,255,.35)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}else{const r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,250,235,1)"),r.addColorStop(.2,"rgba(255,220,150,.75)"),r.addColorStop(.5,"rgba(255,140,60,.25)"),r.addColorStop(1,"rgba(255,100,40,0)"),n.fillStyle=r,n.fillRect(0,0,128,128)}const o=new mn(e);return o.colorSpace=ke,o.generateMipmaps=!1,o.minFilter=wi,o}class Yh{constructor(t,e,n){this.n=t,this.head=0,this.pos=new Float32Array(t*3),this.vel=new Float32Array(t*3),this.life=new Float32Array(t).fill(1),this.max=new Float32Array(t).fill(1),this.s0=new Float32Array(t),this.s1=new Float32Array(t),this.c0=new Float32Array(t*3),this.c1=new Float32Array(t*3),this.a0=new Float32Array(t),this.grav=new Float32Array(t),this.drag=new Float32Array(t),this.rv=new Float32Array(t),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.col=new Float32Array(t*3),this.rot=new Float32Array(t);const s=new Je;s.setAttribute("position",new Oe(this.pos,3).setUsage(Jn)),s.setAttribute("aSize",new Oe(this.size,1).setUsage(Jn)),s.setAttribute("aAlpha",new Oe(this.alpha,1).setUsage(Jn)),s.setAttribute("aColor",new Oe(this.col,3).setUsage(Jn)),s.setAttribute("aRot",new Oe(this.rot,1).setUsage(Jn)),this.mat=new on({uniforms:{uMap:{value:e},uScale:{value:600}},vertexShader:`attribute float aSize, aAlpha, aRot; attribute vec3 aColor; uniform float uScale;
        varying float vA, vR; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
          // hạt sát máy quay bị phóng to thành tấm màn xám phủ nửa màn hình (chơi thử 03/12, cả khi cách 12–20 m)
          // → mờ dần trong 4–22 m, và hạt càng chiếm nhiều điểm ảnh càng trong (khói thật nhìn từ trong cột khói cũng loãng)
          float raw = aSize * uScale / max(-mv.z, 0.5);
          gl_PointSize = clamp(raw, 0., 420.); vA = aAlpha * smoothstep(4., 22., -mv.z) * (1. - .75 * smoothstep(200., 600., raw)); vC = aColor; vR = aRot; }`,fragmentShader:`uniform sampler2D uMap; varying float vA, vR; varying vec3 vC;
        void main(){ vec2 p = gl_PointCoord - .5; float c = cos(vR), s = sin(vR); p = mat2(c, -s, s, c) * p + .5;
          vec4 tx = texture2D(uMap, clamp(p, 0., 1.)); float a = tx.a * vA * (1. - smoothstep(.36, .5, length(gl_PointCoord - .5))); if (a < .004) discard;
          gl_FragColor = vec4(vC * tx.rgb, a); }`,transparent:!0,depthWrite:!1,blending:n?Ni:Bo}),this.points=new jr(s,this.mat),this.points.frustumCulled=!1,this.geo=s}spawn(t,e,n,s,o,r,a,l,c=0,h=0){const d=this.head,f=d*3;this.head=(this.head+1)%this.n,this.pos[f]=t[0],this.pos[f+1]=t[1],this.pos[f+2]=t[2],this.vel[f]=e[0],this.vel[f+1]=e[1],this.vel[f+2]=e[2],this.life[d]=0,this.max[d]=Math.max(.02,n),this.s0[d]=s,this.s1[d]=o,this.c0[f]=r[0],this.c0[f+1]=r[1],this.c0[f+2]=r[2],this.c1[f]=a[0],this.c1[f+1]=a[1],this.c1[f+2]=a[2],this.a0[d]=l,this.grav[d]=c,this.drag[d]=h,this.rot[d]=Math.random()*6.283,this.rv[d]=(Math.random()-.5)*1.6}update(t,e){this.mat.uniforms.uScale.value=e;for(let s=0;s<this.n;s++){if(this.life[s]>=this.max[s]){this.alpha[s]!==0&&(this.alpha[s]=0,this.size[s]=0);continue}this.life[s]+=t;const o=s*3,r=Math.min(1,this.life[s]/this.max[s]),a=Math.exp(-this.drag[s]*t);this.vel[o+1]-=this.grav[s]*t,this.vel[o]*=a,this.vel[o+1]*=a,this.vel[o+2]*=a,this.pos[o]+=this.vel[o]*t,this.pos[o+1]+=this.vel[o+1]*t,this.pos[o+2]+=this.vel[o+2]*t,this.size[s]=this.s0[s]+(this.s1[s]-this.s0[s])*Math.sqrt(r);for(let l=0;l<3;l++)this.col[o+l]=this.c0[o+l]+(this.c1[o+l]-this.c0[o+l])*r;this.alpha[s]=this.a0[s]*Math.min(1,this.life[s]*12)*Math.pow(Math.max(0,1-r),1.4),this.rot[s]+=this.rv[s]*t}const n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=n.aRot.needsUpdate=!0}}function Zb(i){const{scene:t,camera:e,isMobile:n}=i,s=n?.55:1,o=new Yh(n?900:1800,da("fire"),!0),r=new Yh(n?500:1e3,da("spark"),!0),a=new Yh(n?700:1400,da("smoke"),!1);o.points.renderOrder=3,r.points.renderOrder=4,a.points.renderOrder=2,t.add(a.points,o.points,r.points);const l=da("flash"),c=da("ring"),h=[];for(let B=0;B<14;B++){const k=new kc(new Ja({map:l,color:16754784,blending:Ni,transparent:!0,depthWrite:!1,fog:!1,opacity:0}));k.visible=!1,t.add(k),h.push({s:k,t:1,d:1,r:1})}const d=[];for(let B=0;B<8;B++){const k=new ht(new ai(2,2),new En({map:c,transparent:!0,depthWrite:!1,opacity:0,blending:Ni,fog:!1}));k.rotation.x=-Math.PI/2,k.visible=!1,t.add(k),d.push({m:k,t:1,d:1,r:1})}const f=n?70:140,m=new Ct({color:16777215,roughness:.75,metalness:.25}),p=new Ms(new ze(1,.22,.45),m,f);p.frustumCulled=!1,p.castShadow=!0;{const B=[5980722,3812386,9212567,7227950,4869973,11052186],k=new Ft;for(let Q=0;Q<f;Q++)p.setColorAt(Q,k.setHex(B[Q%B.length]).multiplyScalar(.8+Math.random()*.4))}const x=new Float32Array(f*3),v=new Float32Array(f*3),g=new Float32Array(f*3),u=new Float32Array(f*3),_=new Float32Array(f).fill(9),y=new Float32Array(f);let P=0;const A=new xe,w=new Ri,T=new Ki,S=new C,b=new C;for(let B=0;B<f;B++)A.makeScale(0,0,0),p.setMatrixAt(B,A);t.add(p);const L=new el(16751168,0,120,1.6);t.add(L);const z=260,W=new Float32Array(z*6),Y=new Float32Array(z*6),G=new Je;G.setAttribute("position",new Oe(W,3).setUsage(Jn)),G.setAttribute("color",new Oe(Y,3).setUsage(Jn));const F=new kf(G,new Bc({vertexColors:!0,transparent:!0,blending:Ni,depthWrite:!1,fog:!1}));F.frustumCulled=!1,t.add(F);const $=document.createElement("div");$.id="dmgLayer",document.body.appendChild($);const I=[];for(let B=0;B<26;B++){const k=document.createElement("div");k.className="dmg",k.style.display="none",$.appendChild(k),I.push({d:k,t:9,p:new C})}let q=0;const H=(B,k)=>B+Math.random()*(k-B),X=(B,k)=>i.waveH(B,k),Z={objects:[o.points,r.points,a.points,F,p,...h.map(B=>B.s),...d.map(B=>B.m)],fire:o,spark:r,smoke:a,explode(B,k=1){const Q=Math.round((24+18*k)*s);for(let j=0;j<Q;j++){const K=Math.random()*6.283,bt=Math.random(),Tt=H(4,14)*Math.sqrt(k);o.spawn([B.x,B.y+.5,B.z],[Math.cos(K)*Tt*bt,H(3,12)*Math.sqrt(k),Math.sin(K)*Tt*bt],H(.45,1.1),H(2,4)*k,H(5,9)*k,[5,3.2,1.4],[1.2,.25,.05],.95,-2,1.8)}for(let j=0;j<Q*.7;j++){const K=Math.random()*6.283,bt=H(1,5)*Math.sqrt(k);a.spawn([B.x+Math.cos(K)*k,B.y+H(.5,3),B.z+Math.sin(K)*k],[Math.cos(K)*bt,H(2,6),Math.sin(K)*bt],H(3,6)+k,H(3,6)*k,H(12,22)*k,[.12,.11,.1],[.32,.31,.3],.85,-.6,.6)}for(let j=0;j<Q;j++){const K=Math.random()*6.283,bt=H(10,30);r.spawn([B.x,B.y+1,B.z],[Math.cos(K)*bt,H(6,22),Math.sin(K)*bt],H(.5,1.4),.35,.1,[6,4,1.6],[2,.4,.05],1,14,.4)}for(let j=0;j<40*k*s;j++){const K=Math.random()*6.283,bt=Math.random()*3*k;i.emitW(B.x+Math.cos(K)*bt,X(B.x,B.z),B.z+Math.sin(K)*bt,Math.cos(K)*H(1,5),H(5,13)*Math.sqrt(k),Math.sin(K)*H(1,5),H(1.2,2.4),H(.8,1.6)*k)}for(let j=0;j<Math.min(3,1+Math.floor(k));j++){const K=h.find(bt=>bt.t>=bt.d)||h[0];K.t=-j*.07,K.d=.55+.15*k,K.r=(6+4*j)*k,K.s.position.set(B.x+H(-1,1)*k,B.y+1.5*k+j,B.z+H(-1,1)*k),K.s.visible=!0}const ct=d.find(j=>j.t>=j.d)||d[0];ct.t=0,ct.d=1.6+k*.3,ct.r=9*k,ct.m.position.set(B.x,X(B.x,B.z)+.15,B.z),ct.m.visible=!0;for(let j=0;j<Math.round(8*k*s);j++)Z.debris(B,k);L.position.set(B.x,B.y+4,B.z),L.intensity=600*k,L.distance=60+40*k},debris(B,k=1){const Q=P,ct=Q*3,j=Math.random()*6.283,K=H(5,16)*Math.sqrt(k);P=(P+1)%f,x[ct]=B.x,x[ct+1]=B.y+1,x[ct+2]=B.z,v[ct]=Math.cos(j)*K,v[ct+1]=H(6,18),v[ct+2]=Math.sin(j)*K,g[ct]=Math.random()*6,g[ct+1]=Math.random()*6,g[ct+2]=Math.random()*6,u[ct]=H(-8,8),u[ct+1]=H(-8,8),u[ct+2]=H(-8,8),_[Q]=0,y[Q]=H(.16,.6)*Math.sqrt(k)},sparks(B,k=8){for(let Q=0;Q<k*s;Q++){const ct=Math.random()*6.283;r.spawn([B.x,B.y,B.z],[Math.cos(ct)*H(3,10),H(2,9),Math.sin(ct)*H(3,10)],H(.2,.5),.22,.05,[8,6,2.5],[3,.8,.1],1,12,.5)}o.spawn([B.x,B.y,B.z],[0,.5,0],.09,1.2,.4,[6,4,2],[2,.6,.1],.9)},splash(B,k=1){const Q=X(B.x,B.z);for(let ct=0;ct<9*k*s;ct++)i.emitW(B.x+H(-.4,.4),Q,B.z+H(-.4,.4),H(-.8,.8),H(3,7)*Math.sqrt(k),H(-.8,.8),H(.7,1.3),H(.25,.5)*k)},muzzle(B,k,Q=1){o.spawn([B.x+k.x*.4,B.y+k.y*.4,B.z+k.z*.4],[k.x*6,k.y*6,k.z*6],.06,1.1*Q,.6*Q,[9,6.5,3],[4,1.5,.3],1),Math.random()<.5&&a.spawn([B.x,B.y,B.z],[k.x*2,1,k.z*2],.9,.5*Q,2.2*Q,[.5,.5,.5],[.6,.6,.6],.25,-.3,1)},tracer(B,k,Q,ct){if(B>=z)return;const j=B*6;W[j]=k.x,W[j+1]=k.y,W[j+2]=k.z,W[j+3]=Q.x,W[j+4]=Q.y,W[j+5]=Q.z,Y[j]=ct[0],Y[j+1]=ct[1],Y[j+2]=ct[2],Y[j+3]=ct[0]*.15,Y[j+4]=ct[1]*.15,Y[j+5]=ct[2]*.15},NTR:z,tracerEnd(B){for(let k=B;k<z;k++){const Q=k*6;W[Q]===0&&W[Q+3]===0||W.fill(0,Q,Q+6)}G.attributes.position.needsUpdate=G.attributes.color.needsUpdate=!0},burn(B,k,Q,ct=0,j=0){let K=34*k*Q*s*3;for(;K>0;)(K>=1||Math.random()<K)&&(o.spawn([B.x+H(-.7,.7)*k,B.y+H(0,.4),B.z+H(-.7,.7)*k],[ct*.6+H(-.5,.5),H(2.5,5)*k,j*.6+H(-.5,.5)],H(.45,.9),H(.8,1.4)*k,H(.2,.5),[5,2.6,.8],[1.4,.2,.03],.9,-1,.5),Math.random()<.55&&a.spawn([B.x,B.y+1.2*k,B.z],[ct*.5+H(-.6,.6),H(2.5,4.5),j*.5+H(-.6,.6)],H(3,5.5),H(1.2,2)*k,H(4.5,8)*k,[.07,.065,.06],[.2,.2,.2],.5,-.3,.3)),K-=1},blackSmoke(B,k,Q,ct=0,j=0){Math.random()<14*k*Q*s&&a.spawn([B.x+H(-.5,.5),B.y,B.z+H(-.5,.5)],[ct*.5+H(-.4,.4),H(2,3.6),j*.5+H(-.4,.4)],H(4,6.5),H(1.5,2.5),H(7,12)*k,[.06,.06,.06],[.22,.22,.22],.5,-.2,.25)},whiteScreen(B,k){if(Math.random()<30*k*s*2){const Q=Math.random()*6.283,ct=H(6,26);a.spawn([B.x+Math.cos(Q)*ct,X(B.x,B.z)+H(.5,3),B.z+Math.sin(Q)*ct],[H(-1,1),H(.3,1.2),H(-1,1)],H(6,9),H(8,12),H(18,28),[.92,.93,.95],[.85,.86,.88],.8,-.05,.2)}},rocketTrail(B,k,Q,ct=1){o.spawn([B.x,B.y,B.z],[-k.x*8+H(-1,1),-k.y*8+H(-1,1),-k.z*8+H(-1,1)],.12,.9*ct,.3,[8,5,2],[3,.6,.1],1);let j=60*Q;for(;j>0;)(j>=1||Math.random()<j)&&a.spawn([B.x,B.y,B.z],[H(-.4,.4),H(.2,.8),H(-.4,.4)],H(1.6,2.6),.5*ct,H(3,5)*ct,[.75,.74,.72],[.55,.55,.55],.55,-.15,.6),j-=1},glitter(B,k){for(let Q=0;Q<46*s;Q++){const ct=Math.random()*6.283,j=H(2,8);r.spawn([B.x,B.y,B.z],[Math.cos(ct)*j,H(3,11),Math.sin(ct)*j],H(.6,1.3),H(.25,.5),.05,[k[0]*6,k[1]*6,k[2]*6],[k[0]*2,k[1]*2,k[2]*2],1,6,1.2)}},number(B,k,Q=""){const ct=I[q];q=(q+1)%I.length,ct.t=0,ct.p.copy(B),ct.d.textContent=k,ct.d.className="dmg "+Q,ct.d.style.display="",ct.ox=H(-14,14)},update(B,k){o.update(B,k),r.update(B,k),a.update(B,k);for(const j of h){if(j.t>=j.d){j.s.visible&&(j.s.visible=!1);continue}j.t+=B;const K=Math.max(0,j.t/j.d),bt=Math.max(.01,j.r*(.35+.9*Math.sqrt(K))),Tt=zi.smoothstep(j.s.position.distanceTo(e.position),bt*.6,bt*1.6);j.s.material.opacity=j.t<0?0:.8*Math.pow(Math.max(0,1-K),1.6)*Tt,j.s.scale.setScalar(bt),j.s.material.color.setRGB(3.5,2.4-K*1.4,1.4-K*1.2)}for(const j of d){if(j.t>=j.d){j.m.visible&&(j.m.visible=!1);continue}j.t+=B;const K=j.t/j.d;j.m.scale.setScalar(j.r*(.2+K*1.4)),j.m.material.opacity=.55*(1-K)*(1-K)}L.intensity*=Math.exp(-B*9);for(let j=0;j<f;j++){if(_[j]>6)continue;_[j]+=B;const K=j*3,bt=X(x[K],x[K+2]);x[K+1]>bt?v[K+1]-=9.8*B:(v[K+1]<-4&&Math.random()<.5&&Z.splash({x:x[K],z:x[K+2]},.6),v[K]*=.9,v[K+2]*=.9,v[K+1]=-.4,u[K]*=.9,u[K+1]*=.9),x[K]+=v[K]*B,x[K+1]+=v[K+1]*B,x[K+2]+=v[K+2]*B,g[K]+=u[K]*B,g[K+1]+=u[K+1]*B,g[K+2]+=u[K+2]*B;const Tt=y[j]*(_[j]>4.5?Math.max(0,1-(_[j]-4.5)/1.5):1);w.setFromEuler(T.set(g[K],g[K+1],g[K+2])),b.set(x[K],x[K+1],x[K+2]),S.setScalar(Math.max(1e-4,Tt)),A.compose(b,w,S),p.setMatrixAt(j,A),_[j]<1.2&&x[K+1]>bt+.5&&Math.random()<.4&&a.spawn([x[K],x[K+1],x[K+2]],[0,.5,0],1.2,.6,2.2,[.1,.1,.1],[.3,.3,.3],.5)}p.instanceMatrix.needsUpdate=!0;const Q=innerWidth,ct=innerHeight;for(const j of I){if(j.t>1.1){j.d.style.display!=="none"&&(j.d.style.display="none");continue}if(j.t+=B,b.copy(j.p).project(e),b.z>1){j.d.style.display="none";continue}const K=(b.x*.5+.5)*Q+j.ox,bt=(-b.y*.5+.5)*ct-j.t*46;j.d.style.transform=`translate(${K|0}px,${bt|0}px) translate(-50%,-100%) scale(${(1+.4*Math.max(0,.15-j.t)/.15).toFixed(2)})`,j.d.style.opacity=Math.min(1,(1.1-j.t)*3).toFixed(2)}}};return Z}const Jb=150,Qb=3;let fc=[];function Xc(i,t,e=!1,n=""){fc.push({el:i,d:t,khoa:e,mau:n})}function tS(){fc.sort((t,e)=>e.khoa-t.khoa||t.d-e.d);let i=0;for(const t of fc){const e=i<Qb&&(t.khoa||t.d<Jb);e&&i++,t.el._chu!==e&&(t.el._chu=e,t.el.classList.toggle("dot",!e)),t.mau&&t.el._mau!==t.mau&&(t.el._mau=t.mau,t.el.style.setProperty("--c",t.mau))}fc=[]}const _i=[{id:"thuong",ten:"Thường",col:"#c9d3e0",k:1,w:60},{id:"hiem",ten:"Hiếm",col:"#4fb3ff",k:1.5,w:27},{id:"quy",ten:"Quý",col:"#b46cff",k:2.1,w:10},{id:"ht",ten:"Huyền thoại",col:"#ffb300",k:3,w:3}],h0={troi:[60,27,10,3],haitac:[34,38,21,7],trum:[0,0,62,38]},ql=i=>(Math.round(i*10)/10).toString().replace(".",","),jn={giap:{ten:"Tấm giáp thép",loai:"nang-cap",w:9,desc:i=>`Giáp +${ql(5*i)} %`,viet:"GIÁP"},"hoa-luc":{ten:"Đạn pháo cải tiến",loai:"nang-cap",w:9,desc:i=>`Hoả lực +${ql(10*i)} %`,viet:"HL"},"dong-co":{ten:"Động cơ tăng áp",loai:"nang-cap",w:8,desc:i=>`Tốc độ +${ql(6*i)} %`,viet:"ĐC"},"banh-lai":{ten:"Bánh lái thuỷ lực",loai:"nang-cap",w:7,desc:i=>`Lái +${ql(12*i)} %`,viet:"LÁI"},"than-tau":{ten:"Gia cố thân tàu",loai:"nang-cap",w:8,desc:i=>`Thân tàu tối đa +${Math.round(20*i)}`,viet:"TT"},radar:{ten:"Radar cải tiến",loai:"nang-cap",w:3,desc:()=>"Radar hiện mọi thùng hàng và hải tặc ở xa",viet:"RD"},"sung-tieu-lien":{ten:"Súng tiểu liên chiến sĩ",loai:"vu-khi",w:6,desc:()=>"Ba chiến sĩ ở mũi tàu bắn · tầm 150 m",viet:"TL"},"sung-may":{ten:"Súng máy 12,7 mm",loai:"vu-khi",w:6,desc:()=>"Tháp súng mũi tàu · tầm 270 m · kèm 200 viên",viet:"12,7"},"phao-nuoc":{ten:"Pháo nước",loai:"vu-khi",w:4,desc:()=>"Tầm 85 m · làm chậm địch, dập lửa, hạ máy tàu lậu",viet:"PN"},"ten-lua":{ten:"Tên lửa",loai:"vu-khi",w:6,desc:i=>`+${Math.round(3*i)} quả tên lửa tự dẫn · tầm 500 m`,viet:"TL"},"hop-dan":{ten:"Hộp đạn 12,7 mm",loai:"dan",w:8,desc:i=>`+${Math.round(150*i)} viên đạn súng máy`,viet:"ĐẠN"},"binh-chua-chay":{ten:"Bình chữa cháy",loai:"dung",w:7,desc:()=>"+1 bình · dập lửa ngay, 10 giây chống cháy (phím Z)",viet:"CC"},"bo-sua-chua":{ten:"Bộ sửa chữa",loai:"dung",w:8,desc:()=>"+1 bộ · hồi 40 thân tàu (phím X)",viet:"SC"},"man-khoi":{ten:"Lựu đạn khói",loai:"dung",w:5,desc:()=>"+1 quả · 8 giây màn khói, địch bắn trượt (phím V)",viet:"KHÓI"}},eS={"nang-cap":"Nâng cấp","vu-khi":"Vũ khí",dan:"Đạn dược",dung:"Đồ dùng","hang-lau":"Tang vật hàng lậu"},jf={},Mr=new Map,Km=[];function Kf(i){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,54,6,64,64,64);n.addColorStop(0,"#1d3a6b"),n.addColorStop(1,"#081428"),e.fillStyle=n,e.fillRect(0,0,128,128),e.strokeStyle="rgba(242,183,5,.85)",e.lineWidth=4,e.beginPath(),e.arc(64,64,46,0,7),e.stroke();const s=jn[i]||{viet:i==="co-hai-tac"?"☠":"?"};return s.ve?(s.ve(e,16,16,96),t.toDataURL()):(e.fillStyle="#ffd54a",e.font='900 30px "Be Vietnam Pro", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s.viet,64,66),t.toDataURL())}function Zm(i){const t=jf[i]||={img:null,ok:!1,tries:0,ph:Kf(i)},e=new Image;e.onload=()=>{t.img=e,t.ok=!0;for(const n of Mr.get(i)||[])n.style.backgroundImage=`url("${e.src}")`;Km.forEach(n=>n(i))},e.onerror=()=>{++t.tries<40&&setTimeout(()=>Zm(i),12e3)},e.src=`./vat-pham/${i}.webp`+(t.tries?`?r=${Date.now()}`:"")}[...Object.keys(jn),"co-hai-tac"].forEach(Zm);const nS=i=>{const t=jf[i];return t&&t.ok?t.img.src:t?t.ph:Kf(i)};function br(i,t){i._ico&&Mr.get(i._ico)&&Mr.get(i._ico).delete(i),i._ico=t,Mr.has(t)||Mr.set(t,new Set),Mr.get(t).add(i),i.style.backgroundImage=`url("${nS(t)}")`}function u0(i,t,e){e=e||document.createElement("canvas"),e.width=e.height=256;const n=e.getContext("2d");n.clearRect(0,0,256,256);const s=_i[t].col,o=jf[i],r=n.createRadialGradient(128,128,70,128,128,127);if(r.addColorStop(0,s+"cc"),r.addColorStop(1,s+"00"),n.fillStyle=r,n.fillRect(0,0,256,256),n.fillStyle="#071226",n.beginPath(),n.arc(128,128,98,0,7),n.fill(),n.save(),n.beginPath(),n.arc(128,128,90,0,7),n.clip(),o&&o.ok)n.drawImage(o.img,38,38,180,180);else if(jn[i]&&jn[i].ve)jn[i].ve(n,48,48,160);else{const c=new Image;c.src=o?o.ph:Kf(i),c.complete?n.drawImage(c,38,38,180,180):(n.fillStyle="#ffd54a",n.font="900 44px Arial",n.textAlign="center",n.textBaseline="middle",n.fillText((jn[i]||{}).viet||"?",128,130))}const a=n.createLinearGradient(0,38,0,218);a.addColorStop(0,"rgba(255,255,255,.18)"),a.addColorStop(.45,"rgba(255,255,255,0)"),n.fillStyle=a,n.fillRect(0,0,256,256),n.restore();const l=n.createLinearGradient(0,30,0,226);l.addColorStop(0,"#ffffff"),l.addColorStop(.25,s),l.addColorStop(.8,s),l.addColorStop(1,"#202838"),n.strokeStyle=l,n.lineWidth=12,n.beginPath(),n.arc(128,128,98,0,7),n.stroke(),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=2,n.beginPath(),n.arc(128,128,91,0,7),n.stroke();for(let c=0;c<=t;c++){const h=128+(c-t/2)*20,d=226;n.fillStyle=s,n.strokeStyle="#071226",n.lineWidth=3,n.beginPath();for(let f=0;f<10;f++){const m=f%2?4:9,p=-Math.PI/2+f*Math.PI/5;n.lineTo(h+Math.cos(p)*m,d+Math.sin(p)*m)}n.closePath(),n.stroke(),n.fill()}return e}function iS(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=["#8a5a30","#7a4e28","#956436","#6e4422"];for(let r=0;r<6;r++)e.fillStyle=n[r%4],e.fillRect(r*256/6,0,256/6,256);for(let r=0;r<500;r++){e.strokeStyle=`rgba(${Math.random()<.5?"40,20,8":"190,140,90"},${(.08+Math.random()*.14).toFixed(2)})`,e.lineWidth=1;const a=Math.random()*256;e.beginPath(),e.moveTo(a,0),e.bezierCurveTo(a+(Math.random()-.5)*8,256*.3,a+(Math.random()-.5)*8,256*.7,a+(Math.random()-.5)*6,256),e.stroke()}for(let r=0;r<=6;r++)e.fillStyle="rgba(20,10,4,.75)",e.fillRect(r*256/6-2,0,4,256);e.fillStyle="rgba(30,20,10,.85)";for(let r=0;r<6;r++)for(const a of[18,238])e.beginPath(),e.arc(r*256/6+256/12,a,3.5,0,7),e.fill();const s=e.createLinearGradient(0,256*.6,0,256);s.addColorStop(0,"rgba(20,30,20,0)"),s.addColorStop(1,"rgba(30,45,25,.55)"),e.fillStyle=s,e.fillRect(0,0,256,256),e.fillStyle="rgba(235,230,215,.85)",e.font='900 34px "Be Vietnam Pro", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.save(),e.globalAlpha=.75,e.fillText("HÀNG CỨU HỘ",256/2,256/2-14),e.font='800 22px "Be Vietnam Pro", Arial',e.fillText("▲ ▲ ▲",256/2,256/2+22),e.restore();const o=new mn(t);return o.colorSpace=ke,o.anisotropy=8,o}function sS(i){const{scene:t,camera:e,ship:n,game:s}=i,o=iS(),r={wood:new Ct({map:o,bumpMap:o,bumpScale:1.2,roughness:.82}),iron:new Ct({color:2830133,roughness:.42,metalness:.8}),rust:new Ct({color:6963238,roughness:.7,metalness:.4}),float:new Ke({color:16734740,roughness:.38,clearcoat:.7,clearcoatRoughness:.2}),tape:new Ct({color:15921902,roughness:.3,emissive:16777215,emissiveIntensity:.12}),rope:new Ct({color:13220234,roughness:.95})},a={crate:new ze(1.6,1.1,1.1),band:new ze(.1,1.16,1.16),edge:new ze(1.66,.08,.08),float:new li(.27,1.3,6,16),tape:new rn(.28,.28,.09,16),rope:new hs(.62,.025,6,20),beam:(()=>{const G=new rn(1,1,80,20,1,!0);return G.translate(0,40,0),G})(),halo:new ai(1,1),ring:new hs(1.75,.05,8,56),lamp:new fn(.12,10,8)},l=(G,F)=>new on({uniforms:{uCol:{value:new Ft(G)},uA:{value:F},uT:{value:0}},vertexShader:`varying float vH; varying float vF; void main(){ vH = position.y / 80.; vec4 wp = modelMatrix * vec4(position, 1.);
      vec3 n = normalize(mat3(modelMatrix) * normal); vec3 v = normalize(cameraPosition - wp.xyz); vF = abs(dot(n, v));
      gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform vec3 uCol; uniform float uA, uT; varying float vH; varying float vF;
      void main(){
        // Cơ số của pow() phải > 0: trên Windows (ANGLE/D3D) pow(0, y) cho NaN → bộ lọc NaN tô đen → cột sáng thành lưới chấm
        float h = clamp(1. - vH, 1e-4, 1.), f = clamp(vF, 1e-4, 1.);
        float a = pow(h, 2.2) * pow(f, 1.6) * uA * (0.82 + 0.18 * sin(uT * 3.1 + vH * 9.));
        gl_FragColor = vec4(uCol * a * 2.4, a); }`,transparent:!0,depthWrite:!1,blending:Ni,side:bn,fog:!1}),c=(()=>{const G=document.createElement("canvas");G.width=G.height=128;const F=G.getContext("2d"),$=F.createRadialGradient(64,64,0,64,64,64);return $.addColorStop(0,"rgba(255,255,255,.55)"),$.addColorStop(.35,"rgba(255,255,255,.15)"),$.addColorStop(.72,"rgba(255,255,255,.75)"),$.addColorStop(.8,"rgba(255,255,255,.2)"),$.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=$,F.fillRect(0,0,128,128),new mn(G)})(),h={},d=(G,F)=>{const $=G+"|"+F;if(h[$])return h[$].tex;const I=u0(G,F),q=new mn(I);return q.colorSpace=ke,q.anisotropy=4,h[$]={c:I,tex:q,id:G,ri:F},q};Km.push(G=>{for(const F of Object.values(h))F.id===G&&(u0(F.id,F.ri,F.c),F.tex.needsUpdate=!0)});const f=[];let m=0,p=!1;const x=(G,F)=>G+Math.random()*(F-G),v=G=>{const F=h0[G]||h0.troi;let $=Math.random()*F.reduce((I,q)=>I+q,0);for(let I=0;I<4;I++)if($-=F[I],$<0)return I;return 0},g=()=>{const G=Object.keys(jn).filter(I=>i.itemOk(I));let F=0;for(const I of G)F+=jn[I].w;let $=Math.random()*F;for(const I of G)if($-=jn[I].w,$<0)return I;return G[0]};function u(G,F,$,I,q="troi"){m++,$||($=!p&&m>=6&&i.itemOk("sung-may")?"sung-may":g()),$==="sung-may"&&(p=!0),I===void 0&&(I=v(q));const H=new Ft(_i[I].col),X=new me,Z=new me,B=new me;X.add(Z,B),X.position.set(G,0,F),t.add(X);const k=R=>(R.castShadow=!0,R.receiveShadow=!0,R),Q=k(new ht(a.crate,r.wood));Q.position.y=.42,Z.add(Q);for(const R of[-.55,.55]){const ft=k(new ht(a.band,r.iron));ft.position.set(R,.42,0),Z.add(ft)}for(const[R,ft]of[[.97,.55],[.97,-.55],[-.13,.55],[-.13,-.55]]){const at=new ht(a.edge,r.rust);at.position.set(0,R,ft),Z.add(at)}for(const R of[-1,1]){const ft=k(new ht(a.float,r.float));ft.rotation.z=Math.PI/2,ft.position.set(0,.02,R*.82),Z.add(ft);for(const at of[-.42,.42]){const lt=new ht(a.tape,r.tape);lt.rotation.z=Math.PI/2,lt.position.set(at,.02,R*.82),Z.add(lt)}for(const at of[-.2,.2]){const lt=new ht(a.rope,r.rope);lt.position.set(at,.25,R*.5),lt.scale.set(1,1.1,.75),Z.add(lt)}}const ct=new ht(a.lamp,new En({color:H.clone().multiplyScalar(4)}));ct.position.set(0,1.04,0),Z.add(ct),Z.scale.setScalar(1.45);const j=new ht(a.beam,l(H,.55));j.scale.set(1.5,1,1.5);const K=new ht(a.beam,l(H.clone().lerp(new Ft(1,1,1),.45),.9));K.scale.set(.38,1,.38);const bt=new ht(a.halo,new En({map:c,color:H,transparent:!0,opacity:.8,depthWrite:!1,blending:Ni,fog:!1}));bt.rotation.x=-Math.PI/2,bt.scale.setScalar(10);const Tt=new kc(new Ja({map:d($,I),transparent:!0,depthWrite:!1,fog:!1}));Tt.scale.setScalar(3.6),Tt.position.y=5.2,Tt.renderOrder=6;const Wt=new ht(a.ring,new En({color:H.clone().multiplyScalar(2.2),transparent:!0,opacity:.85,fog:!1}));Wt.position.y=5.2;const Mt=Wt.clone();Mt.scale.setScalar(.86),j.renderOrder=K.renderOrder=2,B.add(j,K,bt,Tt,Wt,Mt);const nt={root:X,body:Z,fxg:B,b1:j,b2:K,halo:bt,badge:Tt,ring:Wt,ring2:Mt,id:$,ri:I,col:H,spin:x(0,6),drift:x(-.3,.3),pull:0,picked:!1,t:0,src:q};return f.push(nt),nt}function _(){for(let G=0;G<30;G++){const F=Math.random()<.65,$=n.head+(F?x(-1.6,1.6):x(0,6.283)),I=x(180,700),q=n.pos.x+Math.cos($)*I,H=n.pos.z-Math.sin($)*I;if(!(i.avoid(q,H)||f.some(X=>Math.hypot(X.root.position.x-q,X.root.position.z-H)<120)))return u(q,H)}return null}function y(){const G=Math.cos(n.head),F=-Math.sin(n.head),$=-F,I=G;[["sung-tieu-lien",135,14],["binh-chua-chay",190,-26],["giap",248,8]].forEach(([q,H,X],Z)=>u(n.pos.x+G*H+$*X,n.pos.z+F*H+I*X,q,Z===2?1:0))}const P=document.getElementById("marks"),A=[],w=new C,T=document.createElement("div");T.id="vpCard",T.innerHTML='<div class="vpi"></div><div class="vpt"><i></i><b></b><span></span></div>',document.body.appendChild(T);const S=[];let b=0,L=!1;function z(G,F,$){S.push({id:G,ri:F,txt:$})}function W(){const G=S.shift();if(!G)return;const F=_i[G.ri],$=jn[G.id];T.style.setProperty("--rc",F.col),br(T.querySelector(".vpi"),G.id),T.querySelector("i").textContent=`${F.ten} · ${eS[$.loai]}`,T.querySelector("b").textContent=$.ten,T.querySelector("span").textContent=G.txt,T.classList.remove("in"),T.offsetWidth,T.classList.add("in"),L=!0,b=0}return{crates:f,drop:u,chapterOne:y,showCard:z,RAR:_i,ITEMS:jn,dropFrom(G,F,$){if($==="trum")for(let I=0;I<3;I++){const q=I*2.1;u(G+Math.cos(q)*16,F+Math.sin(q)*16,void 0,void 0,"trum")}else u(G,F,void 0,void 0,"haitac")},update(G,F){s.started&&f.filter(H=>H.src==="troi").length<6&&_();for(let H=f.length-1;H>=0;H--){const X=f[H],Z=X.root.position;X.t+=G;const B=n.pos.x-Z.x,k=n.pos.z-Z.z,Q=Math.hypot(B,k);if(Q>1400&&!X.picked){t.remove(X.root),f.splice(H,1);continue}const ct=Math.cos(n.head),j=-Math.sin(n.head),K=Math.max(-9,Math.min(9,-(B*ct+k*j))),bt=n.pos.x+ct*K,Tt=n.pos.z+j*K,Wt=Math.hypot(bt-Z.x,Tt-Z.z);if(!X.picked&&s.started&&i.canPick()&&Wt<26){X.pull=Math.min(X.pull+G*30,34);const lt=X.pull*G/Math.max(Wt,.01);if(Z.x+=(bt-Z.x)*Math.min(1,lt),Z.z+=(Tt-Z.z)*Math.min(1,lt),Wt<10){X.picked=!0,X.t=0;const dt=i.onPickup(X.id,X.ri,_i[X.ri].k)||jn[X.id].desc(_i[X.ri].k);z(X.id,X.ri,dt),i.sfx("nhat",X.ri),i.fx.glitter({x:Z.x,y:2.5,z:Z.z},[X.col.r,X.col.g,X.col.b])}}if(X.picked){const lt=Math.min(1,X.t/.45);X.root.scale.setScalar(Math.max(.01,1-lt)),Z.y+=G*9,lt>=1&&(t.remove(X.root),f.splice(H,1));continue}Z.x+=Math.cos(X.drift)*.25*G,Z.z+=Math.sin(X.drift)*.25*G;const Mt=i.waveH(Z.x,Z.z);Z.y=Mt-.25,X.body.rotation.set((i.waveH(Z.x,Z.z+1.2)-i.waveH(Z.x,Z.z-1.2))*.5,X.spin+F*.05,-(i.waveH(Z.x+1.2,Z.z)-i.waveH(Z.x-1.2,Z.z))*.5),X.badge.position.y=5.2+Math.sin(F*1.6+X.spin)*.35,X.ring.position.y=X.ring2.position.y=X.badge.position.y,X.ring.rotation.set(Math.PI/2+Math.sin(F*.9+X.spin)*.25,F*1.6,0),X.ring2.rotation.set(F*1.3,Math.PI/2,F*.7),X.halo.position.y=.33;const nt=.5+.5*Math.sin(F*2.4+X.spin);X.halo.scale.setScalar(9+nt*2.5),X.halo.material.opacity=.55+.35*nt;const R=Math.min(1,Math.max(0,(Q-60)/600)),ft=Math.max(1.2+R*3,Q*.011),at=Math.max(.32+R*.8,Q*.0035);X.b1.scale.set(ft,1,ft),X.b2.scale.set(at,1,at),X.b1.material.uniforms.uT.value=X.b2.material.uniforms.uT.value=F+X.spin,X.badge.scale.setScalar(3.6+R*4)}const $=innerWidth,I=innerHeight;let q=0;for(const H of f){if(H.picked)continue;const X=H.root.position,Z=Math.hypot(X.x-n.pos.x,X.z-n.pos.z);if(Z>380||(w.set(X.x,X.y+8.4,X.z).project(e),w.z>1||Math.abs(w.x)>1||Math.abs(w.y)>1))continue;let B=A[q];B||(B=document.createElement("div"),B.className="mk vpk",P.appendChild(B),A.push(B)),q++;const k=`${jn[H.id].ten} · ${Math.round(Z)} m`;B._t!==k&&(B._t=k,B.textContent=k),B.style.borderLeftColor=_i[H.ri].col,B.style.color=H.ri?_i[H.ri].col:"",B.style.display="",B.style.transform=`translate(${(w.x*.5+.5)*$|0}px,${(-w.y*.5+.5)*I|0}px) translate(-50%,-100%)`,Xc(B,Z,!1,_i[H.ri].col)}for(let H=q;H<A.length;H++)A[H].style.display="none";L?(b+=G,b>2.9&&(T.classList.remove("in"),L=!1,b=0)):S.length&&(b+=G,b>.35&&W())},radar(G,F,$,I,q){for(const H of f){if(H.picked)continue;const X=H.root.position,Z=Math.hypot(X.x-n.pos.x,X.z-n.pos.z);if(!q&&Z>450)continue;let[B,k]=F(X.x,X.z);const Q=Math.hypot(B-$,k-$)>$-6;if(Q){if(!q)continue;const ct=Math.atan2(k-$,B-$);B=$+Math.cos(ct)*($-6),k=$+Math.sin(ct)*($-6)}G.fillStyle=_i[H.ri].col,G.globalAlpha=Q?.6:.95,G.beginPath(),G.moveTo(B,k-4),G.lineTo(B+3.5,k),G.lineTo(B,k+4),G.lineTo(B-3.5,k),G.fill()}G.globalAlpha=1},map(G,F){for(const $ of f){if($.picked)continue;const[I,q]=F($.root.position.x,$.root.position.z);G.fillStyle=_i[$.ri].col,G.beginPath(),G.moveTo(I,q-6),G.lineTo(I+5,q),G.lineTo(I,q+6),G.lineTo(I-5,q),G.fill()}},objects:()=>f.map(G=>G.fxg)}}const pa=new C;function Vi(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;pa.copy(t),pa[n]=0,pa.normalize();const c=.5*r/(r+a),h=1-pa.angleTo(i)/l;return Math.sign(pa[e])===1?h*c:a/(r+a)+c+c*(1-h)}class Jm extends ze{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new C,l=new C,c=new C(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=h.length/6,p=new C,x=.5/s;for(let v=0,g=0;v<h.length;v+=3,g+=2)switch(a.fromArray(h,v),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[v+0]=c.x*Math.sign(a.x)+l.x*o,h[v+1]=c.y*Math.sign(a.y)+l.y*o,h[v+2]=c.z*Math.sign(a.z)+l.z*o,d[v+0]=l.x,d[v+1]=l.y,d[v+2]=l.z,Math.floor(v/m)){case 0:p.set(1,0,0),f[g+0]=Vi(p,l,"z","y",o,n),f[g+1]=1-Vi(p,l,"y","z",o,e);break;case 1:p.set(-1,0,0),f[g+0]=1-Vi(p,l,"z","y",o,n),f[g+1]=1-Vi(p,l,"y","z",o,e);break;case 2:p.set(0,1,0),f[g+0]=1-Vi(p,l,"x","z",o,t),f[g+1]=Vi(p,l,"z","x",o,n);break;case 3:p.set(0,-1,0),f[g+0]=1-Vi(p,l,"x","z",o,t),f[g+1]=1-Vi(p,l,"z","x",o,n);break;case 4:p.set(0,0,1),f[g+0]=1-Vi(p,l,"x","y",o,t),f[g+1]=1-Vi(p,l,"y","x",o,e);break;case 5:p.set(0,0,-1),f[g+0]=Vi(p,l,"x","y",o,t),f[g+1]=1-Vi(p,l,"y","x",o,e);break}}}function Qm(i,t,e,n,s="#f1ece0"){i.save(),i.translate(t,e),i.scale(n/100,n/100),i.fillStyle=s,i.strokeStyle=s,i.lineCap="round",i.lineWidth=14;for(const o of[.7,-.7]){i.save(),i.rotate(o),i.beginPath(),i.moveTo(-62,0),i.lineTo(62,0),i.stroke();for(const r of[-62,62])i.beginPath(),i.arc(r,-7,9,0,7),i.arc(r,7,9,0,7),i.fill();i.restore()}i.beginPath(),i.ellipse(0,-14,36,34,0,0,7),i.fill(),i.fillRect(-20,6,40,26),i.fillStyle="#121316",i.beginPath(),i.ellipse(-14,-14,10,11,0,0,7),i.ellipse(14,-14,10,11,0,0,7),i.fill(),i.beginPath(),i.moveTo(0,-2),i.lineTo(-5,8),i.lineTo(5,8),i.fill();for(let o=-2;o<=2;o++)i.fillRect(o*7-1.5,20,3,12);i.restore()}const jh={};function oS(i){if(jh[i])return jh[i];const t=1024,e=256,n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d"),o=e*.62;s.fillStyle="#262a30",s.fillRect(0,0,t,e);for(let a=0;a<t;a+=58)s.fillStyle="rgba(255,255,255,.035)",s.fillRect(a,0,2,o);for(let a=40;a<o;a+=52)s.fillStyle="rgba(0,0,0,.35)",s.fillRect(0,a,t,2);for(let a=0;a<70;a++){const l=Math.random()*t,c=20+Math.random()*80,h=s.createLinearGradient(0,22,0,22+c);h.addColorStop(0,`rgba(140,60,30,${(.25+Math.random()*.3).toFixed(2)})`),h.addColorStop(1,"rgba(140,60,30,0)"),s.fillStyle=h,s.fillRect(l,22,1+Math.random()*3,c)}s.fillStyle="#9d0f16",s.fillRect(0,0,t,16),s.fillStyle="#c4141d",s.fillRect(0,30,t,12),s.fillStyle="#5a0a0e",s.fillRect(0,o-6,t,6),s.fillStyle="#0b0c0e",s.fillRect(0,o,t,e),s.fillStyle="#e8e2d2",s.beginPath();for(let a=0;a<6;a++){const l=t*.8+a*30;s.moveTo(l,48),s.lineTo(l+15,48),s.lineTo(l+7.5,74-a*2.5)}if(s.fill(),Qm(s,t*.89,112,90),i==="me"){s.fillStyle="#d61a22",s.font='900 54px "Be Vietnam Pro", Arial, sans-serif',s.textBaseline="middle",s.fillText("HẮC LONG",t*.34,96),s.strokeStyle="#d61a22",s.lineWidth=6,s.beginPath();for(let a=t*.12;a<t*.7;a+=4)s.lineTo(a,140+Math.sin(a*.03)*10);s.stroke()}for(let a=0;a<400;a++)s.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${(.015+Math.random()*.03).toFixed(3)})`,s.fillRect(Math.random()*t,Math.random()*e,3+Math.random()*25,2+Math.random()*8);const r=new mn(n);return r.colorSpace=ke,r.anisotropy=8,jh[i]=r}let Kh=null;function rS(){if(Kh)return Kh;const i=document.createElement("canvas");i.width=256,i.height=170;const t=i.getContext("2d");t.fillStyle="#0c0c0e",t.fillRect(0,0,256,170);for(let n=0;n<200;n++)t.fillStyle=`rgba(255,255,255,${(Math.random()*.03).toFixed(3)})`,t.fillRect(Math.random()*256,Math.random()*170,2+Math.random()*12,1+Math.random()*3);Qm(t,128,88,88),t.fillStyle="#b3121b",t.fillRect(0,0,256,8),t.fillRect(0,162,256,8);const e=new mn(i);return e.colorSpace=ke,Kh=e}const Me={dark:new Ct({color:3488321,roughness:.5,metalness:.3}),deck:new Ct({color:2894375,roughness:.9}),red:new Ct({color:11735579,roughness:.45,metalness:.2}),gun:new Ct({color:987154,roughness:.35,metalness:.85}),rust:new Ct({color:5911072,roughness:.8,metalness:.3}),win:new Ct({color:789776,emissive:16726554,emissiveIntensity:.35,roughness:.08,metalness:.6}),raft:new Ct({color:15328472,roughness:.55}),tarp:new Ct({color:3817258,roughness:.95}),lamp:new En({color:new Ft(16722458).multiplyScalar(5)}),tube:new Ct({color:2303274,roughness:.7,metalness:.05}),steel:new Ct({color:10133670,roughness:.3,metalness:.9}),cloth:new Ct({color:2369067,roughness:.95}),skin:new Ct({color:10119754,roughness:.8}),band:new Ct({color:10687002,roughness:.8})};function ks(i,t,e,n,s){const o=new me;o.position.set(t,e,n),o.rotation.y=s;const r=new ht(new li(.2,.62,4,10),Me.cloth);r.position.y=.95,r.castShadow=!0,o.add(r);for(const h of[-1,1]){const d=new ht(new li(.085,.5,3,8),Me.cloth);d.position.set(0,.3,h*.11),o.add(d)}const a=new ht(new fn(.15,14,10),Me.skin);a.position.y=1.55,o.add(a);const l=new ht(new fn(.158,14,8,0,Math.PI*2,0,Math.PI*.5),Me.band);l.position.y=1.57,o.add(l);const c=new ht(new ze(.75,.08,.06),Me.gun);return c.position.set(.3,1.08,.16),c.rotation.z=.35,o.add(c),i.add(o),o}function aS(i,t){const e=new me;e.rotation.order="YXZ";const n=z=>i.shadowy(z),s=(z,W,Y,G,F=e)=>(z.position.set(W,Y,G),F.add(z),z),o=(z,W,Y,G)=>new ht(new ze(z,W,Y),G),r=(z,W,Y,G,F=12)=>new ht(new rn(z,W,Y,F),G),a=(z,W,Y,G,F=.14)=>new ht(new Jm(z,W,Y,3,Math.min(F,z/2-.01,W/2-.01,Y/2-.01)),G),l=(z,W,Y,G,F=e)=>{const $=new C().subVectors(W,z),I=r(Y,Y,$.length(),G,8);return I.position.copy(z).addScaledVector($,.5),I.quaternion.setFromUnitVectors(new C(0,1,0),$.normalize()),F.add(I),I},c=t==="xuong"?12:t==="vutrang"?20:36,h=t==="xuong"?3.4:t==="vutrang"?5.2:8.6,d=n(i.vesselHull(c,h,new Ct({map:oS(t),roughness:.5,metalness:.35}),t==="xuong"?.5:.8));t==="xuong"&&(d.scale.y=.7),t==="me"&&(d.scale.y=1.35),e.add(d);const f=t==="xuong"?.92:t==="vutrang"?1.4:1.95;s(o(c*.9,.06,h*.84,Me.deck),0,f,0);const m=[],p=[],x=(z,W,Y=1)=>{const G=new me;s(G,z,W,0),n(s(r(.35*Y,.45*Y,.5*Y,Me.dark),0,.25*Y,0,G));const F=n(s(o(.12*Y,.75*Y,1.2*Y,Me.red),.45*Y,.75*Y,0,G));F.rotation.z=-.15;for(const $ of[-.14,.14]){const I=s(r(.05*Y,.06*Y,1.8*Y,Me.gun,8),1.1*Y,.72*Y,$*Y,G);I.rotation.z=Math.PI/2}return n(s(o(.6*Y,.35*Y,.5*Y,Me.gun),.1*Y,.7*Y,0,G)),m.push({yaw:G,muzzle:new C(2*Y,.72*Y,0)}),G},v=(z,W,Y,G)=>{const F=new me;s(F,z,W,Y),F.rotation.z=.35,n(s(o(1.4,.7,.9,Me.dark),0,0,0,F));for(let $=0;$<G;$++)s(r(.11,.11,.05,Me.red,10),.71,($%2-.5)*.3,(Math.floor($/2)-(Math.ceil(G/2)-1)/2)*.28,F).rotation.z=Math.PI/2;p.push(new C(z+.8,W+.4,Y))};let g=0,u=4,_=null;if(t==="xuong"){const z=-c*.12;n(s(a(1.5,.95,1.5,Me.dark,.18),z,f+.48,0));const W=s(a(.06,.62,1.4,Me.win,.02),z+.86,f+1.15,0);W.rotation.z=-.55,s(a(.9,.5,1.3,Me.red,.1),z-1,f+.25,0);const Y=f+2.35;for(const[G,F]of[[z+.7,.75],[z+.7,-.75],[z-1.3,.75],[z-1.3,-.75]])n(l(new C(G,f+.05,F),new C(G-.1,Y,F*.92),.045,Me.steel));n(s(a(2.4,.1,1.85,Me.red,.05),z-.35,Y+.04,0));for(const G of[-.45,.45])s(new ht(new fn(.09,8,6),Me.lamp),z+.85,Y-.05,G).userData.lamp=!0;for(const G of[-1,1]){const F=[];for(let I=0;I<=10;I++){const q=I/10,H=-c/2+.3+q*(c*.86);F.push(new C(H,f-.05+q*q*.35,G*(h/2-.05)*(1-Math.pow(q,3)*.75)))}const $=new Fi(new Zi(F),40,.3,10,!1);n(s(new ht($,Me.tube),0,0,0)),s(new ht(new Fi(new Zi(F.map(I=>I.clone().add(new C(0,.02,G*.29)))),40,.035,6,!1),Me.red),0,0,0)}for(const G of[-.7,0,.7])n(s(a(.62,.9,.46,Me.gun,.2),-c/2-.25,f+.3,G)),s(a(.5,.12,.48,Me.red,.05),-c/2-.25,f+.55,G),s(o(.16,1,.1,Me.gun),-c/2-.2,f-.6,G);x(c*.26,f,.85),s(a(1.4,.55,1.2,Me.tarp,.12),z-2.6,f+.28,0),ks(e,z-.6,f,.35,0),ks(e,c*.16,f,-.7,.4),g=z-1.35,u=2.6}else if(t==="vutrang"){const z=-c*.12;n(s(a(5.2,1.9,h*.78,Me.dark,.2),z,f+.95,0)),n(s(a(3.2,1.3,h*.62,Me.dark,.2),z+.4,f+2.55,0)),s(o(.05,.5,h*.55,Me.win),z+2.02,f+2.65,0);for(const W of[-1,1])s(o(2.4,.4,.05,Me.win),z+.4,f+2.65,W*(h*.31+.03));s(a(5.4,.18,h*.8,Me.red,.08),z,f+1.95,0),s(a(3.5,.12,h*.66,Me.red,.05),z+.4,f+3.25,0);for(const W of[-1,1])for(let Y=0;Y<5;Y++){const G=z+2.8+Y*1.55,F=W*h*(.4-Y*.018);l(new C(G,f,F),new C(G,f+.9,F),.03,Me.steel)}for(const W of[-1,1])l(new C(z+2.8,f+.9,W*h*.4),new C(z+2.8+6.2,f+.9,W*h*.328),.035,Me.steel);ks(e,z+3.4,f,1.3,-.3),ks(e,z-2.9,f,-1.2,Math.PI),ks(e,z+.4,f+1.9,1.85,.6),x(c*.3,f,1.05),v(z-1.6,f+2.1,0,6),n(s(r(.38,.45,1.6,Me.gun,12),z-2,f+3.6,0)),g=z+.4,u=6.5}else{const z=-c*.16;n(s(a(11,2.6,h*.8,Me.dark,.25),z,f+1.3,0)),n(s(a(7,2.2,h*.66,Me.dark,.25),z+.8,f+3.7,0)),n(s(a(4.2,1.7,h*.52,Me.dark,.22),z+1.4,f+5.65,0));for(const[F,$,I]of[[11.2,f+2.65,.8],[7.2,f+4.85,.66],[4.4,f+6.55,.52]])s(a(F,.2,h*I+.05,Me.red,.08),z+(F>10?0:F>6?.8:1.4),$,0);for(const F of[-1,1])for(let $=0;$<7;$++){const I=z+5.8+$*1.7;l(new C(I,f,F*h*.42),new C(I,f+1,F*h*.42*(1-$*.05)),.035,Me.steel)}for(const F of[-1,1])l(new C(z+5.8,f+1,F*h*.42),new C(z+5.8+10.2,f+1,F*h*.42*.7),.04,Me.steel);for(const[F,$,I,q]of[[11,f+2.75,.8,0],[7,f+4.95,.66,.8]])for(const H of[-1,1]){const X=H*(h*I/2-.12),Z=z+q-F/2+.2,B=z+q+F/2-.2;l(new C(Z,$+.75,X),new C(B,$+.75,X),.03,Me.steel);for(let k=Z;k<=B+.01;k+=(B-Z)/6)l(new C(k,$,X),new C(k,$+.75,X),.025,Me.steel)}for(const F of[-1,1])for(const $ of[z-2.2,z-.6]){const I=n(s(new ht(new li(.32,.9,4,12),Me.raft),$,f+3.15,F*(h*.4-.35)));I.rotation.z=Math.PI/2}for(const F of[-1,1]){const $=s(r(.22,.16,.36,Me.gun,12),z+3.4,f+6.75,F*.9);$.rotation.z=Math.PI/2,s(new ht(new Qa(.18,12),Me.lamp),z+3.59,f+6.75,F*.9).rotation.y=Math.PI/2}const W=z+.1,Y=f+6.5;for(const[F,$]of[[[W-.6,Y,-.9],[W,Y+3.2,0]],[[W-.6,Y,.9],[W,Y+3.2,0]],[[W+.7,Y,0],[W,Y+3.2,0]]])n(l(new C(...F),new C(...$),.06,Me.steel));const G=s(new me,W,Y+3.35,0);_=G,n(s(a(.25,.2,3.2,Me.dark,.06),0,0,0,G)),s(r(.18,.22,.3,Me.gun,10),W,Y+3.15,0),ks(e,z+7,f,2.2,.3),ks(e,z+9.5,f,-2,-.2),ks(e,z-6.5,f,1.8,Math.PI),ks(e,z+.8,f+2.6,-3.1,.8),s(o(.06,.6,h*.45,Me.win),z+3.52,f+5.8,0);for(const F of[-1,1]){for(let $=0;$<4;$++)s(o(1,.45,.05,Me.win),z-4+$*2.6,f+1.6,F*(h*.4+.03));s(o(5,.45,.05,Me.win),z+.8,f+3.9,F*(h*.33+.03))}x(c*.3,f,1.4),x(z-3.2,f+2.6,1.2),v(z+4.2,f+2.95,-1.4,6),v(z+4.2,f+2.95,1.4,6),v(z-5,f+2.95,0,8);for(const F of[-1.4,1.4])n(s(r(.6,.7,2.6,Me.gun,14),z-1.5,f+6,F));for(let F=0;F<3;F++)s(o(2.4,1,1.6,Me.tarp),c*.06+F*2.6,f+.5,(F%2-.5)*2.2);g=z+1.4,u=11}const y=t==="xuong"?f+2.4:t==="vutrang"?f+3.3:f+6.6;n(s(r(.05,.08,u,Me.gun,8),g,y+u/2,0));const P=t==="me"?4.2:t==="vutrang"?2.6:1.8,A=P*.66,w=new ai(P,A,16,8);w.translate(-P/2,-A/2,0);const T=s(new ht(w,new Ct({map:rS(),side:bn,roughness:.8})),g-.05,y+u,0),S={geo:w,base:w.attributes.position.array.slice(),mesh:T,radar:_};for(const[z,W]of[[g,y+u+.15],[c*.42,f+.4]]){const Y=s(new ht(new fn(.12,8,6),Me.lamp),z,W,0);Y.userData.lamp=!0}return{g:e,L:c,B:h,guns:m,pods:p,flag:S,hp:t==="xuong"?90:t==="vutrang"?220:1400,vmax:t==="xuong"?14:t==="vutrang"?9.5:7}}function lS(i,t,e){const n=i.geo.attributes.position,s=i.base;for(let o=0;o<n.count;o++){const r=s[o*3],a=s[o*3+1],l=-r;n.setZ(o,Math.sin(l*3.4-t*8*e+a*1.3)*.14*l)}n.needsUpdate=!0,i.geo.computeVertexNormals(),i.radar&&(i.radar.rotation.y=t*2.4)}const cS={than:{ten:"Tàu chở than lậu",loot:"than"},go:{ten:"Tàu chở gỗ lậu",loot:"go"},xang:{ten:"Tàu chở xăng dầu lậu",loot:"xang"},thuoc:{ten:"Tàu chở thuốc lá lậu",loot:"thuoc"},dientu:{ten:"Xuồng chở hàng điện tử lậu",loot:"dientu"}},Ae=Math.random,Ye=(i,t={})=>new Ct({color:i,roughness:.75,...t}),ba=(()=>{const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#b8b8b8",t.fillRect(0,0,256,256);for(let n=0;n<1400;n++){const s=120+Ae()*135|0;t.fillStyle=`rgba(${s},${s},${s},.35)`,t.fillRect(Ae()*256,Ae()*256,2+Ae()*18,1+Ae()*6)}const e=new mn(i);return e.wrapS=e.wrapT=Wn,e})(),jt={cabin:Ye(15131091,{roughness:.7,roughnessMap:ba}),cabinB:Ye(13621212,{roughness:.65,roughnessMap:ba}),dark:Ye(2303788,{roughness:.55,metalness:.35}),deck:Ye(4866615,{roughness:.9,roughnessMap:ba}),win:new Ct({color:791064,emissive:16761466,emissiveIntensity:.18,roughness:.05,metalness:.7}),steel:Ye(10134184,{roughness:.35,metalness:.85}),rustM:Ye(7027234,{roughness:.85,metalness:.3}),tire:Ye(1184274,{roughness:.95}),ring:Ye(16738835,{roughness:.5}),ringW:Ye(15921906,{roughness:.5}),soot:Ye(1381653,{roughness:1}),coal:Ye(1184274,{roughness:.95,flatShading:!0}),log:Ye(6964262,{roughness:.9}),logEnd:Ye(12619870,{roughness:.85}),drumB:Ye(2051994,{roughness:.4,metalness:.55}),drumR:Ye(11019806,{roughness:.4,metalness:.55}),drumY:Ye(14263584,{roughness:.4,metalness:.5}),carton:Ye(12162408,{roughness:.9}),tape:Ye(14468250,{roughness:.8}),tarp:Ye(3104655,{roughness:.95}),tarpG:Ye(4151854,{roughness:.95}),wrap:new Ke({color:10465988,roughness:.2,clearcoat:1,transparent:!0,opacity:.82}),white:Ye(15658730,{roughness:.55,roughnessMap:ba}),net:Ye(3107386,{roughness:1}),netR:Ye(9054756,{roughness:1}),float:Ye(16742938,{roughness:.45}),crate:Ye(2060213,{roughness:.5}),bulb:new En({color:new Ft(16773824).multiplyScalar(3)}),red:new En({color:new Ft(16722474).multiplyScalar(3)}),green:new En({color:new Ft(2817898).multiplyScalar(3)}),flag:Ye(10133928,{side:bn,roughness:.85}),skin:Ye(11565650,{roughness:.8}),brown:Ye(5981746,{roughness:.95}),navy:Ye(2502975,{roughness:.95}),orange:Ye(16742938,{roughness:.6}),yellow:Ye(15909402,{roughness:.6}),straw:Ye(14271628,{roughness:.9}),cap:Ye(1911378,{roughness:.8}),boot:Ye(1710618,{roughness:.7})},Zh={};function hS(i){if(Zh[i])return Zh[i];const t=1024,e=256,n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d"),o=e*.62,r=(l,c,h)=>{for(let d=0;d<l;d++){const f=Ae()*t,m=20+Ae()*90,p=s.createLinearGradient(0,h,0,h+m);p.addColorStop(0,`rgba(${c},${(.25+Ae()*.35).toFixed(2)})`),p.addColorStop(1,`rgba(${c},0)`),s.fillStyle=p,s.fillRect(f,h,1+Ae()*3,m)}};if(i==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<e;c+=22)s.fillStyle=l[(c/22|0)%4],s.fillRect(0,c,t,22),s.fillStyle="rgba(20,10,4,.55)",s.fillRect(0,c,t,2);for(let c=0;c<700;c++){const h=Ae()*e;s.strokeStyle=`rgba(${Ae()<.5?"30,16,6":"150,100,60"},${(.08+Ae()*.15).toFixed(2)})`,s.lineWidth=1+Ae(),s.beginPath(),s.moveTo(Ae()*t,h),s.lineTo(Ae()*t,h+(Ae()-.5)*4),s.stroke()}s.fillStyle="#2b6a3a",s.fillRect(0,0,t,16),s.fillStyle="#e2dccb",s.fillRect(0,16,t,4),s.fillStyle="rgba(25,30,20,.6)",s.fillRect(0,o+8,t,e)}else if(i==="compo")s.fillStyle="#1c1f24",s.fillRect(0,0,t,e),s.fillStyle="#0b0c0e",s.fillRect(0,o-10,t,e),s.fillStyle="#5d6670",s.fillRect(0,28,t,5),s.fillStyle="#a4aab0",s.fillRect(0,0,t,8);else if(i==="cn"){s.fillStyle="#1d4f8f",s.fillRect(0,0,t,o),s.fillStyle="#f0f0ea",s.fillRect(0,0,t,12),s.fillRect(0,o-22,t,8),s.fillStyle="#8d2418",s.fillRect(0,o-14,t,e);for(let l=0;l<t;l+=60)s.fillStyle="rgba(0,0,0,.18)",s.fillRect(l,12,2,o-34);r(110,"150,75,35",12)}else{const l=i==="dau"?"#2a3550":"#3b4240";s.fillStyle=l,s.fillRect(0,0,t,o),s.fillStyle="#7a2a1e",s.fillRect(0,o,t,e),s.fillStyle="#e7e7e2",s.fillRect(0,o-5,t,4),s.fillStyle="#c9c4b6",s.fillRect(0,0,t,10);for(let c=0;c<t;c+=64)s.fillStyle="rgba(0,0,0,.25)",s.fillRect(c,10,2,o-15);for(let c=50;c<o;c+=46)s.fillStyle="rgba(0,0,0,.2)",s.fillRect(0,c,t,2);r(160,"150,75,35",10);for(let c=0;c<40;c++)s.fillStyle=`rgba(${110+Ae()*50|0},${55+Ae()*20|0},25,${(.25+Ae()*.4).toFixed(2)})`,s.beginPath(),s.ellipse(Ae()*t,10+Ae()*(o-20),4+Ae()*16,3+Ae()*10,0,0,7),s.fill();s.fillStyle="#f0f0ea",s.font="700 16px Arial";for(let c=0;c<4;c++)s.fillText(String(4-c),t*.955,o-70+c*22)}for(let l=0;l<500;l++)s.fillStyle=`rgba(${Ae()<.5?"255,255,255":"0,0,0"},${(.015+Ae()*.03).toFixed(3)})`,s.fillRect(Ae()*t,Ae()*e,3+Ae()*25,2+Ae()*8);const a=new mn(n);return a.colorSpace=ke,a.anisotropy=8,Zh[i]=a}function uS(i,t,e){const n=document.createElement("canvas");n.width=512,n.height=96;const s=n.getContext("2d");s.fillStyle=t,s.font='800 62px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC","Be Vietnam Pro",Arial,sans-serif',s.textBaseline="middle",s.textAlign="center",s.fillText(i,256,52,496);for(let r=0;r<120;r++)s.clearRect(Ae()*512,Ae()*96,2+Ae()*10,1+Ae()*3);const o=new mn(n);return o.colorSpace=ke,o.anisotropy=8,o}function fS(){const i=document.createElement("canvas");i.width=300,i.height=200;const t=i.getContext("2d");t.fillStyle="#de2910",t.fillRect(0,0,300,200),t.fillStyle="#ffde00",t.translate(300,0),t.scale(-1,1);const e=(s,o,r,a)=>{t.beginPath();for(let l=0;l<10;l++){const c=a+l*Math.PI/5,h=l%2?r*.382:r;t.lineTo(s+h*Math.cos(c),o+h*Math.sin(c))}t.closePath(),t.fill()};e(50,50,30,-Math.PI/2);for(const[s,o]of[[10,2],[12,4],[12,7],[10,9]])e(s*10,o*10,10,Math.atan2(5-o,5-s));const n=new mn(i);return n.colorSpace=ke,n.anisotropy=4,n}function vr(i,t,e,n,s,o,r="nhin"){const a=new me;a.position.set(t,e,n),a.rotation.y=s;const l=o==="cn"?Ae()<.5?jt.orange:jt.yellow:Ae()<.5?jt.brown:jt.navy,c=new ht(new li(.21,.58,4,10),l);c.position.y=.98,c.castShadow=!0,a.add(c);for(const f of[-1,1]){const m=new ht(new li(.085,.5,3,8),o==="cn"?jt.boot:jt.navy);m.position.set(0,.32,f*.11),a.add(m)}const h=new ht(new fn(.15,14,10),jt.skin);if(h.position.y=1.55,a.add(h),o==="cn"){const f=new ht(new fn(.16,12,8,0,Math.PI*2,0,Math.PI*.5),jt.cap);f.position.y=1.58,a.add(f);const m=new ht(new ze(.18,.02,.2),jt.cap);m.position.set(.17,1.6,0),a.add(m)}else{const f=new ht(new bo(.34,.2,18,1,!0),jt.straw);f.material.side=bn,f.position.y=1.72,a.add(f)}const d=[];for(const f of[-1,1]){const m=new me;m.position.set(0,1.28,f*.27),a.add(m);const p=new ht(new li(.07,.48,3,8),l);p.position.y=-.27,m.add(p),d.push(m)}return a.userData={arms:d,ph:Ae()*6,job:r,body:c,y0:e},i.add(a),a}function dS(i,t,e="than"){const n=new me;n.rotation.order="YXZ";const s=I=>i.shadowy(I),o=(I,q,H,X,Z=n)=>(I.position.set(q,H,X),Z.add(I),s(I)),r=(I,q,H,X)=>new ht(new ze(I,q,H),X),a=(I,q,H,X,Z=.12)=>new ht(new Jm(I,q,H,3,Math.min(Z,I/2-.01,q/2-.01,H/2-.01)),X),l=(I,q,H,X,Z=14)=>new ht(new rn(I,q,H,Z),X),c=(I,q,H,X)=>{const Z=new C().subVectors(q,I),B=l(H,H,Z.length(),X,6);return B.position.copy(I).addScaledVector(Z,.5),B.quaternion.setFromUnitVectors(new C(0,1,0),Z.normalize()),n.add(B),B},h=(I,q,H)=>new C(I,q,H),d=(I,q,H,X,Z=.12)=>{const B=new ht(new fn(Z,8,6),I);return B.position.set(q,H,X),B.userData.lamp=!0,n.add(B),B},f=t==="xam",m=t==="lau"&&e==="dientu",p=f?19:m?12:e==="go"?17:16,x=f?5.2:m?3.4:4.6,v=f?"cn":m?"compo":e==="go"?"go":e==="xang"?"dau":"thep",g=s(i.vesselHull(p,x,new Ct({map:hS(v),roughness:m?.3:.75,metalness:v==="go"?0:.3,roughnessMap:m?null:ba}),m?.45:.75));m&&(g.scale.y=.65),n.add(g);const u=m?.85:1.25;o(r(p*.88,.06,x*.82,jt.deck),0,u,0).receiveShadow=!0;const _=[],y=[],P=[],A=(I,q,H,X=3.2)=>{const Z=uS(I,q),B=new Ct({map:Z,transparent:!0,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2}),k=p*.2,Q=x/2*.97+.03,ct=u-(m?.15:.35);for(const j of[-1,1]){const K=new ht(new ai(X,X*96/512),B);K.position.set(k,ct,j*Q),K.rotation.y=j>0?0:Math.PI,n.add(K)}};if(f?A(`琼三沙渔${String(1e4+(Ae()*89999|0)).slice(0,5)}`,"#ffffff","",4.2):!m&&Ae()<.55&&A(`QN-${9e3+(Ae()*999|0)}-TS`,"#efeee6","",3),!m){const I=u+.85,q=-p*.42,H=p*.3;for(const X of[-1,1]){const Z=X*x*.4;c(h(q,I,Z),h(H,I,Z*.92),.03,jt.steel);for(let B=q;B<=H;B+=1.6)c(h(B,u,Z),h(B,I,Z),.025,jt.steel);for(let B=0;B<4;B++){const k=new ht(new hs(.24,.1,8,16),jt.tire);k.position.set(-p*.3+B*p*.18,u-.3,X*(x/2*.9+.05)),n.add(k)}}}if(f){const I=p*.14;o(a(4.6,2.3,x*.72,jt.white,.16),I,u+1.15,0),o(a(3,1.4,x*.56,jt.white,.14),I+.5,u+2.95,0),o(r(.05,.55,x*.48,jt.win),I+2.02,u+3.05,0);for(const X of[-1,1]){for(let Z=0;Z<3;Z++)o(r(.9,.55,.05,jt.win),I-1.4+Z*1.3,u+1.5,X*(x*.36+.02));o(r(2.2,.45,.05,jt.win),I+.5,u+3.05,X*(x*.28+.02))}o(a(3.2,.12,x*.6,jt.dark,.05),I+.5,u+3.72,0),o(l(.3,.36,1.6,jt.white,12),I-1.6,u+3.1,0),o(l(.31,.31,.3,jt.soot,12),I-1.6,u+4,0),o(l(.08,.1,4.5,jt.steel,8),I+.6,u+5.9,0),o(a(.2,.15,1.8,jt.dark,.05),I+.6,u+4.6,0);for(const X of[-.6,.6])o(l(.015,.015,2.4,jt.steel,4),I+.2,u+5,X);const q=-p*.4;for(const X of[-1,1])c(h(q,u,X*1.9),h(q+.4,u+4.6,0),.13,jt.rustM);c(h(q+.4,u+4.6,-1),h(q+.4,u+4.6,1),.14,jt.rustM);for(const X of[-1,1]){const Z=new ht(new rn(.35,.35,.5,14),jt.dark);Z.rotation.x=Math.PI/2,Z.position.set(q+2.2,u+.5,X*1.1),n.add(Z)}for(let X=0;X<4;X++)o(new ht(new Hr(.95,2),X%2?jt.net:jt.netR),-p*.28+X*1.2,u+.42,(X%2-.5)*1.6).scale.set(1,.42,1.1);for(let X=0;X<10;X++)o(new ht(new fn(.17,10,8),jt.float),-p*.32+Ae()*4,u+.75,(Ae()-.5)*3);for(let X=0;X<6;X++)o(a(.8,.4,.55,jt.crate,.05),p*.34+X%3*.85,u+.2+(X>2?.42:0),X>2?.3:-.3);const H=p*.4;o(l(.06,.08,3.6,jt.steel,8),H,u+1.8,0);for(const X of[-1,1]){c(h(H,u+3.4,X*.1),h(q+.4,u+4.4,X*.9),.015,jt.dark);for(let Z=0;Z<12;Z++){const B=(Z+.5)/12,k=H+(q+.4-H)*B,Q=d(jt.bulb,k,u+3.4+B*1-Math.sin(B*Math.PI)*.35-.22,X*(.1+B*.8)+X*.5,.15);P.push(Q)}}d(jt.red,I+1.4,u+3.75,-x*.3,.1),d(jt.green,I+1.4,u+3.75,x*.3,.1),d(jt.bulb,I+.6,u+8.2,0,.12),_.push(vr(n,-p*.18,u,1.4,Math.PI*.9,"cn","keo"),vr(n,-p*.22,u,-1.3,-Math.PI*.9,"cn","keo"),vr(n,p*.36,u,.9,.3,"cn","nhin"))}else{const I=m?2.4:3.4,q=-p*.33;if(m){o(a(I,1.1,x*.66,jt.dark,.18),q+1.2,u+.55,0);const Z=o(a(.06,.6,x*.6,jt.win,.02),q+2.45,u+1.25,0);Z.rotation.z=-.55;for(const B of[-.8,0,.8])o(a(.62,.95,.46,jt.dark,.18),-p/2-.25,u+.3,B),o(r(.16,1,.1,jt.dark),-p/2-.2,u-.6,B);d(jt.red,q+2.2,u+1,-.9,.07),d(jt.green,q+2.2,u+1,.9,.07)}else{o(a(I,2.3,x*.72,jt.cabin,.14),q,u+1.15,0),o(a(I+.5,.14,x*.8,jt.dark,.05),q,u+2.36,0),o(r(.05,.6,x*.55,jt.win),q+I/2+.01,u+1.75,0);for(const B of[-1,1])for(let k=0;k<2;k++)o(r(.8,.5,.05,jt.win),q-.7+k*1.3,u+1.75,B*(x*.36+.02));o(l(.22,.26,1.7,jt.dark,10),q-1,u+3.1,0),o(l(.23,.23,.25,jt.soot,10),q-1,u+3.95,0);const Z=o(l(.18,.13,.32,jt.dark,12),q+1.2,u+2.6,0);Z.rotation.z=Math.PI/2;for(const B of[-.5,.5])o(l(.015,.015,2.2,jt.steel,4),q-.3,u+3.5,B);for(const B of[-1,1]){const k=new ht(new hs(.32,.08,8,18),jt.ring);k.position.set(q+.4,u+1.4,B*(x*.36+.09)),n.add(k)}d(jt.red,q+1.5,u+2.45,-x*.37,.09),d(jt.green,q+1.5,u+2.45,x*.37,.09)}const H=-p*.16,X=p*.34;if(e==="than"){for(let Z=0;Z<3;Z++){const B=new Hr(1.6,3),k=B.attributes.position;for(let ct=0;ct<k.count;ct++)k.setXYZ(ct,k.getX(ct)*(1+(Ae()-.5)*.22),Math.max(0,k.getY(ct))*(.7+Ae()*.2),k.getZ(ct)*(1+(Ae()-.5)*.22));B.computeVertexNormals(),o(new ht(B,jt.coal),H+1.5+Z*2.6,u,(Ae()-.5)*.5).scale.set(1,.85,x/3.5)}for(const Z of[-1,1])o(r(X-H+1,.7,.12,jt.rustM),(H+X)/2,u+.35,Z*(x*.41));o(r(.12,.7,x*.82,jt.rustM),X+.5,u+.35,0)}else if(e==="go"){const Z=[];for(let B=0;B<3;B++)for(let k=0;k<4-B;k++){const Q=(k-(3-B)/2)*.8,ct=u+.42+B*.7,j=new me;j.position.set((H+X)/2,ct,Q),n.add(j);const K=s(new ht(new rn(.38,.41,X-H,14),jt.log));K.rotation.z=Math.PI/2,j.add(K);for(const bt of[-1,1]){const Tt=new ht(new Qa(.37,14),jt.logEnd);Tt.position.x=bt*((X-H)/2+.01),Tt.rotation.y=bt*Math.PI/2,j.add(Tt)}Z.push([B,j])}Z.sort((B,k)=>k[0]-B[0]).forEach(([,B])=>y.push(B));for(const B of[H+.3,(H+X)/2,X-.3])for(const k of[-1,1])o(l(.07,.08,2.4,jt.rustM,8),B,u+1.2,k*x*.38);for(const B of[-1,1])c(h(H+.3,u+2.2,B*x*.38),h(X-.3,u+2.2,B*x*.38),.03,jt.dark)}else if(e==="xang"){for(let Z=0;Z<6;Z++)for(let B=0;B<3;B++){const k=o(l(.3,.3,.9,(Z+B)%3===0?jt.drumR:(Z+B)%3===1?jt.drumB:jt.drumY,16),H+.5+Z*.72,u+.45,(B-1)*.72);o(l(.31,.31,.04,jt.dark,16),0,.2,0,k),o(l(.31,.31,.04,jt.dark,16),0,-.2,0,k)}for(let Z=0;Z<3;Z++)o(l(.3,.3,.9,jt.drumB,16),H+1+Z*1.3,u+1.35,(Z%2-.5)*.7);o(l(.05,.05,2.5,jt.dark,6),X-.3,u+1,.5).rotation.x=1.2}else if(e==="thuoc"){for(let k=0;k<4;k++)for(let Q=0;Q<2;Q++)for(let ct=0;ct<2;ct++)o(a(.95,.6,1.1,jt.carton,.04),H+.8+k*1.05,u+.3+ct*.62,(Q-.5)*1.2),o(r(.97,.62,.12,jt.tape),H+.8+k*1.05,u+.3+ct*.62,(Q-.5)*1.2);const Z=o(a(2.6,.1,x*.72,jt.tarp,.04),H+3.4,u+1.32,0);Z.rotation.z=.1;const B=o(a(1.8,.1,x*.7,jt.tarpG,.04),H+1.2,u+1.3,0);B.rotation.z=-.08}else for(let Z=0;Z<3;Z++)for(let B=0;B<2;B++)o(a(1,.85,1,jt.wrap,.06),H+1.4+Z*1.1,u+.43,(B-.5)*1.1);m?_.push(vr(n,q+1,u,.4,0,"lau","nhin")):_.push(vr(n,q+2.4,u,-x*.25,.4,"lau","nhin"),vr(n,(H+X)/2+.6,u,x*.33,e==="go"?-Math.PI/2:.2,"lau",e==="go"?"vat":"nhin"))}const w=f?p*.14+.6:-p*.33,T=u+(f?7.6:m?1.2:2.45),S=f?1.2:3;f||o(l(.05,.07,S,jt.dark,8),w,T+S/2,0);const b=f?1.5:1.4,L=f?1:.6,z=new ai(b,L,12,4);if(z.translate(-b/2,-L/2,0),!f){const I=z.attributes.position;for(let q=0;q<I.count;q++)I.setY(q,I.getY(q)*(1- -I.getX(q)/b*.8)-L*.1*(-I.getX(q)/b))}f&&(jt.cn||=new Ct({map:fS(),side:bn,roughness:.8}));const W=new ht(z,f?jt.cn:jt.flag);W.position.set(w-.05,T+S,0),n.add(W);const Y={geo:z,base:z.attributes.position.array.slice(),mesh:W},G=f?140:m?110:180,F=f?8.5:m?13.5:7.5;function $(I,q,H){for(const X of _){const Z=X.userData,B=H?7:2.2,k=Math.sin(I*B+Z.ph);if(Z.job==="keo")Z.arms[0].rotation.z=-1.1+k*.6,Z.arms[1].rotation.z=-1.1+k*.6,Z.body.rotation.z=-.25+k*.15;else if(Z.job==="vat"){const Q=H?Math.max(0,Math.sin(I*3+Z.ph)):0;Z.arms[0].rotation.z=Z.arms[1].rotation.z=-.4-Q*2.2,Z.body.rotation.z=-Q*.4}else Z.arms[0].rotation.z=k*(H?.9:.15),Z.arms[1].rotation.z=-k*(H?.9:.15),H&&(Z.arms[0].rotation.x=-.6);X.position.y=Z.y0+(H?Math.abs(k)*.05:0)}}return{g:n,L:p,B:x,guns:[],pods:[],flag:Y,hp:G,vmax:F,logs:y,crew:_,lamps:P,anim:$}}const f0="tuantravinh.khoang",Jh=16,so={than(i,t,e,n){const s=[[.3,.7,.2],[.55,.72,.22],[.75,.7,.17],[.42,.5,.18],[.63,.48,.16],[.52,.32,.14]];for(const[o,r,a]of s){i.fillStyle="#161616",i.beginPath();for(let l=0;l<7;l++){const c=l/7*6.283+o*9,h=a*n*(.8+(l*37+o*100)%10/30);i.lineTo(t+o*n+Math.cos(c)*h,e+r*n+Math.sin(c)*h*.8)}i.closePath(),i.fill(),i.strokeStyle="rgba(160,170,185,.55)",i.lineWidth=n*.015,i.stroke()}},go(i,t,e,n){const s=[[.32,.66],[.68,.66],[.5,.36]];for(const[o,r]of s){const a=t+o*n,l=e+r*n,c=n*.19;i.fillStyle="#5a3418",i.beginPath(),i.arc(a,l,c,0,7),i.fill(),i.fillStyle="#d2a06a",i.beginPath(),i.arc(a,l,c*.84,0,7),i.fill(),i.strokeStyle="#a3713f",i.lineWidth=n*.012;for(const h of[.62,.4,.18])i.beginPath(),i.arc(a,l,c*h,0,7),i.stroke()}},xang(i,t,e,n){const s=n*.46,o=n*.66,r=t+n*.27,a=e+n*.18,l=i.createLinearGradient(r,0,r+s,0);l.addColorStop(0,"#123a78"),l.addColorStop(.45,"#3b7fe0"),l.addColorStop(1,"#0d2a5a"),i.fillStyle=l,i.fillRect(r,a,s,o),i.fillStyle="#c8302a",i.fillRect(r,a+o*.3,s,o*.14),i.fillRect(r,a+o*.62,s,o*.08),i.fillStyle="#0a1d3d",i.beginPath(),i.ellipse(r+s/2,a,s/2,n*.05,0,0,7),i.fill(),i.fillStyle="#ffd54a",i.font=`900 ${n*.1}px Arial`,i.textAlign="center",i.textBaseline="middle",i.fillText("DO",r+s/2,a+o*.52)},thuoc(i,t,e,n){const s=n*.44,o=n*.6,r=t+n*.28,a=e+n*.2;i.fillStyle="#f1efe8",i.fillRect(r,a,s,o),i.fillStyle="#c4231c",i.beginPath(),i.moveTo(r,a),i.lineTo(r+s,a),i.lineTo(r+s,a+o*.28),i.lineTo(r+s/2,a+o*.42),i.lineTo(r,a+o*.28),i.closePath(),i.fill();for(let l=0;l<4;l++)i.fillStyle="#f5e9d2",i.fillRect(r+s*(.12+l*.2),a-n*.1,s*.13,n*.12),i.fillStyle="#d88a3a",i.fillRect(r+s*(.12+l*.2),a-n*.1,s*.13,n*.03)},dientu(i,t,e,n){const s=n*.38,o=n*.66,r=t+n*.31,a=e+n*.17,l=n*.06;i.fillStyle="#1b1f26",i.beginPath(),i.roundRect(r,a,s,o,l),i.fill();const c=i.createLinearGradient(r,a,r+s,a+o);c.addColorStop(0,"#5fd2ff"),c.addColorStop(1,"#3a4cff"),i.fillStyle=c,i.beginPath(),i.roundRect(r+n*.03,a+n*.05,s-n*.06,o-n*.11,l*.5),i.fill(),i.fillStyle="#1b1f26",i.beginPath(),i.arc(r+s/2,a+n*.025,n*.012,0,7),i.fill()},haisan(i,t,e,n){const s=t+n*.47,o=e+n*.52,r=i.createLinearGradient(0,o-n*.2,0,o+n*.2);r.addColorStop(0,"#5a7a96"),r.addColorStop(1,"#d9e4ee"),i.fillStyle=r,i.beginPath(),i.ellipse(s,o,n*.3,n*.15,0,0,7),i.fill(),i.beginPath(),i.moveTo(s+n*.26,o),i.lineTo(s+n*.44,o-n*.15),i.lineTo(s+n*.44,o+n*.15),i.closePath(),i.fill(),i.fillStyle="#0b1220",i.beginPath(),i.arc(s-n*.19,o-n*.03,n*.03,0,7),i.fill()},noitang(i,t,e,n){const s=n*.6,o=n*.46,r=t+n*.2,a=e+n*.28;i.fillStyle="#d6ecf7",i.fillRect(r,a,s,o),i.strokeStyle="#7fb4d3",i.lineWidth=n*.02,i.strokeRect(r,a,s,o),i.strokeStyle="#3c8dc0",i.lineWidth=n*.025;const l=r+s/2,c=a+o/2,h=n*.14;for(let d=0;d<3;d++){const f=d*Math.PI/3;i.beginPath(),i.moveTo(l-Math.cos(f)*h,c-Math.sin(f)*h),i.lineTo(l+Math.cos(f)*h,c+Math.sin(f)*h),i.stroke()}},phao(i,t,e,n){for(let s=0;s<3;s++){const o=t+n*(.24+s*.17),r=e+n*(.3+s%2*.06),a=n*.14,l=n*.5;i.fillStyle="#c81e1e",i.fillRect(o,r,a,l),i.fillStyle="#ffd54a",i.fillRect(o,r+l*.4,a,l*.12),i.strokeStyle="#3a2a1a",i.lineWidth=n*.015,i.beginPath(),i.moveTo(o+a/2,r),i.quadraticCurveTo(o+a,r-n*.08,o+a*.2,r-n*.14),i.stroke()}}},qa={"lau-than":{ten:"Than đá không rõ nguồn gốc",gia:40,ve:so.than},"lau-go":{ten:"Gỗ tròn khai thác trái phép",gia:60,ve:so.go},"lau-xang":{ten:"Dầu DO nhập lậu",gia:50,ve:so.xang},"lau-thuoc":{ten:"Thuốc lá ngoại nhập lậu",gia:80,ve:so.thuoc},"lau-dientu":{ten:"Điện thoại, linh kiện nhập lậu",gia:120,ve:so.dientu},"lau-haisan":{ten:"Hải sản khai thác trái phép",gia:35,ve:so.haisan},"lau-noitang":{ten:"Nội tạng đông lạnh không kiểm dịch",gia:30,ve:so.noitang},"lau-phao":{ten:"Pháo nổ nhập lậu",gia:70,ve:so.phao}};for(const[i,t]of Object.entries(qa))jn[i]={ten:t.ten,loai:"hang-lau",w:0,ve:t.ve,viet:"HL",desc:e=>`Tang vật · trị giá ~${is(Math.round(t.gia*e))}`};const d0={than:"lau-than",go:"lau-go",xang:"lau-xang",thuoc:"lau-thuoc",dientu:"lau-dientu",xam:"lau-haisan"};function pS(i){const t=(i||"").toLowerCase();return t.includes("thuốc lá")?"lau-thuoc":t.includes("dầu")?"lau-xang":t.includes("nội tạng")?"lau-noitang":t.includes("pháo")?"lau-phao":t.includes("than")?"lau-than":t.includes("gỗ")?"lau-go":"lau-dientu"}function is(i){return i=Math.round(i),i>=1e3?`${(i/1e3).toFixed(i%1e3?2:0).replace(".",",").replace(/,?0+$/,"")} tỷ đ`:`${i} tr đ`}const p0=[{id:"xuong",ten:"Xuồng chiến đấu hộ tống",icon:"sung-may",gia:[400,650,1100],hieu:i=>["Chưa có xuồng","1 xuồng tự bám, tự đánh, tự kiểm tra tàu","1 xuồng · súng mạnh gấp rưỡi, chạy nhanh hơn","2 xuồng hộ tống"][i]},{id:"than-tau",ten:"Gia cố thân tàu",icon:"than-tau",gia:[120,260,480],hieu:i=>`Thân tàu tối đa +${i*30}`},{id:"giap",ten:"Giáp thép",icon:"giap",gia:[150,300,520],hieu:i=>`Giáp +${i*6} %`},{id:"hoa-luc",ten:"Hoả lực",icon:"hoa-luc",gia:[150,320,560],hieu:i=>`Sát thương +${i*15} %`},{id:"dong-co",ten:"Động cơ",icon:"dong-co",gia:[110,240,450],hieu:i=>`Tốc độ +${i*6} %`},{id:"sung-may",ten:"Súng máy 12,7 mm",icon:"sung-may",gia:[200,380,650],hieu:i=>i?`Có sẵn súng máy cấp ${["","I","II","III"][i]} · +${i*200} viên mỗi trận`:"Chưa trang bị sẵn"}];function mS(i,t=96){const e=document.createElement("canvas");e.width=e.height=t;const n=e.getContext("2d");return qa[i].ve(n,t*.06,t*.06,t*.88),e.toDataURL()}function gS(i){let t={tien:0,hang:[],sao:{}};try{t={...t,...JSON.parse(localStorage.getItem(f0)||"{}")}}catch{}const e=()=>{try{localStorage.setItem(f0,JSON.stringify(t))}catch{}},n=v=>Math.round(qa[v.id].gia*_i[v.ri].k),s=document.createElement("style");s.textContent=`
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
    <div id="khBody"></div><div class="khFoot" id="khFoot"></div></div>`,document.body.appendChild(r);let a="hang";r.querySelectorAll(".khTabs button").forEach(v=>v.onclick=()=>{a=v.dataset.t,r.querySelectorAll(".khTabs button").forEach(g=>g.classList.toggle("on",g===v)),l()}),r.addEventListener("pointerdown",v=>{v.target===r&&f()});function l(){if(o.classList.add("on"),o.querySelector("#khTien").textContent=is(t.tien),o.querySelector("#khSo").textContent=`Khoang ${t.hang.length}/${Jh}`,r.hidden)return;r.querySelector("#khQuy").textContent=`Quỹ ${is(t.tien)}`;const v=r.querySelector("#khBody"),g=r.querySelector("#khFoot");if(a==="hang"){const u=t.hang.reduce((_,y)=>_+n(y),0);v.innerHTML=`<div class="khGrid">${t.hang.length?t.hang.map((_,y)=>`<div class="khCell" data-i="${y}" style="--rc:${_i[_.ri].col}" title="Chạm để bán sung công quỹ">
        <u>${_i[_.ri].ten}</u><img src="${mS(_.id)}" alt=""><em>${qa[_.id].ten}</em><b>${is(n(_))}</b></div>`).join(""):'<div class="khEmpty">Khoang trống.<br>Khống chế tàu buôn lậu, tàu xâm phạm hoặc hải tặc, vớt tang vật trôi trên biển.<br>Kiểm tra tàu lậu cũng thu giữ được tang vật.</div>'}</div>`,g.innerHTML=`<button id="khAll" ${t.hang.length?"":"disabled"}>Bán sung công tất cả · +${is(u)}</button><button class="ghost" id="khX">Đóng</button>`,v.querySelectorAll(".khCell").forEach(_=>_.onclick=()=>c([+_.dataset.i])),g.querySelector("#khAll").onclick=()=>c(t.hang.map((_,y)=>y))}else v.innerHTML=p0.map(u=>{const _=t.sao[u.id]||0,y=_>=3,P=y?0:u.gia[_];return`<div class="khRow${u.id==="xuong"?" hot":""}"><i class="ico" data-ic="${u.icon}"></i><div><strong>${u.ten} <span class="khStar">${"★".repeat(_)}<s>${"★".repeat(3-_)}</s></span></strong>
          <span>${y?u.hieu(_)+" · đã tối đa":`Lên ${_+1} sao: ${u.hieu(_+1)}`}</span></div>
          <button data-n="${u.id}" ${y||t.tien<P?"disabled":""}>${y?"Tối đa":is(P)}</button></div>`}).join(""),v.querySelectorAll(".ico").forEach(u=>br(u,u.dataset.ic)),v.querySelectorAll("button[data-n]").forEach(u=>u.onclick=()=>h(u.dataset.n)),g.innerHTML='<button class="ghost" id="khX">Đóng</button>';g.querySelector("#khX").onclick=f}function c(v){if(!v.length)return;let g=0;v.sort((u,_)=>_-u).forEach(u=>{g+=n(t.hang[u]),t.hang.splice(u,1)}),t.tien+=g,e(),i.sfx("nhat",2),i.toast(`Đã bán sung công quỹ ${v.length} kiện tang vật: +${is(g)}.`,"good"),l()}function h(v){const g=p0.find(_=>_.id===v),u=t.sao[v]||0;!g||u>=3||t.tien<g.gia[u]||(t.tien-=g.gia[u],t.sao[v]=u+1,e(),i.sfx("nhat",3),i.onStar(v,u,u+1),i.toast(`${g.ten} lên ${u+1} sao: ${g.hieu(u+1)}.`,"good"),l())}function d(){r.hidden=!1,document.body.classList.add("kh-open"),l()}function f(){r.hidden=!0,document.body.classList.remove("kh-open"),l()}o.onclick=()=>r.hidden?d():f(),addEventListener("keydown",v=>{v.code==="KeyI"&&!v.repeat?r.hidden?d():f():v.code==="Escape"&&!r.hidden&&f()});function m(v,g,u="Tang vật vớt trên biển"){if(p.push({nguon:u,id:v,gia:n({id:v,ri:g})}),t.hang.length>=Jh){let _=0;t.hang.forEach((P,A)=>{n(P)<n(t.hang[_])&&(_=A)});const y=n(t.hang[_]);t.tien+=y,t.hang.splice(_,1),i.toast(`Khoang đầy — tự bán sung công kiện rẻ nhất (+${is(y)}).`,"info")}return t.hang.push({id:v,ri:g}),e(),l(),o.classList.remove("pulse"),o.offsetWidth,o.classList.add("pulse"),`Vào khoang · trị giá ~${is(n({id:v,ri:g}))} · ${t.hang.length}/${Jh}`}const p=[];function x(v,g="Tàu lậu",u=0){const _=pS(v),y=1+(Math.random()<.5?1:0)+u;for(let P=0;P<y;P++)m(_,Math.random()<.3?2:1,g);i.toast(`Thu giữ ${y} kiện tang vật vào khoang (phím I hoặc nút Khoang để bán sung công).`,"info")}return l(),o.classList.remove("on"),{add:m,seize:x,log:p,stars:t.sao,open:d,close:f,isOpen:()=>!r.hidden,show:()=>o.classList.add("on")}}const Ee={x:0,z:0,quayZ:-4.5,x0:-450,x1:150},vS="./";function xS(i){return new Promise(t=>{const e=new Image;e.onload=()=>t(e),e.onerror=()=>t(null),e.src=i})}function MS(i){const{scene:t,towers:e,renderer:n,isMobile:s}=i,o=i.vr||Math.random,r=new me;r.name="tru-so",t.add(r);const a=n.capabilities.getMaxAnisotropy(),l=nt=>(nt.castShadow=nt.receiveShadow=!0,nt),c=(nt,R,ft,at,lt=r)=>(nt.position.set(R,ft,at),lt.add(l(nt)),nt),h=(nt,R,ft,at)=>new ht(new ze(nt,R,ft),at),d=(nt,R,ft,at,lt=16)=>new ht(new rn(nt,R,ft,lt),at),f=(nt,R=!0,ft)=>{const at=new mn(nt);return R&&(at.colorSpace=ke),at.anisotropy=a,ft&&(at.wrapS=at.wrapT=Wn,at.repeat.set(ft[0],ft[1])),at},m=(nt,R)=>{const ft=document.createElement("canvas");return ft.width=nt,ft.height=R,[ft,ft.getContext("2d")]},p=(()=>{const[nt,R]=m(512,512);R.fillStyle="#b9b6ad",R.fillRect(0,0,512,512);for(let ft=0;ft<9e3;ft++){const at=150+o()*70|0;R.fillStyle=`rgba(${at},${at-2},${at-8},0.35)`,R.fillRect(o()*512,o()*512,2,2)}for(let ft=0;ft<60;ft++)R.fillStyle=`rgba(70,66,58,${(.03+o()*.06).toFixed(2)})`,R.beginPath(),R.arc(o()*512,o()*512,10+o()*60,0,7),R.fill();R.strokeStyle="rgba(60,58,52,0.45)",R.lineWidth=2;for(let ft=0;ft<=512;ft+=128)R.beginPath(),R.moveTo(ft,0),R.lineTo(ft,512),R.moveTo(0,ft),R.lineTo(512,ft),R.stroke();return f(nt,!0,[1,1])})(),x=2.2;{const nt=Ee.x1-Ee.x0,R=230,ft=p.clone();ft.repeat.set(nt/16,R/16),ft.needsUpdate=!0;const at=new Ct({map:ft,roughness:.92,bumpMap:ft,bumpScale:.6}),lt=c(h(nt,8,R,at),(Ee.x0+Ee.x1)/2,x-4,Ee.quayZ-R/2);lt.castShadow=!1;const[dt,Ut]=m(1024,128),_t=Ut.createLinearGradient(0,0,0,128);_t.addColorStop(0,"#a9a69c"),_t.addColorStop(.45,"#8e8b80"),_t.addColorStop(.62,"#4d5a49"),_t.addColorStop(1,"#1e2a24"),Ut.fillStyle=_t,Ut.fillRect(0,0,1024,128);for(let Bt=0;Bt<260;Bt++){Ut.fillStyle=`rgba(30,40,32,${(.1+o()*.2).toFixed(2)})`;const ne=o()*1024;Ut.fillRect(ne,60+o()*20,1+o()*3,20+o()*48)}const N=f(dt,!0,[nt/24,1]),E=c(new ht(new ai(nt,7),new Ct({map:N,roughness:.95})),(Ee.x0+Ee.x1)/2,x-3.5,Ee.quayZ+.02);E.castShadow=!1,c(h(nt,.03,.35,new Ct({color:15184918,roughness:.6})),(Ee.x0+Ee.x1)/2,x+.016,Ee.quayZ-.4).castShadow=!1;const tt=new rn(.42,.42,2.6,14,1,!1,0,Math.PI),pt=new Ct({color:1382170,roughness:.85}),mt=Math.floor(nt/7),vt=new Ms(tt,pt,mt),Nt=new rn(.22,.28,.7,14),Pt=new Ct({color:2830133,roughness:.55,metalness:.6}),zt=new Ms(Nt,Pt,Math.ceil(mt/2)),ae=new xe,It=new Ri().setFromAxisAngle(new C(0,1,0),-Math.PI/2);let Ht=0;for(let Bt=0;Bt<mt;Bt++){const ne=Ee.x0+4+Bt*7;ae.compose(new C(ne,x-1.6,Ee.quayZ),It,new C(1,1,1)),vt.setMatrixAt(Bt,ae),Bt%2===0&&(ae.makeTranslation(ne+3.5,x+.35,Ee.quayZ-.9),zt.setMatrixAt(Ht++,ae))}zt.count=Ht,r.add(l(vt),l(zt))}{const nt=new ai(1400,900,120,80);nt.rotateX(-Math.PI/2);const R=nt.attributes.position,ft=new Float32Array(R.count*3);for(let lt=0;lt<R.count;lt++){const dt=R.getX(lt),Ut=R.getZ(lt)-450,_t=-Ut,N=Math.sin(dt*.011)*.5+Math.sin(dt*.027+1.3)*.3+Math.sin(dt*.004-.7)*.6,E=Math.max(0,Math.min(1,_t/260))*(38+70*(.5+.5*N))+Math.sin(dt*.06+Ut*.05)*2.5;R.setY(lt,E),R.setZ(lt,Ut);const tt=.75+o()*.25,pt=E>4?1:.6;ft.set([.13*tt*pt+(1-pt)*.45,.24*tt*pt+(1-pt)*.43,.11*tt*pt+(1-pt)*.38],lt*3)}nt.setAttribute("color",new Oe(ft,3)),nt.computeVertexNormals();const at=new ht(nt,new Ct({vertexColors:!0,roughness:1}));if(at.position.set((Ee.x0+Ee.x1)/2,x-.3,Ee.quayZ-226),at.receiveShadow=!0,r.add(at),i.TREE_GEO){const lt=s?500:1400,dt=new Ms(i.TREE_GEO,i.TREE_MAT,lt),Ut=new Ft;let _t=0;for(let N=0;N<lt*3&&_t<lt;N++){const E=(o()-.5)*1380,tt=-o()*880+450,pt=Math.round((E+700)/1400*120)+Math.round((tt+450)/900*80)*121,mt=R.getY(Math.max(0,Math.min(R.count-1,pt)));if(mt<5)continue;const vt=5+o()*6;m0.compose(g0(at.position.x+E,at.position.y+mt-1,at.position.z+R.getZ(Math.max(0,Math.min(R.count-1,pt)))),yS,g0(vt,vt*(.9+o()*.6),vt)),dt.setMatrixAt(_t,m0),dt.setColorAt(_t,Ut.setRGB(.16+o()*.08,.3+o()*.12,.12+o()*.05)),_t++}dt.count=_t,dt.castShadow=!1,r.add(dt)}}const v=-12,g=-56,u=52,_=18,y=3.7,P=6,A=P*y+1.2,w=g+_/2;function T(nt,R,ft){const lt=Math.round(nt*40),dt=Math.round(A*40),[Ut,_t]=m(lt,dt),[N,E]=m(lt,dt),[tt,pt]=m(lt,dt),mt=Pt=>dt-Pt*40;_t.fillStyle="#e8dcb9",_t.fillRect(0,0,lt,dt);for(let Pt=0;Pt<lt*dt/60;Pt++){const zt=o()<.5?255:120;_t.fillStyle=`rgba(${zt},${zt},${zt-20},0.03)`,_t.fillRect(o()*lt,o()*dt,3,3)}E.fillStyle="rgb(0,235,0)",E.fillRect(0,0,lt,dt),pt.fillStyle="#000",pt.fillRect(0,0,lt,dt);const vt=(Pt,zt,ae,It)=>{const Ht=_t.createLinearGradient(0,mt(zt+It),0,mt(zt));Ht.addColorStop(0,"#8ea7b8"),Ht.addColorStop(.5,"#4b6476"),Ht.addColorStop(1,"#2b3c4a"),_t.fillStyle=Ht,_t.fillRect(Pt*40,mt(zt+It),ae*40,It*40),E.fillStyle="rgb(0,18,150)",E.fillRect(Pt*40,mt(zt+It),ae*40,It*40);for(let Bt=Pt;Bt<Pt+ae-.1;Bt+=1.3)o()<.55&&(pt.fillStyle=`rgba(255,${200+o()*40|0},${130+o()*50|0},${(.55+o()*.45).toFixed(2)})`,pt.fillRect(Bt*40,mt(zt+It),1.3*40,It*40));_t.fillStyle="#d9d5cc",E.fillStyle="rgb(0,120,60)";for(let Bt=Pt;Bt<=Pt+ae+.01;Bt+=1.3)_t.fillRect(Bt*40-2,mt(zt+It),4,It*40),E.fillRect(Bt*40-2,mt(zt+It),4,It*40);_t.fillRect(Pt*40,mt(zt+It*.72)-2,ae*40,4)},Nt=R?[[1.2,R[0]-.6],[R[1]+.6,nt-1.2]]:[[1.2,nt-1.2]];ft&&(Nt[0][0]=5.2);for(let Pt=1;Pt<P;Pt++){const zt=Pt*y;for(const[ae,It]of Nt)vt(ae,zt+.9,It-ae,1.9);_t.fillStyle="#6f513c",_t.fillRect(0,mt(zt+.75),lt,.38*40),_t.fillStyle="rgba(40,28,20,0.5)",_t.fillRect(0,mt(zt+.38),lt,3)}for(const[Pt,zt]of Nt)vt(Pt,.4,zt-Pt,2.9);if(ft){_t.fillStyle="#373c43",_t.fillRect(0,mt(A-.6),4.6*40,(A-.6-y)*40),E.fillStyle="rgb(0,90,90)",E.fillRect(0,mt(A-.6),4.6*40,(A-.6-y)*40);for(let Pt=0;Pt<4.6;Pt+=.55)_t.fillStyle="rgba(0,0,0,0.35)",_t.fillRect(Pt*40,mt(A-.6),3,(A-.6-y)*40)}return _t.fillStyle="#d6c9a6",_t.fillRect(0,0,lt,.6*40),[f(Ut),f(N,!1),f(tt)]}const S=[],b=([nt,R,ft])=>{const at=new Ct({map:nt,roughnessMap:R,metalnessMap:R,roughness:1,metalness:1,emissiveMap:ft,emissive:16777215,emissiveIntensity:0,envMapIntensity:1.2});return S.push(at),at},L=[u/2-4.6,u/2+4.6],z=b(T(u,L,!0)),W=b(T(u,null,!1)),Y=b(T(_,null,!1)),G=new Ct({color:14866099,roughness:.85});c(new ht(new ze(u,A,_),[Y,Y,G,G,z,W]),v,x+A/2,g);const F=new Ct({color:7032120,roughness:.6,metalness:.2});for(let nt=1;nt<P;nt++){const R=x+nt*y+.56;c(h(u+.6,.18,.7,F),v,R,w+.32),c(h(u+.6,.06,.5,F),v,R+2.95,w+.24);for(const ft of[-1,1])c(h(.7,.18,_+.6,F),v+ft*(u/2+.32),R,g)}const $=(()=>{const[nt,R]=m(256,512);R.fillStyle="#2c3036",R.fillRect(0,0,256,512);for(let ft=0;ft<256;ft+=16)R.fillStyle="#4a5058",R.fillRect(ft,0,6,512),R.fillStyle="rgba(0,0,0,0.45)",R.fillRect(ft+6,0,3,512);return f(nt,!0,[3,6])})(),I=9.2,q=A+2.4;c(h(I,q,2.2,new Ct({map:$,roughness:.5,metalness:.5})),v,x+q/2,w+.6);const H=c(h(5.2,5.2,.3,new Ct({color:16052972,roughness:.4})),v,x+A-3.6,w+1.8),X=new Ct({transparent:!0,roughness:.35,metalness:.25,alphaTest:.1}),Z=c(new ht(new Qa(2.15,48),X),v,H.position.y,w+1.97);Z.castShadow=!1;const B=new Ct({color:13148750,roughness:.28,metalness:.85});for(let nt=-3;nt<=3;nt++)nt!==0&&c(d(.42,.42,y-.1,B,24),v+nt*7.2,x+(y-.1)/2,w+1.6);c(h(I+4,.5,6,new Ct({color:15525590,roughness:.5})),v,x+y+.1,w+3.2);const k=(()=>{const[nt,R]=m(2048,256);return R.fillStyle="#1b2d57",R.fillRect(0,0,2048,256),R.fillStyle="#f3cf6a",R.textAlign="center",R.textBaseline="middle",R.font='900 92px "Be Vietnam Pro", Arial, sans-serif',R.fillText("CHI CỤC HẢI QUAN KHU VỰC VIII",1024,96),R.font='800 62px "Be Vietnam Pro", Arial, sans-serif',R.fillStyle="#ffffff",R.fillText("ĐỘI KIỂM SOÁT HẢI QUAN",1024,196),f(nt)})();c(h(I+4,1.3,.12,new Ct({map:k,roughness:.4,metalness:.2})),v,x+y-.45,w+6.22);for(const nt of[-1,1])c(d(.18,.18,y,B),v+nt*(I/2+1.6),x+y/2,w+5.9);const Q=x+A;c(h(8,3,6,G),v-14,Q+1.5,g-2);for(let nt=0;nt<6;nt++)c(h(1.6,1.2,1.1,new Ct({color:14211804,roughness:.5,metalness:.4})),v+6+nt*2.4,Q+.6,g-4);c(h(u,1.1,.25,G),v,Q+.55,w-.1);const ct=[];function j(nt,R,ft,at=9){c(d(.09,.12,at,new Ct({color:15265007,roughness:.25,metalness:.9}),12),R,Q+at/2,ft),c(new ht(new fn(.18,12,8),B),R,Q+at+.1,ft);const lt=new ai(4.5,3,24,14);lt.translate(2.25,-1.5,0);const dt=c(new ht(lt,new Ct({map:nt,side:bn,roughness:.75})),R+.1,Q+at-.2,ft);ct.push({geo:lt,base:lt.attributes.position.array.slice(),mesh:dt,ph:o()*6})}const K=(()=>{const[nt,R]=m(450,300);R.fillStyle="#da251d",R.fillRect(0,0,450,300),R.fillStyle="#ffde00",R.beginPath();for(let ft=0;ft<10;ft++){const at=-Math.PI/2+ft*Math.PI/5,lt=ft%2?39:99;R.lineTo(225+Math.cos(at)*lt,156+Math.sin(at)*lt)}return R.fill(),f(nt)})(),[bt,Tt]=m(450,300),Wt=f(bt),Mt=nt=>{const R=Tt.createLinearGradient(0,0,0,300);R.addColorStop(0,"#1f56b0"),R.addColorStop(1,"#173f86"),Tt.fillStyle=R,Tt.fillRect(0,0,450,300),nt&&Tt.drawImage(nt,130,22,190,190),Tt.fillStyle="#ffd64a",Tt.textAlign="center",Tt.font='900 34px "Be Vietnam Pro", Arial, sans-serif',Tt.fillText("HẢI QUAN VIỆT NAM",225,262),Wt.needsUpdate=!0};Mt(null),j(K,v-3.2,w-1.2),j(Wt,v+3.2,w-1.2),xS(vS+"tex/huy-hieu-hq.png").then(nt=>{if(!nt)return;Mt(nt);const[R,ft]=m(512,512);ft.drawImage(nt,0,0,512,512),X.map=f(R),X.needsUpdate=!0});{const nt=new Ct({color:4014664,roughness:.5,metalness:.6}),R=Ee.quayZ-22;for(const[dt,Ut]of[[v-40,v-6],[v+6,v+40]]){c(h(Ut-dt,.6,.35,new Ct({color:13617336,roughness:.8})),(dt+Ut)/2,x+.3,R);const _t=Math.round((Ut-dt)/.25),N=new Ms(new ze(.05,1.6,.05),nt,_t),E=new xe;for(let tt=0;tt<_t;tt++)E.makeTranslation(dt+tt*.25,x+1.4,R),N.setMatrixAt(tt,E);r.add(l(N)),c(h(Ut-dt,.08,.08,nt),(dt+Ut)/2,x+2.2,R)}for(const dt of[-1,1])c(h(1.1,3.2,1.1,new Ct({color:5916214,roughness:.6})),v+dt*6.6,x+1.6,R);const ft=new Ct({color:3832368,roughness:.85}),at=new Ct({color:4863526,roughness:.9});for(let dt=0;dt<9;dt++){const Ut=v-44+dt*11+(o()-.5)*3;if(Math.abs(Ut-v)<9)continue;const _t=R+4+o()*3,N=2.6+o()*1.4;c(d(.22,.3,3.2,at,8),Ut,x+1.6,_t);for(let E=0;E<4;E++){const tt=N*(E?.62+o()*.2:.85),pt=E*2.1+o(),mt=c(new ht(new Hr(tt,3),ft),Ut+(E?Math.cos(pt)*N*.55:0),x+3.4+N*.6+(E?o()*N*.5:0),_t+(E?Math.sin(pt)*N*.55:0));mt.scale.y=.82}}const lt=new Ct({color:16773583,emissive:16767370,emissiveIntensity:0});S.push({lamp:lt});for(let dt=Ee.x0+30;dt<Ee.x1-10;dt+=32)c(d(.09,.12,7,new Ct({color:10134443,roughness:.3,metalness:.9}),8),dt,x+3.5,Ee.quayZ-3),c(h(.9,.16,.4,lt),dt+.35,x+7,Ee.quayZ-3)}{const R=["#b23a2e","#1f5aa6","#2f7d4f","#d08a22","#6d6f73","#8a3d6a","#e2e2dc"].map(_t=>{const[N,E]=m(256,128);E.fillStyle=_t,E.fillRect(0,0,256,128);for(let tt=0;tt<256;tt+=8)E.fillStyle="rgba(0,0,0,0.22)",E.fillRect(tt,0,3,128),E.fillStyle="rgba(255,255,255,0.12)",E.fillRect(tt+3,0,2,128);E.strokeStyle="rgba(0,0,0,0.5)",E.lineWidth=6,E.strokeRect(0,0,256,128);for(let tt=0;tt<40;tt++)E.fillStyle=`rgba(110,60,30,${(.05+o()*.12).toFixed(2)})`,E.fillRect(o()*256,o()*128,2+o()*10,2+o()*20);return new Ct({map:f(N),roughness:.6,metalness:.3})}),ft=new ze(12.2,2.6,2.45);for(const[_t,N,E,tt,pt]of[[62,-40,4,3,3],[-200,-45,5,3,2],[-320,-60,4,4,3]])for(let mt=0;mt<E;mt++)for(let vt=0;vt<tt;vt++){const Nt=1+Math.floor(o()*pt);for(let Pt=0;Pt<Nt;Pt++)c(new ht(ft,R[Math.floor(o()*R.length)]),_t+vt*12.8,x+1.3+Pt*2.6,N-mt*2.7)}const at=new Ct({color:14706204,roughness:.45,metalness:.4}),lt=new Ct({color:15330543,roughness:.5,metalness:.3}),dt=-128,Ut=Ee.quayZ-14;for(const[_t,N]of[[-8,-9],[8,-9],[-8,9],[8,9]])c(h(1.2,34,1.2,at),dt+_t,x+17,Ut+N);for(const _t of[-8,8])c(h(1.1,1.4,70,lt),dt+_t,x+33,Ut+18),c(h(1.1,1.1,20,at),dt+_t,x+12,Ut);c(h(17.2,1.2,1.2,at),dt,x+33,Ut-9),c(h(17.2,1.2,1.2,at),dt,x+33,Ut+9),c(h(5,3.4,4,lt),dt,x+30,Ut+24);for(const _t of[-8,8]){const N=new C(dt+_t,x+34,Ut-9),E=new C(dt+_t,x+46,Ut-2),tt=new C(dt+_t,x+34,Ut+50);for(const[pt,mt]of[[N,E],[E,tt]]){const vt=mt.clone().sub(pt),Nt=d(.08,.08,vt.length(),lt,6);Nt.quaternion.setFromUnitVectors(new C(0,1,0),vt.normalize()),c(Nt,(pt.x+mt.x)/2,(pt.y+mt.y)/2,(pt.z+mt.z)/2)}}c(h(1.2,12,1.2,at),dt-8,x+40,Ut-4),c(h(1.2,12,1.2,at),dt+8,x+40,Ut-4)}{const nt=r;for(let at=e.length-1;at>=0;at--){const lt=e[at],dt=lt.grp.position.x+lt.ox,Ut=lt.grp.position.z+lt.oz;if(dt>Ee.x0-lt.R-60&&dt<Ee.x1+lt.R+60&&Ut<Ee.quayZ+lt.R+60){const _t=lt.grp.children.find(N=>N.position.x===lt.ox&&N.position.z===lt.oz);_t&&(_t.visible=!1),e.splice(at,1)}}const R=40;for(let at=Ee.x0+R;at<=Ee.x1-R+.1;at+=20)e.push({grp:nt,ox:at,oz:Ee.quayZ+2.9-R-3,R,land:!0});const ft=60;for(let at=Ee.quayZ-ft;at>-1100;at-=40)for(const lt of[Ee.x0+ft,Ee.x1-ft])e.push({grp:nt,ox:lt,oz:at,R:ft,land:!0})}return new C,{group:r,update(nt,R,ft=.7){for(const lt of ct){const dt=lt.geo.attributes.position;for(let Ut=0;Ut<dt.count;Ut++){const _t=lt.base[Ut*3],N=lt.base[Ut*3+1],E=_t/4.5;dt.setZ(Ut,Math.sin(_t*1.6-nt*(3.2+ft*2)+lt.ph)*.32*E*(.6+ft*.5)+Math.sin(N*2.1-nt*2.3)*.08*E),dt.setY(Ut,N-E*E*.25*(1.2-Math.min(1,ft)))}dt.needsUpdate=!0,lt.geo.computeVertexNormals()}const at=Math.max(0,R-.35)/.65;for(const lt of S)lt.lamp?lt.lamp.emissiveIntensity=at*6:lt.emissiveIntensity=at*1.6},dist:(nt,R)=>Math.hypot(nt-Ee.x,R-Ee.z)}}const m0=new xe,yS=new Ri,g0=(i,t,e)=>new C(i,t,e),v0=(i,t)=>i+Math.random()*(t-i),x0=i=>Math.atan2(Math.sin(i),Math.cos(i));function _S(i){const t=[];let e=0;const n={hull:new Ke({color:1320010,roughness:.3,clearcoat:1,clearcoatRoughness:.08}),yel:new Ct({color:15906565,roughness:.4}),white:new Ke({color:15922422,roughness:.35,clearcoat:.8}),sky:new Ke({color:2848976,roughness:.3,clearcoat:1}),glass:new Ke({color:792612,roughness:.05,metalness:.3,clearcoat:1}),gun:new Ct({color:2303788,roughness:.45,metalness:.8}),tube:new Ct({color:3817286,roughness:.6}),vest:new Ct({color:16738842,roughness:.6}),skin:new Ct({color:13208936,roughness:.7}),navy:new Ct({color:1911882,roughness:.8}),blue:new En({color:new Ft(3828735).multiplyScalar(4)})};function s(d){const f=new me;f.rotation.order="YXZ";const m=L=>i.H.shadowy(L),p=(L,z,W,Y,G=f)=>(L.position.set(z,W,Y),G.add(L),m(L)),x=(L,z,W,Y)=>new ht(new ze(L,z,W),Y),v=10,g=3.1,u=m(i.H.vesselHull(v,g,n.hull,.5));u.scale.y=.62,f.add(u);for(const L of[-1,1]){p(x(v*.7,.16,.04,n.yel),-.4,.62,L*(g*.47));const z=p(new ht(new li(.26,v*.62,4,10),n.tube),-.5,.5,L*(g*.5));z.rotation.z=Math.PI/2}p(x(v*.84,.05,g*.78,n.navy),0,.82,0),p(x(2.1,1,1.9,n.white),-1.2,1.35,0),p(x(2.12,.18,1.92,n.sky),-1.2,1.9,0);const _=p(x(.05,.55,1.7,n.glass),-.12,1.6,0);_.rotation.z=-.35,p(new ht(new rn(.04,.04,1.4,6),n.gun),-1.6,2.7,0);const y=new ht(new fn(.1,8,6),n.blue);y.position.set(-1.6,3.42,0),y.userData.lamp=!0,f.add(y);const P=new me;P.position.set(2.6,.9,0),f.add(P),p(new ht(new rn(.16,.22,.7,10),n.gun),0,.35,0,P);const A=p(new ht(new rn(.05,.06,1.5,8),n.gun),.75,.78,0,P);A.rotation.z=Math.PI/2,p(x(.5,.28,.28,n.gun),.05,.78,0,P),p(new ht(new li(.22,.45,4,8),n.vest),-.55,.85,0,P),p(new ht(new fn(.15,10,8),n.skin),-.55,1.38,0,P),p(new ht(new rn(.17,.17,.1,10),n.navy),-.55,1.5,0,P),p(new ht(new li(.2,.4,4,8),n.vest),-1.2,1.15,.45),i.scene.add(f);const w=d%2?1:-1,T=document.createElement("div");T.className="mk foe esc",T.innerHTML=`<span>Xuồng hộ tống ${d+1}</span><div class="hpb"><u></u></div>`,T.style.display="none",i.marks&&i.marks.appendChild(T);const S=e>=2?95:70,b=i.ship.pos;return{g:f,yaw:P,L:v,B:g,pos:new C(b.x-Math.cos(i.ship.head)*20,0,b.z+Math.sin(i.ship.head)*20+w*10),head:i.ship.head,v:0,side:w,task:"theo",tgt:null,gunT:0,burst:0,inspT:0,hp:S,hpMax:S,down:!1,repT:0,el:T,idx:d}}function o(d){e=d;const f=d>=3?2:d>=1?1:0;for(;t.length<f;)t.push(s(t.length));for(;t.length>f;){const p=t.pop();i.scene.remove(p.g),p.el.remove()}const m=d>=2?95:70;for(const p of t)p.down||(p.hp+=m-p.hpMax),p.hpMax=m}const r={x:Ee.x-34,z:Ee.z+16};function a(d,f,m){d.down||(d.hp-=f,d.hitT=.15,m&&i.fx.sparks(m,5),d.hp<=0&&(d.hp=0,d.down=!0,d.repT=0,d.tgt=null,d.task="ve",i.fx.explode(l.set(d.pos.x,d.g.position.y+1,d.pos.z),.7),i.sfx("no",.5),i.toast(`Xuồng hộ tống ${d.idx+1} trúng đạn hỏng nặng — tự chạy về trụ sở sửa chữa.`,"bad")))}const l=new C,c=new C;function h(d,f){if(!t.length)return;const m=i.ship,p=Math.cos(m.head),x=-Math.sin(m.head),v=e>=2?19:16,g=e>=2?1.5:1;for(const u of t){const _=Math.hypot(u.pos.x-m.pos.x,u.pos.z-m.pos.z);let y=null,P=1e9,A=u.down?"ve":"theo";if(i.started()&&!u.down){for(const K of i.foes){if(K.dead||Math.hypot(K.pos.x-m.pos.x,K.pos.z-m.pos.z)>260)continue;const Tt=Math.hypot(K.pos.x-u.pos.x,K.pos.z-u.pos.z);Tt<P&&(P=Tt,y=K,A="danh")}if(!y)for(const K of i.vessels){if(K.state!=="chay"||!K.g.visible||Math.hypot(K.pos.x-m.pos.x,K.pos.z-m.pos.z)>260)continue;const Tt=Math.hypot(K.pos.x-u.pos.x,K.pos.z-u.pos.z);Tt<P&&(P=Tt,y=K,A="danh")}if(!y)for(const K of i.vessels){if(K.state==="xong"||K.state==="chay"||K.lost||t.some(Wt=>Wt!==u&&Wt.tgt===K&&Wt.task==="kiem")||Math.hypot(K.pos.x-m.pos.x,K.pos.z-m.pos.z)>420)continue;const Tt=Math.hypot(K.pos.x-u.pos.x,K.pos.z-u.pos.z);Tt<P&&(P=Tt,y=K,A="kiem")}}y!==u.tgt&&(u.inspT=0),u.tgt=y,u.task=A;let w,T,S;if(A==="ve"){w=r.x,T=r.z;const K=Math.hypot(w-u.pos.x,T-u.pos.z);S=Math.min(9,K*.4),K<16&&(u.repT+=d,u.hp=Math.min(u.hpMax,u.hpMax*u.repT/10),u.repT>=10&&(u.down=!1,u.hp=u.hpMax,i.toast(`Xuồng hộ tống ${u.idx+1} đã sửa xong, quay lại đội hình.`,"good")))}else if(A==="danh"){const K=u.pos.x-y.pos.x,bt=u.pos.z-y.pos.z,Tt=Math.hypot(K,bt)||1,Wt=Math.atan2(bt,K)+.5*u.side;w=y.pos.x+Math.cos(Wt)*70,T=y.pos.z+Math.sin(Wt)*70,S=v*(Tt>120?1:.75)}else if(A==="kiem"){const K=Math.cos(y.head),bt=-Math.sin(y.head);w=y.pos.x+bt*12*u.side,T=y.pos.z-K*12*u.side;const Tt=Math.hypot(w-u.pos.x,T-u.pos.z);S=Math.min(v,Tt*.5)}else{w=m.pos.x+p*12+x*18*u.side,T=m.pos.z+x*12-p*18*u.side;const K=Math.hypot(w-u.pos.x,T-u.pos.z);S=Math.min(v,Math.abs(m.v)+K*.35)}let b=w-u.pos.x,L=T-u.pos.z;const z=Math.hypot(b,L)||1;b/=z,L/=z;for(const K of i.towers){const bt=u.pos.x-K.grp.position.x-K.ox,Tt=u.pos.z-K.grp.position.z-K.oz,Wt=Math.hypot(bt,Tt)||1,Mt=K.R+40-Wt;Mt>0&&(b+=bt/Wt*Mt/20,L+=Tt/Wt*Mt/20),Wt<K.R+4&&(u.pos.x+=bt/Wt*(K.R+4-Wt),u.pos.z+=Tt/Wt*(K.R+4-Wt))}for(const K of[{pos:m.pos,r:14},...t.filter(bt=>bt!==u).map(bt=>({pos:bt.pos,r:8}))]){const bt=u.pos.x-K.pos.x,Tt=u.pos.z-K.pos.z,Wt=Math.hypot(bt,Tt)||1;Wt<K.r*1.6&&(b+=bt/Wt*1.5,L+=Tt/Wt*1.5),Wt<K.r&&(u.pos.x+=bt/Wt*(K.r-Wt),u.pos.z+=Tt/Wt*(K.r-Wt))}z<4&&A==="theo"&&(b=p,L=x);const W=Math.atan2(-L,b),Y=x0(W-u.head);u.head+=Math.max(-1.7*d,Math.min(1.7*d,Y)),u.v+=(S*(Math.abs(Y)>1.4?.6:1)-u.v)*(1-Math.exp(-d*1.2));const G=Math.cos(u.head),F=-Math.sin(u.head);u.pos.x+=G*u.v*d,u.pos.z+=F*u.v*d,_>900&&!u.down&&(u.pos.set(m.pos.x-p*22,0,m.pos.z-x*22),u.head=m.head);const $=i.W,I=u.pos.x,q=u.pos.z,H=u.L*.35,X=u.B*.45,Z=$(I+G*H,q+F*H),B=$(I-G*H,q-F*H),k=$(I-F*X,q+G*X),Q=$(I+F*X,q-G*X);if(u.g.position.set(I,(Z+B+k+Q)/4-.1,q),u.g.rotation.set(-Math.atan2(k-Q,X*2)*.7-Math.max(-.12,Math.min(.12,Y))*.6,u.head,Math.atan2(Z-B,H*2)*.8+Math.min(.08,u.v/200)),u.g.updateMatrixWorld(!0),u.v>3&&_<700){const K=40*Math.min(1,u.v/14)*d;for(let bt=K;bt>0;bt-=1)if((bt>=1||Math.random()<bt)&&(i.emitW(I-G*u.L*.5+v0(-.6,.6),u.g.position.y+.1,q-F*u.L*.5+v0(-.6,.6),-G*1.5,.5+Math.random()*1.5,-F*1.5,1.6+Math.random()*1.6,.45+Math.random()*.4),u.v>9)){const Tt=Math.random()<.5?-1:1;i.emitW(I+G*u.L*.35-F*Tt*1.6,u.g.position.y+.2,q+F*u.L*.35+G*Tt*1.6,-F*Tt*2.4,1+Math.random(),G*Tt*2.4,1.4,.4)}}if((u.down||u.hp<u.hpMax*.4)&&i.fx.blackSmoke(c.set(I-G*2,u.g.position.y+1.6,q-F*2),.7,d,G*u.v,F*u.v),u.hitT=(u.hitT||0)-d,i.camera&&(u.hp<u.hpMax||u.down)&&_<900)if(c.set(I,u.g.position.y+4.5,q).project(i.camera),c.z<1&&Math.abs(c.x)<1.05&&Math.abs(c.y)<1.05){u.el.style.display="",u.el.querySelector("u").style.width=(100*u.hp/u.hpMax).toFixed(1)+"%";const K=u.down?`Xuồng ${u.idx+1} · về trụ sở sửa`:`Xuồng hộ tống ${u.idx+1}`;u.el.firstChild.textContent!==K&&(u.el.firstChild.textContent=K),u.el.style.transform=`translate(${(c.x*.5+.5)*innerWidth|0}px,${(-c.y*.5+.5)*innerHeight|0}px) translate(-50%,-100%)`,u.el.classList.toggle("hit",u.hitT>0),Xc(u.el,_,!1,"#4fb3ff")}else u.el.style.display="none";else u.el.style.display="none";const ct=y||null;let j=u.head;if(ct&&(j=Math.atan2(-(ct.pos.z-q),ct.pos.x-I)),u.yaw.rotation.y+=x0(j-u.head-u.yaw.rotation.y)*(1-Math.exp(-d*5)),A==="danh"&&P<210)for(u.burst-=d,u.gunT-=d,u.burst<-1.1&&(u.burst=1.6);u.burst>0&&u.gunT<=0;){u.gunT+=1/7,u.yaw.updateMatrixWorld(!0);const K=u.yaw.localToWorld(l.set(1.55,.78,0)).clone(),bt=i.shoot(K,y,.42,420,3*g*i.fire(),[4,2.6,.9]);i.fx.muzzle(K,bt,.8),i.sfx("mg",.45)}else u.gunT=Math.max(0,u.gunT);A==="kiem"&&(Math.hypot(y.pos.x-I,y.pos.z-q)<18?(u.inspT+=d,u.inspT>=3&&(u.inspT=0,i.toast(`Xuồng hộ tống đã áp mạn kiểm tra tàu ${y.name}.`,"info"),i.inspect(y,!0))):u.inspT=Math.max(0,u.inspT-d))}}return{setLevel:o,update:h,hurt:a,list:t,level:()=>e,_q:c}}const de=(i,t)=>i+Math.random()*(t-i),fi=(i,t,e)=>Math.max(t,Math.min(e,i)),xr=i=>Math.atan2(Math.sin(i),Math.cos(i)),ro=i=>(Math.round(i*10)/10).toString().replace(".",","),No=i=>`${ro(i*100)} %`,$l=["","I","II","III"],ma={xuong:{ten:"Xuồng Hắc Long",R:85,turn:1.15,gun:{range:170,dmg:2.5,rate:6,acc:.34,on:1.6,off:1.4},drop:.45,score:120,k:2},vutrang:{ten:"Tàu vũ trang Hắc Long",R:200,turn:.6,gun:{range:220,dmg:2.5,rate:6,acc:.42,on:2,off:1.2},rocket:{every:4.5,range:340,n:1},drop:.8,score:250,k:2.6},lau:{ten:"Tàu buôn lậu",passive:!0,turn:.5,drop:1,score:200,k:1.4},xam:{ten:"Tàu cá Trung Quốc xâm phạm",passive:!0,turn:.45,drop:1,score:160,k:1.4},me:{ten:"Tàu mẹ Hắc Long",R:270,turn:.28,gun:{range:260,dmg:2.5,rate:5,acc:.36,on:2,off:1.4},rocket:{every:7,range:400,n:3},launch:28,drop:1,score:1500,k:4.2}},Pn={smg:{range:150,rate:6,dmg:1.6,speed:420,acc:.7},mg:{range:270,rate:9,dmg:4.5,speed:600,acc:.8},water:{range:85},missile:{range:500,dmg:120,splash:14}},bS={1:["CHƯƠNG 1","Tay trắng ra khơi","Trên tàu chỉ có loa và còi. Vớt thùng hàng trôi phía trước để trang bị cho tàu."],2:["CHƯƠNG 2","Tàu lậu có vũ trang","Tàu buôn lậu bỏ chạy sẽ bắn trả bằng súng trường. Giữ F (nút BẮN) để bắn hỏng máy chúng."],3:["CHƯƠNG 3","Hải tặc Hắc Long","Băng cướp biển kéo tới. Đánh chìm xuồng cướp, vớt chiến lợi phẩm."],4:["TRẬN CUỐI","Tàu mẹ Hắc Long","Tàu mẹ cùng hai xuồng hộ tống lao tới. Đánh chìm tàu mẹ, trả lại bình yên cho vịnh!"],5:["TUẦN TRA VÔ TẬN","Tàn quân Hắc Long","Các đợt hải tặc mạnh dần. Giữ vững vùng biển!"]};function SS(){const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.25,"rgba(255,200,120,.8)"),e.addColorStop(1,"rgba(255,120,40,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),new mn(i)}function wS(i){const{scene:t,camera:e,boat:n,ship:s,game:o,vessels:r,towers:a,cam:l,keys:c,isMobile:h}=i,d=(M,O)=>i.waveH(M,O),f=M=>document.getElementById(M),m=()=>new C,p=m(),x=m(),v=m(),g=Zb({scene:t,camera:e,waveH:d,emitW:i.emitW,isMobile:h}),u={hp:100,hpMax:100,armor:0,fire:1,spd:1,lai:1,radar:!1,wp:{smg:0,mg:0,water:0,missile:!1},ammo:0,missiles:0,items:{ext:0,rep:0,smoke:0},burning:0,fireproof:0,smokeT:0,inv:0,dead:!1,deadT:0,firing:!1,btnFire:!1,ups:[],kills:0,picked:0,dealt:0,taken:0,flash:0,hpShow:100,deaths:0},_=i.QS.get("tudong")==="1";let y=0,P=0,A=0,w=!1,T=null,S=0,b=!1,L="truyen",z=3,W=0;const Y="tuantravinh.votan.kyluc",G=()=>{try{return JSON.parse(localStorage.getItem(Y))||{diem:0,dot:0}}catch{return{diem:0,dot:0}}},F={gun:new Ct({color:2764597,roughness:.4,metalness:.8}),gunL:new Ct({color:599e4,roughness:.5,metalness:.6}),olive:new Ct({color:4937014,roughness:.8}),red:new Ct({color:12986408,roughness:.45,metalness:.2}),white:new Ct({color:15265007,roughness:.4,metalness:.25}),hole:new Ct({color:723982,roughness:.9})},$=M=>i.shadowy(M),I=(M,O,D,V,ot)=>(M.position.set(O,D,V),ot.add(M),M),q=(M,O,D,V)=>new ht(new ze(M,O,D),V),H=(M,O,D,V,ot=12)=>new ht(new rn(M,O,D,ot),V),X=M=>(M.rotation.z=-Math.PI/2,M),Z=new me;Z.position.set(8.55,i.deckY(8.55)-.02,0),n.add(Z),Z.visible=!1,$(I(H(.2,.3,.6,F.gun),0,.3,0,Z));const B=new me;B.position.y=.62,Z.add(B),$(I(q(.55,.22,.34,F.gun),.05,.15,0,B)),$(I(X(H(.035,.045,1.5,F.gun,10)),.98,.17,0,B)),I(X(H(.06,.06,.2,F.gun,10)),1.66,.17,0,B),$(I(q(.05,.62,.95,F.gunL),.38,.22,0,B)).rotation.z=.12,$(I(q(.3,.2,.18,F.olive),-.04,.06,.27,B)),I(q(.24,.05,.05,F.gun),-.34,.17,0,B);const k=new C(1.78,.17,0),Q=new me;Q.position.set(4.15,i.deckY(4.15),0),n.add(Q),Q.visible=!1,$(I(H(.11,.17,.95,F.red),0,.47,0,Q));const ct=new me;ct.position.y=1,Q.add(ct),$(I(new ht(new fn(.16,14,10),F.red),0,0,0,ct));const j=new me;j.rotation.z=.22,ct.add(j),$(I(X(H(.05,.1,.9,F.gunL,12)),.45,0,0,j));const K=new C(.92,0,0),bt=new me;bt.position.set(-3.05,4.82,-1),n.add(bt),bt.visible=!1,$(I(q(1.3,.16,.9,F.gun),0,.08,0,bt)),$(I(H(.12,.16,.3,F.gun),0,.3,0,bt));const Tt=new me;Tt.position.y=.55,Tt.rotation.z=.32,bt.add(Tt);const Wt=[];for(const M of[-.15,.15])for(const O of[-.18,.18])$(I(X(H(.13,.13,1.35,F.white,14)),0,M,O,Tt)),I(X(H(.1,.1,.02,F.hole,12)),.68,M,O,Tt),Wt.push(new C(.75,M,O));$(I(q(1.2,.08,.7,F.olive),0,-.3,0,Tt));const Mt=i.sailors.map(M=>{const O=new me;return O.position.set(.22,.53,-.06),O.visible=!1,(M.userData.torso||M).add(O),M.userData.rifle=O,I(q(.26,.09,.05,F.olive),.02,-.02,0,O),I(X(H(.018,.018,.5,F.gun,8)),.38,.01,0,O),I(q(.06,.16,.04,F.gun),.22,-.1,0,O),M.userData.ry0=M.rotation.y,O}),nt={armor:new Ke({color:5133919,roughness:.38,metalness:.85,clearcoat:.4}),ammo:new Ct({color:5200436,roughness:.75}),chrome:new Ct({color:15133679,roughness:.12,metalness:1}),yellow:new Ke({color:15906565,roughness:.35,clearcoat:.8}),rubber:new Ct({color:1382170,roughness:.85}),ext:new Ke({color:14162715,roughness:.25,clearcoat:1,clearcoatRoughness:.08})},R={},ft=M=>{const O=new me;return O.name="gear-"+M,O.visible=!1,n.add(O),O},at=M=>i.deckY(M),lt=M=>i.halfW?i.halfW(M):2.9;R.armor=[0,1,2].map(M=>{const O=ft("giap"+M),D=-9.6+M*1.45;for(const V of[1,-1]){const ot=$(I(q(1.3,.72,.06,nt.armor),D,at(D)+.5,V*(lt(D)+.08),O));for(const st of[-.55,.55])for(const Et of[-.28,.28])I(H(.025,.025,.03,F.gunL,6),st,Et,V*.04,ot).rotation.x=Math.PI/2}return O}),R.fire=[0,1,2,3].map(M=>{const O=ft("hl"+M),D=3.25+M%2*.55,V=(M<2?1:-1)*1.55;return $(I(q(.5,.3,.34,nt.ammo),D,at(D)+.15,V,O)),I(q(.3,.04,.02,nt.yellow),D,at(D)+.2,V+Math.sign(V)*.175,O),O}),R.spd=[ft("dc1"),ft("dc2")];for(const M of[1,-1])$(I(X(H(.28,.22,.7,nt.chrome,18)),-11.25,.25,M*1,R.spd[0])).rotation.z=Math.PI/2,I(X(H(.2,.2,.02,F.hole,16)),-11.6,.25,M*1,R.spd[0]).rotation.z=Math.PI/2,$(I(H(.12,.14,1.1,nt.chrome,16),-6.3,3.85,M*1.75,R.spd[1])),I(H(.13,.13,.05,F.hole,16),-6.3,4.41,M*1.75,R.spd[1]);R.lai=ft("lai");for(const M of[1,-1])$(I(q(.55,.05,.7,nt.armor),-11.25,-.25,M*1.75,R.lai)).rotation.z=.25;R.hull=ft("than");for(const M of[1,-1]){const O=[];for(let D=-10.6;D<=9.6;D+=.5)O.push(new C(D,at(D)-.32,M*(lt(D)*1.03+.07)));$(I(new ht(new Fi(new Zi(O),160,.1,10),nt.rubber),0,0,0,R.hull))}R.radar=ft("radar"),$(I(new ht(new fn(.62,28,20),F.white),-3,5.6,-1.05,R.radar)),$(I(H(.3,.36,.6,F.white,18),-3,5.1,-1.05,R.radar)),R.ext=[0,1,2].map(M=>{const O=ft("bcc"+M);return $(I(H(.09,.09,.46,nt.ext,14),-6.74,1.78,-.35-M*.32,O)),I(H(.03,.03,.08,F.gun,8),-6.74,2.05,-.35-M*.32,O),O}),R.rep=[0,1,2].map(M=>{const O=ft("sc"+M),D=-10.3+M%2*.6,V=M<2?-1.9:1.9;return $(I(q(.5,.26,.3,nt.yellow),D,at(D)+.13,V,O)),I(q(.3,.04,.05,F.gun),D,at(D)+.29,V,O),O}),R.smoke=[ft("khoi")];for(const M of[1,-1])for(let O=0;O<4;O++){const D=$(I(H(.06,.06,.34,F.olive,10),.9,4.98,M*(1.35+O*.1),R.smoke[0]));D.rotation.x=M*.6,D.rotation.z=-.4}const dt=I(q(.05,.55,.95,nt.armor),.32,.1,0,B);$(dt),dt.visible=!1;const Ut=I(X(H(.035,.035,1.2,F.gun,10)),.75,.02,.14,B);$(Ut),Ut.visible=!1;function _t(){const M=u.armor>=.4?3:u.armor>=.18?2:u.armor>.001?1:0;R.armor.forEach((D,V)=>D.visible=V<M);const O=Math.min(4,Math.round((u.fire-1)/.1));R.fire.forEach((D,V)=>D.visible=V<O),R.spd[0].visible=u.spd>1.001,R.spd[1].visible=u.spd>=1.18,R.lai.visible=u.lai>1.001,R.hull.visible=u.hpMax>100,R.radar.visible=!!u.radar,R.ext.forEach((D,V)=>D.visible=V<u.items.ext),R.rep.forEach((D,V)=>D.visible=V<u.items.rep),R.smoke[0].visible=u.items.smoke>0,dt.visible=u.wp.mg>=2,Ut.visible=u.wp.mg>=3}const N=()=>{Z.visible=u.wp.mg>0,Q.visible=u.wp.water>0,bt.visible=u.wp.missile,Mt.forEach(M=>M.visible=u.wp.smg>0),_t()};let E=null;const tt={},pt={smg:.05,mg:.07,foe:.06,thep:.07,nuoc:.2,no:.05,nhat:.1};function mt(M,O,D,V,ot,st,Et,kt,Dt,ue=.002){const Ce=M.ctx,He=Ce.createBufferSource();He.buffer=M.buf,He.loop=!0,He.playbackRate.value=.8+Math.random()*.4;const Ve=Ce.createBiquadFilter();Ve.type=D,Ve.frequency.setValueAtTime(V,Dt),ot!==V&&Ve.frequency.exponentialRampToValueAtTime(ot,Dt+kt),Ve.Q.value=st;const en=Ce.createGain();en.gain.setValueAtTime(1e-4,Dt),en.gain.linearRampToValueAtTime(Et,Dt+ue),en.gain.exponentialRampToValueAtTime(1e-4,Dt+kt),He.connect(Ve).connect(en).connect(O),He.start(Dt,Math.random()*1.5),He.stop(Dt+kt+.05)}function vt(M,O,D,V,ot,st,Et,kt){const Dt=M.ctx,ue=Dt.createOscillator();ue.type=D,ue.frequency.setValueAtTime(V,kt),ot!==V&&ue.frequency.exponentialRampToValueAtTime(ot,kt+Et);const Ce=Dt.createGain();Ce.gain.setValueAtTime(1e-4,kt),Ce.gain.linearRampToValueAtTime(st,kt+.004),Ce.gain.exponentialRampToValueAtTime(1e-4,kt+Et),ue.connect(Ce).connect(O),ue.start(kt),ue.stop(kt+Et+.05)}function Nt(M,O=1){const D=i.getAudio();if(!D||!i.soundOn()||O<=.01)return;const V=D.ctx,ot=V.currentTime;if(pt[M]&&(tt[M]||0)>ot-pt[M])return;if(tt[M]=ot,!E||E.c!==V){const Et=V.createDynamicsCompressor();Et.threshold.value=-16,Et.ratio.value=6,Et.connect(V.destination);const kt=V.createGain();kt.gain.value=.9,kt.connect(Et),E={c:V,g:kt}}const st=E.g;if(M==="smg")mt(D,st,"bandpass",2200,1400,.9,.22,.06,ot),mt(D,st,"lowpass",700,300,.7,.16,.05,ot);else if(M==="mg")mt(D,st,"lowpass",1300,380,.8,.42,.13,ot),vt(D,st,"sine",120,45,.35,.11,ot),mt(D,st,"bandpass",3200,3200,1,.1,.03,ot);else if(M==="foe")mt(D,st,"bandpass",1500,900,.9,.2*O,.07,ot);else if(M==="mis")mt(D,st,"bandpass",420,2600,1.2,.34,.95,ot,.03),vt(D,st,"sawtooth",190,80,.05,.7,ot);else if(M==="no")mt(D,st,"lowpass",700,110,.7,.95*O,1.7,ot),vt(D,st,"sine",75,26,.8*O,.9,ot),mt(D,st,"bandpass",2600,1200,.8,.3*O,.16,ot);else if(M==="thep")vt(D,st,"triangle",1250,1180,.12*O,.3,ot),vt(D,st,"triangle",1810,1700,.08*O,.24,ot),mt(D,st,"highpass",4e3,4e3,.7,.16*O,.04,ot);else if(M==="nhat"){const Et=[0,4,7,12,16,19];for(let kt=0;kt<3+O;kt++)vt(D,st,"sine",880*Math.pow(2,Et[kt]/12),880*Math.pow(2,Et[kt]/12),.12,.55,ot+kt*.07),vt(D,st,"triangle",1760*Math.pow(2,Et[kt]/12),1760*Math.pow(2,Et[kt]/12),.03,.3,ot+kt*.07)}else if(M==="xit")mt(D,st,"highpass",2600,1800,.6,.32,1.3,ot,.05);else if(M==="nuoc")mt(D,st,"bandpass",900,700,.8,.09,.3,ot,.03);else if(M==="canh")for(let Et=0;Et<3;Et++)vt(D,st,"square",660,660,.05,.16,ot+Et*.38),vt(D,st,"square",880,880,.05,.16,ot+Et*.38+.18)}const Pt=M=>fi(1.15-M/450,0,1);function zt(M,O,D){if(u.picked++,jn[M]&&jn[M].loai==="hang-lau")return Eo.add(M,O);const V=(st,Et)=>u.ups.push({id:M,ten:st,undo:Et});let ot="";if(M==="giap"){const st=u.armor;u.armor=Math.min(.6,st+.05*D);const Et=u.armor-st;V("Giáp",()=>u.armor=Math.max(0,u.armor-Et)),ot=`Giáp +${No(Et)} → ${No(u.armor)}`}else if(M==="hoa-luc"){const st=.1*D;u.fire+=st,V("Hoả lực",()=>u.fire-=st),ot=`Hoả lực +${No(st)} → ×${ro(u.fire)}`}else if(M==="dong-co"){const st=u.spd;u.spd=Math.min(1.6,st+.06*D);const Et=u.spd-st;V("Tốc độ",()=>u.spd-=Et),ot=`Tốc độ +${No(Et)} → ×${ro(u.spd)}`}else if(M==="banh-lai"){const st=.12*D;u.lai+=st,V("Lái",()=>u.lai-=st),ot=`Lái +${No(st)} → ×${ro(u.lai)}`}else if(M==="than-tau"){const st=Math.round(20*D);u.hpMax+=st,u.hp=Math.min(u.hpMax,u.hp+st),V("Thân tàu",()=>{u.hpMax-=st,u.hp=Math.min(u.hp,u.hpMax)}),ot=`Thân tàu tối đa +${st} (hồi ${st})`,g.number(Bt(),"+"+st,"heal")}else if(M==="radar")u.radar=!0,V("Radar cải tiến",()=>u.radar=!1),ot="Radar hiện mọi thùng hàng và hải tặc ở xa";else if(M==="sung-tieu-lien")u.wp.smg=Math.min(3,u.wp.smg+1),V("Tiểu liên",()=>u.wp.smg=Math.max(0,u.wp.smg-1)),ot=`Ba chiến sĩ ở mũi tàu · cấp ${$l[u.wp.smg]} · tầm 150 m`;else if(M==="sung-may")u.wp.mg=Math.min(3,u.wp.mg+1),u.ammo+=200,V("Súng máy",()=>u.wp.mg=Math.max(0,u.wp.mg-1)),ot=`Súng máy cấp ${$l[u.wp.mg]} · +200 viên (${u.ammo})`;else if(M==="phao-nuoc")u.wp.water=Math.min(3,u.wp.water+1),V("Pháo nước",()=>u.wp.water=Math.max(0,u.wp.water-1)),ot=`Pháo nước cấp ${$l[u.wp.water]} · tầm ${Pn.water.range} m`;else if(M==="ten-lua"){const st=Math.round(3*D);u.wp.missile=!0,u.missiles+=st,V("Bệ phóng tên lửa",()=>u.wp.missile=!1),ot=`+${st} quả tên lửa (${u.missiles}) · phím R`}else if(M==="hop-dan"){const st=Math.round(150*D);u.ammo+=st,ot=`+${st} viên 12,7 mm (${u.ammo})`}else M==="binh-chua-chay"?(u.items.ext++,ot=`Bình chữa cháy: ${u.items.ext} · phím Z`):M==="bo-sua-chua"?(u.items.rep++,ot=`Bộ sửa chữa: ${u.items.rep} · phím X`):M==="man-khoi"&&(u.items.smoke++,ot=`Lựu đạn khói: ${u.items.smoke} · phím V`);return N(),Lt=!0,ot}function ae(M){return M==="giap"?u.armor<.6:M==="dong-co"?u.spd<1.6:M==="radar"?!u.radar:M==="sung-tieu-lien"?u.wp.smg<3:M==="sung-may"?u.wp.mg<3:M==="phao-nuoc"?u.wp.water<3:M==="hop-dan"?u.wp.mg>0:!0}const It=(M,O,D)=>a.some(V=>Math.hypot(M-V.grp.position.x-V.ox,O-V.grp.position.z-V.oz)<V.R+D),Ht=sS({scene:t,camera:e,ship:s,game:o,towers:a,waveH:d,fx:g,isMobile:h,onPickup:zt,itemOk:ae,sfx:Nt,avoid:(M,O)=>It(M,O,30),canPick:()=>!u.dead}),Bt=()=>v.set(s.pos.x,n.position.y+6,s.pos.z).clone(),ne=document.createElement("div");ne.id="cd",ne.innerHTML=`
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
  </div></div>`,document.body.appendChild(ne),ne.querySelectorAll(".ico[data-i]").forEach(M=>br(M,M.dataset.i));const te=f("cdHud"),_e=f("cdFire"),ye=f("cdMis"),Pe=f("cdBanner"),J=f("cdAim"),Gt=f("cdBoss"),yt={r:ne.querySelector("#cdVig .r"),o:ne.querySelector("#cdVig .o"),w:ne.querySelector("#cdVig .w")};let Lt=!0,Kt="";te.addEventListener("click",()=>te.classList.toggle("open")),_e.addEventListener("pointerdown",M=>{_e.setPointerCapture(M.pointerId),u.btnFire=!0});for(const M of["pointerup","pointercancel"])_e.addEventListener(M,()=>u.btnFire=!1);ye.addEventListener("pointerdown",()=>Te()),ne.querySelectorAll("#cdItems button").forEach(M=>M.addEventListener("pointerdown",O=>{O.preventDefault(),it(M.dataset.k)})),addEventListener("keydown",M=>{M.repeat||(M.code==="KeyR"&&Te(),M.code==="KeyZ"&&it("ext"),M.code==="KeyX"&&it("rep"),M.code==="KeyV"&&it("smoke"))}),f("cdRevive").onclick=U,f("cdAgain").onclick=()=>location.reload();let Yt=0;function et(M,O,D,V){Pe.querySelector("em").textContent=M,Pe.querySelector("b").textContent=O,Pe.querySelector("span").textContent=D,Pe.classList.toggle("pir",!!V),Pe.classList.remove("in"),Pe.offsetWidth,Pe.classList.add("in"),Yt=4.6}function wt(M){y=M;const O=bS[M];et(O[0],O[1],O[2],M>=3),M>=3&&Nt("canh"),M===2&&i.toast("Tình báo: tàu buôn lậu có vũ khí. Chúng sẽ bắn trả khi bị áp sát!","bad"),M===3&&(P=0,Ci(0),A=70),M===4&&$e(),M===5&&(A=25)}function Xt(M){te.classList.toggle("on",o.started),_e.classList.toggle("on",o.started),ye.classList.toggle("on",o.started&&u.wp.missile),f("cdItems").classList.toggle("on",o.started),u.hpShow+=(u.hp-u.hpShow)*(1-Math.exp(-M*2.5));const O=fi(u.hp/u.hpMax,0,1);f("cdHpU").style.width=(O*100).toFixed(1)+"%",f("cdHpS").style.width=(fi(u.hpShow/u.hpMax,0,1)*100).toFixed(1)+"%",f("cdHpU").style.background=O>.5?"":O>.25?"linear-gradient(90deg,#ff9a3c,#ffc24a)":"linear-gradient(90deg,#ff3b30,#ff7a5a)";const D=[Math.ceil(u.hp),u.hpMax,u.burning>0,u.armor,u.fire,u.spd,u.lai,u.wp.smg,u.wp.mg,u.wp.water,u.wp.missile,u.ammo,u.missiles,u.items.ext,u.items.rep,u.items.smoke].join("|");if(D===Kt&&!Lt)return;Kt=D,Lt=!1,_t(),f("cdHpT").textContent=`${Math.max(0,Math.ceil(u.hp))}/${u.hpMax}`,f("cdBurn").style.display=u.burning>0?"block":"none",f("cdA").textContent=No(u.armor),f("cdF").textContent="×"+ro(u.fire),f("cdS").textContent="×"+ro(u.spd),f("cdL").textContent="×"+ro(u.lai);const V=[];u.wp.smg&&V.push(["sung-tieu-lien","Tiểu liên",u.wp.smg,"∞"]),u.wp.mg&&V.push(["sung-may","Súng máy 12,7",u.wp.mg,`${u.ammo} viên`]),u.wp.water&&V.push(["phao-nuoc","Pháo nước",u.wp.water,"∞"]),(u.wp.missile||u.missiles)&&V.push(["ten-lua","Tên lửa",0,`${u.missiles} quả`]);const ot=f("cdWps");ot.innerHTML=V.length?V.map(Dt=>`<div class="wp"><i class="ico" data-i="${Dt[0]}"></i><b>${Dt[1]}</b>${Dt[2]?`<em>${$l[Dt[2]]}</em>`:""}<span${Dt[0]==="sung-may"&&u.ammo===0?' class="out"':""}>${Dt[3]}</span></div>`).join(""):'<p class="none">Chưa có vũ khí — vớt thùng hàng có cột sáng</p>',ot.querySelectorAll(".ico[data-i]").forEach(Dt=>br(Dt,Dt.dataset.i));const st=Dt=>Dt[0]==="sung-may"?String(u.ammo):Dt[0]==="ten-lua"?String(u.missiles):"∞",Et=V.map(Dt=>`<span title="${Dt[1]}"><i class="ico" data-i="${Dt[0]}"></i><b${Dt[0]==="sung-may"&&u.ammo===0?' class="out"':""}>${st(Dt)}</b></span>`);u.armor>0&&Et.push(`<span title="Giáp"><i class="ico" data-i="giap"></i><b>${No(u.armor)}</b></span>`);const kt=f("cdRow");kt.innerHTML=Et.length?Et.join(""):'<span class="none">Chưa có vũ khí</span>',kt.querySelectorAll(".ico[data-i]").forEach(Dt=>br(Dt,Dt.dataset.i)),ye.querySelector("b").textContent=u.missiles;for(const Dt of ne.querySelectorAll("#cdItems button")){const ue=u.items[Dt.dataset.k];Dt.querySelector("b").textContent=ue,Dt.classList.toggle("none",!ue)}}const St=[];function qt(M){let O=null,D=M;for(const V of St)!V.dead&&V.d<D&&!V.passive&&(D=V.d,O=V);if(!O)for(const V of St)!V.dead&&!V.hid&&V.d<D&&(D=V.d,O=V);for(const V of r)V.lau&&V.state==="chay"&&V.d<D&&(D=V.d,O=V);return O}const oe=(M,O)=>O.set(Math.cos(M.head)*M.v,0,-Math.sin(M.head)*M.v),le=()=>Math.max(u.wp.smg?Pn.smg.range:0,u.wp.mg?Pn.mg.range:0,u.wp.water?Pn.water.range:0,u.wp.missile&&u.missiles?Pn.missile.range:0),Jt=[];function pe(M,O,D,V,ot,st,Et=0){const kt=!!O,Dt=kt?p.set(O.pos.x,O.g.position.y+1.4,O.pos.z):p.set(s.pos.x,n.position.y+2,s.pos.z),ue=M.distanceTo(Dt)/V,Ce=Math.random()<D;let He;if(Ce)kt?He=Dt.clone().add(oe(O,x).multiplyScalar(ue)).add(x.set(de(-1.5,1.5),de(-.6,1.2),de(-1.5,1.5))):He=n.localToWorld(x.set(de(-9,8),de(1.6,4.2),de(-1.6,1.6))).clone().addScaledVector(i.shipVel,ue);else{const ds=Math.random()*6.283,ps=de(3,11);He=Dt.clone().add(kt?oe(O,x).multiplyScalar(ue):x.copy(i.shipVel).multiplyScalar(ue)),He.x+=Math.cos(ds)*ps,He.z+=Math.sin(ds)*ps,He.y=d(He.x,He.z)}const Ve=He.clone().sub(M),en=Ve.length();Ve.divideScalar(Math.max(en,.001));const Mi=kt&&Math.random()<.1;return Jt.push({p:M.clone(),d:Ve,sp:V,left:en,hit:Ce,tgt:O,mine:kt,dmg:Mi?ot*1.8:ot,crit:Mi,col:st,fireCh:Et}),Ve}function ge(M,O,D,V,ot,st){const Et=p.set(O.pos.x,O.g.position.y+1,O.pos.z),kt=M.distanceTo(Et)/V,Dt=Math.random()<D,ue=Et.clone().add(x.set(Math.cos(O.head)*O.v*kt,0,-Math.sin(O.head)*O.v*kt));if(Dt)ue.add(x.set(de(-1.5,1.5),de(-.3,.8),de(-1,1)));else{const Ve=Math.random()*6.283,en=de(3,9);ue.x+=Math.cos(Ve)*en,ue.z+=Math.sin(Ve)*en,ue.y=d(ue.x,ue.z)}const Ce=ue.clone().sub(M),He=Ce.length();return Ce.divideScalar(Math.max(He,.001)),Jt.push({p:M.clone(),d:Ce,sp:V,left:He,hit:Dt,esc:O,mine:!1,dmg:ot,col:st,fireCh:0}),Ce}function Ue(M){let O=0;for(let D=Jt.length-1;D>=0;D--){const V=Jt[D],ot=V.sp*M;if(ot>=V.left){V.p.addScaledVector(V.d,V.left),V.hit?V.mine?V.tgt.dead?g.splash(V.p,.5):(ve(V.tgt,V.dmg,V.p,V.crit),g.sparks(V.p,5)):V.esc?jo.hurt(V.esc,V.dmg,V.p):Dn(V.dmg,V.p,V.fireCh):g.splash(V.p,.55),Jt.splice(D,1);continue}V.p.addScaledVector(V.d,ot),V.left-=ot,O<g.NTR&&g.tracer(O++,V.p,p.copy(V.p).addScaledVector(V.d,-Math.min(7,V.sp*.016)),V.col)}g.tracerEnd(O)}function ve(M,O,D,V){u.dealt+=O,g.number(D,Math.round(O).toString(),V?"crit":""),M.isFoe?Sn(M,O):tn(M,O),Nt("thep",.35*Pt(M.d))}function tn(M,O){M.hp===void 0&&(M.hp=M.hpMax=160),M.state==="chay"&&(M.hp=Math.max(M.hpMax*.25,M.hp-O),M.hp<=M.hpMax*.25+.01&&(M.state="dung",M.prog=0,o.score+=50,i.toast(`Tàu ${M.name} trúng đạn, hỏng máy, buộc phải dừng! Áp sát để kiểm tra.`,"good")))}function Sn(M,O){M.dead||(M.hp-=O,M.hitT=.12,M.hp<=0&&Cn(M))}function Dn(M,O,D=0){if(u.dead||u.inv>0||o.over&&!w)return;const V=M*(1-u.armor);u.hp-=V,u.taken+=V,u.flash=Math.min(1,u.flash+.3+V/25),l.shake=Math.max(l.shake,Math.min(.85,.12+V/28)),O&&(g.sparks(O,7),g.number(O,"-"+ro(V),"me")),Nt("thep"),D&&u.fireproof<=0&&Math.random()<D&&Be(),u.hp<=0&&Ps()}function Be(){u.burning<=0&&i.toast("Tàu bốc cháy! Bấm Z dùng bình chữa cháy (hoặc pháo nước).","bad"),u.burning=30}const an=["lau-thuoc","lau-phao","lau-dientu"];function Cn(M){M.dead=!0,M.sinkT=0,M.hp=0,M.passive?u.seized=(u.seized||0)+1:u.kills++;const O=ma[M.type];o.score+=O.score;const D=x.set(M.pos.x,M.g.position.y+1,M.pos.z);if(g.explode(D,O.k),setTimeout(()=>!M.gone&&g.explode(v.set(M.pos.x+de(-3,3),M.g.position.y+2,M.pos.z+de(-3,3)),O.k*.6),280),Nt("no",Pt(M.d)*(M.type==="me"?1:.8)),l.shake=Math.max(l.shake,fi(O.k/(1+M.d/60),.1,.9)),M.passive){M.cargo==="xang"&&Ed(M.pos.x,M.pos.z,12,!0);for(let V=0;V<(M.dumped>=6?1:2);V++)Ht.drop(M.pos.x+de(-9,9),M.pos.z+de(-9,9),M.loot,Math.random()<.25?2:Math.random()<.5?1:0,"haitac");i.toast(`Đã khống chế ${M.ten.toLowerCase()}! Tang vật trôi trên biển — vớt về khoang.`,"good"),(u.khongChe||=[]).push(M.ten);return}if(M.type==="me"){Ht.dropFrom(M.pos.x,M.pos.z,"trum");for(let V=0;V<3;V++)Ht.drop(M.pos.x+de(-20,20),M.pos.z+de(-20,20),an[V],3,"trum")}else Math.random()<O.drop&&Ht.dropFrom(M.pos.x,M.pos.z,"haitac");M.type!=="me"&&Math.random()<.5&&Ht.drop(M.pos.x+de(-8,8),M.pos.z+de(-8,8),an[Math.floor(Math.random()*3)],void 0,"haitac"),M.type==="vutrang"&&i.toast("Đã đánh chìm tàu vũ trang Hắc Long!","good"),M===T&&w?(Gt.hidden=!0,T=null,o.score+=1e3,i.toast("Đã đánh chìm tàu mẹ Hắc Long! +1000 điểm. Đợt sau còn mạnh hơn…","good")):M===T&&(Gt.hidden=!0,T=null,St.forEach(V=>{V.dead||(V.flee=!0)}),setTimeout(()=>i.win("Tàu mẹ Hắc Long đã bị đánh chìm! Tàn quân tháo chạy, mây tan, trời quang dần trên vịnh…"),2600),y=4.5)}function Ps(){u.dead=!0,u.deadT=0,u.hp=0,u.burning=0,u.deaths++,u.btnFire=!1,L==="votan"&&z--;const M=x.set(s.pos.x,n.position.y+2,s.pos.z);g.explode(M,3.2),setTimeout(()=>g.explode(v.set(s.pos.x+de(-5,5),n.position.y+3,s.pos.z+de(-3,3)),2),450),Nt("no",1),l.shake=1,i.toast("Tàu HQ 14-01-09 trúng đòn chí mạng, nổ tung và đang chìm!","bad")}function ii(){const M=performance.now()/1e3-o.t0;if(f("cdDeadBody").innerHTML=`<div class="stats">
      <div class="stat"><i>Thời gian trụ lại</i><b>${String(Math.floor(M/60)).padStart(2,"0")}:${String(Math.floor(M%60)).padStart(2,"0")}</b></div>
      <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${u.kills}</b></div>
      <div class="stat"><i>Tàu lậu bắt giữ</i><b>${o.caught}/3</b></div>
      <div class="stat"><i>Vật phẩm đã vớt</i><b>${u.picked}</b></div>
      <div class="stat total"><i>Sát thương gây ra</i><b>${Math.round(u.dealt)}</b></div></div>
      <p>${u.ups.length?"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử, nhưng mất ngẫu nhiên một nâng cấp.":"Hồi sinh tại chỗ: tàu được kéo lên với 60 % thân tàu và 5 giây bất tử."}</p>`,L==="votan"){const O=G(),D=o.score>O.diem||P>O.dot;if(z<=0){const V={diem:Math.max(O.diem,o.score),dot:Math.max(O.dot,P)};try{localStorage.setItem(Y,JSON.stringify(V))}catch{}f("cdDeadBody").innerHTML=`<div class="stats">
          <div class="stat"><i>Đợt trụ được</i><b>${P}</b></div>
          <div class="stat"><i>Thời gian</i><b>${String(Math.floor(M/60)).padStart(2,"0")}:${String(Math.floor(M%60)).padStart(2,"0")}</b></div>
          <div class="stat"><i>Hải tặc bị đánh chìm</i><b>${u.kills}</b></div>
          <div class="stat"><i>Tàu mẹ bị đánh chìm</i><b>${W-(T?1:0)}</b></div>
          <div class="stat total"><i>Điểm</i><b>${o.score}${D?" · KỶ LỤC MỚI!":""}</b></div>
          <div class="stat"><i>Kỷ lục</i><b>${V.dot} đợt · ${V.diem} đ</b></div></div>
          <p>Hết 3 mạng. Chế độ vô tận kết thúc.</p><button id="cdBB" class="ghost">Xem biên bản thu giữ</button>`,f("cdBB").onclick=()=>i.moBienBan&&i.moBienBan(),f("cdRevive").hidden=!0}else f("cdDeadBody").innerHTML+=`<p><b>Còn ${z} mạng.</b> Tàu được kéo về cầu cảng trụ sở Chi cục, sửa đầy thân tàu.</p>`,f("cdRevive").textContent=`Hồi sinh tại trụ sở (còn ${z} mạng)`}f("cdDead").hidden=!1}function U(){let M="";if(L==="votan"){u.dead=!1,u.deadShown=!1,u.deadT=0,u.hp=u.hpShow=u.hpMax,u.inv=5,u.burning=0,u.fireproof=3,n.visible=!0,N(),Lt=!0,f("cdDead").hidden=!0,i.toBase&&i.toBase(),i.toast(`Tàu HQ 14-01-09 đã sửa xong tại cầu cảng trụ sở. Còn ${z} mạng.`,"info");return}if(u.ups.length){const O=Math.floor(Math.random()*u.ups.length),D=u.ups.splice(O,1)[0];D.undo(),M=D.ten}u.dead=!1,u.deadShown=!1,u.deadT=0,u.hp=Math.round(u.hpMax*.6),u.hpShow=u.hp,u.inv=5,u.burning=0,u.fireproof=3,n.visible=!0,N(),Lt=!0,s.throttle=Math.max(s.throttle,.5),f("cdDead").hidden=!0,i.toast(M?`Tàu HQ 14-01-09 trở lại chiến đấu. Mất nâng cấp: ${M}.`:"Tàu HQ 14-01-09 trở lại chiến đấu.","info")}function it(M){if(!(!o.started||u.dead||!u.items[M])){if(M==="ext"){u.items.ext--,u.burning=0,u.fireproof=10,Nt("xit");for(let O=0;O<40;O++){const D=de(-8,7),V=de(-1.8,1.8);n.localToWorld(p.set(D,3.4,V)),i.emitW(p.x,p.y,p.z,de(-2,2),de(1,4),de(-2,2),de(.6,1.2),de(.4,.8))}i.toast("Đã dập lửa! Chống cháy 10 giây.","good")}if(M==="rep"){if(u.hp>=u.hpMax)return;u.items.rep--;const O=Math.min(40,u.hpMax-u.hp);u.hp+=O,g.number(Bt(),"+"+Math.round(O),"heal"),Nt("nhat",0)}M==="smoke"&&(u.items.smoke--,u.smokeT=8,Nt("xit"),i.toast("Thả màn khói! Địch khó ngắm trong 8 giây.","info")),Lt=!0}}const xt=SS(),gt={body:new rn(.09,.09,1.1,10),nose:new bo(.09,.3,10),fin:new ze(.22,.02,.36)},rt={mine:new Ct({color:15265007,roughness:.35,metalness:.4}),foe:new Ct({color:3807770,roughness:.5,metalness:.4}),tip:new Ct({color:12986408,roughness:.4})};function Vt(M){const O=new me,D=new ht(gt.body,M?rt.mine:rt.foe);D.rotation.z=-Math.PI/2,O.add(D);const V=new ht(gt.nose,rt.tip);V.rotation.z=-Math.PI/2,V.position.x=.7,O.add(V);for(let st=0;st<4;st++){const Et=new ht(gt.fin,M?rt.mine:rt.foe);Et.position.x=-.45,Et.rotation.x=st*Math.PI/4*2,O.add(Et)}const ot=new kc(new Ja({map:xt,color:new Ft(4,2.4,1),blending:Ni,depthWrite:!1,transparent:!0,fog:!1}));return ot.position.x=-.75,ot.scale.setScalar(M?1.6:1.3),O.add(ot),t.add(O),O}const $t=[],ie=[];function ce(){const M=Pn.missile.range;if(T&&!T.dead&&T.d<M)return T;const O=Et=>$t.reduce((kt,Dt)=>kt+(Dt.tgt===Et?Pn.missile.dmg*u.fire:0),0);let D=null,V=M,ot=null,st=M;for(const Et of St)Et.dead||Et.d>=M||(Et.d<st&&(st=Et.d,ot=Et),Et.d<V&&O(Et)<Et.hp&&(V=Et.d,D=Et));return D||ot||qt(M)}function Te(){if(!o.started||u.dead||S>0)return;if(!u.wp.missile){o.started&&i.toast('Chưa có bệ phóng tên lửa — vớt thùng "Tên lửa".',"info");return}if(u.missiles<=0){i.toast("Hết tên lửa.","info");return}const M=ce();if(!M){i.toast("Không có mục tiêu trong tầm 500 m.","info");return}u.missiles--,S=.5,Lt=!0,Tt.updateMatrixWorld(!0);const O=Wt[u.missiles%4],D=Tt.localToWorld(O.clone()),V=Tt.localToWorld(O.clone().add(x.set(1,0,0))).sub(D).normalize(),ot=Vt(!0);ot.position.copy(D),$t.push({m:ot,p:D,v:V.clone().multiplyScalar(26),t:0,tgt:M}),g.muzzle(D,V,1.6),Nt("mis")}function Re(M,O,D,V,ot){g.explode(M,O);const st=Math.hypot(M.x-s.pos.x,M.z-s.pos.z);if(Nt("no",Pt(st)*.85),l.shake=Math.max(l.shake,fi(O*.9/(1+st/50),0,.8)),D){ot&&ve(ot,V,v.set(M.x,M.y+2,M.z),Math.random()<.15);for(const Et of St){if(Et.dead||Et===ot)continue;const kt=Math.hypot(Et.pos.x-M.x,Et.pos.z-M.z);kt<Pn.missile.splash&&ve(Et,V*.5*(1-kt/Pn.missile.splash),v.set(Et.pos.x,Et.g.position.y+2,Et.pos.z),!1)}ot&&ot.isFoe&&!ot.dead&&(ot.burn=6)}}function he(M){for(let O=$t.length-1;O>=0;O--){const D=$t[O];D.t+=M;const V=D.tgt,ot=V&&!(V.isFoe?V.dead:V.state!=="chay"),st=Math.min(135,26+D.t*140);if(ot&&D.t>.25){const kt=p.set(V.pos.x,V.g.position.y+1.2,V.pos.z).sub(D.p).normalize(),Dt=x.copy(D.v).normalize();Dt.lerp(kt,1-Math.exp(-M*5)).normalize(),D.v.copy(Dt).multiplyScalar(st)}else D.v.setLength(st);D.p.addScaledVector(D.v,M),D.m.position.copy(D.p),D.m.quaternion.setFromUnitVectors(p.set(1,0,0),x.copy(D.v).normalize()),g.rocketTrail(D.p,x,M,1.1);const Et=ot&&Math.hypot(V.pos.x-D.p.x,V.pos.z-D.p.z)<(V.isFoe?V.m.L*.45+2:6)&&D.p.y<V.g.position.y+7;(Et||D.t>7||D.p.y<d(D.p.x,D.p.z)-.3)&&(Re(D.p,1.2,!0,Pn.missile.dmg*u.fire,Et?V:null),t.remove(D.m),$t.splice(O,1))}for(let O=ie.length-1;O>=0;O--){const D=ie[O];D.u+=D.sp*M/D.L;const V=Math.min(1,D.u);if(p.lerpVectors(D.a,D.b,V),p.y+=Math.sin(V*Math.PI)*D.L*.07,x.copy(p).sub(D.m.position).normalize(),D.m.position.copy(p),x.lengthSq()>.5&&D.m.quaternion.setFromUnitVectors(v.set(1,0,0),x),g.rocketTrail(p,x,M,.8),D.u>=1){const ot=i.fwd,st=p.x-s.pos.x,Et=p.z-s.pos.z,kt=fi(st*ot.x+Et*ot.z,-10,10),Dt=Math.hypot(st-ot.x*kt,Et-ot.z*kt);Re(p,Dt<4.5?1.1:.8,!1),Dt<4.5&&Dn(16,v.set(p.x,n.position.y+3,p.z),.35),t.remove(D.m),ie.splice(O,1)}}}function Xe(M,O){const D=Math.hypot(s.pos.x-O.x,s.pos.z-O.z),V=72,ot=D/V,st=new C(s.pos.x+i.shipVel.x*ot+de(-3,3),0,s.pos.z+i.shipVel.z*ot+de(-3,3));st.y=d(st.x,st.z)+1.2;const Et=Vt(!1);Et.position.copy(O),ie.push({m:Et,a:O.clone(),b:st,L:Math.max(10,O.distanceTo(st)),u:0,sp:V}),g.muzzle(O,p.copy(st).sub(O).normalize(),1.4),Nt("mis")}const sn={vesselHull:i.vesselHull,shadowy:i.shadowy};let gn=0;function wn(M,O,D,V){const ot=!!ma[M].passive,st=ot?dS(sn,M,V):aS(sn,M);t.add(st.g);const Et=document.createElement("div");Et.className="mk foe"+(M==="me"?" boss":"")+(ot?" lau":""),Et.innerHTML='<i class="ico"></i><span></span><div class="hpb"><u></u></div>';const kt=M==="xam"?d0.xam:d0[V];br(Et.querySelector(".ico"),ot?kt:"co-hai-tac"),f("marks").appendChild(Et);const Dt={isFoe:!0,id:++gn,type:M,m:st,g:st.g,pos:new C(O,0,D),head:Math.atan2(-(s.pos.z-D),s.pos.x-O),v:st.vmax*.6,hp:st.hp,hpMax:st.hp,vmax:st.vmax,d:1e9,dead:!1,sinkT:0,gone:!1,el:Et,txt:"",orbit:Math.random()<.5?-1:1,gunT:st.guns.map(()=>de(0,.5)),burst:de(0,1),burstOn:!1,rocketT:de(1.5,3),salvo:0,salvoT:0,launchT:ma[M].launch||0,slow:0,burn:0,bumpT:0,flee:!1,hitT:0,wobble:de(0,100),passive:ot,loot:kt,ten:ot&&M==="lau"?cS[V].ten:ma[M].ten,cargo:M==="lau"?V:null,dumped:0,dumpT:1.5,oilT:0,hid:!1,hideT:0};return St.push(Dt),Dt}function qe(M,O){for(let D=0;D<40;D++){const V=s.head+de(-O,O),ot=M+de(-60,60),st=s.pos.x+Math.cos(V)*ot,Et=s.pos.z-Math.sin(V)*ot;if(!It(st,Et,60))return[st,Et]}return[s.pos.x+Math.cos(s.head)*M,s.pos.z-Math.sin(s.head)*M]}const fe=(M,O)=>{const D=xr(Math.atan2(-(O-s.pos.z),M-s.pos.x)-s.head);return Math.abs(D)<.6?"phía trước mũi tàu":Math.abs(D)>2.5?"phía sau lái":D>0?"mạn trái":"mạn phải"};function Ci(M,O=650){const D=St.filter(Dt=>!Dt.dead).length,V=Math.max(0,6-D);let ot=M===0?2:Math.min(4,2+Math.floor(M/2)),st=M===0?0:Math.min(3,Math.floor((M+1)/2));for(;ot+st>V&&ot>1;)ot--;for(;ot+st>V&&st>0;)st--;if(ot+st===0||V===0)return;const[Et,kt]=qe(O,1.5);for(let Dt=0;Dt<ot+st;Dt++)wn(Dt<st?"vutrang":"xuong",Et+de(-45,45),kt+de(-45,45));i.toast(`Hải tặc Hắc Long: ${ot} xuồng cao tốc${st?` + ${st} tàu vũ trang`:""} đang lao tới từ ${fe(Et,kt)}!`,"bad"),M>0&&Nt("canh")}function $e(M=620){const[O,D]=qe(M,1.2);T=wn("me",O,D),wn("xuong",O+30,D+25),wn("xuong",O-30,D-25),Gt.hidden=!1,i.toast(`Tàu mẹ Hắc Long xuất hiện ${fe(O,D)}! Đánh chìm nó!`,"bad")}function Pi(M,O,D){const V=ma[M.type],ot=M.pos.x,st=M.pos.z,Et=s.pos.x-ot,kt=s.pos.z-st,Dt=Math.hypot(Et,kt)||1;if(M.d=Dt,M.dead)M.sinkT+=O,M.sinkT<6&&g.burn(p.set(M.pos.x,M.g.position.y+1.5,M.pos.z),M.type==="me"?2:1.2,O),M.v*=Math.exp(-O*.8);else{const _n=Et/Dt,Nn=kt/Dt;let On,yi;if(V.passive){if(M.run=Dt<330||M.hp<M.hpMax,M.run)On=-_n,yi=-Nn,M.v=Math.max(M.v,2);else{M.baseH??=M.head;const Bi=M.baseH+Math.sin(D*.07+M.wobble)*.6;On=Math.cos(Bi),yi=-Math.sin(Bi)}const Bn=Cg(M,O,Dt);Bn&&(On=Bn[0],yi=Bn[1]),Dt>1700&&(M.gone=!0)}else if(M.flee||o.over&&!w)On=-_n,yi=-Nn,Dt>950&&(M.gone=!0);else{const Bn=V.R+Math.sin(D*.13+M.wobble)*V.R*.2,Bi=fi((Dt-Bn)/60,-1.6,1.6);On=-Nn*M.orbit+_n*Bi,yi=_n*M.orbit+Nn*Bi}for(const Bn of St){if(Bn===M||Bn.dead)continue;const Bi=ot-Bn.pos.x,Zo=st-Bn.pos.z,hi=Math.hypot(Bi,Zo);hi<45&&hi>.1&&(On+=Bi/hi*(45-hi)/25,yi+=Zo/hi*(45-hi)/25)}for(const Bn of a){const Bi=ot-Bn.grp.position.x-Bn.ox,Zo=st-Bn.grp.position.z-Bn.oz,hi=Math.hypot(Bi,Zo)||1,rh=Bn.R+(M.hideTw?22:70)-hi;rh>0&&(On+=Bi/hi*rh/28,yi+=Zo/hi*rh/28),hi<Bn.R+6&&(M.pos.x+=Bi/hi*(Bn.R+6-hi),M.pos.z+=Zo/hi*(Bn.R+6-hi))}const Qi=Math.atan2(-yi,On),ll=xr(Qi-M.head);M.head+=fi(ll,-V.turn*O,V.turn*O);const oh=M.vmax*(M.slow>0?.45:1)*(Math.abs(ll)>1.2?.75:1);M.v+=(oh-M.v)*(1-Math.exp(-O*.8))}const ue=Math.cos(M.head),Ce=-Math.sin(M.head);M.pos.x+=ue*M.v*O,M.pos.z+=Ce*M.v*O;const He=M.m.L*.45+9;if(!M.dead&&!u.dead&&Dt<He){const _n=-Et/Dt,Nn=-kt/Dt,On=He-Dt;if(M.pos.x+=_n*On*.6,M.pos.z+=Nn*On*.6,s.pos.x-=_n*On*.4,s.pos.z-=Nn*On*.4,M.bumpT<=0){M.bumpT=1.2;const yi=Math.abs(s.v)+M.v*.6,Qi=5+yi*1.1;Dn(Qi,p.set(s.pos.x-_n*6,n.position.y+2,s.pos.z-Nn*6)),ve(M,Qi*2,x.set(M.pos.x,M.g.position.y+2,M.pos.z),!1)}}M.bumpT-=O,M.slow-=O,M.hitT-=O;const Ve=M.pos.x,en=M.pos.z,Mi=M.m.L*.35,ds=M.m.B*.45,ps=d(Ve+ue*Mi,en+Ce*Mi),Ko=d(Ve-ue*Mi,en-Ce*Mi),Rd=d(Ve-Ce*ds,en+ue*ds),Cd=d(Ve+Ce*ds,en-ue*ds),zg=M.dead?Math.pow(M.sinkT,1.4)*.55:0;if(M.g.position.set(Ve,(ps+Ko+Rd+Cd)/4-(M.type==="me"?.35:.15)-zg,en),M.g.rotation.set(-Math.atan2(Rd-Cd,ds*2)*.7+(M.dead?Math.min(.5,M.sinkT*.07):0),M.head,Math.atan2(ps-Ko,Mi*2)*.8+(M.v>8?.05:0)-(M.dead?Math.min(.35,M.sinkT*.05):0)),M.g.updateMatrixWorld(!0),M.dead){M.sinkT>9&&(M.gone=!0);return}if(Dt<800&&M.v>2){const _n=50*Math.min(1,M.v/10)*O;for(let Nn=_n;Nn>0;Nn-=1)if(Nn>=1||Math.random()<Nn){const On=Ve-ue*M.m.L*.48,yi=en-Ce*M.m.L*.48;if(i.emitW(On+de(-1,1),M.g.position.y+.1,yi+de(-1,1),-ue*1.5,.4+Math.random()*1.4,-Ce*1.5,2+Math.random()*2,.5+Math.random()*.6*(M.m.B/4)),M.v>7){const Qi=Math.random()<.5?-1:1,ll=Ve+ue*M.m.L*.38,oh=en+Ce*M.m.L*.38;i.emitW(ll-Ce*Qi*M.m.B*.5,M.g.position.y+.2,oh+ue*Qi*M.m.B*.5,-Ce*Qi*2.6,1+Math.random()*2,ue*Qi*2.6,.7,.4)}}}if(Dt<420&&lS(M.m.flag,D,1+M.v/10),M.m.anim&&Dt<360&&M.m.anim(D,O,!!M.run),M.hp/M.hpMax<.4&&g.blackSmoke(p.set(Ve,M.g.position.y+2.5,en),M.type==="me"?1.6:1,O,ue*M.v,Ce*M.v),M.burn>0&&(M.burn-=O,g.burn(p.set(Ve+de(-1,1),M.g.position.y+1.6,en+de(-1,1)),M.type==="me"?1.6:1,O,ue*M.v,Ce*M.v),Sn(M,4*O),M.dead))return;const Fg=Math.atan2(-kt,Et);for(const _n of M.m.guns)_n.yaw.rotation.y+=xr(Fg-M.head-_n.yaw.rotation.y)*(1-Math.exp(-O*4));if(u.dead||M.flee||o.over&&!w||!o.started||!V.gun)return;if(M.burst-=O,M.burst<=0&&(M.burstOn=!M.burstOn,M.burst=M.burstOn?V.gun.on:V.gun.off,M.tE=null,M.burstOn))for(const _n of jo.list){if(_n.down)continue;const Nn=Math.hypot(_n.pos.x-Ve,_n.pos.z-en);if(Nn<V.gun.range&&(Nn<Dt||Math.random()<.35)){M.tE=_n;break}}const kg=M.tE&&!M.tE.down?Math.hypot(M.tE.pos.x-Ve,M.tE.pos.z-en):Dt;if(M.burstOn&&kg<V.gun.range&&M.m.guns.forEach((_n,Nn)=>{for(M.gunT[Nn]-=O;M.gunT[Nn]<=0;){M.gunT[Nn]+=1/V.gun.rate;const On=_n.yaw.localToWorld(_n.muzzle.clone()),yi=V.gun.acc*(u.smokeT>0?.25:1)*(1-.35*Dt/V.gun.range)*(1-Math.min(.35,Math.abs(s.v)/40)),Qi=M.tE&&!M.tE.down?ge(On,M.tE,V.gun.acc*.8,380,V.gun.dmg,[3.2,.7,.4]):pe(On,null,yi,380,V.gun.dmg,[3.2,.7,.4],.03);g.muzzle(On,Qi,M.type==="xuong"?.8:1),Nt("foe",Pt(Dt))}}),V.rocket&&(M.rocketT-=O,M.rocketT<=0&&Dt<V.rocket.range&&Dt>40&&(M.rocketT=V.rocket.every,M.salvo=V.rocket.n,M.salvoT=0),M.salvo>0&&(M.salvoT-=O,M.salvoT<=0))){M.salvo--,M.salvoT=.28;const _n=M.m.pods[M.salvo%M.m.pods.length];Xe(M,M.g.localToWorld(_n.clone()))}V.launch&&(M.launchT-=O,M.launchT<=0&&(M.launchT=V.launch,St.filter(_n=>!_n.dead).length<6&&(wn("xuong",Ve-ue*22,en-Ce*22),i.toast("Tàu mẹ Hắc Long thả thêm một xuồng cướp!","bad"))))}let ki=0,kn=0,Ls=0,vn=0;const vi=(M,O,D)=>(n.worldToLocal(v.copy(M)),Math.atan2(-(v.z-D),v.x-O));function wo(M){const O=u.firing&&!u.dead&&o.started,D=u.wp.smg?qt(Pn.smg.range):null;if(i.sailors.forEach(ot=>{ot.userData.aim=D?1:0;const st=D?vi(p.set(D.pos.x,D.g.position.y+1,D.pos.z),ot.position.x,ot.position.z):ot.userData.ry0;ot.rotation.y+=xr(st-ot.rotation.y)*(1-Math.exp(-M*8))}),O&&D)for(ki-=M;ki<=0;){ki+=1/(Pn.smg.rate*(1+.25*(u.wp.smg-1)));const ot=i.sailors[vn++%i.sailors.length];ot.updateMatrixWorld(!0);const st=(ot.userData.rifle?ot.userData.rifle.localToWorld(x.set(.64,.01,0)):ot.localToWorld(x.set(.85,1.34,-.06))).clone(),Et=pe(st,D,Pn.smg.acc,Pn.smg.speed,Pn.smg.dmg*u.fire*(1+.5*(u.wp.smg-1)),[3.2,2.6,1.2]);g.muzzle(st,Et,.45),Nt("smg"),ot.userData.kick=1}else ki=Math.max(ki,0);const V=u.wp.mg?qt(Pn.mg.range):null;if(u.wp.mg){const ot=V?vi(p.set(V.pos.x,V.g.position.y+1,V.pos.z),Z.position.x,0):0;if(B.rotation.y+=xr(ot-B.rotation.y)*(1-Math.exp(-M*6)),O&&V&&u.ammo>0)for(kn-=M;kn<=0&&u.ammo>0;){kn+=1/Pn.mg.rate,u.ammo--,B.updateMatrixWorld(!0);const st=B.localToWorld(k.clone()),Et=pe(st,V,Pn.mg.acc,Pn.mg.speed,Pn.mg.dmg*u.fire*(1+.35*(u.wp.mg-1)),[4,2.6,.9]);g.muzzle(st,Et,1.1),Nt("mg"),l.shake=Math.max(l.shake,.06),u.ammo===0&&i.toast('Súng máy hết đạn! Vớt thùng "Hộp đạn".',"bad")}else kn=Math.max(kn,0)}if(u.wp.water){const ot=Pn.water.range,st=qt(ot),Et=!st&&u.burning>0,kt=st?vi(p.set(st.pos.x,0,st.pos.z),Q.position.x,0):Et?Math.PI:0;if(ct.rotation.y+=xr(kt-ct.rotation.y)*(1-Math.exp(-M*5)),O&&(st||Et)){j.updateMatrixWorld(!0);const Dt=j.localToWorld(K.clone()),ue=st?p.set(st.pos.x,st.g.position.y+1.5,st.pos.z):n.localToWorld(p.set(-3,3.5,0)),Ce=ue.x-Dt.x,He=ue.z-Dt.z,Ve=Math.hypot(Ce,He)||1,en=34,Mi=Ve/en,ds=(ue.y-Dt.y+4.9*Mi*Mi)/Mi;let ps=120*M*(h?.6:1);for(;ps>0;ps-=1)(ps>=1||Math.random()<ps)&&i.emitW(Dt.x,Dt.y,Dt.z,Ce/Ve*en*de(.95,1.05)+i.shipVel.x,ds*de(.95,1.05),He/Ve*en*de(.95,1.05)+i.shipVel.z,Mi+de(.2,.6),de(.3,.6));if(Ls-=M,Ls<=0&&(Ls=.25,Nt("nuoc")),st&&Mi<4){const Ko=(st.isFoe?4:10)*u.fire*(1+.4*(u.wp.water-1));st.isFoe?(st.slow=1.2,st.burn=0,Sn(st,Ko*M),u.dealt+=Ko*M):tn(st,Ko*M)}u.burning>0&&(u.burning=Math.max(0,u.burning-M*(Et?6:2)))}}S-=M}function xi(M){for(const O of r)if(O.hp!==void 0&&O.hp<O.hpMax*.5&&O.d<900&&g.blackSmoke(p.set(O.pos.x,O.g.position.y+2.2,O.pos.z),.7,M,Math.cos(O.head)*O.v,-Math.sin(O.head)*O.v),!(y<2||!O.lau||O.state!=="chay"||O.d>150||u.dead||!o.started||o.over)&&(O.gunT=(O.gunT??de(0,1))-M,O.gunT<=0)){O.gunT=de(.35,.8);const D=x.set(O.pos.x-Math.cos(O.head)*2,O.g.position.y+2.2,O.pos.z+Math.sin(O.head)*2).clone(),V=pe(D,null,.3*(u.smokeT>0?.25:1),360,1.5,[3,1.6,.6]);g.muzzle(D,V,.4),Nt("foe",Pt(O.d)*.7)}}function fs(M,O){const D=innerWidth,V=innerHeight,ot=le(),st=ot&&!u.dead&&o.started?qt(ot):null;for(const kt of St){const Dt=kt.el;if(kt.dead||kt.d>1200||kt.hid){Dt.style.display="none";continue}if(p.set(kt.pos.x,kt.g.position.y+(kt.type==="me"?15:kt.type==="vutrang"?10:6.5),kt.pos.z).project(e),p.z>1||Math.abs(p.x)>1.05||Math.abs(p.y)>1.05){Dt.style.display="none";continue}const ue=`${kt.ten} · ${Math.round(kt.d)} m`;ue!==kt.txt&&(kt.txt=ue,Dt.querySelector("span").textContent=ue),Dt.querySelector("u").style.width=(fi(kt.hp/kt.hpMax,0,1)*100).toFixed(1)+"%",Dt.style.display="",Dt.classList.toggle("hit",kt.hitT>0);const Ce=(Dt.offsetWidth||20)/2+4,He=fi((p.x*.5+.5)*D,Ce,D-Ce);Dt.style.transform=`translate(${He|0}px,${(-p.y*.5+.5)*V|0}px) translate(-50%,-100%)`,Xc(Dt,kt.d,kt===st,"#ff3b30")}if(st)if(p.set(st.pos.x,st.g.position.y+2,st.pos.z).project(e),p.z<1){const kt=fi(2600/Math.max(st.d,20),34,110)*(st.isFoe&&st.type==="me"?1.6:1);J.style.display="",J.style.width=J.style.height=kt+"px",J.style.transform=`translate(${(p.x*.5+.5)*D|0}px,${(-p.y*.5+.5)*V|0}px) translate(-50%,-50%) rotate(${(Math.sin(O*2)*6).toFixed(1)}deg)`,J.classList.toggle("fire",u.firing),J.querySelector("b").textContent=`${Math.round(st.d)} m`}else J.style.display="none";else J.style.display="none";_e.classList.toggle("ready",!!st),_e.classList.toggle("down",u.firing),T&&(Gt.querySelector("u").style.width=(fi(T.hp/T.hpMax,0,1)*100).toFixed(1)+"%",Gt.querySelector("span").textContent=`${Math.max(0,Math.ceil(T.hp))}/${T.hpMax} · ${Math.round(T.d)} m`),u.flash*=Math.exp(-M*3.2);const Et=u.dead?0:fi(1-u.hp/(u.hpMax*.3),0,1)*(.55+.45*Math.sin(O*6));yt.r.style.opacity=Math.min(1,u.flash+Et*.7).toFixed(3),yt.o.style.opacity=u.burning>0?(.55+.35*Math.sin(O*9)).toFixed(3):0,yt.w.style.opacity=u.inv>0?(.35+.25*Math.sin(O*12)).toFixed(3):0,f("cdItems").querySelector('[data-k="ext"]').classList.toggle("blink",u.burning>0&&u.items.ext>0),Yt>0&&(Yt-=M,Yt<=0&&Pe.classList.remove("in"))}const Oi=[new C(-1.5,3.45,.8),new C(5.2,i.deckY(5.2)+.1,-.4),new C(-7,i.deckY(-7)+.1,.5)];function ol(M,O,D){if(u.firing=!!((c.KeyF||u.btnFire||_)&&o.started),o.started&&!o.over){const V=O-o.t0;y===1&&(o.caught>=1||V>180)&&wt(2),y===2&&(o.caught>=2||V>330)&&wt(3),y===3&&o.caught>=3&&wt(4),(y===3||y===5)&&(A-=M,A<=0&&(P++,A=y===5?Math.max(32,60-P*2):70,y===5&&P%5===0&&!T?(W++,$e(650),i.toast(`Đợt ${P}: tàu mẹ Hắc Long thứ ${W} kéo tới!`,"bad")):Ci(P),y===5&&et(`ĐỢT ${P}`,P%5===0?"Tàu mẹ Hắc Long":"Hải tặc Hắc Long",L==="votan"?`Còn ${z} mạng · kỷ lục ${G().dot} đợt`:"Các đợt hải tặc mạnh dần. Giữ vững vùng biển!",!0)))}if(o.started&&!u.dead&&i.baseDist&&i.baseDist()<46&&Math.abs(s.v)<6?(u.hp<u.hpMax-.5||u.burning>0)&&(u.healing||(u.healing=!0,i.toast("Cập cầu cảng trụ sở: tổ kỹ thuật đang sửa tàu…","info")),u.burning=0,u.hp=Math.min(u.hpMax,u.hp+u.hpMax*.34*M),Lt=!0,u.hp>=u.hpMax-.5&&(u.hp=u.hpMax,u.healing=!1,i.toast("Đã sửa đầy thân tàu. Ra khơi!","good"),Nt("nhat",0))):u.healing&&(u.healing=!1),o.started&&!u.dead&&u.hp<u.hpMax*.3&&i.baseDist&&i.baseDist()>120&&D-(u.hintT||-99)>45&&(u.hintT=D,i.toast("Thân tàu yếu! Về cầu cảng trụ sở (⌂ trên radar, hải đồ) để sửa đầy.","bad")),u.dead){if(u.deadT+=M,s.throttle=0,s.v*=Math.exp(-M*1.2),n.position.y-=Math.min(6.5,Math.pow(u.deadT,1.5)*.45),n.rotation.x+=Math.min(.32,u.deadT*.06),n.rotation.z-=Math.min(.2,u.deadT*.03),u.deadT<9)for(let V=0;V<3;V++)g.burn(n.localToWorld(p.copy(Oi[V])),1.5,M);n.updateMatrixWorld(),u.deadT>3.2&&!u.deadShown&&(u.deadShown=!0,ii())}else{if(u.burning>0){u.burning-=M,u.hp-=2.5*M,u.burning<=0&&i.toast("Thuỷ thủ đã dập được đám cháy.","info");for(let V=0;V<2;V++)g.burn(n.localToWorld(p.copy(Oi[V])),1.1,M,i.shipVel.x,i.shipVel.z);u.hp<=0&&Ps()}else u.hp<u.hpMax*.4&&g.blackSmoke(n.localToWorld(p.copy(Oi[0])),1.1,M,i.shipVel.x,i.shipVel.z);u.fireproof-=M,u.smokeT-=M,u.smokeT>0&&g.whiteScreen(s.pos,M),u.inv>0&&(u.inv-=M,n.visible=u.inv<=0||Math.sin(D*30)>-.3)}for(let V=St.length-1;V>=0;V--){const ot=St[V];Pi(ot,M,D),ot.gone&&(t.remove(ot.g),ot.el.remove(),ot.g.traverse(st=>{st.isMesh&&st.geometry&&st.geometry.dispose()}),St.splice(V,1),ot===T&&(T=null,Gt.hidden=!0))}xi(M),Dg(M),Ig(M),jo.update(M,D),wo(M),Ue(M),he(M),Ht.update(M,D),g.update(M,i.renderer.domElement.height/(2*Math.tan(zi.degToRad(e.fov/2)))),!o.over&&St.some(V=>!V.dead&&!V.passive&&V.d<600)&&(o.mood="duoi"),i.gaChoi&&!b&&o.started&&Math.hypot(s.pos.x-i.gaChoi.position.x,s.pos.z-i.gaChoi.position.z)<250&&(b=!0,i.toast("Hòn Gà Chọi — biểu tượng của vịnh Hạ Long, Di sản thiên nhiên thế giới.","info")),Xt(M),fs(M,D)}const rl=[],To=[];let Sd={};const al=(M,O)=>{Sd[M]||(Sd[M]=1,i.toast(O,"bad"))},wd=(M,O,D,V,ot,st)=>{const Et=ot-D,kt=st-V,Dt=Et*Et+kt*kt||1,ue=fi(((M-D)*Et+(O-V)*kt)/Dt,0,1);return Math.hypot(M-D-Et*ue,O-V-kt*ue)};function Cg(M,O,D){if(M.cargo==="go"&&M.run&&D<280&&M.m.logs.length&&(M.dumpT-=O,M.dumpT<=0&&(M.dumpT=de(2.6,4),Pg(M))),M.cargo==="xang"&&M.hp<M.hpMax*.85&&(M.oilT-=O,M.oilT<=0)){M.oilT=.8;const V=Math.cos(M.head),ot=-Math.sin(M.head);Ed(M.pos.x-V*M.m.L*.55,M.pos.z-ot*M.m.L*.55,de(4,6.5),M.burn>0||M.hp<M.hpMax*.45)}if(M.cargo==="dientu"){if(M.hid=!M.dead&&D>60&&a.some(V=>wd(V.grp.position.x+V.ox,V.grp.position.z+V.oz,s.pos.x,s.pos.z,M.pos.x,M.pos.z)<V.R*.8),M.hid&&(M.hideT+=O,al("nap","Xuồng điện tử lậu nấp sau đảo đá — mất dấu trên ra-đa! Vòng qua đảo để tìm.")),M.run&&!M.hideTw&&M.hideT<40){let V=null,ot=750;for(const st of a){const Et=Math.hypot(st.grp.position.x+st.ox-M.pos.x,st.grp.position.z+st.oz-M.pos.z);Et<ot&&(ot=Et,V=st)}M.hideTw=V}if(M.hideTw&&M.hideT<40){const V=M.hideTw,ot=V.grp.position.x+V.ox,st=V.grp.position.z+V.oz;let Et=ot-s.pos.x,kt=st-s.pos.z;const Dt=Math.hypot(Et,kt)||1,ue=ot+Et/Dt*(V.R+30),Ce=st+kt/Dt*(V.R+30),He=ue-M.pos.x,Ve=Ce-M.pos.z,en=Math.hypot(He,Ve)||1;return en<18&&(M.v*=Math.exp(-O*1.5)),[He/en,Ve/en]}M.hideT>=40&&(M.hideTw=null)}return null}const Td=6;function Pg(M){const O=M.m.logs.shift();if(!O)return;t.attach(O),M.dumped++,M.vmax=Math.min(M.m.vmax*1.45,M.vmax*1.05);const D=Math.cos(M.head),V=-Math.sin(M.head),ot=Math.random()<.5?-1:1,st={o:O,x:O.position.x,z:O.position.z,yaw:M.head+de(-.5,.5),vx:V*ot*-3.5+D*M.v*.3,vz:-D*ot*-3.5+V*M.v*.3,life:75,hitT:0,spin:de(-.4,.4)};st.o.rotation.set(0,st.yaw,0),rl.push(st),g.splash(p.set(st.x,d(st.x,st.z),st.z),1.3),Nt("nuoc",Pt(M.d)*.5),al("go","Tàu gỗ lậu vứt hàng xuống biển để chạy cho nhanh — tránh gỗ trôi!")}const ih=new ai(2,2,6,6);ih.rotateX(-Math.PI/2);const Lg=(()=>{const M=document.createElement("canvas");M.width=M.height=128;const O=M.getContext("2d"),D=O.createRadialGradient(64,64,4,64,64,64);return D.addColorStop(0,"rgba(14,12,10,.92)"),D.addColorStop(.55,"rgba(22,18,16,.8)"),D.addColorStop(.8,"rgba(70,40,90,.45)"),D.addColorStop(.9,"rgba(40,110,120,.3)"),D.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=D,O.fillRect(0,0,128,128),new mn(M)})();function Ed(M,O,D,V){if(To.length>=28){const st=To.shift();t.remove(st.m),st.m.geometry.dispose(),st.m.material.dispose()}const ot=new ht(ih.clone(),new Ct({map:Lg,transparent:!0,depthWrite:!1,roughness:.05,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-4}));ot.renderOrder=2,ot.frustumCulled=!1,ot.position.set(M,0,O),ot.rotation.y=de(0,6),t.add(ot),To.push({m:ot,x:M,z:O,r:D*.35,rMax:D,life:50,burn:V?de(16,24):0,base:ih.attributes.position.array.slice()})}function Ig(M){for(let O=rl.length-1;O>=0;O--){const D=rl[O];D.life-=M,D.hitT-=M,D.vx*=Math.exp(-M*.6),D.vz*=Math.exp(-M*.6),D.x+=D.vx*M,D.z+=D.vz*M,D.yaw+=D.spin*M*.2;const V=D.life<3?(3-D.life)*.4:0;D.o.position.set(D.x,d(D.x,D.z)-.05-V,D.z),D.o.rotation.set(Math.sin(D.life*1.3)*.08,D.yaw,Math.sin(D.life*.9)*.05);const ot=Math.cos(D.yaw)*Td/2,st=-Math.sin(D.yaw)*Td/2;if(D.hitT<=0&&!u.dead&&wd(s.pos.x,s.pos.z,D.x-ot,D.z-st,D.x+ot,D.z+st)<4.2){D.hitT=2;const Et=Math.abs(s.v);Et>2.5&&(Dn(3+Et*.6,p.set(D.x,d(D.x,D.z)+1,D.z)),s.v*=.45,al("dam","Tàu HQ đâm phải gỗ trôi! Giảm tốc khi đi qua bãi gỗ."));const kt=D.x-s.pos.x,Dt=D.z-s.pos.z,ue=Math.hypot(kt,Dt)||1;D.vx+=kt/ue*3,D.vz+=Dt/ue*3,D.spin=de(-2,2)}D.life<=0&&(t.remove(D.o),rl.splice(O,1))}for(let O=To.length-1;O>=0;O--){const D=To[O];D.life-=M,D.r+=(D.rMax-D.r)*(1-Math.exp(-M*.5));const V=Math.hypot(D.x-s.pos.x,D.z-s.pos.z);if(V<450){const ot=D.m.geometry.attributes.position,st=D.base,Et=Math.cos(D.m.rotation.y),kt=Math.sin(D.m.rotation.y);for(let Dt=0;Dt<ot.count;Dt++){const ue=st[Dt*3]*D.r,Ce=st[Dt*3+2]*D.r;ot.setXYZ(Dt,ue,d(D.x+ue*Et+Ce*kt,D.z-ue*kt+Ce*Et)+.09,Ce)}ot.needsUpdate=!0}if(D.m.material.opacity=fi(D.life/8,0,1),D.burn>0){if(D.burn-=M,V<600)for(let ot=0;ot<2;ot++){const st=de(0,6.28),Et=Math.sqrt(Math.random())*D.r*.7;g.burn(p.set(D.x+Math.cos(st)*Et,d(D.x,D.z)+.4,D.z+Math.sin(st)*Et),.9,M)}V<D.r*.85+3&&!u.dead&&u.fireproof<=0&&u.burning<=0&&(Be(),al("dau","Chạy qua vệt dầu đang cháy — tàu HQ bén lửa!"))}D.life<=0&&(t.remove(D.m),D.m.geometry.dispose(),D.m.material.dispose(),To.splice(O,1))}}function Ad(M,O,D){const V=D-O;V&&(M==="than-tau"?(u.hpMax+=30*V,u.hp=Math.min(u.hpMax,u.hp+30*V)):M==="giap"?u.armor=Math.min(.78,u.armor+.06*V):M==="hoa-luc"?u.fire+=.15*V:M==="dong-co"?u.spd=Math.min(1.85,u.spd+.06*V):M==="sung-may"?(u.wp.mg=Math.max(u.wp.mg,D),u.ammo+=200*V):M==="xuong"&&jo.setLevel(D),N(),Lt=!0)}const Eo=gS({toast:i.toast,sfx:Nt,onStar:Ad}),jo=_S({scene:t,ship:s,boat:n,H:sn,W:d,foes:St,vessels:r,towers:a,fx:g,sfx:Nt,shoot:pe,emitW:i.emitW,inspect:(M,O)=>i.inspect(M,O),toast:i.toast,camera:e,marks:f("marks"),fire:()=>u.fire,started:()=>o.started&&!u.dead&&!(o.over&&!w)});let sh=6;function Dg(M){if(!o.started||o.over&&!w||u.dead||(sh-=M,sh>0)||(sh=18,St.filter(V=>V.passive&&!V.dead).length>=(L==="votan"?3:2)))return;const[O,D]=qe(de(520,820),Math.PI);Math.random()<.3?wn("xam",O,D):wn("lau",O,D,["than","go","xang","thuoc","dientu"][Math.floor(Math.random()*5)])}function Ng(M="truyen"){L=M;for(const D of Object.keys(Eo.stars))Ad(D,0,Eo.stars[D]);if(Eo.show(),L==="votan"){w=!0,Ht.chapterOne(),wt(5),A=30,et("VÔ TẬN","Tàn quân Hắc Long",`3 mạng · kỷ lục ${G().dot} đợt · ${G().diem} điểm`,!0);return}wt(1),Ht.chapterOne();const O=i.QS;O.get("thu")==="1"&&(Object.assign(u.wp,{smg:2,mg:2,water:1,missile:!0}),u.ammo=800,u.missiles=12,u.items={ext:3,rep:3,smoke:3},u.radar=!0,u.armor=.3,u.hpMax=u.hp=u.hpShow=150,N(),Lt=!0),O.get("haitac")==="1"&&(y=3,P=1,A=70,Ci(1,320)),O.get("trum")==="1"&&(y=4,$e(420))}function Ug(){y<4.5||(w=!0,o.over=!1,wt(5))}return{me:u,foes:St,fx:g,vp:Ht,update:ol,start:Ng,endless:Ug,mode:()=>L,radar(M,O,D,V){Ht.radar(M,O,D,V,u.radar);for(const ot of St){if(ot.dead||ot.hid)continue;let[st,Et]=O(ot.pos.x,ot.pos.z);const kt=Math.hypot(st-D,Et-D)>D-6;if(kt){if(!u.radar&&ot.type!=="me")continue;const Ve=Math.atan2(Et-D,st-D);st=D+Math.cos(Ve)*(D-6),Et=D+Math.sin(Ve)*(D-6)}const[Dt,ue]=O(ot.pos.x+Math.cos(ot.head)*10,ot.pos.z-Math.sin(ot.head)*10),Ce=Math.atan2(ue-Et,Dt-st),He=ot.type==="me"?7:5;M.save(),M.translate(st,Et),M.rotate(Ce),M.fillStyle="#ff3b30",M.shadowColor="#ff3b30",M.shadowBlur=8,M.globalAlpha=kt?.7:1,M.beginPath(),M.moveTo(He,0),M.lineTo(-He*.7,He*.65),M.lineTo(-He*.7,-He*.65),M.closePath(),M.fill(),M.restore()}},map(M,O){Ht.map(M,O),M.font="700 12px -apple-system,Segoe UI,Roboto,Arial",M.textAlign="center";for(const D of St){if(D.dead||D.hid)continue;const[V,ot]=O(D.pos.x,D.pos.z);M.fillStyle=D.passive?"#ff9f1a":"#ff3b30",M.beginPath(),M.moveTo(V,ot-7),M.lineTo(V+6,ot+5),M.lineTo(V-6,ot+5),M.fill(),M.fillText(D.ten,V,ot-11)}for(const D of jo.list){const[V,ot]=O(D.pos.x,D.pos.z);M.fillStyle="#4fb3ff",M.beginPath(),M.arc(V,ot,4,0,7),M.fill()}},obj(){if(!o.started)return"";const M=St.filter(O=>!O.dead&&!O.passive).length;return L==="votan"?`Đợt <b>${P}</b> · ${"♥".repeat(Math.max(0,z))}${T?` · <b>Tàu mẹ ${Math.round(100*T.hp/T.hpMax)} %</b>`:M?` · Hải tặc <b>${M}</b>`:""}`:T?` · <b>Tàu mẹ ${Math.round(100*T.hp/T.hpMax)} %</b>`:M?` · Hải tặc <b>${M}</b>`:""},kh:Eo,esc:jo,seize:(M,O,D)=>Eo.seize(M,O,D),spawnFoe:wn,bienBan:()=>({log:Eo.log.slice(),khongChe:(u.khongChe||[]).slice(),chim:u.kills,mode:L,dot:P}),endStats:()=>`<div class="stat"><i>Hải tặc bị đánh chìm</i><b>${u.kills}</b></div><div class="stat"><i>Vật phẩm đã vớt</i><b>${u.picked}</b></div>`,aoHide:()=>[...g.objects,...Ht.objects(),...To.map(M=>M.m),...$t.map(M=>M.m),...ie.map(M=>M.m)],snap:()=>({chap:y,hp:Math.round(u.hp),hpMax:u.hpMax,armor:u.armor,fire:u.fire,spd:u.spd,lai:u.lai,burning:u.burning>0,dead:u.dead,wp:{...u.wp},ammo:u.ammo,missiles:u.missiles,items:{...u.items},kills:u.kills,picked:u.picked,foes:St.filter(M=>!M.dead).map(M=>[M.type,Math.round(M.d),Math.round(M.hp)]),crates:Ht.crates.filter(M=>!M.picked).map(M=>[M.id,Math.round(Math.hypot(M.root.position.x-s.pos.x,M.root.position.z-s.pos.z))])})}}const TS={caheo:["🐬","Bạn đồng hành của vịnh","Đàn cá heo chạy theo mũi tàu"],buom:["⛵","Cánh buồm nâu","Gặp thuyền buồm truyền thống trên vịnh"],dulich:["📣","Thân thiện với du khách","Kéo còi chào tàu du lịch"],phaohoa:["🎆","Bình yên cho vịnh","Đánh chìm tàu mẹ Hắc Long"],gachoi:["🐓","Qua Hòn Gà Chọi","Đi ngang biểu tượng của vịnh Hạ Long"],diet10:["⚓","Lá chắn vùng biển","Đánh chìm 10 tàu hải tặc"]},M0="tuantravinh.thanhtich";function ES(i){const{scene:t,boat:e,ship:n,game:s,CD:o}=i,r=(et,wt)=>i.waveH(et,wt),a=Math.random,l=i.QS.get("batngo");let c=0;const h=()=>{const et=i.getAudio();return et&&i.soundOn()?et:null};function d(et,wt,Xt,St="sine",qt=.06,oe=0,le=0){const Jt=h();if(!Jt)return;const pe=Jt.ctx,ge=pe.currentTime+oe,Ue=pe.createOscillator(),ve=pe.createGain();if(Ue.type=St,Ue.frequency.setValueAtTime(et,ge),wt!==et&&Ue.frequency.exponentialRampToValueAtTime(wt,ge+Xt),le){const tn=pe.createOscillator(),Sn=pe.createGain();tn.frequency.value=5.5,Sn.gain.value=le,tn.connect(Sn).connect(Ue.frequency),tn.start(ge),tn.stop(ge+Xt+.05)}ve.gain.setValueAtTime(1e-4,ge),ve.gain.exponentialRampToValueAtTime(qt,ge+Math.min(.06,Xt*.3)),ve.gain.exponentialRampToValueAtTime(1e-4,ge+Xt),Ue.connect(ve).connect(pe.destination),Ue.start(ge),Ue.stop(ge+Xt+.05)}function f(et,wt,Xt,St,qt=0,oe=.8,le=.005){const Jt=h();if(!Jt)return;const pe=Jt.ctx,ge=pe.currentTime+qt,Ue=pe.createBufferSource();Ue.buffer=Jt.buf,Ue.loop=!0;const ve=pe.createBiquadFilter();ve.type=wt,ve.frequency.value=Xt,ve.Q.value=oe;const tn=pe.createGain();tn.gain.setValueAtTime(1e-4,ge),tn.gain.exponentialRampToValueAtTime(St,ge+le),tn.gain.exponentialRampToValueAtTime(1e-4,ge+et),Ue.connect(ve).connect(tn).connect(pe.destination),Ue.start(ge,a()*1.5),Ue.stop(ge+et+.05)}const m=(et,wt,Xt=400)=>Math.max(.12,Math.min(1,1-Math.hypot(et-n.pos.x,wt-n.pos.z)/Xt)),p=(et,wt,Xt)=>(wt.position.y=Xt,et.add(wt),wt),x=(et,wt,Xt)=>i.towers.every(St=>Math.hypot(et-St.grp.position.x-St.ox,wt-St.grp.position.z-St.oz)>St.R+Xt);let v={};try{v=JSON.parse(localStorage.getItem(M0)||"{}")}catch{v={}}const g=document.createElement("div");g.id="bnBadge",g.innerHTML="<i></i><div><em>Thành tích mới</em><b></b><span></span></div>",document.body.appendChild(g);const u=[];let _=0,y=!1;function P(et){if(!(v[et]&&l!==et)){v[et]=Date.now();try{localStorage.setItem(M0,JSON.stringify(v))}catch{}u.push(et)}}function A(et){const[wt,Xt,St]=TS[et];g.querySelector("i").textContent=wt,g.querySelector("b").textContent=Xt,g.querySelector("span").textContent=St,g.classList.remove("in"),g.offsetWidth,g.classList.add("in"),y=!0,_=0,[784,988,1175,1568].forEach((qt,oe)=>d(qt,qt,.5,"triangle",.05,oe*.09))}const w=5e3,T=new Float32Array(w*3),S=new Float32Array(w*3),b=new Float32Array(w),L=new Float32Array(w),z=new Float32Array(w*3),W=new Float32Array(w),Y=new Float32Array(w),G=new Float32Array(w),F=new Float32Array(w);let $=0;const I=new Je;I.setAttribute("position",new Oe(T,3).setUsage(Jn)),I.setAttribute("aCol",new Oe(S,3).setUsage(Jn)),I.setAttribute("aA",new Oe(b,1).setUsage(Jn)),I.setAttribute("aS",new Oe(L,1).setUsage(Jn));const q=new on({uniforms:{uScale:{value:400}},transparent:!0,depthWrite:!1,fog:!1,vertexShader:`attribute vec3 aCol; attribute float aA, aS; uniform float uScale; varying vec3 vC; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aS * uScale / max(-mv.z, 1.), 0., 48.); vC = aCol; vA = aA; }`,fragmentShader:`varying vec3 vC; varying float vA;
      void main(){ vec2 q = gl_PointCoord - .5; float d2 = dot(q, q) * 4.; float a = exp(-d2 * 3.) * vA; if (a < .01) discard;
        gl_FragColor = vec4(vC * (1. + 2.5 * exp(-d2 * 14.)), a); }`}),H=new jr(I,q);H.frustumCulled=!1,H.renderOrder=4,t.add(H);function X(et,wt,Xt,St,qt,oe,le,Jt,pe,ge=.985,Ue=6){const ve=$;$=($+1)%w,T[ve*3]=et,T[ve*3+1]=wt,T[ve*3+2]=Xt,z[ve*3]=St,z[ve*3+1]=qt,z[ve*3+2]=oe,W[ve]=0,Y[ve]=le,L[ve]=Jt,S[ve*3]=pe.r,S[ve*3+1]=pe.g,S[ve*3+2]=pe.b,G[ve]=ge,F[ve]=Ue}function Z(et){for(let wt=0;wt<w;wt++){if(W[wt]>=Y[wt]){b[wt]=0;continue}W[wt]+=et;const Xt=W[wt]/Y[wt],St=Math.pow(G[wt],et*60);z[wt*3]*=St,z[wt*3+1]=z[wt*3+1]*St-F[wt]*et,z[wt*3+2]*=St,T[wt*3]+=z[wt*3]*et,T[wt*3+1]+=z[wt*3+1]*et,T[wt*3+2]+=z[wt*3+2]*et,b[wt]=(1-Xt)*(Xt>.6?.65+.35*Math.sin(W[wt]*38+wt):1)}I.attributes.position.needsUpdate=I.attributes.aA.needsUpdate=I.attributes.aS.needsUpdate=I.attributes.aCol.needsUpdate=!0,q.uniforms.uScale.value=i.renderer.domElement.height/(2*Math.tan(zi.degToRad(i.camera.fov/2)))}function B(){const et=new fn(1,28,16),wt=et.attributes.position,Xt=[],St=new Ft(5664906),qt=new Ft(13489886),oe=new Ft;for(let le=0;le<wt.count;le++){let Jt=wt.getX(le),pe=wt.getY(le),ge=wt.getZ(le);const Ue=Jt<0?1-.8*Math.pow(-Jt,1.25):1-.3*Jt*Jt;let ve=1.2;Jt>.8&&(ve=1.2+(Jt-.8)*.9,pe*=.6,ge*=.6),pe*=.36*Ue,ge*=.32*Ue,Jt*=ve,wt.setXYZ(le,Jt,pe+(Jt>.85?-.05:0),ge),oe.copy(qt).lerp(St,zi.smoothstep(pe,-.12,.06)),Xt.push(oe.r,oe.g,oe.b)}return et.setAttribute("color",new be(Xt,3)),et.computeVertexNormals(),et}const k=new Ct({vertexColors:!0,roughness:.22,metalness:.05,emissive:1713712,emissiveIntensity:.4}),Q=new Ct({color:6980246,roughness:.3,side:bn}),ct=B(),j=new Gs;j.moveTo(-.28,0),j.quadraticCurveTo(-.2,.32,-.42,.46),j.quadraticCurveTo(.02,.2,.2,0),j.lineTo(-.28,0);const K=new Br(j,{depth:.05,bevelEnabled:!1});K.translate(0,0,-.025);const bt=new Gs;bt.moveTo(0,0),bt.quadraticCurveTo(-.25,.42,-.42,.5),bt.quadraticCurveTo(-.22,.1,-.3,0),bt.quadraticCurveTo(-.22,-.1,-.42,-.5),bt.quadraticCurveTo(-.25,-.42,0,0);const Tt=new Xa(bt);Tt.rotateX(Math.PI/2);const Wt=[];for(let et=0;et<6;et++){const wt=new me,Xt=new ht(ct,k);wt.add(Xt);const St=new ht(K,Q);St.position.set(-.05,.28,0),wt.add(St);const qt=new ht(Tt,Q);qt.position.set(-1.12,0,0),wt.add(qt);for(const le of[-1,1]){const Jt=new ht(K,Q);Jt.scale.setScalar(.55),Jt.position.set(.35,-.16,.2*le),Jt.rotation.set(le*1.2,0,-.5),wt.add(Jt)}wt.traverse(le=>{le.isMesh&&(le.castShadow=!0)});const oe=.95+a()*.3;wt.scale.setScalar(oe*2.3),wt.visible=!1,t.add(wt),Wt.push({g:wt,fl:qt,side:et%2?1:-1,ahead:4+et*4.2+a()*2,lat:9+a()*6,per:2.3,ph:et%3*.22+a()*.1,H:4+a()*1.5,wasUp:!1})}const Mt={on:!1,t:0,life:26,next:75+a()*40};function nt(){Mt.on=!0,Mt.t=0;for(const et of Wt)et.g.visible=!0;i.toast("Cá heo! Cả đàn đang nhảy theo mũi tàu.","good"),P("caheo"),d(2600,4200,.2,"sine",.025),d(3e3,4800,.18,"sine",.02,.3)}function R(et){if(!Mt.on){Mt.next-=et,Mt.next<0&&s.started&&!s.over&&n.v>6&&!o.foes.some(Jt=>!Jt.dead&&Jt.d<450)&&x(n.pos.x+i.fwd.x*40,n.pos.z+i.fwd.z*40,40)&&(nt(),Mt.next=220+a()*120);return}Mt.t+=et;const wt=i.fwd.x,Xt=i.fwd.z,St=Xt,qt=-wt,oe=Math.min(1,Mt.t/3),le=Math.max(0,(Mt.t-(Mt.life-4))/4);for(const Jt of Wt){const pe=(c+Jt.ph)%Jt.per/Jt.per,ge=pe<.55&&le<.5,Ue=pe/.55,ve=Jt.side*(Jt.lat+(1-oe)*30+le*40),tn=Jt.ahead+Math.sin(c*.7+Jt.ph)*1.5,Sn=n.pos.x+wt*tn+St*ve,Dn=n.pos.z+Xt*tn+qt*ve,Be=r(Sn,Dn),an=ge?Be+Jt.H*Math.sin(Math.PI*Ue)-.2:Be-.9-le*3;if(Jt.g.position.set(Sn,an,Dn),Jt.g.rotation.set(0,n.head+Jt.side*.55+Math.sin(c*1.3+Jt.ph)*.06,ge?Math.cos(Math.PI*Ue)*.7:0,"YXZ"),Jt.fl.rotation.z=Math.sin(c*9+Jt.ph)*.25,ge!==Jt.wasUp){Jt.wasUp=ge;for(let Cn=0;Cn<22;Cn++)i.emitW(Sn+(a()-.5)*1.6,Be,Dn+(a()-.5)*1.6,(a()-.5)*3+wt*n.v,3+a()*4,(a()-.5)*3+Xt*n.v,1+a()*.6,.8+a()*.7);a()<.6&&f(.35,"bandpass",1300+a()*500,.1*m(Sn,Dn,150),0,.7),ge&&a()<.25&&d(2400+a()*600,4200,.16,"sine",.02)}}if(Mt.t>Mt.life){Mt.on=!1;for(const Jt of Wt)Jt.g.visible=!1}}function ft(){const et=new me,wt=new Ct({color:4860953,roughness:.85}),Xt=new Ct({color:2299405,roughness:.9}),St=new Gs;St.moveTo(-11,2.9),St.quadraticCurveTo(-10,.2,-7,-1.1),St.lineTo(8,-1.1),St.quadraticCurveTo(10.6,-.4,11.4,2.2),St.lineTo(10,1.2),St.quadraticCurveTo(0,.8,-9.6,1.7),St.lineTo(-11,2.9);const qt=new Br(St,{depth:5.4,bevelEnabled:!0,bevelSize:.2,bevelThickness:.2,bevelSegments:2,steps:1,curveSegments:10});qt.translate(0,0,-2.7);const oe=qt.attributes.position;for(let Be=0;Be<oe.count;Be++){const an=oe.getX(Be);oe.setZ(Be,oe.getZ(Be)*(1-.62*Math.pow(Math.min(1,Math.abs(an)/11.4),2.2)))}qt.computeVertexNormals();const le=new ht(qt,wt);et.add(le);const Jt=new ht(new ze(5,1.7,3.4),Xt);Jt.position.set(-6.2,2.2,0),et.add(Jt);const pe=new ht(new rn(1.9,1.9,5.4,12,1,!1,0,Math.PI),new Ct({color:8084018,roughness:.95}));pe.rotation.z=Math.PI/2,pe.scale.set(.45,1,1),pe.position.set(-6.2,3.05,0),et.add(pe);const ge=new Ct({color:10175522,roughness:.92,side:bn,emissive:5904904,emissiveIntensity:.35}),Ue=new Ct({color:2824976,roughness:.9}),ve=[];for(const[Be,an,Cn]of[[2,15,8.4],[7.4,11.5,6.2],[-4.2,9.5,5.2]]){const Ps=new ht(new rn(.11,.16,an+2,8),Ue);Ps.position.set(Be,1+(an+2)/2,0),et.add(Ps);const ii=new Gs;ii.moveTo(0,0),ii.lineTo(Cn*.95,0),ii.quadraticCurveTo(Cn*1.12,an*.45,Cn*.88,an*.85),ii.lineTo(Cn*.42,an),ii.lineTo(0,an*.92),ii.lineTo(0,0);const U=new Xa(ii,12);U.translate(-Cn*.72,0,0);const it=new me;it.position.set(Be,2.2,0),et.add(it);const xt=new ht(U,ge);it.add(xt);for(let gt=0;gt<=6;gt++){const rt=an*gt/6.6,Vt=Cn*(gt<4?1:1-(gt-3)*.17),$t=new ht(new ze(Vt,.09,.09),Ue);$t.position.set(-Cn*.72+Vt/2,rt,.06),it.add($t)}it.rotation.y=.32,ve.push(it)}const tn=new me;tn.position.set(-9.4,2.4,.6),et.add(tn),p(tn,new ht(new li(.22,.6,4,8),new Ct({color:3885658,roughness:.9})),.5);const Sn=new ht(new bo(.5,.32,16),new Ct({color:14205066,roughness:.8}));Sn.position.y=1.18,tn.add(Sn);const Dn=new ht(new fn(.28,12,8),new Ct({color:16726554,emissive:16723984,emissiveIntensity:2.2}));return Dn.position.set(-10.6,3.7,0),et.add(Dn),et.traverse(Be=>{Be.isMesh&&(Be.castShadow=!0,Be.receiveShadow=!0)}),et.visible=!1,t.add(et),{g:et,sails:ve}}const at=ft(),lt={on:!1,x:0,z:0,h:0,v:2.6,met:!1,next:50+a()*30};function dt(et=300,wt=!1){for(let Xt=0;Xt<8;Xt++){const St=a()<.5?1:-1,qt=n.head+St*(.14+a()*.18),oe=n.pos.x+Math.cos(qt)*et,le=n.pos.z-Math.sin(qt)*et,Jt=n.head-St*Math.PI/2;if([0,60,120,180].every(ge=>x(oe+Math.cos(Jt)*ge,le-Math.sin(Jt)*ge,25))||wt)return Object.assign(lt,{on:!0,x:oe,z:le,h:Jt,met:!1}),at.g.visible=!0,!0}return!1}function Ut(et){if(!lt.on){lt.next-=et;const St=i.buoi(),qt=St==="chieu"||St==="hoanghon"||St==="binhminh";lt.next<0&&s.started&&((qt||a()<.3)&&dt()?lt.next=320+a()*120:lt.next=40);return}lt.x+=Math.cos(lt.h)*lt.v*et,lt.z-=Math.sin(lt.h)*lt.v*et;const wt=r(lt.x,lt.z);at.g.position.set(lt.x,wt-.15,lt.z),at.g.rotation.set(Math.sin(c*.8)*.035,lt.h,Math.sin(c*.6+1)*.025,"YXZ"),at.sails.forEach((St,qt)=>{St.rotation.y=.32+Math.sin(c*.5+qt)*.04});const Xt=Math.hypot(lt.x-n.pos.x,lt.z-n.pos.z);if(!lt.met&&Xt<140){lt.met=!0,i.toast("Thuyền buồm nâu trôi ngang — dáng xưa của vịnh Hạ Long.","info"),P("buom");const St=[[587,.5],[659,.35],[784,.7],[880,.4],[784,.4],[659,.6],[587,.9],[523,.5],[587,1.2]];let qt=.1;for(const[oe,le]of St)d(oe,oe,le*1.1,"sine",.055,qt,7),f(le,"highpass",5e3,.006,qt,.5,.05),qt+=le}Xt>1100&&(lt.on=!1,at.g.visible=!1)}function _t(){const et=new me,wt=new Ct({color:15920870,roughness:.5}),Xt=new Ct({color:2047339,roughness:.5}),St=new Ct({color:1384492,roughness:.15,metalness:.6}),qt=new Ct({color:9329457,roughness:.75}),oe=new ht(new ze(24,2.2,6.4),wt);oe.position.y=.4,et.add(oe);const le=new ht(new rn(3.2,3.2,2.2,3,1),wt);le.rotation.y=Math.PI/6,le.scale.set(1.3,1,1),le.position.set(12,.4,0),et.add(le);const Jt=new ht(new ze(24.2,.35,6.5),Xt);Jt.position.y=.1,et.add(Jt);const pe=new ht(new ze(18,2.4,5.6),wt);pe.position.set(-1.5,2.7,0),et.add(pe);const ge=new ht(new ze(18.1,1,5.7),St);ge.position.set(-1.5,2.9,0),et.add(ge);const Ue=new ht(new ze(18.6,.2,6),qt);Ue.position.set(-1.5,4,0),et.add(Ue);const ve=new ht(new ze(12,.18,6.1),new Ct({color:12010284,roughness:.7}));ve.position.set(-4,6.6,0),et.add(ve);for(const Be of[-9.6,-4,1.6])for(const an of[-2.8,2.8]){const Cn=new ht(new rn(.07,.07,2.5,6),qt);Cn.position.set(Be,5.3,an),et.add(Cn)}for(const Be of[-3,3]){const an=new ht(new ze(18.6,.06,.06),wt);an.position.set(-1.5,4.9,Be),et.add(an)}const tn=[16734810,16763210,5227511,8315018,16777215,16747224,16752704],Sn=new Ct({color:14726284,roughness:.8}),Dn=[];for(let Be=0;Be<12;Be++){const an=new me,Cn=Be%2?1:-1;an.position.set(-9.5+(Be>>1)*3.1+a()*.6,4.1,Cn*(2.3+a()*.3)),et.add(an);const Ps=new Ct({color:tn[Be%tn.length],roughness:.8});p(an,new ht(new li(.22,.55,4,8),Ps),.55),p(an,new ht(new fn(.17,10,8),Sn),1.2);const ii=new me;ii.position.set(0,.95,Cn*.24),an.add(ii),p(ii,new ht(new ze(.09,.62,.09),Sn),.3),Dn.push({p:an,arm:ii,ph:a()*6,side:Cn})}return et.traverse(Be=>{Be.isMesh&&(Be.castShadow=!0,Be.receiveShadow=!0)}),et.visible=!1,t.add(et),{g:et,people:Dn}}const N=_t(),E={on:!1,x:0,z:0,h:0,v:4,honked:!1,cheer:0,next:120+a()*60,seen:!1};function tt(et=320,wt=!1){for(let Xt=0;Xt<8;Xt++){const qt=Math.sin(n.head),oe=Math.cos(n.head),le=1*(30+a()*14),Jt=n.pos.x+i.fwd.x*et-qt*le,pe=n.pos.z+i.fwd.z*et-oe*le,ge=n.head+Math.PI;if([0,100,200,300].every(ve=>x(Jt+Math.cos(ge)*ve,pe-Math.sin(ge)*ve,30))||wt)return Object.assign(E,{on:!0,x:Jt,z:pe,h:ge,honked:!1,cheer:0,seen:!1}),N.g.visible=!0,!0}return!1}function pt(){for(let et=0;et<5;et++)f(1.6+a(),"bandpass",700+a()*900,.07,et*.22,1.2,.25);for(let et=0;et<7;et++){const wt=420+a()*300;d(wt,wt*1.8,.45,"triangle",.025,.1+a()*1.4,12)}for(let et=0;et<34;et++)f(.05,"highpass",1800+a()*1500,.08,.15+a()*2.2,.6,.002)}function mt(et){if(!E.on){E.next-=et,E.next<0&&s.started&&!s.over&&!o.foes.some(qt=>!qt.dead&&qt.d<500)&&(tt()?E.next=300+a()*120:E.next=30);return}E.x+=Math.cos(E.h)*E.v*et,E.z-=Math.sin(E.h)*E.v*et;const wt=r(E.x,E.z),Xt=Math.hypot(E.x-n.pos.x,E.z-n.pos.z);N.g.position.set(E.x,wt-.3,E.z),N.g.rotation.set(Math.sin(c*.7)*.02,E.h,Math.sin(c*.5)*.015,"YXZ"),E.cheer=Math.max(0,E.cheer-et);const St=E.cheer>0;for(const qt of N.people)qt.arm.rotation.x=qt.side*(Xt<220||St?.35+Math.sin(c*(St?14:6)+qt.ph)*.45:2.9),qt.p.position.y=4.1+(St?Math.abs(Math.sin(c*9+qt.ph))*.35:0);if(St&&a()<et*30){const qt=[16730698,16766282,5227511,8315018,16747224].map(oe=>new Ft(oe));for(let oe=0;oe<6;oe++)X(E.x+(a()-.5)*14,wt+5.5,E.z+(a()-.5)*5,(a()-.5)*4,5+a()*4,(a()-.5)*4,2.6,.32,qt[oe%5],.95,3.5)}Xt>1200&&(E.on=!1,N.g.visible=!1)}function vt(){!E.on||E.honked||Math.hypot(E.x-n.pos.x,E.z-n.pos.z)>170||(E.honked=!0,E.cheer=5,setTimeout(pt,500),s.score+=100,o.me.items.rep+=1,i.toast("Du khách hò reo chào tàu Hải quan! +100 điểm, +1 bộ sửa chữa","good"),P("dulich"))}const Nt=new me;Nt.position.set(-9.3,1.45,0),Nt.visible=!1,e.add(Nt);const Pt=new ht(new rn(.06,.08,8,8),new Ct({color:14278114,metalness:.7,roughness:.3}));Pt.position.y=4,Nt.add(Pt);const zt=new ai(3.6,2.4,24,10);zt.translate(-1.8,-1.2,0);const ae=zt.attributes.position.array.slice(),It=(()=>{const et=document.createElement("canvas");et.width=360,et.height=240;const wt=et.getContext("2d");wt.fillStyle="#da251d",wt.fillRect(0,0,360,240),wt.fillStyle="#ffde00",wt.beginPath();for(let St=0;St<10;St++){const qt=-Math.PI/2+St*Math.PI/5,oe=St%2?31:80;wt.lineTo(180+Math.cos(qt)*oe,126+Math.sin(qt)*oe)}wt.fill();const Xt=new mn(et);return Xt.colorSpace=ke,Xt})(),Ht=new ht(zt,new Ct({map:It,side:bn,roughness:.65,emissive:16777215,emissiveMap:It,emissiveIntensity:.25}));Ht.castShadow=!0,Nt.add(Ht);const Bt={on:!1,t:0,next:0,rockets:[],flagT:0,n:0};let ne=null,te={phaohoa:!1};const _e=[16726832,16766282,16777215,16738874,16770688].map(et=>new Ft(et).multiplyScalar(1.6));function ye(){Bt.on=!0,Bt.t=0,Bt.next=0,Bt.n=0,Nt.visible=!0,Bt.flagT=0,i.toast("Pháo hoa rực sáng trên vịnh — cờ đỏ sao vàng tung bay!","good"),P("phaohoa")}const Pe=new C;function J(){const et=i.camera,wt=et.getWorldDirection(Pe),Xt=Math.atan2(-wt.z,wt.x)+(a()-.5)*.38,St=120+a()*100,qt=et.position.x+Math.cos(Xt)*St,oe=et.position.z-Math.sin(Xt)*St;Bt.rockets.push({x:qt,y:2,z:oe,vy:30+a()*9,t:0,burst:1.15+a()*.4,col:_e[a()*_e.length|0],col2:_e[a()*_e.length|0]}),d(500,1500,1.1,"sine",.018*m(qt,oe,300))}function Gt(et){const wt=i.isMobile?140:220,Xt=20+a()*8,St=a()<.3;for(let le=0;le<wt;le++){let Jt,pe,ge;if(St){const ve=le/wt*Math.PI*2;Jt=Math.cos(ve),pe=Math.sin(ve)*.3,ge=Math.sin(ve)}else{const ve=a()*2-1,tn=a()*Math.PI*2,Sn=Math.sqrt(1-ve*ve);Jt=Sn*Math.cos(tn),pe=ve,ge=Sn*Math.sin(tn)}const Ue=Xt*(.85+a()*.3);X(et.x,et.y,et.z,Jt*Ue,pe*Ue,ge*Ue,1.8+a()*.9,1.5,le%3?et.col:et.col2,.955,7)}const qt=Math.hypot(et.x-n.pos.x,et.z-n.pos.z)/340,oe=m(et.x,et.z,500);f(1.4,"lowpass",260,.32*oe,qt,.7,.01);for(let le=0;le<14;le++)f(.03,"highpass",4500,.05*oe,qt+.4+a()*1.2,.5,.002)}function yt(et){if(ne)ne.dead&&!te.phaohoa&&(te.phaohoa=!0,setTimeout(ye,1800));else{const Xt=o.foes.find(St=>St.type==="me"&&!St.dead);Xt&&(ne=Xt)}if(Nt.visible){Bt.flagT+=et;const Xt=Math.min(1,Bt.flagT/3.2),St=Xt*Xt*(3-2*Xt);Ht.position.y=2.6+St*5.3;const qt=zt.attributes.position,oe=.6+Math.min(1,Math.abs(n.v)/12);for(let le=0;le<qt.count;le++){const Jt=ae[le*3],pe=ae[le*3+1],ge=-Jt;qt.setZ(le,Math.sin(ge*1.9-c*7.5*oe)*.2*ge*.5+Math.sin(ge*3.1-c*11+pe)*.05*ge),qt.setY(le,pe-ge*ge*.012)}qt.needsUpdate=!0,zt.computeVertexNormals()}if(!Bt.on)return;Bt.t+=et,Bt.next-=et;const wt=l==="phaohoa"?60:20;Bt.next<0&&Bt.t<wt&&(J(),a()<.4&&J(),Bt.next=.45+a()*.6);for(let Xt=Bt.rockets.length-1;Xt>=0;Xt--){const St=Bt.rockets[Xt];St.t+=et,St.vy-=9*et,St.y+=St.vy*et,X(St.x+(a()-.5)*.3,St.y,St.z+(a()-.5)*.3,0,-2,0,.5,.7,_e[1],.95,2),St.t>St.burst&&(Gt(St),Bt.rockets.splice(Xt,1))}Bt.t>wt+3&&!Bt.rockets.length&&(Bt.on=!1)}function Lt(){s.started&&(i.gaChoi&&!v.gachoi&&Math.hypot(n.pos.x-i.gaChoi.position.x,n.pos.z-i.gaChoi.position.z)<250&&P("gachoi"),!v.diet10&&o.me.kills>=10&&P("diet10"))}function Kt(et){et==="caheo"?nt():et==="buom"?(dt(110,!0),lt.v=3.2):et==="dulich"?tt(150,!0):et==="phaohoa"&&ye()}let Yt=!l;return{onHorn:vt,trigger:Kt,snap:()=>({test:l,caheo:Mt.on,buom:lt.on,dulich:E.on,phaohoa:Bt.on,co:Nt.visible,huyhieu:y?g.querySelector("b").textContent:"",chao:E.honked,tauDL:E.on?[Math.round(E.x-n.pos.x),Math.round(E.z-n.pos.z),N.g.visible]:null,ca:Wt[0].g.visible?Wt.map(et=>[Math.round(et.g.position.x-n.pos.x),Math.round(et.g.position.y*10)/10,Math.round(et.g.position.z-n.pos.z)]).slice(0,2):[]}),update(et,wt){c=wt,!Yt&&s.started&&c>1.5&&(Yt=!0,Kt(l)),R(et),Ut(et),mt(et),yt(et),Lt(),Z(et),!y&&u.length&&A(u.shift()),y&&(_+=et,_>(l?12:3.4)&&(g.classList.remove("in"),y=!1))}}}const Yl=[[0,.8],[.035,.58],[.09,.66],[.2,.93],[.33,1],[.46,.9],[.58,.7],[.68,.57],[.76,.6],[.84,.63],[.91,.53],[.96,.36],[.99,.14],[1,0]],AS=i=>{for(let t=1;t<Yl.length;t++)if(i<=Yl[t][0]){const[e,n]=Yl[t-1],[s,o]=Yl[t],r=(i-e)/(s-e),a=r*r*(3-2*r);return n+(o-n)*a}return 0};function RS(i){const{ROCK_MAT:t,TREE_GEO:e,TREE_MAT:n,fbm3:s,hash3:o,smooth:r,isMobile:a}=i,l=new me;function c(f,m,p,x){const v=a?56:104,g=a?50:96,u=new rn(1,1,1,v,g,!1);u.translate(0,.5,0);const _=u.attributes.position,y=new Float32Array(_.count);for(let $=0;$<_.count;$++){const I=_.getX($),q=Math.min(1,Math.max(0,_.getY($))),H=_.getZ($),X=Math.atan2(H,I),Z=Math.cos(X),B=Math.sin(X),k=Math.hypot(I,H),Q=s(Z*1.7+p,q*3,B*1.7)-.47,ct=1-Math.abs(2*s(Z*8+p,q*1.6,B*8)-1),j=s(Z*6+p,q*14,B*6)-.47;let K=AS(q);K+=.46*Math.exp(-Math.pow((q-.83)/.032,2))*Math.pow(Math.max(0,Z),10),K+=.1*Math.exp(-Math.pow((q-.3)/.12,2))*Math.max(0,Z),K+=.2*Math.exp(-Math.pow((q-.6)/.08,2))*Math.pow(Math.max(0,-Z),3),K+=.06*r(.9,.97,q)*(1-r(.97,1,q))*Math.abs(Math.sin(Z*9))*(1-Math.abs(B));const bt=1-.16*Math.exp(-Math.pow((q-.03)/.025,2)),Tt=Math.max(0,K*bt*(1+Q*.32+(ct-.7)*.2+j*.09))*k,Wt=x*Math.pow(r(.3,1,q),1.25);_.setXYZ($,(Z*Tt+Wt)*m,q*f*(1+.04*Q),B*Tt*.74*m),y[$]=q}u.computeVertexNormals();const P=u.attributes.normal,A=[],w=[],T=new Ft(14866104),S=new Ft(10392186),b=new Ft(4012593),L=new Ft(4871732),z=new Ft(6064694),W=new Ft(2837023);for(let $=0;$<_.count;$++){const I=_.getX($),q=y[$],H=_.getZ($),X=T.clone().lerp(S,s(I*.4,q*9+p,H*.4)*.95);q<.07&&X.lerp(q<.025?L:b,1-q/.07);const Z=zi.clamp((P.getY($)-.3)*2.4+(s(I*.35+p,q*5,H*.35)-.5)*3,0,1)*r(.5,.7,q);X.lerp(z.clone().lerp(W,s(I*.5,q*7,H*.5+p)),Z*.9),A.push(X.r,X.g,X.b),Z>.45&&o(I*3.1+p,q*41,H*2.7)<.08&&w.push($)}u.setAttribute("color",new be(A,3));const Y=new ht(u,t);Y.castShadow=Y.receiveShadow=!0;const G=new me;G.add(Y);const F=Math.min(w.length,a?26:48);if(F){const $=new Ms(e,n,F),I=new xe,q=new Ri,H=new C(0,1,0),X=new C,Z=new C,B=new Ft;for(let k=0;k<F;k++){const Q=w[Math.floor(o(k*1.3,p,7.7)*w.length)];X.set(P.getX(Q),P.getY(Q),P.getZ(Q)),q.setFromUnitVectors(H,X.lerp(H,.6).normalize());const ct=.7+Math.pow(o(k,p,2.2),2)*1.3;Z.set(ct*(1+.5*o(k,1,p)),ct*.9,ct*(1+.5*o(k,2,p))),I.compose(new C(_.getX(Q),_.getY(Q)+ct*.3,_.getZ(Q)),q,Z),$.setMatrixAt(k,I),$.setColorAt(k,B.setHex(4024874).lerp(new Ft(1915415),o(k,p,5.5)).lerp(new Ft(8034882),o(p,k,1.1)*.4))}$.castShadow=!0,G.add($)}return G}const h=c(42,8,3.7,.36);h.position.set(0,-1.5,-10.5),h.rotation.y=-Math.PI/2,l.add(h);const d=c(33,6.5,8.3,.36);return d.position.set(0,-1.5,9),d.rotation.y=Math.PI/2,l.add(d),l.userData.model="ga-choi",{grp:l,cols:[{ox:0,oz:-10.5,R:7.4},{ox:0,oz:9,R:6}]}}const CS=[{id:"ham",ten:"Hầm hàng",nghi:"Bạt phủ kín, dây chằng còn mới",thuong:{go:"Lưới, thùng đá, cá tạp",hang:"Vật liệu xây dựng đúng bản khai",toc:"Can nhiên liệu, áo phao"}},{id:"may",ten:"Khoang máy",nghi:"Mùi dầu nồng, vách sau máy bị hàn lại",thuong:"Máy chạy êm, sàn khô ráo"},{id:"cabin",ten:"Ca-bin lái",nghi:"Trần ca-bin có ốc vít mới bắt",thuong:"Hải đồ, bộ đàm, sổ nhật ký hành trình"},{id:"day",ten:"Đáy tàu, két nước",nghi:"Két nước gõ nghe đặc, không có nước",thuong:"Két nước đầy, gõ nghe rỗng"}],PS={go:"Tàu cá vỏ gỗ",hang:"Tàu hàng ven biển",toc:"Xuồng cao tốc"},y0={go:"Hải sản đánh bắt khoảng 1,5 tấn",hang:"Vật liệu xây dựng 12 tấn",toc:"Chở người, không có hàng hoá"},_0=["Mớn nước sâu bất thường so với bản khai","Thiết bị nhận dạng AIS bị tắt","Thuyền viên lúng túng, lời khai không khớp nhau"];function LS(i){const t=document.createElement("div");t.id="ktM",t.className="modal",t.hidden=!0,t.innerHTML='<div class="card kt"><div id="ktBody"></div></div>',document.body.appendChild(t);const e=t.querySelector("#ktBody");let n=null;function s(a){const l=Math.floor(Math.random()*4),c=a.lau?l:-1,h=a.lau&&Math.random()<.5?(l+1+Math.floor(Math.random()*3))%4:!a.lau&&Math.random()<.25?Math.floor(Math.random()*4):-1;n={s:a,noi:c,nhu:h,luot:2,da:new Set,thay:!1,khamThua:0,qs:a.lau?_0[Math.floor(Math.random()*_0.length)]:"Mớn nước, hành trình khớp bản khai"},t.hidden=!1,document.body.classList.add("kt-open"),r()}function o(a){t.hidden=!0,document.body.classList.remove("kt-open");const l=n;n=null,i.onResult(l.s,{kq:a,luot:2-l.luot,khamThua:l.khamThua})}function r(){const a=n,l=a.s,c=l.kind||"go",h=l.name==="không số hiệu"?'<li class="bad">Không có số hiệu, không xuất trình được giấy đăng ký tàu</li>':"<li>Giấy chứng nhận đăng ký tàu: có</li>",d=CS.map((m,p)=>{const x=p===a.noi||p===a.nhu?m.nghi:typeof m.thuong=="string"?m.thuong:m.thuong[c]||m.thuong.go,v=a.da.has(p),g=v&&p===a.noi,u=v?g?`<b class="ok">PHÁT HIỆN: ${l.cargo}</b>`:"<b>Không phát hiện vi phạm</b>":"";return`<button class="ktC${v?" da":""}${g?" trung":""}" data-i="${p}" ${v||a.thay||!a.luot?"disabled":""}><i>${m.ten}</i><span>${x}</span>${u}</button>`}).join("");let f;a.thay?f=`<p class="ktMsg ok">Tìm thấy hàng cất giấu ở lượt ${2-a.luot}! ${2-a.luot===1?"Khám trúng ngay — thưởng thêm 1 kiện tang vật.":""}</p><button class="btn" data-a="thay">Lập biên bản tạm giữ</button>`:!a.luot&&l.lau?f='<p class="ktMsg bad">Hết lượt khám, không tìm thấy hàng cất giấu…</p><button class="btn" data-a="sot">Tiếp tục</button>':f=`<p class="ktMsg">Còn <b>${a.luot}</b> lượt khám. Khám tàu hợp lệ quá kỹ làm chậm hành trình của dân (−4 uy tín mỗi chỗ).</p><button class="btn ghost" data-a="cho">Đủ căn cứ — cho tàu đi tiếp</button>`,e.innerHTML=`<h2>KIỂM TRA TÀU ${l.name==="không số hiệu"?"KHÔNG SỐ HIỆU":l.name}</h2><p class="sub">${PS[c]||"Tàu lạ"} · Tổ kiểm soát lên tàu</p>
      <div class="ktGiay"><h3>Giấy tờ, quan sát</h3><ul>${h}<li>Sổ danh bạ thuyền viên: có</li><li>Bản khai hàng hoá: “${y0[c]||y0.go}”</li><li class="${l.lau?"nghi":""}">${a.qs}</li></ul></div>
      <h3>Chọn chỗ khám</h3><div class="ktGrid">${d}</div>${f}`}return e.addEventListener("click",a=>{const l=a.target.closest("button");if(!l||!n)return;if(l.dataset.i!==void 0){const h=+l.dataset.i;if(n.da.has(h)||!n.luot)return;n.da.add(h),n.luot--,h===n.noi?(n.thay=!0,i.sfx&&i.sfx("nhat",0)):n.s.lau||n.khamThua++,r();return}const c=l.dataset.a;c==="thay"?o("thay"):c==="sot"?o("sot"):c==="cho"&&o(n.s.lau?"lot":"cho-di")}),{open:s,isOpen:()=>!t.hidden}}const pn='"Times New Roman", Times, "Noto Serif", serif';function IS(i){const t=new Map;for(const e of i){const n=e.nguon+"|"+e.id,s=t.get(n)||{pt:e.nguon,hang:(qa[e.id]||{ten:e.id}).ten,n:0,gia:0};s.n++,s.gia+=e.gia,t.set(n,s)}return[...t.values()].sort((e,n)=>(e.pt.startsWith("Tàu")?0:1)-(n.pt.startsWith("Tàu")?0:1))}function jl(i,t,e,n=2){const s=t.split(" "),o=[];let r="";for(const a of s){const l=r?r+" "+a:a;i.measureText(l).width>e&&r?(o.push(r),r=a):r=l}return r&&o.push(r),o.length>n&&(o.length=n,o[n-1]+="…"),o}function DS(i,t){const e=IS(i.log),n=1e3,s=58,o=Math.max(1180,960+e.length*s+(i.khongChe.length?70:0)),r=document.createElement("canvas");r.width=n,r.height=o;const a=r.getContext("2d");a.fillStyle="#fbf8ef",a.fillRect(0,0,n,o);for(let T=0;T<2500;T++)a.fillStyle=`rgba(120,100,60,${(Math.random()*.035).toFixed(3)})`,a.fillRect(Math.random()*n,Math.random()*o,1+Math.random()*3,1+Math.random()*3);a.strokeStyle="rgba(28,62,120,.25)",a.lineWidth=2,a.strokeRect(18,18,n-36,o-36);const l="#1b1b1b",c=(T,S,b,L,z="center",W=l)=>{a.font=L,a.fillStyle=W,a.textAlign=z,a.fillText(T,S,b)};t&&a.drawImage(t,34,50,64,64),c("CHI CỤC HẢI QUAN KHU VỰC VIII",285,78,`400 21px ${pn}`),c("ĐỘI KIỂM SOÁT HẢI QUAN",290,106,`700 21px ${pn}`),a.fillRect(230,116,120,1.5),c("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM",720,78,`700 20px ${pn}`),c("Độc lập - Tự do - Hạnh phúc",720,106,`700 21px ${pn}`),a.fillRect(612,116,216,1.5);const h=new Date;c(`Vịnh Hạ Long, ngày ${String(h.getDate()).padStart(2,"0")} tháng ${String(h.getMonth()+1).padStart(2,"0")} năm ${h.getFullYear()}`,720,160,`italic 400 19px ${pn}`),c("BIÊN BẢN",n/2,232,`700 34px ${pn}`),c("Tạm giữ hàng hoá, phương tiện vi phạm trên vùng biển",n/2,266,`700 21px ${pn}`),c(`Chuyến tuần tra của Tàu HQ 14-01-09 · ${i.mode==="votan"?`chế độ Vô tận, trụ ${i.dot} đợt`:"chế độ Cốt truyện"}`,n/2,296,`italic 400 18px ${pn}`);const d=String(Math.floor(i.secs/60)).padStart(2,"0"),f=String(Math.floor(i.secs%60)).padStart(2,"0");a.font=`400 19px ${pn}`,a.textAlign="left",a.fillStyle=l,jl(a,`Trong ${d} phút ${f} giây tuần tra, tổ kiểm soát trên tàu đã kiểm tra ${i.kiem}/${i.nv} tàu lạ, bắt giữ ${i.batGiu} tàu buôn lậu, khống chế ${i.khongChe.length} tàu vi phạm, đánh chìm ${i.chim} tàu hải tặc và tạm giữ các tang vật sau:`,n-120,3).forEach((T,S)=>a.fillText(T,60,340+S*27));const m=[50,110,400,750,830,950],p=430,x=["STT","Phương tiện / nguồn","Tang vật","Số kiện","Trị giá"];a.fillStyle="rgba(28,62,120,.08)",a.fillRect(m[0],p,m[5]-m[0],44),a.strokeStyle="#333",a.lineWidth=1.2;const v=Math.max(1,e.length),g=p+44+v*s+46;for(const T of m)a.beginPath(),a.moveTo(T,p),a.lineTo(T,g),a.stroke();for(let T=0;T<=v+2;T++){const S=T===0?p:T===v+2?g:p+44+(T-1)*s;a.beginPath(),a.moveTo(m[0],S),a.lineTo(m[5],S),a.stroke()}x.forEach((T,S)=>c(T,(m[S]+m[S+1])/2,p+29,`700 18px ${pn}`));let u=0,_=0;e.length||c("Không có tang vật",n/2,p+44+36,`italic 400 18px ${pn}`),e.forEach((T,S)=>{const b=p+44+S*s;u+=T.n,_+=T.gia,c(String(S+1),(m[0]+m[1])/2,b+36,`400 18px ${pn}`),a.font=`400 17px ${pn}`,a.textAlign="left",a.fillStyle=l;const L=jl(a,T.pt,m[2]-m[1]-16),z=jl(a,T.hang,m[3]-m[2]-16);L.forEach((W,Y)=>a.fillText(W,m[1]+8,b+(L.length>1?25:36)+Y*21)),z.forEach((W,Y)=>a.fillText(W,m[2]+8,b+(z.length>1?25:36)+Y*21)),c(String(T.n),(m[3]+m[4])/2,b+36,`400 18px ${pn}`),c(is(T.gia),m[5]-10,b+36,`400 18px ${pn}`,"right")});const y=p+44+v*s;c("Tổng cộng",(m[1]+m[3])/2,y+30,`700 18px ${pn}`),c(String(u),(m[3]+m[4])/2,y+30,`700 18px ${pn}`),c(is(_),m[5]-10,y+30,`700 18px ${pn}`,"right");let P=g+40;if(i.khongChe.length){a.font=`400 18px ${pn}`,a.textAlign="left",a.fillStyle=l;const T={};i.khongChe.forEach(S=>T[S]=(T[S]||0)+1),jl(a,"Tàu vi phạm bị khống chế: "+Object.entries(T).map(([S,b])=>`${S.toLowerCase()} (${b})`).join("; ")+".",n-120,2).forEach((S,b)=>a.fillText(S,60,P+b*25)),P+=70}c(`Điểm uy tín của tổ tuần tra: ${i.uytin}/100      Tổng điểm: ${i.diem}`,60,P,`700 19px ${pn}`,"left");const A=720,w=P+70;return c("TỔ TRƯỞNG TỔ TUẦN TRA",A,w,`700 20px ${pn}`),c(i.ten||"Thuyền trưởng",A,w+190,`700 21px ${pn}`),NS(a,A-70,w+85),c("ĐẠI DIỆN TÀU HQ 14-01-09",280,w,`700 20px ${pn}`),c("(Đã ký)",280,w+100,`italic 400 18px ${pn}`,"center","#555"),c('Biên bản minh hoạ trong trò chơi "Tuần tra vịnh" — không có giá trị pháp lý · by SirV',n/2,o-40,`italic 400 16px ${pn}`,"center","#777"),r.toDataURL("image/png")}function NS(i,t,e){i.save(),i.translate(t,e),i.rotate(-.18),i.globalAlpha=.8;const n="#c8102e";i.strokeStyle=n,i.fillStyle=n,i.lineWidth=4,i.beginPath(),i.arc(0,0,84,0,7),i.stroke(),i.lineWidth=1.6,i.beginPath(),i.arc(0,0,60,0,7),i.stroke();const s="TUẦN TRA VỊNH ★ ĐỘI KIỂM SOÁT HẢI QUAN ★ ";i.font=`700 15px ${pn}`,i.textAlign="center",i.textBaseline="middle";const o=s.length;for(let r=0;r<o;r++){const a=r/o*Math.PI*2-Math.PI/2;i.save(),i.rotate(a+Math.PI/2),i.fillText(s[r],0,-71),i.restore()}i.beginPath();for(let r=0;r<10;r++){const a=-Math.PI/2+r*Math.PI/5,l=r%2?9:22;i.lineTo(Math.cos(a)*l,-18+Math.sin(a)*l)}i.closePath(),i.fill(),i.font=`900 13px ${pn}`,i.fillText("HOÀN THÀNH",0,14),i.font=`700 11px ${pn}`,i.fillText("NHIỆM VỤ",0,30),i.globalCompositeOperation="destination-out";for(let r=0;r<160;r++)i.globalAlpha=Math.random()*.6,i.fillRect((Math.random()-.5)*180,(Math.random()-.5)*180,2+Math.random()*5,1+Math.random()*3);i.restore()}let tg=null;{const i=new Image;i.onload=()=>tg=i,i.src="./tex/huy-hieu-hq.png"}function Zf(i){let t=document.getElementById("bbM");t||(t=document.createElement("div"),t.id="bbM",t.className="modal",t.hidden=!0,t.innerHTML='<div class="card bb"><img id="bbImg" alt="Biên bản thu giữ"><p class="bbTip">Điện thoại: giữ ngón tay lên ảnh để lưu vào Ảnh.</p><a id="bbSave" class="btn" download="bien-ban-tuan-tra-vinh.png"><button>Lưu ảnh biên bản</button></a><button id="bbClose" class="ghost">Đóng</button></div>',document.body.appendChild(t),t.querySelector("#bbClose").onclick=()=>t.hidden=!0);const e=DS(i,tg);t.querySelector("#bbImg").src=e,t.querySelector("#bbSave").href=e,t.hidden=!1}await Promise.race([Promise.all(['900 40px "Be Vietnam Pro"','800 40px "Be Vietnam Pro"'].map(i=>document.fonts.load(i))),new Promise(i=>setTimeout(i,2500))]).catch(()=>{});const Kn=matchMedia("(pointer: coarse)").matches,we=i=>document.getElementById(i),Rn=new Vy({antialias:!1,powerPreference:"high-performance"});Rn.setPixelRatio(Math.min(devicePixelRatio,2));Rn.setSize(innerWidth,innerHeight);Rn.toneMapping=_f;Rn.toneMappingExposure=.6;Rn.shadowMap.enabled=!0;Rn.shadowMap.type=W0;document.body.prepend(Rn.domElement);const xn=new Am;xn.fog=new Uf(12766678,5e-4);const eg=()=>innerWidth<innerHeight?62:42,Le=new pi(eg(),innerWidth/innerHeight,.3,2e4);Le.position.set(-20,9,25);const Jf=i=>{let t=i;return()=>(t=t*16807%2147483647)/2147483647};let je=Jf(12345);const se=Jf(4242),ri=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},_s=new Gc;_s.scale.setScalar(1e4);xn.add(_s);const Oo=_s.material.uniforms;Oo.mieDirectionalG.value=.8;Oo.skyGain={value:.3};_s.material.fragmentShader=`uniform float skyGain;
`+_s.material.fragmentShader.replace("gl_FragColor = vec4( retColor, 1.0 );","gl_FragColor = vec4( retColor * skyGain, 1.0 );");const us=new Gm(16777215,3);us.castShadow=!0;us.shadow.mapSize.set(Kn?2048:4096,Kn?2048:4096);Object.assign(us.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:200});us.shadow.bias=-3e-4;us.shadow.normalBias=.025;xn.add(us,us.target);const Qf=new V_(12572415,1915460,.4);xn.add(Qf);const US=[[18,52,.11],[38,33,.1],[-12,22,.09],[62,14.5,.08],[4,9.8,.08],[-42,6.6,.07],[82,4.4,.06],[26,3,.05]],ng=US.map(([i,t,e])=>{const n=zi.degToRad(i);return new Ze(Math.cos(n),Math.sin(n),2*Math.PI/t,e)});function Si(i,t,e,n){let s=0;for(const o of ng){const r=o.z,a=o.w*n/r;s+=a*Math.sin(r*(o.x*i+o.y*t)-Math.sqrt(9.8*r)*e)}return s}function zS(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),n=e.createImageData(256,256),s=[];for(let p=0;p<70;p++){let x=Math.round((je()*2-1)*26),v=Math.round((je()*2-1)*26);!x&&!v&&(x=1),s.push([x,v,1/Math.pow(Math.hypot(x,v),1.3),je()*6.283])}const o=new Float32Array(256*256);for(let p=0;p<256;p++)for(let x=0;x<256;x++){let v=0;for(const g of s)v+=g[2]*Math.sin(6.2832*(g[0]*x+g[1]*p)/256+g[3]);o[p*256+x]=v}const r=2.2;for(let p=0;p<256;p++)for(let x=0;x<256;x++){const v=o[p*256+(x+1)%256]-o[p*256+(x-1+256)%256],g=o[(p+1)%256*256+x]-o[(p-1+256)%256*256+x];let u=-v*r,_=-g*r,y=1;const P=Math.hypot(u,_,y),A=(p*256+x)*4;n.data[A]=(u/P*.5+.5)*255,n.data[A+1]=(_/P*.5+.5)*255,n.data[A+2]=(y/P*.5+.5)*255,n.data[A+3]=255}e.putImageData(n,0,0);const a=new mn(t);a.wrapS=a.wrapT=Wn;let l=1e9,c=-1e9;for(const p of o)l=Math.min(l,p),c=Math.max(c,p);const h=document.createElement("canvas");h.width=h.height=256;const d=h.getContext("2d"),f=d.createImageData(256,256);for(let p=0;p<256*256;p++){const x=(o[p]-l)/(c-l)*255;f.data.set([x,x,x,255],p*4)}d.putImageData(f,0,0);const m=new mn(h);return m.wrapS=m.wrapT=Wn,{normal:a,height:m}}const b0=zS();function FS(){const i=Kn?192:256,t=[];for(let o=.35;o<40;o+=Kn?.45:.35)t.push(o);for(let o=40;o<1e4;o*=1.05)t.push(o);const e=[0,0,0],n=[];for(const o of t)for(let r=0;r<i;r++){const a=r/i*Math.PI*2;e.push(Math.cos(a)*o,0,Math.sin(a)*o)}for(let o=0;o<i;o++)n.push(0,1+(o+1)%i,1+o);for(let o=0;o<t.length-1;o++)for(let r=0;r<i;r++){const a=1+o*i+r,l=1+o*i+(r+1)%i,c=a+i,h=l+i;n.push(a,l,c,l,h,c)}const s=new Je;return s.setAttribute("position",new be(e,3)),s.setIndex(n),s}const dc=48,go=new on({uniforms:{uTime:{value:0},uAmp:{value:.45},uW:{value:ng},uEnv:{value:null},uNorm:{value:b0.normal},uFoamTex:{value:b0.height},uSunDir:{value:new C(0,1,0)},uSunCol:{value:new Ft},uDeep:{value:new Ft},uFogC:{value:new Ft},uFogD:{value:0},uSSS:{value:new Ft},uFoamCol:{value:new Ft},uCrest:{value:.2},uBoat:{value:new Rt},uFwd:{value:new Rt(1,0)},uSpeed:{value:0},uTrail:{value:Array.from({length:dc},()=>new Ze)},uTrailN:{value:0},uSpotPos:{value:new C},uSpotDir:{value:new C(1,0,0)},uSpotI:{value:0}},vertexShader:`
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
    uniform vec4 uTrail[${dc}]; uniform int uTrailN;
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
        for (int i = 0; i < ${dc-1}; i++) {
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
    }`}),qc=new ht(FS(),go);qc.frustumCulled=!1;xn.add(qc);const $c=new on({uniforms:{uTime:{value:0},uCover:{value:.52},uSun:{value:new C(0,1,0)},uLit:{value:new Ft},uShade:{value:new Ft}},side:ei,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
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
    }`}),vo=new ht(new fn(4e3,48,24),$c);vo.frustumCulled=!1;vo.renderOrder=-2;xn.add(vo);const kS=new Qu(Rn),S0=new Am,hf=new _m(256,{type:Ui}),OS=new Mm(1,3e4,hf);let Qh=null;function ig(){_s.position.set(0,0,0),vo.position.set(0,0,0),S0.add(_s,vo),OS.update(Rn,S0),xn.add(_s,vo);const i=kS.fromCubemap(hf.texture);Qh&&Qh.dispose(),Qh=i,xn.environment=i.texture,go.uniforms.uEnv.value=hf.texture}const ji=-11,td=11,ys=td-ji,bc=-1.3,sg=2.8,Ei=i=>{if(i<=2.5)return 2.9-(i<-9?(-9-i)/2*.12:0);const t=(i-2.5)/(td-2.5);return 2.9*Math.pow(Math.max(0,1-t*t),.75)},Fn=i=>1.45+1.25*Math.pow(Math.max(0,(i-ji)/ys),3.2),BS=i=>i>4?-1.15+1.45*Math.pow((i-4)/7,2):-1.15+(i<-8?.35*((-8-i)/3):0),Kl=.55,Sc=(i,t,e)=>{const n=Math.max(Ei(i),.03),s=Fn(i),o=BS(i),r=ri(-1,10.5,i),a=Math.min(.1+1.15*r*r,s-.3),l=n*(.9-.1*r);if(t<=Kl){const h=t/Kl;return[s+(a-s)*h,e*(l+(n*1.02-l)*Math.pow(1-h,1.2+1.6*r))]}const c=(t-Kl)/(1-Kl);return[a+(o-a)*(.82*c+.18*c*c),e*l*(1-Math.pow(c,1.12))]},w0=await new Promise(i=>{const t=new Image;t.onload=()=>i(t),t.onerror=()=>i(null),t.src="./tex/huy-hieu-hq.png",setTimeout(()=>i(null),4e3)});function og(i,t,e,n){if(w0){i.drawImage(w0,t-n,e-n,n*2,n*2);return}i.fillStyle="#e0b43a",i.beginPath(),i.arc(t,e,n,0,7),i.fill(),i.fillStyle="#1c4fa0",i.beginPath(),i.arc(t,e,n*.8,0,7),i.fill(),i.fillStyle="#ffd54a",i.beginPath();for(let s=0;s<10;s++){const o=-Math.PI/2+s*Math.PI/5,r=s%2?n*.25:n*.6;i.lineTo(t+Math.cos(o)*r,e+Math.sin(o)*r)}i.closePath(),i.fill()}function HS(i){const n=document.createElement("canvas");n.width=4096,n.height=768;const s=n.getContext("2d"),o=p=>(i>0?(p-ji)/ys:1-(p-ji)/ys)*4096,r=p=>(1-(p-bc)/(sg-bc))*768,a=4096/ys,l=se,c=s.createLinearGradient(0,0,0,768);c.addColorStop(0,"#1d2767"),c.addColorStop(.55,"#161e55"),c.addColorStop(1,"#10173f"),s.fillStyle=c,s.fillRect(0,0,4096,768),s.fillStyle="#8e2420",s.fillRect(0,r(-.02),4096,768),s.fillStyle="#c62f24",s.fillRect(0,r(.1),4096,r(-.02)-r(.1));const h=i*0,d=(p,x)=>{const v=Fn(p)-.1,g=.12,u=.22*(v-g);s.fillStyle="#f5c518",s.beginPath(),s.moveTo(o(p),r(g)),s.lineTo(o(p+x),r(g)),s.lineTo(o(p+x-u+h),r(v)),s.lineTo(o(p-u+h),r(v)),s.closePath(),s.fill(),s.strokeStyle="rgba(120,80,0,0.35)",s.lineWidth=3,s.stroke()};d(5,.95),d(4.45,.36),d(3.92,.36),og(s,o(5.38),r(.95),.36*a),s.fillStyle="rgba(6,8,20,0.9)";for(let p=-9.6;p<3;p+=2.2){const x=Fn(p)-.3;s.beginPath(),s.roundRect(o(p)-.2*a,r(x+.07),.4*a,.14*a,6),s.fill()}{const p=o(9.25),x=r(Fn(9.25)-.45);s.beginPath(),s.ellipse(p,x,.2*a,.15*a,0,0,7),s.fill(),s.strokeStyle="#8a96a3",s.lineWidth=8,s.stroke()}{const p=o(7.7),x=r(Fn(7.7)-.62),v=1.55*a,g=.34*a;s.fillStyle="#c8102e",s.fillRect(p-v/2,x-g/2,v,g),s.strokeStyle="#fff",s.lineWidth=4,s.strokeRect(p-v/2+6,x-g/2+6,v-12,g-12),s.fillStyle="#fff",s.font=`900 ${.25*a}px "Be Vietnam Pro", Arial, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText("HQ 14-01-09",p,x+3)}const f=(p,x,v,g,u,_=900)=>{s.font=`${_} ${g}px "Be Vietnam Pro", "Arial Black", Arial, sans-serif`;const y=[...p].map(A=>s.measureText(A).width+u);let P=x-y.reduce((A,w)=>A+w,0)/2;s.textAlign="left",s.textBaseline="middle",[...p].forEach((A,w)=>{s.fillText(A,P,v),P+=y[w]})};s.fillStyle="#f4f6fa",f("HẢI QUAN VIỆT NAM",o(-5),r(1.02),.4*a,.42*a),f("VIETNAM CUSTOMS",o(-4.4),r(.6),.21*a,.2*a,800);for(let p=0;p<60;p++){const x=ji+.5+l()*(ys-1.5),v=r(Fn(x)-.12),g=(.25+l()*.8)*a,u=1+l()*2.5,_=s.createLinearGradient(0,v,0,v+g);_.addColorStop(0,`rgba(200,210,230,${(.04+l()*.06).toFixed(2)})`),_.addColorStop(1,"rgba(200,210,230,0)"),s.fillStyle=_,s.fillRect(o(x),v,u,g)}for(let p=0;p<2400;p++)s.fillStyle=`rgba(${l()<.5?"255,255,255":"0,0,10"},${(.008+l()*.015).toFixed(3)})`,s.fillRect(l()*4096,l()*768,4+l()*40,2+l()*14);const m=new mn(n);return m.colorSpace=ke,m.anisotropy=Rn.capabilities.getMaxAnisotropy(),m}const VS=(()=>{const e=document.createElement("canvas");e.width=256,e.height=128;const n=e.getContext("2d"),s=n.createImageData(256,128),o=new Float32Array(256*128),r=[];for(let l=0;l<18;l++)r.push([Math.round((je()*2-1)*3)||1,Math.round((je()*2-1)*2),je()*6.28,.3+je()*.7]);for(let l=0;l<128;l++)for(let c=0;c<256;c++){let h=0;for(const d of r)h+=d[3]*Math.sin(6.2832*(d[0]*c/256+d[1]*l/128)+d[2]);(c<2||c>253)&&(h-=3.5),l<2&&(h-=3.5),o[l*256+c]=h}for(let l=0;l<128;l++)for(let c=0;c<256;c++){const h=o[l*256+(c+1)%256]-o[l*256+(c-1+256)%256],d=o[(l+1)%128*256+c]-o[(l-1+128)%128*256+c],f=-h*.5,m=-d*.5,p=Math.hypot(f,m,1),x=(l*256+c)*4;s.data.set([(f/p*.5+.5)*255,(m/p*.5+.5)*255,(1/p*.5+.5)*255,255],x)}n.putImageData(s,0,0);const a=new mn(e);return a.wrapS=a.wrapT=Wn,a.repeat.set(6,2.2),a})(),Ws=(()=>{const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#9a9a9a",t.fillRect(0,0,256,256);for(let n=0;n<900;n++){const s=90+je()*140|0;t.fillStyle=`rgba(${s},${s},${s},0.25)`,t.beginPath(),t.arc(je()*256,je()*256,2+je()*14,0,7),t.fill()}const e=new mn(i);return e.wrapS=e.wrapT=Wn,e.repeat.set(.35,.35),e})(),Ot={frame:new Ct({color:2767450,roughness:.4,metalness:.3}),winFrame:new Ke({color:15988472,roughness:.3,clearcoat:.8,clearcoatRoughness:.1}),blue:new Ke({color:4169190,roughness:.32,roughnessMap:Ws,metalness:0,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.15}),white:new Ke({color:15856886,roughness:.4,roughnessMap:Ws,clearcoat:.8,clearcoatRoughness:.12}),navy:new Ke({color:1449557,roughness:.3,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1}),deck:new Ct({color:6255497,roughness:.85,roughnessMap:Ws}),steel:new Ct({color:13226972,roughness:.22,metalness:1}),railBlue:new Ke({color:3114710,roughness:.3,metalness:.2,clearcoat:.9,clearcoatRoughness:.1}),black:new Ct({color:1316893,roughness:.7}),roof:new Ct({color:1513756,roughness:.85}),rubber:new Ct({color:1053205,roughness:.9}),glass:new Ke({color:659995,roughness:.03,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16761466,emissiveIntensity:0}),win:new Ke({color:726046,roughness:.04,metalness:.1,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6,emissive:16764810,emissiveIntensity:0}),orange:new Ke({color:16734751,roughness:.35,clearcoat:.6})},un=new me;un.rotation.order="YXZ";xn.add(un);const Mn=i=>(i.castShadow=i.receiveShadow=!0,i),Qt=(i,t=0,e=0,n=0,s=un)=>(i.position.set(t,e,n),s.add(i),Mn(i)),Se=(i,t,e,n)=>new ht(new ze(i,t,e),n),nn=(i,t,e,n,s=12)=>new ht(new rn(i,t,e,s),n);function rg(i){const n=[],s=[],o=[];for(let c=0;c<=140;c++){const h=ji+ys*c/140;for(let d=0;d<=20;d++){const[f,m]=Sc(h,d/20,i);n.push(h,f,m),s.push(i>0?(h-ji)/ys:1-(h-ji)/ys,(f-bc)/(sg-bc))}}for(let c=0;c<140;c++)for(let h=0;h<20;h++){const d=c*21+h,f=d+20+1,m=d+1,p=f+1;i>0?o.push(d,m,f,m,p,f):o.push(d,f,m,m,f,p)}const r=new Je;r.setAttribute("position",new be(n,3)),r.setAttribute("uv",new be(s,2)),r.setIndex(o);const a=$m(r,.45),l=new Ke({map:HS(i),normalMap:VS,normalScale:new Rt(.22,.22),roughness:.3,roughnessMap:Ws,metalness:.05,clearcoat:1,clearcoatRoughness:.06,envMapIntensity:1.1});return Qt(new ht(a,l))}rg(1);rg(-1);const ag=(()=>{const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#e6e6e6",e.fillRect(0,0,512,512);for(let s=0;s<26e3;s++){const o=180+se()*75|0;e.fillStyle=`rgb(${o},${o},${o})`,e.fillRect(se()*512,se()*512,1.5,1.5)}e.fillStyle="rgba(40,40,40,0.35)",e.fillRect(0,0,512,3),e.fillRect(0,0,3,512);for(let s=0;s<40;s++)e.fillStyle=`rgba(70,60,50,${(.04+se()*.06).toFixed(2)})`,e.beginPath(),e.arc(se()*512,se()*512,10+se()*50,0,7),e.fill();const n=new mn(t);return n.colorSpace=ke,n.wrapS=n.wrapT=Wn,n.anisotropy=8,n})();Ot.deck.map=ag;Ot.deck.bumpMap=ag;Ot.deck.bumpScale=1.5;{const i=[],t=[],e=[];for(let r=0;r<=140;r++){const a=ji+ys*r/140,l=Ei(a)*1.03,c=Fn(a)-.03;i.push(a,c,-l,a,c,l),t.push(a/2.2,-l/2.2,a/2.2,l/2.2)}for(let r=0;r<140;r++){const a=r*2;e.push(a,a+1,a+2,a+1,a+3,a+2)}const s=new Je;s.setAttribute("position",new be(i,3)),s.setAttribute("uv",new be(t,2)),s.setIndex(e),s.computeVertexNormals(),Qt(new ht(s,Ot.deck));const o=new Ct({color:15249946,roughness:.6});for(const r of[1,-1]){const a=[];for(let c=-10.5;c<=2.6;c+=.5)a.push(new C(c,Fn(c)-.012,r*Ei(c)*.84));const l=Qt(new ht(new Fi(new Zi(a),60,.05,3),o));l.scale.y=1,l.castShadow=!1}}{const i=ji,t=[];for(let n=0;n<=16;n++){const[s,o]=Sc(i,n/16,1);t.push(new Rt(o*1.01,s))}for(let n=16;n>=0;n--){const[s,o]=Sc(i,n/16,-1);t.push(new Rt(o*1.01,s))}const e=new ht(new Xa(new Gs(t)),Ot.navy.clone());e.material.side=bn,e.rotation.y=Math.PI/2,Qt(e,i,0,0)}for(const i of[1,-1]){const t=[];for(let e=-10.95;e<=10.4;e+=.3){const[n,s]=Sc(e,.05,i);t.push(new C(e,n,s+i*.03))}Qt(new ht(new Fi(new Zi(t),220,.06,8),Ot.navy))}const xo=2.4,T0=i=>.95*ri(xo,xo+1.6,i),Zl=(i,t)=>{const e=Ei(i)*1.02;return e+t*.16*ri(xo,9,i)*Math.min(1,e/.6)};{const i=Ot.navy.clone();i.side=bn;for(const t of[1,-1]){const e=[],n=[],o=[];for(let c=0;c<=70;c++){const h=xo+(td-.02-xo)*c/70,d=T0(h),f=Fn(h)-.03;e.push(h,f,t*Ei(h)*1.02,h,f+d,t*Zl(h,d)),o.push(new C(h,f+d,t*Zl(h,d)))}for(let c=0;c<70;c++){const h=c*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}const r=new Je;r.setAttribute("position",new be(e,3)),r.setIndex(n),r.computeVertexNormals(),Qt(new ht(r,i)),Qt(new ht(new Fi(new Zi(o),120,.055,8),Ot.railBlue));for(let c=xo+1.2;c<10;c+=.9){const h=T0(c),d=Qt(Se(.06,h,.1,Ot.navy),c,Fn(c)+h/2,t*(Zl(c,h/2)-.07));d.rotation.x=-t*.16}const a=8.6,l=Qt(new ht(new hs(.16,.045,8,20),Ot.steel),a,Fn(a)+.55,t*(Zl(a,.55)+.01));l.scale.set(1.5,1,1),l.rotation.x=-t*.16}}{for(const s of[1,-1]){const o=[];for(let r=-10.75;r<=xo+1.6;r+=.4)o.push(new C(r,Fn(r)+.95,s*Ei(r)*1));Qt(new ht(new Fi(new Zi(o),140,.035,8),Ot.railBlue));for(const r of[.36,.68])Qt(new ht(new Fi(new Zi(o.map(a=>a.clone().setY(a.y-.95*r))),140,.018,6),Ot.railBlue))}for(const s of[1,-1]){const o=s*Ei(-10.75)*1,r=s*.7,a=Fn(-10.75);for(const l of[1,.64,.32]){const c=Qt(nn(l===1?.035:.018,l===1?.035:.018,Math.abs(o-r),Ot.railBlue,8),-10.75,a+.95*l,(o+r)/2);c.rotation.x=Math.PI/2}Qt(nn(.03,.03,.95,Ot.railBlue,6),-10.75,a+.95/2,r)}const t=new Ms(new rn(.028,.034,.95,8),Ot.railBlue,40);let e=0;const n=new xe;for(const s of[1,-1])for(let o=-10.75;o<=xo+1.5;o+=.8)n.makeTranslation(o,Fn(o)+.95/2,s*Ei(o)*1),t.setMatrixAt(e++,n);t.count=e,Qt(t)}function Yc(i,t,e,n=.07,s=0,o=0){const r=new Gs(i.map(l=>new Rt(l[0],l[1]))),a=new Br(r,{depth:t-2*n,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:4,curveSegments:4});if(a.translate(0,0,-(t-2*n)/2),o){const l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,l.getZ(c)*(1-o*(l.getY(c)-s)));a.computeVertexNormals()}return Qt(new ht(a,e))}const bi={y0:1.35,half:2.2,tum:.04},$a={y0:3.3,half:1.9,tum:.05},Xs=(i,t)=>i.half*(1-i.tum*(t-i.y0));Yc([[-6.6,1.35],[2.8,1.35],[2.1,3.3],[-6.6,3.3]],4.4,Ot.blue,.07,bi.y0,bi.tum);Yc([[-3.6,3.3],[2,3.3],[1.2,4.7],[-3.6,4.7]],3.8,Ot.blue,.07,$a.y0,$a.tum);Yc([[-3.7,4.7],[1.3,4.7],[1.25,4.82],[-3.7,4.82]],2*Xs($a,4.7)+.1,Ot.blue,.03);Qt(Se(.75,.05,2*Xs($a,4.7)+.2,Ot.blue),1.5,4.76,0).rotation.z=-.14;Yc([[-6.65,3.3],[2.12,3.3],[2.08,3.38],[-6.65,3.38]],2*Xs(bi,3.3)+.08,Ot.blue,.025);for(const i of[1,-1]);const GS=(()=>{const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128);e.addColorStop(0,"#9fb4c4"),e.addColorStop(.35,"#3d5466"),e.addColorStop(1,"#0c151d"),t.fillStyle=e,t.fillRect(0,0,128,128),t.fillStyle="rgba(255,255,255,0.22)",t.beginPath(),t.moveTo(30,0),t.lineTo(62,0),t.lineTo(28,128),t.lineTo(-4,128),t.fill(),t.fillStyle="rgba(255,255,255,0.1)",t.beginPath(),t.moveTo(76,0),t.lineTo(86,0),t.lineTo(52,128),t.lineTo(42,128),t.fill();const n=new mn(i);return n.colorSpace=ke,n})();for(const i of[Ot.glass,Ot.win])i.map=GS,i.color.set(12109004);Ot.buoy=(()=>{const i=document.createElement("canvas");i.width=256,i.height=8;const t=i.getContext("2d");for(let n=0;n<8;n++)t.fillStyle=n%2?"#f4f4f0":"#ff5a1f",t.fillRect(n*32,0,32,8);const e=new mn(i);return e.colorSpace=ke,new Ke({map:e,roughness:.4,clearcoat:.5})})();function tu(i,t,e,n,s,o,r){const a=Qt(Se(i,t,.04,r),e,n,s*(Xs(o,n)+.03));return a.rotation.x=-s*Math.atan(o.tum*o.half),a}{const i=Math.atan2(.8,1.4),t=new Rt(1.4,.8).normalize(),e=.55,n=2-.8*e+t.x*.09,s=3.3+1.4*e+t.y*.09;for(let c=0;c<5;c++){const h=-1.36+c*.68;Qt(Se(.04,.66,.6,Ot.glass),n,s,h).rotation.z=i,Qt(Se(.015,.5,.025,Ot.black),n+t.x*.03,s+t.y*.03,h-.12).rotation.set(.5,0,i)}const o=Math.atan2(.7,1.95),r=new Rt(1.95,.7).normalize(),a=2.8-.7*.62+r.x*.09,l=1.35+1.95*.62+r.y*.09;for(let c=0;c<4;c++)Qt(Se(.04,.42,.5,Ot.win),a,l,-1.2+c*.8).rotation.z=o}for(const i of[1,-1]){for(let r=0;r<5;r++)tu(.7,.5,-5.6+r*1.15,2.6,i,bi,Ot.win);tu(.75,1.45,1.25,2.1,i,bi,Ot.white),Qt(Se(.05,.16,.05,Ot.steel),.95,2.15,i*(Xs(bi,2.15)+.06));for(let r=0;r<4;r++)tu(.72,.55,-2.9+r*.95,4.08,i,$a,Ot.glass);const t=-i*Math.atan(bi.tum*bi.half),e=Qt(nn(.13,.13,.03,Ot.win,20),1.25,2.45,i*(Xs(bi,2.45)+.06));e.rotation.x=Math.PI/2+t;const n=Qt(new ht(new hs(.135,.025,8,24),Ot.steel),1.25,2.45,i*(Xs(bi,2.45)+.07));n.rotation.x=t;const s=Qt(new ht(new hs(.3,.075,10,28),Ot.buoy),-.35,2.55,i*(Xs(bi,2.55)+.08));s.rotation.x=t;const o=Qt(new ht(new li(.32,.9,6,18),Ot.white),-7.6,1.95,i*2.2);o.rotation.z=Math.PI/2;for(const r of[-.38,0,.38])Qt(nn(.335,.335,.05,Ot.navy,18),-7.6+r,1.95,i*2.2).rotation.z=Math.PI/2;for(const r of[-.35,.35])Qt(Se(.08,.3,.6,Ot.frame),-7.6+r,1.6,i*2.2);for(const r of[-9.9,-4.6])Qt(new ht(new hs(.3,.075,10,28),Ot.buoy),r,Fn(r)+.55,i*(Ei(r)+.09))}{const i=(n,s,o)=>{const r=document.createElement("canvas");r.width=Math.round(n*400),r.height=Math.round(s*400),o(r.getContext("2d"),r.width,r.height);const a=new mn(r);return a.colorSpace=ke,a.anisotropy=8,new Ke({map:a,transparent:!0,roughness:.3,clearcoat:1,clearcoatRoughness:.08,polygonOffset:!0,polygonOffsetFactor:-2})},t=i(.6,.6,(n,s)=>og(n,s/2,s/2,s/2-2)),e=i(.95,.26,(n,s,o)=>{n.fillStyle="#c8102e",n.fillRect(0,0,s,o),n.strokeStyle="#fff",n.lineWidth=6,n.strokeRect(8,8,s-16,o-16),n.fillStyle="#fff",n.font=`900 ${o*.56}px "Be Vietnam Pro", Arial, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText("HQ 14-01-09",s/2,o/2+3)});for(const n of[1,-1]){const s=-n*Math.atan(bi.tum*bi.half);for(const[o,r,a,l]of[[t,.6,.6,-.6],[e,.95,.26,.32]]){const c=Qt(new ht(new ai(r,a),o),l,1.95,n*(Xs(bi,1.95)+.032));c.rotation.set(s,n>0?0:Math.PI,0),c.castShadow=!1}}}for(const i of[...un.children]){if(i.material!==Ot.glass&&i.material!==Ot.win||i.geometry.type!=="BoxGeometry")continue;const t=i.geometry.parameters,e=[t.width,t.height,t.depth],n=e.indexOf(Math.min(...e)),s=new ht(new ze(...e.map((o,r)=>r===n?o*.5:o+.11)),Ot.winFrame);s.position.copy(i.position),s.rotation.copy(i.rotation),un.add(Mn(s))}for(const i of[.95,1.45])Qt(nn(.025,.025,2,Ot.steel,8),-6.75,2.35,i);for(let i=1.6;i<3.3;i+=.28)Qt(nn(.018,.018,.5,Ot.steel,6),-6.75,i,1.2).rotation.x=Math.PI/2;Qt(Se(3.4,.06,3.5,Ot.roof),-.8,6.15,0);for(const[i,t]of[[-2.4,1.6],[-2.4,-1.6],[.8,1.6],[.8,-1.6]])Qt(nn(.04,.04,1.33,Ot.steel,8),i,5.48,t);{const i=[[-3.4,1.65],[1.1,1.65],[1.1,-1.65],[-3.4,-1.65],[-3.4,1.65]].map(([t,e])=>new C(t,5.6,e));Qt(new ht(new Fi(new Zi(i,!1,"catmullrom",.01),80,.03,6),Ot.railBlue))}function Mo(i,t,e,n,s=un){const o=new C().subVectors(t,i),r=nn(e,e,o.length(),n,10);return r.quaternion.setFromUnitVectors(new C(0,1,0),o.normalize()),Qt(r,(i.x+t.x)/2,(i.y+t.y)/2,(i.z+t.z)/2,s)}const Zn=(i,t,e)=>new C(i,t,e),$s=i=>-.75-.25*(i-4.82)/4.55;Mo(Zn(-.75,4.82,0),Zn(-1,9.37,0),.085,Ot.railBlue);Qt(nn(.12,.14,.12,Ot.white,14),-.75,4.88,0);for(const i of[1,-1])Mo(Zn(-2.35,6.18,i*1.05),Zn($s(8)-.04,8,i*.08),.055,Ot.railBlue),Mo(Zn(-2,6.9,i*.83),Zn($s(6.9)-.05,6.9,0),.028,Ot.railBlue),Qt(Se(.22,.05,.22,Ot.white),-2.35,6.2,i*1.05);Qt(Se(1.15,.05,1.05,Ot.frame),.42,7.02,0);Mo(Zn($s(6.55),6.55,0),Zn(.85,7,0),.035,Ot.white);for(const i of[1,-1])Mo(Zn($s(7),7,i*.05),Zn(.4,7,i*.5),.03,Ot.white);{const i=[[-.12,.5],[.97,.5],[.97,-.5],[-.12,-.5]].map(([t,e])=>Zn(t,7.42,e));Qt(new ht(new Fi(new Zi([...i,i[0]],!1,"catmullrom",.01),60,.02,6),Ot.railBlue));for(const t of i)Qt(nn(.018,.018,.4,Ot.railBlue,6),t.x,7.22,t.z)}Qt(Se(.42,.3,.36,Ot.white),.45,7.2,0);Qt(nn(.09,.12,.16,Ot.frame,12),.45,7.42,0);const Qr=new me;Qr.position.set(.45,7.56,0);un.add(Qr);Qt(Se(.14,.22,2.3,Ot.white),0,.02,0,Qr);Qt(Se(.03,.18,2.24,Ot.navy),.08,.02,0,Qr);Qt(Se(.2,.06,.3,Ot.white),-.02,-.12,0,Qr);Qt(Se(.12,.1,2.7,Ot.railBlue),$s(8.3)-.02,8.3,0);for(const i of[1,-1])Qt(Se(.14,.2,.14,Ot.black),$s(8.3)-.02,8.18,i*1.25),Qt(nn(.012,.025,1.8,Ot.white,6),$s(8.3)-.02,9.25,i*1.3),Qt(new ht(new fn(.13,16,10,0,Math.PI*2,0,Math.PI/2),Ot.white),$s(8.3)-.02,8.36,i*.65),Qt(nn(.17,.2,.36,Ot.steel,16),.9,5.05,i*1.25).rotation.z=Math.PI/2,Qt(nn(.21,.21,.04,Ot.glass,16),1.09,5.05,i*1.25).rotation.z=Math.PI/2,Qt(nn(.015,.03,4,Ot.white,6),-3.3,6.8,i*1.55).rotation.z=.12;Qt(new ht(new fn(.48,24,16),Ot.white),-3,5.35,1.05);Qt(nn(.22,.26,.5,Ot.white,14),-3,5,1.05);Qt(new ht(new bo(.1,.4,14,1,!0),Ot.steel),$s(8.7)+.2,8.7,0).rotation.z=-Math.PI/2;Qt(nn(.04,.04,1.1,Ot.white,8),-1.4,7.35,0).rotation.z=Math.PI/2;Qt(Se(.9,.45,.7,Ot.white),-5.4,3.6,.9);Qt(Se(.86,.04,.66,Ot.frame),-5.4,3.83,.9);for(const[i,t]of[[-5.6,-1],[-4.6,-1.2]])Qt(nn(.12,.12,.5,Ot.white,12),i,3.62,t),Qt(new ht(new hs(.12,.04,8,14,Math.PI),Ot.white),i+.12,3.87,t).rotation.y=0;Qt(Se(3.6,.06,5.2,Ot.roof),-8.7,3.55,0);for(const[i,t]of[[-10.3,2.4],[-10.3,-2.4],[-7.1,2.4],[-7.1,-2.4]])Qt(nn(.04,.04,2.1,Ot.steel,8),i,2.5,t);{const i=new me;i.position.set(-9,1.95,0),un.add(i);const t=new Ke({color:16734751,roughness:.55,clearcoat:.3}),e=[];for(let n=0;n<=40;n++){const s=n/40*Math.PI*2,o=Math.cos(s);e.push(Zn(o>0?1.35*Math.pow(o,.6):1.25*o,0,.62*Math.sin(s)))}Qt(new ht(new Fi(new Zi(e,!0),80,.22,14,!0),t),0,0,0,i),Qt(Se(2.3,.08,.95,Ot.white),-.05,-.16,0,i),Qt(Se(.4,.35,.35,Ot.white),.1,.05,0,i),Qt(Se(.04,.2,.3,Ot.glass),.32,.27,0,i).rotation.z=-.4,Qt(Se(.3,.42,.2,Ot.black),-1.32,.12,0,i);for(const n of[-.45,.45])Qt(Se(.25,.28,.1,Ot.frame),0,-.35,n,i);Mo(Zn(-6.9,Fn(-6.9),-1.9),Zn(-6.9,3.2,-1.9),.07,Ot.white),Mo(Zn(-6.9,3.2,-1.9),Zn(-8.9,3.3,-.2),.055,Ot.white),Mo(Zn(-8.9,3.3,-.2),Zn(-8.9,2.25,-.05),.008,Ot.black)}for(const i of[1,-1])for(const t of[-9.8,8.4])Qt(nn(.1,.12,.35,Ot.black),t,Fn(t)+.17,i*Ei(t)*.7);Qt(Se(.6,.35,.8,Ot.black),9.3,Fn(9.3)+.17,0);const oo={vest:new Ct({color:16742938,roughness:.6}),camo:new Ct({color:4870710,roughness:.9}),skin:new Ct({color:13145204,roughness:.7}),cap:new Ct({color:4015152,roughness:.9})};function eu(i,t,e,n){const s=new me,o=(x,v,g)=>Mn(new ht(new li(x,v,4,12),g));for(const x of[.11,-.11]){const v=o(.085,.62,oo.camo);v.position.set(0,.42,x),s.add(v);const g=Mn(new ht(new ze(.24,.1,.12),Ot.black));g.position.set(.04,.05,x),s.add(g)}const r=new me;r.position.y=.8,s.add(r);const a=o(.2,.42,oo.vest);a.position.y=.32,r.add(a);const l=Mn(new ht(new rn(.1,.13,.08,12),oo.camo));l.position.y=.66,r.add(l);const c=new me;c.position.y=.76,r.add(c);const h=Mn(new ht(new fn(.115,18,14),oo.skin));h.position.y=0,c.add(h);const d=Mn(new ht(new rn(.125,.13,.09,18),oo.cap));d.position.y=.11,c.add(d);const f=new ht(new ze(.15,.015,.2),oo.cap);f.position.set(.13,.07,0),c.add(f);const m=[];for(const x of[1,-1]){const v=new me;v.position.set(0,.55,x*.27),r.add(v);const g=o(.062,.46,oo.camo);g.position.y=-.27,v.add(g);const u=Mn(new ht(new fn(.055,10,8),oo.skin));u.position.y=-.55,v.add(u),m.push(v)}let p=null;return n&&(p=new ht(new ze(.12,.08,.18),Ot.black),p.position.set(.17,-.01,0),c.add(p)),s.position.set(i,Fn(i)-.02,t),s.rotation.y=e,un.add(s),s.userData={torso:r,headG:c,arms:m,bino:p,binoc:n,aim:0,kick:0,look:0,lookTo:0,lookT:0,ph:se()*6,binoT:se()*8},s}function WS(i,t,e){for(const n of lg){const s=n.userData,o=1-Math.exp(-i*7);s.aimS=(s.aimS||0)+((s.aim||0)-(s.aimS||0))*o,s.kick=Math.max(0,(s.kick||0)-i*9),s.binoT-=i,s.binoT<0&&(s.binoUp=!s.binoUp,s.binoT=s.binoUp?3+se()*2:6+se()*8);const r=s.binoc&&s.binoUp&&s.aimS<.2?1:0;s.binoS=(s.binoS||0)+(r-(s.binoS||0))*o,s.lookT-=i,s.lookT<0&&(s.lookTo=(se()-.5)*1.1,s.lookT=1.5+se()*3),s.look+=((s.aimS>.3?0:s.lookTo)-s.look)*(1-Math.exp(-i*3));const a=Math.sin(t*1.7+s.ph);s.torso.position.y=.8+a*.006-s.kick*.01,s.torso.rotation.z=-.06*s.aimS+s.kick*.07+a*.01,s.torso.rotation.x=-e*.6+Math.sin(t*.9+s.ph)*.02,s.headG.rotation.y=s.look,s.headG.rotation.z=-.1*s.binoS;const[l,c]=s.arms,h=.08,d=1.35,f=1.55,m=2.45;l.rotation.z=h+(d-h)*s.aimS+(m-h)*s.binoS*(1-s.aimS)+s.kick*.18,c.rotation.z=h+(f-h)*s.aimS+(m-h)*s.binoS*(1-s.aimS)+s.kick*.18,l.rotation.x=-.25*s.aimS-.35*s.binoS+.05*Math.sin(t*1.3+s.ph)*(1-s.aimS),c.rotation.x=.5*s.aimS+.35*s.binoS-.05*Math.sin(t*1.3+s.ph)*(1-s.aimS),s.bino&&(s.bino.visible=s.binoS>.5),s.rifle&&(s.rifle.rotation.z=-.9*(1-s.aimS)+s.kick*.22,s.rifle.rotation.y=.35*(1-s.aimS),s.rifle.position.set(.22-.06*(1-s.aimS)-s.kick*.04,.53-.16*(1-s.aimS),-.06))}}const lg=[eu(7.4,.75,.25,!0),eu(6.6,-.4,-.12,!0),eu(5.6,1,.5,!1)],Ya=new ai(1.5,1,20,10);Ya.translate(-.75,-.5,0);const E0=Ya.attributes.position.array.slice();{const i=document.createElement("canvas");i.width=300,i.height=200;const t=i.getContext("2d");t.fillStyle="#da251d",t.fillRect(0,0,300,200),t.fillStyle="#ffde00",t.beginPath();for(let n=0;n<10;n++){const s=-Math.PI/2+n*Math.PI/5,o=n%2?26:66;t.lineTo(150+Math.cos(s)*o,104+Math.sin(s)*o)}t.fill();const e=new mn(i);e.colorSpace=ke,Qt(new ht(Ya,new Ct({map:e,side:bn,roughness:.7})),-1.95,7.4,0)}const XS=un.children.slice(),cg=[],jc=(i,t,e,n)=>{const s=new ht(new fn(.09,12,8),new En({color:i}));s.position.set(t,e,n),un.add(s),cg.push({m:s,base:new Ft(i)})};jc(2293589,1.15,4.5,2);jc(16720418,1.15,4.5,-2);jc(16777215,-.9,9.45,0);jc(16777215,ji-.02,2,0);const ed=new el(3407718,0,6);ed.position.set(1.4,4.5,2.2);un.add(ed);const nd=new el(16724787,0,6);nd.position.set(1.4,4.5,-2.2);un.add(nd);const _o=new Vm(16773590,0,90,.22,.6,1.2);_o.position.set(1.1,5.05,1.25);_o.target.position.set(40,-2,3);un.add(_o,_o.target);const hg=new bo(5.5,48,32,1,!0);hg.translate(0,-24,0);const qS=new on({uniforms:{uOp:{value:0}},transparent:!0,depthWrite:!1,blending:Ni,side:bn,vertexShader:"varying vec2 vUv; varying float vF; void main(){ vUv=uv; vec4 mv=modelViewMatrix*vec4(position,1.); vec3 n=normalize(normalMatrix*normal); vF=pow(max(abs(dot(n,normalize(-mv.xyz))),1e-4),2.5); gl_Position=projectionMatrix*mv; }",fragmentShader:"varying vec2 vUv; varying float vF; uniform float uOp; void main(){ float a=pow(max(vUv.y,1e-4),2.6)*vF*uOp; gl_FragColor=vec4(vec3(1.,.93,.8)*a,a); }"}),id=new ht(hg,qS);id.position.copy(_o.position);id.quaternion.setFromUnitVectors(new C(0,-1,0),new C(39,-7,2).normalize());const Rs=2600,Xi=new Float32Array(Rs*3),uf=new Float32Array(Rs),ug=new Float32Array(Rs),os=new Float32Array(Rs*3),Sr=new Float32Array(Rs),wc=new Float32Array(Rs),sd=new Float32Array(Rs);let Cr=0;const Ho=new Je;Ho.setAttribute("position",new Oe(Xi,3).setUsage(Jn));Ho.setAttribute("aAlpha",new Oe(uf,1).setUsage(Jn));Ho.setAttribute("aSize",new Oe(ug,1).setUsage(Jn));const Tc=new on({uniforms:{uScale:{value:500},uCol:{value:new Ft(1,1,1)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; uniform float uScale;
    varying float vSeed;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(3.,14.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 220.);
      vSeed=fract(sin(dot(position.xz,vec2(12.9898,78.233)))*43758.5453);
      // kéo hạt về phía máy quay đúng bằng bán kính hạt: mặt nước không còn cắt ngang đốm bọt thành cạnh thẳng
      mv.xyz += normalize(-mv.xyz) * aSize * 0.9; gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vSeed; uniform vec3 uCol;
    float h2(vec2 p){ return fract(sin(dot(p,vec2(41.3,289.1)))*45758.5); }
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float a=exp(-d*d*15.)*vA*(.8+.2*vSeed); if(a<.01) discard; gl_FragColor=vec4(uCol,a); }`}),od=new jr(Ho,Tc);od.frustumCulled=!1;xn.add(od);const Ln=new C,Jl=new C,rd=new C;function Ql(i,t,e,n,s,o,r,a,l){const c=Cr;Cr=(Cr+1)%Rs,Ln.set(i,t,e),un.localToWorld(Ln),Jl.set(n,s,o).applyQuaternion(un.quaternion).addScaledVector(rd,l),Xi.set([Ln.x,Ln.y,Ln.z],c*3),os.set([Jl.x,Jl.y,Jl.z],c*3),Sr[c]=0,wc[c]=r,sd[c]=a}for(const i of[-1.25,1.25])Qt(nn(.16,.19,1,Ot.navy,14),-5.9,3.8,i),Qt(nn(.17,.17,.08,Ot.black,14),-5.9,4.32,i);const So=420,Ua=new Float32Array(So*3),zo=new Float32Array(So*3),Sa=new Float32Array(So),ff=new Float32Array(So).fill(1),df=new Float32Array(So),ad=new Float32Array(So);let nu=0;const Vo=new Je;Vo.setAttribute("position",new Oe(Ua,3).setUsage(Jn));Vo.setAttribute("aAlpha",new Oe(df,1).setUsage(Jn));Vo.setAttribute("aSize",new Oe(ad,1).setUsage(Jn));const ld=new on({uniforms:{uScale:{value:500},uCol:{value:new Ft(.5,.5,.5)}},transparent:!0,depthWrite:!1,vertexShader:`attribute float aAlpha; attribute float aSize; varying float vA; varying float vR; uniform float uScale;
    void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vA=aAlpha*smoothstep(2.,8.,-mv.z); gl_PointSize=clamp(aSize*uScale/max(-mv.z,.5), 0., 300.);
      vR=fract(sin(dot(position.xy,vec2(7.13,3.71)))*937.1); gl_Position=projectionMatrix*mv; }`,fragmentShader:`varying float vA; varying float vR; uniform vec3 uCol;
    void main(){ vec2 q=gl_PointCoord-.5; float d=length(q);
      float puff=.75+.25*sin(atan(q.y,q.x)*5.+vR*20.)*smoothstep(.1,.45,d);
      float a=(1.-smoothstep(.1,.5,d*puff))*vA; /* ngưỡng smoothstep phải tăng dần: smoothstep(.5,.1,x) không xác định theo chuẩn GLSL → NaN → ô vuông đen (05/12/2026) */ if(a<.004) discard; gl_FragColor=vec4(uCol*(.85+.3*(.5-q.y)),a); }`}),cd=new jr(Vo,ld);cd.frustumCulled=!1;xn.add(cd);function A0(i,t,e,n){const s=nu;nu=(nu+1)%So,Ln.set(i,t,e),un.localToWorld(Ln),Ua.set([Ln.x,Ln.y,Ln.z],s*3),zo.set([(Math.random()-.5)*.4,1.2+Math.random()*1.2,(Math.random()-.5)*.4],s*3),Sa[s]=0,ff[s]=2.5+Math.random()*2.5+n*1.5,ad[s]=.5}function $S(i,t){let e=(5+t*26)*i;for(;e>0;)(e>=1||Math.random()<e)&&(A0(-5.9,4.45,-1.25,t),A0(-5.9,4.45,1.25,t)),e-=1;for(let n=0;n<So;n++){if(Sa[n]>=ff[n]){df[n]=0;continue}Sa[n]+=i;const s=n*3,o=Sa[n]/ff[n];zo[s+1]*=Math.exp(-i*.6),zo[s]+=.35*i,zo[s+2]+=.2*i,Ua[s]+=zo[s]*i,Ua[s+1]+=zo[s+1]*i,Ua[s+2]+=zo[s+2]*i,df[n]=Math.min(1,Sa[n]*5)*Math.pow(Math.max(0,1-o),1.6)*(.16+.2*t),ad[n]=.6+o*(3.2+t*2.5)}Vo.attributes.position.needsUpdate=Vo.attributes.aAlpha.needsUpdate=Vo.attributes.aSize.needsUpdate=!0}const YS=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.18,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.12)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),t.globalCompositeOperation="lighter",t.fillStyle="rgba(255,255,255,.35)",t.fillRect(0,62,128,4);const n=new mn(i);return n.colorSpace=ke,n})(),fg=i=>{const t=new kc(new Ja({map:YS,color:i,blending:Ni,depthWrite:!1,transparent:!0,opacity:0,fog:!1}));return t.scale.setScalar(2.4),t},zn=(i,t,e)=>{const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function tc(i,t,e){const n=Math.floor(i),s=Math.floor(t),o=Math.floor(e),r=i-n,a=t-s,l=e-o,c=r*r*(3-2*r),h=a*a*(3-2*a),d=l*l*(3-2*l),f=(p,x,v)=>p+(x-p)*v,m=(p,x,v)=>zn(n+p,s+x,o+v);return f(f(f(m(0,0,0),m(1,0,0),c),f(m(0,1,0),m(1,1,0),c),h),f(f(m(0,0,1),m(1,0,1),c),f(m(0,1,1),m(1,1,1),c),h),d)}const ms=(i,t,e)=>tc(i,t,e)*.5+tc(i*2.1,t*2.1,e*2.1)*.25+tc(i*4.3,t*4.3,e*4.3)*.125+tc(i*8.7,t*8.7,e*8.7)*.0625,R0=(()=>{const t=document.createElement("canvas");t.width=t.height=512;const e=t.getContext("2d");e.fillStyle="#cfc9bb",e.fillRect(0,0,512,512);for(let s=0;s<700;s++){const o=150+se()*90|0;e.fillStyle=`rgba(${o},${o-4},${o-12},0.18)`,e.beginPath(),e.arc(se()*512,se()*512,3+se()*22,0,7),e.fill()}for(let s=0;s<26;s++){const o=se()*512;e.fillStyle=`rgba(70,64,54,${(.05+se()*.08).toFixed(2)})`,e.fillRect(0,o,512,1+se()*3)}for(let s=0;s<230;s++){const o=se()*512,r=se()*512*.9,a=40+se()*380,l=1+se()*(se()<.15?14:5),c=se()<.22,h=e.createLinearGradient(0,r,0,r+a);h.addColorStop(0,c?`rgba(150,96,52,${(.12+se()*.18).toFixed(2)})`:`rgba(32,30,27,${(.12+se()*.35).toFixed(2)})`),h.addColorStop(1,"rgba(32,30,27,0)"),e.fillStyle=h;for(let d=-1;d<=1;d++)e.fillRect(o+d*512,r,l,a);if(r+a>512)for(let d=-1;d<=1;d++)e.fillRect(o+d*512,r-512,l,a)}const n=new mn(t);return n.colorSpace=ke,n.wrapS=n.wrapT=Wn,n.repeat.set(5,2),n.anisotropy=8,n})(),pc=new Ct({vertexColors:!0,map:R0,bumpMap:R0,bumpScale:3,roughness:.93}),Kc=new Ct({color:16777215,roughness:.95}),Zc=(()=>{const i=new Hr(1,0),t=i.attributes.position;for(let n=0;n<t.count;n++){const s=.82+.3*zn(t.getX(n)*3.1,t.getY(n)*2.7,t.getZ(n)*1.9);t.setXYZ(n,t.getX(n)*s,t.getY(n)*s*.72,t.getZ(n)*s)}i.deleteAttribute("normal");const e=mb(i);return e.computeVertexNormals(),e})(),wr=2.4,jS=i=>Math.atan2(Math.sin(i),Math.cos(i));function iu(i,t,e,n){const s=new rn(1,1,1,e,n,!1),o=s.attributes.position;s.translate(0,.5,0);const r=[[zn(t,1.1,2.3)*6.28,.2+.16*zn(t,3.1,.7),.07+.06*zn(t,5.3,1.9)]];zn(t,7.7,4.1)<.65&&r.push([r[0][0]+2+2*zn(t,2.2,8.8),.12+.1*zn(t,6.6,3.3),.045+.04*zn(t,9.9,1.2)]);const a=[.27,.45,.62].map((A,w)=>A+.08*(zn(t,w,4.4)-.5)),l=new Float32Array(o.count),c=new Float32Array(o.count);for(let A=0;A<o.count;A++){const w=o.getX(A),T=o.getY(A),S=o.getZ(A),b=Math.atan2(S,w),L=Math.cos(b),z=Math.sin(b),W=ms(L*1.6+t,T*2.2,z*1.6)-.47,Y=1-Math.abs(2*ms(L*9+t,T*1.1,z*9)-1),G=ms(L*6+t,T*10,z*6)-.47;let F,$=1;if(i===1)F=Math.pow(Math.max(0,1-Math.pow(T,2.4)),.42)*1.15;else{F=1-.07*T,i===2&&($=.74+.26*Math.pow(Math.abs(Math.cos(b+t)),.7));const B=.8*$;F*=T>B?Math.sqrt(Math.max(0,1-Math.pow((T-B)/(1.02-B),2))):1}const I=ms(L*2.4+t*1.3,2.7,z*2.4);for(let B=0;B<3;B++)F*=1-.055*ri(a[B]-.004,a[B]+.02,T)*ri(.42,.58,I+.06*B);const q=1-.24*Math.exp(-Math.pow((T-.035)/.03,2));let H=0;for(const[B,k,Q]of r){const ct=jS(b-B)/k;if(Math.abs(ct)>=1)continue;const j=Q*Math.sqrt(1-ct*ct);H=Math.max(H,(1-ri(j-.014,j+.004,T))*(1-ri(.72,1,Math.abs(ct))))}const X=Math.max(0,(1+W*.85+(Y-.7)*.42+G*.14)*F*q*(1-.55*H)),Z=i===3?T*T*.45:0;o.setXYZ(A,w*X+Z,(Math.min(T,$)-.02)*wr*(1+.1*W),S*X),l[A]=H,c[A]=X}s.computeVertexNormals();const h=s.attributes.normal,d=new Float32Array(o.count);for(let A=0;A<o.count;A++){const w=o.getX(A),T=o.getY(A)/wr,S=o.getZ(A);d[A]=zi.clamp((h.getY(A)-.22)*2.6+(ms(w*3+t,T*6,S*3)-.46)*2.6+ri(.78,.95,T)*.9,0,1)*ri(.08,.15,T)*(1-l[A])}for(let A=0;A<o.count;A++){if(d[A]<.05)continue;const w=o.getX(A),T=o.getY(A),S=o.getZ(A),b=Math.hypot(w,S),L=Math.min(1,b*3)/Math.max(b,1e-4),z=d[A]*(.012+.04*ms(w*17+t,T*9,S*17)),W=w*L,Y=S*L,G=Math.hypot(W,.75,Y);o.setXYZ(A,w+W/G*z,T+.75/G*z*wr*.5,S+Y/G*z)}s.computeVertexNormals();const f=[],m=[],p=new Ft(15921128),x=new Ft(9275260),v=new Ft(3947059),g=new Ft(5200442),u=new Ft(1315343),_=new Ft(6261306),y=new Ft(3034914),P=new Ft(8032069);for(let A=0;A<o.count;A++){const w=o.getX(A),T=o.getY(A)/wr,S=o.getZ(A),b=p.clone().lerp(x,ms(w*8,T*12+t,S*8)*.9);T<.075&&b.lerp(T<.03?g:v,1-T/.075),b.lerp(u,l[A]*.9);const L=_.clone().lerp(y,ms(w*5+t,T*7,S*5)).lerp(P,Math.max(0,ms(w*11,T*13,S*11+t)-.55)*1.5);b.lerp(L,d[A]),f.push(b.r,b.g,b.b),d[A]>.55&&T>.12&&zn(w*17.3+t,T*41.1,S*23.7)<.16&&m.push(A)}return s.setAttribute("color",new be(f,3)),{geo:s,spots:m}}function KS(i,t){const e=iu(i,t,Kn?64:112,Kn?40:72),n=iu(i,t,Kn?40:60,Kn?24:36),s=iu(i,t,Kn?24:32,Kn?14:18),o=e.geo.attributes.position,r=e.geo.attributes.normal,a=e.spots,l=Math.min(a.length,Kn?70:240),c=new Ms(Zc,Kc,Math.max(1,l)),h=new xe,d=new Ri,f=new C(0,1,0),m=new C,p=new C,x=new Ft;for(let v=0;v<l;v++){const g=a[Math.floor(zn(v*1.7,t,3.3)*a.length)];m.set(r.getX(g),r.getY(g),r.getZ(g)),d.setFromUnitVectors(f,m.lerp(f,.55).normalize());const u=.03+Math.pow(zn(v,t*2.1,9.1),2)*.08;p.set(u*(1+zn(v,1,t)),u,u*(1+zn(v,2,t))),h.compose(new C(o.getX(g),o.getY(g)+u*.3,o.getZ(g)),d,p),c.setMatrixAt(v,h),c.setColorAt(v,x.setHex(4024874).lerp(new Ft(1915415),zn(v,t,5.5)).lerp(new Ft(7047738),zn(t,v,1.1)*.35).multiplyScalar(.9+zn(v,7,t)*.3))}return c.count=l,{hi:e.geo,mid:n.geo,lo:s.geo,trees:c}}const su=[[0,1.3],[1,4.1],[2,7.7],[3,9.9],[0,13.2]].map(([i,t])=>KS(i,t));function ZS(i,t,e){const n=su[Math.floor(zn(i,2.2,7.1)*su.length)],s=new me,o=new Gy,r=()=>{const c=new Ms(Zc,Kc,n.trees.count);return c.instanceMatrix=n.trees.instanceMatrix,c.instanceColor=n.trees.instanceColor,c.count=n.trees.count,c.computeBoundingSphere(),c},a=new me;a.add(new ht(n.hi,pc),r());const l=new me;return l.add(new ht(n.mid,pc),r()),o.addLevel(a,0),o.addLevel(l,380+4*t),o.addLevel(new ht(n.lo,pc),1300),s.add(o),s.scale.set(t,e/wr,t),s.userData.model="nui-da-"+(su.indexOf(n)%3+1),s}je=Jf(777);const Jc=[],mi=[],gs=4400;for(let i=0;i<22;i++){let t,e;do t=(je()*2-1)*gs/2,e=(je()*2-1)*gs/2;while(Math.hypot(t,e)<420||t>-150&&t<1500&&Math.abs(e)<260);const n=new me,s=1+Math.floor(je()*4);for(let o=0;o<s;o++){const r=30+je()*60,a=ZS(i*3.7+o*1.3,r,70+je()*160),l=(je()-.5)*200,c=(je()-.5)*150;a.position.set(l,-1,c),a.rotation.y=je()*6.28,n.add(a),mi.push({grp:n,ox:l,oz:c,R:r*1.25})}n.position.set(t,0,e),xn.add(n),Jc.push(n)}const Ec=(()=>{const{grp:i,cols:t}=RS({ROCK_MAT:pc,TREE_GEO:Zc,TREE_MAT:Kc,fbm3:ms,hash3:zn,smooth:ri,isMobile:Kn});i.position.set(600,0,-230);for(let e=mi.length-1;e>=0;e--){const n=mi[e];if(Math.hypot(n.grp.position.x+n.ox-600,n.grp.position.z+n.oz+230)<n.R+70){const s=n.grp.children.find(o=>o.position.x===n.ox&&o.position.z===n.oz);s&&(s.visible=!1),mi.splice(e,1)}}for(const e of t)mi.push({grp:i,...e});return xn.add(i),Jc.push(i),i})(),dg=MS({scene:xn,towers:mi,renderer:Rn,isMobile:Kn,TREE_GEO:Zc,TREE_MAT:Kc,vr:se}),Ac=[];function JS(i){const t=new me,e=new Ke({color:i?12986408:3046706,roughness:.45,roughnessMap:Ws,clearcoat:.5}),n=nn(.6,.72,1.6,e,24);n.position.y=.3,t.add(Mn(n));const s=nn(.62,.62,.14,Ot.white,24);s.position.y=.85,t.add(s);const o=i?nn(.38,.38,.6,e,20):new ht(new bo(.45,.7,20),e);o.position.y=1.45,t.add(Mn(o));const r=new En({color:i?16724016:3211104}),a=new ht(new fn(.1,10,8),r);return a.position.y=1.9,t.add(a),t.userData={lm:r,base:new Ft(i?16724016:3211104),ph:je()*6},t}for(let i=0;i<8;i++)for(const t of[!0,!1]){const e=JS(t);e.position.set(160+i*140,0,(t?-1:1)*(32+i%3*6)+Math.sin(i)*25),xn.add(e),Ac.push(e)}const Qc=(()=>{const t=new Float32Array(4200);for(let s=0;s<1400;s++){const o=je()*2-1,r=je()*6.283,a=Math.abs(o)*.95+.05,l=Math.sqrt(1-a*a);t.set([Math.cos(r)*l*3800,a*3800,Math.sin(r)*l*3800],s*3)}const e=new Je;e.setAttribute("position",new Oe(t,3));const n=new jr(e,new Of({color:16777215,size:1.6,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1}));return xn.add(n),n})(),QS=3,Pr=7,At={mode:"truyen",started:!1,over:!1,t0:0,tEnd:0,score:0,caught:0,checked:0,uytin:100,act:!1,focus:null,storm:1,stormTo:1,bolt:!0,flash:0,flash2:0,nextBolt:6,siren:!1,mood:"tuan",perf:{acc:0,n:0,pr:Rn.getPixelRatio()}},ou=we("toasts"),Go=we("act"),C0=Go.querySelector("span"),P0=we("obj");function An(i,t=""){const e=document.createElement("div");for(e.className="toast "+t,e.textContent=i,ou.appendChild(e);ou.children.length>2;)ou.firstChild.remove();setTimeout(()=>{e.style.opacity=0,setTimeout(()=>e.remove(),600)},Math.min(3800,1800+i.length*20))}function Rc(i,t,e,n,s,o,r,a){const l=Cr;Cr=(Cr+1)%Rs,Xi[l*3]=i,Xi[l*3+1]=t,Xi[l*3+2]=e,os[l*3]=n,os[l*3+1]=s,os[l*3+2]=o,Sr[l]=0,wc[l]=r,sd[l]=a}const dn={cabin:new Ct({color:15328470,roughness:.75,roughnessMap:Ws}),white:new Ct({color:15790314,roughness:.55,roughnessMap:Ws}),win:new Ct({color:1775378,emissive:16760944,emissiveIntensity:1.4,roughness:.2}),glass:new Ke({color:726560,roughness:.05,transmission:0,clearcoat:1,envMapIntensity:1.5}),tarp:[1920908,3099178,8018474].map(i=>new Ct({color:i,roughness:.92})),net:new Ct({color:3103290,roughness:1}),pole:new Ct({color:6112816,roughness:.8}),steel:new Ct({color:9081755,roughness:.45,metalness:.7}),dark:new Ct({color:1842979,roughness:.55,metalness:.2}),hatch:new Ct({color:3104074,roughness:.7,roughnessMap:Ws}),box:[11879724,2781096,13213754].map(i=>new Ct({color:i,roughness:.6,roughnessMap:Ws}))},tw={},ew=i=>tw[i]||=new En({color:new Ft(i).multiplyScalar(4)}),hd=new fn(1,8,6);function ru(i,t){const s=document.createElement("canvas");s.width=1024,s.height=256;const o=s.getContext("2d"),r=256*.62;if(i==="go"){const l=["#6e4526","#5e3a20","#7a4e2c","#53331c"];for(let c=0;c<256;c+=22)o.fillStyle=l[(c/22|0)%4],o.fillRect(0,c,1024,22),o.fillStyle="rgba(20,10,4,.55)",o.fillRect(0,c,1024,2);for(let c=0;c<900;c++){const h=se()*256;o.strokeStyle=`rgba(${se()<.5?"30,16,6":"150,100,60"},${(.08+se()*.15).toFixed(2)})`,o.lineWidth=1+se()*1.5,o.beginPath(),o.moveTo(se()*1024,h),o.bezierCurveTo(se()*1024,h+(se()-.5)*6,se()*1024,h+(se()-.5)*6,se()*1024,h),o.stroke()}for(let c=30;c<1024;c+=70+se()*40)o.fillStyle="rgba(15,8,3,.35)",o.fillRect(c,0,2,256);o.fillStyle="#1f5f9a",o.fillRect(0,0,1024,16),o.fillStyle="#e8e2d0",o.fillRect(0,16,1024,5),o.fillStyle="rgba(25,30,20,.55)",o.fillRect(0,r+10,1024,256)}else if(i==="hang"){o.fillStyle="#20303f",o.fillRect(0,0,1024,256),o.fillStyle="#8a2a22",o.fillRect(0,r,1024,256),o.fillStyle="#e7e7e2",o.fillRect(0,r-5,1024,4),o.fillStyle="#d8d4c8",o.fillRect(0,0,1024,10);for(let l=0;l<1024;l+=64)o.fillStyle="rgba(0,0,0,.25)",o.fillRect(l,10,2,r-15);for(let l=0;l<90;l++){const c=se()*1024,h=20+se()*90,d=o.createLinearGradient(0,10,0,10+h);d.addColorStop(0,`rgba(150,80,40,${(.2+se()*.3).toFixed(2)})`),d.addColorStop(1,"rgba(150,80,40,0)"),o.fillStyle=d,o.fillRect(c,10,1+se()*3,h)}}else o.fillStyle="#3a4048",o.fillRect(0,0,1024,256),o.fillStyle="#121417",o.fillRect(0,r-10,1024,256),o.fillStyle="#d0661c",o.fillRect(0,26,1024,7),o.fillStyle="#c9ccd0",o.fillRect(0,0,1024,8);for(let l=0;l<500;l++)o.fillStyle=`rgba(${se()<.5?"255,255,255":"0,0,0"},${(.015+se()*.03).toFixed(3)})`,o.fillRect(se()*1024,se()*256,3+se()*25,2+se()*8);t&&(o.save(),o.font=`800 ${i==="toc"?30:34}px "Be Vietnam Pro", Arial, sans-serif`,o.textBaseline="middle",o.fillStyle=i==="go"?"#f3ecd8":"#f2f2f2",o.fillText(t,1024*.66,256*(i==="go"?.28:.3)),o.restore());const a=new mn(s);return a.colorSpace=ke,a.anisotropy=8,a}const nw=(()=>{const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#9c7a4a",t.fillRect(0,0,128,128);for(let n=0;n<128;n+=8)for(let s=0;s<128;s+=8)t.fillStyle=(s+n)/8%2?"rgba(60,40,15,.35)":"rgba(255,230,180,.12)",t.fillRect(s,n,8,8);const e=new mn(i);return e.colorSpace=ke,e.wrapS=e.wrapT=Wn,e.repeat.set(6,3),e})();function mc(i,t,e,n=.75){const s=-i/2,o=i/2,r=28,a=x=>1.3+n*Math.pow(Math.max(0,(x-s)/i),2.2),l=x=>{const v=(x-(o-.38*i))/(.38*i);return v>0?-.75+1.9*Math.pow(v,1.7):-.75+.3*Math.max(0,1-(x-s)/2)},c=[];for(let x=0;x<=r;x++){const v=s+i*x/r;c.push(new Rt(v,a(v)))}for(let x=r;x>=0;x--){const v=s+i*x/r;c.push(new Rt(v,l(v)))}let h=new Br(new Gs(c),{depth:t,bevelEnabled:!1,steps:1});h.translate(0,0,-t/2);const d=h.attributes.position;for(let x=0;x<d.count;x++){const v=d.getX(x),g=d.getY(x),u=(v-(o-.42*i))/(.42*i),_=u>0?Math.sqrt(Math.max(.0025,1-u*u)):1,y=.86+.14*ri(s,s+2.5,v),P=Math.min(1,Math.max(0,(g-l(v))/(a(v)-l(v))));d.setZ(x,d.getZ(x)*_*y*(.3+.7*Math.sqrt(P)))}h.deleteAttribute("normal"),h.deleteAttribute("uv"),h=$m(h,.7);const f=h.attributes.position,m=new Float32Array(f.count*2),p=1.3+n;for(let x=0;x<f.count;x++)m[x*2]=(f.getX(x)-s)/i,m[x*2+1]=(f.getY(x)+.75)/(p+.75);return h.setAttribute("uv",new Oe(m,2)),new ht(h,e)}function iw(i,t,e){const n=new me;n.rotation.order="YXZ";const s=(c,h,d,f)=>(c.position.set(h,d,f),n.add(c),c),o=(c,h,d,f,m)=>{const p=s(new ht(hd,ew(c)),d,f,m);return p.scale.setScalar(h),p.userData.lamp=!0,p},r=c=>new Ct({roughness:t==="toc"?.35:.8,metalness:t==="hang"?.25:0,...c}),a=(c,h,d,f)=>{for(let m=0;m<h;m++){const p=1.5+se(),x=.7+se()*.6;Mn(s(Se(p,x,d,dn.tarp[Math.floor(se()*3)]),c+m*2,f+x/2,(se()-.5)*.3)).rotation.y=(se()-.5)*.12}};let l;if(t==="toc"){l=11+se()*1.5;const c=3.3,h=ru("toc",e),d=Mn(mc(l,c,r({map:h}),.45));d.scale.y=.62,n.add(d),s(Se(l*.9,.06,c*.8,dn.dark),0,.82,0);const f=-l*.08;Mn(s(Se(1.3,.9,1.6,dn.white),f,1.25,0));const m=s(Se(.06,.6,1.7,dn.glass),f+.75,1.85,0);m.rotation.z=-.6,s(Se(1.8,.08,2,dn.dark),f-.3,2.5,0);for(const p of[-.9,.9])s(nn(.03,.03,.9,dn.steel,6),f-1.1,2.05,p);for(const p of i?[-.75,0,.75]:[-.5,.5])Mn(s(Se(.55,.9,.42,dn.dark),-l/2-.1,1.05,p)),s(Se(.2,.9,.12,dn.dark),-l/2-.15,.3,p);i&&a(f+1.6,2,c*.6,.85),o(16722474,.08,f+.4,1.75,-.85),o(2817898,.08,f+.4,1.75,.85),o(16777215,.08,f-1.1,2.6,0)}else if(t==="hang"){l=15+se()*2.5;const c=4.6;Mn(s(mc(l,c,r({map:ru("hang",e)}),.6),0,0,0)),s(Se(l*.92,.06,c*.86,dn.hatch),0,1.38,0);const h=-l/2+2;Mn(s(Se(3,1.6,c*.8,dn.white),h,2.2,0)),Mn(s(Se(2.3,1.1,c*.66,dn.white),h+.2,3.55,0)),s(Se(.05,.45,c*.6,dn.win),h+1.37,3.65,0);for(const p of[-1,1])s(Se(1.8,.4,.05,dn.win),h+.2,3.65,p*(c*.33+.03)),s(Se(2.2,.35,.05,dn.win),h,2.4,p*(c*.4+.03));s(Se(2.6,.1,c*.74,dn.dark),h+.2,4.15,0),Mn(s(nn(.32,.38,1.4,dn.box[0],12),h-.9,4.6,0)),s(nn(.33,.33,.25,dn.dark,12),h-.9,5.25,0);const d=1.2;if(Mn(s(Se(l*.42,.75,c*.7,dn.hatch),d,1.75,0)),i)a(d-2.5,3,c*.62,2.1);else for(let p=0;p<2;p++)Mn(s(Se(2.6,1.1,1.3,dn.box[Math.floor(se()*3)]),d-1.6+p*3,2.68,(se()-.5)*1.2));const f=l/2-3.6;Mn(s(nn(.12,.16,5.2,dn.box[2],10),f,3.9,0));const m=s(nn(.07,.09,5,dn.box[2],8),f-2.1,3.4,0);m.rotation.z=-1.2,o(16777215,.13,f,6.6,0),o(16722474,.1,h+1.2,4.25,-c*.37),o(2817898,.1,h+1.2,4.25,c*.37),o(16777215,.09,-l/2+.2,2,0)}else{l=13+se()*3.5;const c=4+se()*.8;Mn(s(mc(l,c,r({map:ru("go",e),bumpMap:null})),0,0,0)),s(Se(l*.9,.06,c*.82,dn.pole),0,1.35,0);const h=-l/2+2.3,d=c*.7;Mn(s(Se(2.6,1.8,d,dn.cabin),h,2.2,0)),s(Se(3,.12,d+.35,dn.pole),h,3.15,0),s(Se(.05,.55,d*.8,dn.win),h+1.32,2.6,0);for(const x of[-1,1])s(Se(1.5,.45,.05,dn.win),h,2.6,x*(d/2+.03));const f=l*.36,m=new ht(new rn(c*.42,c*.42,f,20,1,!0,0,Math.PI),new Ct({map:nw,roughness:.95,side:bn}));m.rotation.z=Math.PI/2,m.scale.set(.7,1,.78),Mn(s(m,h+1.3+f/2,1.55,0));const p=l*.14;if(Mn(s(nn(.07,.1,6.5,dn.pole,8),p,4.4,0)),o(16777215,.14,p,7.7,0),o(16722474,.11,h+1,3.3,-d/2),o(2817898,.11,h+1,3.3,d/2),o(16777215,.09,-l/2+.2,1.9,0),i)a(l*.2,2,c*.55,1.35);else if(s(new ht(new fn(1,12,8),dn.net),l*.3,1.45,0).scale.set(1.4,.45,1),se()<.8)for(const[v,g]of[[l/2-.6,2.4],[h-1.4,3.4]])for(let u=1;u<=5;u++){const _=u/6;o(16773320,.13,p+(v-p)*_,7.5+(g-7.5)*_-Math.sin(_*Math.PI)*.5,0)}}return n.userData.kind=t,{g:n,L:l}}const L0=["18.000 bao thuốc lá ngoại không hoá đơn","25.000 lít dầu DO không rõ nguồn gốc","3,2 tấn nội tạng động vật đông lạnh không kiểm dịch","1.200 kg pháo nổ"],sw=[!1,!0,!1,!1,!0,!1,!0],Ji=[],I0=["go","hang","go","toc","go","hang","toc"];for(let i=0;i<Pr;i++){const t=sw[i];let e=0,n=0,s=0,o;do{const d=i/Pr*Math.PI*2+je()*.6,f=380+je()*1100;e=Math.cos(d)*f,n=Math.sin(d)*f,o=mi.every(m=>Math.hypot(e-m.grp.position.x-m.ox,n-m.grp.position.z-m.oz)>m.R+70)}while(!o&&++s<60);const r=`QN-${9e4+Math.floor(je()*9999)}-TS`,a=t&&je()<.5,{g:l,L:c}=iw(t,I0[i],a?"":r);xn.add(l);const h=document.createElement("div");h.className="mk",we("marks").appendChild(h),Ji.push({g:l,L:c,lau:t,el:h,pos:new C(e,0,n),head:je()*6.28,v:1,vmax:11.5+je()*1.5,d:1e9,state:"troi",res:"",prog:0,wander:je()*100,known:!1,warned:!1,lost:!1,sneaky:t&&i===Pr-1,name:a?"không số hiệu":r,kind:I0[i],cargo:t?L0.splice(Math.floor(je()*L0.length),1)[0]:"",txt:""})}const nl=new me;nl.position.set(.5,4.92,0);un.add(nl);nl.add(Se(.28,.1,1,Ot.black));const il=new ht(hd,new En({color:2117887})),sl=new ht(hd,new En({color:16719904}));il.scale.setScalar(.11);sl.scale.setScalar(.11);il.position.set(0,.1,-.33);sl.position.set(0,.1,.33);nl.add(il,sl);const Cc=new el(3170559,0,45,1.6);Cc.position.set(.5,5.6,0);un.add(Cc);const Pc=fg(3828735),Lc=fg(16726570);Pc.position.copy(il.position);Lc.position.copy(sl.position);nl.add(Pc,Lc);const pf=new on({uniforms:{uC:{value:new Ft},uA:{value:0}},side:ei,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform vec3 uC; uniform float uA; varying vec3 vD;
    void main(){ float a = uA * (1. - 0.55 * smoothstep(0.02, 0.6, vD.y)); gl_FragColor = vec4(uC, a); }`}),th=new ht(new fn(3e3,32,16),pf);th.renderOrder=1;xn.add(th);const eh=Kn?1800:3600,lo=70,Fo=new Float32Array(eh*3),pg=new Float32Array(eh*6);for(let i=0;i<eh;i++)Fo.set([(je()*2-1)*lo,je()*55-15,(je()*2-1)*lo],i*3);const ud=new Je;ud.setAttribute("position",new Oe(pg,3).setUsage(Jn));const mg=new Bc({color:11123919,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),Lr=new kf(ud,mg);Lr.frustumCulled=!1;xn.add(Lr);function ow(i){if(Lr.visible=At.storm>.03,mg.opacity=.3*At.storm,!Lr.visible)return;Lr.position.copy(Le.position);const t=-6,e=3,n=24,s=o=>o>lo?o-2*lo:o<-lo?o+2*lo:o;for(let o=0;o<eh;o++){const r=o*3;let a=Fo[r+1]-n*i,l=s(Fo[r]+t*i),c=s(Fo[r+2]+e*i);a<-15&&(a+=55,l=(Math.random()*2-1)*lo,c=(Math.random()*2-1)*lo),Fo[r]=l,Fo[r+1]=a,Fo[r+2]=c,pg.set([l,a,c,l+t*.05,a-1.2,c+e*.05],o*6)}ud.attributes.position.needsUpdate=!0}const Ir=i=>440*Math.pow(2,(i-69)/12),rw={tuan:[[50,53,57,60],[48,52,55,62],[47,50,55,59],[45,50,53,57]],duoi:[[50,53,57,62],[46,50,53,58],[48,52,55,60],[45,49,52,57]],sang:[[50,54,57,62],[45,49,52,57],[47,50,54,59],[43,47,50,55]]},gg={tuan:72,duoi:120,sang:80};function aw(i){const t=i.createGain();t.gain.value=0,t.connect(i.destination);const e=i.createBuffer(2,i.sampleRate*2.6,i.sampleRate);for(let m=0;m<2;m++){const p=e.getChannelData(m);for(let x=0;x<p.length;x++)p[x]=(Math.random()*2-1)*Math.pow(1-x/p.length,3)}const n=i.createConvolver();n.buffer=e;const s=i.createGain();s.gain.value=.4,n.connect(s).connect(t);const o=i.createGain();o.connect(t),o.connect(n);const r=i.createGain();r.gain.value=0,r.connect(i.destination);const a=(m,p,x)=>{const v=i.createBufferSource();v.buffer=We.buf,v.loop=!0,v.playbackRate.value=.7+Math.random()*.6;const g=i.createBiquadFilter();g.type=m,g.frequency.value=p,g.Q.value=x;const u=i.createGain();return u.gain.value=0,v.connect(g).connect(u).connect(r),v.start(),u},l=a("highpass",1600,.4),c=a("bandpass",380,.8),h=i.createOscillator();h.type="square";const d=i.createBiquadFilter();d.type="lowpass",d.frequency.value=1800;const f=i.createGain();f.gain.value=0,h.connect(d).connect(f).connect(i.destination),h.start(),We.mus={out:t,bus:o,next:i.currentTime+.2,step:0},We.wx={wout:r,rainG:l,windG:c,so:h,sirG:f},setInterval(lw,60)}function lw(){const i=We&&We.mus;if(!i)return;const t=We.ctx;for(i.next<t.currentTime&&(i.next=t.currentTime+.05);i.next<t.currentTime+.25;)uw(i.step,i.next),i.next+=30/gg[At.mood],i.step++}function yo(i,t,e,n){const s=We.ctx.createGain();return s.gain.setValueAtTime(1e-4,i),s.gain.linearRampToValueAtTime(t,i+e),s.gain.exponentialRampToValueAtTime(1e-4,i+n),s.connect(We.mus.bus),s}function Dr(i,t,e,n,s,o=0){const r=We.ctx.createOscillator();return r.type=i,r.frequency.value=t,r.detune.value=o,r.connect(s),r.start(e),r.stop(e+n+.1),r}function cw(i,t,e,n){const s=We.ctx,o=s.createBiquadFilter();o.type="lowpass",o.frequency.value=n,o.connect(yo(t,.026,.9,e+1.2));for(const r of[-7,7])Dr("sawtooth",Ir(i),t,e+1.2,o,r)}function au(i,t,e){const n=yo(t,e,.005,1.1);Dr("triangle",Ir(i),t,1.1,n),Dr("sine",Ir(i)*2,t,.6,yo(t,e*.35,.005,.6))}function D0(i,t,e,n,s,o){const r=We.ctx,a=r.createBufferSource();a.buffer=We.buf;const l=r.createBiquadFilter();l.type=i,l.frequency.value=t,l.Q.value=e,a.connect(l).connect(yo(n,s,.002,o)),a.start(n,Math.random()),a.stop(n+o+.05)}function hw(i){const t=We.ctx,e=t.createOscillator();e.frequency.setValueAtTime(120,i),e.frequency.exponentialRampToValueAtTime(42,i+.14),e.connect(yo(i,.45,.003,.3)),e.start(i),e.stop(i+.35)}function uw(i,t){const e=At.mood,n=i%8,s=rw[e][Math.floor(i/8)%4],o=240/gg[e];n===0&&s.forEach(r=>cw(r,t,o,e==="duoi"?1100:e==="sang"?1600:750)),e==="duoi"?(Dr("triangle",Ir(s[0]-12),t,.2,yo(t,.14,.005,.22)),(n===0||n===3||n===4)&&hw(t),(n===2||n===6)&&D0("bandpass",1900,.8,t,.16,.16),D0("highpass",7500,.5,t,n%2?.035:.06,.05),au(s[i*3%4]+12,t,.04)):e==="tuan"?(n===0&&Dr("triangle",Ir(s[0]-12),t,o,yo(t,.1,.05,o)),n%2===0&&Math.random()<.7&&au(s[(i/2|0)%4]+(Math.random()<.3?24:12),t,.035)):(n===0&&Dr("triangle",Ir(s[0]-12),t,o,yo(t,.09,.1,o)),au(s[n%4]+(n<4?12:24),t,.03))}function fw(i){if(!We||!We.wx)return;const t=We.ctx,e=t.currentTime+i;for(const[n,s,o,r]of[["lowpass",150,.9,4],["bandpass",900,i<1?.35:.08,.5]]){const a=t.createBufferSource();a.buffer=We.buf,a.playbackRate.value=.5;const l=t.createBiquadFilter();l.type=n,l.frequency.value=s;const c=t.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.linearRampToValueAtTime(o,e+.06),c.gain.exponentialRampToValueAtTime(1e-4,e+r),a.connect(l).connect(c).connect(We.wx.wout),a.start(e),a.stop(e+r+.1)}}const dw=i=>Math.atan2(Math.sin(i),Math.cos(i));function pw(i){let t=!1;for(const e of Ji){const n=e.pos.x-ut.pos.x,s=e.pos.z-ut.pos.z,o=Math.hypot(n,s);e.d=o,o<260&&(e.known=!0),e.state==="troi"&&e.lau&&!e.sneaky&&At.started&&!At.over&&o<(e.lost?260:170)&&(e.state="chay",e.warned=!1,An(`Tàu ${e.name} phát hiện tàu Hải quan, tăng tốc bỏ chạy! Đuổi theo!`,"bad"));let r=e.head,a=1.2,l=.12;e.state==="troi"||e.state==="xong"&&e.res==="ok"?r=e.head+Math.sin(Ie*.07+e.wander)*.6:e.state==="chay"?(t=!0,l=.5,r=Math.atan2(-s,n)+Math.sin(Ie*.45+e.wander)*.55,a=o>700?6:e.vmax,o>1300&&(e.state="troi",e.lost=!0,An(`Tàu ${e.name} đã chạy khỏi tầm bám. Tiếp tục tuần tra, gặp lại thì chặn.`,"info"))):a=0;let c=Math.cos(r),h=-Math.sin(r);for(const A of mi){const w=e.pos.x-A.grp.position.x-A.ox,T=e.pos.z-A.grp.position.z-A.oz,S=Math.hypot(w,T),b=A.R+90-S;b>0&&(c+=w/S*b/35,h+=T/S*b/35),S<A.R+8&&(e.pos.x+=w/S*(A.R+8-S),e.pos.z+=T/S*(A.R+8-S))}if(a>0){r=Math.atan2(-h,c);const A=dw(r-e.head);e.head+=Math.max(-l*i,Math.min(l*i,A))}e.v+=(a-e.v)*(1-Math.exp(-i*(a>e.v?.6:e.state==="dung"?.9:.35)));const d=Math.cos(e.head),f=-Math.sin(e.head);if(e.pos.x+=d*e.v*i,e.pos.z+=f*e.v*i,o<13&&o>.01){const A=n/o,w=s/o,T=13-o;e.pos.x+=A*T*.6,e.pos.z+=w*T*.6,ut.pos.x-=A*T*.4,ut.pos.z-=w*T*.4,Math.abs(ut.v)>2&&(Qe.shake=Math.min(1,Math.abs(ut.v)/12)),ut.v*=.9}const m=e.pos.x,p=e.pos.z,x=re.amp,v=e.L*.35,g=Si(m+d*v,p+f*v,Ie,x),u=Si(m-d*v,p-f*v,Ie,x),_=Si(m-f*2,p+d*2,Ie,x),y=Si(m+f*2,p-d*2,Ie,x);e.g.position.set(m,(g+u+_+y)/4-.15,p),e.g.rotation.set(-Math.atan2(_-y,4)*.7,e.head,Math.atan2(g-u,v*2)*.8+(e.v>6?.04:0));const P=Math.min(1,e.v/9);if(o<900&&P>.1){let A=70*P*i;for(;A>0;){if(A>=1||Math.random()<A){const w=Math.random()<.5?-1:1,T=m-d*e.L*.48,S=p-f*e.L*.48;Rc(T+(Math.random()-.5)*2,e.g.position.y+.1,S+(Math.random()-.5)*2,-d*1.5,.4+Math.random()*1.2*P,-f*1.5,2.2+Math.random()*2,.5+Math.random()*.6);const b=m+d*e.L*.38,L=p+f*e.L*.38;P>.5&&Rc(b-f*w*1.6,e.g.position.y+.2,L+d*w*1.6,-f*w*2.5*P,1+Math.random()*2*P,d*w*2.5*P,.7,.35)}A-=1}}}At.over||(At.mood=t?"duoi":"tuan")}function mw(i){i.state="dung",At.score+=50,An(`Tàu ${i.name} đã dừng máy. Áp sát, giảm tốc để kiểm tra.`,"info")}function fd(i,t=!1){if(!t&&lu&&!lu.isOpen()){i.prog=0,lu.open(i);return}At.checked++,i.state="xong",i.lau?(i.res="giu",At.caught++,At.score+=300,An(`Kiểm tra tàu ${i.name}: phát hiện ${i.cargo}. Tạm giữ tàu, lập biên bản!`,"good"),In.seize(i.cargo,`Tàu ${i.name}`)):(i.res="ok",At.score+=60,An(`Tàu ${i.name}: giấy tờ đầy đủ, hải sản đúng khai báo. Cho tàu đi tiếp.`,"info"))}function N0(i,t){const e=At.uytin;At.uytin=Math.max(0,Math.min(100,At.uytin+i)),t&&At.uytin!==e&&An(`${t} (${i>0?"+":""}${i} uy tín)`,i<0?"bad":"good")}function gw(i,t){if(t.khamThua&&N0(-4*t.khamThua,`Khám kỹ tàu hợp lệ ${t.khamThua} chỗ, làm chậm hành trình của dân`),t.kq==="thay"){At.checked++,i.state="xong",i.res="giu",At.caught++;const e=t.luot===1?200:100;At.score+=300+e,An(`Phát hiện ${i.cargo} cất giấu trên tàu ${i.name}! Tạm giữ tàu, lập biên bản. Thưởng khám đúng +${e}.`,"good"),In.seize(i.cargo,`Tàu ${i.name}`,t.luot===1?1:0)}else t.kq==="sot"?(i.state="chay",i.sneaky=!1,i.lost=!1,i.warned=!1,i.prog=0,At.score=Math.max(0,At.score-50),An(`Không tìm ra hàng — tàu ${i.name} lợi dụng sơ hở nổ máy bỏ chạy! Đuổi theo!`,"bad")):t.kq==="lot"?(i.state="troi",i.lost=!0,i.sneaky=!1,i.prog=0,N0(-10,`Bỏ lọt tàu ${i.name}`),setTimeout(()=>An(`Trụ sở: tin báo tàu ${i.name} chở hàng lậu — quay lại chặn bắt!`,"bad"),2500)):(At.checked++,i.state="xong",i.res="ok",At.score+=t.khamThua?20:60,An(`Tàu ${i.name}: giấy tờ đầy đủ, hàng đúng khai báo. Cho tàu đi tiếp.`,"info"))}const lu=LS({toast:An,onResult:gw});function vw(i){At.over=!0,At.tEnd=performance.now()/1e3,At.mood="sang",At.act=!1,Vn.w="quang",(Vn.t==="dem"||Vn.t==="hoanghon")&&(Vn.t="binhminh"),ta(16),An(i||"Đã bắt giữ đủ 3 tàu buôn lậu. Mây tan, trời quang dần trên vịnh…","good"),setTimeout(vg,8e3)}const mf=i=>`${String(Math.floor(i/60)).padStart(2,"0")}:${String(Math.floor(i%60)).padStart(2,"0")}`;function vg(){const i=At.tEnd-At.t0,t=Math.max(0,Math.round(900-i)),e=At.score+t,n=i<420?3:i<720?2:1;we("endBody").innerHTML=`<p class="stars">${"★".repeat(n)}${"☆".repeat(3-n)}</p>
    <div class="stats">
      <div class="stat"><i>Thời gian</i><b>${mf(i)}</b></div>
      <div class="stat"><i>Tàu đã kiểm tra</i><b>${At.checked}/${Pr}</b></div>
      <div class="stat"><i>Điểm nghiệp vụ</i><b>${At.score}</b></div>
      <div class="stat"><i>Thưởng thời gian</i><b>+${t}</b></div>
      ${In.endStats()}
      <div class="stat"><i>Điểm uy tín</i><b>${At.uytin}/100</b></div>
      <div class="stat total"><i>Tổng điểm</i><b>${e} điểm</b></div>
    </div><button id="bbOpen" class="ghost">Xem biên bản thu giữ</button>`,we("bbOpen").onclick=()=>Zf(dd(e)),we("end").hidden=!1}function dd(i=At.score){const t=In.bienBan(),e=(At.over&&At.tEnd?At.tEnd:performance.now()/1e3)-At.t0;let n="Thuyền trưởng";try{n=localStorage.getItem("tuantravinh.ten")||n}catch{}return{secs:e,diem:i,uytin:At.uytin,batGiu:At.caught,kiem:At.checked,nv:Pr,chim:t.chim,khongChe:t.khongChe,log:t.log,mode:t.mode,dot:t.dot,ten:n}}function xw(i){let t=null,e=1e9;for(const c of Ji)if(c.state!=="xong"&&c.d<450){const h=c.d-(c.state==="chay"?300:0);h<e&&(e=h,t=c)}At.focus=t;let n="Tìm tàu lạ trên radar",s=!1,o="";const r=Math.abs(ut.v)*1.944;t&&(t.state==="chay"?(o="dung",s=t.d<75,n=s?"Giữ: ra lệnh dừng tàu":`Đuổi tới dưới 75 m (còn ${Math.round(t.d)} m)`):(o="kt",t.d>=40?n=`Áp sát dưới 40 m (còn ${Math.round(t.d)} m)`:r>7?n="Giảm tốc dưới 7 hải lý/giờ":(s=!0,n="Giữ: kiểm tra tàu"))),At.over&&(s=!1,n="Đã hoàn thành chuyến tuần tra");const a=At.act&&s;At.siren=a&&o==="dung";for(const c of Ji)(c!==t||!a)&&(c.prog=Math.max(0,c.prog-i*.25));a&&(t.prog+=i/(o==="dung"?3.5:2.6),o==="dung"&&!t.warned&&(t.warned=!0,An(`Loa: “Hải quan Việt Nam! Yêu cầu tàu ${t.name} dừng máy để kiểm tra!”`,"info")),o==="kt"&&t.sneaky&&t.prog>.45?(t.sneaky=!1,t.state="chay",t.prog=0,t.warned=!1,An(`Tàu ${t.name} bất ngờ nổ máy bỏ chạy! Đuổi theo!`,"bad")):t.prog>=1&&(t.prog=0,o==="dung"?mw(t):fd(t)));const l=!!t&&!At.over&&(o==="dung"?t.d<75:t.d<40);Go.classList.toggle("hide",!l&&!(t&&t.prog>0)),Go.classList.toggle("off",!s),Go.style.setProperty("--p",t?Math.min(1,t.prog).toFixed(3):0),C0.textContent!==n&&(C0.textContent=n)}const pd={la:["Tàu lạ","#ffd54a"],troi:["chưa kiểm tra","#ffd54a"],chay:["đang bỏ chạy","#ff5252"],dung:["đã dừng máy","#ffa040"],giu:["đã tạm giữ","#4fc3f7"],ok:["hợp lệ","#3ddc84"]},md=i=>i.state==="xong"?i.res:i.state==="troi"&&!i.known?"la":i.state;function Mw(){const i=innerWidth,t=innerHeight;Le.updateMatrixWorld();for(const e of Ji){const n=e.el,s=e===At.focus;if(e.d>1500||e.state==="xong"&&e.d>500){n.style.display="none";continue}Ln.set(e.pos.x,e.g.position.y+9,e.pos.z).project(Le);let o=(Ln.x*.5+.5)*i,r=(-Ln.y*.5+.5)*t,a="";const l=Ln.z>1;if(l||o<0||o>i||r<0||r>t){if(!s){n.style.display="none";continue}let p=o-i/2,x=r-t/2;l&&(p=-p,x=-x);const v=Math.min((i/2-70)/Math.max(Math.abs(p),.001),(t/2-100)/Math.max(Math.abs(x),.001));o=i/2+p*v,r=t/2+x*v,a=`<b style="display:inline-block;transform:rotate(${Math.atan2(x,p)}rad)">➜</b> `}const c=(n.offsetWidth||160)/2+6;o=Math.max(c,Math.min(i-c,o)),r=Math.max(40,r);const[h,d]=pd[md(e)],f=e.known?`Tàu ${e.name}`:"",m=a+(f?`${f} · ${h}`:h)+` · ${Math.round(e.d)} m`;m!==e.txt&&(e.txt=m,n.innerHTML=m),n.style.display="",n.style.borderLeftColor=d,Xc(n,e.d,s,d),n.style.transform=`translate(${o|0}px, ${r|0}px) translate(-50%, -100%)`+(s?" scale(1.12)":"")}}const Tr=we("radar"),yw=Tr.getContext("2d");function _w(){const i=Math.min(devicePixelRatio,2),t=Tr.clientWidth,e=t/2;Tr.width!==t*i&&(Tr.width=Tr.height=t*i);const n=yw;n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,t,t),n.save(),n.beginPath(),n.arc(e,e,e-1,0,7),n.clip();const s=n.createRadialGradient(e,e,0,e,e,e);s.addColorStop(0,"rgba(6,40,40,.32)"),s.addColorStop(1,"rgba(2,14,20,.55)"),n.fillStyle=s,n.fill();const o=1e3,r=(e-4)/o,a=Math.cos(ut.head),l=-Math.sin(ut.head),c=-l,h=a,d=(p,x)=>{const v=p-ut.pos.x,g=x-ut.pos.z;return[e+(v*c+g*h)*r,e-(v*a+g*l)*r]};n.fillStyle="rgba(170,200,170,.5)";for(const p of mi){if(p.land)continue;const[x,v]=d(p.grp.position.x+p.ox,p.grp.position.z+p.oz);n.beginPath(),n.arc(x,v,Math.max(1.5,p.R/1.25*r),0,7),n.fill()}n.beginPath(),[[Ee.x0,Ee.quayZ],[Ee.x1,Ee.quayZ],[Ee.x1,-6e3],[Ee.x0,-6e3]].forEach(([p,x],v)=>{const[g,u]=d(p,x);v?n.lineTo(g,u):n.moveTo(g,u)}),n.fill(),n.strokeStyle="rgba(95,224,200,.22)",n.lineWidth=1;for(const p of[1/3,2/3])n.beginPath(),n.arc(e,e,(e-4)*p,0,7),n.stroke();n.beginPath(),n.moveTo(e,4),n.lineTo(e,t-4),n.moveTo(4,e),n.lineTo(t-4,e),n.strokeStyle="rgba(95,224,200,.1)",n.stroke(),n.strokeStyle="rgba(95,224,200,.45)";for(let p=0;p<36;p++){const x=p*Math.PI/18+ut.head-Math.PI/2,v=e-2,g=e-(p%9===0?9:5);n.beginPath(),n.moveTo(e+Math.cos(x)*v,e+Math.sin(x)*v),n.lineTo(e+Math.cos(x)*g,e+Math.sin(x)*g),n.stroke()}{const p=ut.head-Math.PI/2,x=e-15;n.fillStyle="rgba(255,213,74,.9)",n.font='800 9px "Be Vietnam Pro",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("B",e+Math.cos(p)*x,e+Math.sin(p)*x)}const f=Ie*2.4%(Math.PI*2),m=n.createConicGradient?n.createConicGradient(f-Math.PI/2-.9,e,e):null;m&&(m.addColorStop(0,"rgba(95,224,200,0)"),m.addColorStop(.143,"rgba(95,224,200,.32)"),m.addColorStop(.144,"rgba(95,224,200,0)"),n.fillStyle=m,n.fillRect(0,0,t,t));for(const p of Ji){let[x,v]=d(p.pos.x,p.pos.z);const g=Math.atan2(x-e,-(v-e)),u=((f-g)%6.283+6.283)%6.283;if(Math.hypot(x-e,v-e)>e-6){if(p!==At.focus)continue;const y=Math.atan2(v-e,x-e);x=e+Math.cos(y)*(e-6),v=e+Math.sin(y)*(e-6)}n.globalAlpha=.35+.65*Math.exp(-u*1.3),n.fillStyle=pd[md(p)][1],n.shadowColor=n.fillStyle,n.shadowBlur=6,n.beginPath(),n.arc(x,v,p===At.focus?4:3,0,7),n.fill(),n.shadowBlur=0,p===At.focus&&(n.strokeStyle=n.fillStyle,n.globalAlpha=.8,n.beginPath(),n.arc(x,v,7+Math.sin(Ie*5)*1.5,0,7),n.stroke())}{let[p,x]=d(0,0);if(Math.hypot(p-e,x-e)>e-8){const g=Math.atan2(x-e,p-e);p=e+Math.cos(g)*(e-8),x=e+Math.sin(g)*(e-8)}n.globalAlpha=1,n.fillStyle="#ffd54a",n.font="900 10px sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText("⌂",p,x)}n.globalAlpha=1,In.radar(n,d,e,r),n.globalAlpha=1,n.restore(),n.fillStyle="#fff",n.beginPath(),n.moveTo(e,e-6),n.lineTo(e-4,e+5),n.lineTo(e+4,e+5),n.fill(),n.strokeStyle="rgba(95,224,200,.5)",n.lineWidth=1.5,n.beginPath(),n.arc(e,e,e-1,0,7),n.stroke()}const ja=we("map"),wa=ja.querySelector("canvas"),bw=wa.getContext("2d");function Nr(){ja.hidden=!ja.hidden}function Sw(){const i=Math.min(devicePixelRatio,2),t=innerWidth,e=innerHeight;(wa.width!==t*i||wa.height!==e*i)&&(wa.width=t*i,wa.height=e*i);const n=bw;n.setTransform(i,0,0,i,0,0),n.clearRect(0,0,t,e);const s=Math.min(t,e)/2/2e3,o=t/2,r=e/2,a=(p,x)=>[o+(p-ut.pos.x)*s,r+(x-ut.pos.z)*s];n.strokeStyle="rgba(120,170,220,.12)",n.lineWidth=1;const l=Math.floor((ut.pos.x-4e3)/500)*500,c=Math.floor((ut.pos.z-4e3)/500)*500;for(let p=0;p<17;p++){const[x]=a(l+p*500,0),[,v]=a(0,c+p*500);n.beginPath(),n.moveTo(x,0),n.lineTo(x,e),n.stroke(),n.beginPath(),n.moveTo(0,v),n.lineTo(t,v),n.stroke()}n.fillStyle="#4f6b4a";for(const p of mi){if(p.land)continue;const[x,v]=a(p.grp.position.x+p.ox,p.grp.position.z+p.oz);n.beginPath(),n.arc(x,v,p.R/1.25*s,0,7),n.fill()}{const[p,x]=a(Ee.x0,-6e3),[v,g]=a(Ee.x1,Ee.quayZ);n.fillStyle="#5b6f4f",n.fillRect(p,x,v-p,g-x)}for(const p of Ac){const[x,v]=a(p.position.x,p.position.z);n.fillStyle=p.userData.base.r>.5?"#e53935":"#43a047",n.fillRect(x-1.5,v-1.5,3,3)}n.font="600 12px -apple-system,Segoe UI,Roboto,Arial",n.textAlign="center";for(const p of Ji){const[x,v]=a(p.pos.x,p.pos.z),[g,u]=pd[md(p)];n.fillStyle=u,n.beginPath(),n.arc(x,v,5,0,7),n.fill(),n.fillText(p.known?`${p.name} · ${g}`:g,x,v-9)}In.map(n,a);{const[p,x]=a(0,0);n.fillStyle="#ffd54a",n.font="800 13px -apple-system,Segoe UI,Roboto,Arial",n.fillText("⌂ Trụ sở · sửa tàu",p,x-14),n.beginPath(),n.arc(p,x,5,0,7),n.fill()}if(ee.follow&&ee.follow.kind==="diem"){const[p,x]=a(ee.follow.ref.x,ee.follow.ref.z),[v,g]=a(ut.pos.x,ut.pos.z);n.strokeStyle="rgba(255,213,74,.8)",n.setLineDash([6,6]),n.beginPath(),n.moveTo(v,g),n.lineTo(p,x),n.stroke(),n.setLineDash([]),n.beginPath(),n.arc(p,x,9,0,7),n.stroke()}const[h,d]=a(ut.pos.x,ut.pos.z),f=Math.cos(ut.head),m=-Math.sin(ut.head);n.fillStyle="#fff",n.beginPath(),n.moveTo(h+f*11,d+m*11),n.lineTo(h-f*7-m*6,d-m*7+f*6),n.lineTo(h-f*7+m*6,d-m*7-f*6),n.fill(),n.fillStyle="rgba(255,255,255,.85)",n.font="700 14px -apple-system,Segoe UI,Roboto,Arial",n.fillText("B",t-30,90),n.fillText("▲",t-30,74),n.textAlign="left",n.font="12px -apple-system,Segoe UI,Roboto,Arial",n.fillStyle="rgba(255,255,255,.7)",n.fillText("Hải đồ vịnh · ô lưới 500 m · chạm mặt biển để tàu tự chạy tới · ✕ để đóng",16,e-60)}function ww(i,t){pw(i),xw(i),At.storm+=(At.stormTo-At.storm)*(1-Math.exp(-i*.45)),At.nextBolt-=i,At.bolt&&At.storm>.3&&At.nextBolt<=0&&(At.nextBolt=5+Math.random()*11,At.flash=1,At.flash2=.1+Math.random()*.12,fw(.4+Math.random()*2.4)),At.flash2>0&&(At.flash2-=i,At.flash2<=0&&(At.flash=Math.max(At.flash,.85))),At.flash*=Math.exp(-i*7);const e=At.flash*At.storm;Rn.toneMappingExposure=re.exp+e*1.3,Qf.intensity=re.hemi+e*2.5,$c.uniforms.uLit.value.setHex(re.sunCol).multiplyScalar(re.cbr).addScalar(e*.9),Qc.material.opacity=Math.max(0,re.night-.3)*1.3*(1-At.storm)*re.starF,ow(i),th.position.copy(Le.position);const n=Ie*3.5%2<1;il.material.color.setRGB(.12,.3,1).multiplyScalar(At.siren&&n?8:.3),sl.material.color.setRGB(1,.12,.1).multiplyScalar(At.siren&&!n?8:.3),Cc.color.setHex(n?3170559:16724e3),Cc.intensity=At.siren?40:0;const s=Math.pow(Math.max(0,Math.sin(Ie*22)),2),o=1.6+re.night*2.2;if(Pc.material.opacity=At.siren&&n?.5+.5*s:0,Lc.material.opacity=At.siren&&!n?.5+.5*s:0,Pc.scale.setScalar(o*(.8+.4*s)),Lc.scale.setScalar(o*(.8+.4*s)),We&&We.wx){const a=We.ctx.currentTime,l=We.wx,c=bs?1:0;We.mus.out.gain.setTargetAtTime(c*.6,a,.3),l.wout.gain.setTargetAtTime(c,a,.3),l.rainG.gain.setTargetAtTime(.13*At.storm,a,.5),l.windG.gain.setTargetAtTime(.09*At.storm*(.6+.4*Math.sin(Ie*.37)*Math.sin(Ie*.11)),a,.5),l.so.frequency.setTargetAtTime(Ie%1<.5?960:720,a,.01),l.sirG.gain.setTargetAtTime(At.siren&&bs?.06:0,a,.05)}if(Mw(),_w(),ja.hidden||Sw(),At.started){const a=(At.over?At.tEnd:t)-At.t0,l=In.mode()==="votan"?`Vô tận · ${In.obj()} · ${mf(a)} · ${At.score} đ`:`Bắt <b>${At.caught}/${QS}</b> · Kiểm ${At.checked}/${Pr} · ${mf(a)} · ${At.score} đ${At.uytin<100?` · Uy tín <b>${At.uytin}</b>`:""}`+In.obj();P0.innerHTML!==l&&(P0.innerHTML=l)}const r=At.perf;if(r.acc+=i,r.n++,r.acc>2.5){const a=r.acc/r.n*1e3;r.acc=0,r.n=0,a>24&&At.started&&(Ai.enabled?(Ai.enabled=!1,we("bAO").classList.remove("on")):r.pr>.75&&(r.pr=Math.max(.75,r.pr-.2),Rn.setPixelRatio(r.pr),Ks.setPixelRatio(r.pr)))}}addEventListener("keydown",i=>{(i.code==="Space"||i.code==="KeyE")&&(At.act=!0),i.code==="KeyB"&&Nr(),i.code==="KeyM"&&we("bSnd").click()});addEventListener("keyup",i=>{(i.code==="Space"||i.code==="KeyE")&&(At.act=!1)});Go.addEventListener("pointerdown",i=>{Go.setPointerCapture(i.pointerId),At.act=!0,Cs()});for(const i of["pointerup","pointercancel"])Go.addEventListener(i,()=>At.act=!1);ja.addEventListener("pointerdown",i=>{if(i.target.closest("#mapClose")){Nr();return}if(!At.started){Nr();return}const t=Math.min(innerWidth,innerHeight)/2/2e3,e=ut.pos.x+(i.clientX-innerWidth/2)/t,n=ut.pos.z+(i.clientY-innerHeight/2)/t;if(mi.some(s=>Math.hypot(e-s.grp.position.x-s.ox,n-s.grp.position.z-s.oz)<s.R+8)){An("Điểm đó là đất liền hoặc núi đá — chọn điểm trên mặt biển.","bad");return}ee.follow={kind:"diem",ref:{x:e,z:n},name:"Điểm đã chọn trên hải đồ"},ee.tapHead=null,ee.holdHead=null,Cs(),Dc(660,.08),Nr(),An(`Tự chạy tới điểm đã chọn · ${Math.round(Math.hypot(e-ut.pos.x,n-ut.pos.z))} m. Chạm bánh lái hoặc ga để thôi.`,"info")});const Tw="#cdFire, #cdMis, #cdItems button, #act, .pad, canvas:not(#radar)";document.addEventListener("touchstart",i=>{i.target.closest&&i.target.closest(Tw)&&i.preventDefault()},{passive:!1});document.addEventListener("contextmenu",i=>i.preventDefault());we("bMap").onclick=Nr;Tr.addEventListener("click",Nr);const gf=we("menu");we("bMenu").onclick=()=>gf.classList.toggle("open");addEventListener("pointerdown",i=>{gf.contains(i.target)||gf.classList.remove("open")});we("bAgain").onclick=()=>location.reload();we("bMore").onclick=()=>{we("end").hidden=!0,In.endless()};const Ks=new rb(Rn,new Ti(innerWidth,innerHeight,{type:Ui,samples:4}));Ks.addPass(new ab(xn,Le));const Ai=new vs(xn,Le,innerWidth,innerHeight);Ai.updateGtaoMaterial({radius:.7,distanceExponent:1.5,thickness:1.2,scale:1.1,samples:16});Ai.blendIntensity=1;{const i=[qc,vo,_s,Qc,od,cd,id,Lr,th],t=Ai.render.bind(Ai);Ai.render=(...e)=>{const n=i.concat(In.aoHide()),s=n.map(o=>o.visible);n.forEach(o=>o.visible=!1),t(...e),n.forEach((o,r)=>o.visible=s[r])}}Ai.enabled=!Kn;Ks.addPass(Ai);const xg=new Yf({uniforms:{tDiffuse:{value:null},uPx:{value:new Rt(1/innerWidth,1/innerHeight)}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; varying vec2 vUv;
    uniform vec2 uPx;
    bool bad(vec4 c){ return any(isnan(c)) || any(isinf(c)); }
    // điểm lỗi (NaN/vô cực) → mượn màu điểm lành gần nhất (tìm xa dần tới 12 điểm ảnh) thay vì tô đen: không còn chấm/ô đen nhấp nháy
    void main(){ vec4 c = texture2D(tDiffuse, vUv);
      if (bad(c)) { c = vec4(0., 0., 0., 1.);
        for (int k = 1; k <= 4; k++) { float r = float(k * k) * .75; vec4 a = texture2D(tDiffuse, vUv + vec2(r, 0.) * uPx), b = texture2D(tDiffuse, vUv - vec2(r, 0.) * uPx), d = texture2D(tDiffuse, vUv + vec2(0., r) * uPx), e = texture2D(tDiffuse, vUv - vec2(0., r) * uPx);
          if (!bad(a)) { c = a; break; } if (!bad(b)) { c = b; break; } if (!bad(d)) { c = d; break; } if (!bad(e)) { c = e; break; } } }
      gl_FragColor = vec4(min(max(c.rgb, vec3(0.)), vec3(40.)), 1.); }`});Ks.addPass(xg);const Mg=new Xr(new Rt(innerWidth,innerHeight),.35,.55,.9);Ks.addPass(Mg);Ks.addPass(new hb);const nh=new Yf({uniforms:{tDiffuse:{value:null},uTime:{value:0},uAmt:{value:1},uPx:{value:new Rt(1/innerWidth,1/innerHeight)},uSharp:{value:.45}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uTime, uAmt, uSharp; uniform vec2 uPx; varying vec2 vUv;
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
      gl_FragColor=vec4(c,1.); }`});Ks.addPass(nh);let Ta=!0;const Ys={binhminh:{gain:.45,elev:5,azim:95,turb:4,ray:2,mie:.005,sunCol:16757884,sunI:2.6,hemi:.4,fog:14205878,dens:3e-4,exp:.6,night:0,water:734274,bloom:.4,cover:.55,cbr:1.3,cshade:8220538,amp:.32},trua:{gain:.16,elev:58,azim:160,turb:2,ray:1.2,mie:.003,sunCol:16774372,sunI:3.4,hemi:.7,fog:11847375,dens:2e-4,exp:.6,night:0,water:673108,bloom:.22,cover:.5,cbr:2.2,cshade:8885930,amp:.42},chieu:{gain:.22,elev:14,azim:215,turb:2.5,ray:1.5,mie:.004,sunCol:16766632,sunI:3,hemi:.5,fog:12766678,dens:25e-5,exp:.6,night:0,water:670796,bloom:.32,cover:.52,cbr:1.8,cshade:9210520,amp:.45},hoanghon:{gain:.6,elev:1.5,azim:250,turb:8,ray:3,mie:.007,sunCol:16747084,sunI:2.2,hemi:.25,fog:12619900,dens:3e-4,exp:.7,night:.3,water:1190202,bloom:.5,cover:.54,cbr:1.1,cshade:6966876,amp:.38},bao:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.55,hemi:.16,fog:725275,dens:.0011,exp:.8,night:1,water:267807,bloom:.8,cover:.9,cbr:.12,cshade:856608,amp:.68},dem:{gain:1,elev:-9,azim:250,turb:2,ray:.3,mie:.002,sunCol:10335487,sunI:.4,hemi:.1,fog:461846,dens:8e-4,exp:.75,night:1,water:202016,bloom:.75,cover:.56,cbr:.05,cshade:658968,amp:.5}};for(const i in Ys)Ys[i]={veil:0,starF:1,...Ys[i]};Ys.bao.veil=.4;Ys.bao.starF=0;const Ew=["binhminh","trua","chieu","hoanghon","dem"],re={...Ys.bao},ec=new C,Ea=new C,U0=(i,t,e)=>e.setFromSphericalCoords(1,zi.degToRad(90-i),zi.degToRad(t)),Aa=(i,t,e)=>new Ft(i).lerp(new Ft(t),e).getHex();function gd(){U0(re.elev,re.azim,ec),Oo.sunPosition.value.copy(ec),Oo.skyGain.value=re.gain,Oo.turbidity.value=re.turb,Oo.rayleigh.value=re.ray,Oo.mieCoefficient.value=re.mie,re.elev>1?Ea.copy(ec):U0(32,130,Ea),us.color.setHex(re.sunCol),us.intensity=re.sunI,Qf.intensity=re.hemi,xn.fog.color.setHex(re.fog),xn.fog.density=re.dens,pf.uniforms.uC.value.setHex(re.fog),pf.uniforms.uA.value=re.veil,go.uniforms.uFogC.value.setHex(re.fog),go.uniforms.uFogD.value=re.dens*Math.min(1,re.veil*2),Rn.toneMappingExposure=re.exp;const i=go.uniforms,t=Math.max(Ea.y,.05);i.uSunDir.value.copy(Ea),i.uSunCol.value.setHex(re.sunCol).multiplyScalar(re.sunI*(re.night>.9?.25:1)),i.uDeep.value.setHex(re.water).multiplyScalar(.25+re.sunI*t*.35+re.hemi*.5),i.uSSS.value.setHex(3116927).multiplyScalar(re.sunI*.12*(1-re.night)),i.uFoamCol.value.setRGB(1,1,1).multiplyScalar(.12+re.sunI*t*.35+re.hemi*.55),i.uAmp.value=re.amp,i.uCrest.value=.3*re.amp+.02;const e=$c.uniforms;e.uSun.value.copy(ec),e.uCover.value=re.cover,e.uLit.value.setHex(re.sunCol).multiplyScalar(re.cbr),e.uShade.value.setHex(re.cshade).multiplyScalar(re.cbr*.6);const n=re.night;Ot.win.emissiveIntensity=n*1.6,Ot.glass.emissiveIntensity=n*.35;for(const r of cg)r.m.material.color.copy(r.base).multiplyScalar(.8+n*5);ed.intensity=nd.intensity=n*6,_o.intensity=n*120,i.uSpotI.value=n*3,Qc.material.opacity=Math.max(0,n-.3)*1.3;const s=.25+.75*(1-n*.85);Tc.uniforms.uCol.value.setRGB(s,s,s*1.05);const o=.1+re.sunI*t*.16+re.hemi*.35;ld.uniforms.uCol.value.setHex(re.fog).lerp(new Ft(7040883),.6).multiplyScalar(Math.min(1.2,o*1.6)),Mg.strength=Ta?re.bloom:0}let Qn=null;function Aw(i,t=2.2){Qn={from:{...re},to:typeof i=="string"?Ys[i]:i,t:0,lastEnv:0,dur:t},document.querySelectorAll("#tod button").forEach(e=>e.classList.toggle("on",e.dataset.p===i))}const vd={giong:{ten:"Giông bão",veil:.55,starF:0,rain:1,bolt:!0,cover:.9,amp:.68,fog:3,fogCol:7305860,fogMix:.7,sun:.35,sky:.45,cbr:.5},mua:{ten:"Mưa",veil:.4,starF:0,rain:.5,bolt:!1,cover:.8,amp:.5,fog:2,fogCol:9082012,fogMix:.5,sun:.6,sky:.65,cbr:.7},suong:{ten:"Sương mù",veil:.93,starF:.05,rain:0,bolt:!1,cover:.9,amp:.3,fog:0,fogCol:12174024,fogMix:.8,sun:.7,sky:.8,cbr:.9},quang:{ten:"Quang đãng",veil:0,starF:1,rain:0,bolt:!1,cover:0,amp:0,fog:1,fogCol:0,fogMix:0,sun:1,sky:1,cbr:1}},yg={dem:"Đêm",binhminh:"Bình minh",trua:"Trưa",chieu:"Chiều",hoanghon:"Hoàng hôn"},Vn={w:"giong",t:"dem"};function Rw(i,t){if(i==="dem"&&t==="giong")return{...Ys.bao};const e=Ys[i],n=vd[t],s=1-e.night,o={...e};return o.cover=Math.max(e.cover,n.cover),n.amp&&(o.amp=n.amp),o.dens=t==="suong"?Math.max(e.dens*3,.0032):e.dens*n.fog,t==="suong"?o.fog=Aa(e.fog,Aa(2501942,n.fogCol,s),n.fogMix):n.fogMix&&(o.fog=Aa(e.fog,n.fogCol,n.fogMix*s)),o.veil=n.veil,o.starF=n.starF,o.sunI=e.sunI*(1-(1-n.sun)*s),o.gain=e.gain*(1-(1-n.sky)*s),o.cbr=e.cbr*n.cbr,o.cshade=Aa(e.cshade,3817544,(1-n.cbr)*s),o}function ta(i=3){const t=vd[Vn.w];Aw(Rw(Vn.t,Vn.w),i),At.stormTo=t.rain,At.bolt=t.bolt,we("sub").textContent=`Tàu HQ 14-01-09 · ${yg[Vn.t]} · ${t.ten}`,document.querySelectorAll("#wxW button").forEach(e=>e.classList.toggle("on",e.dataset.w===Vn.w)),document.querySelectorAll("#wxT button").forEach(e=>e.classList.toggle("on",e.dataset.t===Vn.t))}document.querySelectorAll("#wxW button").forEach(i=>i.onclick=()=>{Vn.w=i.dataset.w,ta()});document.querySelectorAll("#modeSel button").forEach(i=>i.onclick=()=>{At.mode=i.dataset.m,document.querySelectorAll("#modeSel button").forEach(t=>t.classList.toggle("on",t===i))});document.querySelectorAll("#wxT button").forEach(i=>i.onclick=()=>{Vn.t=i.dataset.t,ta()});const xd=()=>{we("wxPanel").hidden=!we("wxPanel").hidden,we("bWx").classList.toggle("on",!we("wxPanel").hidden)};we("bWx").onclick=xd;we("wxClose").onclick=xd;let We=null,bs=!0;function Cs(){if(We){We.ctx.resume();return}const i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain();t.gain.value=0,t.connect(i.destination);const e=i.createBiquadFilter();e.type="lowpass",e.frequency.value=300,e.Q.value=2;const n=i.createOscillator();n.type="sawtooth";const s=i.createOscillator();s.type="square";const o=i.createGain();o.gain.value=.55,n.connect(e),s.connect(e),e.connect(o).connect(t);const r=i.createBuffer(1,i.sampleRate*2,i.sampleRate),a=r.getChannelData(0);for(let d=0;d<a.length;d++)a[d]=Math.random()*2-1;const l=i.createBufferSource();l.buffer=r,l.loop=!0;const c=i.createBiquadFilter();c.type="bandpass",c.frequency.value=700,c.Q.value=.5;const h=i.createGain();h.gain.value=0,l.connect(c).connect(h).connect(t),n.start(),s.start(),l.start(),We={ctx:i,master:t,o1:n,o2:s,lp:e,ng:h,buf:r},aw(i)}function _g(){if(yd.onHorn(),!We||!bs)return;const{ctx:i,master:t}=We,e=i.createGain(),n=i.currentTime;e.gain.setValueAtTime(0,n),e.gain.linearRampToValueAtTime(.5,n+.08),e.gain.setValueAtTime(.5,n+1.1),e.gain.linearRampToValueAtTime(0,n+1.4);const s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=900;for(const o of[138,174]){const r=i.createOscillator();r.type="sawtooth",r.frequency.value=o,r.connect(s),r.start(n),r.stop(n+1.5)}s.connect(e).connect(We.ctx.destination)}const ut={pos:new C(0,0,0),head:0,v:0,throttle:0,rudder:0,yawRate:0},Yn=new C(1,0,0),ss={};let vf=0,ho=!1;const Cw=["Bám đuôi","Tự do","Nóc buồng lái"],Qe={mode:0,yaw:.45,pitch:.16,dist:innerWidth<innerHeight?44:30,lastDrag:-10,shake:0};function bg(){Qe.mode=(Qe.mode+1)%3,we("bCam").textContent=Cw[Qe.mode]}addEventListener("keydown",i=>{ss[i.code]=!0,Cs(),i.code==="KeyC"&&bg(),i.code==="KeyH"&&_g();const t=/^Digit([1-5])$/.exec(i.code);t&&(Vn.t=Ew[+t[1]-1],ta()),i.code==="KeyT"&&xd(),(i.code.startsWith("Arrow")||i.code==="Space")&&i.preventDefault()});addEventListener("keyup",i=>{ss[i.code]=!1});we("bCam").onclick=bg;we("bHorn").onclick=()=>{Cs(),_g()};we("bSnd").onclick=()=>{bs=!bs,we("bSnd").classList.toggle("on",bs),Cs()};we("bAO").classList.toggle("on",Ai.enabled);we("bAO").onclick=()=>{Ai.enabled=!Ai.enabled,we("bAO").classList.toggle("on",Ai.enabled)};we("bPost").onclick=()=>{Ta=!Ta,we("bPost").classList.toggle("on",Ta),nh.uniforms.uAmt.value=Ta?1:0,gd()};const ee={tapOn:Kn||new URLSearchParams(location.search).get("laicham")==="1",tapHead:null,tapping:null,follow:null,holdHead:null,avoid:0,warnT:-99,auto:!1};function Md(){ee.tapHead=null,ee.follow=null,ee.holdHead=null}let Sg=null,wg=null;{const i=we("steer"),t=i.querySelector("i");Sg=t,wg=i;const e=.12,n=o=>{const r=i.getBoundingClientRect(),a=Math.max(-1,Math.min(1,(o.clientX-(r.left+r.width/2))/(r.width/2-25)));vf=Math.abs(a)<e?0:Math.sign(a)*(Math.abs(a)-e)/(1-e),t.style.left=50+a*45+"px"};i.addEventListener("pointerdown",o=>{i.setPointerCapture(o.pointerId),ho=!0,i.classList.add("drag"),Md(),Cs(),n(o)}),i.addEventListener("pointermove",o=>{ho&&n(o)});const s=()=>{ho=!1,vf=0,i.classList.remove("drag"),t.style.left="50px"};i.addEventListener("pointerup",s),i.addEventListener("pointercancel",s)}const Ka=-.35,za=5,xf=115,Tg=i=>za+(1-(i-Ka)/(1-Ka))*(xf-za);{const i=we("thr"),t=i.querySelector("i");let e=!1;i.querySelector("b").style.top=Tg(0)+24+"px";const n=s=>{const o=i.getBoundingClientRect();let a=1-(Math.max(za,Math.min(xf,s.clientY-o.top-25))-za)/(xf-za);a=Ka+a*(1-Ka),ut.throttle=Math.abs(a)<.05?0:a};i.addEventListener("pointerdown",s=>{i.setPointerCapture(s.pointerId),e=!0,ee.follow=null,Cs(),n(s)}),i.addEventListener("pointermove",s=>{e&&n(s)}),i.addEventListener("pointerup",()=>e=!1),i.addEventListener("pointercancel",()=>e=!1);var Pw=t}const qr=new ht(new Wf(3,4.2,48),new En({color:16766282,transparent:!0,opacity:0,depthWrite:!1,blending:Ni,side:bn,fog:!1}));qr.rotation.x=-Math.PI/2;qr.renderOrder=3;xn.add(qr);let gc=9,Eg=1;const nc=new Xm,z0=new Rt,Lw=new ao(new C(0,1,0),0),ic=new C;function F0(i){z0.set(i.clientX/innerWidth*2-1,-(i.clientY/innerHeight)*2+1),nc.setFromCamera(z0,Le);let t,e;nc.ray.intersectPlane(Lw,ic)&&ic.distanceTo(Le.position)<3e3?(t=ic.x,e=ic.z):(t=ut.pos.x+nc.ray.direction.x*500,e=ut.pos.z+nc.ray.direction.z*500),!(Math.hypot(t-ut.pos.x,e-ut.pos.z)<6)&&(ee.tapHead=Math.atan2(-(e-ut.pos.z),t-ut.pos.x),ee.follow=null,ee.holdHead=null,qr.position.set(t,.35,e),gc=0,Eg=Math.min(8,Math.max(1,Math.hypot(t-Le.position.x,e-Le.position.z)/45)))}{const i=new Map;let t=0;const e=Rn.domElement;e.addEventListener("pointerdown",s=>{e.setPointerCapture(s.pointerId),i.set(s.pointerId,{x:s.clientX,y:s.clientY}),Cs(),ee.tapOn&&At.started&&i.size===1?(ee.tapping=s.pointerId,F0(s)):i.size>1&&(ee.tapping=null)}),e.addEventListener("pointermove",s=>{const o=i.get(s.pointerId);if(o&&(ee.tapping===s.pointerId&&i.size===1?F0(s):i.size===1&&!ee.tapOn&&(Qe.yaw-=(s.clientX-o.x)*.006,Qe.pitch=Math.max(.02,Math.min(1.2,Qe.pitch+(s.clientY-o.y)*.004)),Qe.lastDrag=performance.now()/1e3),o.x=s.clientX,o.y=s.clientY,i.size===2)){const[r,a]=[...i.values()],l=Math.hypot(r.x-a.x,r.y-a.y);t&&(Qe.dist=Math.max(12,Math.min(140,Qe.dist*t/l))),t=l}});const n=s=>{i.delete(s.pointerId),t=0,ee.tapping===s.pointerId&&(ee.tapping=null)};e.addEventListener("pointerup",n),e.addEventListener("pointercancel",n),e.addEventListener("wheel",s=>{Qe.dist=Math.max(12,Math.min(140,Qe.dist*(1+s.deltaY*.001)))},{passive:!0})}we("go").onclick=()=>{Cs(),we("wxSlot").appendChild(we("wxBox")),At.started=!0,At.t0=performance.now()/1e3,ut.throttle=Math.max(ut.throttle,.35),In.start(At.mode),setTimeout(()=>An(At.mode==="votan"?"Chế độ vô tận: vớt thùng để trang bị, hải tặc kéo tới sau 30 giây. Thân tàu yếu thì quay về cầu cảng trụ sở để sửa đầy.":"Trung tâm chỉ huy: hải tặc Hắc Long vừa đánh chìm một tàu hàng, thùng hàng trôi khắp vịnh. Vớt thùng phía trước để trang bị, rồi kiểm tra 7 tàu lạ!","info"),700);const i=we("start");i.style.transition="opacity .5s",i.style.opacity=0,setTimeout(()=>i.remove(),500)};gd();ig();const ci=new URLSearchParams(location.search);ci.get("chedo")==="votan"&&(At.mode="votan");const Ra=ci.get("nhin"),Iw=Ra==="haitac";vd[ci.get("tt")]&&(Vn.w=ci.get("tt"));yg[ci.get("buoi")]&&(Vn.t=ci.get("buoi"));(ci.has("tt")||ci.has("buoi"))&&(ta(.01),At.storm=At.stormTo);if(ci.has("gan")&&Ji[+ci.get("gan")]){const i=Ji[+ci.get("gan")];ut.pos.set(i.pos.x-38,0,i.pos.z+22),ut.head=Math.atan2(-(i.pos.z-ut.pos.z),i.pos.x-ut.pos.x),ut.v=2,ut.throttle=.1}ci.get("gachoi")==="1"&&(ut.pos.set(395,0,-95),ut.head=Math.atan2(-(Ec.position.z-ut.pos.z),Ec.position.x-ut.pos.x),ut.v=0,ut.throttle=0);const Ag=new Wm,Gi={y:0,p:0,r:0},ga=[];let cu=0,k0=0,Ie=0,O0=!0;const B0=new C,va=new C,Dw=new Ri().setFromEuler(new Ki(-.06,-Math.PI/2,0,"YXZ")),hu=17;let Mf=60;const Nw=we("gauge"),sc=(i,t)=>{const e=Math.cos(ut.head),n=Math.sin(ut.head);return Si(ut.pos.x+i*e+t*n,ut.pos.z-i*n+t*e,Ie,re.amp)},In=wS({scene:xn,camera:Le,renderer:Rn,boat:un,ship:ut,fwd:Yn,shipVel:rd,game:At,vessels:Ji,towers:mi,cam:Qe,keys:ss,isMobile:Kn,QS:ci,waveH:(i,t)=>Si(i,t,Ie,re.amp),emitW:Rc,toast:An,vesselHull:mc,shadowy:Mn,deckY:Fn,halfW:Ei,sailors:lg,getAudio:()=>We,soundOn:()=>bs,win:vw,gaChoi:Ec,baseDist:()=>dg.dist(ut.pos.x,ut.pos.z),inspect:fd,moBienBan:()=>Zf(dd()),toBase:()=>{ut.pos.set(Ee.x,0,Ee.z),ut.head=0,ut.v=0,ut.throttle=.2,ut.rudder=0,ut.yawRate=0,Md()}}),yd=ES({scene:xn,boat:un,ship:ut,fwd:Yn,game:At,toast:An,emitW:Rc,waveH:(i,t)=>Si(i,t,Ie,re.amp),getAudio:()=>We,soundOn:()=>bs,buoi:()=>Vn.t,QS:ci,CD:In,towers:mi,renderer:Rn,camera:Le,gaChoi:Ec,isMobile:Kn}),_d=(i,t)=>{let e=(i-t)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e};function Ic(i){const t=ut.v<-.3?-1:1;return Math.max(-1,Math.min(1,(_d(i,ut.head)*2.4-ut.yawRate*1.6)*t))}const Uw={xuong:"Xuồng hải tặc",vutrang:"Tàu vũ trang",me:"Tàu mẹ Hắc Long"};function H0(){let i=null,t=600;for(const n of In.foes)!n.dead&&n.d<t&&(t=n.d,i={kind:"foe",ref:n,name:n.ten||Uw[n.type]||"Hải tặc"});if(i)return i;const e=At.focus;t=500,e&&e.state!=="xong"&&(i={kind:"tau",ref:e,name:e.known?`Tàu ${e.name}`:"Tàu lạ"},t=Math.min(t,e.d));for(const n of In.vp.crates){if(n.picked)continue;const s=Math.hypot(n.root.position.x-ut.pos.x,n.root.position.z-ut.pos.z);s<t&&(t=s,i={kind:"thung",ref:n,name:jn[n.id]&&jn[n.id].ten||"Thùng hàng"})}return i}function zw(){const i=ee.follow,t=i.ref;let e,n,s=0,o=!1;if(i.kind==="foe"){if(t.dead)return null;e=t.pos.x,n=t.pos.z,s=t.type==="me"?160:70}else if(i.kind==="tau"){if(t.state==="xong")return null;e=t.pos.x,n=t.pos.z,o=t.state==="chay",s=24}else if(i.kind==="diem")e=t.x,n=t.z;else{if(t.picked)return null;e=t.root.position.x,n=t.root.position.z}const r=e-ut.pos.x,a=n-ut.pos.z,l=Math.hypot(r,a);if(i.kind==="diem")return l<25?(ut.throttle=.15,An("Đã tới điểm chọn trên hải đồ.","good"),null):(ut.throttle=Math.max(.25,Math.min(1,l/120)),Ic(Math.atan2(-a,r)));let c=Math.atan2(-a,r);return i.kind==="foe"&&l<s&&(c+=Math.PI/2*(_d(c,ut.head)>=0?-1:1)),ut.throttle=o?1:i.kind==="thung"?Math.max(.45,Math.min(1,l/60)):Math.max(i.kind==="tau"?.05:.3,Math.min(1,(l-s)/90)),Ic(c)}function Fw(i,t){const e=Math.max(0,ut.v);let n=0;if(e>1.5){const o=30+e*4;for(const r of mi){const a=r.grp.position.x+r.ox-ut.pos.x,l=r.grp.position.z+r.oz-ut.pos.z,c=a*Yn.x+l*Yn.z;if(c<=0||c>o+r.R)continue;const h=a*Yn.z-l*Yn.x,d=r.R+(r.land?1:9);Math.abs(h)>d||(n+=(h>=0?-1:1)*(1-Math.max(0,c-r.R)/o)*(1-Math.abs(h)/d)*2.2)}}ee.avoid+=(n-ee.avoid)*(1-Math.exp(-t*4));const s=Math.abs(ee.avoid)>.2;return wg.classList.toggle("warn",s),s&&Ie-ee.warnT>6&&At.started&&(ee.warnT=Ie,An("Trợ lái: núi đá phía trước — tự bẻ lái tránh","bad"),Dc(880,.12),setTimeout(()=>Dc(880,.12),180)),Math.max(-1,Math.min(1,i+ee.avoid))}function Dc(i,t){if(!We||!bs)return;const e=We.ctx,n=e.createOscillator(),s=e.createGain(),o=e.currentTime;n.type="square",n.frequency.value=i,s.gain.setValueAtTime(.05,o),s.gain.exponentialRampToValueAtTime(.001,o+t),n.connect(s).connect(e.destination),n.start(o),n.stop(o+t+.02)}{const i=we("bFollow"),t=we("bTap");t.classList.toggle("on",ee.tapOn),t.onclick=()=>{ee.tapOn=!ee.tapOn,t.classList.toggle("on",ee.tapOn),An(ee.tapOn?"Lái chạm: chạm lên mặt biển để quay mũi tàu về đó.":"Đã tắt lái chạm: vuốt để xoay góc nhìn.","info")},i.onclick=()=>{if(ee.follow){ee.follow=null,ee.holdHead=null;return}const s=H0();s&&(ee.follow=s,ee.tapHead=null,ee.holdHead=null,Cs(),Dc(660,.08))};let e=0,n=null;var kw=s=>{if(e+=s,e<.25)return;e=0,n=At.started&&!At.over?H0():null;const o=!!ee.follow,r=o||!!n;i.classList.toggle("hide",!r),i.classList.toggle("on",o);const a=o?`ĐANG BÁM<small>${ee.follow.name}</small>`:`TỰ BÁM<small>${n?n.name:""}</small>`;i.innerHTML!==a&&(i.innerHTML=a)}}function bd(i){const t=i||Ag.getDelta(),e=document.body.classList.contains("kh-open")||document.body.classList.contains("kt-open")?1e-4:Math.min(t,.05);Ie+=e,Mf+=(1/Math.max(t,.001)-Mf)*.05;const n=performance.now()/1e3;if(Qn){Qn.t=Math.min(1,Qn.t+e/Qn.dur);const w=Qn.t*Qn.t*(3-2*Qn.t);for(const T in Qn.to){const S=Qn.from[T],b=Qn.to[T];re[T]=["sunCol","fog","water","cshade"].includes(T)?Aa(S,b,w):S+(b-S)*w}gd(),Qn.lastEnv+=e,(Qn.lastEnv>.25||Qn.t>=1)&&(ig(),Qn.lastEnv=0),Qn.t>=1&&(Qn=null)}(ss.KeyW||ss.ArrowUp)&&(ut.throttle=Math.min(1,ut.throttle+e*.7)),(ss.KeyS||ss.ArrowDown)&&(ut.throttle=Math.max(Ka,ut.throttle-e*.7));const s=(ss.KeyA||ss.ArrowLeft?1:0)-(ss.KeyD||ss.ArrowRight?1:0);let o=0;if(ee.auto=!1,ho||s)s&&Md(),o=ho?-vf:s;else if(ee.tapHead!==null)o=Ic(ee.tapHead),ee.auto=!0,ee.tapping===null&&Math.abs(_d(ee.tapHead,ut.head))<.03&&(ee.holdHead=ee.tapHead,ee.tapHead=null);else if(ee.follow){const w=zw();w===null?(ee.follow=null,ee.holdHead=null):(o=w,ee.auto=!0)}else ee.holdHead===null&&Math.abs(ut.yawRate)<.03&&(ee.holdHead=ut.head),ee.holdHead!==null&&(o=Ic(ee.holdHead));o=Fw(o,e),Math.abs(ee.avoid)>.06&&!ho&&!s&&(ee.holdHead=null);const r=In.me.lai;ut.rudder+=(o-ut.rudder)*(1-Math.exp(-e*9*r));const a=ut.throttle>=0?ut.throttle*2.4:ut.throttle*2,l=hu*In.me.spd,c=2.4*ut.v*Math.abs(ut.v)/(l*l)+.06*ut.v;ut.v+=(a-c)*e;const h=Math.abs(ut.v),d=Math.min(1,h/2.5)*(ut.v<0?-1:1),f=.42-.16*ri(6,14,h),m=!ho&&!s&&!ee.auto;ut.yawRate+=(ut.rudder*f*d*r-ut.yawRate)*(1-Math.exp(-e*(m?4.5:3))),ut.head+=ut.yawRate*e,ho||(Sg.style.left=50-Math.max(-1,Math.min(1,ut.rudder))*40+"px"),kw(e),gc+=e,qr.material.opacity=Math.max(0,.95-gc*.45),qr.scale.setScalar(Eg*(1+gc*.35)),Yn.set(Math.cos(ut.head),0,-Math.sin(ut.head)),rd.copy(Yn).multiplyScalar(ut.v),ut.pos.addScaledVector(Yn,ut.v*e);for(const w of mi){const T=w.grp.position.x+w.ox,S=w.grp.position.z+w.oz;for(const b of[9,0,-10]){const L=ut.pos.x+Yn.x*b,z=ut.pos.z+Yn.z*b,W=L-T,Y=z-S,G=Math.hypot(W,Y),F=w.R+3-G;if(F>0){ut.pos.x+=W/G*F,ut.pos.z+=Y/G*F,Math.abs(ut.v)>1&&(Qe.shake=Math.min(1,Math.abs(ut.v)/10)),ut.v*=-.25,ut.throttle*=.3;break}}}for(const w of Ac)for(const T of[8,0,-9]){const S=ut.pos.x+Yn.x*T,b=ut.pos.z+Yn.z*T,L=w.position.x-S,z=w.position.z-b,W=Math.hypot(L,z);W<3.4&&W>.01&&(w.position.x+=L/W*(3.4-W),w.position.z+=z/W*(3.4-W),ut.v*=.985)}{const w=sc(8,0),T=sc(-9,0),S=sc(0,-2.6),b=sc(0,2.6),L=1-Math.exp(-e*2.5);Gi.y+=((w+T+S+b)/4-Gi.y)*L,Gi.p+=(Math.atan2(w-T,17)-Gi.p)*L,Gi.r+=(-Math.atan2(b-S,5.2)-Gi.r)*L;const z=Math.max(0,ut.v),W=.075*ri(1.5,8,z)-.04*ri(8,16,z),Y=Math.max(-.16,Math.min(.16,ut.yawRate*ut.v*.03));un.position.set(ut.pos.x,Gi.y-.05-.12*ri(2,9,z)+.1*ri(9,16,z),ut.pos.z),un.rotation.set(Gi.r-Y,ut.head,Gi.p+W),WS(e,Ie,Gi.r-Y),un.updateMatrixWorld()}const p=Math.max(0,-(Gi.p-k0)/Math.max(e,.001))*25;k0=Gi.p;const x=ut.pos.x-Yn.x*11,v=ut.pos.z-Yn.z*11;cu+=e,cu>.35&&(cu=0,ga.unshift([x,v]),ga.length>dc-1&&ga.pop());{const w=go.uniforms.uTrail.value;let T=0,S=x,b=v;w[0].set(x,v,0,0),ga.forEach(([L,z],W)=>{T+=Math.hypot(L-S,z-b),S=L,b=z,w[W+1].set(L,z,T,0)}),go.uniforms.uTrailN.value=ga.length+1}Qr.rotation.y+=e*2.4,dg.update(Ie,re.night,.5+At.storm*.8);{const w=Ya.attributes.position,T=.5+Math.min(1,Math.abs(ut.v)/12);for(let S=0;S<w.count;S++){const b=E0[S*3],L=E0[S*3+1],z=-b;w.setZ(S,Math.sin(z*4.2-Ie*9*T+L*1.5)*.12*z),w.setX(S,b+Math.sin(z*3-Ie*7)*.02*z)}w.needsUpdate=!0,Ya.computeVertexNormals()}const g=Math.min(1.6,Math.abs(ut.v)/9),u=(w,T)=>{let S=w*e;for(;S>0;)(S>=1||Math.random()<S)&&T(),S-=1};for(const w of[1,-1])u(150*g*(1+p),()=>{const T=6.2+Math.random()*3.2,S=Ei(T);Ql(T,.12,w*S*1.02,1+Math.random(),1.2+Math.random()*2.6*g,w*(1.5+Math.random()*3)*g,.6+Math.random()*.5,.3+Math.random()*.35,.35)}),u(70*g,()=>{const T=-9+Math.random()*14,S=Ei(T);Ql(T,.05,w*S*1.05,-.5,.1+Math.random()*.3,w*(.4+Math.random()*1.2),1.6+Math.random()*1.4,.45+Math.random()*.5,.15)});if(g>.7)for(const w of[1,-1])u(90*(g-.6)*(1+p*2),()=>{const T=8.4+Math.random()*1.8,S=Ei(T);Ql(T,.4,w*S*1.05,2+Math.random()*2,3+Math.random()*4*g,w*(3+Math.random()*4)*g,.7+Math.random()*.5,.18+Math.random()*.25,.6)});u(150*g,()=>{const w=(Math.random()*2-1)*2.6;Ql(ji-.2,.15,w,-1-Math.random()*2,.6+Math.random()*1.6*g,w*.5+(Math.random()-.5),3.5+Math.random()*3,.6+Math.random()*.8,0)});for(let w=0;w<Rs;w++){if(Sr[w]>=wc[w]){uf[w]=0;continue}Sr[w]+=e;const T=w*3,S=Si(Xi[T],Xi[T+2],Ie,re.amp)+.04;Xi[T+1]>S?os[T+1]-=9.8*e:(Xi[T+1]=S,os[T+1]=0,os[T]*=.96,os[T+2]*=.96),Xi[T]+=os[T]*e,Xi[T+1]+=os[T+1]*e,Xi[T+2]+=os[T+2]*e;const b=Sr[w]/wc[w];uf[w]=Math.min(1,Sr[w]*8)*(1-b)*(1-b)*.75,ug[w]=sd[w]*(1+b*1.3)}Ho.attributes.position.needsUpdate=Ho.attributes.aAlpha.needsUpdate=Ho.attributes.aSize.needsUpdate=!0,$S(e,Math.max(0,Math.abs(ut.throttle)));for(const w of Ac){const T=w.position.x,S=w.position.z;w.position.y=Si(T,S,Ie,re.amp)-.25,w.rotation.set((Si(T,S+1,Ie,re.amp)-Si(T,S-1,Ie,re.amp))*.35,0,-(Si(T+1,S,Ie,re.amp)-Si(T-1,S,Ie,re.amp))*.35);const b=w.userData,L=Math.sin(Ie*2.2+b.ph)>.75;b.lm.color.copy(b.base).multiplyScalar(L?1+re.night*6:.25)}for(const w of Jc)w.position.x-ut.pos.x>gs/2?w.position.x-=gs:w.position.x-ut.pos.x<-gs/2&&(w.position.x+=gs),w.position.z-ut.pos.z>gs/2?w.position.z-=gs:w.position.z-ut.pos.z<-gs/2&&(w.position.z+=gs);if(Qe.mode===2)Le.position.set(.9,5.7,0),un.localToWorld(Le.position),Le.quaternion.copy(un.quaternion).multiply(Dw);else{Qe.mode===1?Qe.yaw+=e*.12:n-Qe.lastDrag>2.5&&(Qe.yaw+=(.45-Qe.yaw)*(1-Math.exp(-e*.7)));const w=ut.head+Math.PI+Qe.yaw;B0.copy(ut.pos).addScaledVector(Yn,4).setY(3),va.set(Math.cos(w)*Math.cos(Qe.pitch),0,-Math.sin(w)*Math.cos(Qe.pitch)).multiplyScalar(Qe.dist).add(ut.pos),va.y=Math.max(Qe.dist*Math.sin(Qe.pitch)+2.5,Si(va.x,va.z,Ie,re.amp)+1.2);const T=n-Qe.lastDrag<.15;if(Le.position.lerp(va,1-Math.exp(-e*(T?14:4))),Le.lookAt(B0),Iw){const S=L=>L.d-(L.type==="me"?1e3:0);let b=null;for(const L of In.foes)!L.dead&&L.d<400&&(!b||S(L)<S(b))&&(b=L);if(b){Ln.set(b.pos.x-ut.pos.x,0,b.pos.z-ut.pos.z).normalize();const L=b.type==="me"?2.4:b.type==="vutrang"?1.5:1;Le.position.set(b.pos.x+(-Ln.x*15+Ln.z*9)*L,3.5*L,b.pos.z+(-Ln.z*15-Ln.x*9)*L),Le.lookAt(b.pos.x,1.6*L,b.pos.z)}}Ra==="truso"&&(Le.position.set(-12,14,40),Le.lookAt(-12,14,-70)),Ra==="truso2"&&(Le.position.set(70,9,70),Le.lookAt(-15,10,-60)),Ra==="tau"&&(Le.position.set(ut.pos.x+13,4.2,ut.pos.z+17),Le.lookAt(ut.pos.x-1,3,ut.pos.z)),Ra==="tau2"&&(Le.position.set(ut.pos.x-16,7,ut.pos.z+12),Le.lookAt(ut.pos.x,3,ut.pos.z))}qc.position.set(Le.position.x,0,Le.position.z);const _=go.uniforms;_.uTime.value=Ie,_.uBoat.value.set(ut.pos.x,ut.pos.z),_.uFwd.value.set(Yn.x,Yn.z),_.uSpeed.value=Math.abs(ut.v),_o.getWorldPosition(_.uSpotPos.value),_o.target.getWorldPosition(Ln),_.uSpotDir.value.copy(Ln).sub(_.uSpotPos.value).normalize(),vo.position.copy(Le.position),$c.uniforms.uTime.value=Ie,_s.position.copy(Le.position),Qc.position.copy(Le.position),us.position.copy(un.position).addScaledVector(Ea,80),us.target.position.copy(un.position),we("spd").textContent=Math.round(Math.abs(ut.v)*1.944),Nw.style.setProperty("--p",Math.min(1,Math.abs(ut.v)/hu).toFixed(3));const y=((90-zi.radToDeg(ut.head))%360+360)%360;if(we("hd").textContent=`Hướng ${String(Math.round(y)).padStart(3,"0")}° · Ga ${Math.round(ut.throttle*100)}%`,Pw.style.top=Tg(ut.throttle)+"px",We){const w=We,T=w.ctx.currentTime,S=Math.abs(ut.throttle),b=34+S*62+Math.abs(ut.v)*1.6;w.o1.frequency.setTargetAtTime(b,T,.15),w.o2.frequency.setTargetAtTime(b*.502,T,.15),w.lp.frequency.setTargetAtTime(220+S*900,T,.2),w.ng.gain.setTargetAtTime(Math.min(1,Math.abs(ut.v)/hu)*.35,T,.3),w.master.gain.setTargetAtTime(bs?.16:0,T,.1)}ww(e,n),In.update(e,n,Ie),yd.update(e,Ie),tS(),Tc.uniforms.uScale.value=Rn.domElement.height/(2*Math.tan(zi.degToRad(Le.fov/2))),ld.uniforms.uScale.value=Tc.uniforms.uScale.value,nh.uniforms.uTime.value=Ie%10,Qe.shake*=Math.exp(-e*3);const P=Le.quaternion.clone(),A=1+Qe.shake*12;Qe.mode!==2&&(Le.rotateX((Math.sin(Ie*1.7)*.0018+Math.sin(Ie*4.3)*7e-4)*A+(Math.random()-.5)*Qe.shake*.03),Le.rotateY((Math.sin(Ie*1.3+1)*.002+Math.sin(Ie*3.7)*6e-4)*A),Le.rotateZ(Math.sin(Ie*.9)*.003)),Ks.render(),Le.quaternion.copy(P),O0&&(O0=!1,we("go").disabled=!1,we("go").textContent="Bắt đầu lái",ci.get("vao")==="1"&&we("go").onclick(),ci.get("ket")==="1"&&(At.tEnd=At.t0+386,At.score=650,At.checked=7,At.caught=3,vg())),i||requestAnimationFrame(()=>bd())}const Rg=[],V0={go:"thuyen-go",hang:"tau-hang",toc:"xuong-cao-toc"};function uu(i,{len:t,h:e,rotY:n=0,yMin:s=0}){const o=new me;i.rotation.y=zi.degToRad(n),o.add(i);const r=new ws().setFromObject(o),a=r.getSize(new C),l=t?t/Math.max(a.x,.001):Math.min(2/Math.max(a.x,a.z,.001),e/Math.max(a.y,.001));i.scale.multiplyScalar(l),r.setFromObject(o);const c=r.getCenter(new C);return i.position.x-=c.x,i.position.z-=c.z,i.position.y+=s-r.min.y,o.traverse(h=>{h.isMesh&&(h.castShadow=!0,h.receiveShadow=!0)}),o}(async()=>{let i;try{const e=await fetch("./models/manifest.json",{cache:"no-cache"});if(!e.ok)return;i=(await e.json()).models||{}}catch{return}const t=new gb;for(const[e,n]of Object.entries(i)){let s;try{s=await t.loadAsync("./models/"+n.file)}catch{console.warn("Không nạp được mô hình",e,"— giữ mô hình dựng bằng mã.");continue}const o=s.scene;if(e==="tau-hq")XS.forEach(r=>r.visible=!1),un.add(uu(o,{len:ys,rotY:n.rotY,yMin:n.yMin??-1.2}));else if(e.startsWith("nui-da-")){const r=uu(o,{h:wr,rotY:n.rotY,yMin:-.05});for(const a of Jc)for(const l of a.children)l.userData.model===e&&(l.children.forEach(c=>c.visible=!1),l.add(r.clone()))}else{const r=Object.keys(V0).find(a=>V0[a]===e);if(!r)continue;for(const a of Ji)a.kind===r&&(a.g.children.forEach(l=>{l.userData.lamp||(l.visible=!1)}),a.g.add(uu(o.clone(),{len:a.L,rotY:n.rotY,yMin:n.yMin??-.75})))}Rg.push(e)}})();window.__g={game:At,vessels:Ji,ship:ut,cam:Qe,choice:Vn,applyChoice:ta,CD:In,pilot:ee,inspect:fd,bienBanData:dd,moBienBan:Zf,pickAt:(i,t)=>{const e=new Xm;e.setFromCamera(new Rt(i/innerWidth*2-1,-t/innerHeight*2+1),Le);const n=s=>{for(;s;s=s.parent)if(!s.visible)return!1;return!0};return e.intersectObjects(xn.children,!0).filter(s=>n(s.object)).slice(0,4).map(s=>`${s.object.type}:${s.object.geometry&&s.object.geometry.type}:${s.object.material&&s.object.material.type+"#"+(s.object.material.color?s.object.material.color.getHexString():"")}:${s.distance.toFixed(0)}:${s.object.parent&&s.object.parent.name}:${s.point.x.toFixed(0)},${s.point.y.toFixed(0)},${s.point.z.toFixed(0)}`)}};globalThis.__OHMYGAME_PLAYTEST__={snapshot:()=>({buoi:Vn.t,thoiTiet:Vn.w,started:!!At.started,over:!!At.over,caught:At.caught,checked:At.checked,score:At.score,speedKn:Math.round(Math.abs(ut.v)*1.944),pos:[Math.round(ut.pos.x),Math.round(ut.pos.z)],models:Rg.slice(),pixelRatio:Rn.getPixelRatio(),ao:Ai.enabled,fps:Math.round(Mf),hc:In.snap(),bn:yd.snap(),lai:{tap:ee.tapOn,theo:ee.follow?ee.follow.name:"",giu:ee.holdHead!==null,ne:Math.round(ee.avoid*100)/100,banhLai:Math.round(ut.rudder*100)/100}}),step:i=>{At.perf.acc=-1e9;for(let t=0;t<Math.round(i/33.3);t++)bd(1/30);Ag.getDelta(),At.perf.acc=0,At.perf.n=0}};bd();addEventListener("resize",()=>{Le.aspect=innerWidth/innerHeight,Le.fov=eg(),Le.updateProjectionMatrix(),Rn.setSize(innerWidth,innerHeight),Ks.setSize(innerWidth,innerHeight),xg.uniforms.uPx.value.set(1/innerWidth,1/innerHeight),nh.uniforms.uPx.value.set(1/innerWidth,1/innerHeight)});
