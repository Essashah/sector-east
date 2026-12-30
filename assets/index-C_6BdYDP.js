(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var rr=1e3,ul=1001,dl=1002,Sl=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,N=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,ct=2301,lt=2302,ut=2303,P=2400,dt=2401,ft=2402,pt=3200,mt=`srgb`,F=`srgb-linear`,ht=`linear`,I=`srgb`,gt=7680,_t=35044,vt=35048,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function R(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,L(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function an(e,t,n){return Math.max(t,Math.min(n,e))}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ln=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(an(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return un.copy(this).projectOnVector(e),this.sub(un)}reflect(e){return this.sub(un.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(an(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},un=new B,dn=new ln,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(fn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(fn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(fn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fn=new V,pn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),hn=function(){let e={enabled:!0,workingColorSpace:F,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=_n(e.r),e.g=_n(e.g),e.b=_n(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ht:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[F]:{primaries:t,whitePoint:r,transfer:ht,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:t,whitePoint:r,transfer:I,toXYZ:pn,fromXYZ:mn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),e}();function gn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function _n(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var vn,yn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{vn===void 0&&(vn=bt(`canvas`)),vn.width=e.width,vn.height=e.height;let t=vn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=vn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=gn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(gn(t[e]/255)*255):t[e]=gn(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},bn=0,xn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Sn(r[t].image)):e.push(Sn(r[t]))}else e=Sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?yn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var Cn=0,wn=new B,Tn=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ul,i=ul,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cn++}),this.uuid=rn(),this.name=``,this.source=new xn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wn).x}get height(){return this.source.getSize(wn).y}get depth(){return this.source.getSize(wn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x-=Math.floor(e.x);break;case ul:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y-=Math.floor(e.y);break;case ul:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null,Tn.DEFAULT_MAPPING=300,Tn.DEFAULT_ANISOTROPY=1;var En=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=an(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=an(this.x,e.x,t.x),this.y=an(this.y,e.y,t.y),this.z=an(this.z,e.z,t.z),this.w=an(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=an(this.x,e,t),this.y=an(this.y,e,t),this.z=an(this.z,e,t),this.w=an(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(an(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},er=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new En(0,0,e,t),this.scissorTest=!1,this.viewport=new En(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Tn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new xn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},tr=class extends er{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sl,this.minFilter=Sl,this.wrapR=ul,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends Tn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Sl,this.minFilter=Sl,this.wrapR=ul,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ir=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ar.setFromMatrixColumn(e,0).length(),i=1/ar.setFromMatrixColumn(e,1).length(),a=1/ar.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sr,e,cr)}lookAt(e,t,n){let r=this.elements;return dr.subVectors(e,t),dr.lengthSq()===0&&(dr.z=1),dr.normalize(),lr.crossVectors(n,dr),lr.lengthSq()===0&&(Math.abs(n.z)===1?dr.x+=1e-4:dr.z+=1e-4,dr.normalize(),lr.crossVectors(n,dr)),lr.normalize(),ur.crossVectors(dr,lr),r[0]=lr.x,r[4]=ur.x,r[8]=dr.x,r[1]=lr.y,r[5]=ur.y,r[9]=dr.y,r[2]=lr.z,r[6]=ur.z,r[10]=dr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ar.set(r[0],r[1],r[2]).length(),o=ar.set(r[4],r[5],r[6]).length(),s=ar.set(r[8],r[9],r[10]).length();i<0&&(a=-a),or.copy(this);let c=1/a,l=1/o,u=1/s;return or.elements[0]*=c,or.elements[1]*=c,or.elements[2]*=c,or.elements[4]*=l,or.elements[5]*=l,or.elements[6]*=l,or.elements[8]*=u,or.elements[9]*=u,or.elements[10]*=u,t.setFromRotationMatrix(or),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ar=new B,or=new ir,sr=new B(0,0,0),cr=new B(1,1,1),lr=new B,ur=new B,dr=new B,fr=new ir,pr=new ln,mr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-an(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(an(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-an(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(an(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pr.setFromEuler(this),this.setFromQuaternion(pr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mr.DEFAULT_ORDER=`XYZ`;var hr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gr=0,_r=new B,vr=new ln,yr=new ir,br=new B,xr=new B,Sr=new B,Cr=new ln,wr=new B(1,0,0),Tr=new B(0,1,0),Er=new B(0,0,1),ei={type:`added`},ti={type:`removed`},ni={type:`childadded`,child:null},ri={type:`childremoved`,child:null},ii=!0,ai=!0,oi=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new mr,r=new ln,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ir},normalMatrix:{value:new V}}),this.matrix=new ir,this.matrixWorld=new ir,this.matrixAutoUpdate=ii,this.matrixWorldAutoUpdate=ai,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(wr,e)}rotateY(e){return this.rotateOnAxis(Tr,e)}rotateZ(e){return this.rotateOnAxis(Er,e)}translateOnAxis(e,t){return _r.copy(e).applyQuaternion(this.quaternion),this.position.add(_r.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wr,e)}translateY(e){return this.translateOnAxis(Tr,e)}translateZ(e){return this.translateOnAxis(Er,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?br.copy(e):br.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(xr,br,this.up):yr.lookAt(br,xr,this.up),this.quaternion.setFromRotationMatrix(yr),r&&(yr.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(yr),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?R(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null):R(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ti),ri.child=e,this.dispatchEvent(ri),ri.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Sr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Cr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ii=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ai=e}};oi.DEFAULT_UP=new B(0,1,0);var H=class extends oi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},si={type:`move`},ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new H,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new H,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new H,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(si)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new H;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},li={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ui={h:0,s:0,l:0},di={h:0,s:0,l:0};function fi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,hn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=hn.workingColorSpace){return this.r=e,this.g=t,this.b=n,hn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=hn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=an(t,0,1),n=an(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fi(i,r,e+1/3),this.g=fi(i,r,e),this.b=fi(i,r,e-1/3)}return hn.colorSpaceToWorking(this,r),this}setStyle(e,t=mt){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=li[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}copyLinearToSRGB(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return hn.workingToColorSpace(pi.copy(this),e),Math.round(an(pi.r*255,0,255))*65536+Math.round(an(pi.g*255,0,255))*256+Math.round(an(pi.b*255,0,255))}getHexString(e=mt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=hn.workingColorSpace){hn.workingToColorSpace(pi.copy(this),t);let n=pi.r,r=pi.g,i=pi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=hn.workingColorSpace){return hn.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=mt){hn.workingToColorSpace(pi.copy(this),e);let t=pi.r,n=pi.g,r=pi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(di),ui.s===0&&(ui.h=di.h),di.s===0&&(di.h=ui.h);let n=on(ui.h,di.h,t),r=on(ui.s,di.s,t),i=on(ui.l,di.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new U;U.NAMES=li;var mi=class extends oi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},hi=new B,gi=new B,_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new En,Ei=new En,ea=new En,ta=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),hi.subVectors(e,t),r.cross(hi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){hi.subVectors(r,t),gi.subVectors(n,t),_i.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(gi),s=hi.dot(_i),c=gi.dot(gi),l=gi.dot(_i),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,vi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,vi.x),s.addScaledVector(a,vi.y),s.addScaledVector(o,vi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ti.setScalar(0),Ei.setScalar(0),ea.setScalar(0),Ti.fromBufferAttribute(e,t),Ei.fromBufferAttribute(e,n),ea.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ti,i.x),a.addScaledVector(Ei,i.y),a.addScaledVector(ea,i.z),a}static isFrontFacing(e,t,n,r){return hi.subVectors(n,t),gi.subVectors(e,t),hi.cross(gi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),hi.cross(gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;yi.subVectors(r,n),bi.subVectors(i,n),Si.subVectors(e,n);let s=yi.dot(Si),c=bi.dot(Si);if(s<=0&&c<=0)return t.copy(n);Ci.subVectors(e,r);let l=yi.dot(Ci),u=bi.dot(Ci);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(yi,a);wi.subVectors(e,i);let f=yi.dot(wi),p=bi.dot(wi);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(bi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return xi.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(xi,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(yi,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},na=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ia.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ia.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ia.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ia):ia.fromBufferAttribute(r,t),ia.applyMatrix4(e.matrixWorld),this.expandByPoint(ia);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ia),ia.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fa),pa.subVectors(this.max,fa),oa.subVectors(e.a,fa),sa.subVectors(e.b,fa),ca.subVectors(e.c,fa),!_a(ga,oa,sa,ca,pa)))return!1;la.subVectors(sa,oa),ua.subVectors(ca,sa),da.subVectors(oa,ca);let t=[0,-la.z,la.y,0,-ua.z,ua.y,0,-da.z,da.y,la.z,0,-la.x,ua.z,0,-ua.x,da.z,0,-da.x,-la.y,la.x,0,-ua.y,ua.x,0,-da.y,da.x,0];return _a(t,oa,sa,ca,pa)?(ma.crossVectors(la,ua),t=[ma.x,ma.y,ma.z],_a(t,oa,sa,ca,pa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ia).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ia).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ra[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ra[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ra[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ra[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ra[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ra[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ra[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ra[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ra)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ra=[new B,new B,new B,new B,new B,new B,new B,new B],ia=new B,aa=new na,oa=new B,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=[1,0,0,0,1,0,0,0,1];function _a(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ha.fromArray(e,a);let o=i.x*Math.abs(ha.x)+i.y*Math.abs(ha.y)+i.z*Math.abs(ha.z),s=t.dot(ha),c=n.dot(ha),l=r.dot(ha);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var va=new B,ya=new z,ba=0,xa=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ba++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_t,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXY(t,ya.x,ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix3(e),this.setXYZ(t,va.x,va.y,va.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyMatrix4(e),this.setXYZ(t,va.x,va.y,va.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.applyNormalMatrix(e),this.setXYZ(t,va.x,va.y,va.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)va.fromBufferAttribute(this,t),va.transformDirection(e),this.setXYZ(t,va.x,va.y,va.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},Sa=class extends xa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ca=class extends xa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},W=class extends xa{constructor(e,t,n){super(new Float32Array(e),t,n)}},wa=new na,Ta=new B,Ea=new B,eo=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?wa.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ta,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(Ea)),this.expandByPoint(Ta.copy(e.center).sub(Ea)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},to=0,no=new ir,ro=new oi,io=new B,ao=new na,oo=new na,so=new B,co=new B,lo=new B,uo=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?Ca:Sa)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return no.makeRotationFromQuaternion(e),this.applyMatrix4(no),this}rotateX(e){return no.makeRotationX(e),this.applyMatrix4(no),this}rotateY(e){return no.makeRotationY(e),this.applyMatrix4(no),this}rotateZ(e){return no.makeRotationZ(e),this.applyMatrix4(no),this}translate(e,t,n){return no.makeTranslation(e,t,n),this.applyMatrix4(no),this}scale(e,t,n){return no.makeScale(e,t,n),this.applyMatrix4(no),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new W(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new na);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ao.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(this.boundingBox.min,ao.min),lo.addVectors(this.boundingBox.max,ao.max),this.boundingBox.expandByPoint(co),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(ao.min),this.boundingBox.expandByPoint(ao.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&R(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)R(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(ao.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];oo.setFromBufferAttribute(n),this.morphTargetsRelative?(co.addVectors(ao.min,oo.min),lo.addVectors(ao.max,oo.max),ao.expandByPoint(co),ao.expandByPoint(lo)):(ao.expandByPoint(oo.min),ao.expandByPoint(oo.max))}ao.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)so.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(so));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)so.fromBufferAttribute(a,t),o&&(io.fromBufferAttribute(e,t),so.add(io)),r=Math.max(r,n.distanceToSquared(so))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&R(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){R(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new xa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new xa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)so.fromBufferAttribute(e,t),so.normalize(),e.setXYZ(t,so.x,so.y,so.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new xa(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},fo=new B,po=new B,mo=new V,ho=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fo.subVectors(n,t).cross(po.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mo.getNormalMatrix(e),r=this.coplanarPoint(fo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},go=0,_o=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:go++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gt,this.stencilZFail=gt,this.stencilZPass=gt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ho().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},vo=new B,yo=new B,bo=new B,xo=new B,So=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vo.copy(this.origin).addScaledVector(this.direction,t),vo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){yo.copy(e).add(t).multiplyScalar(.5),bo.copy(t).sub(e).normalize(),xo.copy(this.origin).sub(yo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(bo),o=xo.dot(this.direction),s=-xo.dot(bo),c=xo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yo).addScaledVector(bo,d),f}intersectSphere(e,t){if(e.radius<0)return null;vo.subVectors(e.center,this.origin);let n=vo.dot(this.direction),r=vo.dot(vo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,N=ee-re*k,se=te-j*A,ce=ne-re*A,le=se*N-ce*oe,ue=ae*ce-M*se,de=oe*M-N*ae;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=ie*(le*D+ue*k+de*A);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Co=class extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wo=new ir,To=new So,Eo=new eo,es=new B,ts=new B,ns=new B,rs=new B,is=new B,as=new B,os=new B,ss=new z,cs=new z,ls=new z,us=new En,ds=new En,fs=new B,ps=new B,G=class extends oi{constructor(e=new uo,t=new Co){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ds.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(us.fromBufferAttribute(a[e],t),o?ds.addScaledVector(us,r):ds.addScaledVector(us.sub(n),r))}n.add(ds)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),To.copy(e.ray).recast(e.near),Eo.containsPoint(To.origin)===!1&&(To.intersectSphere(Eo,es)===null||To.origin.distanceToSquared(es)>(e.far-e.near)**2)||(wo.copy(i).invert(),To.copy(e.ray).applyMatrix4(wo),(n.boundingBox===null||To.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,To)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ms(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ms(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ms(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ms(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ms(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ts),e.getVertexAttribute(`position`,c,ns),e.getVertexAttribute(`position`,l,rs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;ps.copy(s),ps.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(ps);return c<n.near||c>n.far?null:{distance:c,point:ps.clone(),object:e}}(e,t,n,r,ts,ns,rs,fs);if(u){let t=new B;ta.getBarycoord(fs,ts,ns,rs,t),i&&(e.getVertexAttribute(`uv`,s,ss),e.getVertexAttribute(`uv`,c,cs),e.getVertexAttribute(`uv`,l,ls),u.uv=new z().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ss),e.getVertexAttribute(`uv1`,c,cs),e.getVertexAttribute(`uv1`,l,ls),u.uv1=new z().addScaledVector(ss,t.x).addScaledVector(cs,t.y).addScaledVector(ls,t.z)),o&&(e.getVertexAttribute(`normal`,s,is),e.getVertexAttribute(`normal`,c,as),e.getVertexAttribute(`normal`,l,os),u.normal=new B().addScaledVector(is,t.x).addScaledVector(as,t.y).addScaledVector(os,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};ta.getNormal(ts,ns,rs,n.normal),u.face=n,u.barycoord=t}return u}var hs=class extends Tn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Sl,l=Sl,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},gs=class extends xa{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_s=new ir,vs=new ir,ys=[],bs=new na,xs=new ir,Ss=new G,Cs=new eo,ws=class extends G{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,xs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new na),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),bs.copy(e.boundingBox).applyMatrix4(_s),this.boundingBox.union(bs)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_s),Cs.copy(e.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(Cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(n),e.ray.intersectsSphere(Cs)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,_s),vs.multiplyMatrices(n,_s),Ss.matrixWorld=vs,Ss.raycast(e,ys);for(let e=0,n=ys.length;e<n;e++){let n=ys[e];n.instanceId=i,n.object=this,t.push(n)}ys.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new eo,Es=new z(.5,.5),ec=new B,tc=class{constructor(e=new ho,t=new ho,n=new ho,r=new ho,i=new ho,a=new ho){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(e){return Ts.center.set(0,0,0),Ts.radius=.7071067811865476+Es.distanceTo(e.center),Ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nc=new ir,rc=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];nc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new tc),n[e].setFromProjectionMatrix(nc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ic=class extends _o{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ac=new B,oc=new B,sc=new ir,cc=new So,lc=new eo,uc=new B,dc=new B,fc=class extends oi{constructor(e=new uo,t=new ic){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ac.fromBufferAttribute(t,e-1),oc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ac.distanceTo(oc);e.setAttribute(`lineDistance`,new W(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(r),lc.radius+=i,e.ray.intersectsSphere(lc)===!1)return;sc.copy(r).invert(),cc.copy(e.ray).applyMatrix4(sc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pc(this,e,cc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pc(this,e,cc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pc(this,e,cc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pc(this,e,cc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ac.fromBufferAttribute(s,i),oc.fromBufferAttribute(s,a),n.distanceSqToSegment(ac,oc,uc,dc)>r)return;uc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(uc);if(!(c<t.near||c>t.far))return{distance:c,point:dc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var mc=new B,hc=new B,gc=class extends fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mc.fromBufferAttribute(t,e),hc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mc.distanceTo(hc);e.setAttribute(`lineDistance`,new W(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_c=class extends _o{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vc=new ir,yc=new So,bc=new eo,xc=new B,Sc=class extends oi{constructor(e=new uo,t=new _c){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),bc.radius+=i,e.ray.intersectsSphere(bc)===!1)return;vc.copy(r).invert(),yc.copy(e.ray).applyMatrix4(vc);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);xc.fromBufferAttribute(l,n),Cc(xc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)xc.fromBufferAttribute(l,a),Cc(xc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Cc(e,t,n,r,i,a,o){let s=yc.distanceSqToPoint(e);if(s<n){let n=new B;yc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var wc=class extends Tn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Tc=class extends Tn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ec=class extends Tn{constructor(e,t,n=m,r,i,a,o=Sl,s=Sl,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends Ec{constructor(e,t=m,n=301,r,i,a=Sl,o=Sl,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},nl=class e extends uo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rl=class e extends uo{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new B,g=new B;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new W(o,3)),this.setAttribute(`normal`,new W(s,3)),this.setAttribute(`uv`,new W(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},il=class e extends uo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new B,l=new z;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`normal`,new W(o,3)),this.setAttribute(`uv`,new W(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},al=class e extends uo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class e extends al{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class e extends uo{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new B,r=new B,i=new B;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new B;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new B;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new B,t=new B,n=new B,r=new B,o=new z,s=new z,c=new z;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new W(i,3)),this.setAttribute(`normal`,new W(i.slice(),3)),this.setAttribute(`uv`,new W(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},cl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new ir;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(an(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(an(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ll=class extends cl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends ll{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fl=new B,pl=new B,ml=new n,hl=new n,gl=new n,_l=class extends cl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(pl.subVectors(n[0],n[1]).add(n[0]),s=pl);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(fl.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=fl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ml.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),hl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),gl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ml.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),hl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),gl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ml.calc(o),hl.calc(o),gl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function bl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var xl=class extends cl{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bl(e,n.x,r.x,i.x,a.x),bl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},r=class extends cl{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(bl(e,n.x,r.x,i.x,a.x),bl(e,n.y,r.y,i.y,a.y),bl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends cl{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends cl{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends cl{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(yl(e,n.x,r.x,i.x),yl(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends cl{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(yl(e,n.x,r.x,i.x),yl(e,n.y,r.y,i.y),yl(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends cl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(vl(a,o.x,s.x,c.x,l.x),vl(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:_l,CubicBezierCurve:xl,CubicBezierCurve3:r,EllipseCurve:ll,LineCurve:Cl,LineCurve3:wl,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:El,SplineCurve:eu}),nu=class extends cl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new tu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new tu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ru=class extends nu{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cl(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tl(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xl(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new eu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ll(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},iu=class extends ru{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ru().fromJSON(n))}return this}};function au(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ou(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ou(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(_u(o))}i.sort(pu);for(let e=0;e<i.length;e++)n=mu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cu(a,o,n,s,c,l,0),o}function ou(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=td(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=td(i/r|0,e[i],e[i+1],a);return a&&Su(a,a.next)&&(nd(a),a=a.next),a}function su(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Su(n,n.next)||xu(n.prev,n,n.next)===0)){if(nd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=gu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?uu(e,r,i,a):lu(e))t.push(c.i,e.i,l.i),nd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=du(su(e),t),cu(e,t,n,r,i,a,2)):o===2&&fu(e,t,n,r,i,a):cu(su(e),t,n,r,i,a,1);break}}}function lu(e){let t=e.prev,n=e.next;if(xu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&yu(r,o,i,s,a,c,p.x,p.y)&&xu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function uu(e,t,n,r){let i=e.prev,a=e.next;if(xu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=gu(f,p,t,n,r),_=gu(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yu(o,l,s,u,c,d,v.x,v.y)&&xu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yu(o,l,s,u,c,d,y.x,y.y)&&xu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&yu(o,l,s,u,c,d,v.x,v.y)&&xu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&yu(o,l,s,u,c,d,y.x,y.y)&&xu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function du(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Su(r,i)&&Cu(r,n,n.next,i)&&Eu(r,i)&&Eu(i,r)&&(t.push(r.i,n.i,i.i),nd(n),nd(n.next),n=e=i),n=n.next}while(n!==e);return su(n)}function fu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&bu(o,e)){let s=ed(o,e);o=su(o,o.next),s=su(s,s.next),cu(o,t,n,r,i,a,0),cu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function mu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Su(e,n))return n;do{if(Su(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&vu(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Eu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=ed(n,e);return su(r,r.next),su(n,n.next)}function hu(e,t){return xu(e.prev,e,t.prev)<0&&xu(t.next,e,e.next)<0}function gu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function _u(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function vu(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function yu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&vu(e,t,n,r,i,a,o,s)}function bu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Cu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(Eu(e,t)&&Eu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(xu(e.prev,e,t.prev)||xu(e,t.prev,t))||Su(e,t)&&xu(e.prev,e,e.next)>0&&xu(t.prev,t,t.next)>0)}function xu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Su(e,t){return e.x===t.x&&e.y===t.y}function Cu(e,t,n,r){let i=Tu(xu(e,t,n)),a=Tu(xu(e,t,r)),o=Tu(xu(n,r,e)),s=Tu(xu(n,r,t));return!!(i!==a&&o!==s||i===0&&wu(e,n,t)||a===0&&wu(e,r,t)||o===0&&wu(n,e,r)||s===0&&wu(n,t,r))}function wu(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Tu(e){return e>0?1:e<0?-1:0}function Eu(e,t){return xu(e.prev,e,e.next)<0?xu(e,t,e.next)>=0&&xu(e,e.prev,t)>=0:xu(e,t,e.prev)<0||xu(e,e.next,t)<0}function ed(e,t){let n=rd(e.i,e.x,e.y),r=rd(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function td(e,t,n,r){let i=rd(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function nd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function rd(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var id=class{static triangulate(e,t,n=2){return au(e,t,n)}},ad=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];od(e),sd(n,e);let a=e.length;t.forEach(od);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,sd(n,t[e]);let o=id.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function od(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function sd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var cd=class e extends uo{constructor(e=new iu([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new W(r,3)),this.setAttribute(`uv`,new W(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ld:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;ad.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];ad.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||R(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let re;if(p===0)re=ad.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=ad.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];N(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];N(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];N(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];N(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;M(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];M(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function M(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function N(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new tu[i.type]().fromJSON(i)),new e(r,t.options)}},ld={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}},ud=class e extends sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},dd=class e extends uo{constructor(e=[new z(0,-.5),new z(.5,0),new z(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=an(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new B,d=new z,f=new B,p=new B,m=new B,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new W(a,3)),this.setAttribute(`uv`,new W(o,2)),this.setAttribute(`normal`,new W(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},fd=class e extends uo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pd=class e extends uo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new B,p=new z;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new W(s,3)),this.setAttribute(`normal`,new W(c,3)),this.setAttribute(`uv`,new W(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},md=class e extends uo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new W(p,3)),this.setAttribute(`normal`,new W(m,3)),this.setAttribute(`uv`,new W(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hd=class e extends uo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new B,f=new B,p=new B;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new W(c,3)),this.setAttribute(`normal`,new W(l,3)),this.setAttribute(`uv`,new W(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gd=class e extends uo{constructor(e=new El(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,s=new B,c=new z,l=new B,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new W(u,3)),this.setAttribute(`normal`,new W(d,3)),this.setAttribute(`uv`,new W(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new tu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function _d(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yd(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vd(e){let t={};for(let n=0;n<e.length;n++){let r=_d(e[n]);for(let e in r)t[e]=r[e]}return t}function yd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:hn.workingColorSpace}var xd={clone:_d,merge:vd},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wd=class extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_d(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new En().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ir().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Td=class extends wd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ed=class extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ef=class extends Ed{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new z(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return an(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){wt(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},tf=class extends _o{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nf=class extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rf=class extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function af(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function of(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var sf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},cf=class extends sf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:P,endingEnd:P}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case dt:i=e,o=2*t-n;break;case ft:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case dt:a=e,s=2*n-t;break;case ft:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},lf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},uf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},df=class extends sf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=mf(n,t,g,y,r);i[p]=ff(x,o,_,b,m)}return i}};function ff(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function pf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function mf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=ff(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=pf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var hf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=af(t,this.TimeBufferType),this.values=af(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:af(e.times,Array),values:af(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),of(e.settings)&&(n.settings={inTangents:af(e.settings.inTangents,Array),outTangents:af(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new df(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case ct:t=this.InterpolantFactoryMethodLinear;break;case lt:t=this.InterpolantFactoryMethodSmooth;break;case ut:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return ct;case this.InterpolantFactoryMethodSmooth:return lt;case this.InterpolantFactoryMethodBezier:return ut}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;of(this.settings)&&(gf(this.settings.inTangents,e),gf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;of(this.settings)&&(_f(this.settings.inTangents,e),_f(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(R(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(R(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){R(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){R(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){R(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,of(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function _f(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}hf.prototype.ValueTypeName=``,hf.prototype.TimeBufferType=Float32Array,hf.prototype.ValueBufferType=Float32Array,hf.prototype.DefaultInterpolation=ct;var vf=class extends hf{constructor(e,t,n){super(e,t,n)}};vf.prototype.ValueTypeName=`bool`,vf.prototype.ValueBufferType=Array,vf.prototype.DefaultInterpolation=st,vf.prototype.InterpolantFactoryMethodLinear=void 0,vf.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};yf.prototype.ValueTypeName=`color`;var bf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};bf.prototype.ValueTypeName=`number`;var xf=class extends sf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ln.slerpFlat(i,0,a,c-o,a,c,s);return i}},Sf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Sf.prototype.ValueTypeName=`quaternion`,Sf.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends hf{constructor(e,t,n){super(e,t,n)}};Cf.prototype.ValueTypeName=`string`,Cf.prototype.ValueBufferType=Array,Cf.prototype.DefaultInterpolation=st,Cf.prototype.InterpolantFactoryMethodLinear=void 0,Cf.prototype.InterpolantFactoryMethodSmooth=void 0;var wf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}};wf.prototype.ValueTypeName=`vector`;var Tf=class extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ef=class extends Tf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ep=new ir,tp=new B,np=new B,rp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ir,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tc,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new En(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ep.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ep,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ep)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ip=new B,ap=new ln,op=new B,sp=class extends oi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ir,this.projectionMatrix=new ir,this.projectionMatrixInverse=new ir,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cp=new B,lp=new z,up=new z,dp=class extends sp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cp.x,cp.y).multiplyScalar(-e/cp.z),cp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cp.x,cp.y).multiplyScalar(-e/cp.z)}getViewSize(e,t){return this.getViewBounds(e,lp,up),t.subVectors(up,lp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fp=class extends rp{constructor(){super(new dp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},pp=class extends Tf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new fp}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},mp=class extends rp{constructor(){super(new dp(90,1,.5,500)),this.isPointLightShadow=!0}},hp=class extends Tf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new mp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gp=class extends sp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_p=class extends rp{constructor(){super(new gp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vp=class extends Tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new _p}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},yp=-90,bp=1,xp=class extends oi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dp(yp,bp,e,t);r.layers=this.layers,this.add(r);let i=new dp(yp,bp,e,t);i.layers=this.layers,this.add(i);let a=new dp(yp,bp,e,t);a.layers=this.layers,this.add(a);let o=new dp(yp,bp,e,t);o.layers=this.layers,this.add(o);let s=new dp(yp,bp,e,t);s.layers=this.layers,this.add(s);let c=new dp(yp,bp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Sp=class extends dp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Cp=RegExp(`[\\[\\]\\.:\\/]`,`g`),wp=`[^\\[\\]\\.:\\/]`,Tp=`((?:WC+[\\/:])*)`.replace(`WC`,wp),Ep=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wp),em=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wp),tm=RegExp(`^`+Tp+`([^\\[\\]:\\/]+)?`+Ep+em+`$`),nm=[`material`,`materials`,`bones`,`map`],rm=[`__proto__`,`constructor`,`prototype`],im=class{constructor(e,t,n){let r=n||am.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},am=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cp,``)}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nm.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(rm.includes(r)||rm.includes(n.objectIndex)||rm.includes(i)||rm.includes(a)){R(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){R(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){R(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){R(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){R(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){R(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){R(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){R(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){R(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){R(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};am.Composite=im,am.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},am.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},am.prototype.GetterByBindingType=[am.prototype._getValue_direct,am.prototype._getValue_array,am.prototype._getValue_arrayElement,am.prototype._getValue_toArray],am.prototype.SetterByBindingTypeAndVersioning=[[am.prototype._setValue_direct,am.prototype._setValue_direct_setNeedsUpdate,am.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[am.prototype._setValue_array,am.prototype._setValue_array_setNeedsUpdate,am.prototype._setValue_array_setMatrixWorldNeedsUpdate],[am.prototype._setValue_arrayElement,am.prototype._setValue_arrayElement_setNeedsUpdate,am.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[am.prototype._setValue_fromArray,am.prototype._setValue_fromArray_setNeedsUpdate,am.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var om=new ir,sm=class{constructor(e,t,n=0,r=1/0){this.ray=new So(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):R(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return om.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(om),this}intersectObject(e,t=!0,n=[]){return lm(e,this,n,t),n.sort(cm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)lm(e[r],this,n,t);return n.sort(cm),n}};function cm(e,t){return e.distance-t.distance}function lm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)lm(r[e],t,n,!0)}}function um(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case N:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function dm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function fm(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var pm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},mm=class extends tr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new wc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nl(5,5,5),i=new wd({name:`CubemapFromEquirect`,uniforms:_d(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new G(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new xp(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},hm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new xp(1,10,null),this._boxMesh=new G(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gm(e,t,n){return new mm(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:F,depthBuffer:n})}function _m(e,t,n){return new wd({name:e,uniforms:t,vertexShader:pm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vm(e){return _m(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ym(e){return _m(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bm=256,xm=256,Sm=512,Cm=class{constructor(e){this._cubeMapGenerator=new hm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),bm),s=Math.min(2*a,xm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=gm(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_m(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),xm),Sm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},wm={basic:{uniforms:vd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:pm.meshbasic_vert,fragmentShader:pm.meshbasic_frag},lambert:{uniforms:vd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:pm.meshlambert_vert,fragmentShader:pm.meshlambert_frag},phong:{uniforms:vd([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pm.meshphong_vert,fragmentShader:pm.meshphong_frag},standard:{uniforms:vd([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pm.meshphysical_vert,fragmentShader:pm.meshphysical_frag},toon:{uniforms:vd([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new U(0)}}]),vertexShader:pm.meshtoon_vert,fragmentShader:pm.meshtoon_frag},matcap:{uniforms:vd([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:pm.meshmatcap_vert,fragmentShader:pm.meshmatcap_frag},points:{uniforms:vd([K.points,K.fog]),vertexShader:pm.points_vert,fragmentShader:pm.points_frag},dashed:{uniforms:vd([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pm.linedashed_vert,fragmentShader:pm.linedashed_frag},depth:{uniforms:vd([K.common,K.displacementmap]),vertexShader:pm.depth_vert,fragmentShader:pm.depth_frag},normal:{uniforms:vd([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:pm.meshnormal_vert,fragmentShader:pm.meshnormal_frag},sprite:{uniforms:vd([K.sprite,K.fog]),vertexShader:pm.sprite_vert,fragmentShader:pm.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pm.background_vert,fragmentShader:pm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:pm.backgroundCube_vert,fragmentShader:pm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pm.cube_vert,fragmentShader:pm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pm.equirect_vert,fragmentShader:pm.equirect_frag},distance:{uniforms:vd([K.common,K.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pm.distance_vert,fragmentShader:pm.distance_frag},shadow:{uniforms:vd([K.lights,K.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:pm.shadow_vert,fragmentShader:pm.shadow_frag}};wm.physical={uniforms:vd([wm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:pm.meshphysical_vert,fragmentShader:pm.meshphysical_frag};var Tm={r:0,b:0,g:0},Em=new ir,eh=new V;eh.set(-1,0,0,0,1,0,0,0,1);function th(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Cm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(Tm,bd(e)),n.buffers.color.setClear(Tm.r,Tm.g,Tm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new G(new nl(1,1,1),new wd({name:`BackgroundCubeMaterial`,uniforms:_d(wm.backgroundCube.uniforms),vertexShader:wm.backgroundCube.vertexShader,fragmentShader:wm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eh),l.material.toneMapped=hn.getTransfer(i.colorSpace)!==I,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new G(new fd(2,2),new wd({name:`BackgroundMaterial`,uniforms:_d(wm.background.uniforms),vertexShader:wm.background.vertexShader,fragmentShader:wm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=hn.getTransfer(i.colorSpace)!==I,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function nh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function rh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ih(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&L(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ah(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ho,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var oh=256,sh=3,ch=20,lh=256,uh=16,dh=3,fh=new B,ph=new U,mh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=fh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ph));let h=new xp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(oh,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?oh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gm(e,!1,!1),n=Math.log2(e)-sh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_m(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lh}u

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
	`),this._integrationMaterial=_m(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uh}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/uh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-dh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(lh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_m(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ch}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function hh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new mh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new mh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new mm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function gh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _h(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Ca:Sa)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function vh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function yh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:R(`WebGLInfo: Unknown draw mode:`,r)}}}}function bh(e,t,n){let r=new WeakMap,i=new En;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new nr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function xh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Sh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ch(e,t,n,r,i,a){let o=new tr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new uo;u.setAttribute(`position`,new W([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new W([0,2,0,0,2,0],2));let d=new Td({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new G(u,d),p=new gp(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new tr(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Ec(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},hn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Sh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var wh=new Tn,Th=new Ec(1,1),Eh=new el(1),eg=new nr,tg=new e,ng=new wc,rg=[],ig=[],ag=new Float32Array(16),og=new Float32Array(9),sg=new Float32Array(4);function cg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rg[i];if(a===void 0&&(a=new Float32Array(i),rg[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ug(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dg(e,t){let n=ig[t];n===void 0&&(n=new Int32Array(t),ig[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2fv(this.addr,t),ug(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lg(n,t))return;e.uniform3fv(this.addr,t),ug(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4fv(this.addr,t),ug(n,t)}}function gg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;sg.set(r),e.uniformMatrix2fv(this.addr,!1,sg),ug(n,r)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;og.set(r),e.uniformMatrix3fv(this.addr,!1,og),ug(n,r)}}function vg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ug(n,t)}else{if(lg(n,r))return;ag.set(r),e.uniformMatrix4fv(this.addr,!1,ag),ug(n,r)}}function yg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2iv(this.addr,t),ug(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lg(n,t))return;e.uniform3iv(this.addr,t),ug(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4iv(this.addr,t),ug(n,t)}}function Cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lg(n,t))return;e.uniform2uiv(this.addr,t),ug(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lg(n,t))return;e.uniform3uiv(this.addr,t),ug(n,t)}}function Eg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lg(n,t))return;e.uniform4uiv(this.addr,t),ug(n,t)}}function e_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?e_(Th):wh,n.setTexture2D(t||a,i)}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tg,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?e_(Eh):ng,n.setTextureCube(t||a,i)}function i_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||eg,i)}function a_(e,t){e.uniform1fv(this.addr,t)}function o_(e,t){let n=cg(t,this.size,2);e.uniform2fv(this.addr,n)}function s_(e,t){let n=cg(t,this.size,3);e.uniform3fv(this.addr,n)}function c_(e,t){let n=cg(t,this.size,4);e.uniform4fv(this.addr,n)}function l_(e,t){let n=cg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u_(e,t){let n=cg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d_(e,t){let n=cg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f_(e,t){e.uniform1iv(this.addr,t)}function p_(e,t){e.uniform2iv(this.addr,t)}function m_(e,t){e.uniform3iv(this.addr,t)}function h_(e,t){e.uniform4iv(this.addr,t)}function g_(e,t){e.uniform1uiv(this.addr,t)}function __(e,t){e.uniform2uiv(this.addr,t)}function v_(e,t){e.uniform3uiv(this.addr,t)}function y_(e,t){e.uniform4uiv(this.addr,t)}function b_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i),o;lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?e_(Th):wh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i);lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tg,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i),o;lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?e_(Eh):ng;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=dg(n,i);lg(r,a)||(e.uniform1iv(this.addr,a),ug(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||eg,a[e])}var w_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return hg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return yg;case 35667:case 35671:return bg;case 35668:case 35672:return xg;case 35669:case 35673:return Sg;case 5125:return Cg;case 36294:return wg;case 36295:return Tg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return i_}}(t.type)}},T_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return a_;case 35664:return o_;case 35665:return s_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return h_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return C_}}(t.type)}},E_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},e1=/(\w+)(\])?(\[|\.)?/g;function t1(e,t){e.seq.push(t),e.map[t.id]=t}function n1(e,t,n){let r=e.name,i=r.length;for(e1.lastIndex=0;;){let a=e1.exec(r),o=e1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){t1(n,l===void 0?new w_(s,e,t):new T_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new E_(s),t1(n,e)),n=e}}}var r1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);n1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function i1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var a1=37297,o1=0,s1=new V;function c1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var l1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u1=new B;function d1(e){return e!==``}function f1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m1=/^[ \t]*#include +<([\w\d./]+)>/gm;function h1(e){return e.replace(m1,g1)}function g1(e,t){let n=pm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return h1(n)}var _1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v1(e){return e.replace(_1,y1)}function y1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function b1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var x1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},S1={302:`ENVMAP_MODE_REFRACTION`},C1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function w1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return x1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:S1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:C1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d1).join(`
`)).length>0&&(g+=`
`)):(h=[b1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d1).join(`
`),g=[b1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:pm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l1[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,pm.colorspace_pars_fragment,function(e,t){let n=function(e){hn._getMatrix(s1,hn.workingColorSpace,e);let t=`mat3( ${s1.elements.map(e=>e.toFixed(4))} )`;switch(hn.getTransfer(e)){case ht:return[t,`LinearTransferOETF`];case I:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(hn.getLuminanceCoefficients(u1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u1.x.toFixed(4)}, ${u1.y.toFixed(4)}, ${u1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d1).join(`
`)),o=h1(o),o=f1(o,n),o=p1(o,n),s=h1(s),s=f1(s,n),s=p1(s,n),o=v1(o),s=v1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=i1(i,i.VERTEX_SHADER,v),x=i1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c1(i,b,`vertex`),n=c1(i,x,`fragment`);R(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new r1(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,a1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var T1=0,E1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e0(e),t.set(e,n)),n}},e0=class{constructor(e){this.id=T1++,this.code=e,this.usedTimes=0}};function t0(e,t,n,r,i,a){let o=new hr,s=new E1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=wm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,N=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,lt=!!i.alphaMap,ut=i.alphaTest>0,P=!!i.alphaHash,dt=!!i.extensions,ft=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=e.toneMapping);let pt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,mt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:hn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?pt.length-1:null,envMapSize:M?pt[0].width:null,aoMap:oe,lightMap:N,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:P,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:N&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:lt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||lt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ft,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&hn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&hn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=wm[t];n=xd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new w1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r0),r.length>1&&r.sort(t||i0),i.length>1&&i.sort(t||i0)}}}function o0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a0,e.set(t,[i])):n>=r.length?(i=new a0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new U};break;case`SpotLight`:n={position:new B,direction:new B,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var c0=0;function l0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u0(e){let t=new s0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new ir,o=new ir;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d0(e){let t=new u0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d0(e),t.set(n,[a])):r>=i.length?(a=new d0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m0=`uniform sampler2D shadow_pass;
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
}`,h0=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],g0=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],_0=new ir,v0=new B,y0=new B;function b0(e,t,n){let r=new tc,i=new z,a=new z,s=new En,c=new nf,l=new rf,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new wd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:p0,fragmentShader:m0}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new uo;v.setAttribute(`position`,new xa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new G(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){L(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new tr(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new Ec(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Sl,f.map.depthTexture.magFilter=Sl}else u.isPointLight?(f.map=new mm(i.x),f.map.depthTexture=new el(i.x,m)):(f.map=new tr(i.x,i.y),f.map.depthTexture=new Ec(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Sl,f.map.depthTexture.magFilter=Sl);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),v0.setFromMatrixPosition(u.matrixWorld),e.position.copy(v0),y0.copy(e.position),y0.add(h0[t]),e.up.copy(g0[t]),e.lookAt(y0),e.updateMatrixWorld(),n.makeTranslation(-v0.x,-v0.y,-v0.z),_0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(_0,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new tr(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function x0(e,t){let n=new function(){let t=!1,n=new En,r=null,i=new En(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new En().fromArray(re),M=new En().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:R(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:R(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:R(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:R(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){R(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){R(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function S0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new z,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):bt(`canvas`)}function C(e,t,n){let r=1,i=Se(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ht:hn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{pe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function N(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=de(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=xe(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(ue(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Se(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let se={[rr]:e.REPEAT,[ul]:e.CLAMP_TO_EDGE,[dl]:e.MIRRORED_REPEAT},ce={[Sl]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},le={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Sl,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Sl),e.texParameteri(n,e.TEXTURE_WRAP_S,se[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,se[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,se[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ce[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ce[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,le[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=de(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=hn.getPrimaries(hn.workingColorSpace),r=i.colorSpace===``?null:hn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=xe(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);ue(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=fe(n.start,r.width,4),c=fe(t.start,r.width,4);n.start<=i+1&&a===c&&fe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=um(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=um(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Se(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Se(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function me(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,ye(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function he(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);be(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ge(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?N(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=ye(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)be(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function _e(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ge(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ge(i.__webglFramebuffer[0],t,0):ge(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),he(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),he(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ve=[];function ye(e){return Math.min(l.maxSamples,e.samples)}function be(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function xe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(hn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):R(`WebGLTextures: Unsupported texture color space:`,n)),t}function Se(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?pe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=N,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&me(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&_e(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&be(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),he(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),ue(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)me(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),ue(l,o),me(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),ue(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)me(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else me(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&_e(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(be(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ve.length=0,ve.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ve.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ve))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=be,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function C0(e,t){return{convert:function(n,r=``){let i,a=hn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var w0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T0=`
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

}`,E0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wd({vertexShader:w0,fragmentShader:T0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new G(new fd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ev=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new E0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,ee=null,k=null,te=new dp;te.viewport=new En;let ne=new dp;ne.viewport=new En;let A=[te,ne],j=new Sp,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new tr(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Ec(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new tr(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;N(j,i);for(let e=0;e<a.length;e++)N(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let se=null,ce=new dm;ce.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new dp,o.layers.enable(n),o.viewport=new En,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new tl,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},tv=new ir,nv=new V;nv.set(-1,0,0,0,1,0,0,0,1);function rv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(nv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function iv(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ov=null,sv=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,N=null,se=null,ce=null,le=null;this._outputColorSpace=mt;let ue=0,de=0,fe=null,pe=-1,me=null,he=new En,ge=new En,_e=null,ve=new U(0),ye=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new En(0,0,be,xe),Ee=new En(0,0,be,xe),et=!1,tt=new tc,nt=new rc,rt=!1,it=!1,at=new ir,ot=new B,st=new En,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return fe===null?Se:1}let P=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,F,ht,I,gt,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,an,on,sn,cn,z,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,V,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),P===null){let t=`webgl2`;if((P=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),R(`WebGLRenderer: `+e.message),e}function un(){ft=new gh(P),ft.init(),cn=new C0(P,ft),pt=new ih(P,ft,e,cn),F=new x0(P,ft),pt.reversedDepthBuffer&&b&&F.buffers.depth.setReversed(!0),se=P.createFramebuffer(),ce=P.createFramebuffer(),le=P.createFramebuffer(),ht=new yh(P),I=new n0,gt=new S0(P,ft,F,I,pt,cn,ht),_t=new hh(M),vt=new fm(P),z=new nh(P,vt),xt=new _h(P,vt,ht,z),Ct=new xh(P,xt,vt,z,ht),an=new bh(P,pt,gt),tn=new ah(I),wt=new t0(M,_t,ft,pt,z,tn),Tt=new rv(M,I),Et=new o0,en=new f0(ft),rn=new th(M,_t,F,Ct,S,u),nn=new b0(M,Ct,pt),ln=new iv(P,ht,pt,F),on=new rh(P,ft,ht),sn=new vh(P,ft,ht),ht.programs=wt.programs,M.capabilities=pt,M.extensions=ft,M.properties=I,M.renderLists=Et,M.shadowMap=nn,M.state=F,M.info=ht}C!==1009&&(ae=new Ch(C,t.width,t.height,s,r,i));let dn=new ev(M,P);function V(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),oe=!0}function fn(){St(`WebGLRenderer: Context Restored.`),oe=!1;let e=ht.autoReset,t=nn.enabled,n=nn.autoUpdate,r=nn.needsUpdate,i=nn.type;un(),ht.autoReset=e,nn.enabled=t,nn.autoUpdate=n,nn.needsUpdate=r,nn.type=i}function pn(e){R(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function mn(e){let t=e.target;t.removeEventListener(`dispose`,mn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){wt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&wt.releaseShaderCache(e)})(e),I.remove(e)}(t)}function gn(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),rt===!0&&tn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=dn,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){dn.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)R(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(he)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),F.viewport(he.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),F.scissor(ge.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){F.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(rn.getClearColor())},this.setClearColor=function(){rn.setClearColor(...arguments)},this.getClearAlpha=function(){return rn.getClearAlpha()},this.setClearAlpha=function(){rn.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(fe!==null){let t=fe.texture.format;e=w.has(t)}if(e){let e=fe.texture.type,t=T.has(e),n=rn.getClearColor(),r=rn.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferuiv(P.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,P.clearBufferiv(P.COLOR,0,D))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,V,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ae!==null&&ae.dispose(),rn.dispose(),Et.dispose(),en.dispose(),gt.dispose(),I.dispose(),_t.dispose(),Ct.dispose(),xt.dispose(),z.dispose(),ln.dispose(),wt.dispose(),dn.dispose(),dn.removeEventListener(`sessionstart`,vn),dn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),gt.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=fe===null?M.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:hn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=_t.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=I.get(r),x=j.state.lights;if(rt===!0&&(it===!0||e!==me)){let t=e===me&&r.id===pe;tn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==tn.numPlanes||b.numIntersection!==tn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===er(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):nr(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(F.useProgram(w.program)&&(D=E=T=!0),r.id!==pe&&(pe=r.id,E=!0),T||me!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(P,`projectionMatrix`,e.projectionMatrix),O.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(P,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&O.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),me!==e&&(me=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(P,`sunShadowMap`,x.state.sunShadowMap,gt),x.state.directionalShadowMap.length>0&&O.setValue(P,`directionalShadowMap`,x.state.directionalShadowMap,gt),x.state.spotShadowMap.length>0&&O.setValue(P,`spotShadowMap`,x.state.spotShadowMap,gt),x.state.pointShadowMap.length>0&&O.setValue(P,`pointShadowMap`,x.state.pointShadowMap,gt)),i.isSkinnedMesh){O.setOptional(P,i,`bindMatrix`),O.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(P,`boneTexture`,e.boneTexture,gt))}i.isBatchedMesh&&(O.setOptional(P,i,`batchingTexture`),O.setValue(P,`batchingTexture`,i._matricesTexture,gt),O.setOptional(P,i,`batchingIdTexture`),O.setValue(P,`batchingIdTexture`,i._indirectTexture,gt),O.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(P,`batchingColorTexture`,i._colorsTexture,gt));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(ov===null&&(ov=new hs(av,16,16,ee,g),ov.name=`DFG_LUT`,ov.minFilter=o,ov.magFilter=o,ov.wrapS=ul,ov.wrapT=ul,ov.generateMipmaps=!1,ov.needsUpdate=!0),ov)),E){if(O.setValue(P,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Tt.refreshFogUniforms(k,a),Tt.refreshMaterialUniforms(k,r,Se,xe,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}r1.upload(P,rr(b),k,gt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(r1.upload(P,rr(b),k,gt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(P,`center`,i.center),O.setValue(P,`modelViewMatrix`,i.modelViewMatrix),O.setValue(P,`normalMatrix`,i.normalMatrix),O.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);F.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=xt.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;z.setup(i,r,c,n,l);let _,v=on;if(l!==null&&(_=vt.get(l),(v=sn).setIndex(_)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ut()),v.setMode(P.LINES)):v.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ut()),i.isLineSegments?v.setMode(P.LINES):i.isLineLoop?v.setMode(P.LINE_LOOP):v.setMode(P.LINE_STRIP)}else i.isPoints?v.setMode(P.POINTS):i.isSprite&&v.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?vt.get(l).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),j=en.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),N!==null&&N.updateLights(j.state.lightsArray),it=this.localClippingEnabled,(rt=tn.init(this.clippingPlanes,it))===!0&&tn.setGlobalState(this.clippingPlanes,t),N!==null&&nn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=ie.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new dm;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=Ct.update(e),a=e.material;a.visible&&A.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ct.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,st.z,s,t)}}else a.visible&&A.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),rt===!0&&tn.setGlobalState(M.clippingPlanes,n),r&&F.viewport(he.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new tr(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:hn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||he;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ve),(ye=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),lt&&rn.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),rt===!0&&tn.setGlobalState(M.clippingPlanes,r),wn(e,n,r),gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(gt.updateMultisampleRenderTarget(a),gt.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ve,ye),p!==void 0&&(r.viewport=p),M.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function er(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=ct);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=wt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=wt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=_t.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,mn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=wt.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=wt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=er(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rr(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=r1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,dn.setAnimationLoop(e),e===null?bn.stop():bn.start()},dn.addEventListener(`sessionstart`,vn),dn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){R(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;N!==null&&N.renderStart(e,t);let n=dn.enabled===!0&&dn.isPresenting===!0,r=ae!==null&&(fe===null||n)&&ae.begin(M,fe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),dn.enabled===!0&&dn.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(dn.cameraAutoUpdate===!0&&dn.updateCamera(t),t=dn.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,fe),j=en.get(e,ie.length),j.init(t),j.state.textureUnits=gt.getTextureUnits(),ie.push(j),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,yt,t.reversedDepth),it=this.localClippingEnabled,rt=tn.init(this.clippingPlanes,it),A=Et.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,dn.enabled===!0&&dn.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,M.sortObjects)}xn(e,t,0,M.sortObjects),A.finish(),N!==null&&N.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(Ce,we),(lt=dn.enabled===!1||dn.isPresenting===!1||dn.hasDepthSensing()===!1)&&rn.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&tn.beginShadows();let i=j.state.shadowsArray;if(nn.render(i,e,t),rt===!0&&tn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&rn.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(A,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&rn.render(e),Sn(A,e,t)}fe!==null&&de===0&&(gt.updateMultisampleRenderTarget(fe),gt.updateRenderTargetMipmap(fe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),z.resetDefaultState(),pe=-1,me=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],gt.setTextureUnits(j.state.textureUnits),rt===!0&&tn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,N!==null&&N.renderEnd()},this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return de},this.getRenderTarget=function(){return fe},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){fe=e,ue=t,de=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest,F.viewport(he),F.scissor(ge),F.setScissorTest(_e),pe=-1;return}if(o.__webglFramebuffer===void 0)gt.setupRenderTarget(e);else if(o.__hasExternalTextures)gt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);gt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&gt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,he.copy(e.viewport),ge.copy(e.scissor),_e=e.scissorTest}else he.copy(Te).multiplyScalar(Se).round(),ge.copy(Ee).multiplyScalar(Se).round(),_e=et;if(n!==0&&(r=se),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(he),F.scissor(ge),F.setScissorTest(_e),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}pe=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){R(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,cn.convert(c),cn.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,cn.convert(u),cn.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;gt.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=cn.convert(t.format),_=cn.convert(t.type),v;t.isData3DTexture?(gt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(gt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(gt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,ce),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,le);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&gt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?gt.setTextureCube(e,0):e.isData3DTexture?gt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?gt.setTexture2DArray(e,0):gt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ue=0,de=0,fe=null,F.reset(),z.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=hn._getDrawingBufferColorSpace(e),t.unpackColorSpace=hn._getUnpackColorSpace()}};function cv(e,t){let n=t.n,r=n*n,i=new Uint16Array(r),a=new Float32Array(r);for(let o=0,s=0;o<n;o++)for(let c=0;c<n;c++,s++)i[s]=(e[s]|e[s+r]<<8)+(c?i[s-1]:o?i[s-n]:0),a[s]=i[s]*t.q;return a}function lv(e,t){let n=t.n*t.n,r=new Uint8Array(n*4);for(let t=0;t<4;t++)for(let i=0,a=0;i<n;i++)r[i*4+t]=a=e[t*n+i]+a&255;return r}var uv=class{constructor(e,t){this.h=function(e,t,n){let r=new Float32Array(t*t),i=new Float32Array(t*t),a=e=>e<0?0:e>=t?t-1:e,o=1/11;for(let n=0;n<t;n++){let i=0;for(let r=-5;r<=5;r++)i+=e[n*t+a(r)];for(let s=0;s<t;s++)r[n*t+s]=i*o,i+=e[n*t+a(s+5+1)]-e[n*t+a(s-5)]}for(let e=0;e<t;e++){let n=0;for(let i=-5;i<=5;i++)n+=r[a(i)*t+e];for(let s=0;s<t;s++)i[s*t+e]=n*o,n+=r[a(s+5+1)*t+e]-r[a(s-5)*t+e]}for(let r=1;r<t-1;r++)for(let a=1;a<t-1;a++){let o=r*t+a,s=Math.hypot(i[o+1]-i[o-1],i[o+t]-i[o-t])/(2*n),c=Math.min(1,Math.max(0,(s-.1)/.16));c=1-c*c*(3-2*c),e[o]+=(i[o]-e[o])*c*.9}return e}(e,t.n,t.size/t.n),this.map=t,this.N=t.n,this.dx=t.size/t.n,this.site={x:0,y:t.pad+8,z:0},this.hor=new Float32Array(144e3),this.clut=new Float32Array(144e3);for(let e=0;e<720;e++){let t=e/720*2*Math.PI,n=Math.sin(t),r=-Math.cos(t),i=-1;for(let t=0;t<200;t++){let a=(t+1)*100,o=(this.at(n*a,r*a)-this.site.y)/a,s=e*200+t;this.clut[s]=a<400?0:Math.max(0,Math.min(1,(o-i)*a/60)),o>i&&(i=o),this.hor[s]=i}}}at(e,t){let n=this.map.size-1e3,r=e=>((e=((e+n/2)%(2*n)+2*n)%(2*n))>n?2*n-e:e)-n/2;e=r(e),t=r(t);let i=this.N,a=Math.max(0,Math.min(i-1.001,(e+this.map.size/2)/this.dx-.5)),o=Math.max(0,Math.min(i-1.001,(t+this.map.size/2)/this.dx-.5)),s=a|0,c=o|0,l=a-s,u=o-c,d=c*i+s,f=this.h;return(f[d]*(1-l)+f[d+1]*l)*(1-u)+(f[d+i]*(1-l)+f[d+i+1]*l)*u}azIdx(e){return(Math.round(e/(2*Math.PI)*720)%720+720)%720}horizon(e,t){return this.hor[this.azIdx(e)*200+Math.max(0,Math.min(199,(t/100|0)-1))]}visible(e){let t=e.x,n=e.z,r=Math.hypot(t,n);return r<200||(e.y-this.site.y-r*r/17e6)/r>this.horizon(Math.atan2(t,-n),r)}},dv={drone:{name:`Target drone`,v:190,g:2,rcs:3,hard:.7,dmg:0,len:7,side:`H`},striker:{name:`Strike jet`,v:270,g:4.5,rcs:5,hard:1,dmg:24,len:16,side:`H`,chaff:6,evade:1},bomber:{name:`Heavy bomber`,v:220,g:2,rcs:40,hard:1.5,dmg:55,len:42,side:`H`,chaff:8,jam:1},recon:{name:`Recon jet`,v:560,g:2.5,rcs:6,hard:1,dmg:40,len:22,side:`H`},weasel:{name:`Radar hunter`,v:290,g:5,rcs:5,hard:1,dmg:0,len:17,side:`H`,chaff:8,evade:1,arms:2},jammer:{name:`Escort jammer`,v:230,g:3,rcs:12,hard:1.1,dmg:0,len:20,side:`H`,jam:2.2,chaff:4},heli:{name:`Attack helicopter`,v:68,g:2,rcs:4,hard:.9,dmg:22,len:14,side:`H`},cruise:{name:`Cruise missile`,v:240,g:3,rcs:.5,hard:.6,dmg:26,len:6,side:`H`},arm:{name:`Anti-radar missile`,v:720,g:9,rcs:.15,hard:.5,dmg:0,len:4,side:`H`},friendly:{name:`Friendly jet`,v:250,g:5,rcs:6,hard:1,dmg:0,len:16,side:`F`},airliner:{name:`Airliner`,v:235,g:1.3,rcs:45,hard:1.5,dmg:0,len:40,side:`C`}},fv=e=>e.mute&&!e.known?`H`:e.T.side,pv={boostT:3,boostA:205,sustT:20,sustA:62,drag:7e-5,lift:9e-4,gMax:22,ind:.32,life:62,lethal:42,capture:14*Math.PI/180,len:10.6},mv={rMin:3800,rMax:26e3,hMin:60,hMax:19e3},hv=[20,40,60],gv=[15,30,60],_v=[0,6,12],vv=9.81,yv=Math.PI/180,bv=(e,t,n)=>e<t?t:e>n?n:e,xv=e=>(e=(e+Math.PI)%(2*Math.PI))<0?e+Math.PI:e-Math.PI,Sv={v0:1080,drag:17e-5,rate:28,life:4.6},Cv={boostT:2.4,boostA:260,drag:15e-5,gMax:26,life:15,range:6500,cone:3*yv,fov:42*yv,lethal:13},wv=class{constructor(e){this.pos={x:52,z:-84},this.pos.y=e.ter.at(52,-84)+3.4,this.az=90*yv,this.el=6*yv,this.weap=`gun`,this.ammo=1600,this.heat=0,this.jam=!1,this.tubes=4,this.irSpare=8,this.reT=0,this.fire=!1,this.shots=[],this.acc=0,this.lock=null,this.seek=0,this.seekId=null,this.lead=null,this.hits=0}aim(e,t){this.az=xv(this.az+e),this.el=bv(this.el+t,-6*yv,85*yv)}dir(e=this.az,t=this.el){let n=Math.cos(t);return[Math.sin(e)*n,Math.sin(t),-Math.cos(e)*n]}rel(e){let t=e.x-this.pos.x,n=e.y-this.pos.y,r=e.z-this.pos.z,i=Math.hypot(t,r);return{az:Math.atan2(t,-r),el:Math.atan2(n,i),r:Math.hypot(i,n)}}off(e){return Math.hypot(xv(e.az-this.az)*Math.cos(e.el),e.el-this.el)}heatOf(e,t,n,r){let i=e.x-t,a=e.y-n,o=e.z-r,s=Math.hypot(i,a,o)||1;if(!e.T)return Math.exp(-e.age/1.3)*(3e3/(s+300))**2;let c=Math.hypot(e.vx,e.vy,e.vz)||1,l=(i*e.vx+a*e.vy+o*e.vz)/s/c;return({heli:.7,cruise:.45,arm:.6,drone:.6,bomber:2.2,airliner:2}[e.type]??1)*(.45+.55*Math.max(0,l))*(3e3/(s+300))**2}press(e,t){if(e===`p_weap`)return this.weap=this.weap===`gun`?`ir`:`gun`,!0;if(e===`p_lock`){if(this.lock)return this.lock=null,!0;let e=null,n=7*yv;for(let r of t.air){if(r.falling)continue;let t=this.rel(r),i=this.off(t);t.r<11e3&&i<n&&(n=i,e=r)}return e?(this.lock=e.id,t.fx.push({k:`lock`}),!0):!1}if(e===`p_iff`){let e=null,n=5*yv;for(let r of t.air){let t=this.off(this.rel(r));t<n&&!r.falling&&(n=t,e=r)}if(!e)return!1;e.chal=!0;let r=fv(e);return t.say(r===`H`?`IFF: no reply. Treat as hostile.`:r===`F`?`IFF: friendly reply. Do not engage.`:`IFF: civil transponder. Do not engage.`,r===`H`?`info`:`good`),!0}if(e===`p_fire`&&this.weap===`ir`){if(!this.tubes||this.seek<1||t.xm.length>7)return!1;let e=this.dir();return this.tubes--,this.tubes||(this.reT=14),t.xm.push({id:t.nid++,kind:`ir`,tgt:this.seekId,x:this.pos.x+e[0]*3,y:this.pos.y+e[1]*3,z:this.pos.z+e[2]*3,vx:e[0]*40,vy:e[1]*40,vz:e[2]*40,age:0,lethal:Cv.lethal,minD:1e9,g:0}),t.stats.fired++,t.checkFire(t.air.find(e=>e.id===this.seekId)),t.fx.push({k:`irshot`,x:this.pos.x,z:this.pos.z}),!0}return!1}step(e,t){let n=this.lock&&t.air.find(e=>e.id===this.lock&&!e.falling);if(!n)this.lock=null,this.lead=null;else{let e=this.rel(n);if(this.lr=e.r,e.r>12500)this.lock=null,this.lead=null;else{let t=e.r/900,r;for(let e=0;e<6;e++)r=this.rel({x:n.x+n.vx*t,y:n.y+n.vy*t+.5*vv*t*t,z:n.z+n.vz*t}),t=this.tof(r.r);this.lead={az:r.az,el:r.el,r:e.r,t,ok:t<Sv.life*.9}}}if(this.heat=Math.max(0,this.heat-e*.16),this.jam&&this.heat<.35&&(this.jam=!1),this.firing=!1,this.fire&&this.weap===`gun`&&this.ammo>0&&!this.jam){for(this.firing=!0,this.was||t.checkFire(n),this.acc+=e*Sv.rate;this.acc>1&&this.ammo>0;){this.acc--,this.ammo-=2,this.heat+=.0088;let e=()=>(t.rnd()-.5)*.0042,n=this.dir(this.az+e(),this.el+e());this.shots.push({x:this.pos.x+n[0]*3,y:this.pos.y+n[1]*3,z:this.pos.z+n[2]*3,vx:n[0]*Sv.v0,vy:n[1]*Sv.v0,vz:n[2]*Sv.v0,age:0})}this.heat>1&&(this.jam=!0,t.say(`Gun overheated. Let it cool.`,`warn`))}this.was=this.firing;for(let n of this.shots){let r=Math.hypot(n.vx,n.vy,n.vz),i=Sv.drag*r*e*Math.exp(-n.y/8500);for(let r of t.air){if(r.falling)continue;let i=r.x-n.x,a=r.y-n.y,o=r.z-n.z;if(Math.abs(i)>90||Math.abs(a)>90||Math.abs(o)>90)continue;let s=r.vx-n.vx,c=r.vy-n.vy,l=r.vz-n.vz,u=bv(-(i*s+a*c+o*l)/(s*s+c*c+l*l),0,e),d=Math.hypot(i+s*u,a+c*u,o+l*u);if(d<Math.max(4.5,r.T.len*.27)){n.age=99,this.hits++,r.hp-=.13*t.lv.hit/r.T.hard,t.fx.push({k:`spark`,x:r.x,y:r.y,z:r.z}),r.hp<=.35?t.kill(r,d):r.hp<.7&&(r.damaged=!0,r.T.side===`H`&&r.type!==`cruise`&&r.type!==`arm`&&(r.out=!0));break}}n.vx-=n.vx*i,n.vy-=n.vy*i+vv*e,n.vz-=n.vz*i,n.x+=n.vx*e,n.y+=n.vy*e,n.z+=n.vz*e,n.age+=e,n.y<t.ter.at(n.x,n.z)&&(n.age=99)}this.shots=this.shots.filter(e=>e.age<Sv.life);let r=null,i=.16;if(this.weap===`ir`&&this.tubes)for(let e of t.air){if(e.falling)continue;let t=this.rel(e);if(t.r>Cv.range*1.25||this.off(t)>Cv.cone)continue;let n=this.heatOf(e,this.pos.x,this.pos.y,this.pos.z)*(e.id===this.seekId?1.4:1);n>i&&(i=n,r=e)}if(r?(this.seek=r.id===this.seekId?Math.min(1,this.seek+e/.8):0,this.seekId=r.id,this.sig=i):(this.seek=Math.max(0,this.seek-e*2),this.sig=0,this.seek||(this.seekId=null)),this.reT>0&&(this.reT-=e,this.reT<=0&&this.irSpare)){let e=Math.min(4,this.irSpare);this.tubes=e,this.irSpare-=e,t.say(`Heat seekers reloaded.`)}}tof(e){let t=Sv.v0,n=0,r=0;for(;n<e&&r<9;)t-=Sv.drag*t*t*.02,n+=t*.02,r+=.02;return r}};function Tv(e,t,n,r,i,a,o){let s=Math.hypot(e.vx,e.vy,e.vz)||1,c=[e.vx/s,e.vy/s,e.vz/s],l=t[0]*c[0]+t[1]*c[1]+t[2]*c[2],u=[t[0]-l*c[0],t[1]-l*c[1],t[2]-l*c[2]],d=1.225*Math.exp(-Math.max(0,e.y)/8500),f=.5*d*s*s,p=Math.hypot(...u),m=Math.min(a*vv,f*o+(r?45:0)),h=p>m?m/p:1,g=r-d*s*s*i-.1*(p*h)**2/Math.max(80,f*o);e.g=p*h/vv,e.vx+=(u[0]*h+g*c[0])*n,e.vy+=(u[1]*h+g*c[1]-vv)*n,e.vz+=(u[2]*h+g*c[2])*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n}var Ev=Math.PI/180,ey=9.81,ty=e=>(e=(e+Math.PI)%(2*Math.PI))<0?e+Math.PI:e-Math.PI,ny={boostT:9,boostA:150,drag:42e-6,gMax:30,life:75,lethal:18,seeker:6500,rMax:34e3},ry=class{constructor(e){this.face=90*Ev,this.trk={},this.n=1,this.sel=null,this.can=8,this.spare=8,this.reT=0,this.t=0,this.pend=[]}press(e,t){let n=this.trk[this.sel];if(e.startsWith(`m_sel`))return this.sel=+e.slice(5)||null,!0;if(e===`m_next`){let e=Object.keys(this.trk).map(Number).filter(e=>this.trk[e].q>=1).sort((e,t)=>this.trk[e].r-this.trk[t].r);return e.length?(this.sel=e[(e.indexOf(this.sel)+1)%e.length],!0):!1}if(e===`m_face`)return this.face=ty(this.face+90*Ev),this.turn=4,!0;for(let n of[`Salvo`,`Auto`,`Arm`,`Scale`])if(e===`m_`+n.toLowerCase())return t.sw[`m`+n]^=1,!0;if(e===`m_hostile`)return!n||n.cls!==`U`?!1:(n.cls=`H`,!0);if(e===`m_cease`){let e=0;for(let n of t.xm)n.kind===`act`&&(t.burst(n),e++);return this.pend=[],e>0}return e===`m_engage`&&this.engage(this.sel,t)}why(e,t){let n=this.trk[e];return n?t.sw.mArm?n.cls===`F`||n.cls===`C`?`Track is not hostile`:this.can?t.xm.filter(e=>e.kind===`act`).length>=6?`Six missiles already in flight`:n.r>ny.rMax?`Out of range`:``:this.reT>0?`Canisters reloading`:`No missiles left`:`Master arm is SAFE`:`Select a track first`}engage(e,t){let n=this.why(e,t);if(n)return t.say(`Engage refused: `+n+`.`,`warn`),!1;let r=Math.min(t.sw.mSalvo+1,this.can);for(let t=0;t<r;t++)this.pend.push({id:e,t:t*1.6});let i=t.air.find(t=>t.id===e);return this.trk[e].iff&&(i.chal=!0),t.checkFire(i),!0}step(e,t){this.turn>0&&(this.turn-=e);for(let e in this.trk)this.trk[e].live=!1;for(let n of t.air){if(n.falling)continue;let r=t.polar(n),i=this.trk[n.id];if(!(!(this.turn>0)&&Math.abs(ty(r.az-this.face))<62*Ev&&r.r<7e4*Math.min(1,(n.T.rcs/4)**.25)&&t.ter.visible(n)))continue;let a=i||(this.trk[n.id]={q:0,n:0,cls:`U`,age:0,iff:!1});a.live=!0,a.q=Math.min(1,a.q+e/1.5),a.q>=1&&!a.n&&(a.n=100+this.n++),a.age+=e,Object.assign(a,{az:r.az,el:r.el,r:r.r,h:r.h,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,alt:n.y-t.site.y,v:Math.hypot(n.vx,n.vy,n.vz)}),a.age>3.5&&!a.iff&&(a.iff=!0,fv(n)!==`H`&&(a.cls=n.T.side)),n.known&&(a.cls=n.T.side),a.iff&&a.cls===`U`&&a.age>6.5&&(a.cls=`H`,t.fx.push({k:`newtrk`}))}for(let n in this.trk){let r=this.trk[n];r.live||(r.q-=e/4,r.x+=r.vx*e,r.z+=r.vz*e,(r.q<=0||!t.air.some(e=>e.id===+n&&!e.falling))&&(delete this.trk[n],this.sel===+n&&(this.sel=null)))}if(t.sw.mAuto&&t.sw.mArm&&(this.t-=e)<0){this.t=.5;for(let e in this.trk){let n=this.trk[e];if(n.cls===`H`&&n.r<27e3&&!t.air.find(t=>t.id===+e)?.out&&!t.xm.some(t=>t.tgt===+e)&&!this.pend.some(t=>t.id===+e)&&!this.why(+e,t)){this.engage(+e,t);break}}}for(let n of this.pend)if(n.t-=e,n.t<=0&&this.can>0){n.go=1;let e=this.trk[n.id];if(!e)continue;let r=8-this.can;this.can--;let i=-96+r%4*2.2,a=44+(r/4|0)*2.2;t.xm.push({id:t.nid++,kind:`act`,tgt:n.id,x:i,y:t.ter.at(i,a)+6,z:a,vx:0,vy:25,vz:.01,age:0,lethal:ny.lethal,minD:1e9,g:0}),t.stats.fired++,t.say(`Interceptor away, track ${e.n}.`,`fire`),t.fx.push({k:`launch`,x:i,z:a}),!this.can&&this.spare&&(this.reT=45)}this.pend=this.pend.filter(e=>!e.go),this.reT>0&&(this.reT-=e,this.reT<=0&&(this.can=Math.min(8,this.spare),this.spare-=this.can,t.say(`Canisters reloaded.`)))}},iy=Math.PI/180,ay=9.81,oy=(e,t,n)=>e<t?t:e>n?n:e,sy=e=>(e=(e+Math.PI)%(2*Math.PI))<0?e+Math.PI:e-Math.PI,cy=[250,330,430,550,690],ly={v0:60,T:1.9,A:330},uy={how:44e-6,rkt:52e-6,en:44e-6},dy=[`HE`,`AIR`,`SMOKE`,`LIGHT`],fy={tank:{name:`Tank`,v:11,soft:13,air:5,dmg:3},truck:{name:`Supply truck`,v:13,soft:30,air:38,dmg:1.5},gun:{name:`Enemy gun`,v:0,soft:26,air:34,dmg:0},depot:{name:`Ammunition depot`,v:0,soft:34,air:20,dmg:0}},py=e=>1500*Math.sin(e/7e3+.4)-500+700*Math.sin(e/2900),my=class{constructor(e){let t=e.mission;this.spots=[{x:600,z:200},{x:700,z:500},{x:800,z:0}],this.spot=0,this.place(e),this.az=90*iy,this.el=30*iy,this.fuze=20,this.loaded=null,this.loadT=0,this.ammo={HE:40,AIR:14,SMOKE:6,LIGHT:6},this.rk=12,this.rkT=0,this.rip=0,this.moveT=0,this.outT=0,this.fired=0,this.tgt=null,this.aim=null,this.off={x:0,z:0},this.corr=null,this.sol=null,this.lay=null,this.marks=[],this.flares=[],this.smoke=[],this.shells=[],this.enT=30,this.enErr=420,this.hot=0,this.wind=t.wind?{x:t.wind[0],z:t.wind[1]}:{x:0,z:0},this.zoom=1,this.ground=(t.ground||[]).map((t,n)=>{let r=t.z==null?py(t.x*1e3)+(t.dz||0):t.z*1e3;return{id:9e3+n,type:t.type,U:fy[t.type],x:t.x*1e3,z:r,y:e.ter.at(t.x*1e3,r),t0:t.t||0,dz:t.dz||0,v:t.hold?0:fy[t.type].v*e.lv.v,hp:1,hdg:t.x>0?-Math.PI/2:Math.PI/2,dead:!1,shT:20+n*5}})}place(e){let t=this.spots[this.spot];this.pos={...t,y:e.ter.at(t.x,t.z)+1.8}}key(e){return[this.tgt||(this.aim?[this.aim.x|0,this.aim.z|0]:0),this.off.x|0,this.off.z|0,e.sw.aWeap,e.sw.aChg,this.spot,!e.sw.aWeap&&this.sh(e)===`LIGHT`].join()}sh(e){return this.loaded||this.loadT>0&&this.next||dy[e.sw.aShell]}laid(e){return!!this.sol&&!this.lay&&this.solK===this.key(e)}get busy(){return this.moveT>0||this.outT>0}fly(e,t,n,r,i,a,o){let s=Math.cos(r),c={x:this.pos.x,y:this.pos.y,z:this.pos.z,vx:Math.sin(n)*s*t,vy:Math.sin(r)*t,vz:-Math.cos(n)*s*t,age:0,kind:e},l=0;for(let e=0;e<4e3&&(this.move(c,.05,a),l=Math.max(l,c.y),!(c.vy<0&&c.y<=o));e++);return c.r=Math.hypot(c.x-this.pos.x,c.z-this.pos.z),c}move(e,t,n){e.age+=t;let r=e.vx-n.x,i=e.vy,a=e.vz-n.z,o=Math.hypot(r,i,a),s=uy[e.kind]*1.225*Math.exp(-Math.max(0,e.y)/8500)*o,c=-s*r,l=-s*i-ay,u=-s*a;if(e.kind===`rkt`&&e.age<ly.T){let t=Math.hypot(e.vx,e.vy,e.vz);c+=e.vx/t*ly.A,l+=e.vy/t*ly.A+ay*.9,u+=e.vz/t*ly.A}e.vx+=c*t,e.vy+=l*t,e.vz+=u*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t}solve(e,t,n,r=n.sw.aWeap===1,i=n.sw.aChg){let a=r?`rkt`:`how`,o=r?ly.v0:cy[i],s=!r&&this.sh(n)===`LIGHT`,c=n.ter.at(e,t)+(s?480:0),l=Math.hypot(e-this.pos.x,t-this.pos.z),u=Math.atan2(e-this.pos.x,-(t-this.pos.z)),d={x:0,z:0},f=e=>this.fly(a,o,u,e,n,d,c),p=0,m=45*iy;for(let e=20;e<=62;e+=3){let t=f(e*iy).r;t>p&&(p=t,m=e*iy)}if(p<l)return{ok:!1,max:p,az:u,r:l};let h=(e,t,n)=>{for(let r=0;r<22;r++){let r=(e+t)/2;f(r).r<l===n?e=r:t=r}return(e+t)/2},g=h(+iy,m,!0),_=!1;(e=>{let t=Math.cos(e),r={x:this.pos.x,y:this.pos.y,z:this.pos.z,vx:Math.sin(u)*t*o,vy:Math.sin(e)*o,vz:-Math.cos(u)*t*o,age:0,kind:a};for(let e=0;e<4e3;e++){this.move(r,.05,d);let e=Math.hypot(r.x-this.pos.x,r.z-this.pos.z);if(e>l-250)return!0;if(e>60&&r.y<n.ter.at(r.x,r.z)+8)return!1}return!0})(g)||(g=h(m,78*iy,!1),_=!0);let v=f(g);return{ok:!0,az:u,el:g,tof:v.age,r:l,high:_,max:p}}point(){let e=this.tgt&&this.ground.find(e=>e.id===this.tgt);return e?{x:e.x,z:e.z,g:e}:this.aim}press(e,t){let n=t.sw;if(e===`a_next`){let e=this.ground.filter(e=>!e.dead&&e.t0<=t.t);if(!e.length)return!1;let n=e.findIndex(e=>e.id===this.tgt);return this.pick(e[(n+1)%e.length]),!0}if(e===`a_lay`){let e=this.point();if(!e)return t.say(`Pick a target on the map first.`,`warn`),!1;let r=this.solve(e.x+this.off.x,e.z+this.off.z,t);if(r.ok&&e.g?.v)for(let n=0;n<2;n++){let n=this.future(e.g,r.tof+2,t);if(r=this.solve(n.x+this.off.x,n.z+this.off.z,t),!r.ok)break}if(!r.ok){let r=-1;if(n.aWeap===0){for(let n=0;n<5;n++)if(this.solve(e.x,e.z,t,!1,n).ok){r=n;break}}return t.say(r>=0?`Out of reach on charge ${n.aChg+1}. Use charge ${r+1}.`:`Target is out of range.`,`warn`),this.sol=null,!1}return r.high&&n.aWeap===0&&!this.best&&t.say(`A ridge is in the way, so the guns will fire high over it. BEST CHARGE may find a quicker shot.`,`warn`),this.sol=r,this.solK=this.key(t),this.solT=t.t,this.lay={az:r.az,el:r.el},this.fuze=Math.max(2,r.tof-(this.sh(t)===`LIGHT`?0:.16)),!0}if(e===`a_best`){let e=this.point();if(!e)return t.say(`Pick a target on the map first.`,`warn`),!1;if(n.aWeap===1)return this.press(`a_lay`,t);let r=null;for(let n=0;n<5;n++){let i=this.solve(e.x,e.z,t,!1,n);i.ok&&(!r||i.tof<r.t)&&(r={k:n,t:i.tof})}if(!r)return t.say(`Target is out of range on every charge.`,`warn`),!1;n.aChg=r.k,this.best=1;let i=this.press(`a_lay`,t);return this.best=0,i}if(e===`a_load`){if(n.aWeap===1||this.loaded||this.loadT>0||this.busy)return!1;let e=dy[n.aShell];if(!this.ammo[e])return t.say(`No ${e} shells left.`,`warn`),!1;let r=this.sol&&this.sh(t)!==e||this.sol&&e!==`HE`;return this.ammo[e]--,this.next=e,this.loadT=4.5,r&&this.point()&&this.press(`a_lay`,t),!0}return e===`a_corr`?this.corr?(this.off.x-=this.corr.x,this.off.z-=this.corr.z,this.corr=null,this.press(`a_lay`,t)):!1:e===`a_move`?!this.busy&&(this.moveT=16,this.spot=(this.spot+1)%3,this.fired=0,this.hot=0,this.enErr=420,this.rip=0,t.say(`Guns moving to a new position.`),!0):e===`a_fire`&&this.shoot(t)}pick(e){this.tgt=e.id,this.aim=null,this.off={x:0,z:0},this.corr=null}setAim(e,t,n){let r=this.ground.filter(e=>!e.dead&&e.t0<=n.t).sort((n,r)=>Math.hypot(n.x-e,n.z-t)-Math.hypot(r.x-e,r.z-t))[0];r&&Math.hypot(r.x-e,r.z-t)<550?this.pick(r):(this.tgt=null,this.aim={x:e,z:t},this.off={x:0,z:0},this.corr=null)}why(e){let t=e.sw;return t.aArm?this.moveT>0?`Guns are moving`:this.outT>0?`Crew under cover`:t.aWeap===1?this.rk?``:`Rockets reloading`:this.loadT>0?`Loading`:this.loaded?``:`Gun is empty. Press LOAD`:`Firing circuit is SAFE`}shoot(e){let t=this.why(e);if(t)return e.say(t+`.`,`warn`),!1;if(e.sw.aWeap===1)return this.rip=Math.min(this.rk,6),this.ripT=0,!0;for(let t=0;t<(this.loaded===`LIGHT`?1:4);t++)this.launch(`how`,cy[e.sw.aChg],this.loaded,e,t?.0015:5e-4,t?.0026:9e-4,t);return this.loaded=null,this.recoil=1,this.fired++,!0}launch(e,t,n,r,i,a,o=0){let s=this.az+r.gauss()*i,c=this.el+r.gauss()*i*.7,l=t*(1+r.gauss()*a),u=Math.cos(c),d=[Math.sin(s)*u,Math.sin(c),-Math.cos(s)*u];this.shells.push({id:r.nid++,kind:e,sh:n,x:this.pos.x+d[0]*4,y:this.pos.y+d[1]*4,z:this.pos.z+d[2]*4,vx:d[0]*l,vy:d[1]*l,vz:d[2]*l,age:0,tf:this.fuze,lead:e===`how`?!o:this.rip===6}),r.fx.push({k:e===`rkt`?`rocket`:`gun`,n:o,x:this.pos.x,y:this.pos.y,z:this.pos.z,dx:d[0],dy:d[1],dz:d[2]}),r.stats.shells=(r.stats.shells||0)+1}future(e,t,n){let r=e.x,i=e.z,a=Math.sign(n.ter.map.base.x-r),o=t/24;for(let t=0;t<24;t++){let t=(py(r+a*5)-py(r))/5*a;r+=a*e.v/Math.hypot(1,t)*o}return i=py(r)+e.dz,{x:r,z:i}}step(e,t){if(t.sw,this.loadT>0&&!this.busy&&(this.loadT-=e)<=0&&(this.loaded=this.next,t.fx.push({k:`loaded`})),this.moveT>0&&(this.moveT-=e)<=0&&(this.place(t),t.say(`Guns in position and ready.`,`good`)),this.outT>0&&(this.outT-=e),this.recoil=Math.max(0,(this.recoil||0)-e*1.4),this.lay&&!this.busy){let t=14*iy*e,n=sy(this.lay.az-this.az),r=this.lay.el-this.el;this.az=sy(this.az+oy(n,-t,t)),this.el+=oy(r,-t,t),Math.abs(n)<1e-5&&Math.abs(r)<1e-5&&(this.lay=null)}this.rip>0&&!this.busy&&(this.ripT-=e)<=0&&(this.launch(`rkt`,ly.v0,`HE`,t,.0075,.012),this.rip--,this.rk--,this.ripT=.45,this.fired+=.5,this.rk||(this.rkT=40)),this.rkT>0&&(this.rkT-=e)<=0&&(this.rk=12,t.say(`Rockets reloaded.`));for(let n of this.shells){this.move(n,e,this.wind);let r=t.ter.at(n.x,n.z);n.kind===`how`&&(n.sh===`AIR`||n.sh===`LIGHT`)&&n.age>=n.tf||n.sh===`AIR`&&t.air.some(e=>{let t=e.x-n.x,r=e.y-n.y,i=e.z-n.z;return!e.falling&&Math.hypot(t,r,i)<45&&t*(e.vx-n.vx)+r*(e.vy-n.vy)+i*(e.vz-n.vz)>-900})?this.land(n,t,!0):n.y<r&&(n.y=r,this.land(n,t,!1))}this.shells=this.shells.filter(e=>!e.dead);for(let t of this.flares)t.age+=e,t.y-=5*e,t.x+=this.wind.x*e*.6,t.z+=this.wind.z*e*.6;this.flares=this.flares.filter(e=>e.age<45&&e.y>t.ter.at(e.x,e.z));for(let t of this.smoke)t.age+=e;this.smoke=this.smoke.filter(e=>e.age<70);let n=t.ter.map.base;for(let r of this.ground)if(!(r.dead||r.t0>t.t)){if(r.v){let i=this.future(r,e,t),a=i.x-r.x,o=i.z-r.z;Math.abs(r.x-n.x)>3600?(r.x=i.x,r.z=i.z,r.hdg=Math.atan2(a,-o)):(r.atk=(r.atk||0)-e,r.atk<0&&(r.atk=7,t.base=Math.max(0,t.base-r.U.dmg*t.lv.dmg),t.boom(n.x+(t.rnd()-.5)*1500,n.y,n.z+(t.rnd()-.5)*200,1.2,!0),r.told||(r.told=1,t.say(`${r.U.name} is firing on the base!`,`bad`)))),r.y=t.ter.at(r.x,r.z)}if(r.type===`gun`&&this.fired>=3&&!this.busy&&(r.shT-=e)<0){let e=this.smoke.some(e=>Math.hypot(e.x-r.x,e.z-r.z)<260);r.shT=11+t.rnd()*5;let n=this.enErr*(e?3:1)*(t.lv.calm?2:1),i=t.rnd()*6.28;this.enErr=Math.max(35,this.enErr*(e?1:.68)),this.hot||t.say(`Incoming fire! They have found our position. Press RELOCATE.`,`bad`),this.hot=1,this.inc=this.inc||[],this.inc.push({t:9,x:this.pos.x+Math.cos(i)*n*t.rnd(),z:this.pos.z+Math.sin(i)*n*t.rnd()}),t.fx.push({k:`incoming`})}}if(this.inc){for(let n of this.inc)(n.t-=e)<=0&&(t.boom(n.x,t.ter.at(n.x,n.z),n.z,1.1,!0),!this.busy&&Math.hypot(n.x-this.pos.x,n.z-this.pos.z)<32&&(this.outT=30,this.loaded=null,t.say(`Direct hit on the gun position. The crew needs 30 seconds.`,`bad`)));this.inc=this.inc.filter(e=>e.t>0)}}land(e,t,n){if(e.dead=!0,e.sh===`LIGHT`){this.flares.push({x:e.x,y:e.y,z:e.z,age:0}),t.fx.push({k:`light`,x:e.x,y:e.y,z:e.z});return}e.sh===`SMOKE`?(this.smoke.push({x:e.x,z:e.z,age:0}),t.fx.push({k:`smokeshell`,x:e.x,y:e.y,z:e.z})):t.boom(e.x,e.y,e.z,e.kind===`rkt`?1.3:1.05,!n),this.marks.push({x:e.x,z:e.z,t:t.t}),this.marks.length>14&&this.marks.shift();let r=0;if(e.sh!==`SMOKE`){let i=e.y-t.ter.at(e.x,e.z);for(let a of this.ground){if(a.dead||a.t0>t.t)continue;let o=Math.hypot(a.x-e.x,a.z-e.z,i),s=(n?a.U.air:a.U.soft)*t.lv.hit;o>s*3||(a.hp-=1.25*Math.exp(-((o/s)**2))*(e.kind===`rkt`?1.2:1),a.hp<.4?(a.dead=!0,r=2,t.stats.ground=(t.stats.ground||0)+1,t.boom(a.x,a.y,a.z,a.type===`depot`?3.4:1.7,!0),t.say(`${a.U.name} destroyed.`,`good`),t.fx.push({k:`gkill`}),this.tgt===a.id&&(this.corr=null,this.lastHit=t.t)):r=Math.max(r,1))}if(n)for(let n of t.air){let r=Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z);!n.falling&&r<70&&(n.hp-=1.2*Math.exp(-((r/30)**2)),n.hp<.35&&t.kill(n,r))}}let i=this.point();if(i&&e.lead&&r<2){let n=e.x-i.x,r=e.z-i.z,a=[i.x-this.pos.x,i.z-this.pos.z],o=Math.hypot(...a),s=(n*a[0]+r*a[1])/o,c=(-n*a[1]+r*a[0])/o,l=e=>Math.round(Math.abs(e)/10)*10;if(Math.hypot(n,r)<2500){this.corr={x:n,z:r},this.err=Math.hypot(n,r);let e=[];l(s)&&e.push(`${l(s)} metres ${s>0?`over`:`short`}`),l(c)&&e.push(`${l(c)} metres ${c>0?`right`:`left`}`),t.say(`Spotter: `+(e.length?e.join(`, `)+`.`:`on target. Fire for effect.`),`radio`)}else t.say(`Spotter: did not see that one land.`,`radio`)}}},hy=e=>String(Math.round((e*57.296+360)%360)).padStart(3,`0`),gy={motor:{say:`Search antenna motor has tripped. Set ANTENNA rpm to 0, then back up.`,fixed:e=>(e.cmd.f0||=e.sw.rpm===0)&&e.sw.rpm>0},gen:{say:`Generator tripped! Switch MAIN POWER back on.`,start:e=>{e.sw.power=0},fixed:e=>e.sw.power},servo:{say:`Tracking servo failed. LOCK ON will not work. Track by hand while we fix it.`,start:e=>{e.press(`unlock`)},dur:32},chan:{say:`Tracker transmitter has burned out on this channel. Change CHANNEL.`,start:e=>{e.cmd.badChan=e.sw.chan},fixed:e=>e.sw.chan!==e.cmd.badChan},tv:{say:`We have lost the TV camera. Working on it.`,dur:40}},_y=class{constructor(e,t){let n=e.mission;this.wcs=n.wcs||`TIGHT`,this.orders=[...n.orders||[]],this.fault=null,this.on=!!t&&!n.train,this.next=70+e.rnd()*60,this.badChan=-1,this.last=null,this.viol=0,this.contacts={},this.q=0}step(e,t){for(;this.orders.length&&this.orders[0].t<=t.t;){let e=this.orders.shift();this.wcs=e.wcs,t.say(`Headquarters: weapons ${e.wcs.toLowerCase()}.${e.why?` `+e.why:e.wcs===`HOLD`?` Do not fire unless you are attacked.`:e.wcs===`TIGHT`?` Fire only at aircraft that fail an IFF challenge.`:` Engage anything hostile.`}`,`radio`)}if(this.q-=e,t.srchOn&&t.sw.rpm){for(let n of t.air)if(!(n.falling||this.contacts[n.id]===2||n.type===`arm`)&&t.ter.visible(n)&&(this.contacts[n.id]=(this.contacts[n.id]||0)+e/5)>=1&&this.q<0){this.contacts[n.id]=2,this.q=5;let e=t.polar(n);e.r<58e3&&!t.mission.train&&t.say(`New contact, bearing ${hy(e.az)}, ${Math.round(e.r/1e3)} kilometres.`,`crew`)}}let n=t.stats.kills+(t.stats.ground||0);if(n>(this.k0||0)&&!t.over&&(this.k0=n,this.q<2&&t.rnd()<.7)){let e=[`Good hit! Good hit!`,`Target is down.`,`That one is finished.`,`Nice shooting.`,`Scratch one.`];t.say(e[t.rnd()*e.length|0],`crew`)}if(t.base<(this.b0??100)&&(this.b0=t.base,t.base>0&&t.say(t.base<40?`The base cannot take much more of this!`:`The base has been hit!`,`crew`)),this.fault){let n=gy[this.fault];this.ft+=e,(n.dur?this.ft>n.dur:n.fixed(t))&&(t.say({motor:`Antenna is turning again.`,gen:`Power is back.`,servo:`Servo repaired. LOCK ON is available.`,chan:`Transmitter is good on the new channel.`,tv:`TV camera is back.`}[this.fault],`good`),this.last=this.fault,this.fault=null,this.next=t.t+80+t.rnd()*70)}else if(this.on&&t.t>this.next&&t.bus>.9&&t.sys.includes(`sam`)){let e=Object.keys(gy).filter(e=>e!==this.last&&(e!==`gen`||!t.msl.length));this.trip(e[t.rnd()*e.length|0],t)}}trip(e,t){this.fault=e,this.rush=0,this.ft=0,this.f0=!1,gy[e].start?.(t),t.say(gy[e].say,`bad`),t.fx.push({k:`fault`})}},vy=57.29578,yy=e=>Math.atan2(Math.sin(e),Math.cos(e)),by=[{name:`Headquarters`,short:`HQ`,sig:.95},{name:`Air base`,short:`AIR`,sig:.88},{name:`Spotters`,short:`SPOT`,sig:.62},{name:`Crew`,short:`CREW`,sig:1}],xy=e=>e<9500?(e/1e3).toFixed(1):String(Math.round(e/1e3)),Sy=e=>[`north`,`north-east`,`east`,`south-east`,`south`,`south-west`,`west`,`north-west`][Math.round((e*vy+360)%360/45)%8],Cy={striker:`Strike jets`,bomber:`Heavy bombers`,recon:`A recon jet`,weasel:`Radar hunters`,jammer:`An escort jammer`,heli:`Helicopters`,cruise:`Cruise missiles`,drone:`A target drone`},wy=e=>e.T.name.toLowerCase(),Ty=e=>`bearing ${(e=>String(Math.round((e*vy+360)%360)%360).padStart(3,`0`))(e.az)}, ${xy(e.r)} kilometres`,Ey=class{constructor(e){this.q=[],this.tx=null,this.rx=null,this.call=[0,0,0,0],this.jam={band:-1,t:10},this.phone={ring:!1,t:0,text:``,off:0},this.sent={},this.heard={},this.mark=null,this.watch=!1,this.trucks=2,this.lockT=0,this.up=!1;let t=e.mission;this.calls=t.phone?t.phone.map(e=>({...e})):t.train?[]:this.warnings(t)}warnings(e){let t=[];for(let n of[...e.spawns||[]].sort((e,t)=>e.t-t.t))Cy[n.type]&&n.t>50&&t.length<2&&!(t.length&&n.t-30-t[t.length-1].t<70)&&t.push({t:n.t-30,text:`${Cy[n.type]} expected from the ${Sy(n.az/vy)} in about half a minute.`});if(!t.length){let n=(e.ground||[]).find(e=>e.t>50);n&&t.push({t:n.t-30,text:`More enemy vehicles are on the valley road. They will reach your map in half a minute.`})}return t}jammed(e,t=e.sw.rCh){return t!==3&&this.jam.band===e.sw.rBand}signal(e,t=e.sw.rCh){return this.jammed(e,t)?.1:by[t].sig-(e.wx===`rain`&&t!==3?.12:0)}open(e,t){return this.signal(e,t)>=e.sw.rSq*.9}subject(e,t){if(t===`gun`)return e.air.find(t=>t.id===e.pd.lock&&!t.falling)||null;if(t===`mod`)return e.air.find(t=>t.id===e.mod?.sel&&!t.falling)||null;if(t!==`sam`)return null;let n=e.trk.who;if(e.trk.locked&&n&&!n.falling)return n;let r=null,i=1;for(let t of e.air){if(t.falling||t.type===`arm`||!e.ter.visible(t))continue;let n=e.polar(t),a=Math.hypot(yy(n.az-e.cur.az)*vy/6,(n.r-e.cur.r)/5e3);a<i&&(i=a,r=t)}return r}options(e,t){let n=e.sw.rCh,r=this.subject(e,t),i=r&&e.polar(r),a=i?Ty(i):``,o=t===`art`?`Needs a radar station`:t===`gun`?`Lock an aircraft first`:t===`mod`?`Select a track first`:`Put the cursor on a contact`,s=(e,t,n=``)=>({key:e,text:t,why:n}),c=t=>e.sys.includes(t);if(n===0){let e=[];return(c(`sam`)||c(`mod`)||c(`pd`))&&e.push(s(`report`,r?`Reporting a contact, ${a}.`:`Report a contact.`,r?``:o),s(`perm`,r?`Request permission to fire, ${a}.`:`Request permission to fire.`,r?``:o)),e.push(s(`coming`,`What is coming our way?`),s(`orders`,`Repeat our weapon orders.`)),(c(`sam`)||c(`mod`)||c(`art`))&&e.push(s(`supply`,c(`sam`)||c(`mod`)?`We need more missiles.`:`We need more shells.`)),e}if(n===1)return[s(`ident`,r?`Is this one of ours? ${a[0].toUpperCase()+a.slice(1)}.`:`Is this one of ours?`,r?``:o),s(`flights`,`Which of your aircraft are up?`),s(`clear`,`Keep your jets away from us.`),s(`base`,`How is the base holding up?`)];if(n===2)return[s(`see`,`What can you see?`),s(`watch`,this.watch?`Stop calling out low fliers.`:`Call out every low flier.`),s(`hits`,`What came down?`)];let l=[];return c(`sam`)&&l.push(s(`warm`,`Warm up every missile.`),s(`reload`,`Reload all the empty rails.`)),c(`art`)&&l.push(s(`shell`,`Load the guns.`),s(`move`,`Move the guns.`)),l.push(s(`fix`,`How is the repair going?`,e.cmd.fault?``:`Nothing is broken`),s(`status`,`Report your status.`)),l}press(e,t){let[n,r,i]=e.split(`:`);if(n===`r_phone`){let e=this.phone;return e.ring?(e.ring=!1,e.off=6,this.heard.phone=1,t.say(`Telephone, headquarters: `+e.text,`phone`),!0):!1}if(n===`r_end`)return this.tx?(this.tx=null,t.say(`You let go too early. Hold it until the message is sent.`,`warn`),!0):!1;if(n!==`r_say`||this.tx)return!1;let a=this.options(t,i).find(e=>e.key===r);return!a||a.why?!1:(this.tx={key:r,text:a.text,st:i,ch:t.sw.rCh,who:this.subject(t,i)?.id??null,t:0,len:.8+a.text.length*.012},!0)}reply(e,t,n,r,i,a){this.q.push({at:e.t+n,net:t,text:r,key:i,then:a})}step(e,t){if(t.passive)return;let n=t.sw,r=!!t.over,i=this.tx,a=this.phone;i&&(i.t+=e,i.ch===n.rCh?i.t>=i.len&&(this.tx=null,this.sent[i.key]=(this.sent[i.key]||0)+1,t.say(`You: `+i.text,`me`),r||this.answer(i,t)):(this.tx=null,t.say(`You changed channel in the middle of the message.`,`warn`)));let o=this.jam,s=this.force||t.air.some(e=>e.type===`jammer`&&!e.falling&&Math.hypot(e.x,e.z)<52e3);this.force&&o.band>=0&&o.band!==n.rBand?(this.force=!1,o.band=-1,this.heard.band=1,this.calls.push({t:t.t+3,text:`Good, the line works. We use the telephone for warnings, because nobody can jam a wire.`})):s?o.band!==n.rBand&&(o.t-=e)<0&&(o.band=n.rBand,o.t=40,t.say(`The radio is full of static. They are jamming us. Try the other BAND.`,`crew`)):(o.band=-1,o.t=10),this.rx&&(this.rx.t-=e)<=0&&(this.rx=null),this.call.fill(0);for(let e of this.q){if(e.at>t.t)continue;if(e.net<0){e.done=1,e.then();continue}if(t.t-e.at>30&&!t.mission.train){e.done=1;continue}if(n.rCh!==e.net){this.call[e.net]=1;continue}if(this.tx||this.rx)continue;e.done=1;let r=this.signal(t,e.net),i=.6+e.text.length*.055;this.rx={net:e.net,t:i},this.jammed(t,e.net)?t.say(`${by[e.net].name}: ${e.text.split(` `).map((t,n)=>(n*7+e.text.length)%5<2?t:`...`).join(` `).replace(/(\.\.\. ?)+/g,`... `)}`,`static`):r<n.rSq*.9?t.say(`The needle moved but nothing came through. Turn SQUELCH down.`,`warn`):(t.say(`${by[e.net].name}: ${e.text}`,e.net===3?`crew`:`radio`),e.key&&(this.heard[e.key]=1),e.then?.())}if(this.q=this.q.filter(e=>!e.done),a.off>0&&(a.off-=e),a.ring&&((a.t+=e)>20&&!t.mission.train||r)&&(a.ring=!1,r||t.say(`The telephone stopped ringing.`,`warn`)),!r&&!a.ring&&this.calls.length&&this.calls[0].t<=t.t){let e=this.calls.shift();Object.assign(a,{ring:!0,t:0,text:e.text})}if(r)return;if(this.crewRel){let e=t.rails.filter(e=>e.st===`EMPTY`);!e.length||!t.spare?this.crewRel=!1:t.rails.some(e=>e.st===`LOADING`)||(e[0].st=`LOADING`,e[0].t=40,t.spare--)}let c=t.trk.locked&&t.trk.who;if(c&&c.T.side===`F`&&!c.mute&&!c.warned?(this.lockT+=e)>4&&(c.warned=1,this.lockT=0,t.say(`Air base, on all channels: battery, you have locked on to one of ours. Break lock!`,`radio`)):this.lockT=0,this.watch&&(this.wT=(this.wT||0)-e)<0){this.wT=1;let e=this.low(t).find(e=>!e.called);e&&(e.called=1,this.spot(e,t,1))}}low(e){let t={night:17e3,rain:14e3,fog:14e3}[e.wx]||26e3;return e.air.filter(n=>!n.falling&&n.type!==`arm`&&n.y-e.ter.at(n.x,n.z)<1300&&Math.hypot(n.x,n.z)<t).sort((e,t)=>Math.hypot(e.x,e.z)-Math.hypot(t.x,t.z))}spot(e,t,n){let r=t.polar(e),i=t.ter.map.base,a=(i.x-e.x)*e.vx+(i.z-e.z)*e.vz>0;this.reply(t,2,n,`${t.wx===`night`||t.wx===`fog`?`We hear a`:`We see a`}${/^[aeiou]/i.test(e.T.name)?`n`:``} ${wy(e)}, very low, ${Ty(r)}, ${a?`flying toward the base`:`flying away`}.`,`see`,()=>{let n=t.air.includes(e)?t.polar(e):r;this.mark={az:n.az,r:n.r,t:t.t},t.mission.steps===`radio`&&!this.heard.band&&(this.force=!0,this.jam.band=t.sw.rBand)})}answer(e,t){let n=e.ch,r=t.air.find(t=>t.id===e.who&&!t.falling),i=e.key,a=2.2+(e.text.length*7+t.nid*3)%5*.5,o=(e,r,o=0)=>this.reply(t,n,a+o,e,i,r),s=r?.T.side===`H`;if(this.jammed(t,n))this.q.push({at:t.t+3.5,net:-1,then:()=>t.say(`No answer, only static. Switch BAND and ask again.`,`warn`)});else{if(/^(report|perm|ident)$/.test(i)&&!r)return o(`We lost that one. Say again when you have it.`);if(i===`report`){if(r.rep)return o(`We already have that one, thank you.`);r.rep=1,s&&(t.stats.reports=(t.stats.reports||0)+1);let e=t.polar(r);return o(r.T.side===`C`?`That matches an airliner on its route. Leave it alone.`:r.mute||t.mission.silent&&!r.asked?`We do not know that one. Ask the air base before you do anything.`:s?`Understood. It looks like ${r.type===`arm`?`a missile`:`a `+wy(r)}, ${e.r<26e3?`and it is close`:`still some way out`}.`:`That should be one of ours. Check with the air base.`)}if(i===`perm`){let e=t.cmd.wcs,n=t.polar(r).r;return r.T.side===`C`?(r.known=1,o(`Negative, negative! That is an airliner.`)):t.mission.silent&&!r.asked?o(`Not yet. One of our jets may be out there. Ask the air base first.`):s?e===`FREE`?o(`You are weapons free. Fire when you are ready.`,()=>{r.ok=1}):r.chal?e===`HOLD`&&n>35e3?o(`Not yet, it is too far out. Ask again inside 35 kilometres.`):o(`Permission granted. That one is yours.`,()=>{r.ok=1},1.5):o(`Not yet. Challenge it with IFF, then ask again.`):(r.known=1,o(`Negative! That is one of ours. Do not fire.`))}if(i===`orders`)return o({FREE:`Weapons are free. Engage anything hostile.`,TIGHT:`Weapons are tight. Fire only at aircraft that fail an IFF challenge.`,HOLD:`Weapons are on hold. Do not fire unless you are attacked, or we give you permission.`}[t.cmd.wcs]);if(i===`coming`){let e=t.queue.find(e=>Cy[e.type]),n=t.air.filter(e=>e.T.side===`H`&&!e.falling&&!e.out).length;return o((n?`${n} hostile ${n>1?`aircraft are`:`aircraft is`} in the sector now. `:``)+(e&&e.t-t.t<150?`${Cy[e.type]} expected from the ${Sy(e.az/vy)} in about ${Math.max(10,Math.round((e.t-t.t)/10)*10)} seconds.`:`Nothing new on the way that we know of.`))}if(i===`supply`){let e=t.mod,n=t.art;return t.sys.includes(`sam`)&&t.spare<=2||e&&e.spare<=4||n&&!t.sys.includes(`sam`)&&!e&&n.ammo.HE<=12?this.trucks?this.truck?o(`A truck is already on its way to you.`):(this.trucks--,this.truck=1,o(`Approved. A truck is on its way. Give it about a minute.`,()=>this.q.push({at:t.t+55,net:-1,then:()=>{this.truck=0,t.sys.includes(`sam`)&&(t.spare+=4),e&&(e.spare+=8,!e.can&&!(e.reT>0)&&(e.reT=45)),n&&(n.ammo.HE+=12),t.say(t.sys.includes(`sam`)||e?`The truck is here with more missiles.`:`The truck is here with more shells.`,`crew`)}}))):o(`Negative. There is nothing left to send.`):o(`Negative. You still have enough. Ask again when you are nearly out.`)}if(i===`ident`)return r.asked=1,r.T.side===`F`?o(r.mute?`Yes, that is ours! Its transponder is dead. Do not fire.`:`Yes, that is ours. Do not fire.`,()=>{r.known=1}):r.T.side===`C`?o(`That is an airliner on its normal route.`,()=>{r.known=1}):o(`Nothing of ours is there. It is not a friend.`,()=>{r.chal=!0});if(i===`flights`){let e=t.air.filter(e=>e.T.side!==`H`&&!e.falling),n=t.queue.find(e=>e.type===`friendly`);return o(e.length?e.slice(0,3).map(e=>`${e.T.side===`F`?`One of our jets`:`An airliner`}, ${Ty(t.polar(e))}.`).join(` `):n&&n.t-t.t<90?`Nothing yet. One of our jets comes in from the ${Sy(n.az/vy)} soon.`:`Nothing of ours is up right now.`)}if(i===`clear`){let e=t.air.filter(e=>e.T.side===`F`&&!e.falling);return o(e.length?`Understood. Turning them away from you.`:`We have no jets near you.`,()=>{for(let t of e)t.steer=Math.atan2(t.x,-t.z)})}if(i===`base`){let e=Math.round(t.base);return o(e>95?`No damage here. Keep it that way.`:e>60?`We are at ${e} percent. The runway still works.`:`We are at ${e} percent. We cannot take much more.`)}if(i===`see`){let e=this.low(t);if(e.length)return this.spot(e[0],t,a);let n=t.art?.ground.filter(e=>!e.dead&&e.t0<=t.t);return o(n?.length?`${n.length} enemy vehicle${n.length>1?`s or positions`:` or position`}. The closest is ${xy(Math.min(...n.map(e=>Math.hypot(e.x,e.z))))} kilometres from you. No low aircraft.`:`Nothing low near us. All quiet.`)}if(i===`watch`){let e=!this.watch;return o(e?`Understood. We will call every low flier. Stay on this channel.`:`Understood. We will stay quiet.`,()=>{this.watch=e})}if(i===`hits`){let e=t.stats.kills,n=t.stats.ground||0;return o(e||n?`We count ${e} aircraft down${n?` and ${n} ground target${n>1?`s`:``} destroyed`:``}.`:`Nothing has come down yet.`)}if(i===`warm`)return o(t.rails.some(e=>e.st===`COLD`)?`Warming all of them. Nine seconds.`:`There are no cold missiles.`,()=>{for(let e of t.rails)e.st===`COLD`&&(e.st=`WARMING`,e.t=9)},-1.5);if(i===`reload`){let e=t.rails.filter(e=>e.st===`EMPTY`).length;return o(e?t.spare?`Reloading ${Math.min(e,t.spare)}, one after another. Forty seconds each.`:`We have no spare missiles. Ask headquarters for more.`:`No rail is empty.`,()=>{this.crewRel=e>0&&t.spare>0},-1.5)}if(i===`shell`||i===`move`)return o(t.press(i===`move`?`a_move`:`a_load`)?i===`move`?`Packing up. Moving now.`:`Loading.`:i===`move`?`We are already busy.`:t.art.loaded?`The guns are already loaded.`:`We cannot load right now.`,null,-1.5);if(i===`fix`){let e=gy[t.cmd.fault];return e?e.dur?(t.cmd.rush||(t.cmd.rush=1,t.cmd.ft+=10),o(`Working as fast as we can. About ${Math.max(2,Math.round(e.dur-t.cmd.ft))} seconds.`,null,-1)):o(`That one needs you. `+e.say,null,-1):o(`It is fixed.`,null,-1)}if(i===`status`){let e=t.rails,n=[];t.sys.includes(`sam`)&&n.push(`${e.filter(e=>e.st===`READY`).length} missiles ready, ${e.filter(e=>e.st===`COLD`).length} cold, ${e.filter(e=>e.st===`EMPTY`).length} rails empty, ${t.spare} spare`),t.mod&&n.push(`digital battery has ${t.mod.can} missiles and ${t.mod.spare} spare`),t.sys.includes(`pd`)&&n.push(`gun has ${t.pd.ammo} rounds`),t.art&&n.push(`howitzers have ${t.art.ammo.HE} high explosive shells`);let r=n.join(`. The `)+`.`;return o(r[0].toUpperCase()+r.slice(1),null,-1)}}}},e2={easy:{name:`Easy`,sub:`Slow and forgiving. Every next step is shown.`,v:.68,gap:1.7,dmg:.4,hit:1.7,score:.5,spare:4,ready:!0,calm:!0},medium:{name:`Medium`,sub:`A little slower, with the next step shown.`,v:.85,gap:1.3,dmg:.7,hit:1.25,score:.75,spare:2},real:{name:`Realistic`,sub:`Full speed. You work it out yourself.`,v:1,gap:1,dmg:1,hit:1,score:1,spare:0}},t2=e2.real,n2=Math.PI,r2=n2/180,i2=9.81,a2=(e,t,n)=>e<t?t:e>n?n:e,o2=e=>(e=(e+n2)%(2*n2))<0?e+n2:e-n2,s2=(e,t)=>{let n=Math.cos(t);return[Math.sin(e)*n,Math.sin(t),-Math.cos(e)*n]},c2=e=>10*Math.log10(e+1e-12),l2={rows:720,bins:400,max:6e4},u2={cols:80,bins:240,half:5*r2},d2=1/60,f2=class{constructor(e,t,n=7,r=!1,i=!1){if(this.ter=e,this.site=e.site,this.mission=t,this.lv=t.lv||t2,this.t=0,this.seed=n>>>0,this.sw={power:0,light:.55,srchTx:0,rpm:0,scale:2,srchGain:.43,srchMti:0,ppiBright:.7,trkPower:0,trkTx:0,chan:0,trkGain:.5,trkMti:0,trkScale:2,autoAz:0,autoEl:0,autoRng:0,elScan:0,cmdTx:0,sync:0,arm:0,guid:1,fuse:0,tv:0,tvZoom:0,tvIr:0,aWeap:0,aChg:3,aShell:0,aArm:0,aZoom:1,aIr:0,aMap:1,mArm:0,mAuto:0,mSalvo:0,mScale:0,rCh:0,rBand:0,rVol:.8,rSq:.4},this.bus=0,this.srchWarm=0,this.trkWarm=0,this.srchAz=0,this.ppi=new Float32Array(l2.rows*l2.bins),this.ppiT=new Float32Array(l2.rows).fill(-99),this.azS=new Float32Array(u2.cols*u2.bins),this.elS=new Float32Array(u2.cols*u2.bins),this.cur={az:0,r:3e4},this.iff={t:-99,res:``,az:0,r:0},this.trk={az:0,el:5*r2,r:3e4,daz:0,del:0,dr:0,sig:0,has:0,lost:9,locked:!1,jam:0,scanDir:1,slew:null,contacts:[],who:null,spd:0,alt:0,hdg:0,stable:0},this.rails=Array.from({length:6},()=>({st:`COLD`,t:0})),this.sel=0,this.spare=t.spare??6,this.air=[],this.msl=[],this.chaff=[],this.booms=[],this.queue=[...t.spawns].sort((e,t)=>e.t-t.t),this.base=100,this.alive=!0,this.over=null,this.log=[],this.fx=[],this.tracks={},this.nid=1,this.recT=0,this.stats={fired:0,kills:0,wrong:0,leaked:0},this.armWarn=0,this.radT=0,this.endT=0,this.fxlog=[],this.aux=[],this.sys=t.sys||[`sam`,`pd`],this.wx=t.wx||`day`,this.xm=[],this.flares=[],this.pd=new wv(this),this.mod=this.sys.includes(`mod`)?new ry(this):null,this.art=this.sys.includes(`art`)?new my(this):null,this.cmd=new _y(this,i),this.radio=new Ey(this),r&&(Object.assign(this.sw,{power:1,srchTx:1,rpm:2,trkPower:1,trkTx:1,tv:1,sync:1,cmdTx:1,srchMti:1,trkMti:1}),this.bus=1,this.srchWarm=1,this.trkWarm=1,this.lv.ready))for(let e of this.rails)e.st=`READY`}rnd(){let e=this.seed+=0x6d2b79f5;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}gauss(){return Math.sqrt(-2*Math.log(this.rnd()+1e-12))*Math.cos(2*n2*this.rnd())}say(e,t=`info`){this.passive||(this.log.push({t:this.t,text:e,kind:t}),this.fx.push({k:`say`,kind:t}))}polar(e){let t=e.x-this.site.x,n=e.y-this.site.y,r=e.z-this.site.z,i=Math.hypot(t,r);return{az:Math.atan2(t,-r),el:Math.atan2(n-i*i/17e6,i),r:Math.hypot(i,n),h:i}}get srchOn(){return this.bus>.9&&this.srchWarm>=1&&this.sw.srchTx&&this.alive}get trkReady(){return this.bus>.9&&this.trkWarm>=1&&this.alive}get radiating(){return this.trkReady&&this.sw.trkTx===2}press(e){if(e.startsWith(`p_`))return this.pd.press(e,this);if(e.startsWith(`m_`))return!!this.mod?.press(e,this);if(e.startsWith(`a_`))return!!this.art?.press(e,this);if(e.startsWith(`r_`))return this.radio.press(e,this);let t=this.sw,n=this.trk;if(this.bus<.9)return!1;if(e.startsWith(`rail`))return this.sel=+e[4],!0;if(e===`iff`){if(!this.srchOn)return!1;let e=null,t=1;for(let n of this.air){let r=this.polar(n),i=Math.hypot(o2(r.az-this.cur.az)/(3*r2),(r.r-this.cur.r)/2e3);i<t&&this.ter.visible(n)&&(t=i,e=n)}let r=n.locked&&n.who&&!n.who.falling&&n.who;r&&(!e||this.cur===this.lockCur||e.chal&&!r.chal)&&(e=r),e&&(e.chal=!0);let i=e&&fv(e),a=i===`F`?`FRIEND`:i===`C`?`CIVIL`:`NO REPLY`,o=this.mission.silent?`IFF: no reply. Ask the air base before you fire.`:`IFF: no reply. Treat as hostile.`;return this.iff={t:this.t,res:a,az:this.cur.az,r:this.cur.r},this.say(a===`NO REPLY`?o:a===`FRIEND`?`IFF: friendly reply. Do not engage.`:`IFF: civil transponder. Do not engage.`,a===`NO REPLY`?`info`:`good`),!0}if(e===`slew`)return this.trkReady?(n.slew={az:this.cur.az,r:this.cur.r},t.autoAz=t.autoEl=t.autoRng=0,n.locked=!1,n.daz=n.del=n.dr=0,!0):!1;if(e===`unlock`){let e=n.locked||n.acq;return n.acq=null,t.autoAz=t.autoEl=t.autoRng=t.elScan=0,n.locked=!1,n.daz=n.del=n.dr=0,e&&(this.say(`Lock released.`),this.fx.push({k:`lost`})),!!e}if(e===`lock`){if(!this.radiating)return!1;if(this.cmd.fault===`servo`)return this.say(`Servo is down. Track by hand.`,`warn`),!1;let e=null,r=1;for(let t of this.air){if(t.falling||!this.ter.visible(t))continue;let n=this.polar(t),i=Math.hypot(o2(n.az-this.cur.az)/(6*r2),(n.r-this.cur.r)/5e3);i<r&&(r=i,e=n)}return e&&(this.cur={az:e.az,r:e.r}),this.lockCur=this.cur,t.autoAz=t.autoEl=t.autoRng=t.elScan=0,n.locked=!1,n.daz=n.del=n.dr=0,n.lost=9,n.slew={az:this.cur.az,r:this.cur.r},n.acq={t:0,ph:`SLEWING`},!0}if(e===`prep`){let e=this.rails[this.sel];return e.st===`COLD`&&(e.st=`WARMING`,e.t=9,!0)}if(e===`reload`){let e=this.rails[this.sel];return e.st!==`EMPTY`||!this.spare?!1:(this.spare--,e.st=`LOADING`,e.t=40,this.say(`Rail ${this.sel+1} reloading. ${this.spare} spare missiles left.`),!0)}if(e===`launch`)return this.launch();if(e===`detonate`){let e=0;for(let n of this.msl)n.age>2&&t.cmdTx&&(this.burst(n),e++);return e>0}return!1}whyNoLaunch(){let e=this.sw,t=this.rails[this.sel];return this.bus<.9||!this.alive?`No power`:e.arm?t.st===`READY`?e.sync?this.msl.length>=3?`All three guidance channels busy`:``:`Launchers not synchronised`:`Rail ${this.sel+1} is ${t.st.toLowerCase()}`:`Launch circuit is SAFE`}launch(){let e=this.whyNoLaunch();if(e)return this.say(`Launch blocked: `+e+`.`,`warn`),!1;let t=this.rails[this.sel];t.st=`EMPTY`;let n=this.trk,r=a2(n.el+5*r2,11*r2,65*r2),i=s2(n.az,r),a=(this.sel/6+.083)*2*n2,o=Math.sin(a)*58,s=-Math.cos(a)*58,c=new Set(this.msl.map(e=>e.ch)),l=1;for(;c.has(l);)l++;this.msl.push({id:this.nid++,ch:l,x:o,y:this.ter.at(o,s)+4,z:s,vx:i[0]*20,vy:i[1]*20,vz:i[2]*20,age:0,guided:!1,lost:!1,g:0,minD:1e9,d0:i}),this.stats.fired++,this.say(`Missile away, rail ${this.sel+1}, channel ${l}.`,`fire`),this.checkFire(n.who),this.fx.push({k:`launch`,x:o,z:s});for(let e=1;e<6;e++){let t=(this.sel+e)%6;if(this.rails[t].st===`READY`){this.sel=t;break}}return!0}wheel(e,t){let n=this.art;if(n&&e[0]===`g`){e===`gaz`?n.az=o2(n.az+t):e===`gel`?n.el=a2(n.el+t,0,78*r2):n.fuze=a2(n.fuze+t,1,90),e!==`gtm`&&(n.lay=null);return}let r=this.trk;this.trkReady&&(r.acq=null,e===`az`?(r.slew=null,r.az=o2(r.az+t),r.wAz=(r.wAz||0)+t):e===`el`?(this.sw.elScan=0,r.el=a2(r.el+t,-1*r2,80*r2),r.wEl=(r.wEl||0)+t):(r.slew&&(r.slew.r=null),r.r=a2(r.r+t,500,6e4),r.wR=(r.wR||0)+t))}checkFire(e){let t=this.cmd.wcs;if(this.mission.train||!e||e.scold||e.ok||e.T.side!==`H`)return;let n=Math.hypot(e.x,e.z)<13e3||this.armInbound;(t===`HOLD`||t===`TIGHT`&&!e.chal)&&!n&&(e.scold=!0,this.cmd.viol++,this.say(t===`HOLD`?`Headquarters: who fired? Weapons are on HOLD.`:`Headquarters: you fired without an IFF challenge. Weapons are TIGHT.`,`bad`))}step(e=d2){if(this.over&&this.t>this.endT+6)return;this.t+=e;let t=this.sw;this.bus=a2(this.bus+(t.power&&this.alive?e/2.5:+-e),0,1);let n=this.bus>.9;this.srchWarm=a2(this.srchWarm+(n?e/5:-e/5),0,1),this.trkWarm=a2(this.trkWarm+(n&&t.trkPower?e/12:-e/8),0,1);for(let t of this.rails)t.t>0&&n&&(t.t-=e,t.t<=0&&(t.st=t.st===`WARMING`?`READY`:`COLD`));if(!this.passive)for(;this.queue.length&&this.queue[0].t<=this.t;)this.spawn(this.queue.shift());for(let t of this.air)this.fly(t,e);for(let t of this.chaff)t.age+=e,t.y-=2*e,t.x+=6*e;this.chaff=this.chaff.filter(e=>e.age<28),this.search(e),this.track(e);for(let t of this.msl)this.missile(t,e);this.pd.step(e,this),this.mod?.step(e,this),this.art?.step(e,this),this.cmd.step(e,this),this.radio.step(e,this);for(let t of this.flares){t.age+=e,t.vy-=6*e;let n=1-.9*e;t.vx*=n,t.vy*=n,t.vz*=n,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e}this.flares=this.flares.filter(e=>e.age<4);for(let t of this.xm)this.extra(t,e);if(this.xm=this.xm.filter(e=>!e.dead),this.msl=this.msl.filter(e=>!e.dead),this.air=this.air.filter(e=>!e.gone),(this.recT-=e)<0){this.recT=.25;let e=this.art;this.aux.push([this.t,this.trk.az,this.trk.el,this.srchAz,this.pd.az,this.pd.el,e?e.az:0,e?e.el:0,e?e.spot:0,this.mod?this.mod.face:0]);for(let e of[...this.air,...this.msl,...this.xm,...this.art?[...this.art.shells,...this.art.ground.filter(e=>e.t0<=this.t&&!e.dead)]:[]])(this.tracks[e.id]||={type:e.T?e.type:e.U?`g_`+e.type:e.kind===`rkt`?`rkt`:e.sh?`shell`:e.kind||`missile`,side:e.T?e.T.side:e.U?`G`:`M`,pts:[]}).pts.push([this.t,e.x,e.y,e.z])}for(let e of this.fx)!e.rec&&[`boom`,`launch`,`kill`,`irshot`,`gun`,`rocket`,`smokeshell`,`light`].includes(e.k)&&(e.rec=1,this.fxlog.push([this.t,e]));this.passive?this.fx.length=0:this.over||this.judge()}extra(e,t){if(e.kind===`ir`?function(e,t,n){e.age+=t;let r=Math.hypot(e.vx,e.vy,e.vz),i=[e.vx/r,e.vy/r,e.vz/r],a=null,o=0,s=[...n.air,...n.flares],c=s.find(t=>t.id===e.tgt),l=c?[c.x-e.x,c.y-e.y,c.z-e.z]:i,u=Math.hypot(...l);e.burn=+(e.age<Cv.boostT);for(let t of s){let r=t.x-e.x,s=t.y-e.y,c=t.z-e.z,d=Math.hypot(r,s,c);if(d<1||(r*i[0]+s*i[1]+c*i[2])/d<Math.cos(Cv.fov)||(r*l[0]+s*l[1]+c*l[2])/d/u<Math.cos(2.6*yv))continue;let f=n.pd.heatOf(t,e.x,e.y,e.z)*((d+300)/3e3)**2*(t.falling?.4:1)*(t.id===e.tgt?1.5:1);f>o&&(o=f,a=t)}a&&(e.tgt=a.id);let d=[0,vv,0];if(a&&e.age>.25){let t=[a.x-e.x,a.y-e.y,a.z-e.z],n=[a.vx-e.vx,a.vy-e.vy,a.vz-e.vz],r=t[0]**2+t[1]**2+t[2]**2,i=[(t[1]*n[2]-t[2]*n[1])/r,(t[2]*n[0]-t[0]*n[2])/r,(t[0]*n[1]-t[1]*n[0])/r];d=[4*(n[1]*i[2]-n[2]*i[1]),4*(n[2]*i[0]-n[0]*i[2])+vv,4*(n[0]*i[1]-n[1]*i[0])]}return Tv(e,d,t,Cv.boostT>e.age?Cv.boostA:0,Cv.drag,Cv.gMax,.0016),e.age>Cv.life}(e,t,this):function(e,t,n){e.age+=t;let r=n.air.find(t=>t.id===e.tgt&&!t.falling),i=n.mod?.trk[e.tgt];e.burn=e.age<ny.boostT?e.age<3?2:1:0;let a=[0,ey,0],o=r?Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z):1e9;if(!e.active&&o<ny.seeker&&(e.active=!0),!r||!e.active&&!i){if(e.blind=(e.blind||0)+t,e.blind>6)return!0}else e.blind=0;if(r&&!e.blind){let t=Math.hypot(e.vx,e.vy,e.vz),n=[r.x-e.x,r.y-e.y,r.z-e.z];if(e.age<1.3)a=[0,ey,0];else if(e.age<5){let i=Math.min(30,o/900),s=[n[0]+r.vx*i,n[1]+r.vy*i+o*.1,n[2]+r.vz*i],c=Math.hypot(...s);a=[(s[0]/c*t-e.vx)*2.2,(s[1]/c*t-e.vy)*2.2+ey,(s[2]/c*t-e.vz)*2.2]}else{let t=[r.vx-e.vx,r.vy-e.vy,r.vz-e.vz],i=o*o,s=[(n[1]*t[2]-n[2]*t[1])/i,(n[2]*t[0]-n[0]*t[2])/i,(n[0]*t[1]-n[1]*t[0])/i];a=[4*(t[1]*s[2]-t[2]*s[1]),4*(t[2]*s[0]-t[0]*s[2])+ey,4*(t[0]*s[1]-t[1]*s[0])]}}return Tv(e,a,t,e.age<ny.boostT?ny.boostA:0,ny.drag,ny.gMax,.0012),e.age>ny.life}(e,t,this))return this.burst(e);if(e.y<this.ter.at(e.x,e.z)){this.boom(e.x,e.y,e.z,.7,!0),e.dead=!0;return}if(e.age<.7)return;let n=null;for(let r of this.air){let i=r.x-e.x,a=r.y-e.y,o=r.z-e.z;if(Math.hypot(i,a,o)>400)continue;let s=r.vx-e.vx,c=r.vy-e.vy,l=r.vz-e.vz,u=-(i*s+a*c+o*l)/(s*s+c*c+l*l);if(u<t&&u>-2*t){let e=Math.hypot(i+s*u,a+c*u,o+l*u);(!n||e<n.d)&&(n={a:r,d:e})}}n&&n.d<e.lethal*1.5&&this.burst(e,n)}judge(){let e=this.mission.done;if(e&&e(this)){this.over={win:!0,why:this.mission.doneText||`Training complete.`},this.endT=this.t;return}if(this.mission.train&&!this.mission.done&&this.stats.kills)return void(this.over={win:!0,why:`Target destroyed. Training complete.`},this.endT=this.t);let t=(e,t)=>{this.over={win:e,why:t},this.endT=this.t,this.say(t,e?`good`:`bad`)};if(!this.alive)return t(!1,`The battery was destroyed.`);if(this.base<=0)return t(!1,`The air base was knocked out.`);if(this.stats.wrong)return t(!1,`You shot down an aircraft that was not hostile.`);if(!this.queue.length&&!this.msl.length&&!this.air.some(e=>e.T.side===`H`&&!e.falling&&!(e.out&&(e.outT=(e.outT||0)+.016666666666666666)>14))){if(this.mission.endless||this.art?.ground.some(e=>!e.dead)||this.xm.length)return;this.mission.done?t(!1,`The target got away. Try again.`):this.mission.train?t(!1,`The drone got away. Try the shoot again.`):t(this.base>=(this.mission.need??50),this.base>=(this.mission.need??50)?`Sky clear. The base is still operating.`:`The raid got through. The base took too much damage.`)}}jamAt(e,t,n,r){let i=0;for(let a of this.air){if(!a.T.jam||a.falling||!a.jamOn||!this.ter.visible(a))continue;let o=this.polar(a),s=o2(o.az-e)/r,c=t==null?0:(o.el-t)/r;i+=a.T.jam*9e3*(2e4/o.r)**2*(Math.exp(-s*s-c*c)+2e-4)*(n==null||a.chan===n?1:.002)}return i}search(e){if(this.bus<.9||this.cmd.fault===`motor`)return;let t=_v[this.sw.rpm]*6*r2;if(!t)return;let n=this.srchAz,r=2*n2/l2.rows;this.srchAz+=t*e;let i=Math.ceil(n/r),a=Math.floor(this.srchAz/r-1e-9);if(this.srchAz>2*n2&&(this.srchAz-=2*n2),this.headless)return;let o=this.srchOn,s=this.sw.srchMti;for(let e=i;e<=a;e++){let t=e%l2.rows,n=t*r,i=t*l2.bins,a=this.ppi;if(this.ppiT[t]=this.t,!o){a.fill(0,i,i+l2.bins);continue}let c=this.jamAt(n,null,null,2.2*r2)*.012,l=this._b||=new Float32Array(l2.bins),u=this.ter.azIdx(n)*200,d=l2.max/l2.bins;for(let e=0;e<l2.bins;e++){let t=(e+.5)*d,r=t<2e4?this.ter.clut[u+Math.min(199,t/100|0)]*3e4*(3e3/(t+1500)):0;this.wx===`rain`&&t<26e3&&(r+=3.5*(.5+.5*Math.sin(n*3+t*4e-4)*Math.sin(n*7-t*2e-4))),s&&(r*=6e-4),l[e]=-Math.log(this.rnd()+1e-9)*(1+c+r)}for(let[e,t]of[[this.air,0],[this.chaff,1]])for(let r of e){let e=this.polar(r),i=o2(e.az-n);if(Math.abs(i)>2.4*r2||e.r>l2.max||!this.ter.visible(r))continue;let a=this.rcs(r,t)*(74e3/e.r)**4*Math.exp(-((i/+r2)**2));s&&(a*=this.mtiLoss(r,t,e)),a*=.5+this.rnd();let o=e.r/d|0;for(let[e,t]of[[-2,.3],[-1,.8],[0,1],[1,.8],[2,.3]])o+e>=0&&o+e<l2.bins&&(l[o+e]+=a*t)}for(let e=0;e<l2.bins;e++)a[i+e]=a2((c2(l[e])-14+this.sw.srchGain*30)/26,0,1)}}rcs(e,t){return t?25*Math.min(1,e.age/.8)*Math.exp(-e.age/11):e.T.rcs*(e.falling?.6:1)}mtiLoss(e,t,n){if(t)return .002;let r=Math.abs((e.vx*(e.x-this.site.x)+e.vy*(e.y-this.site.y)+e.vz*(e.z-this.site.z))/n.r);return Math.min(1,(r/32)**4+.001)*.8}track(e){let t=this.sw,n=this.trk;n.contacts.length=0;let r=n.wAz||0,i=n.wEl||0,a=n.wR||0;if(n.wAz=n.wEl=n.wR=0,!this.trkReady){n.locked=!1,n.sig=0,n.jam=0,this.azS.fill(0),this.elS.fill(0),t.autoAz=t.autoEl=t.autoRng=0,n.daz=n.del=n.dr=0,n.who=null;return}if(n.slew){let t=o2(n.slew.az-n.az),r=45*r2*e;n.az=o2(n.az+a2(t,-r,r)),n.slew.r!=null&&(n.r+=a2(n.slew.r-n.r,-3e4*e,3e4*e)),Math.abs(t)<.002&&(n.slew.r==null||Math.abs(n.slew.r-n.r)<50)&&(n.slew=null)}let o=this.radiating&&(this.cmd.fault!==`chan`||t.chan!==this.cmd.badChan);if(n.jam=c2(1+(o?this.jamAt(n.az,n.el,t.chan,3*r2):0)),o)for(let[e,r]of[[this.air,0],[this.chaff,1]])for(let i of e){let e=this.polar(i),a=o2(e.az-n.az),o=e.el-n.el;if(Math.abs(a)>5.5*r2||Math.abs(o)>5.5*r2||!this.ter.visible(i))continue;let s=this.rcs(i,r)*(8e4/e.r)**4*Math.exp(-(a*a+o*o)/(7*r2)**2);t.trkMti&&(s*=this.mtiLoss(i,r,e)),n.contacts.push({a:i,ch:r,az:e.az,el:e.el,x:a,y:o,r:e.r,S:s})}let s=n.acq;if(s){if(s.t+=e,!o||s.t>16)n.acq=null,t.elScan=0,this.say(o?`Lock failed: nothing found at the cursor.`:`Lock cancelled: tracker is not transmitting.`,`warn`),this.fx.push({k:`lost`});else if(s.ph===`SLEWING`&&!n.slew)s.ph=`SEARCHING`,t.elScan=1,n.scanDir=n.el>20*r2?-1:1;else if(s.ph===`SEARCHING`&&!t.elScan)s.ph=`CAPTURING`;else if(s.ph===`CAPTURING`){let r=null;for(let e of n.contacts){let t=Math.hypot(e.x,e.y)/r2+Math.abs(e.r-n.r)/1500;t<6&&(!r||t<r.d)&&(r={c:e,d:t})}if(!r)s.ph=`SEARCHING`,t.elScan=1;else{let i=Math.min(1,e*6),a=r.c;n.az=o2(n.az+a.x*i),n.el+=a.y*i,n.r+=(a.r-n.r)*i,Math.abs(a.x)<.25*r2&&Math.abs(a.y)<.25*r2&&Math.abs(a.r-n.r)<250&&(t.autoAz=t.autoEl=t.autoRng=1,n.acq=null,n.lost=0,this.say(`Target locked.`,`good`))}}}if(t.elScan){let r=n.contacts.find(e=>Math.abs(e.r-n.r)<(s?7e3:2500)&&Math.abs(e.x)<(s?4.5:3)*r2&&Math.abs(e.y)<+r2&&c2(e.S)-n.jam>9);r?(t.elScan=0,n.r=r.r,this.fx.push({k:`found`})):(n.el+=n.scanDir*(s?13:7)*r2*e,n.el>45*r2&&(n.scanDir=-1),n.el<.5*r2&&(n.scanDir=1))}let c=(n.locked?1.3:2)*r2,l=n.locked&&n.rngLock?450:1500,u=0,d=0,f=0,p=0,m=null;for(let e of n.contacts)Math.abs(e.x)<c&&Math.abs(e.y)<c&&Math.abs(e.r-n.r)<l&&(u+=e.S,d+=e.S*e.x,f+=e.S*e.y,p+=e.S*e.r,!m||e.S>m.S)&&(m=e);let h=c2(u)-n.jam,g=h>7,_=g;if(!_&&n.jam>14){let e=null;for(let r of this.air)if(r.T.jam&&r.jamOn&&r.chan===t.chan&&!r.falling&&this.ter.visible(r)){let t=this.polar(r),i=o2(t.az-n.az),a=t.el-n.el;Math.abs(i)<1.6*r2&&Math.abs(a)<1.6*r2&&(e={x:i,y:a})}e&&(d=e.x,f=e.y,u=1,_=!0,h=12)}n.sig=a2(_?(h+2)/36:0,0,1),n.who=g&&m?m.a:null;let v=a2(1-(n.el-.3*r2)/(2*r2),0,1),y=(22e-5+.0032/Math.sqrt(10**(h/10)))*2.2,b=this.gauss()*y,x=this.gauss()*y*(1+v*4),S=n.au||={},C=(r,i,a,o,s,c,l,u)=>(t[r]&&!S[r]&&(n[i]=0),S[r]=t[r],t[r]?a?(n[i]=a2(n[i]+o*c*e,-u,u),(n[i]+s*o)*e):(n.lost>1.2&&(n[i]*=1-e),n[i]*e):(n[i]+=(l/e-n[i])*Math.min(1,e*1.6),0));n.az=o2(n.az+C(`autoAz`,`daz`,_,d/u+b,6,9,r,.5)),n.el=a2(n.el+C(`autoEl`,`del`,_,f/u+x,6,9,i,.4),-1*r2,80*r2),n.r=a2(n.r+C(`autoRng`,`dr`,g,g?p/u-n.r+this.gauss()*12:0,6,9,a,1200),500,6e4),n.lost=_?0:n.lost+e;let w=t.autoAz&&t.autoEl;n.lost>3&&(t.autoAz||t.autoEl||t.autoRng)&&(t.autoAz=t.autoEl=t.autoRng=0,n.daz=n.del=n.dr=0,n.locked&&(this.say(`Track lost.`,`warn`),this.fx.push({k:`lost`})));let T=n.locked;n.locked=!!(w&&n.lost<3&&(T||_));let E=Math.min(1,e*3.2);n.gAz=(n.gAz||0)+(n.daz-(n.gAz||0))*E,n.gEl=(n.gEl||0)+(n.del-(n.gEl||0))*E,T||(n.gAz=n.daz,n.gEl=n.del),n.rngLock=!!(t.autoRng&&g),n.stable=n.locked?n.stable+e:0,n.locked&&!T&&this.fx.push({k:`lock`});let D=n.r*Math.cos(n.el),O=Math.hypot(n.dr,n.r*n.del,D*n.daz),ee=Math.min(1,e*1.5);if(n.spd+=((n.locked&&n.rngLock?O:0)-n.spd)*ee,n.alt+=(n.r*Math.sin(n.el)+D*D/17e6-n.alt)*Math.min(1,e*5),this.headless||(this.tick=(this.tick||0)+1)%2)return;let{cols:k,bins:te,half:ne}=u2,A=gv[t.trkScale]*1e3/te,j=this.azS,re=this.elS,ie=t.trkGain*30-15,ae=new Float32Array(k),M=new Float32Array(k);if(o)for(let e=0;e<k;e++){let r=((e+.5)/k*2-1)*ne;ae[e]=this.jamAt(n.az+r,n.el,t.chan,.8*r2)*2,M[e]=this.jamAt(n.az,n.el+r,t.chan,.8*r2)*2}let oe=this._pa||=new Float32Array(k*te),N=this._pe||=new Float32Array(k*te);for(let e=0;e<k;e++){let r=this.ter.azIdx(n.az+((e+.5)/k*2-1)*ne)*200,i=this.ter.azIdx(n.az)*200,a=n.el+((e+.5)/k*2-1)*ne;for(let s=0;s<te;s++){let c=s*k+e;if(!o){oe[c]=N[c]=0;continue}let l=(s+.5)*A,u=0,d=0;if(l<2e4){let e=l/100|0,o=(t.trkMti?8e-4:1)*2e4*(3e3/(l+1500)),s=Math.atan(this.ter.hor[i+e]);u=this.ter.clut[r+e]*o*Math.exp(-((Math.max(0,n.el-Math.atan(this.ter.hor[r+e]))/(1.6*r2))**2)),d=this.ter.clut[i+e]*o*Math.exp(-(((a-s)/(.7*r2))**2))}oe[c]=-Math.log(this.rnd()+1e-9)*(1+u+ae[e]),N[c]=-Math.log(this.rnd()+1e-9)*(1+d+M[e])}}let se=(e,t,n,r,i)=>{let a=(t/ne+1)/2*k,o=n/A;for(let t=Math.max(0,a-5|0);t<Math.min(k,a+6);t++)for(let n=Math.max(0,o-2|0);n<Math.min(te,o+3);n++)e[n*k+t]+=r*Math.exp(-(((t+.5-a)/i)**2)-((n+.5-o)/.9)**2)};for(let e of n.contacts){let t=e.S*(.6+.8*this.rnd());se(oe,e.x,e.r,t,2),se(N,e.y,e.r,t,2)}if(o&&t.cmdTx)for(let e of this.msl){let t=this.polar(e),r=o2(t.az-n.az),i=t.el-n.el;Math.abs(r)<ne&&Math.abs(i)<ne&&(se(oe,r,t.r,3e3,1.1),se(N,i,t.r,3e3,1.1))}for(let e=0;e<k*te;e++)j[e]=Math.max(j[e]*.86,o?a2((c2(oe[e])+ie)/24,0,1):0),re[e]=Math.max(re[e]*.86,o?a2((c2(N[e])+ie)/24,0,1):0)}predict(){let e=this.trk;if(!e.locked||!e.rngLock)return null;let t=(e,t,n)=>{let r=s2(e,t);return[r[0]*n,r[1]*n,r[2]*n]},n=t(e.az,e.el,e.r),r=t(e.az+e.daz,e.el+e.del,e.r+e.dr),i=[r[0]-n[0],r[1]-n[1],r[2]-n[2]],a=20,o;for(let e=0;e<12;e++){o=[n[0]+i[0]*a,n[1]+i[1]*a,n[2]+i[2]*a];let e=Math.hypot(...o);a=a*.4+.6*(e<1500?e/420:2+e/720+Math.max(0,e-17e3)/1500)}let s=Math.hypot(o[0],o[2]),c=Math.hypot(s,o[1]);return{t:a,h:s,y:o[1],r:c,ok:c>mv.rMin&&c<mv.rMax&&o[1]>-300&&o[1]<mv.hMax&&e.r>mv.rMin}}missile(e,t){let n=this.sw,r=this.trk;e.age+=t;let i=Math.hypot(e.vx,e.vy,e.vz),a=e.vx/i,o=e.vy/i,s=e.vz/i,c=(e=>1.225*Math.exp(-Math.max(0,e)/8500))(e.y),l=.5*c*i*i,u=e.age<pv.boostT?pv.boostA:e.age<pv.boostT+pv.sustT?pv.sustA:0;e.burn=u>100?2:+!!u;let d=0,f=0,p=0,m=this.polar(e);e.age>pv.boostT&&!e.guided&&!e.lost&&(Math.hypot(o2(m.az-r.az)*Math.cos(m.el),m.el-r.el)<pv.capture&&this.radiating&&n.cmdTx?(e.guided=!0,this.fx.push({k:`capture`})):(e.lost=!0,this.say(`Channel ${e.ch}: missile never entered the beam.`,`warn`)));let h=e.guided&&this.radiating&&n.cmdTx;if(e.silent=h?0:(e.silent||0)+t,e.guided&&e.silent>2.5&&!e.lost&&(e.lost=!0,this.say(`Channel ${e.ch}: command link lost.`,`warn`)),h&&!e.lost){let t=((e.x-this.site.x)*e.vx+(e.y-this.site.y)*e.vy+(e.z-this.site.z)*e.vz)/m.r,i=n.guid===1&&r.rngLock?.5:0,c=a2((r.r-m.r)/Math.max(150,t-r.dr),0,18),u=r.r-m.r>2600?a2((5*r2-r.el)*.35,0,1.4*r2):0,h=r.az+i*r.gAz*c,g=r.el+i*r.gEl*c+u,_=1-i,v=s2(h,g),y=s2(h+_*r.gAz*.05,g+_*r.gEl*.05),b=[(y[0]-v[0])/.05,(y[1]-v[1])/.05,(y[2]-v[2])/.05],x=this.site.x+v[0]*m.r-e.x,S=this.site.y+v[1]*m.r+m.h*m.h/17e6-e.y,C=this.site.z+v[2]*m.r-e.z,w=Math.hypot(x,S,C),T=w>450?450/w:1;x*=T,S*=T,C*=T,d=4*x+3.4*(b[0]*m.r+v[0]*t-e.vx)+2*t*b[0],f=4*S+3.4*(b[1]*m.r+v[1]*t-e.vy)+2*t*b[1]+i2,p=4*C+3.4*(b[2]*m.r+v[2]*t-e.vz)+2*t*b[2];let E=d*a+f*o+p*s;d-=E*a,f-=E*o,p-=E*s;let D=Math.hypot(d,f,p),O=Math.min(pv.gMax*i2,l*pv.lift);D>O&&(d*=O/D,f*=O/D,p*=O/D)}else e.age<pv.boostT&&(f=i2*(1-o*o));let g=Math.hypot(d,f,p),_=u-(c*i*i*pv.drag*(i>280&&i<420?1.3:1)+pv.ind*g*g/Math.max(60,l*pv.lift)*.25);if(e.g=g/i2,e.x,e.y,e.z,e.vx+=(d+_*a)*t,e.vy+=(f+_*o-i2)*t,e.vz+=(p+_*s)*t,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.age>3.2){let i=null;for(let n of this.air){let r=n.x-e.x,a=n.y-e.y,o=n.z-e.z,s=n.vx-e.vx,c=n.vy-e.vy,l=n.vz-e.vz,u=Math.hypot(r,a,o);if(u>1500)continue;let d=-(r*s+a*c+o*l)/(s*s+c*c+l*l);if(e.minD=Math.min(e.minD,u),d<t&&d>-2*t){let t=r+s*d,u=a+c*d,f=o+l*d,p=Math.hypot(t,u,f);e.minD=Math.min(e.minD,p),(!i||p<i.d)&&(i={a:n,d:p})}}if(n.fuse===0&&i&&i.d<65||n.fuse===1&&i&&i.d<32&&Math.abs(m.r-r.r)<900||i&&i.d<5)return this.burst(e,i);if(n.fuse===0&&e.guided&&e.y-this.ter.at(e.x,e.z)<45)return this.say(`Channel ${e.ch}: radio fuze set off by the ground.`,`warn`),this.burst(e);h&&!e.passed&&m.r>r.r+1500&&r.rngLock&&(e.passed=!0,this.say(`Channel ${e.ch}: missed by ${e.minD<1500?Math.round(e.minD)+` m`:`a long way`}.`,`warn`),e.age=Math.max(e.age,pv.life-1.5))}e.y<this.ter.at(e.x,e.z)?(this.boom(e.x,e.y,e.z,1.2,!0),e.dead=!0):e.age>pv.life&&this.burst(e)}boom(e,t,n,r,i=!1){let a={x:e,y:t,z:n,size:r,ground:i,t:this.t};this.booms.push(a),this.fx.push({k:`boom`,...a})}burst(e,t){if(!e.dead){e.dead=!0,this.boom(e.x,e.y,e.z,e.kind===`ir`?.5:1);for(let n of this.air){if(n.falling)continue;let r=t&&t.a===n?t.d:Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z);if(r>200)continue;let i=1.4*Math.exp(-((r/((e.lethal||pv.lethal)*(n.T.side===`H`?this.lv.hit:1)/Math.sqrt(n.T.hard)))**2));n.hp-=i,n.hp<=.35?this.kill(n,r):i>.12?(n.damaged=!0,n.out=!0,this.say(`Hit at ${Math.round(r)} m: target damaged and turning away.`,`good`)):this.say(`Burst ${Math.round(r)} m from target. No effect.`,`warn`)}}}kill(e,t){e.falling=!0,e.killT=this.t,e.T.side===`H`?(this.stats.kills++,this.say(`${e.T.name} destroyed. Miss distance ${Math.round(t)} m.`,`good`)):(this.stats.wrong++,this.say(`${e.T.name} shot down!`,`bad`)),this.fx.push({k:`kill`,id:e.id,x:e.x,y:e.y,z:e.z,vx:e.vx,vy:e.vy,vz:e.vz,type:e.type}),this.boom(e.x,e.y,e.z,e.T.len/14)}spawn(e){let t=dv[e.type],n=e.az*r2,r=Math.sin(n)*e.d*1e3,i=-Math.cos(n)*e.d*1e3,a=this.ter.map.base,o=e.to?e.to[0]*1e3:a.x+(this.rnd()-.5)*900,s=e.to?e.to[1]*1e3:a.z,c=Math.atan2(o-r,-(s-i)),l={id:this.nid++,type:e.type,T:t,x:r,y:0,z:i,v:t.v*(e.v||1)*this.lv.v,vc:t.v*(e.v||1)*this.lv.v,hdg:c,gam:0,bank:0,tx:o,tz:s,alt:e.alt??e.low,low:e.low||0,hp:1,chaffN:(t.chaff||0)*(this.lv.calm?.5:1)|0,chT:0,ev:0,evS:1,arms:t.arms||0,jamOn:!0,wary:2500+this.rnd()*3500,chan:this.rnd()*4|0,chanT:0,vx:0,vy:0,vz:0,home:c+n2,pass:e.pass,mute:e.mute};return l.y=e.low?Math.max(this.ter.at(r,i),this.ter.map.pad)+e.low:e.alt+this.site.y,l.vx=Math.sin(c)*l.v,l.vz=-Math.cos(c)*l.v,this.air.push(l),e.msg&&this.say(e.msg,`radio`),l}fly(e,t){if(e.falling){e.vy-=i2*t;let n=1-.05*t;e.vx*=n,e.vz*=n,e.x+=e.vx*t,e.y+=e.vy*t,e.z+=e.vz*t,e.bank+=2.4*t,e.y<this.ter.at(e.x,e.z)&&(this.boom(e.x,e.y,e.z,2,!0),e.gone=!0);return}let n=e.T,r=e.tx-e.x,i=e.tz-e.z,a=Math.hypot(r,i),o=Math.hypot(e.x,e.z),s=Math.atan2(r,-i),c=Math.min(n.g,2.2),l=e.alt+this.site.y;if(e.type===`arm`)return this.flyArm(e,t);if(e.pass||e.out){if(s=e.out?e.home:e.steer??e.hdg,o>(e.pass?57e3:48e3)&&e.vx*e.x+e.vz*e.z>0){e.gone=!0;return}}else if(n.dmg){if(a<(e.type===`recon`?3500:e.low?e.type===`heli`?3500:e.type===`cruise`?60:900:e.v*Math.sqrt(2*Math.max(200,e.y-this.ter.map.base.y)/i2))&&(e.out=!0,e.type===`cruise`&&(this.boom(e.x,e.y,e.z,2.4,!0),e.gone=!0),e.type!==`recon`&&((this.hits||=[]).push(0),this.boom(e.tx,this.ter.map.base.y,e.tz,2.2,!0)),this.base=Math.max(0,this.base-n.dmg*this.lv.dmg),this.stats.leaked++,this.say(e.type===`recon`?`Recon jet photographed the base and is leaving.`:`${n.name} hit the base. Base at ${Math.round(this.base)}%.`,`bad`),e.gone))return}else if(n.arms){if(a<11e3&&(e.out=!0),this.radiating&&o<34e3&&this.ter.visible(e)){if(e.lk=(e.lk||0)+t,e.lk>9*this.lv.gap&&e.arms>0){e.arms--,e.lk=-22;let t=this.spawn({type:`arm`,az:0,d:1,alt:1e3});Object.assign(t,{x:e.x,y:e.y-5,z:e.z,hdg:s,tx:0,tz:0,err:0,eA:this.rnd()*2*n2,age:0}),t.v=400,this.fx.push({k:`arm`}),this.say(`Missile launch from hostile aircraft! Possible anti-radar missile.`,`bad`)}}else e.lk=Math.min(e.lk||0,0)+(e.lk<0?t:0)}else a<6e3&&(e.out=!0);n.jam&&(e.chanT-=t,this.radiating&&e.chan!==this.sw.chan&&e.chanT<0&&(e.sw?(e.chan=this.sw.chan,e.sw=!1,e.chanT=4):(e.sw=!0,e.chanT=9+this.rnd()*7)));let u=null;if(n.g>1.5&&e.type!==`drone`&&e.type!==`cruise`){for(let t of this.msl)if(t.guided&&!t.lost){let n=Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z);n<e.wary&&this.trk.who===e&&(!u||n<u)&&(u=n)}}for(let r of this.xm)if(r.tgt===e.id||r.aimed===e.id){r.aimed=e.id;let i=Math.hypot(r.x-e.x,r.y-e.y,r.z-e.z);r.kind===`ir`&&i<e.wary*.6&&n.g>1.5&&e.type!==`cruise`&&e.type!==`drone`&&e.type!==`arm`&&(e.flT=(e.flT||0)-t,e.flN??=this.rnd()<.35?0:5,e.flN>0&&e.flT<0&&(e.flN--,e.flT=.9,this.flares.push({id:this.nid++,x:e.x,y:e.y,z:e.z,vx:e.vx*.8,vy:e.vy-15,vz:e.vz*.8,age:0}))),r.kind===`act`&&i<e.wary&&(!u||i<u)&&(u=i)}u&&(e.chT-=t,e.chaffN>0&&e.chT<0&&(e.chaffN--,e.chT=1.3,this.chaff.push({x:e.x,y:e.y,z:e.z,vx:0,vy:0,vz:0,age:0}),this.fx.push({k:`chaff`})),n.evade&&!this.lv.calm&&((e.ev-=t)<0&&(e.ev=4+this.rnd()*3,e.evS=this.rnd()<.5?-1:1),s=Math.atan2(e.x,-e.z)+e.evS*n2/2,c=n.g,l=Math.max(e.y-900,this.ter.at(e.x,e.z)+500)));let d=o2(s-e.hdg),f=c*i2/e.v,p=a2(d*1.2,-f,f);e.hdg=o2(e.hdg+p*t),e.bank+=(Math.atan(p*e.v/i2)-e.bank)*Math.min(1,t*3);let m=Math.abs(p)*e.v/i2;if(e.v+=(e.vc*(e.damaged?.75:e.out?1.12:1)*(e.pass&&n.side,1)-e.v)*t*.12-Math.max(0,m-3)*1.5*t,e.low){let t=-1e9;for(let n of[0,2,5,9])t=Math.max(t,this.ter.at(e.x+e.vx*n,e.z+e.vz*n)-n*9);l=t+e.low}else l=Math.max(l,this.ter.at(e.x+e.vx*6,e.z+e.vz*6)+350);let h=a2((l-e.y)*.5,-e.v*.35,e.v*.4);e.vy+=(h-e.vy)*Math.min(1,t*1.4),e.gam=Math.asin(a2(e.vy/e.v,-1,1));let g=Math.cos(e.gam)*e.v;e.vx=Math.sin(e.hdg)*g,e.vz=-Math.cos(e.hdg)*g,e.x+=e.vx*t,e.y=Math.max(e.y+e.vy*t,this.ter.at(e.x,e.z)+12),e.z+=e.vz*t}flyArm(e,t){e.age+=t,e.v+=(e.age<8?60:-7)*t,e.v=a2(e.v,250,820),this.radiating?e.err=Math.max(0,e.err-90*t):e.err+=42*t;let n=Math.sin(e.eA)*e.err,r=Math.cos(e.eA)*e.err,i=this.ter.at(n,r),a=n-e.x,o=r-e.z,s=Math.hypot(a,o),c=i+(s>5e3?s*.12:0)-e.y,l=Math.hypot(s,c),u=Math.min(1,t*2.5);e.vx+=(a/l*e.v-e.vx)*u,e.vy+=(c/l*e.v-e.vy)*u,e.vz+=(o/l*e.v-e.vz)*u,e.hdg=Math.atan2(e.vx,-e.vz),e.gam=Math.asin(a2(e.vy/e.v,-1,1));let d=this.lv.v*t;if(e.x+=e.vx*d,e.y+=e.vy*d,e.z+=e.vz*d,e.eta=l/e.v/this.lv.v,l<25||e.y<this.ter.at(e.x,e.z)||e.age>70){this.boom(e.x,Math.max(e.y,this.ter.at(e.x,e.z)),e.z,1.8,!0),e.gone=!0;let t=Math.hypot(e.x,e.z);t<70?(this.alive=!1,this.sw.power=0,this.fx.push({k:`hitus`})):this.say(`Anti-radar missile hit the ground ${Math.round(t)} m away.`,`good`)}}get armInbound(){return this.air.some(e=>e.type===`arm`)}},p2=[{id:`train`,name:`Training shoot`,sub:`One target drone. Every step is explained and the next control is highlighted.`,train:!0,need:0,spare:6,spawns:[{t:0,type:`drone`,az:82,d:44,alt:6e3,v:.62,pass:!0,to:[0,-2.5]}]},{id:`radioschool`,name:`Radio school`,sub:`Learn the radio and the field telephone: channels, asking for help, jamming and answering calls.`,train:!0,steps:`radio`,sys:[`sam`],need:0,endless:!0,start:7,done:e=>e.radio.heard.warm,doneText:`You know the radio. People on it answer in every mission.`,spawns:[{t:0,type:`friendly`,mute:!0,az:80,d:34,alt:6500,v:.5,pass:!0,to:[2,-14]},{t:0,type:`heli`,az:86,d:12,low:90,v:.25,pass:!0,to:[.4,-.6]}]},{id:`recon`,name:`High and fast`,sub:`A recon jet at 14 km and more than 2,000 km/h. You get one good chance.`,need:100,spare:2,wcs:`FREE`,brief:`A recon jet is expected from the east, very high and very fast. Stop it before it photographs the base.`,spawns:[{t:14,type:`recon`,az:88,d:58,alt:14e3},{t:75,type:`recon`,az:268,d:58,alt:15e3}]},{id:`strike`,name:`Strike on the base`,sub:`Four strike jets, an airliner and a friendly patrol share the sky. Check IFF before you fire.`,need:50,spare:6,brief:`Strike jets are inbound for the air base. An airliner and one of our own jets are also in the area.`,spawns:[{t:4,type:`airliner`,az:300,d:52,alt:9500,pass:!0,to:[6,-9]},{t:12,type:`striker`,az:95,d:50,alt:5200},{t:18,type:`striker`,az:98,d:53,alt:4800},{t:40,type:`friendly`,az:255,d:50,alt:6500,pass:!0,to:[4,6]},{t:95,type:`striker`,az:275,d:50,alt:5600},{t:125,type:`striker`,az:70,d:50,alt:7e3}]},{id:`silent`,name:`Coming home`,sub:`Two of our jets return with dead transponders, mixed in with a raid. Only the radio can tell you which is which.`,need:50,spare:6,wcs:`TIGHT`,silent:!0,brief:`Two of our jets are flying home damaged. They cannot answer IFF. Ask the air base on the radio before you fire at anything.`,phone:[{t:60,text:`One of our damaged jets is close to you now, with strike jets behind it. Check every contact with the air base.`}],spawns:[{t:6,type:`striker`,az:97,d:50,alt:5200},{t:22,type:`friendly`,mute:!0,az:86,d:50,alt:5600,pass:!0,to:[5,-4]},{t:60,type:`striker`,az:80,d:50,alt:5400},{t:105,type:`friendly`,mute:!0,az:268,d:50,alt:5e3,pass:!0,to:[4,5]},{t:118,type:`striker`,az:276,d:50,alt:5600},{t:150,type:`cruise`,az:92,d:34,low:130}]},{id:`valley`,wcs:`FREE`,name:`Valley runners`,sub:`Cruise missiles and helicopters hide behind the ridges and pop out close.`,need:50,spare:6,brief:`Low fliers are coming up the valley. The ridges hide them until they are close. Use the MTI filter and the LOW fuze.`,spawns:[{t:8,type:`cruise`,az:92,d:34,low:130},{t:55,type:`cruise`,az:272,d:36,low:130},{t:60,type:`heli`,az:85,d:15,low:90},{t:125,type:`cruise`,az:96,d:34,low:110},{t:132,type:`cruise`,az:90,d:36,low:140}]},{id:`hunter`,orders:[{t:55,wcs:`FREE`}],name:`Radar hunters`,sub:`Jamming, and jets that shoot at your radar when you leave it on. Knowing when to switch off matters.`,need:45,spare:6,brief:`A strike with escort jammers and radar hunters. If they fire at you, set the tracking transmitter to DUMMY.`,spawns:[{t:6,type:`jammer`,az:80,d:54,alt:8500},{t:14,type:`weasel`,az:93,d:50,alt:6e3,to:[0,0]},{t:60,type:`striker`,az:88,d:52,alt:5200},{t:70,type:`striker`,az:84,d:52,alt:5600},{t:130,type:`weasel`,az:270,d:50,alt:6500,to:[0,0]},{t:165,type:`bomber`,az:90,d:56,alt:9500}]},{id:`gunschool`,name:`Gun and heat-seeker school`,sub:`Learn the point defence mount: lead with the gun, then fire a heat seeker.`,train:!0,steps:`gun`,sys:[`pd`],need:0,start:4,done:e=>e.stats.kills>=2,doneText:`Two drones down. You know the point defence mount.`,spawns:[0,34,68,102,136,170,204].map((e,t)=>({t:e,type:`drone`,az:88-t*6,d:7.5,alt:650+t%3*200,v:.7,pass:!0,to:[.7,-.45]}))},{id:`leakers`,name:`Leakers`,sub:`Everything here got past the missiles. Gun and heat seekers only, at close range.`,sys:[`pd`],start:4,need:45,wcs:`FREE`,brief:`Low fliers are inside the missile zone. You are the last line of defence.`,spawns:[{t:4,type:`heli`,az:86,d:9,low:90,to:[.4,-.6]},{t:40,type:`striker`,az:80,d:14,alt:900,to:[.4,-.5],pass:!0},{t:62,type:`friendly`,az:110,d:14,alt:1300,to:[.9,.5],pass:!0},{t:85,type:`cruise`,az:88,d:14,low:130,to:[.3,-.3],pass:!0},{t:120,type:`heli`,az:78,d:8,low:100,to:[.3,-.6]},{t:135,type:`striker`,az:95,d:15,alt:1200,to:[.5,-.4],pass:!0}]},{id:`modschool`,name:`Digital battery school`,sub:`Learn the modern console: sort tracks, arm, and engage two targets together.`,train:!0,steps:`mod`,sys:[`mod`],start:5,need:0,done:e=>e.stats.kills>=2,doneText:`Both drones destroyed. You know the digital battery.`,spawns:[{t:0,type:`drone`,az:82,d:40,alt:6e3,v:.8,pass:!0,to:[0,-4]},{t:0,type:`drone`,az:98,d:43,alt:4800,v:.8,pass:!0,to:[0,5]},{t:0,type:`airliner`,az:60,d:45,alt:9800,pass:!0,to:[-10,-22]}]},{id:`fullsky`,name:`Full sky`,sub:`Eleven hostiles from two sides, with airliners in between. Built for the digital battery.`,sys:[`mod`,`pd`],start:5,need:45,wcs:`TIGHT`,brief:`A large raid is forming east and west. Turn the radar face toward the threat and keep missiles for the bombers.`,spawns:[{t:2,type:`striker`,az:84,d:45,alt:5200},{t:4,type:`striker`,az:90,d:46,alt:5600},{t:6,type:`striker`,az:97,d:45,alt:4800},{t:10,type:`airliner`,az:50,d:50,alt:9800,pass:!0,to:[-6,-12]},{t:45,type:`cruise`,az:92,d:34,low:140},{t:95,type:`striker`,az:268,d:48,alt:5400},{t:98,type:`striker`,az:276,d:48,alt:6e3},{t:120,type:`friendly`,az:240,d:48,alt:7e3,pass:!0,to:[6,4]},{t:165,type:`bomber`,az:88,d:52,alt:9e3},{t:170,type:`bomber`,az:94,d:54,alt:9400},{t:215,type:`recon`,az:80,d:58,alt:14e3}]},{id:`artschool`,name:`Artillery school`,sub:`Learn the guns: pick a target, compute, load, fire, and correct from the spotter.`,train:!0,steps:`art`,sys:[`art`],start:6,need:0,wind:[9,16],done:e=>(e.stats.ground||0)>=2,doneText:`Two targets destroyed. You know the guns.`,spawns:[],ground:[{type:`truck`,x:7,hold:1},{type:`depot`,x:9},{type:`truck`,x:8,hold:1,dz:160}]},{id:`column`,name:`Iron valley`,sub:`An armoured column is driving on the base. Stop it with artillery, and watch for helicopters.`,sys:[`art`,`pd`],start:6,need:45,wcs:`FREE`,wind:[-9,13],brief:`Tanks are moving up the valley toward the base, with a gun battery behind them. Airburst shells also work on low helicopters.`,ground:[{type:`tank`,x:9},{type:`tank`,x:9.3},{type:`truck`,x:9.7},{type:`gun`,x:12},{type:`tank`,x:11,t:90},{type:`truck`,x:11.4,t:90}],spawns:[{t:110,type:`heli`,az:85,d:11,low:90,to:[.4,-.6]}]},{id:`nightguns`,name:`Night guns`,sub:`Find and silence enemy guns in the dark. Light shells, smoke and moving often keep you alive.`,sys:[`art`],start:6,need:45,wx:`night`,wind:[10,-14],brief:`Enemy guns are dug in to the east. They will shoot back once they find you, so relocate after a few salvos.`,spawns:[],ground:[{type:`gun`,x:9},{type:`gun`,x:10.5,dz:200},{type:`depot`,x:12},{type:`truck`,x:8,hold:1}]},{id:`combined`,name:`All arms`,sub:`Every station at once, in the rain: missiles, guns, digital battery and artillery.`,sys:[`sam`,`pd`,`mod`,`art`],start:0,need:35,wcs:`TIGHT`,wx:`rain`,wind:[12,11],brief:`Air and ground attack together, in heavy rain. Move between stations and deal with the closest threat first.`,orders:[{t:80,wcs:`FREE`}],ground:[{type:`tank`,x:9.5},{type:`tank`,x:10},{type:`gun`,x:12}],spawns:[{t:8,type:`striker`,az:88,d:50,alt:5200},{t:50,type:`airliner`,az:300,d:50,alt:9500,pass:!0,to:[6,-9]},{t:95,type:`cruise`,az:92,d:34,low:140},{t:130,type:`heli`,az:85,d:13,low:90},{t:170,type:`striker`,az:272,d:50,alt:5600},{t:180,type:`jammer`,az:80,d:54,alt:8500}]}],m2={day:{A:[.5,.6,.74],B:[1.05,.8,.52],sun:[3.5,2.75,1.95],amb:1.45,zen:[.1,.22,.5],fog:1,H:2600,over:0,key:3.6,kc:0xffe0b8,hemi:1.7,env:.75,exp:.62},night:{A:[.016,.023,.044],B:[.032,.042,.066],sun:[.11,.15,.23],amb:.075,zen:[.004,.008,.021],fog:1,H:2600,over:0,key:.26,kc:0xa9c4ff,hemi:.11,env:.5,exp:1.5,night:1},rain:{A:[.27,.3,.33],B:[.3,.32,.34],sun:[.35,.36,.36],amb:.62,zen:[.16,.18,.2],fog:5.5,H:1900,over:1,key:.5,kc:0xdfe6ee,hemi:1.5,env:.9,exp:.85,rain:1},fog:{A:[.52,.55,.57],B:[.74,.7,.62],sun:[1.1,1,.85],amb:.9,zen:[.16,.28,.5],fog:34,H:330,over:.15,key:1.2,kc:0xfff0dc,hemi:1.8,env:.8,exp:.7}},h2=Math.PI/2,g2,_2=()=>g2||={gn:T2(4674106,.75,.12),g2:T2(3752751,.78,.1),sand:T2(7168584,.8,.1),sd:T2(5721657,.8,.1),dk:T2(1776923,.88,.1),mt:T2(7304301,.5,.55),gl:T2(725528,.08,.9),wd:T2(6968374,.9,0),wh:T2(0xd9dcd6,.45,.15),lt:new Co({color:0xffe6b0}),rd:new Co({color:0xb01408})},v2=(e,t,n,r,i=.58,a=.42)=>{let o=_2();J(e,i,i,a,t,n,r,o.dk,0,h2,22),J(e,i*.55,i*.5,a+.05,t,n,r,o.g2,0,h2,14),J(e,i*.16,i*.16,a+.14,t,n,r,o.mt,0,h2,8)};function y2(e=8,t=3,n=_2().gn){let r=_2(),i=new H,a=-e/2;q(i,1,.32,e-.3,0,.98,0,r.dk),q(i,2.45,1.15,1.9,0,1.75,a+1.05,n),q(i,2.35,.85,1.55,0,2.7,a+1.2,n),q(i,2.1,.62,.06,0,2.7,a+.4,r.gl,-.12);for(let t of[1,-1])q(i,.05,.55,.9,t*1.19,2.7,a+1.1,r.gl),q(i,.1,.42,.22,t*1.42,2.55,a+.35,r.dk),J(i,.13,.13,.06,t*.9,1.45,a+.08,r.lt,h2),q(i,.22,.12,.05,t*.95,1.05,e/2-.12,r.rd),q(i,.55,.5,1.1,+t,.85,a+3,r.g2),J(i,.05,.05,1.1,t*1.15,3,a+2.1,r.mt);q(i,2.5,.28,.3,0,1,a+.05,r.dk);for(let e=0;e<5;e++)q(i,1.3,.05,.04,0,1.4+e*.12,a+.08,r.dk);let o=t===4?[-.36,-.18,.2,.38]:[-.33,.16,.34];for(let t of o)for(let n of[1,-1])v2(i,n*1.08,.58,t*e),q(i,.5,.05,1.35,n*1.08,1.26,t*e,r.g2);return i}function b2(e=_2().gn){let t=_2(),n=new H,r=new H,i=new H,a=new H;J(n,1,1.2,.3,0,.15,0,t.dk);for(let r of[1,-1]){v2(n,r*1.35,.62,.3,.62,.34);let i=new H;q(i,.3,.32,5.2,0,.42,2.9,e),q(i,.9,.75,.12,0,.3,5.4,t.dk),i.rotation.y=r*.38,i.position.x=r*.4,n.add(i)}r.position.y=1,n.add(r);for(let t of[1,-1])q(r,.12,.95,1.2,t*.42,.35,.1,e),q(r,1.15,1.45,.07,t*.98,.45,-.55,e,-.12,t*.1);i.position.y=.65,r.add(i),q(i,.5,.4,2.6,0,-.12,-.3,e),J(i,.1,.1,2.2,0,.28,-.7,t.mt,h2),i.add(a),J(a,.105,.17,6,0,.08,-3,e,h2),q(a,.5,.5,.7,0,.08,.35,t.dk),q(a,.46,.3,.55,0,.08,-5.9,t.dk);for(let e=0;e<3;e++)J(a,.2,.2,.06,0,.08,-5.75-e*.14,t.dk,h2);return n.userData={top:r,el:i,b:a},n}var x2=e=>e===`tank`?function(){let e=_2(),t=new H,n=e.sand;q(t,2.1,.75,6.4,0,.95,0,n),q(t,3.4,.32,6.3,0,1.38,.1,n),q(t,3.3,.08,1.7,0,1.2,-3.3,n,.62);for(let n of[1,-1]){q(t,.62,.16,6.2,n*1.38,1.14,.1,e.dk),q(t,.62,.12,5.2,n*1.38,.07,.1,e.dk);for(let r=0;r<6;r++)J(t,.42,.42,.5,n*1.38,.5,-2.3+r*.94,r%2?e.sd:e.g2,0,h2,18);J(t,.34,.34,.55,n*1.38,.78,-3.05,e.dk,0,h2,14),J(t,.34,.34,.55,n*1.38,.78,3.2,e.dk,0,h2,14);for(let r=0;r<5;r++)q(t,.05,.5,1.1,n*1.72,1.05,-2.2+r*1.15,e.sd);q(t,.5,.25,1.3,n*1.35,1.65,2.2,e.sd)}let r=new H;r.position.set(0,1.55,-.1),t.add(r);let i=new G(new al(1.05,1.6,.75,10),n);return i.scale.z=1.2,i.position.y=.38,r.add(i),q(r,1.1,.55,.8,0,.4,-1.6,n),J(r,.075,.095,4.9,0,.45,-4.2,n,h2),J(r,.13,.13,.8,0,.45,-4.4,n,h2),J(r,.36,.4,.18,.5,.84,.3,e.sd),J(r,.33,.36,.12,-.5,.82,.3,e.sd),J(r,.03,.03,1.2,.5,1.1,-.2,e.dk,h2),J(r,.012,.012,2.4,-.9,1.9,1,e.dk),t.userData.turret=r,t}():e===`truck`?function(){let e=_2(),t=y2(7.4,3,e.sand);q(t,2.5,.12,4.6,0,1.3,1.3,e.sd);for(let n=0;n<6;n++){let r=new G(new hd(1.24,.04,6,16,Math.PI),e.mt);r.position.set(0,1.95,-.9+n*.88),t.add(r)}let n=new G(new al(1.24,1.24,4.5,20,1,!1,-h2,Math.PI),e.sd);return n.rotation.x=h2,n.rotation.order=`YXZ`,n.rotation.set(-h2,0,0),n.position.set(0,1.95,1.3),t.add(n),q(t,2.48,.7,4.5,0,1.65,1.3,e.sd),t}():e===`gun`?b2(_2().sand):function(){let e=_2(),t=new H;for(let n=0;n<9;n++){let r=(n%3-1)*5.4,i=((n/3|0)-1)*5;for(let a=0;a<2+n%2;a++)q(t,3.8,.9,2.4,r,.5+a*.95,i,a%2?e.wd:e.sd,0,(n*7%5-2)*.02)}for(let n of[1,-1])q(t,20,1.6,1.5,0,.7,n*9.6,e.sand),q(t,1.5,1.6,20,n*11,.7,0,e.sand);return t}();function S2(e){let t=_2(),n=new H,[r,i]={ir:[1.7,.05],act:[5,.15],rkt:[3,.11],shell:[.8,.08]}[e];if(n.add(E2([[-r*.5,i*.9],[r*.3,i],[r*.42,i*.7],[r*.5,.005]],e===`shell`?t.dk:t.wh)),e!==`shell`)for(let e=0;e<4;e++){let a=new H,o=e4(r*.09,r*.05,i*2.2,.05,.02,t.mt);o.position.set(i*.8,0,r*.42),a.add(o),a.rotation.z=e*h2+.78,n.add(a)}let a=new H;for(let[e,t,n,o]of[[1.1,14,0xff7a20,.35],[.75,9,0xffb050,.6],[.4,5,0xfff2d0,1]]){let s=new G(new ol(i*e,i*t,14,1,!0),new Co({color:new U(n).multiplyScalar(3),transparent:!0,opacity:o,blending:2,depthWrite:!1,side:2}));s.rotation.x=h2,s.position.z=r/2+i*t/2,a.add(s)}return a.visible=!1,n.add(a),n.userData.flame=a,n.rotation.order=`YXZ`,n}var C2=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+17.;a*=.5;}return s;}`,w2=`uniform vec3 uAirA,uAirB;uniform float uFog,uH;uniform vec4 uFl[4];
vec3 airCol(vec3 d,vec3 sun){float m=max(0.,dot(d,sun));return mix(uAirA,uAirB,pow(m,5.)*.75)*.92;}
vec3 haze(vec3 c,vec3 p,vec3 cam,vec3 sun,float ir){vec3 v=p-cam;float d=length(v);float a=max(0.,cam.y-300.)/uH,b=max(0.,p.y-300.)/uH,q=b-a;float hy=abs(q)<.01?exp(-a):(exp(-a)-exp(-b))/q;float f=1.-exp(-d*3.0e-5*uFog*hy*mix(1.,.45,ir));return mix(c,mix(airCol(v/d,sun),vec3(.10),ir),f);}
vec3 flares(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec3 L=uFl[i].xyz-p;float d2=dot(L,L);s+=vec3(1.,.72,.42)*uFl[i].w*(.25+.75*max(0.,dot(n,L)/sqrt(d2+1.)))/(1.+d2/6e4);}return s;}`,T2=(e,t=.7,n=.1,r={})=>new Ed({color:e,roughness:t,metalness:n,...r}),q=(e,t,n,r,i,a,o,s,c=0,l=0,u=0)=>{let d=new G(new nl(t,n,r),s);return d.position.set(i,a,o),d.rotation.set(c,l,u),e.add(d),d},J=(e,t,n,r,i,a,o,s,c=0,l=0,u=20)=>{let d=new G(new al(t,n,r,u),s);return d.position.set(i,a,o),d.rotation.set(c,0,l),e.add(d),d},E2=(e,t,n=28)=>{let r=new dd(e.map(e=>new z(e[1],e[0])),n);return r.rotateX(-Math.PI/2),new G(r,t)};function e4(e,t,n,r,i,a){let o=[],s=[];for(let[a,s,c,l]of[[0,e,0,i],[n,t,r,i*.35]])for(let[e,t]of[[-.5,0],[-.2,.5],[.5,0],[-.2,-.5]])o.push(a,t*l,e*s+c);let c=(e,t,n,r)=>s.push(e,t,n,e,n,r);c(0,4,5,1),c(1,5,6,2),c(2,6,7,3),c(3,7,4,0),s.push(4,7,6,4,6,5);let l=new uo;l.setAttribute(`position`,new W(o,3)),l.setIndex(s),(l=l.toNonIndexed()).computeVertexNormals();let u=a.clone();return u.side=2,new G(l,u)}var t4=(e,t,n,r,i,a,o,s,c,l,u=0)=>{for(let d of[1,-1]){let f=e4(t,n,r,i,a,o);f.position.set(s*d,c,l),f.scale.x=d,f.rotation.z=u*d,e.add(f)}},n4=(e,t,n,r,i,a,o,s,c,l,u=0)=>{let d=e4(t,n,r,i,a,o);d.position.set(s,c,l),d.rotation.z=Math.PI/2+u,e.add(d)};function r4(e){let t=new H,n=T2(7173242,.5,.35),r=T2(2369322,.5,.5),i=T2(791064,.08,.9),a=T2(0xdfe3e6,.4,.1),o=new Co({color:0xffa040});t.userData.spin=[];let s=(e,n,r)=>{t.add(E2([[-e*.5,n*.75],[-e*.46,n*.92],[-e*.1,n],[e*.2,n*.92],[e*.36,n*.6],[e*.46,n*.25],[e*.5,.01]],r));let a=new G(new md(1,18,12),i);a.scale.set(n*.55,n*.65,e*.1),a.position.set(0,n*.72,-e*.24),t.add(a)};if(e===`striker`||e===`weasel`||e===`friendly`){let i=e===`friendly`?T2(9411494,.5,.3):e===`weasel`?T2(6121040,.6,.2):n;s(16,.85,i),t4(t,5,1.4,4.6,2.6,.28,i,.7,.1,.6),t4(t,2.2,.8,2.4,1.4,.16,i,.6,.1,6.6),n4(t,3.2,1.1,2.9,1.7,.2,i,0,.6,5.8);for(let e of[1,-1])q(t,.7,1,4.6,e*1.05,-.05,-1.6,i),q(t,.55,.8,.1,e*1.05,-.05,-3.92,r),J(t,.14,.14,3,e*3.2,-.35,.8,a,Math.PI/2);J(t,.62,.7,1,0,0,8.2,r,Math.PI/2),t.userData.hot=[[0,0,8.8,.5]]}else if(e===`recon`){let e=T2(1776929,.55,.4);s(22,.95,e),t4(t,9,1,5.4,4.6,.3,e,.8,0,3);for(let n of[1,-1])J(t,.8,.8,8,n*2.7,.05,4.4,e,Math.PI/2),J(t,.05,.8,2,n*2.7,.05,-.6,r,-Math.PI/2),n4(t,2.8,1.2,2.2,1.2,.16,e,n*2.7,.6,6.4,n*.2);t.userData.hot=[[2.7,.05,8.5,.6],[-2.7,.05,8.5,.6]]}else if(e===`bomber`||e===`airliner`){let n=e===`bomber`,o=n?T2(8818066,.4,.5):a,s=n?42:40,c=n?1.7:2;t.add(E2([[-s*.5,.2],[-s*.36,c*.8],[-s*.2,c],[s*.4,c],[s*.47,c*.65],[s*.5,.05]],o)),q(t,1.7,.5,.7,0,c*.55,-s*.455,i,.4),t4(t,7.5,2,18,9,.8,o,c*.7,-.5,-1,.06),t4(t,3.6,1.4,6.5,3,.35,o,.4,.5,s*.43,.05),n4(t,5,2,6,3.4,.45,n?o:T2(2314636,.4,.1),0,c*.6,s*.4),t.userData.hot=[];for(let e of[1,-1])for(let i of n?[6,11]:[6])J(t,.8,.65,3.6,e*i,-1.4,i*.5-4.5,o,-Math.PI/2),J(t,.72,.72,.1,e*i,-1.4,i*.5-6.32,r,Math.PI/2),t.userData.hot.push([e*i,-1.4,i*.5-2.6,.35])}else if(e===`jammer`){let e=T2(5858155,.55,.3);s(20,1.1,e),t4(t,5,2,7.5,3.4,.36,e,.9,0,.4),t4(t,2.6,1,3,1.4,.2,e,.5,.2,8.4),n4(t,4,1.7,3.6,2,.3,e,0,.8,7.6);let n=new G(new md(.55,16,10),r);n.scale.set(1,.8,2.6),n.position.set(0,4.7,9.4),t.add(n);for(let e of[2.6,4.6,-2.6,-4.6])J(t,.3,.3,4,e,-.6,1.4,r,Math.PI/2);t.userData.hot=[[.5,0,10.2,.45],[-.5,0,10.2,.45]]}else if(e===`heli`){let e=T2(4409912,.7,.15),n=new G(new md(1,22,16),e);n.scale.set(.95,1.25,4.2),t.add(n);for(let[e,n]of[[.75,-2.9],[.95,-1.7]]){let r=new G(new md(.62,16,10),i);r.position.set(0,e,n),r.scale.z=1.1,t.add(r)}J(t,.5,.16,7,0,.5,6.4,e,-Math.PI/2),n4(t,1.7,.8,1.9,.8,.2,e,0,.5,9.3),t4(t,1.6,1,2.4,.2,.2,e,.8,-.1,.3,-.12);for(let n of[1,-1])J(t,.32,.32,1.6,n*2.3,-.6,.3,r,Math.PI/2),J(t,.42,.36,2.6,n*.62,1.3,.2,e,Math.PI/2);J(t,.18,.25,.8,0,1.75,0,r);let a=new H;a.position.y=2.15;for(let e=0;e<5;e++){let t=q(new H,.45,.05,8.2,0,0,0,r),n=new H;t.position.z=4.1,n.add(t),n.rotation.y=e*Math.PI*.4,a.add(n)}t.add(a),t.userData.spin.push(a),t.userData.hot=[[.62,1.3,1.6,.3],[-.62,1.3,1.6,.3]]}else if(e===`cruise`||e===`drone`||e===`arm`){let n=e===`drone`?T2(0xd4501c,.5,.1):e===`arm`?a:T2(0x9aa09a,.5,.3),r={cruise:6.4,drone:7,arm:4.2}[e],i={cruise:.28,drone:.4,arm:.15}[e];if(t.add(E2([[-r*.5,i*.8],[-r*.3,i],[r*.36,i],[r*.46,i*.6],[r*.5,.01]],n)),e===`arm`)for(let e=0;e<4;e++){let r=new H,i=e4(.7,.3,.5,.2,.03,n);i.position.x=.1,r.add(i),r.rotation.z=e*Math.PI/2+.78,t.add(r)}else t4(t,e===`drone`?1.6:.7,.6,e===`drone`?2.1:1.5,e===`drone`?1:.1,.1,n,i*.8,0,.2),t4(t,.6,.4,.8,.2,.06,n,i*.7,0,r*.43),n4(t,.8,.4,.9,.3,.06,n,0,i*.6,r*.42);t.userData.hot=[[0,0,r*.5,i*.7]]}for(let[e,n,r,i]of t.userData.hot||[]){let a=new G(new il(i,16),o);a.position.set(e,n,r+.05),t.add(a)}return t.rotation.order=`YXZ`,t}function i4(){let e=new H,t=T2(0xd9dcd6,.45,.15),n=T2(6056524,.55,.15),r=T2(2105892,.5,.5),i=new H;e.add(E2([[-2.1,.25],[4.1,.25],[4.6,.21],[5.3,.01]],t));let a=J(e,.256,.256,.3,0,0,-3.2,T2(0xa03020),Math.PI/2);a.renderOrder=0;for(let r=0;r<4;r++){let a=new H,o=e4(1.7,.5,.75,.5,.05,t);o.position.set(.22,0,.6),a.add(o);let s=e4(.4,.22,.32,.08,.03,t);s.position.set(.2,0,-3.7),a.add(s),a.rotation.z=r*Math.PI/2+.785,e.add(a);let c=new H,l=e4(1.3,.9,1,.3,.07,n);l.position.set(.32,0,4.4),c.add(l),c.rotation.z=a.rotation.z,i.add(c)}i.add(E2([[-5.2,.3],[-4.9,.34],[-2.4,.34],[-2.05,.25]],n)),J(i,.28,.22,.3,0,0,5.2,r,Math.PI/2),e.add(i),e.userData.boost=i;let o=e.userData.flame=new H;for(let[e,t,n,r]of[[.34,5,0xff7a20,.35],[.24,3.4,0xffb050,.6],[.13,2,0xfff2d0,1]]){let i=new G(new ol(e,t,18,1,!0),new Co({color:new U(n).multiplyScalar(3),transparent:!0,opacity:r,blending:2,depthWrite:!1,side:2}));i.rotation.x=Math.PI/2,i.position.z=t/2,i.userData.sh=0,o.add(i)}return o.visible=!1,e.add(o),e.rotation.order=`YXZ`,e}function a4(e,t,n){let r=new hs(e,t,t,w);return r.generateMipmaps=!0,r.minFilter=c,r.magFilter=o,r.anisotropy=8,r.wrapS=r.wrapT=dl,r.needsUpdate=!0,r}var o4=Math.PI/2,s4=class{constructor(e,t){this.ter=e;let n=this.scene=new mi,r=this.sun=new B(...e.map.sun).normalize();this.uni={uSun:{value:r},uIR:{value:0},uT:{value:0},uPx:{value:500},uAirA:{value:new B},uAirB:{value:new B},uSunC:{value:new B},uZen:{value:new B},uAmb:{value:1},uFog:{value:1},uH:{value:2600},uOver:{value:0},uNight:{value:0},uWet:{value:0},uPad:{value:e.map.pad},uFl:{value:[0,1,2,3].map(()=>new En(0,0,0,0))}};let i=new vp(0xffe0b8,3.6);i.position.copy(r).multiplyScalar(200),n.add(i,i.target),i.castShadow=!0,Object.assign(i.shadow.camera,{left:-95,right:95,top:95,bottom:-95,near:20,far:420}),i.shadow.mapSize.set(2048,2048),i.shadow.bias=-6e-4,i.shadow.normalBias=.08,i.position.y+=e.map.pad,i.target.position.y=e.map.pad,this.key=i,this.hemi=new Ef(0xa9c4e8,7234632,1.7),n.add(this.hemi),this.pl=[0,1].map(()=>{let e=new hp(0xffb870,0,0,2);return n.add(e),e}),this.setWx(`day`),this.terrain(t),this.sky(),this.trees(t),this.grass(),this.battery(),this.arms(),this.airbase(),this.smoke(),this.tracers(),this.rain(),this.wreck=[],this.objs=new Map,this.burn=[],n.traverse(e=>{e.isMesh&&e.userData.sh!==0&&(e.castShadow=e.receiveShadow=!0)}),this.patch(n)}terrain(e){let{h:t,N:n,map:r}=this.ter,i=r.size/n,a=new Uint8Array(n*n*4);for(let e=0,r=0;e<n;e++)for(let o=0;o<n;o++,r++){let s=(t[r+ +(o<n-1)]-t[r-+!!o])/(2*i),c=(t[r+(e<n-1?n:0)]-t[r-(e?n:0)])/(2*i),l=1/Math.hypot(s,1,c);a[r*4]=127.5-s*l*127.5,a[r*4+1]=l*255,a[r*4+2]=127.5-c*l*127.5,a[r*4+3]=255}let o=new wd({uniforms:{...this.uni,uN:{value:a4(a,n)},uM:{value:a4(e,n)},uSize:{value:r.size},uE:{value:r.size-1e3}},vertexShader:`varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:`uniform sampler2D uN,uM;uniform vec3 uSun;uniform float uSize,uE,uIR,uWet;uniform vec3 uSunC;uniform float uAmb;varying vec3 vP;${C2}${w2}
void main(){vec2 fv=mod(vP.xz+uE*.5,2.*uE),sg=1.-2.*step(vec2(uE),fv);fv=mix(fv,2.*uE-fv,step(vec2(uE),fv));vec2 uv=(fv-uE*.5)/uSize+.5;vec2 gx=vP.xz/uSize;vec3 n=textureGrad(uN,uv,dFdx(gx),dFdy(gx)).xyz*vec3(2.,1.,2.)-vec3(1.,0.,1.);n.xz*=sg;n.xz*=mix(.4,1.,smoothstep(.006,.05,1.-n.y));vec4 m=textureGrad(uM,uv,dFdx(gx),dFdy(gx));float d=distance(vP,cameraPosition);float k1=smoothstep(9000.,1500.,d),k2=smoothstep(900.,60.,d);
float a=fbm(vP.xz*.006),b=mix(.5,fbm(vP.xz*.05),k1),c=mix(.5,vn(vP.xz*.9)*.6+vn(vP.xz*3.7)*.4,k2);n.xz+=(vec2(vn(vP.xz*.07),vn(vP.xz*.07+31.))-.5)*.35*k1;n=normalize(n);float slope=1.-n.y;
vec3 g=mix(vec3(.105,.125,.045),vec3(.235,.20,.095),smoothstep(.3,.7,a*.7+b*.3));vec2 f=fract(vP.xz/vec2(410.,290.)+a*.15),fi=floor(vP.xz/vec2(410.,290.)+a*.15);float field=smoothstep(.02,.005,slope)*step(vP.y,460.);g=mix(g,mix(vec3(.12,.15,.05),vec3(.30,.25,.12),h21(fi)),field*.55);g*=.72+.56*c;
vec3 rock=mix(vec3(.17,.155,.14),vec3(.26,.245,.225),b*.6+a*.4)*(.8+.4*c);g=mix(g,vec3(.20,.19,.12),smoothstep(1300.,1750.,vP.y+b*300.));vec3 col=mix(g,rock,smoothstep(.16,.34,slope+b*.1));float fo=smoothstep(.25,.6,m.a+(b-.5)*.7);col=mix(col,mix(vec3(.018,.034,.014),vec3(.05,.075,.03),b*b*1.6)*(.8+.4*c),fo);
float sn=smoothstep(1720.,2050.,vP.y+(a-.5)*500.+(b-.5)*200.)*smoothstep(.42,.2,slope);col=mix(col,vec3(.80,.84,.90),sn);float w=smoothstep(.76,.8,m.b);col=mix(col,vec3(.03,.05,.06),w);
float l=max(0.,dot(n,uSun))*smoothstep(.1,.7,m.r);col*=mix(1.,.62,uWet*(1.-fo*.5));vec3 lit=col*(l*uSunC+m.g*mix(vec3(.30,.27,.2),vec3(.50,.64,.92),n.y*.5+.5)*.85*uAmb+flares(vP,n));
if(uIR>.5){float t=.16+.10*l+.05*(a-.5)-.05*w-.05*sn+.03*fo;lit=vec3(t);}gl_FragColor=vec4(haze(lit,vP,cameraPosition,uSun,uIR),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),s=r.size/16,c=new H,l=e=>{let t=64/e,n=[],r=(t,n)=>n*e*65+t*e;for(let e=0;e<t;e++)for(let i=0;i<t;i++){let t=r(i,e),a=r(i+1,e),o=r(i,e+1),s=r(i+1,e+1);n.push(t,o,a,a,o,s)}let i=[[e=>e,0],[e=>4160+e,65],[e=>e*65,130],[e=>e*65+64,195]];for(let[t,r]of i)for(let i=0;i<64;i+=e){let a=t(i),o=t(i+e),s=4225+r+i,c=4225+r+i+e;n.push(a,o,s,o,c,s,a,s,o,o,s,c)}return new xa(new Uint16Array(n),1)},u=l(1),d=l(4);this.lods=[];for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=new Float32Array(13455),i=0,a=(a,o,c)=>{let l=-r.size/2+(t+a/64)*s,u=-r.size/2+(e+o/64)*s;n[i++]=l,n[i++]=this.ter.at(l,u)-c,n[i++]=u};for(let e=0;e<=64;e++)for(let t=0;t<=64;t++)a(t,e,0);for(let e=0;e<=64;e++)a(e,0,90);for(let e=0;e<=64;e++)a(e,64,90);for(let e=0;e<=64;e++)a(0,e,90);for(let e=0;e<=64;e++)a(64,e,90);let l=new xa(n,3),f=new uo;f.setAttribute(`position`,l),f.setIndex(u),f.computeBoundingSphere();let p=new uo;p.setAttribute(`position`,l),p.setIndex(d),p.boundingSphere=f.boundingSphere;let m=new G(f,o);m.userData={a:f,b:p,c:f.boundingSphere.center,sh:0},c.add(m),this.lods.push(m)}for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){if(!e&&!t)continue;let n=new fd(r.size,r.size,160,160);n.rotateX(-Math.PI/2),n.translate(e*r.size,0,t*r.size);let i=n.attributes.position;for(let e=0;e<i.count;e++)i.setY(e,this.ter.at(i.getX(e),i.getZ(e))-12);n.computeBoundingSphere();let a=new G(n,o);a.userData.sh=0,c.add(a)}this.scene.add(c);let f=new G(new pd(57e3,9e4,64,1),new wd({uniforms:this.uni,vertexShader:`varying vec3 vP;void main(){vP=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,fragmentShader:`uniform vec3 uSun;uniform float uIR;varying vec3 vP;${C2}${w2}void main(){vec3 c=mix(vec3(.10,.12,.06),vec3(.2,.18,.1),fbm(vP.xz*.0008))*(uAirA.g/.6);gl_FragColor=vec4(haze(mix(c*2.,vec3(.18),uIR),vP,cameraPosition,uSun,uIR),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));f.rotation.x=-Math.PI/2,f.position.y=260,f.userData.sh=0,this.scene.add(f)}sky(){let e=new G(new md(8e4,48,32),new wd({side:1,depthWrite:!1,uniforms:this.uni,vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p;}`,fragmentShader:`uniform vec3 uSun,uZen;uniform float uIR,uT,uOver,uNight;varying vec3 vD;${C2}${w2}
void main(){vec3 d=normalize(vD);float y=max(0.,d.y);vec3 c=mix(airCol(d,uSun),uZen,1.-exp(-y*3.6));float m=max(0.,dot(d,uSun));c+=mix(vec3(1.,.75,.45)*(pow(m,350.)*1.2+smoothstep(.99994,.99998,m)*28.),vec3(.7,.8,1.)*(pow(m,900.)*.10+smoothstep(.99988,.99994,m)*1.1),uNight)*(1.-uOver);
if(uNight>.5&&d.y>0.){vec3 q=d*190.,ip=floor(q),fp=fract(q)-.5;float h=h21(ip.xy+ip.z*17.3);vec3 o=(vec3(h21(ip.yz+3.),h21(ip.zx+7.),h21(ip.xy+11.))-.5)*.6;c+=vec3(.75,.85,1.)*smoothstep(.16,.02,length(fp-o))*step(.965,h)*(.12+.9*pow(fract(h*431.7),5.))*smoothstep(0.,.2,d.y);}
if(d.y>.01){vec2 p=d.xz/(d.y+.06)*1.3;float q=fbm(p*vec2(.8,2.2)+uT*.002+fbm(p*1.7)*1.1);float cl=smoothstep(.52,.86,q)*smoothstep(.01,.2,d.y);vec3 cc=mix(vec3(1.02,.92,.82)*(1.+pow(m,8.)*.7),vec3(.02,.026,.042),uNight);c=mix(c,cc,cl*.5*(1.-uOver));float ov=fbm(p*.9+uT*.004);c=mix(c,uAirA*(.62+.75*ov),uOver*smoothstep(0.,.16,d.y));}float od=3e-5*uFog*uH*exp(-max(0.,cameraPosition.y-300.)/uH)/max(d.y,.015);c=mix(c,airCol(d,uSun),(1.-exp(-od))*smoothstep(1.,3.,uFog));
if(uIR>.5)c=vec3(.07-.04*y);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));this.skyM=e,e.frustumCulled=!1,e.renderOrder=-10,e.userData.sh=0,this.scene.add(e)}trees(e){let t=11,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=(e,t)=>{let n=[],r=[];for(let i=0;i<t;i++){let a=.1+i/t*.72,o=Math.min(1,a+.42),s=.2*(1-i/t*.72);for(let t=0;t<e;t++){let c=t/e*6.283+i,l=(t+1)/e*6.283+i,u=s*(t%2?1:.68),d=s*(t%2?.68:1);n.push(Math.cos(c)*u,a,Math.sin(c)*u,0,o,0,Math.cos(l)*d,a,Math.sin(l)*d),r.push(.42,.42,.42,1,1,1,.42,.42,.42)}}let i=new uo;return i.setAttribute(`position`,new W(n,3)),i.setAttribute(`color`,new W(r,3)),i.computeVertexNormals(),i},i=()=>{let e=new ud(1,3),t=e.attributes.position,n=new Float32Array(t.count*3),r=new B;for(let e=0;e<t.count;e++){r.fromBufferAttribute(t,e);let i=Math.sin(r.x*5.1+r.y*3)*Math.sin(r.z*5.7-r.y*4)*.17+Math.sin(r.x*11+r.z*9)*.06,a=r.y;r.multiplyScalar(1+i),t.setXYZ(e,r.x*.36,.62+r.y*.38,r.z*.36);let o=.34+.5*(a*.5+.5)+i*1.3;n.set([o,o,o],e*3)}e.computeVertexNormals();let i=e.attributes.normal;for(let e=0;e<t.count;e++)r.set(t.getX(e)/.36,(t.getY(e)-.62)/.38,t.getZ(e)/.36).normalize().multiplyScalar(2.2),r.x+=i.getX(e)*.5,r.y+=i.getY(e)*.5,r.z+=i.getZ(e)*.5,r.normalize(),i.setXYZ(e,r.x,r.y,r.z);e.setAttribute(`color`,new xa(n,3)),e.deleteAttribute(`uv`);let a=new al(.022,.035,.42,6).toNonIndexed();a.translate(0,.17,0);let o=new uo,s=(e,t,n)=>{let r=new Float32Array(e.length+t.length);r.set(e),r.set(t,e.length),o.setAttribute(n,new xa(r,3))};return s(e.attributes.position.array,a.attributes.position.array,`position`),s(e.attributes.normal.array,a.attributes.normal.array,`normal`),s(n,new Float32Array(a.attributes.position.count*3).fill(.22),`color`),o},a=this.ter.N,o=this.ter.map.size,s=[],c=[],l=[[52,-84,85],[-94,40,26],[-112,18,20],[600,200,115],[700,500,115],[800,0,115]];for(let t=0;t<11e4&&s.length+c.length<15e3;t++){let t=n()*6.283,r=95+3300*n()**.75,i=Math.sin(t)*r,u=Math.cos(t)*r,d=e[(((u/o+.5)*a|0)*a+((i/o+.5)*a|0))*4+3]/255;l.some(e=>Math.hypot(i-e[0],u-e[1])<e[2])||(d>.25+n()*.5?(n()<.68?s:c).push([i,u]):n()<.016&&r>130&&(n()<.25?s:c).push([i,u]))}let u=new ir,d=new ln,f=new mr,p=new U;this.treeMesh=new H;for(let[e,t,a]of[[s,r(11,7),0],[c,i(),1]]){let r=new ws(t,new Ed({vertexColors:!0,color:a?8229200:6257994,roughness:1,side:a?0:2}),e.length);e.forEach(([e,t],i)=>{let o=a?7+n()*8:10+n()*13,s=o*(a?1+n()*.4:.85+n()*.4);f.set((n()-.5)*.08,n()*6,(n()-.5)*.08),u.compose(new B(e,this.ter.at(e,t)-.6,t),d.setFromEuler(f),new B(s,o,s)),r.setMatrixAt(i,u),r.setColorAt(i,p.setHSL(a?.17+n()*.1:.24+n()*.06,.3,.45+n()*.35))}),r.frustumCulled=!1,r.userData.sh=0,this.treeMesh.add(r)}this.scene.add(this.treeMesh)}setWx(e){let t=this.wx=m2[e]||m2.day,n=this.uni;n.uAirA.value.set(...t.A),n.uAirB.value.set(...t.B),n.uSunC.value.set(...t.sun),n.uZen.value.set(...t.zen),n.uAmb.value=t.amb,n.uFog.value=t.fog,n.uH.value=t.H,n.uOver.value=t.over,n.uNight.value=+!!t.night,n.uWet.value=+!!t.rain,this.key.intensity=t.key,this.key.color.setHex(t.kc),this.hemi.intensity=t.hemi,this.rainM&&(this.rainM.visible=!!t.rain),this.grassM&&this.grassM.material.color.setHex(t.rain?5068072:9146188),this.R&&this.env(this.R)}patch(e,t=!1){e.traverse(e=>{let n=e.material;n?.isMeshStandardMaterial&&!n.userData.hz&&(n.userData.hz=1,n.onBeforeCompile=e=>{for(let t in this.uni)e.uniforms[t]=this.uni[t];e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWQ,vOQ;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;
#endif
vWQ=(modelMatrix*wq).xyz;vOQ=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWQ,vOQ;uniform vec3 uSun;uniform float uIR,uPad,uWet;${C2}${w2}`).replace(`#include <color_fragment>`,`#include <color_fragment>
float gw=fbm(vOQ.xz*1.7+vOQ.y*1.3);diffuseColor.rgb*=.78+.42*gw;`+(t?`vec2 pq=vec2(vOQ.z*.55,vOQ.x*.8+.25);vec2 pw=fwidth(pq);vec2 pd=abs(fract(pq)-.5);float pl=max(1.-smoothstep(0.,.02,pd.x)*1.,1.-smoothstep(0.,.02,pd.y));diffuseColor.rgb*=1.-.34*pl*(1.-smoothstep(.02,.12,max(pw.x,pw.y)));`:`diffuseColor.rgb*=1.-.25*uWet;`)).replace(`#include <roughnessmap_fragment>`,n.userData.dry?`#include <roughnessmap_fragment>`:`#include <roughnessmap_fragment>
roughnessFactor*=1.-.45*uWet;`).replace(`#include <tonemapping_fragment>`,`gl_FragColor.rgb=haze(gl_FragColor.rgb,vWQ,cameraPosition,uSun,uIR);
#include <tonemapping_fragment>`)},n.customProgramCacheKey=()=>`hz`+t+(n.userData.dry||0))})}arms(){let e=this.scene,t=(t,n,r,i=0,a=0)=>(t.position.set(n,this.ter.at(n,r)+a,r),t.rotation.y=i,e.add(t),t);this.pdM=t(function(){let e=_2(),t=new H,n=new H,r=new H;J(t,1.7,2,.9,0,.45,0,e.g2);for(let n=0;n<4;n++){let r=new H;q(r,.4,.3,2.6,0,.2,2,e.gn),J(r,.4,.4,.1,0,.06,3.2,e.dk),r.rotation.y=n*h2+.78,t.add(r)}n.position.y=1,t.add(n),q(n,2,1.1,2.4,0,.6,.4,e.gn),q(n,1,.6,.06,0,.85,-.82,e.gl,-.2),r.position.y=1.7,n.add(r),J(r,.22,.22,3,0,0,0,e.dk,0,h2);let i=[];for(let t of[1,-1]){let n=new H;q(n,.5,.6,1.8,0,0,.1,e.gn);for(let t of[.12,-.12])J(n,.045,.06,3,t,0,-2.2,e.dk,h2,0,10);J(n,.11,.11,.3,.12,0,-3.6,e.dk,h2),J(n,.11,.11,.3,-.12,0,-3.6,e.dk,h2),n.position.x=t*1.5,r.add(n),i.push(n)}let a=[];for(let t of[1,-1])for(let n of[.46,.74])J(r,.11,.11,1.9,t*1.5,n,-.2,e.g2,h2,0,14),a.push(J(r,.085,.085,.04,t*1.5,n,-1.17,e.wh,h2));let o=E2([[0,.05],[.1,.4],[.28,.62]],e.mt);return o.material=e.mt.clone(),o.material.side=2,o.position.set(0,.75,-.2),r.add(o),t.userData={top:n,el:r,br:i,tb:a,dish:o},t}(),52,-84),this.can=t(function(){let e=_2(),t=y2(9.5,4,e.gn),n=[];for(let r=0;r<8;r++){let i=-.84+r%4*.56,a=1.1+(r/4|0)*2.1;q(t,.5,5.2,.5,i,4,a,e.g2),n.push(q(t,.46,.08,.46,i,6.64,a,e.mt))}q(t,2.5,.3,4.4,0,1.4,2.2,e.dk);for(let n of[2.6,5.6])q(t,2.4,.12,2.7,0,n,2.15,e.mt);for(let n of[1,-1])for(let r of[-1.2,4.2])J(t,.1,.1,1,n*1.5,.5,r,e.mt),J(t,.32,.32,.08,n*1.5,.04,r,e.dk);return t.userData.caps=n,t}(),-92.7,43.4),this.can.position.z-=1.1,this.pan=t(function(){let e=_2(),t=y2(9,4,e.gn),n=new H;n.position.set(0,2,2),t.add(n),J(n,.9,1.1,.7,0,-.2,0,e.dk);let r=new H;r.position.y=2.3,r.rotation.x=.3,n.add(r),q(r,3.6,4,.45,0,0,0,e.gn),q(r,3.3,3.7,.05,0,0,-.25,T2(8817536,.6,.2));for(let t=-3;t<4;t++)q(r,3.3,.03,.03,0,t*.5,-.28,e.dk),q(r,.03,3.7,.03,t*.46,0,-.28,e.dk);return t.userData.top=n,t}(),-112,18,.5),this.how=[0,1,2,3].map(()=>{let t=b2();return e.add(t),t}),this.rkT=function(){let e=_2(),t=y2(9,4,e.gn),n=new H,r=new H;n.position.set(0,1.5,2.6),t.add(n),J(n,.9,1,.35,0,0,0,e.dk),r.position.y=.6,n.add(r),q(r,2.2,.1,3.8,0,-.02,-.3,e.g2),r.userData.t=[];for(let t=0;t<3;t++)for(let n=0;n<4;n++)J(r,.23,.23,4.2,-.81+n*.54,.3+t*.52,-.4,e.gn,h2,0,14),r.userData.t.push(J(r,.19,.19,.05,-.81+n*.54,.3+t*.52,-2.49,e.sand,h2,0,14));for(let t of[-1.6,1])q(r,2.3,1.7,.09,0,.82,t,e.g2);return t.userData={top:n,el:r},t}(),e.add(this.rkT),this.gnd=new Map,this.artAt=null}tracers(){let e=this.tn=400,t=new uo,n=new xa(new Float32Array(e*6),3);n.usage=vt,t.setAttribute(`position`,n);let r=new Float32Array(e*6);for(let t=0;t<e;t++)r.set([4,2.2,.8,.5,.12,.02],t*6);t.setAttribute(`color`,new xa(r,3)),this.tr=new gc(t,new ic({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1})),this.tr.frustumCulled=!1,this.tr.renderOrder=6,this.scene.add(this.tr)}rain(){let e=new Float32Array(3e4),t=new Float32Array(1e4);for(let n=0;n<5e3;n++){let r=Math.random(),i=Math.random(),a=Math.random();e.set([r,i,a,r,i,a],n*6),t[n*2+1]=1}let n=new uo;n.setAttribute(`position`,new xa(e,3)),n.setAttribute(`e`,new xa(t,1)),this.rainM=new gc(n,new wd({uniforms:this.uni,transparent:!0,depthWrite:!1,vertexShader:`attribute float e;uniform float uT;varying float vA;void main(){vec3 B=vec3(46.,30.,46.),v=vec3(2.6,-11.,1.2);vec3 p=position*B+v*uT;p=mod(p-cameraPosition,B)-B*.5;vA=(1.-e)*smoothstep(23.,8.,length(p));p+=cameraPosition-v*e*.055;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`varying float vA;void main(){gl_FragColor=vec4(vec3(.75,.82,.9),vA*.34);}`})),this.rainM.frustumCulled=!1,this.rainM.visible=!1,this.rainM.renderOrder=7,this.rainM.userData.sh=0,this.scene.add(this.rainM)}grass(){let e=[],t=[],n=5,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let n=0;n<7;n++){let i=n*2.4,a=Math.cos(i)*r()*.5,o=Math.sin(i)*r()*.5,s=.035+r()*.02,c=.5+r()*.5,l=(r()-.5)*.5,u=(r()-.5)*.5;e.push(a-s,0,o,a+s,0,o,a+l,c,o+u),t.push(.45,.45,.45,.45,.45,.45,1.1,1.1,1.1)}let i=new uo;i.setAttribute(`position`,new W(e,3)),i.setAttribute(`color`,new W(t,3)),i.setAttribute(`normal`,new W(Array(21).fill([0,1,0]).flat(),3));let a=[];for(let[e,t,n,i,o]of[[0,0,69,150,26e3],[52,-84,3,40,7e3],[720,240,0,330,22e3]])for(let s=0;s<o;s++){let o=r()*6.283,s=Math.sqrt(n*n+r()*(i*i-n*n));a.push([e+Math.cos(o)*s,t+Math.sin(o)*s])}let o=new ws(i,new Ed({vertexColors:!0,color:9146188,roughness:1,side:2,userData:{dry:1}}),a.length),s=new ir,c=new ln,l=new mr,u=new U;a.forEach(([e,t],n)=>{let i=.35+r()*.7;l.set(0,r()*6.283,0),s.compose(new B(e,this.ter.at(e,t)-.04,t),c.setFromEuler(l),new B(1,i,1)),o.setMatrixAt(n,s),o.setColorAt(n,u.setHSL(.13+r()*.08,.42,.42+r()*.3))}),o.frustumCulled=!1,o.userData.sh=0,this.scene.add(o),this.grassM=o}gravel(){let e=1024,t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`);n.fillStyle=`#8b8068`,n.fillRect(0,0,e,e);for(let t=0;t<26e3;t++){let t=90+Math.random()*90|0;n.fillStyle=`rgba(${t+14},${t+4},${t-16},.35)`;let r=1+Math.random()*2.4;n.fillRect(Math.random()*e,Math.random()*e,r,r)}for(let t=0;t<60;t++){let t=Math.random()*e,r=Math.random()*e,i=30+Math.random()*110,a=n.createRadialGradient(t,r,0,t,r,i);a.addColorStop(0,Math.random()<.5?`rgba(60,50,34,.30)`:`rgba(170,158,130,.28)`),a.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=a,n.fillRect(t-i,r-i,2*i,2*i)}n.lineCap=`round`;for(let t=0;t<6;t++){let r=(t/6+.083)*6.2832;for(let t of[-9,9])n.strokeStyle=`rgba(62,52,36,.38)`,n.lineWidth=6,n.beginPath(),n.moveTo(e/2+Math.cos(r)*t,e/2+Math.sin(r)*t),n.quadraticCurveTo(e/2+Math.sin(r+.2)*200,e/2-Math.cos(r+.2)*200,e/2+Math.sin(r)*400+Math.cos(r)*t,e/2-Math.cos(r)*400+Math.sin(r)*t),n.stroke()}n.globalCompositeOperation=`destination-out`;for(let t=0;t<900;t++){let t=Math.random()*6.283,r=e*(.475+Math.random()*.03-Math.random()**3*.05),i=10+Math.random()*26,a=e/2+Math.cos(t)*r,o=e/2+Math.sin(t)*r,s=n.createRadialGradient(a,o,0,a,o,i);s.addColorStop(0,`rgba(0,0,0,.8)`),s.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=s,n.fillRect(a-i,o-i,2*i,2*i)}{let t=n.createRadialGradient(e/2,e/2,e*.45,e/2,e/2,e*.497);t.addColorStop(0,`rgba(0,0,0,0)`),t.addColorStop(1,`rgba(0,0,0,1)`),n.fillStyle=t,n.fillRect(0,0,e,e)}n.globalCompositeOperation=`source-over`;let r=new Tc(t);return r.colorSpace=mt,r.anisotropy=8,r}env(e){this.R=e;let t=new mh(e),n=new mi;n.add(this.skyM.clone());let r=this.envT;this.envT=t.fromScene(n,0,1,1e5),this.scene.environment=this.envT.texture,this.scene.environmentIntensity=this.wx.env,r?.dispose(),t.dispose()}battery(){let e=this.ter.map.pad,t=this.scene,n=T2(4674106,.72,.12),r=T2(3752751,.75,.1),i=T2(1842716,.85,.1),a=T2(8093817,.5,.5),o=T2(0xffffff,1,0,{map:this.gravel(),transparent:!0}),s=new G(new il(74,64),o);s.rotation.x=-Math.PI/2,s.position.y=e+.06,t.add(s);let c=(o,s,c,l=9)=>{let u=y2(l,3),d=l-3.1;q(u,2.55,2.1,d,0,2.35,l/2-d/2-.1,n),q(u,2.65,.08,d+.1,0,3.44,l/2-d/2-.1,r);for(let e=0;e<5;e++)q(u,.05,2,.07,1.3,2.35,l/2-d+.4+e*(d-.8)/4,r);for(let e of[1,-1])q(u,.06,.5,.9,e*1.3,2.9,l/2-1.4,i),q(u,.05,1.5,.8,e*1.29,2.2,l/2-3,r);q(u,.9,1.7,.08,-.5,2.3,l/2-.06,r),q(u,.9,.5,1.1,.5,3.7,l/2-1.2,r),J(u,.018,.03,5,-1,5.7,l/2-.6,i);for(let e=0;e<3;e++)q(u,.7,.05,.25,-.5,.35+e*.3,l/2+.5-e*.18,a);return u.position.set(o,e,s),u.rotation.y=c,t.add(u),u},l=this.radar=new H;l.position.y=e,t.add(l),J(t,1.7,2.1,1.1,0,e+.55,0,i),q(l,2.9,2.2,3.6,0,2.2,.5,n),this.rEl=new H,this.rEl.position.set(0,4,-.6),l.add(this.rEl),q(this.rEl,3.6,.5,.5,0,0,0,a);let u=(e,t,r,i)=>{let o=new H;q(o,e,t,.25,0,0,0,a),q(o,e*.94,t*.94,.06,0,0,-.16,n),o.position.set(r,i,-.7),this.rEl.add(o)};u(3.8,.8,0,1.15),u(.8,3.8,-2.3,.4);let d=(e,t,n)=>{let r=E2([[0,.05],[.1,n*.5],[.36,n]],a);r.material=a.clone(),r.material.side=2,r.position.set(e,t,-.6),this.rEl.add(r),J(this.rEl,.05,.05,.8,e,t,-1,i,Math.PI/2)};d(1.75,0,.75),d(.4,2.2,.5),c(9,9,.5),c(-9,11,-.4),c(-3,16,1.4,8);let f=new H;f.position.set(-34,e,30),t.add(f),q(f,2.8,1.6,7,0,1.7,0,n),q(f,2.4,.4,8,0,.9,0,i);for(let e of[1,-1])for(let t of[-2.6,-1.2,2.4])J(f,.55,.55,.4,e*1.2,.56,t,i,0,Math.PI/2);this.sr=new H,this.sr.position.y=5.2,f.add(this.sr),J(f,.3,.42,3,0,3.8,0,a);for(let e=0;e<13;e++){let t=e/12-.5;q(this.sr,8.4-Math.abs(t)*1.6,.07,.07,0,t*3,-.9+2.2*t*t,a)}for(let e=0;e<9;e++){let t=(e/8-.5)*7.6,n=q(this.sr,.07,3.05,.07,t,0,-.72,a);n.position.z+=Math.abs(t)*-.04}q(this.sr,.15,.15,2.4,0,-.4,.2,a),q(this.sr,2.2,.4,.4,0,-.4,1.4,i),this.launchers=[];for(let o=0;o<6;o++){let s=(o/6+.083)*2*Math.PI,c=new H;c.position.set(Math.sin(s)*58,0,-Math.cos(s)*58),c.position.y=e,t.add(c),J(c,1.7,2.1,.7,0,.4,0,r);for(let e=0;e<4;e++){let t=new H;q(t,.45,.3,3.6,0,.25,2.4,n),J(t,.5,.5,.12,0,.1,4,i),t.rotation.y=e*Math.PI/2+.78,c.add(t)}let l=new H;l.position.y=1,l.rotation.order=`YXZ`,c.add(l),q(l,1.5,1.2,2.2,0,.5,.4,n);let u=new H;u.position.y=1.4,l.add(u),q(u,.5,.45,8.4,0,0,-.9,n),q(u,.8,.25,.5,0,.3,1.8,a);let d=i4();d.position.set(0,.85,-1.6),u.add(d),this.launchers.push({g:c,t:l,e:u,m:d});let f=new G(new hd(7.6,1.15,8,40,5.2),T2(5065266,1,0));f.rotation.x=-Math.PI/2,f.rotation.z=-s+2.1,f.position.set(c.position.x,e-.1,c.position.z),t.add(f)}}airbase(){let e=this.ter.map.base,t=this.scene,n=e.y+.5,r=T2(3815995,.95,0),i=T2(8223604,.95,0),a=T2(9341568,.8,.1),o=T2(5069402,.6,.3),s=(r,i,a,o,s,c=0)=>q(t,r,.8,i,e.x+a,n+c,e.z+o,s);s(2200,46,0,-60,r),s(1500,22,0,60,r),s(460,130,120,135,i,.05);for(let e of[-700,0,700])s(20,130,e,0,r,-.02);for(let e=-10;e<=10;e++)s(40,1.4,e*100,-60,a,.08);for(let r=0;r<5;r++){let i=e.x-60+r*85,a=new G(new al(24,24,55,28,1,!1,0,Math.PI),o);a.rotation.set(Math.PI/2,Math.PI/2,0,`YXZ`),a.rotation.set(-Math.PI/2,0,Math.PI/2),a.position.set(i,n,e.z+210),t.add(a)}q(t,9,26,9,e.x-200,n+13,e.z+170,a),q(t,13,5,13,e.x-200,n+28,e.z+170,T2(1450024,.1,.8));for(let r=0;r<6;r++)J(t,11,11,9,e.x+560+r%3*32,n+4.5,e.z+150+(r/3|0)*34,a)}smoke(){let e=this.pn=14e3,t=new uo;this.pi=0,this.pa={position:new Float32Array(e*3),aV:new Float32Array(e*3),aB:new Float32Array(e*4).fill(-999),aK:new Float32Array(e)};for(let n in this.pa){let r=new xa(this.pa[n],this.pa[n].length/e);r.usage=vt,t.setAttribute(n,r)}let n=new wd({transparent:!0,depthWrite:!1,blending:5,blendSrc:201,blendDst:205,uniforms:this.uni,vertexShader:`attribute vec3 aV;attribute vec4 aB;attribute float aK;uniform float uT,uPx;varying float vA,vK,vR;varying vec3 vP;void main(){float t=uT-aB.x,f=t/aB.y;vA=f;vK=aK;vR=fract(aB.x*7.31+aV.x*3.7);vec3 p=position+aV*(1.-exp(-t*1.4))/1.4+vec3(1.6,.35,.5)*t*(aK<.5?1.:.6);if(aK>4.5)p.y-=4.9*t*t*.7;vP=p;vec4 v=viewMatrix*vec4(p,1.);gl_Position=f<0.||f>1.?vec4(2.,2.,2.,1.):projectionMatrix*v;gl_PointSize=min(500.,max(1.2,mix(aB.z,aB.w,pow(max(f,0.),.45))*uPx/-v.z));}`,fragmentShader:`uniform vec3 uSun,uSunC;uniform float uIR,uAmb;varying float vA,vK,vR;varying vec3 vP;${C2}${w2}void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;float n=fbm(p*1.6+vR*40.+vA);float a=smoothstep(1.,.1,r+(n-.45)*(vK<.5?.55:1.))*(1.-vA);vec3 c;float add=0.;float lit=.62+.38*dot(p,vec2(uSun.x,-uSun.y));
if(vK<.5){c=vec3(1.15,1.08,1.0)*lit;a*=.5*(1.-vA);}else if(vK<1.5){c=mix(vec3(3.6,1.7,.42),vec3(1.0,.20,.03),min(1.,vA*2.2));c=mix(c,vec3(.10,.09,.08),smoothstep(.45,.9,vA));a*=.9;add=1.-smoothstep(.2,.7,vA);}else if(vK<2.5){c=vec3(.10,.095,.09)*(lit+.4);a*=.7;}else if(vK<3.5){c=vec3(.55,.45,.33)*lit*1.4;a*=.55;}else{c=vec3(5.,3.4,1.8);a=pow(max(0.,1.-r),3.2)*(1.-vA);add=1.;}
if(vK<.5||(vK>1.5&&vK<3.5))c=c*(uSunC*.22+uAmb*.25)+c*flares(vP,vec3(0.,1.,0.))*.35;if(uIR>.5){float h=vK>.5&&vK<1.5||vK>3.5?1.:.16;c=vec3(h);}else c=haze(c,vP,cameraPosition,uSun,0.);gl_FragColor=vec4(c*a,a*(1.-add*.85));
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.pg=t;let r=new Sc(t,n);r.frustumCulled=!1,r.renderOrder=5,this.scene.add(r)}puff(e,t,n,r,i,a,o,s,c,l){let u=this.pi=(this.pi+1)%this.pn,d=this.pa;d.position.set([e,t,n],u*3),d.aV.set([r,i,a],u*3),d.aB.set([this.uni.uT.value,o,s,c],u*4),d.aK[u]=l,this.pd=!0}onFx(e){let t=()=>Math.random()*2-1,n=Math.random;if(e.k===`boom`){let r=e.size,i=e.ground;this.flash(e.x,e.y+4*r,e.z,r),this.puff(e.x,e.y,e.z,0,0,0,.3,70*r,100*r,4);for(let a=0;a<30;a++)this.puff(e.x+t()*4*r,e.y+t()*4*r,e.z+t()*4*r,t()*38*r,(t()+ +!!i)*34*r,t()*38*r,.7+n()*1.3,5*r,24*r,1);for(let a=0;a<26;a++){let a=n()*6.28,o=(30+n()*80)*Math.sqrt(r);this.puff(e.x,e.y,e.z,Math.cos(a)*o,(i?.3+n():t())*o,Math.sin(a)*o,.7+n()*1.6,1.1,.5,5)}for(let a=0;a<34;a++)this.puff(e.x,e.y,e.z,t()*30*r,(t()+(i?1.4:0))*26*r,t()*30*r,9+n()*14,8*r,60*r,i&&a%2?3:2);if(i)for(let t=0;t<30;t++){let i=t/30*6.28,a=75*r;this.puff(e.x,e.y+1,e.z,Math.cos(i)*a,2+n()*4,Math.sin(i)*a,1.6+n()*2.2,3*r,22*r,3)}i&&r>1.5&&this.burn.push({...e,t:0})}if(e.k===`launch`){let t=this.ter.at(e.x,e.z);this.flash(e.x,t+4,e.z,.8);for(let r=0;r<60;r++){let i=n()*6.28,a=10+n()*34;this.puff(e.x,t+1,e.z,Math.cos(i)*a,3+n()*9,Math.sin(i)*a,6+n()*9,4,26,r%3?3:0)}}if(e.k===`gun`||e.k===`rocket`){let r=e.k===`gun`?this.muzzle(e.n||0):{x:e.x,y:e.y+2,z:e.z};this.flash(r.x,r.y+1,r.z,.6);for(let i=0;i<12;i++)this.puff(r.x,r.y,r.z,e.dx*60*n()+t()*9,e.dy*60*n()+t()*9,e.dz*60*n()+t()*9,.12+n()*.2,1.5,6,1);for(let i=0;i<16;i++)this.puff(r.x,r.y,r.z,e.dx*26*n()+t()*8,e.dy*22*n()+t()*4,e.dz*26*n()+t()*8,3+n()*5,2,13,i%3?0:3);this.how[e.n||0]&&e.k===`gun`&&(this.how[e.n||0].userData.rc=1)}if(e.k===`irshot`){let r=this.pdM.position.y+3;for(let i=0;i<14;i++)this.puff(e.x,r,e.z,t()*8,t()*4,t()*8,2+n()*3,1,7,0)}if(e.k===`spark`)for(let r=0;r<5;r++)this.puff(e.x+t()*2,e.y+t(),e.z+t()*2,t()*40,t()*40,t()*40,.2+n()*.3,1,2,r?5:1);if(e.k===`smokeshell`)for(let r=0;r<40;r++)this.puff(e.x+t()*14,e.y+1,e.z+t()*14,t()*16,3+n()*5,t()*16,14+n()*18,7,60,0);e.k===`kill`&&e.vx!=null&&this.breakUp(e)}flash(e,t,n,r){this.fl={x:e,y:t,z:n,s:Math.min(2.4,r),t:0}}muzzle(e){let t=this.how[e],n=new B(0,.08,-6.4);return t.updateMatrixWorld(!0),t.userData.b.localToWorld(n)}breakUp(e){let t=this.wm||=T2(3816767,.7,.4);for(let n=0;n<9;n++){let r=n<2,i=r?e4(3,1.2,3.4,1.4,.2,t):new G(new nl(.4+Math.random()*1.6,.12+Math.random()*.4,.6+Math.random()*2.2),t),a=()=>(Math.random()-.5)*2;i.position.set(e.x,e.y,e.z),this.patch(i),this.scene.add(i),this.wreck.push({o:i,vx:e.vx*(.5+Math.random()*.4)+a()*32,vy:e.vy*.7+a()*26+8,vz:e.vz*(.5+Math.random()*.4)+a()*32,sx:a()*7,sy:a()*5,sz:a()*7,d:r?.35:.12,t:0,sm:n<5})}}update(e,t){let n=e.trk;this.uni.uT.value=e.t,this.radar.rotation.y=-n.az,this.rEl.rotation.x=n.el,this.sr.rotation.y=-e.srchAz,this.launchers.forEach((r,i)=>{let a=e.rails[i].st,o=e.sw.sync&&e.bus>.9&&a!==`LOADING`,s=o?-n.az:0,c=o?Math.max(.19,Math.min(1.13,n.el+.087)):.12,l=((s-r.t.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;r.t.rotation.y+=Math.max(-.5*t,Math.min(.5*t,l)),r.e.rotation.x+=Math.max(-.3*t,Math.min(.3*t,c-r.e.rotation.x)),r.m.visible=a!==`EMPTY`&&a!==`LOADING`}),this.extra(e,t);let r=new Set;for(let n of[...e.air,...e.msl,...e.xm,...e.art?e.art.shells:[]]){r.add(n.id);let e=this.objs.get(n.id);e||(e=n.T?r4(n.type):n.sh?S2(n.kind===`rkt`?`rkt`:`shell`):n.kind?S2(n.kind):i4(),e.traverse(e=>{e.castShadow=!1,e.material&&e.material.emissive&&(e.material=e.material.clone())}),this.patch(e,!!n.T),this.navLights(e,n),this.scene.add(e),this.objs.set(n.id,e),e.userData.last=[n.x,n.y,n.z],e.userData.acc=0),e.position.set(n.x,n.y,n.z);let i=Math.hypot(n.vx,n.vy,n.vz)||1;e.rotation.set(Math.asin(Math.max(-1,Math.min(1,n.vy/i))),-Math.atan2(n.vx,-n.vz),n.T?-(n.bank||0):0);for(let n of e.userData.spin||[])n.rotation.y+=t*24;let a=e.userData.last,o=n.x-a[0],s=n.y-a[1],c=n.z-a[2],l=Math.hypot(o,s,c),u=(t,r)=>{let i=Math.min(40,l/t|0);if(i){for(let e=1;e<=i;e++)r(a[0]+o*e/i,a[1]+s*e/i,a[2]+c*e/i);e.userData.last=[n.x,n.y,n.z]}},d=()=>Math.random()*2-1;if(n.kind||n.sh){let t=e.userData.flame,r=n.kind===`rkt`,i=r?n.age<1.9?2:0:n.burn;if(t.visible=!!i,i){let e=.8+Math.random()*.4;t.scale.set(e,e,e*(i===2?1.4:1));let a=n.kind===`act`?1:r?.7:.35;u(n.kind===`act`?4:5,(e,t,r)=>this.puff(e,t,r,d()*1.6,d()*1.6,d()*1.6,(n.kind===`act`?10:5)*(.7+Math.random()*.5),(n.kind===`act`?4.5:2.2)*a,12*a,0))}else e.userData.last=[n.x,n.y,n.z]}else if(n.T)n.falling||n.damaged?u(12,(e,t,r)=>{this.puff(e,t,r,d()*3,d()*3,d()*3,11,3,20,2),n.falling&&this.puff(e,t,r,d()*3,d()*3,d()*3,.8,4,9,1)}):n.type===`arm`?u(10,(e,t,n)=>this.puff(e,t,n,0,0,0,5,1,6,0)):n.y>6500&&n.type!==`arm`?u(28,(e,t,n)=>this.puff(e,t,n,d(),d(),d(),20,2,14,0)):(e.userData.last=[n.x,n.y,n.z],e.userData.flame&&(e.userData.flame.visible=!1));else if(e.userData.boost.visible=n.age<3,n.burn){let t=n.vx/i*6,r=n.vy/i*6,a=n.vz/i*6;u(n.burn===2?3:8,(e,i,o)=>this.puff(e-t,i-r,o-a,d()*2.5,d()*2.5,d()*2.5,n.burn===2?16:9,3,n.burn===2?17:9,0));let o=e.userData.flame,s=(n.burn===2?1.5:.8)*(.85+Math.random()*.3);o.visible=!0,o.scale.set(s,s,n.burn===2?2.4:1.6),o.position.z=n.burn===2?5.2:2}else e.userData.last=[n.x,n.y,n.z],e.userData.flame&&(e.userData.flame.visible=!1)}for(let[e,t]of this.objs)r.has(e)||(this.scene.remove(t),t.traverse(e=>e.geometry?.dispose()),this.objs.delete(e));for(let t of e.chaff)if(t.age<.1&&!t.pf){t.pf=1;for(let e=0;e<8;e++)this.puff(t.x,t.y,t.z,(Math.random()-.5)*20,(Math.random()-.5)*12,(Math.random()-.5)*20,6,1,5,0)}for(let e of this.burn)e.t+=t,e.t<200&&(e.n=(e.n||0)+t)>.22&&(e.n=0,this.puff(e.x+(Math.random()-.5)*14,e.y,e.z+(Math.random()-.5)*14,2,14,1,24,9,75,2),e.t<90&&this.puff(e.x,e.y,e.z,0,8,0,1,e.small?3:9,e.small?5:14,1));if(this.pd){for(let e in this.pa)this.pg.attributes[e].needsUpdate=!0;this.pd=!1}}navLights(e,t){if(!t.T||!this.uni.uNight.value||t.type===`cruise`||t.type===`arm`)return;let n=t.T.side===`H`,r=(t,n,r,i,a)=>{let o=new G(new md(a,8,6),new Co({color:new U(t).multiplyScalar(4)}));o.position.set(n,r,i),e.add(o)},i=t.T.len;n||(r(0xff2010,-i*.4,0,i*.15,.25),r(2162512,i*.4,0,i*.15,.25),r(0xffffff,0,.6,i*.5,.25))}extra(e,t){let n=this.scene,r=e.art,i=this.uni,a=Math.min(t,.1);this.pdM.visible=!e.sys||e.sys.includes(`pd`);{let t=e.pd,n=this.pdM.userData;if(n.top.rotation.y=-t.az,n.el.rotation.x=t.el,n.dish.visible=!this.gunner,n.tb.forEach((e,n)=>e.visible=n<t.tubes),n.br.forEach((n,r)=>n.position.z=t.firing?.12*((e.t*28+r*.5)%1):0),t.firing&&Math.random()<.8){let e=new B((Math.random()<.5?1:-1)*1.5,0,-4);n.el.updateWorldMatrix(!0,!1),n.el.localToWorld(e);let t=this.gunner?.3:1;this.puff(e.x,e.y,e.z,0,0,0,.05,1.6*t,2.4*t,4),(!this.gunner||Math.random()<.25)&&this.puff(e.x,e.y,e.z,Math.random()*2,1,1,2.5*t,.8*t,5*t,0)}}let o=this.tr.geometry.attributes.position.array,s=e.pd.shots,c=0;for(let e=0;e<s.length&&c<this.tn;e+=2){let t=s[e];o.set([t.x,t.y,t.z,t.x-t.vx*.03,t.y-t.vy*.03,t.z-t.vz*.03],c++*6)}this.tr.geometry.setDrawRange(0,c*2),c&&(this.tr.geometry.attributes.position.needsUpdate=!0),this.can.visible=this.pan.visible=!!e.mod,e.mod&&(this.pan.userData.top.rotation.y=-e.mod.face-this.pan.rotation.y,this.can.userData.caps.forEach((t,n)=>t.visible=n>=8-e.mod.can));for(let e of this.how)e.visible=!!r;if(this.rkT.visible=!!r,r){let e=r.pos,t=e.x+`|`+e.z;if(t!==this.artAt){this.artAt=t,this.how.forEach((t,n)=>{let r=e.x+(n%2?1:-1)*3,i=e.z+(n-1.5)*17;t.position.set(r,this.ter.at(r,i),i)});let n=e.x-26,r=e.z+8;this.rkT.position.set(n,this.ter.at(n,r),r)}for(let e of this.how){let t=e.userData;e.rotation.y=-o4,t.top.rotation.y=-r.az+o4,t.el.rotation.x=r.el,t.rc=Math.max(0,(t.rc||0)-a*1.6),t.b.position.z=t.rc**2*1.1}this.rkT.rotation.y=o4;let n=this.rkT.userData;n.top.rotation.y=-r.az-o4,n.el.rotation.x=r.el,n.el.userData.t.forEach((e,t)=>e.visible=t<r.rk)}let l=new Set;if(r)for(let i of r.ground){if(i.t0>e.t)continue;l.add(i.id);let r=this.gnd.get(i.id);r||(r=x2(i.type),this.patch(r),this.castFar(r),n.add(r),this.gnd.set(i.id,r)),r.position.set(i.x,i.y,i.z);let a=this.ter,o=i.hdg,s=Math.sin(o),c=-Math.cos(o),u=Math.atan2(a.at(i.x+s*4,i.z+c*4)-a.at(i.x-s*4,i.z-c*4),8);if(r.rotation.order=`YXZ`,r.rotation.y=-o,r.rotation.x=u,i.type===`gun`&&(r.userData.el.rotation.x=.75),i.dead&&!r.userData.dead){r.userData.dead=1;let e=this.bm||=T2(1381135,.95,.1);this.patch({traverse:t=>t({material:e})}),r.traverse(t=>{t.isMesh&&(t.material=e)}),r.userData.turret&&(r.userData.turret.rotation.set(.2,.8,.3),r.userData.turret.position.set(.7,1.2,.8))}!i.dead&&i.v&&t&&Math.random()<.5&&this.puff(i.x-s*3,i.y+.6,i.z-c*3,(Math.random()-.5)*3,1.5,(Math.random()-.5)*3,3+Math.random()*3,1.5,12,3)}for(let[e,t]of this.gnd)l.has(e)||(n.remove(t),this.gnd.delete(e));for(let n of e.flares)t&&(this.puff(n.x,n.y,n.z,0,0,0,.12,5,5,4),this.puff(n.x,n.y,n.z,0,0,0,4,.8,5,0));let u=r?r.flares:[];for(let n=0;n<3;n++){let r=u[u.length-1-n];if(r){let a=Math.min(1,(45-r.age)/6)*(.9+.1*Math.sin(e.t*23+n));i.uFl.value[n].set(r.x,r.y,r.z,1.5*a),t&&(this.puff(r.x,r.y,r.z,0,0,0,.1,14,14,4),Math.random()<.3&&this.puff(r.x,r.y+4,r.z,0,2,0,8,1.5,12,0))}else i.uFl.value[n].w=0}let d=u[u.length-1];this.pl[0].intensity=d?7e5:0,d&&this.pl[0].position.set(d.x,d.y,d.z);let f=this.fl;if(f){f.t+=t||.016;let e=Math.exp(-f.t*7)*f.s;i.uFl.value[3].set(f.x,f.y,f.z,e*3),this.pl[1].position.set(f.x,f.y,f.z),this.pl[1].intensity=e*35e3,e<.01&&(this.fl=null,i.uFl.value[3].w=0,this.pl[1].intensity=0)}for(let e of this.wreck){e.t+=t;let r=e.o,i=Math.hypot(e.vx,e.vy,e.vz),a=Math.max(0,1-e.d*.02*i*t);if(e.vx*=a,e.vz*=a,e.vy=e.vy*a-9.81*t,r.position.x+=e.vx*t,r.position.y+=e.vy*t,r.position.z+=e.vz*t,r.rotation.x+=e.sx*t,r.rotation.y+=e.sy*t,r.rotation.z+=e.sz*t,e.sm&&t&&(e.q=(e.q||0)+t)>.045&&(e.q=0,this.puff(r.position.x,r.position.y,r.position.z,0,0,0,7,1.6,11,2),e.t<5&&this.puff(r.position.x,r.position.y,r.position.z,0,0,0,.4,2,4,1)),r.position.y<this.ter.at(r.position.x,r.position.z)){e.end=1;for(let e=0;e<6;e++)this.puff(r.position.x,r.position.y,r.position.z,(Math.random()-.5)*14,5,(Math.random()-.5)*14,4,2,14,3);e.sm&&this.burn.push({x:r.position.x,y:r.position.y,z:r.position.z,t:60,small:1}),n.remove(r)}}this.wreck=this.wreck.filter(e=>!e.end),this.burn.length>24&&this.burn.splice(0,this.burn.length-24)}castFar(e){e.traverse(e=>{e.castShadow=!1})}setIR(e){this.uni.uIR.value=e;for(let t of[...this.objs.values(),...this.gnd.values()])t.traverse(t=>{t.material?.emissive&&t.material.emissive.setScalar(e?.85:0)});this.treeMesh.visible=this.grassM.visible=!e}prep(e,t){this.uni.uPx.value=t/Math.tan(e.fov*Math.PI/360)/2;let n=e.fov/50;for(let t of this.lods){let r=t.userData;t.geometry=e.position.distanceTo(r.c)*n<8500?r.a:r.b}}reset(){this.pa.aB.fill(-999),this.pd=!0,this.burn=[];for(let e of[this.objs,this.gnd]){for(let t of e.values())this.scene.remove(t);e.clear()}for(let e of this.wreck)this.scene.remove(e.o);this.wreck=[],this.fl=null,this.artAt=null;for(let e of this.uni.uFl.value)e.w=0;for(let e of this.pl)e.intensity=0}},c4=`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,l4=(e,t)=>{let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new Tc(n);return r.anisotropy=8,{c:n,x:n.getContext(`2d`),t:r}},u4=`float gl=smoothstep(.75,.0,distance(vUv,vec2(.25,.85)))*.011;`,d4=`"DIN Alternate","Helvetica Neue",Arial,sans-serif`,f4=class{constructor(){let e=(e,t,n,r,i)=>{let a=new hs(e,t,n,D,i);return a.magFilter=a.minFilter=r,a.wrapT=rr,a.needsUpdate=!0,a};this.pb=new Uint8Array(l2.rows*l2.bins),this.pt=e(this.pb,l2.bins,l2.rows,o,l),this.pt.unpackAlignment=1,this.tt=new Float32Array(l2.rows).fill(-99),this.ta=e(this.tt,1,l2.rows,Sl,h),this.po=l4(1024,1024);let t=(e,t)=>new wd({uniforms:e,vertexShader:c4,fragmentShader:t,toneMapped:!1});this.ppi=t({d:{value:this.pt},a:{value:this.ta},o:{value:this.po.t},uT:{value:0},uS:{value:1},uAz:{value:0},uB:{value:1},uOn:{value:0}},`uniform sampler2D d,a,o;uniform float uT,uS,uAz,uB,uOn;varying vec2 vUv;void main(){vec2 p=(vUv*2.-1.)*1.04;float r=length(p);float az=atan(p.x,p.y)/6.2831853;az=fract(az+1.);vec3 c=vec3(.006,.014,.008);if(r<1.){float age=uT-texture2D(a,vec2(.5,az)).r;float v=texture2D(d,vec2(r*uS,az)).r;float k=exp(-max(0.,age)*.22);float I=pow(v,1.7)*k*2.1+v*exp(-max(0.,age)*5.)*.6;float da=fract(uAz-az+1.);float sw=exp(-da*900.)*.55+exp(-da*26.)*.07;c+=(mix(vec3(.10,.95,.30),vec3(.75,1.,.70),clamp(I*.8,0.,1.))*I+vec3(.2,1.,.4)*sw)*uB*1.5*uOn;}vec4 q=texture2D(o,vUv);c+=q.rgb*q.a*(.25+.75*uOn)*.8;c*=smoothstep(1.04,.97,r);${u4}c+=gl*vec3(.7,.8,1.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`),this.bs=[0,1].map(n=>{let r=new Uint8Array(u2.cols*u2.bins),i=e(r,u2.cols,u2.bins,o,l);i.unpackAlignment=1,i.wrapT=ul;let a=l4(600,660);return{b:r,t:i,o:a,m:t({d:{value:i},o:{value:a.t},uOn:{value:0}},`uniform sampler2D d,o;uniform float uOn;varying vec2 vUv;void main(){vec2 p=vec2((vUv.x-.12)/.84,(vUv.y-.075)/.86);vec3 c=vec3(.012,.010,.005);if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){float v=texture2D(d,p).r;float bl=texture2D(d,p+vec2(.012,0.)).r+texture2D(d,p-vec2(.012,0.)).r+texture2D(d,p+vec2(0.,.006)).r+texture2D(d,p-vec2(0.,.006)).r;v=v*v*1.2+bl*bl*.03;c+=mix(vec3(1.,.55,.12),vec3(1.,.95,.7),clamp(v,0.,1.))*v*1.3*uOn;}vec4 q=texture2D(o,vUv);c+=q.rgb*q.a*(.25+.75*uOn);vec2 e=abs(vUv*2.-1.);c*=smoothstep(1.,.94,max(e.x,e.y));${u4}c+=gl*vec3(.7,.8,1.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`)}}),this.eg=l4(1e3,720),this.plain=e=>(e.colorSpace=mt,t({o:{value:e}},`uniform sampler2D o;varying vec2 vUv;void main(){vec3 c=texture2D(o,vUv).rgb;${u4}c+=gl*vec3(.7,.8,1.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`)),this.em=this.plain(this.eg.t),this.rt=new tr(960,720,{type:g,samples:4}),this.tvo=l4(960,720),this.gain={value:1},this.mkTV=e=>t({uG:this.gain,d:{value:this.rt.texture},o:{value:e},uOn:{value:0},uT:{value:0},uIR:{value:0}},`uniform sampler2D d,o;uniform float uOn,uT,uIR,uG;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.99,78.23))+uT*3.1)*43758.5);}void main(){vec2 u=vUv;u.x+=(h(vec2(floor(u.y*300.),1.))-.5)*.0012;vec3 s=texture2D(d,u).rgb;float l=dot(s,vec3(.3,.55,.15));l=uIR>.5?l*1.5:l*1.15*uG;l=pow(l/(l+.9)*1.5,1.45);vec3 c=vec3(l)*vec3(.88,1.,.94);c+=(h(floor(u*vec2(480.,360.)))-.5)*.06;c*=.96+.04*sin(vUv.y*240.*6.28318);vec2 e=vUv*2.-1.;c*=1.-.35*dot(e,e)*.5;vec4 q=texture2D(o,vUv);c=mix(c,q.rgb,q.a);c=max(c,0.)*uOn+vec3(.008,.010,.011);${u4}c+=gl*vec3(.7,.8,1.);gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`),this.tv=this.mkTV(this.tvo.t),this.n=0}update(e){let t=e.sw;e.trk;let n=+(e.bus>.9);this.n++;for(let t=0;t<this.pb.length;t++)this.pb[t]=e.ppi[t]*255;this.pt.needsUpdate=!0,this.tt.set(e.ppiT),this.ta.needsUpdate=!0;let r=this.ppi.uniforms;r.uT.value=e.t,r.uS.value=hv[t.scale]/60,r.uAz.value=e.srchAz/(2*Math.PI),r.uB.value=.3+t.ppiBright*1.2,r.uOn.value=n*e.srchWarm;let i=n*e.trkWarm;[e.azS,e.elS].forEach((e,t)=>{let n=this.bs[t];for(let t=0;t<n.b.length;t++)n.b[t]=e[t]*255;n.t.needsUpdate=!0,n.m.uniforms.uOn.value=i}),this.n%2?this.drawPPI(e):(this.drawB(e,0),this.drawB(e,1)),this.n%3==0&&this.drawPlot(e),this.n%3==1&&this.drawTV(e),this.tv.uniforms.uOn.value=n*t.tv*(e.cmd.fault===`tv`?0:1),this.tv.uniforms.uT.value=e.t%10,this.tv.uniforms.uIR.value=t.tvIr}drawPPI(e){let{c:t,x:n,t:r}=this.po,i=t.width,a=i/2,o=a/1.04,s=hv[e.sw.scale];n.clearRect(0,0,i,i),n.lineWidth=1.6,n.strokeStyle=`rgba(90,255,140,.30)`,n.fillStyle=`rgba(140,255,170,.75)`,n.font=`600 21px ${d4}`,n.textAlign=`center`,n.textBaseline=`middle`;for(let e=1;e<=4;e++)n.beginPath(),n.arc(a,a,o*e/4-(e===4),0,7),n.stroke(),e<4&&n.fillText(s*e/4,a+18,a-o*e/4+14);for(let e=0;e<360;e+=10){let t=e*Math.PI/180,r=e%30==0,i=r?o*.945:o*.972;n.beginPath(),n.moveTo(a+Math.sin(t)*i,a-Math.cos(t)*i),n.lineTo(a+Math.sin(t)*o,a-Math.cos(t)*o),n.stroke(),r&&n.fillText(String(e).padStart(3,`0`),a+Math.sin(t)*o*.905,a-Math.cos(t)*o*.905)}let c=(e,t)=>[a+Math.sin(e)*t/(s*1e3)*o,a-Math.cos(e)*t/(s*1e3)*o],l=e.trk;if(e.trkReady&&(n.strokeStyle=`rgba(255,190,90,.75)`,n.setLineDash([9,9]),n.beginPath(),n.moveTo(a,a),n.lineTo(...c(l.az,s*1e3)),n.stroke(),n.setLineDash([]),l.r<s*1e3)){let[e,t]=c(l.az,l.r);n.beginPath(),n.arc(e,t,7,0,7),n.stroke()}if(l.locked&&l.r<s*1e3){let[e,t]=c(l.az,l.r);n.strokeStyle=`rgba(120,255,150,1)`,n.lineWidth=3,n.strokeRect(e-17,t-17,34,34),n.font=`700 22px ${d4}`,n.fillStyle=`rgba(150,255,175,1)`,n.fillText(`LOCK`,e,t+34)}if(e.cur.r<=s*1e3&&!l.locked){let[t,r]=c(e.cur.az,e.cur.r);n.strokeStyle=`rgba(230,255,235,.95)`,n.lineWidth=2.4;for(let[e,i]of[[1,0],[-1,0],[0,1],[0,-1]])n.beginPath(),n.moveTo(t+e*13,r+i*13),n.lineTo(t+e*27,r+i*27),n.stroke()}let u=e.hint;if(u&&e.air.includes(u)&&e.t){let t=e.polar(u);if(t.r<s*1e3){let[r,i]=c(t.az,t.r);n.strokeStyle=`rgba(255,190,80,.95)`,n.lineWidth=3.5,n.beginPath(),n.arc(r,i,26+5*Math.sin(e.t*5),0,7),n.stroke()}}let d=e.radio?.mark;if(d&&e.t-d.t<40&&d.r<s*1e3){let[t,r]=c(d.az,d.r);n.strokeStyle=n.fillStyle=`rgba(255,215,120,${Math.min(1,(40-e.t+d.t)/12)})`,n.lineWidth=3,n.beginPath(),n.moveTo(t,r-15),n.lineTo(t+14,r+10),n.lineTo(t-14,r+10),n.closePath(),n.stroke(),n.font=`700 20px ${d4}`,n.fillText(`SPOTTED`,t,r+28)}let f=e.iff;if(e.t-f.t<9&&f.r<s*1e3){let[e,t]=c(f.az,f.r);if(n.font=`700 24px ${d4}`,n.fillStyle=f.res===`NO REPLY`?`rgba(255,130,90,1)`:`rgba(150,230,255,1)`,n.fillText(f.res,e,t-44),f.res!==`NO REPLY`){n.strokeStyle=n.fillStyle,n.lineWidth=3;for(let r of[12,20])n.beginPath(),n.arc(e,t,r+14,.3,2.84),n.stroke()}}r.needsUpdate=!0}drawB(e,t){let{c:n,x:r,t:i}=this.bs[t].o,a=n.width,o=n.height,s=e.trk,c=e=>(.12+e*.84)*a,l=e=>o-(.075+e*.86)*o,u=gv[e.sw.trkScale];r.clearRect(0,0,a,o),r.font=`600 21px ${d4}`,r.lineWidth=1.4,r.textBaseline=`middle`,r.strokeStyle=`rgba(255,190,110,.24)`,r.fillStyle=`rgba(255,205,140,.8)`;for(let e=0;e<=6;e++)r.beginPath(),r.moveTo(c(0),l(e/6)),r.lineTo(c(1),l(e/6)),r.stroke(),r.textAlign=`right`,r.fillText(+(u*e/6).toFixed(1),c(0)-9,l(e/6));r.textAlign=`center`;for(let e=0;e<=4;e++){r.beginPath(),r.moveTo(c(e/4),l(0)),r.lineTo(c(e/4),l(1)),r.stroke();let t=e/4*10-5;r.fillText((t>0?`+`:``)+t+`°`,c(e/4)-(e===4?12:0),l(0)+24)}let d=s.r/1e3/u;r.strokeStyle=s.locked?`rgba(150,255,160,.95)`:`rgba(255,240,205,.85)`,r.lineWidth=2.2;let f=l(Math.min(1,d));d<=1&&(r.beginPath(),r.moveTo(c(0),f),r.lineTo(c(.42),f),r.moveTo(c(.58),f),r.lineTo(c(1),f),r.stroke()),r.beginPath(),r.moveTo(c(.5),l(0)),r.lineTo(c(.5),Math.min(l(0),f+32)),r.moveTo(c(.5),Math.max(l(1),f-32)),r.lineTo(c(.5),l(1)),r.stroke(),r.textAlign=`left`,r.fillText(t?`EL ${(s.el*57.296).toFixed(1)}°`:`BRG ${((s.az*57.296+360)%360).toFixed(1)}°`,c(.02),l(1)-20),r.textAlign=`right`,r.fillText(`${(s.r/1e3).toFixed(1)} km`,c(1),l(1)-20),i.needsUpdate=!0}drawPlot(e){let{c:t,x:n,t:r}=this.eg,i=t.width,a=t.height,o=e.trk;if(n.fillStyle=`#080a08`,n.fillRect(0,0,i,a),e.bus<.9){r.needsUpdate=!0;return}let s=e=>80+e/40*(i-110),c=e=>a-66-e/22*(a-150),l=`rgba(255,176,70,`,u=`rgba(120,235,150,`;n.lineWidth=1.5,n.font=`600 23px ${d4}`,n.textBaseline=`middle`,n.strokeStyle=l+`.2)`,n.fillStyle=l+`.8)`;for(let e=0;e<=40;e+=5)n.beginPath(),n.moveTo(s(e),c(0)),n.lineTo(s(e),c(22)),n.stroke(),e%10==0&&(n.textAlign=`center`,n.fillText(e,s(e),a-42));for(let e=0;e<=20;e+=5)n.beginPath(),n.moveTo(s(0),c(e)),n.lineTo(s(40),c(e)),n.stroke(),n.textAlign=`right`,n.fillText(e,s(0)-10,c(e));n.textAlign=`left`,n.fillText(`ALT km`,14,c(22)+2),n.textAlign=`right`,n.fillText(`RANGE km`,i-22,a-15),n.beginPath();let d=mv.rMax/1e3,f=mv.rMin/1e3,p=mv.hMax/1e3;for(let e=Math.asin(p/d);e>0;e-=.05)n.lineTo(s(d*Math.cos(e)),c(d*Math.sin(e)));n.lineTo(s(d),c(.1)),n.lineTo(s(f),c(.1));for(let e=0;e<=1.35;e+=.15)n.lineTo(s(f*Math.cos(e)),c(f*Math.sin(e)));if(n.lineTo(s(p/Math.tan(1.35)),c(p)),n.closePath(),n.fillStyle=u+`.07)`,n.fill(),n.strokeStyle=u+`.7)`,n.lineWidth=2.5,n.stroke(),n.fillStyle=l+`.95)`,o.locked){let t=o.r*Math.cos(o.el)/1e3,r=o.alt/1e3,a=e.predict();if(a){let e=s(Math.min(40,a.h/1e3)),o=c(a.y/1e3);n.strokeStyle=(a.ok?u:`rgba(255,90,60,`)+`.95)`,n.setLineDash([8,8]),n.beginPath(),n.moveTo(s(Math.min(40,t)),c(r)),n.lineTo(e,o),n.stroke(),n.setLineDash([]),n.beginPath(),n.arc(e,o,11,0,7),n.moveTo(e-18,o),n.lineTo(e+18,o),n.moveTo(e,o-18),n.lineTo(e,o+18),n.stroke(),n.fillStyle=a.ok?u+`1)`:`rgba(255,110,80,1)`,n.textAlign=`right`,n.font=`700 28px ${d4}`,n.fillText(a.ok?`IN ZONE  ${a.t.toFixed(0)} s`:`OUT OF ZONE`,i-24,34)}t<40&&(n.fillStyle=l+`1)`,n.save(),n.translate(s(t),c(r)),n.rotate(.785),n.fillRect(-9,-9,18,18),n.restore())}for(let t of e.msl){let r=e.polar(t);r.h>4e4||(n.fillStyle=t.lost?`rgba(255,90,60,1)`:`rgba(200,240,255,1)`,n.beginPath(),n.arc(s(r.h/1e3),c((t.y-e.site.y)/1e3),6,0,7),n.fill(),n.font=`600 20px ${d4}`,n.textAlign=`left`,n.fillText(t.ch,s(r.h/1e3)+11,c((t.y-e.site.y)/1e3)-11))}n.textAlign=`left`,n.font=`700 25px ${d4}`,n.fillStyle=l+`1)`,n.fillText(`SPARE ${e.spare}`,130,34),n.fillStyle=e.base>60?u+`1)`:`rgba(255,110,80,1)`,n.fillText(`BASE ${Math.round(e.base)}%`,290,34),r.needsUpdate=!0}drawTV(e){let{c:t,x:n,t:r}=this.tvo,i=t.width,a=t.height,o=e.trk;n.clearRect(0,0,i,a),n.strokeStyle=n.fillStyle=`rgb(232,240,232)`,n.lineWidth=3;let s=o.locked?46:74,c=o.locked?26:40;for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.beginPath(),n.moveTo(i/2+e*s,a/2+t*(s-c)),n.lineTo(i/2+e*s,a/2+t*s),n.lineTo(i/2+e*(s-c),a/2+t*s),n.stroke();n.font=`600 30px ${d4}`,n.fillText(`${[`WIDE`,`MED`,`TELE`][e.sw.tvZoom]}${e.sw.tvIr?`  IR`:``}`,34,56),n.textAlign=`right`;let l=e.t|0;n.fillText(`${String(l/60|0).padStart(2,`0`)}:${String(l%60).padStart(2,`0`)}`,i-34,56),n.fillText(`EL ${(o.el*57.3).toFixed(1)}  AZ ${((o.az*57.3+360)%360).toFixed(1)}`,i-34,a-40),n.textAlign=`left`,o.locked?(n.fillText(`LOCKED`,34,a-82),n.fillText(`${(o.r/1e3).toFixed(1)} km  ${Math.round(o.spd)} m/s`,34,a-40)):o.acq&&n.fillText(o.acq.ph,34,a-40),r.needsUpdate=!0}},p4=class extends mi{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new nl;e.deleteAttribute(`uv`);let t=new Ed({side:1}),n=new Ed,r=new hp(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new G(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new ws(e,n,6),o=new oi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new G(e,m4(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new G(e,m4(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new G(e,m4(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new G(e,m4(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new G(e,m4(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new G(e,m4(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function m4(e){return new tf({color:0,emissive:0xffffff,emissiveIntensity:e})}var h4=1500,g4=`"DIN Alternate","Helvetica Neue",Arial,sans-serif`,_4=Math.PI,v4=(e,t=.5,n=.3,r={})=>new Ed({color:e,roughness:t,metalness:n,...r}),y4=class{constructor(e,t){let n=this.scene=new mi;n.background=new U(329222),n.environment=new mh(e).fromScene(new p4,.06).texture,n.environmentIntensity=.16,this.renderer=e,this.ctl={},this.hits=[],this.dyn=[],this.M={steel:v4(0xb9bdbb,.32,.9),dark:v4(1513754,.55,.3),bake:v4(1841689,.38,.05),red:v4(0xa81d14,.42,.1),cream:v4(0xd8cfb4,.5,.05),rubber:v4(1052945,.9,0),frame:v4(3356986,.5,.5),glass:new ef({color:0xffffff,transparent:!0,opacity:.07,roughness:.06,metalness:0,clearcoat:1})},this.lights(),this.shell(),this.panels(t),this.radioPanel(),this.eye=new B(0,1.42,.4),n.traverse(e=>{e.isMesh&&!e.material.transparent&&!e.material.isShaderMaterial&&!e.userData.flat&&(e.castShadow=e.receiveShadow=!0)})}lights(){let e=this.scene;this.hemi=new Ef(0xcfd8d6,2762274,.35),e.add(this.hemi),this.roof=new pp(0xffd9a6,9,5,1.15,.7,1.6),this.roof.position.set(.25,2.22,.3),this.roof.target.position.set(0,1,-.7),this.roof.castShadow=!0,this.roof.shadow.mapSize.set(2048,2048),this.roof.shadow.camera.near=.2,this.roof.shadow.camera.far=3.5,this.roof.shadow.bias=-4e-4,this.roof.shadow.normalBias=.004,this.roof.shadow.radius=4,e.add(this.roof,this.roof.target),this.glow=[[-.98,1.42,-.32,5111688],[0,1.2,-.5,0xffa040],[.98,1.42,-.32,0xffb050]].map(([t,n,r,i])=>{let a=new hp(i,.12,1.6,1.8);return a.position.set(t,n,r),e.add(a),a}),this.emer=new hp(0xff2a14,0,4,1.6),this.emer.position.set(-.7,2.1,.2),e.add(this.emer)}paint(e,t,n,r=this.base||`#66736d`){let i=document.createElement(`canvas`);i.width=e*h4,i.height=t*h4;let a=i.getContext(`2d`);a.fillStyle=r,a.fillRect(0,0,i.width,i.height);let o=(e,t)=>{for(let n=0;n<e;n++)t(Math.random()*i.width,Math.random()*i.height)};o(5e3,(e,t)=>{a.fillStyle=`rgba(${Math.random()<.5?`0,0,0`:`255,255,255`},${Math.random()*.035})`,a.fillRect(e,t,1+Math.random()*3,1+Math.random()*3)}),o(40,(e,t)=>{let n=a.createRadialGradient(e,t,0,e,t,160);n.addColorStop(0,`rgba(20,16,10,${Math.random()*.1})`),n.addColorStop(1,`rgba(0,0,0,0)`),a.fillStyle=n,a.fillRect(e-160,t-160,320,320)}),o(36,(e,t)=>{a.strokeStyle=`rgba(205,215,208,${.05+Math.random()*.16})`,a.lineWidth=.8,a.beginPath(),a.moveTo(e,t),a.lineTo(e+(Math.random()-.5)*90,t+(Math.random()-.5)*34),a.stroke()});for(let[e,t]of[[a.createLinearGradient(0,0,0,34),[0,0,i.width,34]],[a.createLinearGradient(0,i.height,0,i.height-34),[0,i.height-34,i.width,34]],[a.createLinearGradient(0,0,34,0),[0,0,34,i.height]],[a.createLinearGradient(i.width,0,i.width-34,0),[i.width-34,0,34,i.height]]])e.addColorStop(0,`rgba(0,0,0,.35)`),e.addColorStop(1,`rgba(0,0,0,0)`),a.fillStyle=e,a.fillRect(...t);let s=t=>(t+e/2)*h4,c=e=>(t/2-e)*h4;n({x:a,X:s,Y:c,text:(e,t,n,r=.0125,i=`#eef0e6`,o=`center`,l=600)=>{a.font=`${l} ${r*h4}px ${g4}`,a.fillStyle=i,a.textAlign=o,a.textBaseline=`middle`,a.fillText(e,s(t),c(n))},group:(e,t,n,r,i)=>{a.strokeStyle=`rgba(232,236,224,.62)`,a.lineWidth=2.2,a.font=`700 ${.0135*h4}px ${g4}`;let o=a.measureText(e).width/2+10,l=s(t-r/2),u=s(t+r/2),d=c(n+i/2),f=c(n-i/2),p=s(t);a.beginPath(),a.moveTo(p-o,d),a.lineTo(l+14,d),a.quadraticCurveTo(l,d,l,d+14),a.lineTo(l,f-14),a.quadraticCurveTo(l,f,l+14,f),a.lineTo(u-14,f),a.quadraticCurveTo(u,f,u,f-14),a.lineTo(u,d+14),a.quadraticCurveTo(u,d,u-14,d),a.lineTo(p+o,d),a.stroke(),a.fillStyle=`#eef0e6`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,p,d)}});let l=new Tc(i);return l.colorSpace=mt,l.anisotropy=16,l}panel(e,t,n,r,i=[0,0]){let a=new H;n(a),this.scene.add(a);let o={g:a,w:e,h:t,draws:[]};r(o);let s=this.paint(e,t,e=>o.draws.forEach(t=>t(e))),c;if(i[0]||i[1]){c=new uo;let n=e/2,r=t/2;c.setAttribute(`position`,new W([-n,r,0,n,r,0,-n+i[0],-r,0,n-i[1],-r,0],3)),c.setAttribute(`uv`,new W([0,1,1,1,i[0]/e,0,1-i[1]/e,0],2)),c.setIndex([0,2,1,1,2,3]),c.computeVertexNormals()}else c=new fd(e,t);let l=new G(c,new Ed({map:s,roughness:.52,metalness:.25}));a.add(l),this.hits.push(l);let u=v4(9277837,.4,.8);for(let[n,r]of[[-1,1],[1,1],[-1,-1],[1,-1]]){let o=n<0?i[0]:i[1],s=new G(new al(.0065,.0065,.005,14),u);s.rotation.x=_4/2,s.position.set(n*(e/2-.018-(r<0?o:0)),r*(t/2-.018),.002),a.add(s)}return o}mesh(e,t,n,r,i,a,o=0){let s=new G(t,n);return s.position.set(r,i,a),s.rotation.x=o,e.g.add(s),s}reg(e,t,n,r,i,a,o){let s=new G(new al(a,a,.07,14),this._hm||=new Co({visible:!1}));return s.rotation.x=_4/2,s.position.set(r,i,.035),s.userData={ctl:t,flat:1},e.g.add(s),this.hits.push(s),this.ctl[t]={id:t,kind:n,P:e,x:r,y:i,r:a,hit:s,...o}}toggle(e,t,n,r,i,a=[`OFF`,`ON`],o){e.draws.push(t=>{t.text(i,n,r-.046,.0118),t.text(a[1],n,r+(e.h<.5?.047:.036),.0098,`#d9ddd0`),t.text(a[0],n,r-.032,.0098,`#d9ddd0`)}),this.mesh(e,new al(.0135,.0135,.006,6),this.M.steel,n,r,.003,_4/2),this.mesh(e,new al(.0085,.0098,.012,18),this.M.steel,n,r,.008,_4/2);let s=new H;s.position.set(n,r,.012),e.g.add(s);let c=new G(new al(.0062,.0038,.032,16),this.M.steel);c.position.z=.016,c.rotation.x=_4/2,s.add(c);let l=new G(new md(.0063,14,10),this.M.steel);l.position.z=.032,s.add(l);let u=this.reg(e,t,`toggle`,n,r,.026,{label:i,opt:a}),d=0;return this.dyn.push((e,n)=>{d+=(+!!e.sw[t]-d)*Math.min(1,n*26),s.rotation.x=.48-d*.96}),o&&this.guard(e,u,n,r,.05,.066),u}guard(e,t,n,r,i,a){let o=new H;o.position.set(n,r+a/2,.006),e.g.add(o);let s=v4(0xb3170f,.3,.05),c=(e,t,n,r,i,a)=>{let c=new G(new nl(e,t,n),s);c.position.set(r,i,a),o.add(c)};c(i,a,.003,0,-a/2,.043),c(.003,a,.043,-i/2,-a/2,.021),c(.003,a,.043,i/2,-a/2,.021),c(i,.003,.043,0,-a,.021),t.open=!1;let l=0;this.dyn.push((e,n)=>{l+=(+!!t.open-l)*Math.min(1,n*14),o.rotation.x=-l*1.95})}rotary(e,t,n,r,i,a,o=.021){let s=a.length,c=e=>s===1?0:(e/(s-1)-.5)*(s>3?2.6:2);e.draws.push(t=>{t.text(i,n,r-o-.022,.0118),a.forEach((i,a)=>{let s=c(a),l=o+.008,u=o+.023+.009*Math.cos(s)*(e.h<.5);t.x.strokeStyle=`rgba(238,240,230,.8)`,t.x.lineWidth=2,t.x.beginPath(),t.x.moveTo(t.X(n+Math.sin(s)*o*1.05),t.Y(r+Math.cos(s)*o*1.05)),t.x.lineTo(t.X(n+Math.sin(s)*l),t.Y(r+Math.cos(s)*l)),t.x.stroke(),t.text(i,n+Math.sin(s)*(u+(Math.abs(s)>.4?String(i).length*.0022:0)),r+Math.cos(s)*u*.98,.0102,`#d9ddd0`)})});let l=this.knobMesh(e,n,r,o,!0);this.reg(e,t,`rotary`,n,r,o+.012,{label:i,opt:a,n:s});let u=0;this.dyn.push((e,n)=>{u+=(c(e.sw[t])-u)*Math.min(1,n*20),l.rotation.z=-u})}knobMesh(e,t,n,r,i){let a=new H;a.position.set(t,n,0),e.g.add(a);let o=new iu;for(let e=0;e<=72;e++){let t=e/72*2*_4,n=r*(i?.92:.96+.04*Math.cos(t*18));o[e?`lineTo`:`moveTo`](Math.cos(t)*n,Math.sin(t)*n)}let s=new G(new cd(o,{depth:i?.008:.018,bevelEnabled:!0,bevelSize:.0014,bevelThickness:.0014,bevelSegments:2}),this.M.bake);if(s.position.z=.002,a.add(s),i){let e=new G(new nl(r*.5,r*1.9,.016),this.M.bake);e.position.z=.018,a.add(e)}let c=new G(new nl(.0022,r*.75,.001),v4(0xf2eee0,.5,0));return c.position.set(0,r*.52,i?.0268:.0222),a.add(c),a}knob(e,t,n,r,i,a=.019){e.draws.push(e=>{e.text(i,n,r-a-.021,.0118),e.x.strokeStyle=`rgba(238,240,230,.8)`,e.x.lineWidth=2;for(let t=0;t<=10;t++){let i=(t/10-.5)*4.7,o=t%5?.006:.01;e.x.beginPath(),e.x.moveTo(e.X(n+Math.sin(i)*(a+.004)),e.Y(r+Math.cos(i)*(a+.004))),e.x.lineTo(e.X(n+Math.sin(i)*(a+.004+o)),e.Y(r+Math.cos(i)*(a+.004+o))),e.x.stroke()}});let o=this.knobMesh(e,n,r,a);this.reg(e,t,`knob`,n,r,a+.008,{label:i}),this.dyn.push(e=>{o.rotation.z=-(e.sw[t]-.5)*4.7})}button(e,t,n,r,i,a={}){let{r:o=.017,col:s=0xd9cfae,lit:c=null,on:l=0xffb040,guard:u}=a;i&&e.draws.push(e=>e.text(i,n,r-o-.02,.0118)),this.mesh(e,new hd(o+.003,.0035,12,32),this.M.steel,n,r,.003);let d=v4(s,.35,.02,{emissive:l,emissiveIntensity:0}),f=this.mesh(e,new al(o*.93,o,.014,32),d,n,r,.009,_4/2),p=this.reg(e,t,`button`,n,r,o+.008,{label:a.tip||i,down:0});return this.dyn.push((e,t)=>{p.down=Math.max(0,p.down-t*5),f.position.z=.009-Math.min(1,p.down*1.6)*.006,d.emissiveIntensity=e.bus>.9&&c?(this.test?1:c(e))*1.5:0,a.color&&d.emissive.setHex(a.color(e))}),u&&this.guard(e,p,n,r,o*2+.022,o*2+.026),p}lamp(e,t,n,r,i,a,o=.084,s=.036){let c=document.createElement(`canvas`);c.width=252,c.height=108;let l=c.getContext(`2d`);l.fillStyle=`#fff`,l.fillRect(0,0,252,108),l.fillStyle=`#000`,l.textAlign=`center`,l.textBaseline=`middle`;let u=r.split(`|`);l.font=`700 ${u.length>1?36:38}px ${g4}`,u.forEach((e,t)=>l.fillText(e,126,56+(t-(u.length-1)/2)*40,236));let d=new Tc(c);d.colorSpace=mt,d.anisotropy=8;let f=v4(new U(i).lerp(new U(789515),.86).multiplyScalar(.75),.4,0,{map:d,emissive:i,emissiveMap:d,emissiveIntensity:0});this.mesh(e,new nl(o+.008,s+.008,.008),this.M.dark,t,n,.002),this.mesh(e,new fd(o,s),f,t,n,.0068);let p=0;this.dyn.push((e,t)=>{let n=e.bus>.9?this.test?1:+a(e)||0:0;p+=(n-p)*Math.min(1,t*18),f.emissiveIntensity=p*1.6})}gauge(e,t,n,r,i,a,o,s,c=``,l=0){let u=document.createElement(`canvas`);u.width=u.height=384;let d=u.getContext(`2d`),f=e=>(e-.5)*4.3;d.fillStyle=`#e9e2cb`,d.fillRect(0,0,384,384),d.translate(192,192),d.fillStyle=d.strokeStyle=`#191815`,d.textAlign=`center`,d.textBaseline=`middle`;let p=Math.round((a-l)/o);for(let e=0;e<=p*5;e++){let t=f(e/p/5),n=e%5==0;d.lineWidth=n?6:2.5,d.beginPath(),d.moveTo(Math.sin(t)*170,-Math.cos(t)*170),d.lineTo(Math.sin(t)*(n?142:154),-Math.cos(t)*(n?142:154)),d.stroke(),n&&(d.font=`700 36px ${g4}`,d.fillText(l+e/5*o,Math.sin(t)*114,-Math.cos(t)*114))}d.font=`700 31px ${g4}`,d.fillText(i,0,78),d.font=`600 26px ${g4}`,d.fillText(c,0,112);let m=new Tc(u);m.colorSpace=mt,m.anisotropy=8;let h=v4(0xffffff,.7,0,{map:m,emissive:0xffc98a,emissiveMap:m,emissiveIntensity:0});this.mesh(e,new il(r,40),h,t,n,.004),this.mesh(e,new hd(r+.002,.0055,14,48),this.M.dark,t,n,.007);let g=new H;g.position.set(t,n,.0085),e.g.add(g);let _=new G(new nl(.0028,r*.95,.0012),v4(0x9c1710,.5,0));_.position.y=r*.32,g.add(_),this.mesh(e,new al(.0065,.0065,.004,18),this.M.dark,t,n,.01,_4/2),this.mesh(e,new il(r,40),this.M.glass,t,n,.0125);let v=0,y=0;this.dyn.push((e,t)=>{let n=Math.max(-.02,Math.min(1.03,((e.bus>.5?s(e):l)-l)/(a-l)));y+=((n-v)*130-y*17)*Math.min(t,.03),v+=y*Math.min(t,.03),g.rotation.z=-f(v),h.emissiveIntensity=e.bus*.16})}wheel(e,t,n,r,i,a=.068){e.draws.push(e=>{e.text(i,n,r-a-.026,.0145,`#eef0e6`,`center`,700);let o=t.endsWith(`el`),s=t.endsWith(`az`);e.text(o?`▲ UP`:s?`LEFT ◄`:t===`gtm`?`LESS ◄`:`NEAR ◄`,n-a-.034,r+.02,.0098),e.text(o?`▼ DOWN`:s?`► RIGHT`:t===`gtm`?`► MORE`:`► FAR`,n+a+.036,r+.02,.0098)}),this.mesh(e,new al(.026,.032,.022,28),this.M.dark,n,r,.011,_4/2);let o=new H;o.position.set(n,r,.034),e.g.add(o);let s=new G(new hd(a,.0085,16,56),this.M.bake);o.add(s);for(let e=0;e<3;e++){let t=new G(new nl(.011,a,.006),this.M.steel);t.position.set(Math.sin(e*2.094)*a/2,Math.cos(e*2.094)*a/2,-.002),t.rotation.z=-e*2.094,o.add(t)}let c=new G(new al(.015,.017,.015,24),this.M.steel);c.rotation.x=_4/2,o.add(c);let l=new G(new rl(.0095,.022,6,16),this.M.bake);l.rotation.x=_4/2,l.position.set(0,a,.026),o.add(l),this.reg(e,`w_`+t,`wheel`,n,r,a+.012,{label:i,ax:t}),this.dyn.push(e=>{let n=e.trk,r=e.art;o.rotation.z=t[0]===`g`?r?t===`gaz`?-r.az*30:t===`gel`?r.el*30:-r.fuze*1.2:0:t===`az`?-n.az*14:t===`el`?n.el*14:-n.r/900})}screen(e,t,n,r,i,a,o,s,c){o&&e.draws.push(e=>e.text(o,t,n+i/2+.024,.0145,`#eef0e6`,`center`,700));let l=s?new il(r/2,72):new fd(r,i),u=this.mesh(e,l,a,t,n,.005);if(s){this.mesh(e,new hd(r/2+.006,.012,18,90),this.M.dark,t,n,.008);for(let i=0;i<8;i++){let a=i*_4/4+.39;this.mesh(e,new al(.0055,.0055,.008,12),this.M.steel,t+Math.cos(a)*(r/2+.021),n+Math.sin(a)*(r/2+.021),.004,_4/2)}}else for(let[a,o,s,c]of[[r+.034,.017,0,i/2+.0085],[r+.034,.017,0,-i/2-.0085],[.017,i,r/2+.0085,0],[.017,i,-r/2-.0085,0]])this.mesh(e,new nl(a,o,.02),this.M.dark,t+s,n+c,.008);return c&&(u.userData.ctl=c,this.hits.push(u),this.ctl[c]={id:c,kind:`screen`,P:e,x:t,y:n,r:r/2,hit:u,label:o}),u}readout(e,t,n,r,i,a,o){e.draws.push(e=>e.text(a,t,n+i/2+.016,.0112));let s=document.createElement(`canvas`);s.width=320,s.height=Math.round(320*i/r);let c=s.getContext(`2d`),l=new Tc(s);l.colorSpace=mt,this.mesh(e,new nl(r+.012,i+.012,.01),this.M.dark,t,n,.002),this.mesh(e,new fd(r,i),new Co({map:l,toneMapped:!1}),t,n,.0078).userData.flat=1;let u;this.dyn.push(e=>{let t=e.bus>.9?o(e):``;t!==u&&(u=t,c.fillStyle=`#0b0806`,c.fillRect(0,0,s.width,s.height),c.font=`600 ${s.height*.68}px "Menlo",monospace`,c.textAlign=`center`,c.textBaseline=`middle`,c.shadowColor=`#ff5a14`,c.shadowBlur=14,c.fillStyle=`#ff9a4a`,c.fillText(t,s.width/2,s.height/2+3,300),c.shadowBlur=0,l.needsUpdate=!0)})}panels(e){let t=-_4/2+.36,n=e=>e.t*3%1<.55,r=(e,t)=>{t?(e.rotation.y=-t*.74,e.position.set(t*(.575+Math.cos(.74)*.96/2),0,-.76+Math.sin(.74)*.96/2)):e.position.z=-.76},i=e=>t=>{r(t,e),t.position.y=1.34},a=e=>n=>{r(n,e);let i=.18*Math.sin(-t);n.rotation.order=`YXZ`,n.rotation.x=t,n.position.x+=-e*Math.sin(.74)*i,n.position.z+=Math.cos(e*.74)*i,n.position.y=.938-.18*Math.cos(t)};this.pC=this.panel(1.15,.8,i(0),t=>{this.screen(t,0,.2,.372,.279,e.tv,``,!1,`tvs`),this.screen(t,-.172,-.215,.31,.33,e.bs[0].m,`BEARING / RANGE`,!1,`azs`),this.screen(t,.172,-.215,.31,.33,e.bs[1].m,`ELEVATION / RANGE`,!1,`els`),t.draws.push(e=>{e.text(`TRACKING STATION`,0,.372,.017,`#eef0e6`,`center`,700)}),[[`VOLTS`,30,5,e=>e.bus*27.4+Math.sin(e.t*3)*.08,`V`],[`SIGNAL`,10,2,e=>e.trk.sig*10,``],[`JAMMING`,50,10,e=>e.trk.jam,`dB`],[`ELEVATION`,80,20,e=>e.trk.el*57.3,`deg`]].forEach((e,n)=>this.gauge(t,-.478,.292-n*.192,.066,e[0],e[1],e[2],e[3],e[4])),[[`RANGE`,60,10,e=>e.trk.r/1e3,`km`],[`ALTITUDE`,20,5,e=>e.trk.locked||e.radiating?e.trk.alt/1e3:0,`km`],[`SPEED`,1e3,200,e=>e.trk.spd,`m/s`],[`TIME TO HIT`,60,10,e=>{let t=e.msl.find(e=>e.guided&&!e.lost);if(!t)return 0;let n=e.polar(t),r=Math.hypot(t.vx,t.vy,t.vz);return Math.max(0,(e.trk.r-n.r)/Math.max(100,r-e.trk.dr))},`s`]].forEach((e,n)=>this.gauge(t,.478,.292-n*.192,.066,e[0],e[1],e[2],e[3],e[4]));let r=5824624,i=0xff3018,a=0xdfe8ff,o=[[`SEARCH|ON`,r,e=>e.srchOn],[`TRACK|READY`,r,e=>e.trkReady||e.sw.trkPower&&n(e)],[`RADIATING`,0xffa030,e=>e.radiating],[`BRG LOCK`,r,e=>e.sw.autoAz&&e.trk.lost<.4],[`ELEV LOCK`,r,e=>e.sw.autoEl&&e.trk.lost<.4],[`RANGE|LOCK`,r,e=>e.trk.rngLock],[`TARGET|LOCKED`,r,e=>e.trk.locked?e.trk.lost<.4||n(e):e.trk.acq&&n(e)],[`TRACK|LOST`,i,e=>e.trk.locked&&e.trk.lost>.4&&n(e)]],s=[[`IN ZONE`,r,e=>e.zone],[`LAUNCH|READY`,r,e=>!e.whyNoLaunch()],[`CMD LINK`,0xffa030,e=>e.sw.cmdTx&&e.radiating],[`CH 1`,a,e=>e.msl.some(t=>t.ch===1&&(!t.lost||n(e)))],[`CH 2`,a,e=>e.msl.some(t=>t.ch===2&&(!t.lost||n(e)))],[`CH 3`,a,e=>e.msl.some(t=>t.ch===3&&(!t.lost||n(e)))],[`JAMMING`,i,e=>e.trk.jam>9&&n(e)],[`MISSILE|INBOUND`,i,e=>e.armInbound&&n(e)]];o.forEach((e,n)=>this.lamp(t,-.344+n%2*.094,.315-(n/2|0)*.056,...e)),s.forEach((e,n)=>this.lamp(t,.25+n%2*.094,.315-(n/2|0)*.056,...e))}),this.panel(1.15,.36,a(0),e=>{this.rotary(e,`trkTx`,-.5,.105,`TRANSMITTER`,[`OFF`,`DUMMY`,`RADIATE`],.022),this.rotary(e,`chan`,-.385,.105,`CHANNEL`,[`1`,`2`,`3`,`4`],.02),this.knob(e,`trkGain`,-.28,.105,`GAIN`),this.toggle(e,`trkMti`,-.195,.108,`MTI FILTER`),e.draws.push(e=>{e.group(`AUTO TRACK`,-.005,.108,.235,.125)}),this.toggle(e,`autoAz`,-.08,.108,`BEARING`,[`HAND`,`AUTO`]),this.toggle(e,`autoRng`,-.005,.108,`RANGE`,[`HAND`,`AUTO`]),this.toggle(e,`autoEl`,.07,.108,`ELEV`,[`HAND`,`AUTO`]),this.toggle(e,`elScan`,.175,.108,`ELEV SEARCH`),this.rotary(e,`trkScale`,.275,.105,`SCALE km`,[`15`,`30`,`60`],.02),this.rotary(e,`tvZoom`,.395,.105,`TV LENS`,[`WIDE`,`MED`,`TELE`],.02),this.toggle(e,`tv`,.475,.108,`TV`),this.toggle(e,`tvIr`,.53,.108,`HEAT`),this.button(e,`lock`,-.13,-.098,`LOCK ON`,{r:.021,col:5216860,on:4259696,tip:`LOCK ON TARGET AT CURSOR`,lit:e=>e.trk.acq?n(e)?1:.1:+!!e.trk.locked}),this.button(e,`unlock`,.13,-.098,`BREAK LOCK`,{r:.017,col:0x9a3a2c}),this.wheel(e,`az`,-.26,-.055,`BEARING`),this.wheel(e,`r`,0,-.055,`RANGE`),this.wheel(e,`el`,.26,-.055,`ELEVATION`)},[.13,.13]),this.pL=this.panel(.96,.8,i(-1),t=>{this.screen(t,-.02,.075,.54,.54,e.ppi,``,!0,`ppi`),t.draws.push(e=>{e.text(`SEARCH STATION`,-.02,.375,.017,`#eef0e6`,`center`,700),e.group(`CURSOR`,.378,.185,.165,.3),e.group(`DISPLAY`,-.262,-.312,.37,.135),e.group(`SEARCH RADAR`,.175,-.312,.44,.135)}),this.readout(t,.378,.262,.125,.04,`BEARING`,e=>String(Math.round((e.cur.az*57.296+360)%360)).padStart(3,`0`)),this.readout(t,.378,.175,.125,.04,`RANGE km`,e=>(e.cur.r/1e3).toFixed(1)),this.readout(t,.378,.088,.125,.04,`IFF REPLY`,e=>e.t-e.iff.t<12?e.iff.res:`- - -`),this.button(t,`iff`,.378,-.02,`IFF CHALLENGE`,{r:.021,col:0xcfd8dc,lit:e=>+(e.t-e.iff.t<1.2),on:8440063}),this.button(t,`slew`,.378,-.125,`SLEW TRACKER`,{r:.021,col:0xd8b24a,lit:e=>+!!e.trk.slew,on:0xffb040,tip:`SLEW TRACKER TO CURSOR`}),this.button(t,`ack`,-.402,.29,`ALARM ACK`,{r:.017,col:0xb8483a,lit:e=>this.alarm&&n(e)?1:0,on:0xff3018}),this.button(t,`ltest`,-.402,.195,`LAMP TEST`,{r:.014}),this.rotary(t,`scale`,-.39,-.305,`SCALE km`,[`20`,`40`,`60`],.021),this.knob(t,`ppiBright`,-.265,-.305,`BRIGHTNESS`),this.knob(t,`srchGain`,-.145,-.305,`GAIN`),this.toggle(t,`srchTx`,.02,-.302,`TRANSMIT`),this.rotary(t,`rpm`,.15,-.305,`ANTENNA rpm`,[`0`,`6`,`12`],.021),this.toggle(t,`srchMti`,.28,-.302,`MTI FILTER`)}),this.panel(.96,.36,a(-1),e=>{e.draws.push(e=>{e.group(`POWER`,-.23,.06,.36,.15),e.text(`DESIGNATE: CLICK A CONTACT ON THE SCOPE`,.2,.1,.0118),e.text(`CHALLENGE BEFORE YOU ENGAGE`,.2,.075,.0118),e.x.fillStyle=`rgba(12,14,13,.85)`}),this.toggle(e,`power`,-.35,.068,`MAIN POWER`),this.toggle(e,`trkPower`,-.235,.068,`TRACKER POWER`),this.knob(e,`light`,-.115,.062,`CABIN LIGHT`),this.pad(e,.13,-.06)},[0,.13]),this.pR=this.panel(.96,.8,i(1),t=>{t.draws.push(e=>{e.text(`LAUNCH CONTROL`,0,.375,.017,`#eef0e6`,`center`,700),e.group(`RAILS`,0,-.118,.88,.13),e.group(`GUIDANCE`,-.265,-.305,.36,.145),e.group(`MISSILE`,.19,-.305,.5,.145)}),this.screen(t,-0,.165,.53,.382,e.em,``,!1,`plot`);for(let e=0;e<6;e++){let r=-.35+e*.14;this.button(t,`rail`+e,r,-.108,`RAIL `+(e+1),{r:.021,col:0xcfc8b2,tip:`RAIL ${e+1}`,lit:t=>{let r=t.rails[e].st;return r===`READY`?1:r===`WARMING`||r===`LOADING`?n(t)?.9:.1:0},color:t=>t.rails[e].st===`READY`?5300336:t.rails[e].st===`LOADING`?6332671:0xffa030});let i=v4(2236962,.4,0,{emissive:0xfff0d0,emissiveIntensity:0});this.mesh(t,new md(.0065,14,10),i,r+.037,-.108,.003),this.dyn.push(t=>i.emissiveIntensity=t.bus>.9&&t.sel===e?2.2:0)}this.lamp(t,-.375,.27,`HOSTILE|KILL`,5824624,e=>e.air.some(e=>e.falling&&e.T.side===`H`),.1,.042),this.lamp(t,-.375,.205,`BASE|UNDER FIRE`,0xff3018,e=>e.base<100&&e.base<(this.b0??100)+1&&e.t-(e.hitT||-99)<8&&n(e),.1,.042),this.lamp(t,-.375,.14,`GROUND|CLUTTER`,0xffa030,e=>e.radiating&&e.trk.el<.035&&!e.sw.trkMti,.1,.042),this.lamp(t,.375,.27,`RAIL|READY`,5824624,e=>e.rails[e.sel].st===`READY`,.1,.042),this.lamp(t,.375,.205,`CIRCUIT|ARMED`,0xff3018,e=>e.sw.arm,.1,.042),this.lamp(t,.375,.14,`LAUNCHERS|SYNCED`,5824624,e=>e.sw.sync,.1,.042),this.readout(t,.375,.055,.1,.036,`MISSION TIME`,e=>`${String(e.t/60|0).padStart(2,`0`)}:${String((e.t|0)%60).padStart(2,`0`)}`),this.readout(t,-.375,.055,.1,.036,`KILLS`,e=>String(e.stats.kills).padStart(2,`0`)),this.rotary(t,`guid`,-.36,-.3,`METHOD`,[`3-POINT`,`LEAD`],.021),this.rotary(t,`fuse`,-.19,-.3,`FUZE`,[`RADIO`,`LOW`,`HAND`],.021),this.toggle(t,`sync`,-.015,-.295,`LAUNCHER SYNC`),this.toggle(t,`cmdTx`,.1,-.295,`COMMAND LINK`),this.button(t,`prep`,.215,-.292,`WARM UP`,{r:.019,col:0xd8b24a,lit:e=>+(e.rails[e.sel].st===`WARMING`)}),this.button(t,`reload`,.335,-.292,`RELOAD`,{r:.019,col:8230584,lit:e=>+(e.rails[e.sel].st===`LOADING`),on:6332671})}),this.panel(.96,.36,a(1),e=>{e.draws.push(e=>{e.group(`FIRE CONTROL`,.03,.03,.6,.22);let t=e.x;t.save(),t.beginPath(),t.rect(e.X(-.055),e.Y(.103),.17*h4,.148*h4),t.clip();for(let n=-10;n<30;n++){t.fillStyle=n%2?`#c9a21c`:`#1c1c1a`,t.beginPath();let r=e.X(-.055)+n*26,i=e.Y(.103),a=.148*h4;t.moveTo(r,i),t.lineTo(r+26,i),t.lineTo(r+26-a*.6,i+a),t.lineTo(r-a*.6,i+a),t.fill()}t.restore(),t.fillStyle=`#59655f`,t.fillRect(e.X(-.041),e.Y(.089),.142*h4,.12*h4)}),this.toggle(e,`arm`,-.17,.045,`LAUNCH CIRCUIT`,[`SAFE`,`ARM`],!0),this.button(e,`launch`,.03,.035,`LAUNCH`,{r:.03,col:0xc01a10,lit:e=>!e.whyNoLaunch()&&e.zone?1:0,on:0xff2010,guard:!0}),this.button(e,`detonate`,.23,.045,`DETONATE`,{r:.022,col:0x992218,lit:e=>e.sw.fuse===2&&e.msl.length?1:0,on:0xff3018})},[.13,0])}radioPanel(){this.pX=this.panel(1.15,.27,e=>{e.position.set(0,1.935,-.8),e.rotation.x=.16},e=>{e.draws.push(e=>{e.group(`RADIO`,-.115,0,.87,.225),e.group(`TELEPHONE`,.445,0,.21,.225);let t=e.x;t.fillStyle=`#101211`;for(let n=-4;n<=4;n++)for(let r=-4;r<=4;r++)n*n+r*r<18&&(t.beginPath(),t.arc(e.X(-.475+n*.0115),e.Y(.005+r*.0115),5.4,0,7),t.fill())}),this.mesh(e,new hd(.057,.004,10,48),this.M.dark,-.475,.005,.003),this.gauge(e,-.345,.005,.058,`SIGNAL`,10,2,e=>{let t=e.radio,n=Math.sin(e.t*23)*.5+Math.sin(e.t*37)*.3;return t.tx?7.5+n*.3:t.jammed(e)?5.5+n*1.6:t.rx?.net===e.sw.rCh?t.signal(e)*9+n*.5:.6+n*.2});let t=e=>e.t*3%1<.55;[[`RECEIVE`,5824624,e=>e.radio.rx?.net===e.sw.rCh],[`SENDING`,0xffa030,e=>!!e.radio.tx],[`CALLING`,0xdfe8ff,e=>e.radio.call.some(Boolean)&&t(e)]].forEach((t,n)=>this.lamp(e,-.228,.058-n*.05,...t,.08,.034)),this.rotary(e,`rCh`,-.115,.01,`CHANNEL`,[`HQ`,`AIR`,`SPOT`,`CREW`],.025),this.toggle(e,`rBand`,-.005,.01,`BAND`,[`A`,`B`]),this.knob(e,`rVol`,.075,.01,`VOLUME`),this.knob(e,`rSq`,.16,.01,`SQUELCH`),this.button(e,`r_talk`,.258,.012,`TALK`,{r:.026,col:5216860,on:4259696,lit:e=>+!!e.radio.up,tip:`PICK UP THE MICROPHONE`}),this.mesh(e,new nl(.07,.175,.03),this.M.dark,.395,0,.015);let n=new H;n.position.set(.395,0,.05),e.g.add(n);let r=new G(new rl(.0125,.12,8,18),this.M.bake);n.add(r);for(let e of[-1,1]){let t=new G(new al(.026,.023,.024,28),this.M.bake);t.rotation.x=Math.PI/2,t.position.set(0,e*.066,-.004),n.add(t)}let i=0;this.dyn.push((e,t)=>{let r=e.radio.phone;i+=(+(r.off>0)-i)*Math.min(1,t*9),n.position.set(.395,-i*.02,.05+i*.09),n.rotation.z=i*.5+(r.ring?Math.sin(e.t*90)*.02*(e.t*.5%1<.5):0)}),this.lamp(e,.492,.055,`RINGING`,0xff3018,e=>e.radio.phone.ring&&t(e),.078,.036),this.button(e,`r_phone`,.492,-.02,`ANSWER`,{r:.022,col:0xcfd8dc,on:0xff5030,lit:e=>+!!e.radio.phone.ring,tip:`ANSWER THE TELEPHONE`})})}pad(e,t,n,r=[`Find it. Challenge it. Track it.`,`IN ZONE lamp on, then fire.`,`Low flier: MTI on, fuze LOW.`,`Jammed: change channel.`,`Missile inbound: set DUMMY.`,`One friendly shot down = mission over`]){let i=v4(0xd9d2b8,.95,0),a=this.mesh(e,new nl(.2,.13,.006),i,t,n,.004);a.rotation.z=.12;let o=document.createElement(`canvas`);o.width=600,o.height=390;let s=o.getContext(`2d`);s.fillStyle=`#ddd6bd`,s.fillRect(0,0,600,390),s.fillStyle=`#23324f`,s.font=`italic 29px "Bradley Hand","Noteworthy",cursive`,r.forEach((e,t)=>s.fillText(e,28,56+t*56));let c=new Tc(o);c.colorSpace=mt,c.anisotropy=8;let l=this.mesh(e,new fd(.196,.127),v4(0xffffff,.95,0,{map:c}),t,n,.0075);l.rotation.z=.12}shell(){let e=this.scene,t=v4(5858398,.7,.2),n=v4(4870990,.65,.3),r=v4(1908510,.9,.2),i=(t,n,r,i,a,o,s,c=0)=>{let l=new G(new nl(t,n,r),s);return l.position.set(i,a,o),l.rotation.y=c,e.add(l),l};i(4,.04,4,0,0,0,r),i(4,.04,4,0,2.36,0,t),i(4,2.4,.04,0,1.2,-1.02,t),i(.04,2.4,4,-1.62,1.2,0,t),i(.04,2.4,4,1.62,1.2,0,t),i(4,2.4,.04,0,1.2,1.7,t);for(let e=-3;e<=3;e++)i(.05,.05,3,e*.5,2.32,0,n);for(let e of[-1,1])for(let t=0;t<4;t++)i(.05,2.4,.05,e*1.59,1.2,-.8+t*.6,n);let a=(t,n,r)=>{let i=new G(new gd(new _l(t.map(e=>new B(...e))),60,n,10),r);e.add(i)},o=this.M.rubber;for(let e=0;e<5;e++)a([[-1.6,2.2-e*.022,-.98+e*.02],[-.8,2.17-e*.03,-.985],[0,2.19-e*.026,-.985],[.8,2.16-e*.03,-.985],[1.6,2.2-e*.022,-.98]],.01+e%2*.004,o);i(1.16,.25,.16,0,1.92,-.91,this.M.frame),i(1.2,.05,.28,0,1.765,-.89,this.M.frame);for(let e of[-1,1])i(.98,.05,.3,e*1.03,1.765,-.55,this.M.frame,-e*.74);i(1.15,.9,.04,0,.42,-.6,n);for(let e of[-1,1])i(.96,.85,.04,e*.98,.42,-.3,n,-e*.74);i(.4,.05,.12,.25,2.32,.3,this.M.frame),this.bulb=new G(new nl(.32,.02,.07),new Co({color:0xffe2b8})),this.bulb.position.set(.25,2.29,.3),this.bulb.userData.flat=1,e.add(this.bulb);let s=new H,c=new G(new hd(.075,.006,10,40,_4),this.M.dark);s.add(c);for(let e of[-1,1]){let t=new G(new al(.034,.036,.03,24),this.M.rubber);t.rotation.z=_4/2,t.position.x=e*.075,s.add(t)}s.position.set(.98,1.83,-.6),s.rotation.y=-.5,e.add(s)}views(){let e=(e,t,n=0,r=0)=>(e.g.updateMatrixWorld(),{p:e.g.localToWorld(new B(n,r+.14,t)),t:e.g.localToWorld(new B(n,r,0))});return[{p:this.eye.clone(),t:new B(0,1.2,-.8)},e(this.pL,1,0,-.06),e(this.pC,1.12,0,-.175),e(this.pR,1,0,-.06),(this.pX.g.updateMatrixWorld(),{p:this.pX.g.localToWorld(new B(0,-.135,.82)),t:this.pX.g.localToWorld(new B(0,-.14,0))})]}update(e,t){let n=e.sw,r=e.bus>.9?1:e.bus*.4,i=n.light;this.roof.intensity=(.25+r*i*8.5)*(e.bus,1),this.hemi.intensity=.05+r*i*.3,this.scene.environmentIntensity=.05+r*i*.2,this.bulb.material.color.setRGB(1,.86,.68).multiplyScalar(.05+r*i*1.5),this.emer.intensity=e.bus<.9?.7:e.armInbound&&e.t*2%1<.5?.9:0,this.glow[0].intensity=.16*r*e.srchWarm,this.glow[1].intensity=.1*r*e.trkWarm,this.glow[2].intensity=.08*r,e.alarmT&&(e.alarmT-=t);for(let n of this.dyn)n(e,t)}},b4=class{start(){if(this.c)return void this.c.resume();let e=this.c=new AudioContext,t=this.master=e.createGain();t.gain.value=.7;let n=e.createDynamicsCompressor();t.connect(n),n.connect(e.destination);let r=(this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate)).getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;this.out=e.createBiquadFilter(),this.out.type=`lowpass`,this.out.frequency.value=650,this.out.connect(t),this.hum=e.createGain(),this.hum.gain.value=0,this.hum.connect(t);for(let[t,n]of[[50,.05],[100,.035],[400,.006],[401.5,.005]]){let r=e.createOscillator(),i=e.createGain();r.frequency.value=t,i.gain.value=n,r.connect(i).connect(this.hum),r.start()}let i=this.nz(null,`bandpass`,420,.5);i.g.gain.value=.05,i.g.connect(this.hum),i.s.start(),this.sweep=e.createGain(),this.sweep.gain.value=0,this.sweep.connect(t);let a=e.createOscillator(),o=e.createGain();a.type=`triangle`,a.frequency.value=74,o.gain.value=.03,a.connect(o).connect(this.sweep),a.start()}nz(e,t,n,r=.7){let i=this.c,a=i.createBufferSource(),o=i.createBiquadFilter(),s=i.createGain();return a.buffer=this.noise,a.loop=!0,o.type=t,o.frequency.value=n,o.Q.value=r,a.connect(o).connect(s),{s:a,b:o,g:s}}hit(e,t,n,r,i,a=this.master,o=0){if(!this.c)return;let s=this.c.currentTime+o,c=this.nz(s,e,t,n);return c.g.gain.setValueAtTime(0,s),c.g.gain.linearRampToValueAtTime(r,s+.002),c.g.gain.exponentialRampToValueAtTime(1e-4,s+i),c.g.connect(a),c.s.start(s,Math.random()*2),c.s.stop(s+i+.05),c}tone(e,t,n,r=`square`,i=0){if(!this.c)return;let a=this.c.currentTime+i,o=this.c.createOscillator(),s=this.c.createGain();o.type=r,o.frequency.value=e,s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(t,a+.008),s.gain.setValueAtTime(t,a+n-.015),s.gain.linearRampToValueAtTime(0,a+n),o.connect(s).connect(this.master),o.start(a),o.stop(a+n+.02)}click(e){e===`toggle`?(this.hit(`bandpass`,2600,1.4,.5,.03),this.hit(`bandpass`,900,2,.35,.05,this.master,.012)):e===`rotary`?(this.hit(`bandpass`,1500,2,.5,.04),this.hit(`lowpass`,420,1,.4,.05)):e===`button`?(this.hit(`bandpass`,1900,1.2,.3,.03),this.hit(`bandpass`,1300,1.2,.2,.03,this.master,.07)):e===`guard`?(this.hit(`bandpass`,3200,1,.3,.05),this.hit(`bandpass`,1100,1,.35,.08,this.master,.06)):e===`wheel`?this.hit(`bandpass`,3100,3,.06,.015):e===`deny`&&this.tone(140,.08,.16)}boom(e,t){this.c&&(this.hit(`lowpass`,150,.6,1.8*e,2.6,this.master,t),this.hit(`lowpass`,480,.5,.5*e,.7,this.out,t))}launch(){if(!this.c)return;let e=this.c.currentTime+.17,t=this.nz(e,`lowpass`,900,.4),n=t.g.gain;n.setValueAtTime(0,e),n.linearRampToValueAtTime(1.5,e+.06),n.setValueAtTime(1.3,e+1.2),n.exponentialRampToValueAtTime(.25,e+3.4),n.exponentialRampToValueAtTime(.001,e+9),t.b.frequency.setValueAtTime(1300,e),t.b.frequency.exponentialRampToValueAtTime(130,e+8),t.g.connect(this.outside?this.master:this.out),t.s.start(e),t.s.stop(e+9.2),this.boom(.5,.17)}fx(e,t){let n=e.x==null?0:Math.hypot(e.x,e.z,e.y==null?0:e.y-t.site.y);e.k===`launch`&&this.launch(),(e.k===`gun`&&!e.n||e.k===`rocket`)&&this.shot(e.k,n),e.k===`gun`&&e.n&&setTimeout(()=>this.shot(`gun`,n),e.n*70),e.k===`irshot`&&this.shot(`rocket`,0),e.k===`loaded`&&(this.hit(`bandpass`,700,2,.5,.12),this.hit(`lowpass`,300,1,.6,.16,this.master,.12)),e.k===`incoming`&&this.whistle(),e.k===`newtrk`&&this.tone(760,.04,.08,`sine`),e.k===`fault`&&(this.hit(`bandpass`,2400,1,.6,.12),this.tone(300,.06,.3)),e.k===`gkill`&&[560,760].forEach((e,t)=>this.tone(e,.05,.12,`sine`,.3+t*.12)),e.k===`boom`&&this.boom(Math.min(1.4,e.size*900/(n+400)),n/340),e.k===`lock`&&(this.tone(880,.07,.09,`sine`),this.tone(1175,.07,.16,`sine`,.1)),e.k===`lost`&&(this.tone(520,.07,.12,`sine`),this.tone(350,.07,.2,`sine`,.13)),e.k===`found`&&this.tone(990,.06,.12,`sine`),e.k===`capture`&&this.tone(1320,.04,.06,`sine`),e.k===`kill`&&[660,880,1100].forEach((e,t)=>this.tone(e,.05,.12,`sine`,.3+t*.12)),e.k===`say`&&e.kind===`radio`&&(this.hit(`bandpass`,1800,.6,.12,.22),this.tone(1e3,.03,.06,`sine`,.22)),e.k===`hitus`&&this.boom(3,0)}update(e,t,n,r){if(!this.c)return;let i=this.c.currentTime;this.hum.gain.setTargetAtTime(r?0:e.bus*.55,i,.3),this.sweep.gain.setTargetAtTime(r?0:e.bus>.9&&e.sw.rpm?.35+.2*Math.sin(e.srchAz):0,i,.15),t&&!r&&(this.al=(this.al||0)-n)<0&&(this.al=.62,this.tone(740,.055,.2),this.tone(590,.055,.2,`square`,.24))}loop(e,t,n,r){let i=this.lp||={};if(!i[e]){let a=this.nz(0,t,n,r);a.g.gain.value=0,a.g.connect(this.master),a.s.start(),i[e]=a}return i[e]}extra(e,t,n){if(!this.c)return;let r=this.c.currentTime;this.loop(`rain`,`highpass`,1400,.3).g.gain.setTargetAtTime(n||e.wx!==`rain`?0:this.outside?.16:.05,r,.4);let i=e.pd;if(i.firing&&!n&&r>(this.gt||0)){this.gt=r+.068;let e=this.outside?.9:.25;this.hit(`lowpass`,900,.8,e,.09),this.hit(`bandpass`,170,1.2,e*1.3,.11)}if(!this.gr){let e=this.c.createOscillator(),t=this.c.createOscillator(),n=this.c.createGain(),r=this.c.createGain();e.type=`sawtooth`,t.frequency.value=23,r.gain.value=60,t.connect(r).connect(e.frequency),n.gain.value=0;let i=this.c.createBiquadFilter();i.type=`bandpass`,i.frequency.value=900,e.connect(i).connect(n).connect(this.master),e.start(),t.start(),this.gr={o:e,g:n}}let a=t===`gun`&&i.weap===`ir`&&i.tubes&&!n?.02+i.seek*.07:0;this.gr.g.gain.setTargetAtTime(a,r,.05),this.gr.o.frequency.setTargetAtTime(330+i.seek*560,r,.06)}shot(e,t){if(!this.c)return;let n=this.outside?1:.55,r=Math.min(1.2,t/340);if(e===`gun`)this.hit(`lowpass`,210,.6,1.7*n,1.3,this.master,r),this.hit(`bandpass`,700,.5,.7*n,.35,this.master,r);else{let e=this.c.currentTime+r,t=this.nz(e,`bandpass`,900,.5);t.g.gain.setValueAtTime(0,e),t.g.gain.linearRampToValueAtTime(.7*n,e+.05),t.g.gain.exponentialRampToValueAtTime(.001,e+2.2),t.b.frequency.setValueAtTime(1500,e),t.b.frequency.exponentialRampToValueAtTime(260,e+2),t.g.connect(this.master),t.s.start(e),t.s.stop(e+2.3)}}whistle(){if(!this.c)return;let e=this.c.currentTime+6.8,t=this.c.createOscillator(),n=this.c.createGain();t.type=`sine`,t.frequency.setValueAtTime(1500,e),t.frequency.exponentialRampToValueAtTime(420,e+2.1),n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(.09,e+1.6),n.gain.linearRampToValueAtTime(0,e+2.15),t.connect(n).connect(this.master),t.start(e),t.stop(e+2.2)}radio(e,t){if(!this.c)return;let n=e.radio,r=e.sw,i=this.c.currentTime,a=r.rVol,o=this.loop(`air`,`bandpass`,1750,.55),s=n.jammed(e),c=!t&&!e.over,l=globalThis.speechSynthesis;this.vol=a;let u=this.radioTalk&&l?.speaking,d=0;c&&!n.tx&&(s?d=.16:r.rSq<.12&&(d=.03),!s&&(n.rx?.net===r.rCh||u)&&(d=Math.max(d,.018+(1-n.signal(e))*.11))),o.g.gain.setTargetAtTime(d*a,i,.03),s&&d?o.b.frequency.setTargetAtTime(1100+900*Math.abs(Math.sin(e.t*5.3)),i,.02):o.b.frequency.setTargetAtTime(1750,i,.05);let f=!!n.tx,p=!!n.rx&&n.rx.net===r.rCh;if(c&&f!==this.wasTx&&(this.hit(`bandpass`,2300,2,.35,.03),f||(this.tone(1250,.035*a+.004,.07,`sine`,.03),this.hit(`bandpass`,1800,.6,.16*a,.16,this.master,.1))),c&&p!==this.wasRx&&this.hit(`bandpass`,1900,.6,.2*a,p?.06:.2),this.wasTx=f,this.wasRx=p,c&&n.phone.ring&&i>(this.rg||0)){this.rg=i+2.6;for(let e=0;e<18;e++)this.tone(e%2?1480:1260,.05,.05,`triangle`,e*.055)}}voice(e,t){let n=globalThis.speechSynthesis;if(!this.speak||!n||![`radio`,`crew`,`bad`,`phone`].includes(t))return;let r=/^(Spotter|Headquarters|Air base|Telephone|Crew)/.exec(e)?.[1];if(n.speaking&&(n.pending||t!==`bad`&&!r))return;this.radioTalk=!!r&&t!==`phone`;let i=new SpeechSynthesisUtterance(e.replace(/^(Spotters?|Headquarters|Air base[^:]*|Crew|Telephone[^:]*): /,``).replace(/\bIFF\b/g,`I F F`));this.vs?.length||(this.vs=n.getVoices().filter(e=>e.lang.startsWith(`en`)&&e.localService)),i.voice=(r===`Air base`?[`Karen`,`Moira`,`Zira`]:r===`Spotter`?[`Rishi`,`Fred`,`Mark`]:t===`radio`||t===`phone`?[`Daniel`,`Alex`,`David`]:[`Samantha`,`Karen`,`Fred`,`Zira`]).map(e=>this.vs.find(t=>t.name.startsWith(e))).find(Boolean)||this.vs[0]||null,i.rate=1.13,i.volume=t===`radio`||r===`Crew`?Math.min(1,.15+(this.vol??.8)):.8,n.speak(i),t!==`bad`&&this.hit(`bandpass`,1900,.7,.1,.14)}quiet(){globalThis.speechSynthesis?.cancel()}},x4={sam:[{t:`Switch on MAIN POWER, on the left desk. Click the switch.`,c:`power`,v:1,d:e=>e.sw.power&&e.bus>.9},{t:`Switch on TRACKER POWER beside it. It needs about 12 seconds to warm up, so start it early.`,c:`trkPower`,v:1,d:e=>e.sw.trkPower},{t:`Start the search radar: switch on TRANSMIT under the big round scope.`,c:`srchTx`,v:1,d:e=>e.sw.srchTx},{t:`Turn ANTENNA rpm to 12. Click the knob, or scroll over it.`,c:`rpm`,v:1,d:e=>e.sw.rpm===2},{t:`The bright patches near the centre are hills. Switch on the MTI FILTER to hide anything that is not moving.`,c:`srchMti`,v:1,d:e=>e.sw.srchMti},{t:`Look for a small bright arc to the east (right side). That is the drone. Click on it to place your cursor.`,c:`ppi`,v:1,d:e=>{let t=e.air.find(e=>!e.falling);if(!t)return!1;let n=e.polar(t);return Math.abs(n.az-e.cur.az)<.07&&Math.abs(n.r-e.cur.r)<2200}},{t:`Challenge it: press IFF CHALLENGE. A friend or an airliner would answer.`,c:`iff`,v:1,d:e=>e.iff.t>0&&e.t-e.iff.t<200},{t:`No reply, so it is hostile. Turn the tracker TRANSMITTER to RADIATE, on the centre desk.`,c:`trkTx`,v:2,d:e=>e.radiating},{t:`Also switch on the tracker MTI FILTER.`,c:`trkMti`,v:2,d:e=>e.sw.trkMti},{t:`Press LOCK ON, between the hand wheels (or press T, or double-click the contact). The tracker swings over, nods up and down to find the height, and locks.`,c:`lock`,v:2,d:e=>e.trk.locked&&e.trk.rngLock&&e.trk.lost<.1},{t:`Locked. The tracker follows by itself now, and the TV camera follows with it. Switch on the TV.`,c:`tv`,v:2,d:e=>e.sw.tv},{t:`On the right panel, press WARM UP. The selected missile needs 9 seconds.`,c:`prep`,v:3,d:e=>e.rails.some(e=>e.st!==`COLD`)},{t:`Switch on LAUNCHER SYNC, so the launchers point where the tracker points.`,c:`sync`,v:3,d:e=>e.sw.sync},{t:`Switch on the COMMAND LINK. It carries steering orders to the missile.`,c:`cmdTx`,v:3,d:e=>e.sw.cmdTx},{t:`Arm the LAUNCH CIRCUIT, right desk. Click once to lift the red cover, and again to throw the switch.`,c:`arm`,v:3,d:e=>e.sw.arm},{t:`Wait for IN ZONE. The green outline on the plot is where a missile can reach, and the dashed line shows the meeting point. Press N to speed up time.`,c:`plot`,v:3,d:e=>e.zone&&!e.whyNoLaunch()},{t:`Fire. Lift the LAUNCH cover and press the button, or press Space.`,c:`launch`,v:3,d:e=>e.stats.fired>0},{t:`Keep the lock until it hits. Watch the missile climb the tracking scopes toward the target, or press V to watch from outside.`,c:null,v:2,d:()=>!1}],gun:[{t:`This is the point defence mount. Move the mouse to aim. An orange arrow at the edge of the screen shows where a drone is: turn toward it.`,d:e=>e.air.some(t=>!t.falling&&e.pd.off(e.pd.rel(t))<.14)},{t:`Put the crosshair near the drone and press T to lock on. The box follows it.`,d:e=>!!e.pd.lock||e.stats.kills>0},{t:`Shells take time to arrive, so you aim ahead of the target. The orange circle shows exactly where. Keep the crosshair on it. Hold the right mouse button to zoom.`,d:e=>e.stats.kills>0||e.pd.lead&&e.pd.lead.r<2600&&Math.hypot(e.pd.lead.az-e.pd.az,e.pd.lead.el-e.pd.el)<.03},{t:`Hold the left mouse button or Space to fire while the crosshair is on the circle. Short bursts stop the gun from overheating.`,d:e=>e.stats.kills>0},{t:`First one down. Now press C to switch to the heat seekers.`,d:e=>e.pd.weap===`ir`||e.stats.kills>1},{t:`Keep the next drone inside the dashed ring. The tone rises when the seeker locks.`,d:e=>e.pd.seek>=1||e.stats.kills>1},{t:`Fire with the left button or Space. The missile steers itself. Tip: jets drop flares, so shoot from behind them, where their engine is hottest.`,d:()=>!1}],mod:[{t:`This is the digital battery. The blue wedge on the map is what the radar can see. Yellow squares are unknown tracks: IFF checks each one by itself. Wait for a red diamond.`,c:null,v:0,d:e=>Object.values(e.mod.trk).some(e=>e.cls===`H`)},{t:`Click a red diamond on the map, or press NEXT TRACK (Tab), until a hostile track is selected.`,c:`m_next`,v:0,d:e=>e.mod.trk[e.mod.sel]?.cls===`H`},{t:`Its details are on the left screen. Now lift the red cover and switch MASTER ARM on.`,c:`mArm`,v:0,d:e=>e.sw.mArm},{t:`The dashed green ring is the missile range. When the ENGAGE button lights, press it (or Space).`,c:`m_engage`,v:0,d:e=>e.stats.fired>0},{t:`You do not have to wait: this battery fights several targets at once. Select the other hostile and engage it too.`,c:`m_next`,v:0,d:e=>e.stats.fired>1},{t:`The missiles turn on their own radar for the last few kilometres. Leave the green square alone: that is an airliner. Tip: in a real raid, TURN RADAR swings the wedge a quarter turn.`,c:null,v:0,d:()=>!1}],art:[{t:`Welcome to the guns. Red diamonds on the map are enemy ground targets. Press NEXT TARGET, or click one on the map. The drone camera on the right looks at it.`,c:`a_next`,v:0,d:e=>!!e.art.point()},{t:`Shells fly in an arc, and the powder charge decides how far they go. Press BEST CHARGE: it picks the charge, works out the angle, and turns the guns for you.`,c:`a_best`,v:0,d:e=>!!e.art.sol},{t:`Look at the left panel. ELEVATION is the angle of the barrel, and FLIGHT TIME is how long the shell takes. Choose the shell on the right panel: HE is right for a first shot.`,c:`aShell`,v:3,d:e=>e.sw.aShell===0&&e.art.laid(e)},{t:`Press LOAD. The crew needs about five seconds.`,c:`a_load`,v:3,d:e=>!!e.art.loaded||e.art.fired>0},{t:`Arm the FIRING CIRCUIT on the right desk. Click once to lift the cover, and again to throw the switch.`,c:`aArm`,v:3,d:e=>e.sw.aArm},{t:`Fire: lift the cover and press the button, or press Space. All four guns shoot together. Watch the drone camera.`,c:`a_fire`,v:3,d:e=>e.art.fired>0},{t:`The wind pushes shells sideways, and COMPUTE does not know the wind. Wait for the spotter to say how far off you were.`,c:null,v:0,d:e=>e.art.marks.length>0},{t:`Press APPLY CORRECTION (or R). It moves the aim by exactly what the spotter reported. If you destroyed the target, press NEXT TARGET and BEST CHARGE instead.`,c:`a_corr`,v:0,d:e=>Math.hypot(e.art.off.x,e.art.off.z)>1||(e.stats.ground||0)>0},{t:`Press LOAD (L), then FIRE (Space). Repeat until the target is destroyed: correct, load, fire.`,c:null,v:0,d:e=>(e.stats.ground||0)>0},{t:`Target destroyed! Do the next one: NEXT TARGET, BEST CHARGE, LOAD, FIRE. Tip: for lorries and guns, AIR shells spread over a wider area. For tanks, use HE.`,c:null,v:0,d:()=>!1}],radio:[{t:`Above the console is the radio, with the field telephone beside it. Press TALK, or the U key, to pick up the microphone.`,c:`r_talk`,v:4,d:e=>e.radio.up},{t:`You are on the headquarters channel. The list shows what you can say. <b>Hold</b> the number beside "Repeat our weapon orders" (or hold the mouse on it) until the bar is full.`,c:null,v:4,d:e=>e.radio.sent.orders},{t:`Sent. People need a few seconds to answer. The needle jumps and RECEIVE lights when they do.`,c:null,v:4,d:e=>e.radio.heard.orders},{t:`Each channel has different people on it. Turn CHANNEL to AIR, the air base (or press I for the next channel).`,c:`rCh`,v:4,d:e=>e.sw.rCh===1},{t:`Now look at the search scope. A contact is coming from the east, and it does not answer IFF. Click the far one to put your cursor on it.`,c:`ppi`,v:1,d:e=>{let t=e.air.find(e=>e.type===`friendly`);if(!t)return!0;let n=e.polar(t);return Math.abs(n.az-e.cur.az)<.07&&Math.abs(n.r-e.cur.r)<2500}},{t:`Hold 1 to ask the air base: is this one of ours?`,c:null,v:1,d:e=>e.radio.sent.ident},{t:`Wait for the answer. Stay on this channel, or you will not hear it.`,c:null,v:1,d:e=>e.radio.heard.ident},{t:`It is ours, with a dead transponder. Without the radio you might have shot it down. Next, turn CHANNEL to SPOT, the spotters in the hills.`,c:`rCh`,v:4,d:e=>e.sw.rCh===2},{t:`Spotters see low aircraft that hide behind ridges from your radar. Ask: what can you see?`,c:null,v:4,d:e=>e.radio.sent.see},{t:`Wait for their report. It also marks the place on your search scope for a while.`,c:null,v:4,d:e=>e.radio.heard.see},{t:`Static! Someone is jamming the radio. Switch BAND to the other side (or press P). Everyone else changes with you.`,c:`rBand`,v:4,d:e=>e.radio.heard.band},{t:`The field telephone will ring in a moment. Press ANSWER, or the O key. Headquarters uses it for warnings, and it cannot be jammed.`,c:`r_phone`,v:4,d:e=>e.radio.heard.phone},{t:`Last one. Turn CHANNEL to CREW. They work the launchers for you.`,c:`rCh`,v:4,d:e=>e.sw.rCh===3},{t:`Tell them to warm up every missile. Tip: SQUELCH cuts background hiss, but set too high it also cuts off weak stations like the spotters.`,c:null,v:4,d:()=>!1}]},S4=e=>x4[e.steps||`sam`],C4=Math.PI,w4=C4/180,T4=5824624,E4=0xffa030,e3=0xff3018,t3=0xdfe8ff,n3=e=>e.t*3%1<.55,r3=e=>`${String(e/60|0).padStart(2,`0`)}:${String((e|0)%60).padStart(2,`0`)}`,i3=-.76,a3=.575,o3=.74,s3=.96,c3=-C4/2+.36,l3=(e,t)=>{t?(e.rotation.y=-t*o3,e.position.set(t*(a3+Math.cos(o3)*s3/2),0,i3+Math.sin(o3)*s3/2)):e.position.z=i3},u3=e=>t=>{l3(t,e),t.position.y=1.34},d3=e=>t=>{l3(t,e);let n=.18*Math.sin(-c3);t.rotation.order=`YXZ`,t.rotation.x=c3,t.position.x+=-e*Math.sin(o3)*n,t.position.z+=Math.cos(e*o3)*n,t.position.y=.938-.18*Math.cos(c3)},f3={H:`#ff6a52`,U:`#ffd25a`,F:`#6fc0ff`,C:`#8fe39a`},p3={H:`HOSTILE`,U:`UNKNOWN`,F:`FRIEND`,C:`CIVIL`},m3=class extends y4{get base(){return`#343c41`}panels(e){this.map=l4(1200,900),this.inf=l4(900,660),this.sta=l4(900,660),this.rows=[],this.syms=[];let t=e=>e.mod?.trk[e.mod.sel];this.pC=this.panel(1.15,.8,u3(0),t=>{this.screen(t,0,0,.96,.72,e.plain(this.map.t),``,!1,`modmap`)}),this.panel(1.15,.36,d3(0),e=>{e.draws.push(e=>{e.group(`TRACK`,-.33,.005,.4,.2),e.group(`FIRE`,.235,.005,.56,.2)}),this.button(e,`m_next`,-.46,.015,`NEXT TRACK`,{r:.024,col:0xcfd8dc}),this.button(e,`m_hostile`,-.33,.015,`DECLARE HOSTILE`,{r:.024,col:0xd8b24a,lit:e=>t(e)?.cls===`U`&&t(e).age>3?.6:0}),this.button(e,`m_face`,-.2,.015,`TURN RADAR`,{r:.024,col:8230584,lit:e=>+(e.mod?.turn>0),on:6332671}),this.toggle(e,`mArm`,.02,.012,`MASTER ARM`,[`SAFE`,`ARM`],!0),this.rotary(e,`mSalvo`,.115,.012,`PER TARGET`,[`1`,`2`],.02),this.button(e,`m_engage`,.23,.015,`ENGAGE`,{r:.032,col:0xc01a10,on:0xff2010,lit:e=>e.mod?.sel&&!e.mod.why(e.mod.sel,e)?1:0}),this.button(e,`m_cease`,.345,.015,`CEASE FIRE`,{r:.022,col:0x992218}),this.toggle(e,`mAuto`,.45,.012,`MODE`,[`MANUAL`,`AUTO`])},[.13,.13]),this.pL=this.panel(s3,.8,u3(-1),n=>{n.draws.push(e=>e.text(`TRACK DETAIL`,0,.375,.017,`#eef0e6`,`center`,700)),this.screen(n,0,.08,.72,.528,e.plain(this.inf.t),``,!1,`modinf`),[[`RADAR|ON`,T4,e=>e.mod&&!(e.mod.turn>0)],[`TURNING`,E4,e=>e.mod?.turn>0&&n3(e)],[`HOSTILE`,e3,e=>t(e)?.cls===`H`],[`IN RANGE`,T4,e=>t(e)&&t(e).r<ny.rMax],[`ARMED`,e3,e=>e.sw.mArm],[`MISSILE|ACTIVE`,t3,e=>e.xm.some(e=>e.active)]].forEach((e,t)=>this.lamp(n,-.3+t*.12,-.29,e[0],e[1],e[2],.1,.046))}),this.panel(s3,.36,d3(-1),e=>{this.knob(e,`light`,-.33,.06,`CABIN LIGHT`),this.rotary(e,`mScale`,-.2,.06,`SCALE km`,[`60`,`30`],.021),this.pad(e,.13,-.02,[`Yellow is unknown. Wait for IFF.`,`Red diamond: hostile.`,`Radar sees one side at a time.`,`Threat behind you? TURN RADAR.`,`Save missiles for bombers.`,`Tab: next.  Space: engage.`])},[0,.13]),this.pR=this.panel(s3,.8,u3(1),t=>{t.draws.push(e=>{e.text(`LAUNCHER`,0,.375,.017,`#eef0e6`,`center`,700),e.group(`CANISTERS`,0,-.27,.82,.13)}),this.screen(t,0,.1,.72,.528,e.plain(this.sta.t),``,!1,`modsta`);for(let e=0;e<8;e++)this.lamp(t,-.35+e*.1,-.265,String(e+1),T4,t=>t.mod&&(e>=8-t.mod.can||t.mod.reT>0&&n3(t)*.3),.076,.05)}),this.panel(s3,.36,d3(1),e=>{this.readout(e,-.2,.06,.16,.046,`MISSION TIME`,e=>r3(e.t)),this.readout(e,.02,.06,.16,.046,`MISSILES`,e=>e.mod?`${e.mod.can} + ${e.mod.spare}`:``),this.readout(e,.24,.06,.16,.046,`ORDERS`,e=>e.cmd.wcs)},[.13,0])}update(e,t){super.update(e,t),e.mod&&(this.n=(this.n||0)+1,this.n%2?this.drawMap(e):this.n%4==0?this.drawInfo(e):this.drawStatus(e))}at(e){let t=e.x*1200,n=(1-e.y)*900,r=null,i=34;for(let e of this.syms){let a=Math.hypot(e.x-t,e.y-n);a<i&&(i=a,r=e.id)}if(!r)for(let e of this.rows)t>900&&Math.abs(n-e.y)<19&&(r=e.id);return r}drawMap(e){let{x:t,t:n}=this.map,r=e.mod,i=414/(e.sw.mScale?30:60)/1e3,a=e=>450+e*i,o=e=>450+e*i;t.fillStyle=`#06131a`,t.fillRect(0,0,1200,900),t.save(),t.beginPath(),t.rect(0,0,900,900),t.clip();let s=r.face-C4/2;t.fillStyle=r.turn>0?`rgba(255,190,80,.06)`:`rgba(80,190,230,.075)`,t.beginPath(),t.moveTo(450,450),t.arc(450,450,1300,s-62*w4,s+62*w4),t.fill(),t.lineWidth=1.4,t.font=`600 19px ${d4}`,t.textBaseline=`middle`,t.textAlign=`left`;for(let e of[10,20,30,40,50,60])t.strokeStyle=`rgba(120,190,210,.22)`,t.beginPath(),t.arc(450,450,e*1e3*i,0,7),t.stroke(),t.fillStyle=`rgba(150,205,220,.7)`,e*1e3*i<440&&t.fillText(e,455,450-e*1e3*i+12);t.strokeStyle=`rgba(110,235,150,.5)`,t.setLineDash([10,9]),t.beginPath(),t.arc(450,450,ny.rMax*i,0,7),t.stroke(),t.setLineDash([]);for(let e=0;e<360;e+=30)t.fillStyle=`rgba(150,205,220,.7)`,t.textAlign=`center`,t.fillText(String(e).padStart(3,`0`),450+Math.sin(e*w4)*432,450-Math.cos(e*w4)*432);let c=e.ter.map.base;t.fillStyle=`#8fb6c8`,t.fillRect(a(c.x)-10,o(c.z)-3,20,6),t.fillText(`BASE`,a(c.x),o(c.z)+17),t.fillRect(445,445,10,10),this.syms=[];let l=Object.entries(r.trk).filter(([,e])=>e.n&&e.q>0).sort((e,t)=>e[1].r-t[1].r);for(let[e,n]of l){let i=a(n.x),s=o(n.z),c=f3[n.cls];this.syms.push({id:+e,x:i,y:s}),t.globalAlpha=n.live?1:.45,t.strokeStyle=t.fillStyle=c,t.lineWidth=2.6,t.beginPath(),t.moveTo(i,s),t.lineTo(a(n.x+n.vx*25),o(n.z+n.vz*25)),t.stroke(),t.beginPath(),n.cls===`H`?(t.moveTo(i,s-13),t.lineTo(i+13,s),t.lineTo(i,s+13),t.lineTo(i-13,s),t.closePath()):n.cls===`F`?t.arc(i,s,11,0,7):t.rect(i-10,s-10,20,20),t.fillStyle=`#06131a`,t.fill(),t.stroke(),t.fillStyle=c,t.textAlign=`left`,t.font=`700 20px ${d4}`,t.fillText(n.n,i+18,s-9),t.font=`600 17px ${d4}`,t.fillText(`${(n.alt/1e3).toFixed(1)} km`,i+18,s+10),+e===r.sel&&(t.strokeStyle=`#fff`,t.lineWidth=2,t.strokeRect(i-22,s-22,44,44)),t.globalAlpha=1}for(let n of e.xm)if(n.kind===`act`){let e=a(n.x),i=o(n.z),s=r.trk[n.tgt];t.strokeStyle=`rgba(255,255,255,.35)`,t.lineWidth=1.4,s&&(t.beginPath(),t.moveTo(e,i),t.lineTo(a(s.x),o(s.z)),t.stroke()),t.fillStyle=n.active?`#ffffff`:`#9fdcf2`,t.beginPath(),t.arc(e,i,5.5,0,7),t.fill()}t.restore(),t.fillStyle=`#0a1c25`,t.fillRect(900,0,300,900),t.fillStyle=`#dcebf0`,t.font=`700 23px ${d4}`,t.textAlign=`left`,t.fillText(`TRACKS`,918,32),t.font=`600 17px ${d4}`,t.fillStyle=`#8fb0bc`,t.fillText(`No.`,918,66),t.fillText(`Type`,966,66),t.textAlign=`right`,t.fillText(`km`,1118,66),t.fillText(`m/s`,1184,66),this.rows=[],l.slice(0,20).forEach(([n,i],a)=>{let o=100+a*39;this.rows.push({id:+n,y:o}),+n===r.sel&&(t.fillStyle=`#17394a`,t.fillRect(904,o-19,292,38)),t.fillStyle=f3[i.cls],t.font=`700 20px ${d4}`,t.textAlign=`left`,t.fillText(i.n,918,o),t.font=`600 18px ${d4}`,t.fillText(p3[i.cls],966,o),t.textAlign=`right`,t.fillText((i.r/1e3).toFixed(1),1118,o),t.fillText(Math.round(i.v),1184,o),e.xm.some(e=>e.tgt===+n)&&(t.fillStyle=`#fff`,t.beginPath(),t.arc(908,o,4,0,7),t.fill())}),l.length||(t.fillStyle=`#8fb0bc`,t.fillText(`No tracks in this sector`,1184,110)),n.needsUpdate=!0}drawInfo(e){let{x:t,t:n}=this.inf,r=e.mod,i=r.trk[r.sel];if(t.fillStyle=`#06131a`,t.fillRect(0,0,900,660),t.textBaseline=`middle`,t.textAlign=`left`,!i){t.font=`600 34px ${d4}`,t.fillStyle=`#8fb0bc`,t.fillText(`Click a track on the map`,50,80),n.needsUpdate=!0;return}t.fillStyle=f3[i.cls],t.font=`700 54px ${d4}`,t.fillText(`Track ${i.n}`,50,70),t.font=`700 38px ${d4}`,t.textAlign=`right`,t.fillText(p3[i.cls],850,70);let a=i.v>480?`Very fast jet`:i.v<100?`Helicopter`:i.alt<700?`Low flier`:`Jet or bomber`;[[`Bearing`,(e=>String(Math.round((e/w4+360)%360)%360).padStart(3,`0`))(i.az)+`°`],[`Range`,(i.r/1e3).toFixed(1)+` km`],[`Altitude`,(i.alt/1e3).toFixed(1)+` km`],[`Speed`,Math.round(i.v)+` m/s`],[`Looks like`,a],[`IFF`,i.iff?i.cls===`H`||i.cls===`U`?`No reply`:`Reply received`:`Asking...`]].forEach((e,n)=>{let r=150+n*62;t.textAlign=`left`,t.fillStyle=`#8fb0bc`,t.font=`600 32px ${d4}`,t.fillText(e[0],50,r),t.textAlign=`right`,t.fillStyle=`#e7f3f6`,t.fillText(e[1],850,r)});let o=r.why(r.sel,e),s=!o&&i.cls===`H`;t.textAlign=`left`,t.font=`700 38px ${d4}`,t.fillStyle=s?`#6ff09a`:`#ffbf5a`,t.fillText(o||(s?`Ready to engage`:`Unknown: wait for IFF`),50,588),n.needsUpdate=!0}drawStatus(e){let{x:t,t:n}=this.sta,r=e.mod;t.fillStyle=`#06131a`,t.fillRect(0,0,900,660),t.textBaseline=`middle`,t.textAlign=`left`,t.font=`700 38px ${d4}`,t.fillStyle=`#e7f3f6`,t.fillText(`Missiles in flight`,50,62);let i=e.xm.filter(e=>e.kind===`act`);i.forEach((n,i)=>{let a=r.trk[n.tgt],o=e.air.find(e=>e.id===n.tgt),s=o?Math.hypot(o.x-n.x,o.y-n.y,o.z-n.z):0,c=130+i*58;t.font=`600 31px ${d4}`,t.fillStyle=`#9fdcf2`,t.textAlign=`left`,t.fillText(`To track ${a?.n??`---`}`,50,c),t.fillText(n.blind?`Lost target`:n.active?`Own radar on`:`Guided`,350,c),t.textAlign=`right`,t.fillText(o?(s/1e3).toFixed(1)+` km to go`:``,850,c)}),i.length||(t.font=`600 31px ${d4}`,t.fillStyle=`#8fb0bc`,t.fillText(`None`,50,130)),t.textAlign=`left`,t.font=`600 31px ${d4}`,t.fillStyle=r.reT>0?`#ffbf5a`:`#8fb0bc`,t.fillText(r.reT>0?`Reloading canisters: ${Math.ceil(r.reT)} s`:`${r.can} ready, ${r.spare} spare`,50,560),t.fillStyle=e.base>60?`#6ff09a`:`#ff7a5c`,t.fillText(`Base condition ${Math.round(e.base)}%`,50,610),n.needsUpdate=!0}},h3=class extends y4{get base(){return`#6b6a55`}panels(e){this.map=l4(1e3,1222),this.tvo=l4(960,720),this.tv=e.mkTV(this.tvo.t),this.inf=l4(960,380);let t=e=>t=>t.art?e(t.art,t):0;this.pC=this.panel(1.15,.8,u3(0),t=>{t.draws.push(e=>{e.text(`MAP: CLICK A TARGET`,-.285,.35,.0145,`#eef0e6`,`center`,700),e.text(`SPOTTER DRONE`,.285,.35,.0145,`#eef0e6`,`center`,700)}),this.screen(t,-.285,.004,.54,.66,e.plain(this.map.t),``,!1,`artmap`),this.screen(t,.285,.139,.52,.39,this.tv,``,!1,`arttv`),this.screen(t,.285,-.219,.52,.206,e.plain(this.inf.t),``,!1,`artinf`)}),this.panel(1.15,.36,d3(0),e=>{e.draws.push(e=>e.group(`AIM`,-.005,.118,.72,.095)),this.button(e,`a_next`,-.29,.13,`NEXT TARGET`,{r:.017,col:0xcfd8dc,lit:t(e=>+!e.point())}),this.button(e,`a_best`,-.15,.13,`BEST CHARGE`,{r:.017,col:5216860,on:4259696,lit:t((e,t)=>e.point()&&!e.laid(t)&&!e.lay?1:0)}),this.button(e,`a_lay`,-.01,.13,`COMPUTE`,{r:.017,col:0xd8b24a,lit:t(e=>+!!e.lay)}),this.button(e,`a_corr`,.14,.13,`APPLY CORRECTION`,{r:.017,col:8230584,on:6332671,lit:t(e=>e.corr&&e.err>15?1:0)}),this.rotary(e,`aMap`,.28,.125,``,[`6`,`14`,`30`],.016),e.draws.push(e=>e.text(`MAP km`,.28,.09,.0108)),this.wheel(e,`gaz`,-.27,-.07,`BEARING`,.056),this.wheel(e,`gel`,0,-.07,`ELEVATION`,.056),this.wheel(e,`gtm`,.27,-.07,`FUZE TIME`,.056)},[.13,.13]),this.pL=this.panel(s3,.8,u3(-1),e=>{e.draws.push(e=>e.text(`GUN INSTRUMENTS`,0,.375,.017,`#eef0e6`,`center`,700)),[[`ELEVATION`,80,20,t(e=>e.el/w4),`deg`],[`BEARING`,360,90,t(e=>(e.az/w4+360)%360),`deg`],[`RANGE`,25,5,t(e=>e.sol?.r/1e3||0),`km`],[`FLIGHT TIME`,80,20,t(e=>e.sol?.tof||0),`s`],[`FUZE`,90,30,t(e=>e.fuze),`s`],[`WIND`,30,10,t(e=>Math.hypot(e.wind.x,e.wind.z)),`m/s`]].forEach((t,n)=>this.gauge(e,-.28+n%3*.28,.22-(n/3|0)*.24,.1,...t)),[[`TARGET|SET`,T4,t(e=>!!e.point())],[`ON AIM`,T4,t((e,t)=>e.laid(t)||e.lay&&n3(t))],[`LOADED`,T4,t((e,t)=>t.sw.aWeap?e.rk>0:e.loaded?1:e.loadT>0&&n3(t))],[`ARMED`,e3,e=>e.sw.aArm],[`INCOMING`,e3,t((e,t)=>e.hot&&n3(t))],[`CREW|DOWN`,e3,t((e,t)=>e.outT>0&&n3(t))]].forEach((t,n)=>this.lamp(e,-.3+n*.12,-.27,t[0],t[1],t[2],.1,.046))}),this.panel(s3,.36,d3(-1),e=>{this.rotary(e,`aWeap`,-.35,.055,`WEAPON`,[`HOWITZERS`,`ROCKETS`],.021),this.rotary(e,`aChg`,-.2,.055,`CHARGE`,[`1`,`2`,`3`,`4`,`5`],.021),this.pad(e,.14,-.02,[`Pick it. BEST CHARGE. LOAD. FIRE.`,`Missed? APPLY CORRECTION.`,`Tanks need HE close by.`,`AIR shells: trucks, guns, helos.`,`LIGHT shells at night.`,`INCOMING? RELOCATE at once.`]),this.knob(e,`light`,-.07,.055,`LIGHT`,.015)},[0,.13]),this.pR=this.panel(s3,.8,u3(1),e=>{e.draws.push(e=>{e.text(`AMMUNITION`,0,.375,.017,`#eef0e6`,`center`,700),e.group(`CAMERA`,-.25,-.27,.38,.15),e.group(`GUN POSITION`,.22,-.27,.42,.15)}),[[`HIGH EXPLOSIVE`,`HE`],[`AIRBURST`,`AIR`],[`SMOKE`,`SMOKE`],[`LIGHT`,`LIGHT`]].forEach((t,n)=>this.readout(e,-.33+n*.22,.27,.15,.055,t[0],e=>e.art?String(e.art.ammo[t[1]]):``)),this.readout(e,-.33,.14,.15,.055,`ROCKETS`,e=>e.art?e.art.rkT>0?Math.ceil(e.art.rkT)+` s`:String(e.art.rk):``),this.readout(e,-.11,.14,.15,.055,`IN THE GUNS`,e=>e.art?e.art.loadT>0?`...`:e.art.loaded||`EMPTY`:``),this.readout(e,.11,.14,.15,.055,`TARGETS LEFT`,e=>e.art?String(e.art.ground.filter(e=>!e.dead).length):``),this.readout(e,.33,.14,.15,.055,`BASE %`,e=>String(Math.round(e.base))),e.draws.push(e=>e.group(`SHELL`,0,-.04,.82,.15)),this.rotary(e,`aShell`,-.2,-.045,`TYPE`,[`HE`,`AIR`,`SMOKE`,`LIGHT`],.024),this.button(e,`a_load`,.1,-.03,`LOAD`,{r:.026,col:0xd8b24a,lit:t((e,t)=>e.loadT>0?n3(t):!e.loaded&&!t.sw.aWeap?.5:0)}),this.rotary(e,`aZoom`,-.33,-.275,`LENS`,[`WIDE`,`MED`,`TELE`],.02),this.toggle(e,`aIr`,-.17,-.27,`HEAT`),this.button(e,`a_move`,.15,-.262,`RELOCATE`,{r:.024,col:8230584,on:0xff3018,lit:t((e,t)=>e.moveT>0||e.hot?n3(t):0)}),this.readout(e,.31,-.262,.12,.042,`READY IN`,e=>e.art?e.art.moveT>0?Math.ceil(e.art.moveT)+` s`:e.art.outT>0?Math.ceil(e.art.outT)+` s`:`READY`:``)}),this.panel(s3,.36,d3(1),e=>{e.draws.push(e=>e.group(`FIRE CONTROL`,.03,.03,.6,.22)),this.toggle(e,`aArm`,-.13,.045,`FIRING CIRCUIT`,[`SAFE`,`ARM`],!0),this.button(e,`a_fire`,.08,.04,`FIRE`,{r:.03,col:0xc01a10,on:0xff2010,lit:t((e,t)=>!e.why(t)&&e.laid(t)?1:0),guard:!0})},[.13,0])}views(){let e=super.views();for(let t of[e[1],e[3]]){let e=t.p.clone().sub(t.t).setY(0).normalize();t.p.addScaledVector(e,.1),t.p.y-=.07,t.t.y-=.135}return e}frame(e){let t=e.art,n=[6e3,14e3,3e4][e.sw.aMap],r=t.point(),i;i=e.sw.aMap===2||!r?{x:t.pos.x+n*.32,z:t.pos.z}:e.sw.aMap===1?{x:(t.pos.x+r.x)/2,z:(t.pos.z+r.z)/2}:r;let a=this.fr;return(!a||a.w!==n||Math.hypot(a.x-i.x,a.z-i.z)>n*.16)&&(this.fr={x:i.x,z:i.z,w:n,new:1}),this.fr}at(e){let t=this.fr;return t&&{x:t.x+(e.x-.5)*t.w,z:t.z+(.5-e.y)*t.w*.66/.54}}update(e,t){super.update(e,t),e.art&&(this.n=(this.n||0)+1,this.n%3==0?this.drawMap(e):this.n%3==1?this.drawTV(e):this.drawInfo(e),this.tv.uniforms.uOn.value=+(e.bus>.9),this.tv.uniforms.uT.value=e.t%10,this.tv.uniforms.uIR.value=e.sw.aIr)}relief(e,t){let n=e.ter,r=this.rc||=l4(320,391),i=r.x.createImageData(320,391),a=t.w/320,o=new Float32Array(125832);for(let e=0;e<=391;e++)for(let r=0;r<=320;r++)o[e*321+r]=n.at(t.x+(r-160)*a,t.z+(e-195.5)*a);for(let e=0;e<391;e++)for(let n=0;n<320;n++){let r=e*321+n,s=o[r],c=(o[r+1]-s)/a,l=(o[r+320+1]-s)/a,u=.93+.26*Math.tanh((c+l)*.95),d=Math.min(1,Math.max(0,(s-300)/1100)),f=Math.min(1,Math.hypot(c,l)*2.2),p=t.w>9e3?100:40,m=(s/p|0)!=(o[r+1]/p|0)||(s/p|0)!=(o[r+320+1]/p|0)?.84+.14*f:1,h=(e*320+n)*4;i.data[h]=(208-d*26)*u*m,i.data[h+1]=(210-d*52)*u*m,i.data[h+2]=(172-d*50)*u*m,i.data[h+3]=255}r.x.putImageData(i,0,0),t.new=0}drawMap(e){let{x:t,t:n}=this.map,r=e.art,i=this.frame(e);i.new&&this.relief(e,i);let a=1e3/i.w,o=a,s=e=>500+(e-i.x)*a,c=e=>611+(e-i.z)*o;t.drawImage(this.rc.c,0,0,1e3,1222),t.save(),t.lineWidth=1.2,t.font=`700 34px ${d4}`,t.textBaseline=`middle`;let l=i.w>9e3?2e3:1e3;t.strokeStyle=`rgba(40,50,60,.25)`;for(let e=Math.ceil((i.x-i.w/2)/l)*l;e<i.x+i.w/2;e+=l)t.beginPath(),t.moveTo(s(e),0),t.lineTo(s(e),1222),t.stroke();for(let e=Math.ceil((i.z-i.w*.62)/l)*l;e<i.z+i.w*.62;e+=l)t.beginPath(),t.moveTo(0,c(e)),t.lineTo(1e3,c(e)),t.stroke();let u=(e,n,r)=>{t.beginPath(),t.ellipse(s(e),c(n),r*a,r*o,0,0,7)},d=e.ter.map.base;t.fillStyle=`#23507c`,t.fillRect(s(d.x)-26,c(d.z)-5,52,10),t.textAlign=`center`,t.fillText(`Base`,s(d.x),c(d.z)+32),r.sol?.max&&(t.strokeStyle=`rgba(30,80,130,.6)`,t.setLineDash([12,10]),t.lineWidth=2.5,u(r.pos.x,r.pos.z,r.sol.max),t.stroke(),t.setLineDash([])),t.strokeStyle=`#153f66`,t.lineWidth=3,t.beginPath(),t.moveTo(s(r.pos.x),c(r.pos.z)),t.lineTo(s(r.pos.x+Math.sin(r.az)*i.w*2),c(r.pos.z-Math.cos(r.az)*i.w*2)),t.stroke(),t.fillStyle=`#153f66`,t.fillRect(s(r.pos.x)-11,c(r.pos.z)-11,22,22),t.fillText(`Guns`,s(r.pos.x),c(r.pos.z)+34);for(let e of r.smoke)t.fillStyle=`rgba(250,250,250,.55)`,u(e.x,e.z,260),t.fill();for(let n of r.marks)t.strokeStyle=`rgba(20,20,20,${Math.max(.25,1-(e.t-n.t)/60)})`,t.lineWidth=3,t.beginPath(),t.moveTo(s(n.x)-8,c(n.z)-8),t.lineTo(s(n.x)+8,c(n.z)+8),t.moveTo(s(n.x)+8,c(n.z)-8),t.lineTo(s(n.x)-8,c(n.z)+8),t.stroke();for(let n of r.ground){if(n.t0>e.t)continue;let r=s(n.x),i=c(n.z);t.strokeStyle=t.fillStyle=n.dead?`rgba(90,80,70,.6)`:`#b3190c`,t.lineWidth=3.4,n.dead?(t.beginPath(),t.moveTo(r-9,i-9),t.lineTo(r+9,i+9),t.moveTo(r+9,i-9),t.lineTo(r-9,i+9),t.stroke()):(t.beginPath(),t.moveTo(r,i-15),t.lineTo(r+15,i),t.lineTo(r,i+15),t.lineTo(r-15,i),t.closePath(),t.stroke(),t.textAlign=`left`,t.fillText({tank:`Tank`,truck:`Truck`,gun:`Gun`,depot:`Depot`}[n.type],r+21,i),n.v&&(t.beginPath(),t.moveTo(r,i),t.lineTo(r-Math.sign(n.x-d.x)*34,i),t.stroke()))}for(let e of r.shells)t.fillStyle=`#111`,t.beginPath(),t.arc(s(e.x),c(e.z),5,0,7),t.fill();for(let n of e.air)n.low&&!n.falling&&(t.fillStyle=`#7a1fa0`,t.beginPath(),t.arc(s(n.x),c(n.z),9,0,7),t.fill(),t.fillText(n.T.name,s(n.x)+15,c(n.z)));let f=r.point();if(f){let e=s(f.x+r.off.x),n=c(f.z+r.off.z);t.strokeStyle=`#111`,t.lineWidth=3,t.beginPath(),t.arc(e,n,27,0,7);for(let[r,i]of[[1,0],[-1,0],[0,1],[0,-1]])t.moveTo(e+r*19,n+i*19),t.lineTo(e+r*40,n+i*40);t.stroke()}let p=Math.hypot(r.wind.x,r.wind.z);t.fillStyle=`rgba(245,242,225,.88)`,t.fillRect(14,14,262,66),t.fillStyle=`#1d2a33`,t.textAlign=`left`,t.fillText(`Wind ${p.toFixed(0)} m/s`,78,48),p>.5&&(t.translate(43,45),t.rotate(Math.atan2(r.wind.x,-r.wind.z)),t.lineWidth=4,t.strokeStyle=`#1d2a33`,t.beginPath(),t.moveTo(0,18),t.lineTo(0,-18),t.moveTo(-8,-8),t.lineTo(0,-18),t.lineTo(8,-8),t.stroke()),t.restore(),n.needsUpdate=!0}drawTV(e){let{x:t,t:n}=this.tvo,r=e.art,i=r.point();t.clearRect(0,0,960,720),t.strokeStyle=t.fillStyle=`rgb(236,242,236)`,t.lineWidth=3,t.beginPath(),t.moveTo(420,360),t.lineTo(460,360),t.moveTo(500,360),t.lineTo(540,360),t.moveTo(480,300),t.lineTo(480,340),t.moveTo(480,380),t.lineTo(480,420),t.stroke(),t.font=`600 30px ${d4}`,t.fillText(`DRONE ${[`WIDE`,`MED`,`TELE`][e.sw.aZoom]}${e.sw.aIr?`  HEAT`:``}`,34,56),t.fillText(i?.g?i.g.U.name+(i.g.dead?`: DESTROYED`:``):i?`Map point`:`No target`,34,680),t.textAlign=`right`;let a=r.shells.filter(e=>e.lead)[0];a&&r.sol&&t.fillText(`IMPACT ${Math.max(0,r.sol.tof-a.age).toFixed(0)} s`,926,680),t.fillText(r3(e.t),926,56),t.textAlign=`left`,n.needsUpdate=!0}drawInfo(e){let{x:t,t:n}=this.inf,r=e.art,i=r.point(),a=e.sw;t.fillStyle=`#0b0f0c`,t.fillRect(0,0,960,380),t.textBaseline=`middle`,t.font=`600 33px ${d4}`,[[`Target`,i?i.g?i.g.U.name:`Map point`:`None`],[`Range`,i?(Math.hypot(i.x-r.pos.x,i.z-r.pos.z)/1e3).toFixed(1)+` km`:`-`],[`Flight time`,r.sol?r.sol.tof.toFixed(0)+` s`:`-`],[`Last shot`,r.err!=null&&r.corr?Math.round(r.err)+` m off`:e.t-(r.lastHit??-99)<12?`HIT`:`-`]].forEach((e,n)=>{let r=n%2*470+40,i=60+(n/2|0)*74;t.textAlign=`left`,t.fillStyle=`#9aa795`,t.fillText(e[0],r,i),t.fillStyle=`#eef3e6`,t.textAlign=`right`,t.fillText(e[1],r+410,i)});let o=r.why(e),s=!o&&r.laid(e),c=s?`Ready to fire`:i&&o||(r.lay?`Guns are turning`:i?`Press BEST CHARGE or COMPUTE`:`Pick a target`);t.textAlign=`left`,t.font=`700 44px ${d4}`,t.fillStyle=s?`#6ff09a`:`#ffbf5a`,t.fillText(c,40,240),t.font=`600 29px ${d4}`,t.fillStyle=`#9aa795`,t.fillText({HE:`High explosive: bursts on the ground`,AIR:`Airburst: wide spray, weak against tanks`,SMOKE:`Smoke: blinds enemy guns`,LIGHT:`Light: hangs under a parachute`}[dy[a.aShell]],40,318),n.needsUpdate=!0}},g3=new B,_3=Math.PI/180,v3=class{constructor(e){this.c=e,this.x=e.getContext(`2d`)}clear(){this.on&&=(this.x.clearRect(0,0,this.c.width,this.c.height),!1)}draw(e,t){let n=this.c,r=this.x,i=Math.min(devicePixelRatio,2),a=innerWidth,o=innerHeight;(n.width!==a*i||n.height!==o*i)&&(n.width=a*i,n.height=o*i),this.on=!0,r.setTransform(i,0,0,i,0,0),r.clearRect(0,0,a,o);let s=e.pd,c=`#8dffa8`,l=`#ffc15e`,u=`#ff7a5c`,d=o/2/Math.tan(t.fov*_3/2),f=(e,n)=>{let r=Math.cos(n);return g3.set(Math.sin(e)*r,Math.sin(n),-Math.cos(e)*r).multiplyScalar(5e3).add(t.position).project(t),g3.z<1?[(g3.x+1)/2*a,(1-g3.y)/2*o]:null};r.font=`600 15px ${d4}`,r.textBaseline=`middle`,r.textAlign=`center`,r.lineWidth=1.6,r.shadowColor=`rgba(0,0,0,.8)`,r.shadowBlur=4,r.strokeStyle=r.fillStyle=c;let p=f(s.az,s.el)||[a/2,o/2],m=o-52;for(let e=-40;e<=40;e+=5){let t=Math.round((s.az/_3+e)/5)*5,n=a/2+(t-s.az/_3)*9;r.globalAlpha=1-Math.abs(n-a/2)/400,r.globalAlpha<=0||(r.beginPath(),r.moveTo(n,m),r.lineTo(n,m+(t%10?5:10)),r.stroke(),t%30==0&&r.fillText({0:`N`,90:`E`,180:`S`,270:`W`}[(t+360)%360]||String((t+360)%360).padStart(3,`0`),n,m-11))}if(r.globalAlpha=1,r.beginPath(),r.moveTo(a/2,m+13),r.lineTo(a/2-5,m+21),r.lineTo(a/2+5,m+21),r.fill(),s.weap===`gun`){r.beginPath(),r.arc(p[0],p[1],26,0,7);for(let[e,t]of[[1,0],[-1,0],[0,1],[0,-1]])r.moveTo(p[0]+e*9,p[1]+t*9),r.lineTo(p[0]+e*40,p[1]+t*40);r.stroke(),r.fillRect(p[0]-1,p[1]-1,2,2)}else{let e=Cv.cone*d;r.setLineDash([7,6]),r.beginPath(),r.arc(p[0],p[1],e,0,7),r.stroke(),r.setLineDash([])}let h=s.lock&&e.air.find(e=>e.id===s.lock);if(h){let e=s.rel(h),t=f(e.az,e.el);if(t){let n=Math.max(16,h.T.len/e.r*d*.7);r.strokeStyle=r.fillStyle=h.chal&&fv(h)!==`H`?`#7cc8ff`:c,r.strokeRect(t[0]-n,t[1]-n,n*2,n*2),r.fillText(`${(e.r/1e3).toFixed(1)} km`,t[0],t[1]+n+14),h.chal&&r.fillText(fv(h)===`H`?`NO REPLY`:fv(h)===`F`?`FRIEND`:`CIVIL`,t[0],t[1]-n-12)}if(s.lead&&s.weap===`gun`){let e=f(s.lead.az,s.lead.el);if(e){let n=s.lead.r<2600;r.strokeStyle=n?l:`rgba(255,193,94,.45)`,r.lineWidth=2.6,r.beginPath(),r.arc(e[0],e[1],15,0,7),r.stroke(),r.fillStyle=r.strokeStyle,r.beginPath(),r.arc(e[0],e[1],2.5,0,7),r.fill(),t&&(r.lineWidth=1.2,r.setLineDash([4,5]),r.beginPath(),r.moveTo(...t),r.lineTo(...e),r.stroke(),r.setLineDash([]));let i=Math.hypot(e[0]-p[0],e[1]-p[1])<17;r.font=`700 17px ${d4}`,r.fillText(n?i?`FIRE`:`PUT THE CROSSHAIR ON THE CIRCLE`:`TOO FAR FOR THE GUN`,p[0],p[1]+190)}}}if(s.weap===`ir`){let t=e.air.find(e=>e.id===s.seekId);if(t&&s.seek>0){let e=s.rel(t),n=f(e.az,e.el);n&&(r.strokeStyle=s.seek>=1?c:l,r.lineWidth=2.6,r.save(),r.translate(...n),r.rotate(Math.PI/4*s.seek),r.strokeRect(-14,-14,28,28),r.restore())}r.font=`700 17px ${d4}`,r.fillStyle=s.seek>=1?c:l,r.fillText(s.tubes?s.seek>=1?`SEEKER LOCKED: FIRE`:s.seek>0?`SEEKER LOCKING`:`PUT A TARGET IN THE RING`:`RELOADING`,p[0],p[1]+Cv.cone*d+24)}for(let t of e.air){if(t.falling||t.id===s.lock)continue;let n=s.rel(t);if(n.r>11e3||!e.ter.visible(t))continue;let i=f(n.az,n.el),c=i&&i[0]>30&&i[0]<a-30&&i[1]>30&&i[1]<o-30;if(r.strokeStyle=r.fillStyle=t.chal?fv(t)===`H`?u:`#7cc8ff`:l,r.font=`600 14px ${d4}`,c){r.lineWidth=1.5,r.beginPath();for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.moveTo(i[0]+e*13,i[1]+t*7),r.lineTo(i[0]+e*13,i[1]+t*13),r.lineTo(i[0]+e*7,i[1]+t*13);r.stroke(),r.fillText(`${(n.r/1e3).toFixed(1)}`,i[0],i[1]+24)}else{let e=Math.atan2(Math.sin(n.az-s.az),Math.cos(n.az-s.az))>=0?1:-1,t=e>0?a-40:40,i=o/2-Math.max(-1,Math.min(1,(n.el-s.el)/.7))*o*.3;r.beginPath(),r.moveTo(t+e*15,i),r.lineTo(t,i-9),r.lineTo(t,i+9),r.fill(),r.fillText(`${(n.r/1e3).toFixed(1)} km`,t-e*14,i+22)}}r.textAlign=`left`;let g=document.documentElement.classList.contains(`touch`),_=a-(g?236:250),v=o-(g?268:150);r.font=`700 21px ${d4}`,r.fillStyle=c,r.fillText(s.weap===`gun`?`TWIN 30 mm GUN`:`HEAT SEEKERS`,_,v),r.font=`600 17px ${d4}`,r.fillText(s.weap===`gun`?`${s.ammo} rounds`:s.reT>0?`Reloading ${Math.ceil(s.reT)} s`:`${s.tubes} ready, ${s.irSpare} spare`,_,v+27),s.weap===`gun`&&(r.strokeStyle=c,r.lineWidth=1.4,r.strokeRect(_,v+44,170,9),r.fillStyle=s.jam?u:s.heat>.7?l:c,r.fillRect(_,v+44,170*Math.min(1,s.heat),9),r.fillText(s.jam?`OVERHEATED`:`Heat`,_+180,v+49)),r.shadowBlur=0}},y3=[{x:600,z:200},{x:700,z:500},{x:800,z:0}],b3=class{constructor(e){this.end=e.over?Math.min(e.t,e.endT+3):e.t,this.ter=e.ter,this.site=e.site,this.sys=e.sys,this.aux=e.aux,this.log=e.fxlog,this.hasArt=!!e.art,this.hasMod=!!e.mod,this.wind=e.art?.wind||{x:0,z:0},this.T=Object.entries(e.tracks).map(([t,n])=>({id:+t,...n,kill:e.fxlog.find(e=>e[1].k===`kill`&&e[1].id===+t)?.[0]})),this.t=0,this.i=0,this.fires=e.fxlog.filter(e=>e[1].k===`launch`).map(e=>e[0])}seek(e){this.t=Math.max(0,Math.min(this.end,e)),this.i=this.log.findIndex(e=>e[0]>this.t),this.i<0&&(this.i=this.log.length)}events(){let e=[];for(;this.i<this.log.length&&this.log[this.i][0]<=this.t;)e.push(this.log[this.i++][1]);return e}pose(e,t){let n=0,r=e.length-1;for(;r-n>1;){let i=n+r>>1;e[i][0]<=t?n=i:r=i}let i=e[n],a=e[r]||i,o=a[0]-i[0]||.25,s=Math.max(0,Math.min(1.2,(t-i[0])/o)),c=e[n-1]||i,l=e[r+1]||a,u=e=>{let t=(a[e]-c[e])/2,o=(l[e]-i[e])/2,u=Math.min(1,s),d=u*u,f=d*u;return n===r?i[e]:(2*f-3*d+1)*i[e]+(f-2*d+u)*t+(3*d-2*f)*a[e]+(f-d)*o};return{x:u(1),y:u(2),z:u(3),vx:(a[1]-i[1])/o||.01,vy:(a[2]-i[2])/o,vz:(a[3]-i[3])/o||.01}}frame(){let e=this.t,t=this.aux,n=0,r=t.length-1;for(;r-n>1;){let i=n+r>>1;t[i][0]<=e?n=i:r=i}let i=t[n]||Array(10).fill(0),a=t[r]||i,o=Math.max(0,Math.min(1,(e-i[0])/(a[0]-i[0]||1))),s=e=>((e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n)(i[e],a[e],o),c=[],l=[],u=[],d=[],f=[];for(let t of this.T){let n=t.pts;if(!n.length||e<n[0][0]-.02)continue;let r=n[n.length-1][0];if(t.side===`G`){let i=this.pose(n,Math.min(e,r)),a=t.type.slice(2),o=e>r+.4&&r<this.end-4;f.push({id:t.id,type:a,U:fy[a],...i,t0:0,dead:o,v:+(Math.hypot(i.vx,i.vz)>.5&&!o),hdg:Math.hypot(i.vx,i.vz)>.5?Math.atan2(i.vx,-i.vz):-Math.PI/2});continue}if(e>r+.25)continue;let i={id:t.id,age:e-n[0][0],name:t.type,...this.pose(n,e)};if(t.side===`M`)t.type===`missile`?l.push({...i,burn:i.age<3?2:+(i.age<23)}):t.type===`shell`||t.type===`rkt`?d.push({...i,sh:`HE`,kind:t.type===`rkt`?`rkt`:`how`}):u.push({...i,kind:t.type,burn:t.type===`ir`?+(i.age<2.4):i.age<3?2:+(i.age<9)});else{let r=Math.min(1,e-n[0][0]),a=this.pose(n,e+.5),o=Math.atan2(i.vx,-i.vz),s=Math.atan2(a.vx,-a.vz),l=Math.atan2(Math.sin(s-o),Math.cos(s-o));c.push({...i,type:t.type,T:dv[t.type],bank:Math.max(-1.2,Math.min(1.2,l*2.5))*r,falling:t.kill!=null&&e>t.kill})}}let p=y3[i[8]||0];return{t:e,ter:this.ter,site:this.site,sys:this.sys,bus:1,sw:{sync:1},srchAz:s(3),trk:{az:s(1),el:s(2)},rails:Array.from({length:6},()=>({st:`READY`})),air:c,msl:l,xm:u,chaff:[],flares:[],pd:{az:s(4),el:s(5),tubes:4,shots:[],firing:!1},mod:this.hasMod?{face:s(9),can:8}:null,art:this.hasArt?{az:s(6),el:s(7),rk:12,pos:{...p,y:this.ter.at(p.x,p.z)+1.8},shells:d,ground:f,flares:[],smoke:[]}:null,booms:[]}}},x3=[`striker`,`bomber`,`recon`,`weasel`,`jammer`,`heli`,`cruise`,`drone`,`friendly`,`airliner`],S3=Object.keys(fy),C3={striker:5,bomber:9.5,recon:14,weasel:6,jammer:8.5,drone:5,friendly:6.5,airliner:9.8},w3=(e,t,n,r)=>(e=Number(e),Number.isFinite(e)?Math.min(r,Math.max(n,e)):t);function T3(e){let t=[`sam`,`pd`,`mod`,`art`].filter(t=>(e.sys||[]).includes(t));(e.ground||[]).length&&!t.includes(`art`)&&t.push(`art`),t.length||t.push(`sam`);let n=(e.air||[]).filter(e=>dv[e.type]).map(e=>{let t=w3(e.x,40,-58,58),n=w3(e.z,0,-58,58),r=dv[e.type].side,i={t:w3(e.t,5,0,1800),type:e.type,az:(Math.atan2(t,-n)*57.29578+360)%360,d:Math.max(4,Math.hypot(t,n))};return e.type===`heli`||e.type===`cruise`?i.low=e.type===`heli`?90:130:i.alt=w3(e.alt,C3[e.type]||5,.3,16)*1e3,r!==`H`&&(i.pass=!0,i.to=[w3(e.tx,5,-40,40),w3(e.tz,-6,-40,40)]),e.type===`weasel`&&(i.to=[0,0]),i}),r=(e.ground||[]).filter(e=>fy[e.type]).map(e=>({type:e.type,x:w3(e.x,9,-19,19),z:fy[e.type].v&&!e.hold?void 0:w3(e.z,0,-19,19),t:w3(e.t,0,0,1800),hold:+!!e.hold})),i=w3(e.wind,6,0,25);return{id:e.id,name:String(e.name||`My mission`).slice(0,40),sub:`${n.length} aircraft, ${r.length} ground targets`,custom:!0,sys:t,start:t.includes(`sam`)?0:t.includes(`mod`)?5:t.includes(`art`)?6:4,wx:[`day`,`night`,`rain`,`fog`].includes(e.wx)?e.wx:`day`,wcs:[`FREE`,`TIGHT`,`HOLD`].includes(e.wcs)?e.wcs:`TIGHT`,wind:[i*.6,i*.8],need:w3(e.need,40,0,100),spare:Math.round(w3(e.spare,8,0,24)),spawns:n,ground:r}}var E3=e=>document.querySelector(e),e6={H:`#ff6b4a`,F:`#6fb7ff`,C:`#d8dccf`},t6=class{constructor(e,t){this.ter=e,this.cb=t,this.tool=`striker`,this.wide=!0,this.sel=null,this.c=E3(`#edmap`);let n=this.c;n.addEventListener(`pointerdown`,e=>this.down(e)),n.addEventListener(`pointermove`,e=>{if(this.drag&&this.sel){let t=this.pos(e);this.move(this.sel,t),this.draw(),this.list()}}),addEventListener(`pointerup`,()=>this.drag=!1);let r=E3(`#edtools`);for(let[e,t]of[[`Aircraft`,x3],[`Ground targets`,S3]]){let n=document.createElement(`small`);n.textContent=e,r.append(n);for(let e of t){let t=document.createElement(`button`);t.textContent=(dv[e]||fy[e]).name,t.dataset.k=e,t.onclick=()=>{this.tool=e,this.sel=null,fy[e]&&this.setWide(!1),this.ui()},r.append(t)}}E3(`#edzoom`).onclick=()=>{this.setWide(!this.wide),this.ui()};for(let[e,t]of[[`edname`,`name`],[`edwx`,`wx`],[`edwcs`,`wcs`],[`edwind`,`wind`],[`edneed`,`need`],[`edspare`,`spare`]])E3(`#`+e).oninput=e=>{this.d[t]=e.target.type===`number`?+e.target.value:e.target.value};for(let e of[`sam`,`pd`,`mod`,`art`])E3(`#eds_`+e).onchange=t=>{this.d.sys=this.d.sys.filter(t=>t!==e),t.target.checked&&this.d.sys.push(e)};E3(`#edplay`).onclick=()=>{this.bad()||(t.save(this.d),t.play(T3(this.d)))},E3(`#edsave`).onclick=()=>{this.bad()||(t.save(this.d),E3(`#edmsg`).textContent=`Saved. It is in the mission list.`)},E3(`#edback`).onclick=()=>t.back(),E3(`#eddel`).onclick=()=>{E3(`#eddel`).dataset.sure?(t.remove(this.d.id),t.back()):(E3(`#eddel`).dataset.sure=1,E3(`#eddel`).textContent=`Click again to delete`)}}bad(){let e=(e=>!(e.air||[]).some(e=>dv[e.type]?.side===`H`)&&!(e.ground||[]).length?`Add at least one hostile aircraft or ground target.`:``)(this.d);return E3(`#edmsg`).textContent=e,!!e}open(e){this.d=e?JSON.parse(JSON.stringify(e)):{id:`my`+Date.now(),name:`My mission`,wx:`day`,wcs:`TIGHT`,sys:[`sam`,`pd`],wind:6,need:40,spare:8,air:[],ground:[]},this.isNew=!e,this.sel=null,E3(`#edmsg`).textContent=``,E3(`#eddel`).style.display=e?``:`none`,delete E3(`#eddel`).dataset.sure,E3(`#eddel`).textContent=`Delete mission`,this.setWide(!0),this.ui()}setWide(e){this.wide=e,this.bg=null}get km(){return this.wide?60:16}pos(e){let t=this.c.getBoundingClientRect();return{x:+(((e.clientX-t.left)/t.width*2-1)*this.km).toFixed(2),z:+(((e.clientY-t.top)/t.height*2-1)*this.km).toFixed(2)}}move(e,t){e.x=t.x,e.z=t.z,fy[e.type]&&(e.x=Math.max(2.5,Math.min(15,Math.abs(e.x))),fy[e.type].v&&!e.hold&&(e.z=+(py(e.x*1e3)/1e3).toFixed(2)))}down(e){let t=this.pos(e),n=[...this.d.air,...this.d.ground],r=null,i=this.km*.035;for(let e of n){let n=Math.hypot(e.x-t.x,e.z-t.z);n<i&&(i=n,r=e)}if(r)this.sel=r,this.drag=!0;else{if(n.length>=40){E3(`#edmsg`).textContent=`Forty units is the limit.`;return}let e=!!fy[this.tool],r={type:this.tool,x:t.x,z:t.z,t:e?0:5+this.d.air.length*20};!e&&C3[this.tool]&&(r.alt=C3[this.tool]),!e&&dv[this.tool].side!==`H`&&(r.tx=+(-t.x*.2).toFixed(1),r.tz=+(-t.z*.2-6).toFixed(1)),e&&this.move(r,t),(e?this.d.ground:this.d.air).push(r),e&&!this.d.sys.includes(`art`)&&this.d.sys.push(`art`),this.sel=r,this.drag=!0,E3(`#edmsg`).textContent=``}this.ui()}ui(){let e=this.d;for(let[t,n]of[[`edname`,`name`],[`edwx`,`wx`],[`edwcs`,`wcs`],[`edwind`,`wind`],[`edneed`,`need`],[`edspare`,`spare`]])E3(`#`+t).value=e[n];for(let t of[`sam`,`pd`,`mod`,`art`])E3(`#eds_`+t).checked=e.sys.includes(t);for(let e of document.querySelectorAll(`#edtools button`))e.classList.toggle(`on`,e.dataset.k===this.tool);E3(`#edzoom`).textContent=this.wide?`Zoom in to the valley`:`Zoom out to 60 km`,this.draw(),this.list()}list(){let e=E3(`#edlist`);e.innerHTML=``;let t=[...this.d.air.map(e=>[e,this.d.air]),...this.d.ground.map(e=>[e,this.d.ground])];if(!t.length)e.innerHTML=`<tr><td>Choose a type on the left, then click the map to place it.</td></tr>`;else for(let[n,r]of t){let t=document.createElement(`tr`),i=fy[n.type];n===this.sel&&(t.className=`sel`);let a=(...e)=>{let n=document.createElement(`td`);return n.append(...e),t.append(n),n},o=(e,t,r,a=1)=>{let o=document.createElement(`input`);return o.type=`number`,o.min=0,o.max=r,o.step=a,o.value=n[e]??0,o.ariaLabel=`${(dv[n.type]||i).name} ${t}`,o.oninput=()=>{n[e]=+o.value},[o,` `+t]};if(a((dv[n.type]||i).name),a(...o(`t`,`s`,1800)),n.alt!=null)a(...o(`alt`,`km high`,16,.5));else if(i?.v){let e=document.createElement(`label`),t=document.createElement(`input`);t.type=`checkbox`,t.checked=!!n.hold,t.onchange=()=>{n.hold=+!!t.checked,this.move(n,n),this.draw()},e.append(t,`stay put`),a(e)}else a(i?`stays put`:`low level`);let s=document.createElement(`button`);s.textContent=`Remove`,s.onclick=e=>{e.stopPropagation(),r.splice(r.indexOf(n),1),this.sel=null,this.ui()},a(s),t.onclick=r=>{if(r.target.tagName!==`INPUT`){this.sel=n,this.draw();for(let n of e.children)n.className=n===t?`sel`:``}},e.append(t)}}relief(){let e=document.createElement(`canvas`);e.width=e.height=300;let t=e.getContext(`2d`),n=t.createImageData(300,300),r=this.km*2e3/300;for(let e=0;e<300;e++)for(let t=0;t<300;t++){let i=(t-150)*r,a=(e-150)*r,o=this.ter.at(i,a),s=(this.ter.at(i+r,a)-o+this.ter.at(i,a+r)-o)/r,c=Math.max(.35,Math.min(1.5,1+s*1.4)),l=Math.min(1,Math.max(0,(o-300)/1500)),u=(e*300+t)*4;n.data[u]=(40+l*62)*c,n.data[u+1]=(52+l*48)*c,n.data[u+2]=(42+l*46)*c,n.data[u+3]=255}t.putImageData(n,0,0),this.bg=e}draw(){this.bg||this.relief();let e=this.c,t=e.getContext(`2d`),n=e.width,r=n/2/this.km,i=e=>n/2+e*r;t.drawImage(this.bg,0,0,n,n),t.font=`600 21px ${d4}`,t.textBaseline=`middle`,t.textAlign=`left`,t.lineWidth=1.5;for(let e of this.wide?[20,40,60]:[5,10,15])t.strokeStyle=`rgba(230,240,230,.28)`,t.beginPath(),t.arc(n/2,n/2,e*r,0,7),t.stroke(),t.fillStyle=`rgba(230,240,230,.7)`,t.fillText(e+` km`,n/2+6,n/2-e*r+16);t.strokeStyle=`rgba(127,227,154,.6)`,t.setLineDash([10,9]),t.beginPath(),t.arc(n/2,n/2,26*r,0,7),t.stroke(),t.setLineDash([]);let a=this.ter.map.base;t.fillStyle=`#a9d4ff`,t.fillRect(i(a.x/1e3)-13,i(a.z/1e3)-4,26,8),t.fillText(`Base`,i(a.x/1e3)-60,i(a.z/1e3)+20),t.fillStyle=`#fff`,t.fillRect(n/2-6,n/2-6,12,12),t.fillText(`Battery`,n/2+12,n/2-2);for(let e of this.d.air){let n=dv[e.type],r=e6[n.side],o=i(e.x),s=i(e.z),c=n.side===`H`?e.type===`weasel`?0:a.x/1e3:e.tx,l=n.side===`H`?e.type===`weasel`?0:a.z/1e3:e.tz,u=Math.atan2(l-e.z,c-e.x);t.strokeStyle=t.fillStyle=r,t.globalAlpha=.45,t.setLineDash([7,8]),t.beginPath(),t.moveTo(o,s),t.lineTo(i(c),i(l)),t.stroke(),t.setLineDash([]),t.globalAlpha=1,t.save(),t.translate(o,s),t.rotate(u),t.beginPath(),t.moveTo(14,0),t.lineTo(-9,9),t.lineTo(-4,0),t.lineTo(-9,-9),t.fill(),t.restore(),t.fillText(n.name,o+17,s-14)}for(let e of this.d.ground){let n=i(e.x),r=i(e.z);t.strokeStyle=t.fillStyle=`#ffb454`,t.lineWidth=3,t.beginPath(),t.moveTo(n,r-11),t.lineTo(n+11,r),t.lineTo(n,r+11),t.lineTo(n-11,r),t.closePath(),t.stroke(),this.wide||t.fillText(fy[e.type].name,n+16,r)}this.sel&&(t.strokeStyle=`#fff`,t.lineWidth=2,t.strokeRect(i(this.sel.x)-20,i(this.sel.z)-20,40,40))}},n6=[`t`,`bus`,`srchWarm`,`trkWarm`,`srchAz`,`cur`,`iff`,`rails`,`sel`,`spare`,`msl`,`chaff`,`xm`,`flares`,`base`,`alive`,`over`,`stats`,`hitT`],r6=(e,t)=>{let n={};for(let r in e)t.includes(r)||(n[r]=e[r]);return n};function i6(e,t,n={}){for(let n of n6)e[n]=t[n];Object.assign(e.sw,t.sw,n.sw),e.air=t.air;for(let t of e.air)t.T=dv[t.type];Object.assign(e.trk,t.trk),e.trk.who=e.air.find(e=>e.id===t.trk.who)||null,Object.assign(e.cmd,t.cmd),Object.assign(e.radio,t.radio);let r=n.gun&&{az:e.pd.az,el:e.pd.el,fire:e.pd.fire};if(Object.assign(e.pd,t.pd,r),t.mod&&Object.assign(e.mod,t.mod),t.art){Object.assign(e.art,t.art);for(let t of e.art.ground)t.U=fy[t.type]}}var a6=class{constructor(e){this.cb=e,this.role=null,this.peer=!1,this.recent={},this.t=0,this.urls=[]}get ok(){return!1}get guest(){return this.role===`guest`}tx(e,t){}host(){return this.role=`host`,this.code=String(1e3+Math.random()*9e3|0),this.peer=!1,this.code}join(e){this.role=`guest`,this.code=String(e).trim(),this.peer=!1,this.tx(`hi`),clearInterval(this.iv),this.iv=setInterval(()=>{if(this.peer||!this.guest)return clearInterval(this.iv);this.tx(`hi`)},1500)}leave(){this.tx(`bye`),this.role=null,this.code=null,this.peer=!1,this.cb.status?.()}rx(e){if(!this.code||e.code!==this.code||e.from===this.role)return;let t=!this.peer;this.last=performance.now(),e.k===`bye`?(this.peer=!1,this.cb.bye()):(this.peer=!0,this.role===`host`?e.k===`hi`?(this.tx(`ok`),this.cb.joined(t)):e.k===`op`&&this.cb.op(e.d[0],e.d[1]):e.k===`start`?this.cb.start(e.d):e.k===`s`?this.cb.snap(e.d):e.k===`end`?this.cb.end(e.d):e.k===`menu`&&this.cb.menu(),t&&this.cb.status?.())}op(e,t){e===`s`&&(this.recent[t[0]]=[t[1],performance.now()]),this.tx(`op`,[e,t])}send(e,t,n,r){if(this.say=this.say||[],this.t+=t,this.t<1/15)return;this.t=0;let i=e.log.slice(this.ln||0);this.ln=e.log.length,this.tx(`s`,{p:function(e){let t={sw:e.sw,air:e.air.map(e=>r6(e,[`T`])),trk:{...e.trk,who:e.trk.who?.id??null},cmd:{wcs:e.cmd.wcs,fault:e.cmd.fault,badChan:e.cmd.badChan,viol:e.cmd.viol},pd:r6(e.pd,[`shots`]),radio:r6(e.radio,[`q`,`up`,`calls`])};for(let n of n6)t[n]=e[n];return e.mod&&(t.mod=r6(e.mod,[])),e.art&&(t.art={...r6(e.art,[`spots`]),ground:e.art.ground.map(e=>r6(e,[`U`]))}),t}(e),fx:this.fx||[],log:i,paused:n,speed:r}),this.fx=[]}collect(e){(this.fx||=[]).push(...e.filter(e=>e.k!==`spark`||Math.random()<.3))}take(e,t,n){let r=performance.now(),i={};for(let e in this.recent)r-this.recent[e][1]<450?i[e]=this.recent[e][0]:delete this.recent[e];i6(e,t.p,{sw:i,gun:n})}},o6={sam:{name:`Missile cabin`,keys:[[`1 2 3 4`,`Seat, search, track and launch views`],[`F`,`IFF challenge at the cursor`],[`T`,`Lock on to the target at the cursor, or break lock`],[`Double-click`,`Lock on to a contact on the scope`],[`Space`,`Launch`],[`H`,`Detonate missiles in flight`],[`Tab`,`Next rail`],[`R, L`,`Warm up, reload the selected rail`],[`X`,`Transmitter: RADIATE or DUMMY`],[`C`,`Next channel`],[`M`,`Both MTI filters`],[`G`,`Slew the tracker to the cursor`],[`B`,`Elevation search`],[`A D, W S, Q E`,`Bearing, elevation and range wheels (Shift for fine)`],[`Y`,`Auto track switches, for hand tracking`]],text:[[`How an engagement goes`,`Click a contact on the search scope, then press F to challenge it. Double-click it, or press T, to lock on. When IN ZONE lights, press Space.`],[`Tracking by hand`,`Press G to swing the tracker to the cursor and B to search for its height. Centre the blip on both scopes with the wheels, then press Y.`],[`When it gets hard`,`Chaff shows as extra blips that slow down: the MTI filter removes them, but it also hides aircraft flying across your beam. Jamming washes out the scopes: change channel. Radar hunters fire at your tracker while it transmits: set it to DUMMY until their missile loses you.`],[`Orders and failures`,`Headquarters gives weapon orders. FREE: fire at any hostile. TIGHT: challenge with IFF first. HOLD: only fire if attacked. Equipment can fail in a fight. The crew tells you what broke and what to do.`]]},gun:{name:`Gun and heat seekers`,keys:[[`5`,`Go to the gun`],[`Mouse`,`Aim`],[`Left button`,`Fire (or Space)`],[`Right button`,`Hold to zoom`],[`T`,`Lock on to the aircraft near the crosshair`],[`F`,`IFF challenge`],[`C`,`Switch between gun and heat seekers`],[`W A S D`,`Aim with the keyboard`]],text:[[`Shooting with the gun`,`Lock on with T. An orange circle shows where to aim so the shells and the aircraft arrive together. Keep the crosshair on the circle and fire inside about 2.5 km. Short bursts stop it overheating.`],[`Heat seekers`,`Keep the target in the dashed ring until the tone rises, then fire. They reach about 6 km. Jets drop flares, which work best against shots from the front, so fire from behind.`],[`Finding targets`,`Arrows at the edge of the screen point to aircraft within 11 km.`]]},mod:{name:`Digital battery`,keys:[[`6`,`Go to the console. Press again for a closer look`],[`Click, Tab`,`Select a track`],[`Space`,`Engage the selected track`],[`G`,`Turn the radar a quarter turn`],[`C`,`One or two missiles per target`],[`J`,`Declare an unknown track hostile`],[`H`,`Destroy your missiles in flight`]],text:[[`Reading the map`,`The blue wedge is what the radar sees. Yellow is unknown, red is hostile, blue is friendly and green is civilian. The line on a track shows where it will be in 25 seconds.`],[`Fighting several at once`,`Switch MASTER ARM on, select a red track and press ENGAGE. Select the next one straight away: up to six missiles can fly together, and each finds its own target at the end.`],[`Automatic mode`,`In AUTO the battery engages declared hostiles inside 27 km by itself. It will not judge which target matters most, so watch your missile count.`]]},art:{name:`Artillery`,keys:[[`7`,`Go to the guns. Press again for a closer look`],[`Click, Tab`,`Pick a target on the map`],[`B`,`Best charge: chooses the charge and aims`],[`G`,`Compute the aim again with the current charge`],[`L`,`Load`],[`Space`,`Fire`],[`R`,`Apply the spotter's correction`],[`M`,`Relocate the guns`],[`X`,`Next shell type`],[`C`,`Next charge`],[`Z`,`Howitzers or rockets`],[`H`,`Heat camera on the drone`],[`A D, W S, Q E`,`Bearing, elevation and fuze wheels`]],text:[[`Hitting a target`,`Pick it, press BEST CHARGE, LOAD, then FIRE. The computer does not know the wind, so the first shells usually miss a little. The spotter tells you by how much. Press APPLY CORRECTION, load and fire again.`],[`Moving targets`,`COMPUTE aims at where the target will be. Press it again just before you fire, because the target keeps moving while you load.`],[`Which shell`,`<b>HE</b> bursts on the ground and is the one for tanks. <b>AIR</b> bursts above the ground and sprays a wide area: good for lorries, guns and low helicopters. <b>SMOKE</b> blinds enemy guns near where it lands. <b>LIGHT</b> hangs under a parachute and lights up the ground at night. <b>Rockets</b> cover a wide area quickly but are not precise.`],[`Helicopters`,`Click ahead of the helicopter on the map, choose AIR and fire. The shell goes off when it passes close.`],[`Staying alive`,`Enemy guns work out where you are after a few salvos, and each of their shots lands closer. When INCOMING lights, press RELOCATE.`]]},radio:{name:`Radio and telephone`,keys:[[`8`,`Look up at the radio`],[`U`,`Pick up or put down the microphone`],[`Hold 1 to 6`,`Say a message from the list. Let go early and it is cut off`],[`I`,`Next channel`],[`P`,`Other band, against jamming`],[`O`,`Answer the telephone`]],text:[[`Who is on each channel`,`<b>HQ</b>, headquarters: report contacts, ask permission to fire, ask for more missiles. <b>AIR</b>, the air base: ask whether a contact is one of ours. <b>SPOT</b>, spotters in the hills: they see low aircraft your radar cannot, and mark them on the scope. <b>CREW</b>: they warm up, reload, move and repair for you.`],[`Answers take time`,`Stay on the channel until the answer comes. If you leave, CALLING lights and they repeat it for about half a minute.`],[`Pointing at an aircraft`,`Messages about a contact use the aircraft you have locked, the one under your cursor, or the track you selected.`],[`Permission to fire`,`On TIGHT or HOLD orders, headquarters can clear you for one aircraft. Challenge it with IFF first. A shot with permission never counts as breaking orders.`],[`Jamming and squelch`,`An escort jammer fills one band with static. Change BAND, and change again when they find you. SQUELCH cuts background hiss, but set high it also cuts off weak stations.`],[`Telephone`,`Headquarters rings with warnings. A wire cannot be jammed.`]]},all:[[`V`,`Outside, missile and target cameras`],[`N`,`Time speed: 1, 2, 4 times or half`],[`K`,`Tips on or off`],[`Right-drag, scroll`,`Look around and zoom`],[`Esc`,`Pause`]]},s6=e=>String(Math.round((e*57.29578+360)%360)%360).padStart(3,`0`),c6=e=>Math.atan2(Math.sin(e),Math.cos(e));function l6(e,t,n,r){let i=e.radio;if(i.tx)return{t:`Keep holding until the bar is full.`};if(!i.up)return{t:`${r} Press U to pick up the microphone.`,c:`r_talk`,k:`u`};if(e.sw.rCh!==t)return{t:`Press I until the ${by[t].name} channel is chosen.`,c:`rCh`,k:`i`};if(i.jammed(e))return{t:`The radio is jammed. Press P for the other band.`,c:`rBand`,k:`p`};if(i.q.some(e=>e.net===t)||i.rx)return{t:`Wait for the answer. Stay on this channel.`};let a=i.options(e,`sam`),o=a.findIndex(e=>e.key===n);return o<0||a[o].why?null:{t:`Hold ${o+1}: "${a[o].text}"`,k:`say:`+n}}var u6=[[`NEXT TARGET`,`a_next`],[`BEST CHARGE`,`a_best`],[`RELOCATE`,`a_move`],[`APPLY CORRECTION`,`a_corr`],[`COMPUTE`,`a_lay`],[`Press LOAD`,`a_load`],[`FIRING CIRCUIT`,`aArm`],[`Ready. Fire`,`a_fire`],[`TURN RADAR`,`m_face`],[`MASTER ARM`,`mArm`],[`Select a red`,`m_next`],[`Press ENGAGE`,`m_engage`]],d6=e=>u6.filter(([t])=>e.includes(t)).sort((t,n)=>e.indexOf(t[0])-e.indexOf(n[0]))[0]?.[1],f6={recon:{school:`train`,steps:[`Stay on the search scope. The jet appears as a small arc on the right (east) edge.`,`Click it, press F to check it, then press T to lock on. Do this early, because it is very fast.`,`As soon as IN ZONE lights, press Space. Fire a second missile straight after the first.`,`A second jet comes later from the left (west). Do the same again.`],watch:`If you wait too long it flies over you, and a missile cannot catch it from behind.`},silent:{school:`radioschool`,steps:[`Click a contact on the scope. IFF will not help here: our jets cannot answer it.`,`Press U for the microphone, then I until the Air base channel is chosen.`,`Hold 1 to ask if it is ours, and wait for the answer.`,`Not ours? Press T to lock on, and Space when IN ZONE lights. Ours? Leave it and click the next one.`],watch:`Shooting down one of our jets ends the mission. Ask about every contact.`},strike:{school:`train`,steps:[`Click each contact and press F. FRIEND and CIVIL must be left alone.`,`NO REPLY means hostile. Press T to lock on.`,`Press Space when IN ZONE lights, and keep the lock until the missile hits.`,`Then take the next one. Always pick the hostile closest to the base.`],watch:`An airliner and one of our jets fly through the middle of this. Never fire before you press F.`},valley:{school:`train`,steps:[`Low fliers hide behind hills, so they appear late and close. Keep looking right and left near the centre of the scope.`,`Ask the spotters for help: U, then I until Spotters, then hold 1. They mark what they see on your scope.`,`Turn FUZE to LOW on the launch panel, so the ground does not set off your missile.`,`Lock with T and fire at once. If one gets inside 4 km, press 5 and use the gun.`],watch:`They come back into view for only a short time. Have the missiles warm before they arrive.`},hunter:{school:`train`,steps:[`If the scopes fill with snow you are being jammed. Press C to change channel until they clear.`,`Lock and fire as usual: click, F, T, Space.`,`When you hear MISSILE INBOUND, press X. Your tracker stops sending and their missile loses you.`,`Wait until the warning ends, press X again and lock on again.`],watch:`If you keep sending while their missile flies in, it destroys your battery.`},watch:{school:`train`,steps:[`It is dark and anything can come. Take one contact at a time.`,`Click it, press F, and if there is no reply press T, then Space when IN ZONE lights.`,`Between contacts, reload: Tab picks a rail, L reloads it and R warms it up. The crew does it all for you if you ask on the radio.`,`Low and close? Press 5 for the gun.`],watch:`Twelve contacts is a lot. Save missiles for the ones that threaten the base.`},leakers:{school:`gunschool`,steps:[`Follow the orange arrow at the edge of the screen to find the aircraft.`,`Aim near it and press T to lock. Press F to check that it is not ours.`,`Far away? Press C for heat seekers, hold the target in the ring, and fire when the tone rises.`,`Close? Press C for the gun, put the crosshair on the orange circle and fire short bursts.`],watch:`One of our jets passes through. Long bursts overheat the gun.`},fullsky:{school:`modschool`,steps:[`Lift the red cover and switch MASTER ARM on.`,`Wait for tracks to turn red. Press Tab to pick one and Space to fire at it.`,`Do not wait for the hit. Press Tab and fire at the next one.`,`Nothing on the map? Press G to turn the radar: the second wave comes from the left (west).`],watch:`You have a limited number of missiles. One per target is usually enough.`},column:{school:`artschool`,steps:[`Press Tab to pick a vehicle, then B to aim at it.`,`Press L to load. Wait about five seconds.`,`The vehicles move, so press G to aim again, then Space to fire.`,`Missed? Press R to correct, then load and fire again.`,`If a helicopter comes, press 5 and use the gun.`],watch:`Stop the tanks first. They do the most harm when they reach the base.`},nightguns:{school:`artschool`,steps:[`Press H for the heat camera, so you can see in the dark.`,`Press Tab to pick a gun, B to aim, L to load and Space to fire.`,`Press R to correct after the first shells land, then load and fire again.`,`When INCOMING lights, press M to move your guns. Then press B and carry on.`],watch:`Staying in one place for too long is what loses this mission.`},combined:{school:`train`,steps:[`Start on the missiles (1): click a contact, F, T, then Space.`,`When the sky is quiet, press 7 and shell the vehicles: Tab, B, L, Space.`,`Many aircraft at once? Press 6 and use the digital battery. Its AUTO mode can guard the sky while you shell.`,`Anything very close: press 5 for the gun.`],watch:`Do the four schools first. This is the hardest mission.`}},p6=e=>f6[e.id]||(e.sys?.includes(`art`)&&!e.sys.includes(`sam`)?f6.column:e.sys?.includes(`mod`)&&!e.sys.includes(`sam`)?f6.fullsky:e.sys&&!e.sys.includes(`sam`)?f6.leakers:f6.strike),m6=matchMedia(`(pointer: coarse)`).matches||/[?&]touch\b/.test(location.search),h6={Tab:`NEXT`,Space:`FIRE`,F:`IFF`,T:`LOCK`,L:`LOAD`,U:`Radio`,V:`Outside`,N:`Speed`,O:`ANSWER`,P:`the other band`,K:`tips`},g6={sam:{X:`RADAR`,C:`CHANNEL`,R:`WARM UP`,G:`SLEW`,H:`DETONATE`},gun:{C:`WEAPON`},mod:{G:`TURN`,H:`CEASE`,J:`HOSTILE`,C:`SALVO`},art:{B:`BEST`,G:`AIM`,R:`CORRECT`,M:`MOVE`,X:`SHELL`,H:`HEAT`,C:`CHARGE`}},_6={1:`Seat`,2:`Search`,3:`Track`,4:`Launch`,5:`Gun`,6:`Digital`,7:`Artillery`,8:`Radio`};function v6(e,t=`sam`){if(!m6||!e)return e;let n={...g6.art,...g6.mod,...g6.sam,...g6[t],...h6};return e.replace(/Lift the (?:red )?cover and switch (?:the LAUNCH CIRCUIT to ARM, on the right desk|MASTER ARM on|the FIRING CIRCUIT to ARM)/,`Tap ARM`).replace(/lift the red cover and switch MASTER ARM on/,`tap ARM`).replace(/Lift the LAUNCH cover and press the button, or press Space/,`Tap FIRE`).replace(/lift the cover and press the button, or press Space/,`tap FIRE`).replace(/^(Arm the LAUNCH CIRCUIT|Arm the FIRING CIRCUIT).*/,`Tap ARM. The launch button is dead until you do.`).replace(`Lock with T`,`Press T`).replace(`who it is (IFF)`,`who it is`).replace(/^Hold (\d):/,`Hold line $1:`).replace(`Move the mouse to aim.`,`Drag on the screen to aim.`).replace(`Hold the right mouse button to zoom.`,`Tap ZOOM to look closer.`).replace(/Hold the left mouse button or Space to fire/,`Hold FIRE to shoot`).replace(/Fire with the left button or Space/,`Tap FIRE`).replace(/<b>Hold<\/b> the number beside (".*?") \(or hold the mouse on it\)/,`<b>Hold</b> your finger on $1`).replace(`Hold the number, or the mouse, to talk. U closes this.`,`Hold a line to say it.`).replace(`, or scroll over it`,` on its right side`).replace(/Click once to lift/,`Tap once to lift`).replace(/ \(or double-click[^)]*\)/,``).replace(/,? or (?:the )?([UO]) key,?/g,``).replace(/ \((?:or )?[^()]*\b(?:[A-Z]|Tab|Space)\b[^()]*\)/g,``).replace(/ \([1-8]\)/g,``).replace(/,? or (?:press )?(?:Space|Tab)\b/g,``).replace(/Double-click it, or press T,/,`Tap LOCK`).replace(/[Dd]ouble-click/g,`double-tap`).replace(/([Pp]ress|then|or) I until (?:the )?(.*?)( channel is chosen| channel| is|, then)/g,(e,t,n,r)=>`${t===`Press`?`Tap`:t===`press`?`tap`:t+` tap`} ${n}${r===`, then`||/ is( chosen)?$/.test(r)?r===`, then`?` at the top of the list, then`:` at the top of the list`:r}`).replace(/\b([Pp])ress ([1-8])\b/g,(e,t,n)=>`${t===`P`?`T`:`t`}ap ${_6[n]}`).replace(/\b([Hh])old ([1-6])\b/g,`$1old line $2`).replace(/\b(Tab|Space|[BCFGHJKLMNOPRTUVX])\b(?!')/g,(e,t)=>n[t]||e).replace(/\bClick/g,`Tap`).replace(/\bclick/g,`tap`).replace(/\bPress(?=\b)/g,`Tap`).replace(/\bpress(?=\b)/g,`tap`).replace(/tap (\w+) to (\w+) for/,`tap $1 to $2 for`)}var y6={sam:[[`f`,`IFF`],[`t`,`LOCK`],[`Tab`,`NEXT`],[`r`,`WARM UP`],[`l`,`LOAD`],[`x`,`RADAR`],[`c`,`CHANNEL`],[`arm`,`ARM`]],gun:[[`f`,`IFF`],[`t`,`LOCK`],[`c`,`WEAPON`],[`zoom`,`ZOOM`]],mod:[[`Tab`,`NEXT`],[`g`,`TURN`],[`c`,`SALVO`],[`mArm`,`ARM`]],art:[[`Tab`,`NEXT`],[`b`,`BEST`],[`g`,`AIM`],[`l`,`LOAD`],[`r`,`CORRECT`],[`m`,`MOVE`],[`h`,`HEAT`],[`aArm`,`ARM`]]},b6=class{constructor(e,t){this.box=e,this.special=t}key(e,t){dispatchEvent(new KeyboardEvent(t,{key:e,bubbles:!0}))}add(e,t,n=``){let r=document.createElement(`button`);r.textContent=t,r.className=n,r.dataset.k=e;let i=()=>{r.down&&(r.down=!1,r.classList.remove(`dn`),e.length<2||e===`Tab`)&&this.key(e,`keyup`)};r.addEventListener(`pointerdown`,t=>{t.preventDefault(),r.setPointerCapture?.(t.pointerId),r.down=!0,r.classList.add(`dn`),globalThis.webkit?.messageHandlers?.haptic?.postMessage(e===` `?2:1),e.length<2||e===`Tab`?this.key(e,`keydown`):this.special(e)});for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])r.addEventListener(e,i);return this.box.append(r),r}show(e){if(this.st!==e){this.st=e,this.box.textContent=``;for(let[t,n]of y6[e]||[])this.add(t,n);y6[e]&&this.add(` `,`FIRE`,`fire`)}}lit(e){for(let t of this.box.children)t.classList.toggle(`on`,!!e(t.dataset.k))}},Y=e=>document.querySelector(e),x6=Y(`#v`),S6=new sv({canvas:x6,antialias:!0,powerPreference:`high-performance`});S6.toneMapping=4,S6.toneMappingExposure=1,S6.shadowMap.enabled=!0,S6.shadowMap.type=1;var C6=new v3(Y(`#hud`)),w6=new dp(58,1,.03,20),T6=new dp(50,1,1,1e5),E6=new dp(18,4/3,5,1e5),eb=new b4,tb,nb,rb,ib,X,ab,ob,Z=`sam`,sb=[],cb=null,lb=!0,ub=!0,db=0,fb=null,pb=1,mb=-1,hb=1,gb=0,_b=(()=>{try{return JSON.parse(localStorage.samsim||`{}`)}catch{return{}}})(),vb=()=>{try{localStorage.samsim=JSON.stringify(_b)}catch{}},yb={yaw:0,pitch:0,z:1},bb=new B,xb=new B(0,1.2,-.8),Sb={a:2.5,e:.14,d:95};async function Cb(e){let t=new Uint8Array(await(await fetch(new URL(`./data/`+e,document.baseURI))).arrayBuffer());return t[0]===31&&t[1]===139?new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()):t}var wb=e=>{for(let t of document.querySelectorAll(`.sheet`))t.classList.toggle(`show`,t.id===e)};document.documentElement.classList.toggle(`touch`,m6),m6&&addEventListener(`visibilitychange`,()=>{document.hidden&&X&&!ub&&sx()});var Tb=m6&&new b6(Y(`#pad`),e=>{if(e===`zoom`)c5=!c5;else{let t=p8()?.ctl[e];t&&(t.open=!X.sw[e]),vx(e,+!X.sw[e])}});if(/^https?:$/.test(location.protocol)&&`serviceWorker`in navigator){let e=navigator.standalone||matchMedia(`(display-mode: fullscreen), (display-mode: standalone)`).matches,t=e=>{m6&&(Y(`#home`).hidden=!e,Y(`#home`).textContent=Y(`#turn .home`).textContent=e)};if(m6&&!e)t(`To install: tap Share, then Add to Home Screen. Then open it once from the icon while online, to save it for offline play.`);else{let e=navigator.serviceWorker.controller;e||t(`Saving the game for offline play. Keep it open.`),navigator.serviceWorker.register(`./sw.js`).catch(()=>{}),e||navigator.serviceWorker.ready.then(()=>t(`Saved: the game now works without internet.`))}}var Eb=()=>e2[_b.lvl]?_b.lvl:`easy`,e8=e=>{_b.lvl=e,vb(),Y(`#lvl`).value=e;for(let t of document.querySelectorAll(`#blv button`))t.classList.toggle(`on`,t.dataset.k===e),t.setAttribute(`aria-pressed`,t.dataset.k===e)};for(let e in e2){let t=document.createElement(`option`);t.value=e,t.textContent=e2[e].name,Y(`#lvl`).append(t);let n=document.createElement(`button`),r=document.createElement(`span`);n.dataset.k=e,r.textContent=e2[e].sub,n.append(e2[e].name,r),n.onclick=()=>e8(e),Y(`#blv`).append(n)}Y(`#lvl`).onchange=()=>e8(Y(`#lvl`).value),e8(Eb());function t8(e,t){let n=p6(e),r=p2.find(e=>e.id===n.school);Y(`#btitle`).textContent=e.name,Y(`#bsub`).textContent=e.brief||e.sub,Y(`#bsteps`).innerHTML=``;for(let t of n.steps){let n=document.createElement(`li`);n.textContent=v6(t,e.start===4?`gun`:e.start===5?`mod`:e.start===6?`art`:`sam`),Y(`#bsteps`).append(n)}Y(`#bwatch`).textContent=v6(n.watch),Y(`#bschool`).textContent=r.name,Y(`#bschool`).onclick=()=>Q.guest?p5(`Your friend starts missions.`):o8(r.id),Y(`#bgo`).textContent=t?`Resume`:`Start mission`,Y(`#bgo`).onclick=()=>t?cx():o8(e.id),Y(`#bback`).onclick=()=>wb(t?`pause`:`menu`),Y(`#blv`).previousElementSibling.textContent=t?`Difficulty, from the next start`:`Difficulty`,e8(Eb()),wb(`brief`)}var n8=()=>_b.mine||=[],r8=e=>p2.find(t=>t.id===e)||n8().find(t=>t.id===e)&&T3(n8().find(t=>t.id===e));function i8(e,t,n){let r=document.createElement(`button`),i=(e,t)=>{let n=document.createElement(t);return n.textContent=e,n};if(r.append(i(t.name,`b`),i(t.sub,`span`),i(_b[t.id]?t.train?`Done`:`Best `+_b[t.id]:``,`em`)),r.onclick=()=>t.train?o8(t.id):t8(t),n){let t=document.createElement(`div`);t.style.cssText=`display:grid;grid-template-columns:1fr auto;align-items:center`,t.append(r,n),e.append(t)}else e.append(r)}function a8(){if(Q.guest&&Q.peer)ub=!0,wb(`co`);else{ub=!0,t7(),eb.quiet(),S8(),wb(`menu`);for(let e of[`#ms0`,`#ms`,`#ms2`])Y(e).innerHTML=``;for(let e of p2)i8(Y(e.train?`#ms0`:`#ms`),e);i8(Y(`#ms`),{id:`watch`,name:`Night watch`,sub:`Twelve random contacts in the dark. A different raid every time.`}),Y(`#mine`).style.display=n8().length?``:`none`;for(let e of n8()){let t=document.createElement(`button`);t.textContent=`Edit`,t.style.cssText=`width:auto;padding:6px 14px;border:1px solid var(--line)`,t.onclick=()=>{wb(`ed`),ob.open(e)},i8(Y(`#ms2`),T3(e),t)}Q.role===`host`&&Q.tx(`menu`)}}function o8(e,t){eb.start(),eb.master.gain.value=Y(`#mute`).checked?0:.7,eb.speak=Y(`#voices`).checked&&!Y(`#mute`).checked,t7(),hb=t?.seed??Math.random()*1e9|0,ab=(typeof e==`object`?e:t?.def)||(e===`watch`?function(e){let t=e,n=()=>(t=t*16807%0x7fffffff)/0x7fffffff,r=[],i=8,a=[`striker`,`striker`,`cruise`,`recon`,`heli`,`bomber`,`weasel`,`jammer`,`airliner`,`friendly`];for(let e=0;e<12;e++){let e=a[n()*Math.min(a.length,10)|0],t=(n()<.6?90:270)+(n()-.5)*24,o={t:i,type:e,az:t,d:50};e===`cruise`?(o.low=130,o.d=35):e===`heli`?(o.low=90,o.d=15):o.alt=e===`recon`?14e3:e===`bomber`||e===`airliner`?9500:4800+n()*2500,(e===`airliner`||e===`friendly`)&&(o.pass=!0,o.to=[(n()-.5)*14,(n()-.5)*20]),e===`weasel`&&(o.to=[0,0]),r.push(o),i+=18+n()*42}return{id:`watch`,name:`Night watch`,sub:``,wx:`night`,need:40,spare:12,brief:`Twelve contacts, any type, any order. Hold the sector.`,spawns:r}}(hb):r8(e));let n=t?t.wx:Y(`#wx`).value;n&&(ab={...ab,wx:n}),s8=ab,c8=t?t.lvl||`real`:Eb(),ab=function(e,t){let n=e2[t]||t2;if(n===t2)return e;let r={...n,id:t};if(e.train)return{...e,lv:{...r,v:(1+n.v)/2,spare:0,ready:!1}};let i=e=>e?.map(e=>({...e,t:e.t==null?e.t:e.t*n.gap}));return{...e,lv:r,spawns:i(e.spawns),ground:i(e.ground),orders:i(e.orders),phone:i(e.phone),need:Math.round((e.need??50)*(n.calm?.6:.85)),spare:(e.spare??6)+n.spare,wind:e.wind?.map(e=>e*(n.calm?.4:.7))}}(ab,c8);let r=t?t.cold:ab.train&&!ab.steps||Y(`#cold`).checked,i=t?t.faults:Y(`#faults`).checked&&c8!==`easy`;X=new f2(tb,ab,hb,!r,i),X.passive=Q.guest,X.cur.az=1.57,nb.reset(),nb.wxk!==X.wx&&(nb.wxk=X.wx,nb.setWx(X.wx)),rb.gain.value={night:4.5,rain:1.35}[X.wx]||1,ex=0,Y(`#log`).innerHTML=``,sb=ab.train?S4(ab):[],mb=ab.train?0:-1,X.mod&&f8(`mod`),X.art&&f8(`art`);for(let e of Object.values(d8))for(let t in e.ctl)e.ctl[t].open&&(e.ctl[t].open=!1);fb=null,nx=100,ox(1),_5=null,v5.t=void 0,_8(),Z=``,y8(ab.start||0),bb.copy(m8()[db]?.p||bb),tx=ub=!1,wb(``),ab.brief&&!Q.guest&&X.say(ab.brief,`radio`),window.__sim=X,x6.focus(),u8=X.pd,Q.role===`host`&&(Q.ln=0,Q.fx=[],Q.tx(`start`,l8()))}var s8,c8=`easy`,l8=()=>{let e={...s8};return delete e.done,{id:ab.id,def:ab.custom||ab.id===`watch`?e:null,seed:hb,lvl:c8,wx:X.wx,cold:!1,faults:!1}},u8,d8={},f8=e=>d8[e]||=(()=>{let t=new(e===`mod`?m3:h3)(S6,rb);return t.V=t.views(),t})(),p8=()=>d8[Z]||null,m8=()=>p8()?.V||d8.sam.V,h8=[``,``,``,``,`pd`,`mod`,`art`],g8=e=>X.sys.includes(e);function _8(){let e=[];g8(`sam`)&&e.push([0,`1 Seat`],[1,`2 Search`],[2,`3 Track`],[3,`4 Launch`]),g8(`pd`)&&e.push([4,`5 Gun`]),g8(`mod`)&&e.push([5,`6 Digital`]),g8(`art`)&&e.push([6,`7 Artillery`]),e.some(e=>e[0]!==4)&&e.push([7,`8 Radio`]),e.push([`o`,`V Outside`]),Y(`#vb`).innerHTML=``;for(let[t,n]of e){let e=document.createElement(`button`);e.textContent=m6?n.slice(2):n,e.dataset.v=t,e.onclick=()=>{y8(t),x6.focus()},Y(`#vb`).append(e)}}var v8=()=>Z===`gun`?[`sam`,`mod`,`art`].find(g8):Z;function y8(e){if(e===`o`)return rx(`o`);if(e===7){let e=v8()||[`sam`,`mod`,`art`].find(g8);e?rx(4,e):Ex(!0)}else if(e===4){if(!g8(`pd`))return p5(`This mission has no gun.`);rx(0,`gun`),x8()}else if(e===5||e===6){let t=h8[e];if(!g8(t))return p5(e===5?`This mission has no digital battery.`:`This mission has no artillery.`);rx(Z===t&&!fb?(db+1)%4:0,t)}else g8(`sam`)?rx(e,`sam`):Z!==`gun`&&rx(e)}var b8=!1;function x8(){if(!m6){b8=!0;try{x6.requestPointerLock?.()?.catch?.(()=>{})}catch{}}}function S8(){b8=!1,document.pointerLockElement&&document.exitPointerLock()}document.addEventListener(`pointerlockchange`,()=>{!document.pointerLockElement&&b8&&Z===`gun`&&!fb&&!ub&&sx()});var C8={press:e=>Q.guest?(Q.op(`p`,e),!0):X.press(e),put:(e,t)=>{X.sw[e]=t,Q.guest&&Q.op(`s`,[e,t])},wheel:(e,t)=>{X.wheel(e,t),Q.guest&&Q.op(`w`,[e,t])},cur:(e,t)=>{X.cur={az:e,r:t},Q.guest&&Q.op(`c`,[e,t])},aim:(e,t)=>{Q.guest?Q.op(`a`,[e,t]):X.art.setAim(e,t,X)}},Q=new a6({status:()=>E8(),joined:e=>{e&&(E8(),X&&!tx&&!ub&&m5(`Your friend has joined.`,`good`)),X&&ab&&!tx&&Y(`#menu`).classList.contains(`show`)===!1&&ab.id&&Q.tx(`start`,l8())},bye:()=>{E8(),Q.guest?(ub=!0,wb(`co`),Y(`#comsg`).textContent=`The other player left.`):m5(`Your friend has left.`,`warn`)},start:e=>o8(e.id,e),menu:()=>{ub=!0,t7(),wb(`co`),Y(`#comsg`).textContent=`Connected. Your friend is choosing a mission.`},op:(e,t)=>{X&&!ub&&(e===`p`?X.press(t):e===`s`?X.sw[t[0]]=t[1]:e===`w`?X.wheel(...t):e===`c`?X.cur={az:t[0],r:t[1]}:e===`a`?X.art?.setAim(t[0],t[1],X):e===`g`&&(X.pd.az=t[0],X.pd.el=t[1],X.pd.fire=!!t[2],T8=performance.now()))},snap:e=>{X&&!tx&&(Q.take(X,e,Z===`gun`&&!fb),X.log.push(...e.log),X.fx.push(...e.fx),pb=e.speed,e.paused!==w8&&(w8=e.paused,m5(w8?`Your friend paused the game.`:`Game resumed.`,`warn`)))},end:e=>{X&&(Object.assign(X,e),T5())}}),w8=!1,T8=0;function E8(){let e=Q.role===`host`;if(Y(`#cohost`).innerHTML=``,e){let e=document.createElement(`div`);e.id=`code`,e.textContent=Q.code,Y(`#cohost`).append(e)}else{let e=document.createElement(`button`);e.textContent=`Get a code`,e.onclick=()=>{Q.host(),E8()},Y(`#cohost`).append(e)}if(Y(`#comsg`).textContent=Q.ok?e?Q.peer?`Your friend is connected. Go back and choose a mission.`:`Waiting for your friend to join.`:Q.guest?Q.peer?`Connected. Your friend is choosing a mission.`:`Looking for that game.`:``:`Shared games need the game to be started with its dev server.`,Y(`#coleave`).style.display=Q.role?``:`none`,Y(`#courls`).innerHTML=``,e){let e=document.createElement(`p`);e.textContent=Q.urls.length?`On another computer on the same Wi-Fi, open: `+Q.urls.join(` or `):`This works between two windows on this computer. For a second computer on your Wi-Fi, start the game with "npm run coop" instead.`,Y(`#courls`).append(e)}}m6&&(Y(`#pz`).textContent=`Menu`,Q.ok||(Y(`#mkco`).style.display=`none`)),Y(`#mkco`).onclick=()=>{E8(),wb(`co`)},Y(`#cojb`).onclick=()=>{let e=Y(`#cocode`).value.trim();/^\d{4}$/.test(e)?(eb.start(),Q.join(e),E8()):Y(`#comsg`).textContent=`The code is four numbers.`},Y(`#coleave`).onclick=()=>{Q.leave(),X&&(X.passive=!1),E8()},Y(`#coback`).onclick=()=>{Q.guest&&Q.peer?Y(`#comsg`).textContent=`Your friend chooses the mission. Leave the shared game to play alone.`:(Q.guest&&Q.leave(),a8())};var ex=0,tx=!1,nx=100;function rx(e,t=Z){if(e===`o`){let e=ix(),t=ax();(fb=fb===null?`site`:fb===`site`&&e?`missile`:fb!==`target`&&t?`target`:null)?S8():Z===`gun`&&x8()}else{if(fb=null,t!==`gun`&&S8(),t!==Z){Z=t;let n=m8()[e];bb.copy(n.p),xb.copy(n.t)}db=e,yb.yaw=yb.pitch=0,yb.z=1}eb.outside=!!fb||Z===`gun`;let n=fb?`o`:Z!==`gun`&&db===4?7:Z===`sam`?db:Z===`gun`?4:Z===`mod`?5:6;for(let e of document.querySelectorAll(`#bar [data-v]`))e.classList.toggle(`on`,e.dataset.v===String(n))}var ix=()=>{let e=Z===`art`?X.art.shells.filter(e=>e.lead):[...X.msl,...X.xm];return e[e.length-1]},ax=()=>{if(Z===`mod`)return X.air.find(e=>e.id===X.mod.sel);if(Z===`gun`)return X.air.find(e=>e.id===X.pd.lock);if(Z===`art`){let e=X.art.point();return e?.g&&{...e.g,vx:1,vy:0,vz:0,T:{len:26},gr:1}}return X.trk.who},ox=e=>{pb=e,Y(`#ff`).textContent=`${m6?`Speed`:`N`} ${e===.5?`½`:e}×`,Y(`#ff`).classList.toggle(`on`,e!==1)};Y(`#ff`).onclick=()=>{if(Q.guest)return p5(`Your friend sets the speed.`);ox(pb===1?2:pb===2?4:pb===4?.5:1),x6.focus()};var sx=()=>{X&&!tx&&(ub=!0,S8(),eb.quiet(),wb(`pause`))},cx=()=>{ub=!1,wb(``),x6.focus(),Z===`gun`&&!fb&&x8()};Y(`#pz`).onclick=sx,Y(`#pr`).onclick=cx,Y(`#ps`).onclick=Y(`#ea`).onclick=()=>{if(Q.guest)return m5(`Your friend starts missions.`,`warn`);o8(s8.custom?s8:s8.id)},Y(`#pm`).onclick=Y(`#em`).onclick=a8;var lx=`menu`;function ux(e){let t=o6[e];Y(`#htabs`).innerHTML=``;for(let t in o6){let n=document.createElement(`button`);n.textContent=o6[t].name,n.classList.toggle(`on`,t===e),n.onclick=()=>ux(t),Y(`#htabs`).append(n)}Y(`#keys`).innerHTML=[...t.keys,...o6.all].map(([e,t])=>`<tr><td>${e}</td><td>${t}</td></tr>`).join(``),Y(`#guide`).innerHTML=t.text.map(([e,t])=>`<h3>${e}</h3><p>${t}</p>`).join(``)}Y(`#hk`).onclick=()=>{lx=`menu`,ux(`sam`),wb(`help`)},Y(`#pw`).onclick=()=>t8(s8,!0),Y(`#ph`).onclick=()=>{lx=`pause`,ux(Z||`sam`),wb(`help`)},Y(`#hb`).onclick=()=>wb(lx),Object.defineProperty(o6,"all",{enumerable:!1});var dx=new sm,fx=new z(-9,-9),px=null,mx=null,hx=null;function gx(){let e=p8();if(fb||ub||!e)return null;dx.setFromCamera(fx,w6);let t=dx.intersectObjects(e.hits,!1)[0];return hx=t?.uv,t?.object.userData.ctl?e.ctl[t.object.userData.ctl]:null}function _x(e){let t=p8()?.ctl[e];t&&(t.down=1),e===`r_talk`?(eb.click(`button`),Ex()):e===`r_phone`?(eb.click(`button`),X.radio.phone.ring?C8.press(e):p5(`The telephone is not ringing.`)):e===`ack`?(wx=!0,eb.click(`button`)):e===`ltest`?(ib.test=1,setTimeout(()=>ib.test=0,1200),eb.click(`button`)):(eb.click(`button`),C8.press(e)||(eb.click(`deny`),X.bus<.9?p5(`No power. Switch on MAIN POWER first.`):e===`lock`?bx():e===`unlock`?p5(`Nothing is locked.`):e===`slew`?p5(`The tracker is not ready yet.`):e===`p_lock`?p5(`Aim closer to an aircraft, then press T.`):e===`p_iff`?p5(`Aim at an aircraft to challenge it.`):e===`p_fire`?p5(X.pd.tubes?`Wait for the seeker to lock.`:`Heat seekers are reloading.`):e===`m_hostile`?p5(`Only an unknown track can be declared hostile.`):e===`m_next`?p5(`No tracks to select yet.`):e===`m_cease`?p5(`No missiles in flight.`):e===`a_corr`?p5(`No spotter report to apply yet. Fire first.`):e===`a_load`?p5(X.sw.aWeap?`Rockets load by themselves.`:X.art.loaded?`The guns are already loaded.`:`The crew is busy.`):e===`a_next`?p5(`No ground targets on the map.`):e===`a_move`?p5(`The guns are already moving.`):e===`iff`?p5(`The search radar must be transmitting.`):e===`prep`?p5(`That rail does not need warming up.`):e===`reload`&&p5(X.spare?`That rail is not empty.`:`No spare missiles left.`)))}function vx(e,t){let n=p8()?.ctl[e]||ib.ctl[e];X.sw[e]!==t&&(C8.put(e,t),eb.click(n?.kind===`rotary`?`rotary`:`toggle`))}function yx(e,t){vx(e.id,Math.max(0,Math.min(e.n-1,X.sw[e.id]+t)))}var bx=()=>{X.trkReady?X.radiating||p5(`The tracker is not transmitting. Turn TRANSMITTER to RADIATE, or press X.`):p5(`The tracker needs TRACKER POWER and a few seconds to warm up.`)},xx={az:.0016,el:.0012,r:26,gaz:5e-4,gel:5e-4,gtm:.012};function Sx(e,t){C8.wheel(e,t*xx[e]);let n={az:`autoAz`,el:`autoEl`,r:`autoRng`}[e];n&&X.sw[n]&&C8.put(n,0),(Cx=(Cx||0)+Math.abs(t))>14&&(Cx=0,eb.click(`wheel`))}var Cx=0,wx=!1;x6.addEventListener(`contextmenu`,e=>e.preventDefault()),x6.addEventListener(`pointerdown`,e=>{if(m6){if(a5.set(e.pointerId,e),x6.setPointerCapture(e.pointerId),a5.size===2){let[e,t]=[...a5.values()];mx=null,o5={d:Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY),z:yb.z,o:Sb.d,f:$.d};return}if(a5.size>2)return}if(cb){mx={x:e.clientX,y:e.clientY,look:1};return}if(ub)return;if(Tx(e),m6&&Z===`gun`&&!fb){mx={x:e.clientX,y:e.clientY,look:1};return}if(Z===`gun`&&!fb){b8&&!document.pointerLockElement&&x8(),e.button===2?c5=!0:e.button===0&&s5(!0);return}x6.setPointerCapture(e.pointerId);let t=e.button===0?gx():null;if(mx={x:e.clientX,y:e.clientY,c:t,look:!t},t){if(t.open===!1)t.open=!0,eb.click(`guard`),mx=null;else if(t.kind===`toggle`)/^(auto|elScan)/.test(t.id)&&!X.sw[t.id]&&bx(),vx(t.id,+!X.sw[t.id]),/^(arm|aArm|mArm)$/.test(t.id)&&!X.sw[t.id]&&(t.open=!1);else if(t.kind===`button`)_x(t.id);else if(t.kind===`rotary`){let e=t.hit.getWorldPosition(new B).project(w6);yx(t,fx.x>=e.x?1:-1)}else if(t.id===`ppi`&&hx){let e=(hx.x*2-1)*1.04,t=(hx.y*2-1)*1.04,n=Math.hypot(e,t);n<1&&(C8.cur(Math.atan2(e,t),n*hv[X.sw.scale]*1e3),eb.click(`wheel`))}else if(t.id===`modmap`&&hx){let e=p8().at(hx);e&&_x(`m_sel`+e)}else if(t.id===`artmap`&&hx){let e=p8().at(hx);e&&(C8.aim(e.x,e.z),eb.click(`wheel`))}}});var Tx=e=>{fx.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),Y(`#tip`).style.left=Math.min(innerWidth-300,e.clientX+16)+`px`,Y(`#tip`).style.top=Math.min(innerHeight-44,e.clientY+20)+`px`};function Ex(e=!X.radio.up){X.radio.up=e,e||r5(),eb.hit(`bandpass`,1500,1.5,.25,.05),i5()}var e5=null,t5=``,n5=e=>{let t=X.radio.options(X,Z)[e];if(t&&!e5){if(t.why)return p5(t.why+`.`);e5=t.key,C8.press(`r_say:${t.key}:${Z}`)}},r5=()=>{e5&&(Q.guest||X.radio.tx)&&C8.press(`r_end`),e5=null};function i5(){let e=X.radio,t=Y(`#radio`),n=e.up&&!ub&&!cb&&!X.over,r=Y(`#rchip`),i=e.call.findIndex(Boolean),a=v6(ub||cb||X.over?``:e.phone.ring?`Telephone is ringing: press O`:i>=0?`${by[i].name} calling: press I to change channel`:``).replace(/: tap (ANSWER|I to change channel)$/,m6?`. Tap here`:`$&`);if(r.textContent!==a&&(r.textContent=a,r.style.display=a?`block`:`none`,r.onclick=()=>{X.radio.phone.ring?_x(`r_phone`):vx(`rCh`,X.radio.call.findIndex(Boolean)),x6.focus()}),t.style.display=n?`block`:`none`,t.className=Z===`gun`&&!fb?`gun`:``,!n){t5=``;return}let o=e.tx,s=e.options(X,Z),c=e.jammed(X)?`Jammed. Press P for the other band.`:`Hold the number, or the mouse, to talk. U closes this.`,l=JSON.stringify([X.sw.rCh,e.call,c,s.map(e=>o?.key===e.key?[e.key,1]:[e.text,e.why])]);if(l!==t5&&!(o&&t5)){t5=l,t.textContent=``;let n=document.createElement(`div`);n.className=`ch`,by.forEach((t,r)=>{let i=document.createElement(`button`);i.textContent=t.name,i.className=r===X.sw.rCh?`on`:e.call[r]?`call`:``,i.onclick=()=>{vx(`rCh`,r),x6.focus()},n.append(i)}),t.append(n),s.forEach((e,n)=>{let r=document.createElement(`button`),i=document.createElement(`i`),a=document.createElement(`b`),o=document.createElement(`span`);r.className=`o`,r.dataset.k=e.key,r.disabled=!!e.why,a.textContent=n+1,o.textContent=e.text+(e.why?` (${e.why.toLowerCase()})`:``),r.append(i,a,o),r.onpointerdown=e=>{e.preventDefault(),n5(n)},t.append(r)});let r=document.createElement(`small`);r.textContent=v6(c),t.append(r)}for(let e of t.querySelectorAll(`.o`))e.firstChild.style.width=o?.key===e.dataset.k?Math.min(100,o.t/o.len*100)+`%`:`0`}for(let e of[`pointerup`,`pointercancel`])addEventListener(e,()=>{e5&&r5()});addEventListener(`blur`,()=>{e5&&r5()});var a5=new Map,o5=null,s5=e=>{X.pd.weap===`gun`?X.pd.fire=e:e&&_x(`p_fire`)},c5=!1;addEventListener(`pointermove`,e=>{if(m6){if(!a5.has(e.pointerId))return;if(a5.set(e.pointerId,e),o5){if(a5.size<2)return;let[e,t]=[...a5.values()],n=o5.d/Math.max(20,Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY));cb?$.d=Math.max(.3,Math.min(9,o5.f*n)):fb?Sb.d=Math.max(18,Math.min(400,o5.o*n)):yb.z=Math.max(.35,Math.min(1.2,o5.z*n));return}if(Z===`gun`&&!fb&&!ub&&!cb&&X){if(!mx)return;let t=l5()/42*.0032;X.pd.aim((e.clientX-mx.x)*t,(mx.y-e.clientY)*t),mx.x=e.clientX,mx.y=e.clientY;return}}if(Tx(e),cb){mx&&($.yaw-=(e.clientX-mx.x)*.004,$.pitch=Math.max(-1.5,Math.min(1.5,$.pitch-(e.clientY-mx.y)*.004)),$.oy-=(e.clientX-mx.x)*.006,$.op=Math.max(-1.2,Math.min(1.4,$.op+(e.clientY-mx.y)*.005)),mx.x=e.clientX,mx.y=e.clientY);return}if(Z===`gun`&&!fb&&!ub&&X){let t=l5()/42*.0017;X.pd.aim(e.movementX*t,-e.movementY*t);return}if(!mx||ub)return;let t=e.clientX-mx.x,n=e.clientY-mx.y;mx.x=e.clientX,mx.y=e.clientY,mx.look?fb?(Sb.a-=t*.005,Sb.e=Math.max(-.05,Math.min(1.3,Sb.e+n*.004))):(yb.yaw=Math.max(-1.3,Math.min(1.3,yb.yaw-t*.0028*yb.z)),yb.pitch=Math.max(-.8,Math.min(.7,yb.pitch-n*.0028*yb.z))):mx.c.kind===`knob`?C8.put(mx.c.id,Math.max(0,Math.min(1,X.sw[mx.c.id]+(t-n)*.004))):mx.c.kind===`wheel`&&Sx(mx.c.ax,mx.c.ax.endsWith(`el`)?t*.4-n:t-n*.4)});var l5=()=>c5?13:42;for(let e of[`pointerup`,`pointercancel`])addEventListener(e,e=>{if(m6){if(!a5.delete(e.pointerId))return;a5.size||(o5=null),mx=null,fx.set(-9,-9)}else mx=null,e.button===2&&(c5=!1),X&&(X.pd.fire=!1)});x6.addEventListener(`dblclick`,e=>{ub||cb||(Tx(e),gx()?.id===`ppi`&&_x(`lock`))}),x6.addEventListener(`wheel`,e=>{if(e.preventDefault(),cb){$.d=Math.max(.3,Math.min(9,$.d*(1+e.deltaY*.001)));return}if(ub||Z===`gun`&&!fb)return;let t=gx(),n=Math.max(-60,Math.min(60,-e.deltaY));fb?Sb.d=Math.max(18,Math.min(400,Sb.d*(1-n*.003))):t?.kind===`knob`?C8.put(t.id,Math.max(0,Math.min(1,X.sw[t.id]+n*.002))):t?.kind===`wheel`?Sx(t.ax,n*.3):t?.kind===`rotary`?(t.acc=(t.acc||0)+n,Math.abs(t.acc)>45&&(yx(t,Math.sign(t.acc)),t.acc=0)):yb.z=Math.max(.35,Math.min(1.2,yb.z*(1-n*.003)))},{passive:!1});var u5={},d5={},f5=(e,t)=>{let n=X.sw[e]&&X.sw[t]?0:1;vx(e,n),vx(t,n)};addEventListener(`keydown`,e=>{if(e.metaKey||e.ctrlKey||/^(INPUT|SELECT)$/.test(e.target.tagName)&&e.target.type!==`range`&&e.target.type!==`checkbox`)return;let t=e.key.toLowerCase();if(cb)t===`escape`?n7():t===` `?(e.preventDefault(),Y(`#rplay`).click()):t===`f`?Y(`#rfol`).click():(u5[t]=!0,`wasdqe`.includes(t)&&($.follow=null));else if(t===`escape`)Y(`#help`).classList.contains(`show`)?wb(lx):Y(`#pause`).classList.contains(`show`)?cx():ub||sx();else if(!ub&&X&&([`tab`,` `,`arrowup`,`arrowdown`,`arrowleft`,`arrowright`].includes(t)&&e.preventDefault(),u5[t]=!0,!e.repeat)){if(X.radio.up&&`123456`.includes(t))n5(t-1);else if(`12345678`.includes(t))y8(t-1);else if(t===`u`)Ex();else if(t===`i`)vx(`rCh`,(X.sw.rCh+1)%4);else if(t===`p`)vx(`rBand`,+!X.sw.rBand);else if(t===`o`)_x(`r_phone`);else if(t===`v`)rx(`o`);else if(t===`n`)Y(`#ff`).click();else if(t===`k`)lb=!lb,p5(lb?`Tips on.`:`Tips off. Press K to bring them back.`);else if(Z===`gun`)t===`t`?_x(`p_lock`):t===`f`?_x(`p_iff`):t===`c`||t===`tab`?_x(`p_weap`):t===` `&&s5(!0);else if(Z===`mod`)t===`tab`?_x(`m_next`):t===` `?_x(`m_engage`):t===`g`?_x(`m_face`):t===`h`?_x(`m_cease`):t===`j`?_x(`m_hostile`):t===`c`&&vx(`mSalvo`,+!X.sw.mSalvo);else if(Z===`art`){if(t===`tab`)_x(`a_next`);else if(t===`b`)_x(`a_best`);else if(t===`g`)_x(`a_lay`);else if(t===`l`)_x(`a_load`);else if(t===`r`)_x(`a_corr`);else if(t===`m`)_x(`a_move`);else if(t===`c`)vx(`aChg`,(X.sw.aChg+1)%5);else if(t===`x`)vx(`aShell`,(X.sw.aShell+1)%4);else if(t===`z`)vx(`aWeap`,+!X.sw.aWeap);else if(t===`h`)vx(`aIr`,+!X.sw.aIr);else if(t===` `){let e=p8().ctl.a_fire;X.art.why(X)||(e.open=!0),_x(`a_fire`)}}else if(t===`f`)_x(`iff`);else if(t===`g`)_x(`slew`);else if(t===`b`)bx(),vx(`elScan`,+!X.sw.elScan);else if(t===`t`)_x(X.trk.locked||X.trk.acq?`unlock`:`lock`);else if(t===`y`){bx();let e=X.sw.autoAz&&X.sw.autoEl&&X.sw.autoRng?0:1;for(let t of[`autoAz`,`autoEl`,`autoRng`])vx(t,e)}else t===`x`?vx(`trkTx`,X.sw.trkTx===2?1:2):t===`c`?vx(`chan`,(X.sw.chan+1)%4):t===`m`?f5(`srchMti`,`trkMti`):t===`tab`?_x(`rail`+(X.sel+1)%6):t===`r`?_x(`prep`):t===`l`?_x(`reload`):t===` `?(ib.ctl.launch.open=!0,_x(`launch`)):t===`h`&&_x(`detonate`)}}),addEventListener(`keyup`,e=>{delete u5[e.key.toLowerCase()],e5&&`123456`.includes(e.key)&&r5(),e.key===` `&&X&&(X.pd.fire=!1)}),addEventListener(`blur`,()=>{for(let e in u5)delete u5[e]});function p5(e){m5(e,`warn`)}function m5(e,t){let n=document.createElement(`div`);for(n.className=t,n.textContent=v6(e,Z),Y(`#log`).append(n);Y(`#log`).children.length>6;)Y(`#log`).firstChild.remove();setTimeout(()=>n.remove(),11e3)}var h5=e=>{let t=X.sw,n=e.id;return e.kind===`toggle`||e.kind===`rotary`?e.open===!1?`cover closed, click to lift`:e.opt[t[n]]:e.kind===`knob`?Math.round(t[n]*100)+`%`:n===`launch`?e.open===!1?`cover closed, click to lift`:X.whyNoLaunch()||(X.zone?`ready to fire`:`ready, target not in zone`):n.startsWith(`rail`)?X.rails[+n[4]].st.toLowerCase():n===`a_fire`?e.open===!1?`cover closed, click to lift`:X.art?.why(X)||(X.art?.laid(X)?`ready to fire`:`ready, but not on the target`):n===`m_engage`?X.mod?.why(X.mod.sel,X)||`ready`:n===`ppi`?`click to place the cursor`:n===`modmap`?`click a track`:n===`artmap`?`click a target or any point`:e.kind===`wheel`?`drag or scroll`:``},g5=new G(new hd(1,.05,10,48),new Co({color:0xffb83a,transparent:!0,depthTest:!1,toneMapped:!1}));g5.renderOrder=20;var _5=null;function v5(){let e=mb>=0&&mb<sb.length&&!X.over&&!cb,t=!e&&lb&&!ub&&!fb&&!X.over&&!cb,n=t&&Z===`sam`&&c8!==`real`&&!ab.train?function(e){let t=e.sw,n=e.trk,r=e.mission;if(!t.power||e.bus<.9)return{t:t.power?`Power is coming up.`:`Switch on MAIN POWER, on the left desk.`,c:`power`,k:t.power?``:`power`};if(!t.trkPower)return{t:`Switch on TRACKER POWER, on the left desk.`,c:`trkPower`,k:`trkPower`};if(e.armInbound)return t.trkTx===2?{t:`A missile is chasing your radar! Press X now to stop transmitting.`,c:`trkTx`,k:`x`}:{t:`Good. Stay silent until their missile has missed.`};let i=e.cmd.fault;if(i&&!gy[i].dur)return{t:gy[i].say,c:{motor:`rpm`,gen:`power`,chan:`chan`}[i]};if(!t.srchTx)return{t:`Switch on TRANSMIT, under the big round scope.`,c:`srchTx`,k:`srchTx`};if(!t.rpm)return{t:`Turn ANTENNA rpm to 12, under the big round scope.`,c:`rpm`,k:`rpm`};let a=n.locked&&n.who&&!n.who.falling?n.who:null,o=e.msl.some(e=>!e.lost);if(a&&a.pass!==!0&&a.out&&!o)return{t:`That one is leaving. Press T to break the lock and look for the next.`,c:`unlock`,k:`t`};if(a&&a.chal&&fv(a)!==`H`||a?.known)return{t:`That one is not an enemy. Press T to break the lock.`,c:`unlock`,k:`t`};if(n.jam>12&&t.trkTx===2)return{t:`You are being jammed. Press C to change channel until the scopes clear.`,c:`chan`,k:`c`};if(o)return n.locked?{t:`Missile on its way. Keep the lock until it hits. Press V to watch from outside.`}:{t:`The lock is lost, so the missile is flying blind. Press T to lock on again.`,c:`lock`,k:n.acq?``:`t`};let s=e.air.filter(t=>!t.falling&&!t.out&&t.type!==`arm`&&!t.known&&!(t.chal&&fv(t)!==`H`)&&e.ter.visible(t)).map(t=>({a:t,p:e.polar(t)})).sort((e,t)=>e.p.r-t.p.r)[0];if(s&&s.p.r<4300&&e.sys.includes(`pd`)&&!a)return{t:`Something is too close for missiles. Press 5 and use the gun.`,k:`5`};if(n.acq||n.slew)return{t:`The tracker is swinging over and locking on. Wait a moment.`};let c=e=>r.silent?e.asked&&e.chal:e.chal,l=t=>r.silent?l6(e,1,`ident`,`Ask the air base whether this one is ours.`)||{t:`Click the circled contact.`,c:`ppi`,k:`click`}:{t:`Press F to ask who it is (IFF).`,c:`iff`,k:`f`};if(!a){if(!s)return e.rails.some(e=>e.st===`COLD`)&&e.rails[e.sel].st!==`COLD`?{t:`Quiet for now. Press Tab to pick a rail that is not warm yet.`,k:`tab`}:e.rails[e.sel].st===`COLD`?{t:`Quiet for now. Press R to warm up this missile.`,c:`prep`,k:`r`}:{t:`Nothing in sight. Press N to speed up time until something appears.`};let n=Math.abs(c6(s.p.az-e.cur.az))<.05&&Math.abs(s.p.r-e.cur.r)<1900,r=`bearing ${s6(s.p.az)}, ${Math.round(s.p.r/1e3)} km`;return n?c(s.a)?t.trkTx===2?e.cmd.fault===`servo`?{t:`The servo is broken, so LOCK ON will not work yet. Ask the crew on the radio how the repair is going.`}:{t:`It is hostile. Press T to lock on.`,c:`lock`,k:`t`,mark:s.a}:{t:`It is hostile. Press X so the tracker starts transmitting.`,c:`trkTx`,k:`x`,mark:s.a}:{...l(s.a),mark:s.a}:{t:`Contact at ${r}. Click it on the round scope: it is inside the circle. Press 2 for a closer look.`,c:`ppi`,k:`click`,mark:s.a}}if(!c(a))return l(a);if(e.cmd.wcs===`HOLD`&&!a.ok&&Math.hypot(a.x,a.z)>13e3)return l6(e,0,`perm`,`Orders are HOLD, so you need permission.`)||{t:`Orders are HOLD. Ask headquarters for permission on the radio.`};let u=e.rails[e.sel];return u.st===`READY`?t.sync?t.cmdTx?t.arm?a.low&&t.fuse!==1?{t:`It is flying low. Turn FUZE to LOW, on the right panel.`,c:`fuse`,k:`fuse`}:!a.low&&t.fuse?{t:`Turn FUZE back to RADIO for a high target.`,c:`fuse`,k:`fuse`}:e.predict()?.ok?{t:`IN ZONE. Press Space to fire!`,c:`launch`,k:`space`}:{t:n.r>26e3?`Locked. Wait until IN ZONE lights. It is still too far away.`:`Locked. Wait until IN ZONE lights.`}:{t:`Lift the red cover and switch the LAUNCH CIRCUIT to ARM, on the right desk.`,c:`arm`,k:`arm`}:{t:`Switch on the COMMAND LINK, on the right panel.`,c:`cmdTx`,k:`cmdTx`}:{t:`Switch on LAUNCHER SYNC, on the right panel.`,c:`sync`,k:`sync`}:e.rails.some(e=>e.st===`READY`)?{t:`Press Tab to pick a missile that is ready.`,c:`rail`+e.rails.findIndex(e=>e.st===`READY`),k:`tab`}:u.st===`COLD`?{t:`Press R to warm up the missile. It takes nine seconds.`,c:`prep`,k:`r`}:u.st===`EMPTY`?e.spare?{t:`This rail is empty. Press L to reload it.`,c:`reload`,k:`l`}:{t:`You are out of missiles. Ask headquarters for more on the radio (U).`}:{t:u.st===`WARMING`?`The missile is warming up.`:`The crew is reloading this rail.`}}(X):null,r=n?db===1?n.t.replace(` Press 2 for a closer look.`,``):n.t:t&&Z!==`sam`?function(e,t){if(t===`art`&&e.art){let t=e.art,n=t.point(),r=n?.g,i=t.ground.filter(t=>!t.dead&&t.t0<=e.t),a=e.sw.aWeap===1;if(t.moveT>0)return`Guns are moving: ready in ${Math.ceil(t.moveT)} seconds.`;if(t.outT>0)return`The crew is under cover. RELOCATE as soon as they are back.`;if(t.hot)return`Enemy guns have found you. Press RELOCATE (M) now, then compute again.`;let o=e.air.find(e=>e.low&&!e.falling&&Math.hypot(e.x-t.pos.x,e.z-t.pos.z)<7e3);return n?r?.dead?i.length?`Destroyed. Press NEXT TARGET (Tab).`:`All ground targets are destroyed.`:t.shells.length?`Shells in the air. Watch the drone camera, then correct from the spotter.`:t.lay?`Guns are turning onto the target.`:e.wx===`night`&&!e.sw.aIr&&!t.flares.length&&t.ammo.LIGHT?`Too dark to see? Turn on HEAT (H), or fire a LIGHT shell over the target.`:t.corr&&t.err>15?`The last shot was ${Math.round(t.err)} m off. Press APPLY CORRECTION (R), then load and fire.`:r?.v&&t.solK&&e.t-t.solT>9&&t.laid(e)?`The ${r.U.name.toLowerCase()} has moved since you aimed. Press COMPUTE (G) again just before you fire.`:t.laid(e)?!a&&!t.loaded?t.loadT>0?`Loading.`:`Press LOAD (L). ${r?.type===`tank`?`Use HE: tanks shrug off airburst.`:r?`AIR shells work well on this target.`:``}`:e.sw.aArm?!a&&t.loaded===`AIR`&&r?.type===`tank`?`Airburst is weak against tanks. Fire it, then load HE.`:`Ready. Fire with Space.${a?` Rockets scatter, so they suit groups.`:``}`:`Lift the cover and switch the FIRING CIRCUIT to ARM.`:t.sol?`The aim is out of date. Press COMPUTE (G), or BEST CHARGE (B) if the target is out of reach.`:`Press BEST CHARGE (B) to aim the guns.`:i.length?`Press NEXT TARGET (Tab), or click a target on the map.`:o?`A low aircraft is close. Click ahead of it on the map and use an AIR shell, or go to the gun (5).`:`No ground targets right now. Enemy units appear on the map as red diamonds.`}if(t===`gun`){let t=e.pd;if(!e.air.filter(e=>!e.falling&&t.rel(e).r<11e3).length)return`Nothing close yet. Arrows at the screen edge will point to aircraft within 11 km.`;if(t.jam)return`Gun overheated. Press C for heat seekers while it cools.`;let n=e.air.find(e=>e.id===t.lock);if(!n)return`Aim at an aircraft and press T to lock. Press F to check that it is not ours.`;if(!n.chal)return`Press F to check that it is not one of ours.`;if(fv(n)!==`H`)return`That one is not hostile. Leave it alone.`;let r=t.rel(n).r;return t.weap===`gun`?r>2600?`Too far for the gun. Wait, or press C for heat seekers.`:`Hold the crosshair on the orange circle and fire short bursts.`:t.seek>=1?`Seeker locked. Fire. Shots from behind beat flares.`:`Keep the target inside the ring until the seeker locks.`}if(t===`mod`&&e.mod){let t=e.mod,n=Object.entries(t.trk).filter(([,e])=>e.cls===`H`),r=t.trk[t.sel],i=e.air.find(n=>n.T.side===`H`&&!n.falling&&!n.out&&!t.trk[n.id]&&e.ter.visible(n)&&e.polar(n).r<52e3);if(t.turn>0)return`The radar is turning. It sees nothing for a few seconds.`;if(!n.length)return i?`Something is outside the blue wedge. Press TURN RADAR (G) to face it.`:`No hostile tracks. The radar sorts new contacts by itself.`;if(!e.sw.mArm)return`Hostile tracks on the map. Lift the cover and switch MASTER ARM on.`;if(!r||r.cls!==`H`)return`Select a red track: click it, or press Tab.`;let a=t.why(t.sel,e);return a?a+`.`:e.xm.some(e=>e.tgt===t.sel)?`A missile is on its way to this one. Tab to the next.`:`Press ENGAGE (Space). The closest and fastest targets come first.`}return``}(X,Z):``;if(X.hint=n?.mark,(r=v6(r,Z))!==v5.t){v5.t=r;let e=Y(`#tipline`);if(e.style.display=r?`block`:`none`,e.innerHTML=``,r){let t=document.createElement(`small`);t.textContent=`K hides tips`,e.append(r,t)}}let i=e||r&&Z!==`gun`,a=i+`|`+innerWidth+`|`+innerHeight;if(a!==_5&&(_5=a,i?w6.setViewOffset(innerWidth,innerHeight,0,-innerHeight*(e?.09:.045),innerWidth,innerHeight):w6.clearViewOffset()),Y(`#coach`).style.display=e&&!ub?`block`:`none`,g5.visible=!1,!e){r&&c8!==`real`&&S5(n?n.c:d6(r));return}let o=sb[mb];if(o.d(X)){if(++mb===sb.length)return;o=sb[mb],eb.tone(1040,.03,.07,`sine`),o.v!=null&&o.v!==db&&!fb&&rx(o.v)}v5.n!==o&&(m6&&mb===0&&o.v&&o.v!==db&&!fb&&rx(o.v),v5.n=o,Y(`#coach`).innerHTML=`<small>Step ${mb+1} of ${sb.length}</small><p>${v6(o.t,Z)}</p>`),S5(o.c),m6&&!fb&&function(e){let t=p8()?.ctl[e],n=e+`|`+db+`|`+mb;if(!t?.hit)return;if(n!==b5){let e=!b5||b5.split(`|`)[1]!==``+db;b5=n,x5=performance.now()+(e?3300:2500)}mx&&(x5=0);let r=x5-performance.now();if(r<0||r>2500)return;if(t.kind===`screen`){yb.yaw*=.9,yb.pitch*=.9;return}if(t.hit.getWorldPosition(y5).project(w6),y5.z>1)return;let i=(y5.x+1)/2*innerWidth,a=(1-y5.y)/2*innerHeight,o=innerWidth-280,s=innerHeight-75,c=i<190?190-i:i>o?o-i:0,l=a<120?120-a:a>s?s-a:0;yb.yaw=Math.max(-1.3,Math.min(1.3,yb.yaw+c*22e-5)),yb.pitch=Math.max(-.8,Math.min(.7,yb.pitch+l*22e-5))}(o.c)}var y5=new B,b5=null,x5=0;function S5(e){let t=e&&p8()?.ctl[e];if(t){g5.parent!==t.P.g&&t.P.g.add(g5),g5.position.set(t.x,t.y,.022);let e=t.kind===`screen`?.03:t.r+.012;g5.visible=t.kind!==`screen`,g5.scale.setScalar(e*(1+.08*Math.sin(performance.now()/160)))}}var C5=1,w5=!1;function T5(){ub=tx=!0,S8(),eb.quiet(),Q.role===`host`&&Q.tx(`end`,{over:X.over,endT:X.endT,t:X.t,tracks:X.tracks,fxlog:X.fxlog,booms:X.booms,aux:X.aux,stats:X.stats,base:X.base});let e=X,t=e.over,n=e.stats.ground||0,r=t.win?Math.max(1,Math.round((e.stats.kills*100+n*80+(e.stats.reports||0)*15+e.base*3-e.stats.fired*15-(e.stats.shells||0)*1.5-e.cmd.viol*60)*e.lv.score)):0;r>(_b[ab.id]||0)&&(_b[ab.id]=r,vb()),Y(`#et`).textContent=t.win?`Sector held`:`Mission failed`,Y(`#ew`).textContent=t.why,Y(`#est`).innerHTML=[[`Score`,r],[`Difficulty`,e2[c8].name],[`Hostile aircraft destroyed`,e.stats.kills],...e.art?[[`Ground targets destroyed`,n],[`Shells and rockets fired`,e.stats.shells||0]]:[],[`Missiles fired`,e.stats.fired],...e.stats.reports?[[`Contacts reported`,e.stats.reports]]:[],...e.cmd.viol?[[`Orders broken`,e.cmd.viol]]:[],[`Reached the base`,e.stats.leaked],[`Base condition`,Math.round(e.base)+`%`],[`Time`,`${e.t/60|0} min ${Math.round(e.t%60)} s`]].map(e=>`<tr><td>${e[0]}</td><td>${e[1]}</td></tr>`).join(``)+`<tr><td colspan="2" style="border:0;text-align:left;padding-top:14px">`+e.log.filter(e=>[`good`,`bad`,`fire`,`warn`].includes(e.kind)).slice(-9).map(e=>`${e.t/60|0}:${String((e.t|0)%60).padStart(2,`0`)}  ${e.text}`).join(`<br>`)+`</td></tr>`,C5=1,w5=!1,Y(`#scrub`).value=1e3,wb(`end`),E5()}function E5(){let e=Y(`#plot`),t=e.getContext(`2d`),n=e.width,r=e.height,i=n/12e4,a=C5*X.t,o=e=>n/2+e*i,s=e=>r/2+e*i;t.fillStyle=`#0b0f0d`,t.fillRect(0,0,n,r),t.font=`22px "DIN Alternate",Arial`,t.lineWidth=1.5;for(let e of[10,20,30,40,50])t.strokeStyle=`#26302a`,t.beginPath(),t.arc(n/2,r/2,e*1e3*i,0,7),t.stroke(),t.fillStyle=`#7d877e`,t.fillText(e+` km`,n/2+6,r/2-e*1e3*i+24);t.strokeStyle=`#4b8f60`,t.beginPath(),t.arc(n/2,r/2,26e3*i,0,7),t.stroke();let c=tb.map.base;t.fillStyle=`#a9d4ff`,t.fillRect(o(c.x)-11,s(c.z)-4,22,8),t.fillText(`Base`,o(c.x)-60,s(c.z)+30),t.fillStyle=`#fff`,t.beginPath(),t.arc(n/2,r/2,6,0,7),t.fill();let l={H:`#ff6b4a`,F:`#6fb7ff`,C:`#d8dccf`,M:`#ffd27a`,G:`#d08a3c`};for(let e of Object.values(X.tracks)){let n=e.pts.filter(e=>e[0]<=a);if(!n.length)continue;t.strokeStyle=l[e.side],t.lineWidth=e.side===`M`?2:3,t.beginPath(),n.forEach((e,n)=>t[n?`lineTo`:`moveTo`](o(e[1]),s(e[3]))),t.stroke();let r=n[n.length-1];a-r[0]<1.2&&(t.fillStyle=l[e.side],t.beginPath(),t.arc(o(r[1]),s(r[3]),6,0,7),t.fill())}for(let e of X.booms)if(e.t<=a){t.strokeStyle=`#fff`,t.lineWidth=2;let n=6+Math.max(0,14-(a-e.t)*8);t.beginPath(),t.moveTo(o(e.x)-n,s(e.z)),t.lineTo(o(e.x)+n,s(e.z)),t.moveTo(o(e.x),s(e.z)-n),t.lineTo(o(e.x),s(e.z)+n),t.stroke()}let u=20;for(let[e,n]of[[`Hostile`,l.H],[`Friendly`,l.F],[`Airliner`,l.C],[`Missile`,l.M]])t.fillStyle=n,t.fillRect(u,r-34,16,16),t.fillText(e,u+24,r-18),u+=140;t.fillStyle=`#e9ecdf`,t.fillText(`${a/60|0}:${String((a|0)%60).padStart(2,`0`)}`,n-80,34)}Y(`#scrub`).oninput=e=>{C5=e.target.value/1e3,w5=!1,E5()},Y(`#play`).onclick=()=>{w5=!w5,C5>=1&&(C5=0)};var $={p:new B,yaw:0,pitch:0,oy:.6,op:.25,d:1,follow:null,play:!0,sp:1};Y(`#r3d`).onclick=()=>{cb=new b3(X),nb.reset(),$.follow=null,$.play=!0,$.sp=1,cb.frame(),X.sys.length===1&&X.art?($.p.set(520,tb.at(520,330)+45,330),$.yaw=-1.9):($.p.set(-150,tb.map.pad+60,110),$.yaw=-1),$.pitch=-.12,wb(``),Y(`#bar`).style.display=`none`,Y(`#log`).style.display=`none`,Y(`#rbar`).style.display=`flex`,Y(`#rhelp`).style.display=`block`,setTimeout(()=>Y(`#rhelp`).style.display=`none`,9e3),Y(`#rplay`).textContent=`Pause`,Y(`#rspd`).textContent=`1×`,eb.outside=!0,e7=null};var e7;function t7(){cb&&(cb=null,nb.reset(),Y(`#bar`).style.display=``,Y(`#log`).style.display=``,Y(`#rbar`).style.display=`none`,Y(`#rhelp`).style.display=`none`)}function n7(){t7(),wb(`end`)}Y(`#rexit`).onclick=n7,Y(`#rplay`).onclick=()=>{$.play=!$.play,cb.t>=cb.end&&(cb.seek(0),nb.reset(),$.play=!0),Y(`#rplay`).textContent=$.play?`Pause`:`Play`},Y(`#rspd`).onclick=()=>{$.sp={1:2,2:4,4:.25,.25:.5,.5:1}[$.sp],Y(`#rspd`).textContent=$.sp+`×`},Y(`#rscrub`).oninput=e=>{cb.seek(e.target.value/1e3*cb.end),nb.reset()},Y(`#rfree`).onclick=()=>$.follow=null,Y(`#rfol`).onclick=()=>{let e=cb.frame(),t=[...e.msl,...e.xm,...e.air,...e.art?[...e.art.shells.slice(0,1),...e.art.ground.filter(e=>!e.dead)]:[]];t.length&&($.follow=t[(t.findIndex(e=>e.id===$.follow)+1)%t.length].id)};var r7=e=>{Math.abs(T6.fov-e)>.01&&(T6.fov=e,T6.updateProjectionMatrix())},i7=()=>{nb.prep(T6,innerHeight*S6.getPixelRatio()),S6.toneMappingExposure=nb.wx.exp,S6.shadowMap.autoUpdate=!1,S6.shadowMap.needsUpdate=!0,S6.render(nb.scene,T6)},a7=null;function o7(){let e=Math.min(devicePixelRatio,1.75);S6.setPixelRatio(e),S6.setSize(innerWidth,innerHeight,!1),w6.aspect=T6.aspect=innerWidth/innerHeight,w6.updateProjectionMatrix(),T6.updateProjectionMatrix()}addEventListener(`resize`,o7);var s7=(e,t,n)=>new B(e,t,n),c7=(e,t)=>s7(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t));function l7(e){let t=Z===`art`?X.art.pos:Z===`gun`?{...X.pd.pos,y:tb.at(X.pd.pos.x,X.pd.pos.z)+1.8}:null,n=t?t.y-1.8:tb.map.pad,r=t?t.x:0,i=t?t.z:0,a=fb===`missile`?ix():fb===`target`?ax()||l7.t:null;if(r7(50),fb===`target`&&(l7.t=a),a){l7.l={x:a.x,y:a.y,z:a.z};let e=s7(a.vx,a.vy,a.vz).normalize(),t=Math.atan2(-e.x,e.z)+(Sb.a-2.5)+.35,n=a.T?a.T.len*2.2:a.sh?14:24,r=s7(a.x,a.y,a.z);T6.position.copy(r).add(c7(t,Sb.e+.08).multiplyScalar(n*Sb.d/95)),T6.lookAt(r.addScaledVector(e,a.T?0:14))}else if(fb===`missile`&&l7.l&&X.booms.length&&X.booms.length&&X.t-X.booms[X.booms.length-1].t<4)T6.lookAt(l7.l.x,l7.l.y,l7.l.z);else{fb!==`site`&&(fb=`site`),T6.position.copy(s7(r,n+5,i).add(c7(Sb.a,Sb.e).multiplyScalar(Sb.d*(Z===`gun`?.22:t?.5:1))));let e=!t&&(X.msl.find(e=>e.age<9)||X.xm.find(e=>e.kind===`act`&&e.age<7));T6.lookAt(e?s7(e.x,e.y,e.z).multiplyScalar(.55).add(s7(0,(n+7)*.45,0)):s7(r,n+(t?3:7),i))}T6.position.y=Math.max(T6.position.y,tb.at(T6.position.x,T6.position.z)+1.7)}var u7=0,d7=0,f7=0,p7=60;function m7(e){requestAnimationFrame(m7);let t=Math.min(.1,(e-d7)/1e3);if(d7=e,!X)return;if(p7+=(1/Math.max(.001,t)-p7)*.05,gb++,nb.gunner=!cb&&Z===`gun`&&!fb,cb)return function(e){$.play&&(cb.t=Math.min(cb.end,cb.t+e*$.sp),cb.t>=cb.end&&($.play=!1,Y(`#rplay`).textContent=`Play again`));let t=cb.frame();for(let e of cb.events())nb.onFx(e),eb.outside=!0,$.sp<=2&&eb.fx(e,X);nb.update(t,$.play?e*$.sp:0),Y(`#rscrub`).value=cb.t/cb.end*1e3,Y(`#rtime`).textContent=`${cb.t/60|0}:${String((cb.t|0)%60).padStart(2,`0`)}`;let n=[...t.air,...t.msl,...t.xm,...t.art?[...t.art.shells,...t.art.ground]:[]],r=$.follow&&n.find(e=>e.id===$.follow);if(r){let e=(r.T?.len||(r.U?16:9))*2.4*$.d,t=Math.atan2(r.vx,-r.vz)+Math.PI+$.oy,n=s7(r.x,r.y,r.z);T6.position.copy(n).add(c7(t,$.op).multiplyScalar(e)),T6.lookAt(n),$.p.copy(T6.position);let i=n.sub(T6.position).normalize();$.yaw=-Math.atan2(i.x,-i.z),$.pitch=Math.asin(i.y)}else{let t=(u5.shift?900:130)*e,n=e=>+!!u5[e],r=s7(-Math.sin($.yaw)*Math.cos($.pitch),Math.sin($.pitch),-Math.cos($.yaw)*Math.cos($.pitch)),i=s7(Math.cos($.yaw),0,-Math.sin($.yaw));$.p.addScaledVector(r,(n(`w`)-n(`s`))*t).addScaledVector(i,(n(`d`)-n(`a`))*t),$.p.y+=(n(`e`)-n(`q`))*t,T6.position.copy($.p),T6.lookAt($.p.clone().add(r))}let i=tb.at(T6.position.x,T6.position.z)+2;T6.position.y<i&&(T6.position.y=i,$.p.y=i),r7(50),i7()}(t);if(tx&&w5&&(C5=Math.min(1,C5+t/Math.max(8,X.t/20)),Y(`#scrub`).value=C5*1e3,C5>=1&&(w5=!1),E5()),!ub){(function(e){if(Z===`gun`){let t=e*.7*(u5.shift?.3:1),n=(u5.d||u5.arrowright?1:0)-(u5.a||u5.arrowleft?1:0),r=(u5.w||u5.arrowup?1:0)-(u5.s||u5.arrowdown?1:0);if((n||r)&&X.pd.aim(n*t,r*t),m6&&!fb&&c8!==`real`&&X.sys.includes(`pd`)){let t=X.pd,n=X.air.find(e=>e.id===t.lock&&!e.falling),r=n?t.weap===`gun`?t.lead:t.rel(n):null;if(r){let n=Math.min(1,e*(mx?1.2:4));t.az+=o2(r.az-t.az)*n,t.el+=(r.el-t.el)*n}}if(!m6&&!document.pointerLockElement&&!fb){let t=e=>Math.abs(e)>.86?Math.sign(e)*(Math.abs(e)-.86)*5:0;Math.abs(fx.x)<=1.01&&X.pd.aim(t(fx.x)*e*1.2,t(fx.y)*e*.8)}return}if(Z===`mod`)return;let t=Z===`art`?`g`:``;for(let[n,r,i]of[[`a`,`d`,t+`az`],[`s`,`w`,t+`el`],[`q`,`e`,t?`gtm`:`r`]]){let t=+!!u5[r]-!!u5[n];d5[i]=t?Math.min(1,(d5[i]||.06)+e*.5):0,t&&Sx(i,t*e*(u5.shift?14:25+260*d5[i]**2))}})(t),f7+=t*pb;let e=0;for(Q.guest&&w8&&(f7=0);f7>=.016666666666666666&&e<28;)X.step(d2),f7-=d2,e++;e===28&&(f7=0),Q.guest&&Z===`gun`&&!fb&&gb%4==0&&Q.op(`g`,[X.pd.az,X.pd.el,+!!X.pd.fire]),T8&&performance.now()-T8>600&&(T8=0,X.pd.fire=!1);let n=X.predict();for(X.zone=!!(n&&n.ok);ex<X.log.length;){let e=X.log[ex++];m5(e.text,e.kind),eb.voice(e.text,e.kind)}let r=X.fx.splice(0);Q.role===`host`&&Q.peer&&Q.collect(r);for(let e of r)eb.fx(e,X),nb.onFx(e),e.k===`arm`&&(wx=!1),(e.k===`hitus`||e.k===`boom`&&Math.hypot(e.x,e.z)<600)&&(h7=Math.min(1,300/(Math.hypot(e.x,e.z)+60))),e.k===`gun`&&Z===`art`&&(h7=Math.max(h7,.25)),e.k===`launch`&&(h7=Math.max(h7,.35),pb>2&&!Q.guest&&ox(2));X.base<nx&&(X.hitT=X.t,wx=!1),nx=X.base,ib.b0=100,X.over&&X.t>X.endT+4&&!tx&&!Q.guest&&T5()}Q.role===`host`&&Q.peer&&!tx&&Q.send(X,t,ub,pb);let n=!wx&&(X.armInbound||X.t-(X.hitT??-99)<5);if(ib.alarm=n,!X.armInbound&&!n&&(wx=!1),eb.update(X,n,t,ub),eb.extra(X,Z,ub),eb.radio(X,ub),Tb&&(document.documentElement.classList.toggle(`busy`,ub||!!cb||tx),Tb.show(!fb&&Z!==`gun`&&db===4?`radio`:Z),Tb.lit(e=>e===`zoom`?c5:/rm$/.test(e)&&X.sw[e])),X.radio.tx?u7=0:e5&&(u7+=t)>.5&&(e5=null),i5(),v5(),ub&&!tx&&gb>5&&!g7)return;g7=!1;let r=ub?0:t;nb.update(X,r*pb);let i=Z===`art`&&!fb;if((X.sw.tv&&Z===`sam`&&X.cmd.fault!==`tv`||i)&&X.bus>.9&&!fb&&gb%2==0){let e=X.trk,t=c7(e.az,e.el),n=i?function(){let e=X.art.point()||{x:8e3,z:1200},t=tb.at(e.x,e.z),n=X.t*.035;(a7||=s7(e.x,t,e.z)).lerp(s7(e.x,t,e.z),.08),Math.hypot(a7.x-e.x,a7.z-e.z)>900&&a7.set(e.x,t,e.z);let r=a7.x+Math.sin(n)*760,i=a7.z+Math.cos(n)*760;return E6.position.set(r,Math.max(a7.y+420,tb.at(r,i)+60),i),E6.lookAt(a7),[30,11,4.5][X.sw.aZoom]}():[20,3.5,e.locked?Math.max(.12,Math.min(1.6,95/e.r*57.3)):.6][X.sw.tvZoom];if(E6.fov+=(n-E6.fov)*.3,E6.updateProjectionMatrix(),!i){E6.position.set(X.site.x,X.site.y+2.5,X.site.z).addScaledVector(t,6);let n=Math.cos(e.el)*e.r,r=n*n/17e6;E6.lookAt(X.site.x+t.x*e.r,X.site.y+t.y*e.r+r,X.site.z+t.z*e.r)}nb.setIR(i?X.sw.aIr:X.sw.tvIr),nb.prep(E6,720),S6.shadowMap.autoUpdate=!1;let r=S6.toneMapping;S6.toneMapping=0,S6.setRenderTarget(rb.rt),S6.render(nb.scene,E6),S6.setRenderTarget(null),S6.toneMapping=r,nb.setIR(0)}let a=p8();if((Z!==`gun`||fb)&&C6.clear(),fb)l7(t),i7();else if(Z===`gun`){let e=X.pd,n=tb.at(e.pos.x,e.pos.z)+4.35,r=h7*.06;T6.position.set(e.pos.x-Math.sin(e.az)*1.7+(Math.random()-.5)*r,n+(Math.random()-.5)*r+(e.firing?(Math.random()-.5)*.03:0),e.pos.z+Math.cos(e.az)*1.7),h7*=Math.exp(-t*3),T6.lookAt(T6.position.clone().add(c7(e.az,e.el))),r7(T6.fov+(l5()-T6.fov)*(1-Math.exp(-t*14))),i7(),C6.draw(X,T6)}else{Z===`sam`&&rb.update(X),a.update(X,r||.016),g5.parent&&(g5.material.opacity=.65+.35*Math.sin(e/160));let n=m8()[db],i=1-Math.exp(-t*7);bb.lerp(n.p,i),xb.lerp(n.t,i),h7*=Math.exp(-t*3),w6.position.copy(bb).add(s7((Math.random()-.5)*h7*.02,(Math.random()-.5)*h7*.02,0)),w6.lookAt(xb),w6.rotateY(yb.yaw),w6.rotateX(yb.pitch);let o=(db?55:64)*yb.z;Math.abs(w6.fov-o)>.01&&(w6.fov+=(o-w6.fov)*i,w6.updateProjectionMatrix()),S6.toneMappingExposure=1.05,S6.shadowMap.autoUpdate=!1,S6.shadowMap.needsUpdate=gb%3==0,S6.render(a.scene,w6)}if(gb%3==0){px=mx?mx.c:gx();let e=Y(`#tip`);px&&px.label!==``&&!ub?(e.innerHTML=`<b>${px.label||{modmap:`TACTICAL MAP`,artmap:`MAP`}[px.id]||`SEARCH SCOPE`}</b><i>${h5(px)}</i>`,e.style.display=`block`):e.style.display=`none`,x6.style.cursor=Z===`gun`&&!fb&&!ub?`none`:px?`pointer`:mx?`grabbing`:`default`}}var h7=0,g7=!0;(async()=>{try{let e=await(await fetch(new URL(`./data/map.json`,document.baseURI))).json(),[t,n]=await Promise.all([Cb(`height.bin.gz`),Cb(`maps.bin.gz`)]);tb=new uv(cv(t,e),e),(nb=new s4(tb,lv(n,e))).env(S6),rb=new f4,ib=d8.sam=new y4(S6,rb),ib.V=ib.views(),bb.copy(ib.V[0].p),Y(`#load`).remove(),ob=new t6(tb,{save:e=>{let t=n8(),n=t.findIndex(t=>t.id===e.id),r=JSON.parse(JSON.stringify(e));n>=0?t[n]=r:t.push(r),vb()},remove:e=>{_b.mine=n8().filter(t=>t.id!==e),delete _b[e],vb()},play:e=>o8(e),back:a8}),Y(`#mked`).onclick=()=>{wb(`ed`),ob.open()},o7(),X=new f2(tb,{spawns:[]},1,!0),X.over={win:!0},_8(),a8(),rx(0),Y(`#log`).innerHTML=``,requestAnimationFrame(m7),window.__g={get sim(){return X},world:nb,cab:ib,stations:d8,go:y8,act:_x,net:Q,fly:$,look:yb,get rep(){return cb},get st(){return Z},get view(){return db},get outside(){return fb},get ended(){return tx},sc:rb,R:S6,cam:w6,out:T6,orb:Sb,setView:rx,begin:o8,get fps(){return p7},set paused(e){ub=e},get step(){return mb}}}catch(e){console.error(e),Y(`#menu .lead`).textContent=`The game could not start: `+e.message}})();