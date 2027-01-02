(()=>{var I_=Object.create;var Af=Object.defineProperty;var L_=Object.getOwnPropertyDescriptor;var D_=Object.getOwnPropertyNames;var N_=Object.getPrototypeOf,U_=Object.prototype.hasOwnProperty;var yt=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var K0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},ml=(n,e)=>{for(var t in e)Af(n,t,{get:e[t],enumerable:!0})},F_=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of D_(e))!U_.call(n,r)&&r!==t&&Af(n,r,{get:()=>e[r],enumerable:!(i=L_(e,r))||i.enumerable});return n};var Q0=(n,e,t)=>(t=n!=null?I_(N_(n)):{},F_(e||!n||!n.__esModule?Af(t,"default",{value:n,enumerable:!0}):t,n));function O_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function k_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Va(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Sg(){let n=Va("canvas");return n.style.display="block",n}function Ha(...n){let e="THREE."+n.shift();Uo?Uo("log",e,...n):console.log(e,...n)}function bg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=bg(n);let e="THREE."+n.shift();if(Uo)Uo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=bg(n);let e="THREE."+n.shift();if(Uo)Uo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function tr(...n){let e=n.join(" ");e in em||(em[e]=!0,$e(...n))}function Tg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ds(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function Fd(n,e){return(n%e+e)%e}function z_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function G_(n,e,t){return n!==e?(t-n)/(e-n):0}function Fa(n,e,t){return(1-t)*n+t*e}function V_(n,e,t,i){return Fa(n,e,1-Math.exp(-t*i))}function H_(n,e=1){return e-Math.abs(Fd(n,e*2)-e)}function W_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function X_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function q_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Y_(n,e){return n+Math.random()*(e-n)}function j_(n){return n*(.5-Math.random())}function Z_(n){n!==void 0&&(tm=n);let e=tm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $_(n){return n*Ua}function J_(n){return n*Us}function K_(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Q_(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Mc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ey(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),d=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*f,a*l);break;case"YZY":n.set(c*f,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*f,a*h,a*l);break;case"XZX":n.set(a*h,c*d,c*m,a*l);break;case"YXY":n.set(c*m,a*h,c*d,a*l);break;case"ZYZ":n.set(c*d,c*m,a*h,a*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function gu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bd(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function ty(){let n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ut&&(r.r=Fr(r.r),r.g=Fr(r.g),r.b=Fr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(r.r=Lo(r.r),r.g=Lo(r.g),r.b=Lo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gr?Ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:Ut,toXYZ:im,fromXYZ:rm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}function Fr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Lo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Rf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}function Nf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function Vf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ls.fromArray(n,s);let a=r.x*Math.abs(Ls.x)+r.y*Math.abs(Ls.y)+r.z*Math.abs(Ls.z),c=e.dot(Ls),l=t.dot(Ls),h=i.dot(Ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function dm(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}function Al(n,e,t,i,r,s){Eo.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Pa.x=s*Eo.x-r*Eo.y,Pa.y=r*Eo.x+s*Eo.y):Pa.copy(Eo),n.copy(e),n.x+=Pa.x,n.y+=Pa.y,n.applyMatrix4(Eg)}function _y(n,e,t,i,r,s,o,a){let c;if(e.side===En?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===hs,a),c===null)return null;Ol.copy(a),Ol.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ol);return l<t.near||l>t.far?null:{distance:l,point:Ol.clone(),object:n}}function Bl(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,Pl),n.getVertexAttribute("position",c,Il),n.getVertexAttribute("position",l,Ll);let h=_y(n,e,t,i,Pl,Il,Ll,Mm);if(h){let u=new V;ko.getBarycoord(Mm,Pl,Il,Ll,u),r&&(n.getVertexAttribute("uv",a,Dl),n.getVertexAttribute("uv",c,Nl),n.getVertexAttribute("uv",l,Ul),h.uv=new Te().addScaledVector(Dl,u.x).addScaledVector(Nl,u.y).addScaledVector(Ul,u.z)),s&&(n.getVertexAttribute("uv1",a,Dl),n.getVertexAttribute("uv1",c,Nl),n.getVertexAttribute("uv1",l,Ul),h.uv1=new Te().addScaledVector(Dl,u.x).addScaledVector(Nl,u.y).addScaledVector(Ul,u.z)),o&&(n.getVertexAttribute("normal",a,_m),n.getVertexAttribute("normal",c,ym),n.getVertexAttribute("normal",l,vm),h.normal=new V().addScaledVector(_m,u.x).addScaledVector(ym,u.y).addScaledVector(vm,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new V,materialIndex:0};ko.getNormal(Pl,Il,Ll,f.normal),h.face=f,h.barycoord=u}return h}function Vl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(hh.fromBufferAttribute(a,r),uh.fromBufferAttribute(a,s),t.distanceSqToSegment(hh,uh,Zf,Am)>i)return;Zf.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Zf);if(!(l<e.near||l>e.far))return{distance:l,point:Am.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}function Pm(n,e,t,i,r,s,o){let a=rd.distanceSqToPoint(n);if(a<t){let c=new V;rd.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function kd(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,m*=h,r(o,a,f,m)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}function Dm(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function My(n,e){let t=1-n;return t*t*e}function Sy(n,e){return 2*(1-n)*n*e}function by(n,e){return n*n*e}function Oa(n,e,t,i){return My(n,e)+Sy(n,t)+by(n,i)}function Ty(n,e){let t=1-n;return t*t*t*e}function wy(n,e){let t=1-n;return 3*t*t*n*e}function Ay(n,e){return 3*(1-n)*n*n*e}function Ey(n,e){return n*n*n*e}function Ba(n,e,t,i,r){return Ty(n,e)+wy(n,t)+Ay(n,i)+Ey(n,r)}function qs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Um(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Um(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=qs(n[t]);for(let r in i)e[r]=i[r]}return e}function Um(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}function Ro(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Rg(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function Iy(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Ly(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Rg(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=Iy(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}function Fm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Om(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Hm(n,e){return n.distance-e.distance}function ld(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)ld(s[o],e,t,!0)}}function Hd(n,e,t,i){let r=Gy(i);switch(t){case Rd:return n*e;case Fh:return n*e/r.components*r.byteLength;case Oh:return n*e/r.components*r.byteLength;case fs:return n*e*2/r.components*r.byteLength;case Bh:return n*e*2/r.components*r.byteLength;case Pd:return n*e*3/r.components*r.byteLength;case Hi:return n*e*4/r.components*r.byteLength;case kh:return n*e*4/r.components*r.byteLength;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:case Hh:return Math.max(n,16)*Math.max(e,8)/4;case zh:case Vh:return Math.max(n,8)*Math.max(e,8)/2;case Wh:case Xh:case Yh:case jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qh:case yc:case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hu:case uu:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case du:case pu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vc:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gy(n){switch(n){case Qn:case wd:return{byteLength:1,components:1};case $o:case Ad:case Vi:return{byteLength:2,components:1};case Nh:case Uh:return{byteLength:2,components:4};case Gi:case Dh:case jn:return{byteLength:4,components:1};case Ed:case Cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Wm,ud,Xm,zs,qm,jo,hs,En,ln,Gs,Zo,Vs,fd,dd,Ym,Hs,jm,Zm,$m,Jm,Km,Qm,eg,tg,pd,md,ng,ig,rg,sg,og,ag,cg,lg,hg,Jl,Kl,Ql,Do,eh,th,nh,ih,fc,ug,fg,cr,gd,xd,_d,yd,vd,Md,Sd,bd,zr,us,dc,pc,nr,er,rh,tn,Lh,Td,Vn,dg,Ws,Qn,wd,Ad,$o,Dh,Gi,jn,Vi,Nh,Uh,Xs,Ed,Cd,Rd,Pd,Hi,ir,lr,Fh,Oh,fs,Bh,kh,mc,gc,xc,_c,zh,Gh,Vh,Hh,Wh,Xh,qh,Yh,jh,yc,Zh,$h,Jh,Kh,Qh,eu,tu,nu,iu,ru,su,ou,au,cu,lu,hu,uu,fu,du,pu,vc,mu,ka,sh,Zl,ed,td,nd,id,pg,Jo,mg,Gr,Nt,za,Ga,Ut,$l,gg,xg,_g,yg,Id,vg,Mg,Ld,Dd,Nd,Ud,yi,No,B_,em,Uo,wg,rr,Dn,tm,Ua,Us,Ti,Te,Hn,V,Ef,nm,st,Cf,im,rm,Mt,po,oh,ny,Fo,iy,Pf,Wn,zt,ah,ci,Wa,ch,ut,mo,Fi,ry,sy,Jr,gl,oi,sm,om,An,Oo,oy,am,go,Ir,xl,wa,ay,cy,cm,lm,hm,um,ly,xo,If,Lf,Df,Gt,wt,hy,Bo,Ag,Oi,Ps,Ge,Nn,Xa,ts,Bi,Lr,Uf,Dr,_o,yo,fm,Ff,Of,Bf,kf,zf,Gf,ko,vi,Nr,ki,_l,vo,Mo,So,Kr,Qr,Is,Aa,yl,vl,Ls,uy,fn,Ml,fy,Mn,zo,Go,rt,dy,Ea,Hf,sr,py,_i,Wf,bo,ai,Ca,Ki,Sl,bl,Ft,qa,Gn,Vo,Xf,my,gy,zi,xy,li,or,To,Ra,wo,Ao,Eo,Pa,Eg,Tl,Ia,wl,pm,qf,mm,Or,Ur,Yf,El,Cl,Fs,Ot,gm,Ds,Rl,xm,Pl,Il,Ll,_m,ym,vm,Dl,Nl,Ul,jf,Fl,Mm,Ol,Ye,Ya,Ho,Co,Sm,kl,bm,yy,La,Da,Xn,Ns,vy,zl,ns,Tm,lh,is,hh,uh,wm,Na,Gl,Zf,Am,Wo,Em,Cm,ja,rs,Rm,rd,Hl,Wl,Os,Za,sn,Br,$a,Ja,Sn,qn,ar,Ka,Qa,hi,Xo,fh,Im,Lm,$f,Jf,Kf,dh,ec,ph,tc,mh,nc,gh,ic,Nm,xh,rc,sc,oc,Yt,ac,Yn,ui,Cg,Ry,Py,Mi,_h,Si,bi,Un,yh,vh,ss,Mh,Sh,bh,Th,fi,os,wh,Ah,Eh,cc,as,Ch,Rh,Pg,Ph,Bs,cs,Qf,Bm,km,qo,ql,Yl,Qi,lc,es,zm,Gm,vn,sd,hc,od,kr,ks,ad,ls,Po,Io,Yo,Ih,Gd,Dy,Vd,Ny,Uy,Fy,Oy,By,ky,zy,jl,cd,Jt,z3,Vm,uc,hd,Wd=yt(()=>{Wm=0,ud=1,Xm=2,zs=1,qm=2,jo=3,hs=0,En=1,ln=2,Gs=0,Zo=1,Vs=2,fd=3,dd=4,Ym=5,Hs=100,jm=101,Zm=102,$m=103,Jm=104,Km=200,Qm=201,eg=202,tg=203,pd=204,md=205,ng=206,ig=207,rg=208,sg=209,og=210,ag=211,cg=212,lg=213,hg=214,Jl=0,Kl=1,Ql=2,Do=3,eh=4,th=5,nh=6,ih=7,fc=0,ug=1,fg=2,cr=0,gd=1,xd=2,_d=3,yd=4,vd=5,Md=6,Sd=7,bd=300,zr=301,us=302,dc=303,pc=304,nr=1e3,er=1001,rh=1002,tn=1003,Lh=1004,Td=1005,Vn=1006,dg=1007,Ws=1008,Qn=1009,wd=1010,Ad=1011,$o=1012,Dh=1013,Gi=1014,jn=1015,Vi=1016,Nh=1017,Uh=1018,Xs=1020,Ed=35902,Cd=35899,Rd=1021,Pd=1022,Hi=1023,ir=1026,lr=1027,Fh=1028,Oh=1029,fs=1030,Bh=1031,kh=1033,mc=33776,gc=33777,xc=33778,_c=33779,zh=35840,Gh=35841,Vh=35842,Hh=35843,Wh=36196,Xh=37492,qh=37496,Yh=37488,jh=37489,yc=37490,Zh=37491,$h=37808,Jh=37809,Kh=37810,Qh=37811,eu=37812,tu=37813,nu=37814,iu=37815,ru=37816,su=37817,ou=37818,au=37819,cu=37820,lu=37821,hu=36492,uu=36494,fu=36495,du=36283,pu=36284,vc=36285,mu=36286,ka=2300,sh=2301,Zl=2302,ed=2303,td=2400,nd=2401,id=2402,pg=3200,Jo=0,mg=1,Gr="",Nt="srgb",za="srgb-linear",Ga="linear",Ut="srgb",$l=7680,gg=519,xg=512,_g=513,yg=514,Id=515,vg=516,Mg=517,Ld=518,Dd=519,Nd=35044,Ud="300 es",yi=2e3,No=2001;B_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B_.Float16Array=Float16Array);em={},Uo=null;wg={[Jl]:Jl,[Ql]:nh,[eh]:eh,[Do]:th,[Kl]:Kl,[nh]:Ql,[ih]:ih,[th]:Do},rr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tm=1234567,Ua=Math.PI/180,Us=180/Math.PI;Ti={DEG2RAD:Ua,RAD2DEG:Us,generateUUID:ds,clamp:dt,euclideanModulo:Fd,mapLinear:z_,inverseLerp:G_,lerp:Fa,damp:V_,pingpong:H_,smoothstep:W_,smootherstep:X_,randInt:q_,randFloat:Y_,randFloatSpread:j_,seededRandom:Z_,degToRad:$_,radToDeg:J_,isPowerOfTwo:K_,ceilPowerOfTwo:Q_,floorPowerOfTwo:Mc,setQuaternionFromProperEuler:ey,normalize:Bd,denormalize:Od},Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],f=s[o+0],m=s[o+1],d=s[o+2],x=s[o+3];if(u!==x||c!==f||l!==m||h!==d){let p=c*f+l*m+h*d+u*x;p<0&&(f=-f,m=-m,d=-d,x=-x,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),b=Math.sin(_);g=Math.sin(g*_)/b,a=Math.sin(a*_)/b,c=c*g+f*a,l=l*g+m*a,h=h*g+d*a,u=u*g+x*a}else{c=c*g+f*a,l=l*g+m*a,h=h*g+d*a,u=u*g+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],f=s[o+1],m=s[o+2],d=s[o+3];return e[t]=a*d+h*u+c*m-l*f,e[t+1]=c*d+h*f+l*u-a*m,e[t+2]=l*d+h*m+a*f-c*u,e[t+3]=h*d-a*u-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),f=c(i/2),m=c(r/2),d=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*m*d,this._y=l*m*u-f*h*d,this._z=l*h*d+f*m*u,this._w=l*h*u-f*m*d;break;case"YXZ":this._x=f*h*u+l*m*d,this._y=l*m*u-f*h*d,this._z=l*h*d-f*m*u,this._w=l*h*u+f*m*d;break;case"ZXY":this._x=f*h*u-l*m*d,this._y=l*m*u+f*h*d,this._z=l*h*d+f*m*u,this._w=l*h*u-f*m*d;break;case"ZYX":this._x=f*h*u-l*m*d,this._y=l*m*u+f*h*d,this._z=l*h*d-f*m*u,this._w=l*h*u+f*m*d;break;case"YZX":this._x=f*h*u+l*m*d,this._y=l*m*u+f*h*d,this._z=l*h*d-f*m*u,this._w=l*h*u-f*m*d;break;case"XZY":this._x=f*h*u-l*m*d,this._y=l*m*u-f*h*d,this._z=l*h*d+f*m*u,this._w=l*h*u+f*m*d;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+a+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(i>a&&i>u){let m=2*Math.sqrt(1+i-a-u);this._w=(h-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>u){let m=2*Math.sqrt(1+a-i-u);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+u-i-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ef=new V,nm=new Hn,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],m=i[5],d=i[8],x=r[0],p=r[3],g=r[6],_=r[1],b=r[4],S=r[7],E=r[2],v=r[5],y=r[8];return s[0]=o*x+a*_+c*E,s[3]=o*p+a*b+c*v,s[6]=o*g+a*S+c*y,s[1]=l*x+h*_+u*E,s[4]=l*p+h*b+u*v,s[7]=l*g+h*S+u*y,s[2]=f*x+m*_+d*E,s[5]=f*p+m*b+d*v,s[8]=f*g+m*S+d*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,m=l*s-o*c,d=t*u+i*f+r*m;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return e[0]=u*x,e[1]=(r*l-h*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=m*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return tr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return tr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return tr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cf=new st,im=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rm=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt=ty();oh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{po===void 0&&(po=Va("canvas")),po.width=e.width,po.height=e.height;let r=po.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=po}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Va("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fr(t[i]/255)*255):t[i]=Fr(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ny=0,Fo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=ds(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Rf(r[o].image)):s.push(Rf(r[o]))}else s=Rf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};iy=0,Pf=new V,Wn=class n extends rr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=er,r=er,s=Vn,o=Ws,a=Hi,c=Qn,l=n.DEFAULT_ANISOTROPY,h=Gr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:iy++}),this.uuid=ds(),this.name="",this.source=new Fo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pf).x}get height(){return this.source.getSize(Pf).y}get depth(){return this.source.getSize(Pf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=bd;Wn.DEFAULT_ANISOTROPY=1;zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],m=c[5],d=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(d-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(d+p)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,S=(m+1)/2,E=(g+1)/2,v=(h+f)/4,y=(u+x)/4,M=(d+p)/4;return b>S&&b>E?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=v/i,s=y/i):S>E?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=v/r,s=M/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=y/s,r=M/s),this.set(i,r,s,t),this}let _=Math.sqrt((p-d)*(p-d)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-d)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ah=class extends rr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Wn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends ah{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wa=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ch=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ut=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,h,u,f,m,d,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,f,m,d,x,p)}set(e,t,i,r,s,o,a,c,l,h,u,f,m,d,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=m,g[7]=d,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/mo.setFromMatrixColumn(e,0).length(),s=1/mo.setFromMatrixColumn(e,1).length(),o=1/mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,m=o*u,d=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=m+d*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=d+m*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,m=c*u,d=l*h,x=l*u;t[0]=f+x*a,t[4]=d*a-m,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=m*a-d,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,m=c*u,d=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=d+m*a,t[1]=m+d*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,m=o*u,d=a*h,x=a*u;t[0]=c*h,t[4]=d*l-m,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=m*l-d,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,m=o*l,d=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=d*u+m,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=m*u+d,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,m=o*l,d=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=m*u-d,t[2]=d*u-m,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ry,e,sy)}lookAt(e,t,i){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Jr.crossVectors(i,oi),Jr.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Jr.crossVectors(i,oi)),Jr.normalize(),gl.crossVectors(oi,Jr),r[0]=Jr.x,r[4]=gl.x,r[8]=oi.x,r[1]=Jr.y,r[5]=gl.y,r[9]=oi.y,r[2]=Jr.z,r[6]=gl.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],m=i[13],d=i[2],x=i[6],p=i[10],g=i[14],_=i[3],b=i[7],S=i[11],E=i[15],v=r[0],y=r[4],M=r[8],T=r[12],w=r[1],L=r[5],D=r[9],U=r[13],z=r[2],F=r[6],R=r[10],O=r[14],B=r[3],A=r[7],I=r[11],H=r[15];return s[0]=o*v+a*w+c*z+l*B,s[4]=o*y+a*L+c*F+l*A,s[8]=o*M+a*D+c*R+l*I,s[12]=o*T+a*U+c*O+l*H,s[1]=h*v+u*w+f*z+m*B,s[5]=h*y+u*L+f*F+m*A,s[9]=h*M+u*D+f*R+m*I,s[13]=h*T+u*U+f*O+m*H,s[2]=d*v+x*w+p*z+g*B,s[6]=d*y+x*L+p*F+g*A,s[10]=d*M+x*D+p*R+g*I,s[14]=d*T+x*U+p*O+g*H,s[3]=_*v+b*w+S*z+E*B,s[7]=_*y+b*L+S*F+E*A,s[11]=_*M+b*D+S*R+E*I,s[15]=_*T+b*U+S*O+E*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],m=e[14],d=e[3],x=e[7],p=e[11],g=e[15],_=c*m-l*f,b=a*m-l*u,S=a*f-c*u,E=o*m-l*h,v=o*f-c*h,y=o*u-a*h;return t*(x*_-p*b+g*S)-i*(d*_-p*E+g*v)+r*(d*b-x*E+g*y)-s*(d*S-x*v+p*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(s*h-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],m=e[11],d=e[12],x=e[13],p=e[14],g=e[15],_=t*a-i*o,b=t*c-r*o,S=t*l-s*o,E=i*c-r*a,v=i*l-s*a,y=r*l-s*c,M=h*x-u*d,T=h*p-f*d,w=h*g-m*d,L=u*p-f*x,D=u*g-m*x,U=f*g-m*p,z=_*U-b*D+S*L+E*w-v*T+y*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/z;return e[0]=(a*U-c*D+l*L)*F,e[1]=(r*D-i*U-s*L)*F,e[2]=(x*y-p*v+g*E)*F,e[3]=(f*v-u*y-m*E)*F,e[4]=(c*w-o*U-l*T)*F,e[5]=(t*U-r*w+s*T)*F,e[6]=(p*S-d*y-g*b)*F,e[7]=(h*y-f*S+m*b)*F,e[8]=(o*D-a*w+l*M)*F,e[9]=(i*w-t*D-s*M)*F,e[10]=(d*v-x*S+g*_)*F,e[11]=(u*S-h*v-m*_)*F,e[12]=(a*T-o*L-c*M)*F,e[13]=(t*L-i*T+r*M)*F,e[14]=(x*b-d*E-p*_)*F,e[15]=(h*E-u*b+f*_)*F,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,m=s*h,d=s*u,x=o*h,p=o*u,g=a*u,_=c*l,b=c*h,S=c*u,E=i.x,v=i.y,y=i.z;return r[0]=(1-(x+g))*E,r[1]=(m+S)*E,r[2]=(d-b)*E,r[3]=0,r[4]=(m-S)*v,r[5]=(1-(f+g))*v,r[6]=(p+_)*v,r[7]=0,r[8]=(d+b)*y,r[9]=(p-_)*y,r[10]=(1-(f+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=mo.set(r[0],r[1],r[2]).length(),a=mo.set(r[4],r[5],r[6]).length(),c=mo.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Fi.copy(this);let l=1/o,h=1/a,u=1/c;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,t.setFromRotationMatrix(Fi),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=yi,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r),d,x;if(c)d=s/(o-s),x=o*s/(o-s);else if(a===yi)d=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===No)d=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yi,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r),d,x;if(c)d=1/(o-s),x=o/(o-s);else if(a===yi)d=-2/(o-s),x=-(o+s)/(o-s);else if(a===No)d=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=d,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},mo=new V,Fi=new ut,ry=new V(0,0,0),sy=new V(1,1,1),Jr=new V,gl=new V,oi=new V,sm=new ut,om=new Hn,An=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return om.setFromEuler(this),this.setFromQuaternion(om,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};An.DEFAULT_ORDER="XYZ";Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},oy=0,am=new V,go=new Hn,Ir=new ut,xl=new V,wa=new V,ay=new V,cy=new Hn,cm=new V(1,0,0),lm=new V(0,1,0),hm=new V(0,0,1),um={type:"added"},ly={type:"removed"},xo={type:"childadded",child:null},If={type:"childremoved",child:null},Lf=!0,Df=!0,Gt=class n extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:oy++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new An,i=new Hn,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new st}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Lf,this.matrixWorldAutoUpdate=Df,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(cm,e)}rotateY(e){return this.rotateOnAxis(lm,e)}rotateZ(e){return this.rotateOnAxis(hm,e)}translateOnAxis(e,t){return am.copy(e).applyQuaternion(this.quaternion),this.position.add(am.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cm,e)}translateY(e){return this.translateOnAxis(lm,e)}translateZ(e){return this.translateOnAxis(hm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xl.copy(e):xl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ir.lookAt(wa,xl,this.up):Ir.lookAt(xl,wa,this.up),this.quaternion.setFromRotationMatrix(Ir),r&&(Ir.extractRotation(r.matrixWorld),go.setFromRotationMatrix(Ir),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(um),xo.child=e,this.dispatchEvent(xo),xo.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ly),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(um),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,ay),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,cy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),m=o(e.animations),d=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),d.length>0&&(i.nodes=d)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return tr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){tr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Lf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return tr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){tr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Df=e}};Gt.DEFAULT_UP=new V(0,1,0);wt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},hy={type:"move"},Bo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,d=.005;l.inputState.pinching&&f>m+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hy)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ag={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=Fd(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Nf(o,s,e+1/3),this.g=Nf(o,s,e),this.b=Nf(o,s,e-1/3)}return Mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=Ag[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fr(e.r),this.g=Fr(e.g),this.b=Fr(e.b),this}copyLinearToSRGB(e){return this.r=Lo(e.r),this.g=Lo(e.g),this.b=Lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Mt.workingToColorSpace(Nn.copy(this),e),Math.round(dt(Nn.r*255,0,255))*65536+Math.round(dt(Nn.g*255,0,255))*256+Math.round(dt(Nn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Nt){Mt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,r=Nn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Oi),this.setHSL(Oi.h+e,Oi.s+t,Oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Oi),e.getHSL(Ps),Oi.s===0&&(Oi.h=Ps.h),Ps.s===0&&(Ps.h=Oi.h);let i=Fa(Oi.h,Ps.h,t),r=Fa(Oi.s,Ps.s,t),s=Fa(Oi.l,Ps.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Ge;Ge.NAMES=Ag;Xa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ts=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new V,Lr=new V,Uf=new V,Dr=new V,_o=new V,yo=new V,fm=new V,Ff=new V,Of=new V,Bf=new V,kf=new zt,zf=new zt,Gf=new zt,ko=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bi.subVectors(e,t),r.cross(Bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bi.subVectors(r,t),Lr.subVectors(i,t),Uf.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(Lr),c=Bi.dot(Uf),l=Lr.dot(Lr),h=Lr.dot(Uf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,m=(l*c-a*h)*f,d=(o*h-a*c)*f;return s.set(1-m-d,d,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Dr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Dr.x),c.addScaledVector(o,Dr.y),c.addScaledVector(a,Dr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return kf.setScalar(0),zf.setScalar(0),Gf.setScalar(0),kf.fromBufferAttribute(e,t),zf.fromBufferAttribute(e,i),Gf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(kf,s.x),o.addScaledVector(zf,s.y),o.addScaledVector(Gf,s.z),o}static isFrontFacing(e,t,i,r){return Bi.subVectors(i,t),Lr.subVectors(e,t),Bi.cross(Lr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),Bi.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;_o.subVectors(r,i),yo.subVectors(s,i),Ff.subVectors(e,i);let c=_o.dot(Ff),l=yo.dot(Ff);if(c<=0&&l<=0)return t.copy(i);Of.subVectors(e,r);let h=_o.dot(Of),u=yo.dot(Of);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(i).addScaledVector(_o,o);Bf.subVectors(e,s);let m=_o.dot(Bf),d=yo.dot(Bf);if(d>=0&&m<=d)return t.copy(s);let x=m*l-c*d;if(x<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(yo,a);let p=h*d-m*u;if(p<=0&&u-h>=0&&m-d>=0)return fm.subVectors(s,r),a=(u-h)/(u-h+(m-d)),t.copy(r).addScaledVector(fm,a);let g=1/(p+x+f);return o=x*g,a=f*g,t.copy(i).addScaledVector(_o,o).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(s,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_l.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(e.matrixWorld),this.union(_l)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Aa),yl.subVectors(this.max,Aa),vo.subVectors(e.a,Aa),Mo.subVectors(e.b,Aa),So.subVectors(e.c,Aa),!Vf(uy,vo,Mo,So,yl)))return!1;Kr.subVectors(Mo,vo),Qr.subVectors(So,Mo),Is.subVectors(vo,So);let t=[0,-Kr.z,Kr.y,0,-Qr.z,Qr.y,0,-Is.z,Is.y,Kr.z,0,-Kr.x,Qr.z,0,-Qr.x,Is.z,0,-Is.x,-Kr.y,Kr.x,0,-Qr.y,Qr.x,0,-Is.y,Is.x,0];return Vf(t,vo,Mo,So,yl)?(vl.crossVectors(Kr,Qr),t=[vl.x,vl.y,vl.z],Vf(t,vo,Mo,So,yl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nr=[new V,new V,new V,new V,new V,new V,new V,new V],ki=new V,_l=new vi,vo=new V,Mo=new V,So=new V,Kr=new V,Qr=new V,Is=new V,Aa=new V,yl=new V,vl=new V,Ls=new V,uy=[1,0,0,0,1,0,0,0,1];fn=new V,Ml=new Te,fy=0,Mn=class extends rr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}},zo=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Go=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},rt=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},dy=new vi,Ea=new V,Hf=new V,sr=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(Hf)),this.expandByPoint(Ea.copy(e.center).sub(Hf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},py=0,_i=new ut,Wf=new Gt,bo=new V,ai=new vi,Ca=new vi,Ki=new V,Sl=new V,bl=new V,Ft=class n extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(O_(e)?Go:zo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return Wf.lookAt(e),Wf.updateMatrix(),this.applyMatrix4(Wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new rt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,ai.min),bl.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(Sl.addVectors(ai.min,Ca.min),bl.addVectors(ai.max,Ca.max),ai.expandByPoint(Sl),ai.expandByPoint(bl)):(ai.expandByPoint(Ca.min),ai.expandByPoint(Ca.max))}ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ki.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ki));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ki.fromBufferAttribute(a,l),c&&(bo.fromBufferAttribute(e,l),Ki.add(bo)),r=Math.max(r,i.distanceToSquared(Ki))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new V,c[T]=new V;let h=new V,u=new V,f=new V,m=new Te,d=new Te,x=new Te,p=new V,g=new V;function _(T,w,L){l[T]=l[w]=l[L]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,L),m.fromBufferAttribute(s,T),d.fromBufferAttribute(s,w),x.fromBufferAttribute(s,L),u.sub(h),f.sub(h),d.sub(m),x.sub(m);let D=1/(d.x*x.y-x.x*d.y);isFinite(D)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(D),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(D),a[T].add(p),a[w].add(p),a[L].add(p),c[T].add(g),c[w].add(g),c[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,w=b.length;T<w;++T){let L=b[T],D=L.start,U=L.count;for(let z=D,F=Math.min(e.count,D+U);z<F;z+=3)_(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let S=new V,E=new V,v=new V,y=new V;function M(T){v.fromBufferAttribute(r,T),y.copy(v);let w=a[T];S.copy(w),S.sub(v.multiplyScalar(v.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),E.crossVectors(y,w);let D=E.dot(c[T])<0?-1:1;o.setXYZW(T,S.x,S.y,S.z,D)}for(let T=0,w=i.count;T<w;++T)l[T]&&M(T);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let r=new V,s=new V,o=new V,a=new V,c=new V,l=new V,h=new V,u=new V;if(e)for(let f=0,m=e.count;f<m;f+=3){let d=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,d),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ki.fromBufferAttribute(e,t),Ki.normalize(),e.setXYZ(t,Ki.x,Ki.y,Ki.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),m=0,d=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let g=0;g<h;g++)f[d++]=l[m++]}return new Mn(f,h,u)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],m=e(f,i);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let m=l[u];h.push(m.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Nd,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};Gn=new V,Vo=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?gu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Od(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.data.array)}},Xf=new V,my=new V,gy=new st,zi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xf.subVectors(i,t).cross(my.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gy.getNormalMatrix(e),r=this.coplanarPoint(Xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xy=0,li=class extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xy++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Zo,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},or=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ra=new V,wo=new V,Ao=new V,Eo=new Te,Pa=new Te,Eg=new ut,Tl=new V,Ia=new V,wl=new V,pm=new Te,qf=new Te,mm=new Te,Or=class extends Gt{constructor(e=new or){if(super(),this.isSprite=!0,this.type="Sprite",To===void 0){To=new Ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qa(t,5);To.setIndex([0,1,2,0,2,3]),To.setAttribute("position",new Vo(i,3,0,!1)),To.setAttribute("uv",new Vo(i,2,3,!1))}this.geometry=To,this.material=e,this.center=new Te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wo.setFromMatrixScale(this.matrixWorld),Eg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wo.multiplyScalar(-Ao.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;Al(Tl.set(-.5,-.5,0),Ao,o,wo,r,s),Al(Ia.set(.5,-.5,0),Ao,o,wo,r,s),Al(wl.set(.5,.5,0),Ao,o,wo,r,s),pm.set(0,0),qf.set(1,0),mm.set(1,1);let a=e.ray.intersectTriangle(Tl,Ia,wl,!1,Ra);if(a===null&&(Al(Ia.set(-.5,.5,0),Ao,o,wo,r,s),qf.set(0,1),a=e.ray.intersectTriangle(Tl,wl,Ia,!1,Ra),a===null))return;let c=e.ray.origin.distanceTo(Ra);c<e.near||c>e.far||t.push({distance:c,point:Ra.clone(),uv:ko.getInterpolation(Ra,Tl,Ia,wl,pm,qf,mm,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};Ur=new V,Yf=new V,El=new V,Cl=new V,Fs=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Yf.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),Cl.copy(this.origin).sub(Yf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(El),a=Cl.dot(this.direction),c=-Cl.dot(El),l=Cl.lengthSq(),h=Math.abs(1-o*o),u,f,m,d;if(h>0)if(u=o*c-a,f=o*a-c,d=s*h,u>=0)if(f>=-d)if(f<=d){let x=1/h;u*=x,f*=x,m=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;else f<=-d?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),m=-u*u+f*(f+2*c)+l):f<=d?(u=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),m=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),m=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yf).addScaledVector(El,f),m}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let i=Ur.dot(this.direction),r=Ur.dot(Ur)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,m=e.z-o.z,d=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=i.x-o.x,_=i.y-o.y,b=i.z-o.z,S=Math.abs(c),E=Math.abs(l),v=Math.abs(h),y,M,T,w,L,D,U,z,F,R,O,B;if(S>=E&&S>=v?(T=c,D=u,F=d,B=g,c>=0?(y=l,M=h,w=f,L=m,U=x,z=p,R=_,O=b):(y=h,M=l,w=m,L=f,U=p,z=x,R=b,O=_)):E>=v?(T=l,D=f,F=x,B=_,l>=0?(y=h,M=c,w=m,L=u,U=p,z=d,R=b,O=g):(y=c,M=h,w=u,L=m,U=d,z=p,R=g,O=b)):(T=h,D=m,F=p,B=b,h>=0?(y=c,M=l,w=u,L=f,U=d,z=x,R=g,O=_):(y=l,M=c,w=f,L=u,U=x,z=d,R=_,O=g)),T===0)return null;let A=y/T,I=M/T,H=1/T,q=w-A*D,se=L-I*D,Y=U-A*F,oe=z-I*F,ge=R-A*B,Ee=O-I*B,ae=ge*oe-Ee*Y,Fe=q*Ee-se*ge,nt=Y*se-oe*q;if(r){if(ae<0||Fe<0||nt<0)return null}else if((ae<0||Fe<0||nt<0)&&(ae>0||Fe>0||nt>0))return null;let le=ae+Fe+nt;if(le===0)return null;let Ie=H*(ae*D+Fe*F+nt*B);return(le>0?Ie<0:Ie>0)?null:this.at(Ie/le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gm=new ut,Ds=new Fs,Rl=new sr,xm=new V,Pl=new V,Il=new V,Ll=new V,_m=new V,ym=new V,vm=new V,Dl=new Te,Nl=new Te,Ul=new Te,jf=new zt,Fl=new zt,Mm=new V,Ol=new V,Ye=class extends Gt{constructor(e=new Ft,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Fl.setScalar(0);for(let l=0,h=o.length;l<h;l++){let u=c[l];u!==0&&(jf.fromBufferAttribute(o[l],t),a?Fl.addScaledVector(jf,u):Fl.addScaledVector(jf.sub(i),u))}i.add(Fl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Ds.copy(e.ray).recast(e.near),!(Rl.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(Rl,xm)===null||Ds.origin.distanceToSquared(xm)>(e.far-e.near)**2))&&(gm.copy(s).invert(),Ds.copy(e.ray).applyMatrix4(gm),!(i.boundingBox!==null&&Ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let p=f[d],g=o[p.materialIndex],_=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let S=_,E=b;S<E;S+=3){let v=a.getX(S),y=a.getX(S+1),M=a.getX(S+2);r=Bl(this,g,e,i,l,h,u,v,y,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let d=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let _=a.getX(p),b=a.getX(p+1),S=a.getX(p+2);r=Bl(this,o,e,i,l,h,u,_,b,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,x=f.length;d<x;d++){let p=f[d],g=o[p.materialIndex],_=Math.max(p.start,m.start),b=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let S=_,E=b;S<E;S+=3){let v=S,y=S+1,M=S+2;r=Bl(this,g,e,i,l,h,u,v,y,M),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let d=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=d,g=x;p<g;p+=3){let _=p,b=p+1,S=p+2;r=Bl(this,o,e,i,l,h,u,_,b,S),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};Ya=class extends Wn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=tn,h=tn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ho=class extends Mn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Co=new ut,Sm=new ut,kl=[],bm=new vi,yy=new ut,La=new Ye,Da=new sr,Xn=class extends Ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ho(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,yy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),bm.copy(e.boundingBox).applyMatrix4(Co),this.boundingBox.union(bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Co),Da.copy(e.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),e.ray.intersectsSphere(Da)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Co),Sm.multiplyMatrices(i,Co),La.matrixWorld=Sm,La.raycast(e,kl);for(let o=0,a=kl.length;o<a;o++){let c=kl[o];c.instanceId=s,c.object=this,t.push(c)}kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ho(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(r*this.count),r,this.count,Fh,jn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ns=new sr,vy=new Te(.5,.5),zl=new V,ns=class{constructor(e=new zi,t=new zi,i=new zi,r=new zi,s=new zi,o=new zi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],m=s[7],d=s[8],x=s[9],p=s[10],g=s[11],_=s[12],b=s[13],S=s[14],E=s[15];if(r[0].setComponents(l-o,m-h,g-d,E-_).normalize(),r[1].setComponents(l+o,m+h,g+d,E+_).normalize(),r[2].setComponents(l+a,m+u,g+x,E+b).normalize(),r[3].setComponents(l-a,m-u,g-x,E-b).normalize(),i)r[4].setComponents(c,f,p,S).normalize(),r[5].setComponents(l-c,m-f,g-p,E-S).normalize();else if(r[4].setComponents(l-c,m-f,g-p,E-S).normalize(),t===yi)r[5].setComponents(l+c,m+f,g+p,E+S).normalize();else if(t===No)r[5].setComponents(c,f,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(e){Ns.center.set(0,0,0);let t=vy.distanceTo(e.center);return Ns.radius=.7071067811865476+t,Ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(zl.x=r.normal.x>0?e.max.x:e.min.x,zl.y=r.normal.y>0?e.max.y:e.min.y,zl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tm=new ut,lh=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Tm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ns),i[r].setFromProjectionMatrix(Tm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ns),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}},is=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hh=new V,uh=new V,wm=new ut,Na=new Fs,Gl=new sr,Zf=new V,Am=new V,Wo=class extends Gt{constructor(e=new Ft,t=new is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)hh.fromBufferAttribute(t,r-1),uh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=hh.distanceTo(uh);e.setAttribute("lineDistance",new rt(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),Gl.radius+=s,e.ray.intersectsSphere(Gl)===!1)return;wm.copy(r).invert(),Na.copy(e.ray).applyMatrix4(wm);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let m=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=m,p=d-1;x<p;x+=l){let g=h.getX(x),_=h.getX(x+1),b=Vl(this,e,Na,c,g,_,x);b&&t.push(b)}if(this.isLineLoop){let x=h.getX(d-1),p=h.getX(m),g=Vl(this,e,Na,c,x,p,d-1);g&&t.push(g)}}else{let m=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=m,p=d-1;x<p;x+=l){let g=Vl(this,e,Na,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Vl(this,e,Na,c,d-1,m,d-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Em=new V,Cm=new V,ja=class extends Wo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Em.fromBufferAttribute(t,r),Cm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Em.distanceTo(Cm);e.setAttribute("lineDistance",new rt(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},rs=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rm=new ut,rd=new Fs,Hl=new sr,Wl=new V,Os=class extends Gt{constructor(e=new Ft,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;Rm.copy(r).invert(),rd.copy(e.ray).applyMatrix4(Rm);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let d=f,x=m;d<x;d++){let p=l.getX(d);Wl.fromBufferAttribute(u,p),Pm(Wl,p,c,r,e,t,this)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let d=f,x=m;d<x;d++)Wl.fromBufferAttribute(u,d),Pm(Wl,d,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Za=class extends Wn{constructor(e=[],t=zr,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sn=class extends Wn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Br=class extends Wn{constructor(e,t,i=Gi,r,s,o,a=tn,c=tn,l,h=ir,u=1){if(h!==ir&&h!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends Br{constructor(e,t=Gi,i=zr,r,s,o=tn,a=tn,c,l=ir){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ja=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class n extends Ft{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,m=0;d("z","y","x",-1,-1,i,t,e,o,s,0),d("z","y","x",1,-1,i,t,-e,o,s,1),d("x","z","y",1,1,e,i,t,r,o,2),d("x","z","y",1,-1,e,i,-t,r,o,3),d("x","y","z",1,-1,e,t,i,r,s,4),d("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function d(x,p,g,_,b,S,E,v,y,M,T){let w=S/y,L=E/M,D=S/2,U=E/2,z=v/2,F=y+1,R=M+1,O=0,B=0,A=new V;for(let I=0;I<R;I++){let H=I*L-U;for(let q=0;q<F;q++){let se=q*w-D;A[x]=se*_,A[p]=H*b,A[g]=z,l.push(A.x,A.y,A.z),A[x]=0,A[p]=0,A[g]=v>0?1:-1,h.push(A.x,A.y,A.z),u.push(q/y),u.push(1-I/M),O+=1}}for(let I=0;I<M;I++)for(let H=0;H<y;H++){let q=f+H+F*I,se=f+H+F*(I+1),Y=f+(H+1)+F*(I+1),oe=f+(H+1)+F*I;c.push(q,se,oe),c.push(se,Y,oe),B+=6}a.addGroup(m,B,T),m+=B,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qn=class n extends Ft{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],m=[],d=0,x=[],p=i/2,g=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(f,3)),this.setAttribute("uv",new rt(m,2));function _(){let S=new V,E=new V,v=0,y=(t-e)/i;for(let M=0;M<=s;M++){let T=[],w=M/s,L=w*(t-e)+e;for(let D=0;D<=r;D++){let U=D/r,z=U*c+a,F=Math.sin(z),R=Math.cos(z);E.x=L*F,E.y=-w*i+p,E.z=L*R,u.push(E.x,E.y,E.z),S.set(F,y,R).normalize(),f.push(S.x,S.y,S.z),m.push(U,1-w),T.push(d++)}x.push(T)}for(let M=0;M<r;M++)for(let T=0;T<s;T++){let w=x[T][M],L=x[T+1][M],D=x[T+1][M+1],U=x[T][M+1];(e>0||T!==0)&&(h.push(w,L,U),v+=3),(t>0||T!==s-1)&&(h.push(L,D,U),v+=3)}l.addGroup(g,v,0),g+=v}function b(S){let E=d,v=new Te,y=new V,M=0,T=S===!0?e:t,w=S===!0?1:-1;for(let D=1;D<=r;D++)u.push(0,p*w,0),f.push(0,w,0),m.push(.5,.5),d++;let L=d;for(let D=0;D<=r;D++){let z=D/r*c+a,F=Math.cos(z),R=Math.sin(z);y.x=T*R,y.y=p*w,y.z=T*F,u.push(y.x,y.y,y.z),f.push(0,w,0),v.x=F*.5+.5,v.y=R*.5*w+.5,m.push(v.x,v.y),d++}for(let D=0;D<r;D++){let U=E+D,z=L+D;S===!0?h.push(z,z+1,U):h.push(z+1,z,U),M+=3}l.addGroup(g,M,S===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ar=class n extends qn{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ka=class n extends Ft{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new rt(s,3)),this.setAttribute("normal",new rt(s.slice(),3)),this.setAttribute("uv",new rt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let b=new V,S=new V,E=new V;for(let v=0;v<t.length;v+=3)m(t[v+0],b),m(t[v+1],S),m(t[v+2],E),c(b,S,E,_)}function c(_,b,S,E){let v=E+1,y=[];for(let M=0;M<=v;M++){y[M]=[];let T=_.clone().lerp(S,M/v),w=b.clone().lerp(S,M/v),L=v-M;for(let D=0;D<=L;D++)D===0&&M===v?y[M][D]=T:y[M][D]=T.clone().lerp(w,D/L)}for(let M=0;M<v;M++)for(let T=0;T<2*(v-M)-1;T++){let w=Math.floor(T/2);T%2===0?(f(y[M][w+1]),f(y[M+1][w]),f(y[M][w])):(f(y[M][w+1]),f(y[M+1][w+1]),f(y[M+1][w]))}}function l(_){let b=new V;for(let S=0;S<s.length;S+=3)b.x=s[S+0],b.y=s[S+1],b.z=s[S+2],b.normalize().multiplyScalar(_),s[S+0]=b.x,s[S+1]=b.y,s[S+2]=b.z}function h(){let _=new V;for(let b=0;b<s.length;b+=3){_.x=s[b+0],_.y=s[b+1],_.z=s[b+2];let S=p(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;o.push(S,1-E)}d(),u()}function u(){for(let _=0;_<o.length;_+=6){let b=o[_+0],S=o[_+2],E=o[_+4],v=Math.max(b,S,E),y=Math.min(b,S,E);v>.9&&y<.1&&(b<.2&&(o[_+0]+=1),S<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function m(_,b){let S=_*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function d(){let _=new V,b=new V,S=new V,E=new V,v=new Te,y=new Te,M=new Te;for(let T=0,w=0;T<s.length;T+=9,w+=6){_.set(s[T+0],s[T+1],s[T+2]),b.set(s[T+3],s[T+4],s[T+5]),S.set(s[T+6],s[T+7],s[T+8]),v.set(o[w+0],o[w+1]),y.set(o[w+2],o[w+3]),M.set(o[w+4],o[w+5]),E.copy(_).add(b).add(S).divideScalar(3);let L=p(E);x(v,w+0,_,L),x(y,w+2,b,L),x(M,w+4,S,L)}}function x(_,b,S,E){E<0&&_.x===1&&(o[b]=_.x-1),S.x===0&&S.z===0&&(o[b]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Qa=class n extends Ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},hi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],f=i[r+1]-h,m=(o-h)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Te:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],s=[],o=[],a=new V,c=new ut;for(let m=0;m<=e;m++){let d=m/e;r[m]=this.getTangentAt(d,new V)}s[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(dt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,d))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(dt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let d=1;d<=e;d++)s[d].applyMatrix4(c.makeRotationAxis(r[d],m*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xo=class extends hi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=l-this.aY;c=f*h-m*u+this.aX,l=f*u+m*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fh=class extends Xo{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Im=new V,Lm=new V,$f=new kd,Jf=new kd,Kf=new kd,dh=class extends hi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Lm.subVectors(r[0],r[1]).add(r[0]),l=Lm);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Im.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Im),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(u),m),x=Math.pow(u.distanceToSquared(f),m),p=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),d<1e-4&&(d=x),p<1e-4&&(p=x),$f.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,d,x,p),Jf.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,d,x,p),Kf.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,d,x,p)}else this.curveType==="catmullrom"&&($f.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Jf.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Kf.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set($f.calc(c),Jf.calc(c),Kf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ec=class extends hi{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ba(e,r.x,s.x,o.x,a.x),Ba(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ph=class extends hi{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ba(e,r.x,s.x,o.x,a.x),Ba(e,r.y,s.y,o.y,a.y),Ba(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends hi{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends hi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends hi{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Oa(e,r.x,s.x,o.x),Oa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends hi{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Oa(e,r.x,s.x,o.x),Oa(e,r.y,s.y,o.y),Oa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends hi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(Dm(a,c.x,l.x,h.x,u.x),Dm(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},Nm=Object.freeze({__proto__:null,ArcCurve:fh,CatmullRomCurve3:dh,CubicBezierCurve:ec,CubicBezierCurve3:ph,EllipseCurve:Xo,LineCurve:tc,LineCurve3:mh,QuadraticBezierCurve:nc,QuadraticBezierCurve3:gh,SplineCurve:ic}),xh=class extends hi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nm[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Nm[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},rc=class extends xh{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new tc(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new nc(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new ec(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ic(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Xo(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},sc=class n extends Ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},oc=class n extends Ft{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new V,f=new Te,m=new V,d=new V,x=new V,p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,m.x=g*1,m.y=-p,m.z=g*0,x.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,m.x=g*1,m.y=-p,m.z=g*0,d.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),c.push(m.x,m.y,m.z),x.copy(d)}for(let _=0;_<=t;_++){let b=i+_*h*r,S=Math.sin(b),E=Math.cos(b);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*S,u.y=e[v].y,u.z=e[v].x*E,o.push(u.x,u.y,u.z),f.x=_/t,f.y=v/(e.length-1),a.push(f.x,f.y);let y=c[3*v+0]*S,M=c[3*v+1],T=c[3*v+0]*E;l.push(y,M,T)}}for(let _=0;_<t;_++)for(let b=0;b<e.length-1;b++){let S=b+_*e.length,E=S,v=S+e.length,y=S+e.length+1,M=S+1;s.push(E,v,M),s.push(y,M,v)}this.setIndex(s),this.setAttribute("position",new rt(o,3)),this.setAttribute("uv",new rt(a,2)),this.setAttribute("normal",new rt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Yt=class n extends Ft{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,m=[],d=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*f-o;for(let b=0;b<l;b++){let S=b*u-s;d.push(S,-_,0),x.push(0,0,1),p.push(b/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let b=_+l*g,S=_+l*(g+1),E=_+1+l*(g+1),v=_+1+l*g;m.push(b,S,v),m.push(S,E,v)}this.setIndex(m),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ac=class n extends Ft{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/r,m=new V,d=new Te;for(let x=0;x<=r;x++){for(let p=0;p<=i;p++){let g=s+p/i*o;m.x=u*Math.cos(g),m.y=u*Math.sin(g),c.push(m.x,m.y,m.z),l.push(0,0,1),d.x=(m.x/t+1)/2,d.y=(m.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let x=0;x<r;x++){let p=x*(i+1);for(let g=0;g<i;g++){let _=g+p,b=_,S=_+i+1,E=_+i+2,v=_+1;a.push(b,S,v),a.push(S,E,v)}}this.setIndex(a),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Yn=class n extends Ft{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new V,f=new V,m=[],d=[],x=[],p=[];for(let g=0;g<=i;g++){let _=[],b=g/i,S=o+b*a,E=e*Math.cos(S),v=Math.sqrt(e*e-E*E),y=0;g===0&&o===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let T=M/t,w=r+T*s;u.x=-v*Math.cos(w),u.y=E,u.z=v*Math.sin(w),d.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(T+y,1-b),_.push(l++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<t;_++){let b=h[g][_+1],S=h[g][_],E=h[g+1][_],v=h[g+1][_+1];(g!==0||o>0)&&m.push(b,S,v),(g!==i-1||c<Math.PI)&&m.push(S,E,v)}this.setIndex(m),this.setAttribute("position",new rt(d,3)),this.setAttribute("normal",new rt(x,3)),this.setAttribute("uv",new rt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ui=class n extends Ft{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],h=[],u=[],f=new V,m=new V,d=new V;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let g=0;g<=r;g++){let _=g/r*s;m.x=(e+t*Math.cos(p))*Math.cos(_),m.y=(e+t*Math.cos(p))*Math.sin(_),m.z=t*Math.sin(p),l.push(m.x,m.y,m.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(m,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/r),u.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=r;p++){let g=(r+1)*x+p-1,_=(r+1)*(x-1)+p-1,b=(r+1)*(x-1)+p,S=(r+1)*x+p;c.push(g,_,S),c.push(_,b,S)}this.setIndex(c),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Cg={clone:qs,merge:Fn},Ry=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ry,this.fragmentShader=Py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Cy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new zt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_h=class extends Mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bi=class extends li{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Un=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yh=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ss=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mh=class extends ss{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:td,endingEnd:td}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case nd:s=e,a=2*t-i;break;case id:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case nd:o=e,c=2*i-t;break;case id:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,d=(i-t)/(r-t),x=d*d,p=x*d,g=-f*p+2*f*x-f*d,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*d+1,b=(-1-m)*p+(1.5+m)*x+.5*d,S=m*p-m*x;for(let E=0;E!==a;++E)s[E]=g*o[h+E]+_*o[l+E]+b*o[c+E]+S*o[u+E];return s}},Sh=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},bh=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Th=class extends ss{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(i-t)/(r-t),x=1-d;for(let p=0;p!==a;++p)s[p]=o[l+p]*x+o[c+p]*d;return s}let f=a*2,m=e-1;for(let d=0;d!==a;++d){let x=o[l+d],p=o[c+d],g=m*f+d*2,_=u[g],b=u[g+1],S=e*f+d*2,E=h[S],v=h[S+1],y=Ly(i,t,_,E,r);s[d]=Rg(y,x,b,v,p)}return s}};fi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ro(t,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ro(e.times,Array),values:Ro(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Xl(e.settings)&&(i.settings={inTangents:Ro(e.settings.inTangents,Array),outTangents:Ro(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ka:t=this.InterpolantFactoryMethodDiscrete;break;case sh:t=this.InterpolantFactoryMethodLinear;break;case Zl:t=this.InterpolantFactoryMethodSmooth;break;case ed:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return ed}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Xl(this.settings)&&(Fm(this.settings.inTangents,e),Fm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Xl(this.settings)&&(Om(this.settings.inTangents,e),Om(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&k_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Zl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,f=u-i,m=u+i;for(let d=0;d!==i;++d){let x=t[u+d];if(x!==t[f+d]||x!==t[m+d]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,f=o*i;for(let m=0;m!==i;++m)t[f+m]=t[u+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Xl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=sh;os=class extends fi{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=ka;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;wh=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}};wh.prototype.ValueTypeName="color";Ah=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}};Ah.prototype.ValueTypeName="number";Eh=class extends ss{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(s,0,o,l-a,o,l,c);return s}},cc=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}};cc.prototype.ValueTypeName="quaternion";cc.prototype.InterpolantFactoryMethodSmooth=void 0;as=class extends fi{constructor(e,t,i){super(e,t,i)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ka;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;Ch=class extends fi{constructor(e,t,i,r){super(e,t,i,r)}};Ch.prototype.ValueTypeName="vector";Rh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let m=l[u],d=l[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pg=new Rh,Ph=class{constructor(e){this.manager=e!==void 0?e:Pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ph.DEFAULT_MATERIAL_NAME="__DEFAULT";Bs=class extends Gt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cs=class extends Bs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qf=new ut,Bm=new V,km=new V,qo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bm),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qf,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===No||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Qf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=new V,Yl=new Hn,Qi=new V,lc=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,Yl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ql,Yl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Qi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},es=new V,zm=new Te,Gm=new Te,vn=class extends lc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Us*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,zm,Gm),t.subVectors(Gm,zm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sd=class extends qo{constructor(){super(new vn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Us*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},hc=class extends Bs{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new sd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},od=class extends qo{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},kr=class extends Bs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new od}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ks=class extends lc{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ad=class extends qo{constructor(){super(new ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ls=class extends Bs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new ad}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Po=-90,Io=1,Yo=class extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vn(Po,Io,e,t);r.layers=this.layers,this.add(r);let s=new vn(Po,Io,e,t);s.layers=this.layers,this.add(s);let o=new vn(Po,Io,e,t);o.layers=this.layers,this.add(o);let a=new vn(Po,Io,e,t);a.layers=this.layers,this.add(a);let c=new vn(Po,Io,e,t);c.layers=this.layers,this.add(c);let l=new vn(Po,Io,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Ih=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Gd="\\[\\]\\.:\\/",Dy=new RegExp("["+Gd+"]","g"),Vd="[^"+Gd+"]",Ny="[^"+Gd.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",Vd),Fy=/(WCOD+)?/.source.replace("WCOD",Ny),Oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),ky=new RegExp("^"+Uy+Fy+Oy+By+"$"),zy=["material","materials","bones","map"],jl=["__proto__","constructor","prototype"],cd=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dy,"")}static parseTrackName(e){let t=ky.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);zy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(jl.includes(i)||jl.includes(t.objectIndex)||jl.includes(r)||jl.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=cd;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];z3=new Float32Array(1),Vm=new ut,uc=class{constructor(e,t,i=0,r=1/0){this.ray=new Fs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vm),this}intersectObject(e,t=!0,i=[]){return ld(e,this,i,t),i.sort(Hm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ld(e[r],this,i,t);return i.sort(Hm),i}};hd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Kg(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function qy(n){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,f=h.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,h,u),c.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,h){let u=l.array,f=l.updateRanges;if(n.bindBuffer(h,c),f.length===0)n.bufferSubData(h,0,u);else{f.sort(r);let m=0;for(let d=1;d<f.length;d++){let x=f[m],p=f[d];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,f[m]=p)}f.length=m+1;for(let d=0,x=f.length;d<x;d++){let p=f[d];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:s,remove:o,update:a}}function vu(n,e,t){return new Tc(n,{minFilter:Ws,generateMipmaps:e,type:Vi,colorSpace:za,depthBuffer:t})}function Qo(n,e,t){return new Mi({name:n,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:t,side:En,blending:Gs,depthTest:!1,depthWrite:!1})}function Ig(n){return Qo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lg(n){return Qo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function CS(){return Qo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function PS(n,e,t,i,r,s){let o=new Ge(0),a=r===!0?0:1,c,l,h=null,u=0,f=null,m=new WeakMap,d=null;function x(E){let v=E.isScene===!0?E.background:null;if(v&&v.isTexture){let y=v.mapping;(y===zr||y===us||y===dc||y===pc)&&E.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(E):v=e.get(v)}return v}function p(E){let v=E.background,y=m.get(E);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},m.set(E,y));let M=E.backgroundBlurriness;if(y.texture!==v||y.version!==v.pmremVersion||y.blurriness!==M){let T=v.image;if(!(T&&(v.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;d===null&&(d=new Yd(n)),y.renderTarget=d.fromTexture(v,M,y.renderTarget),y.texture!==v&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),v.addEventListener("dispose",y.onTextureDispose),y.texture=v),y.version=v.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function g(E){let v=!1,y=x(E);y===null?b(o,a):y&&y.isColor&&(b(y,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,v){let y=x(v);y&&y.isCubeTexture?(l===void 0&&(l=new Ye(new Sn(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:qs(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(RS.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qg),l.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ut,(h!==y||u!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ye(new Yt(2,2),new Mi({name:"BackgroundMaterial",uniforms:qs(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ut,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function b(E,v){E.getRGB(xu,zd(n)),t.buffers.color.setClear(xu.r,xu.g,xu.b,v,s)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,v=1){o.set(E),a=v,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,b(o,a)},render:g,addToRenderList:_,dispose:S}}function IS(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(L,D,U,z,F){let R=!1,O=u(L,z,U,D);s!==O&&(s=O,l(s.object)),R=m(L,z,U,F),R&&d(L,z,U,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,S(L,D,U,z),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function c(){return n.createVertexArray()}function l(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,D,U,z){let F=z.wireframe===!0,R=i[D.id];R===void 0&&(R={},i[D.id]=R);let O=L.isInstancedMesh===!0?L.id:0,B=R[O];B===void 0&&(B={},R[O]=B);let A=B[U.id];A===void 0&&(A={},B[U.id]=A);let I=A[F];return I===void 0&&(I=f(c()),A[F]=I),I}function f(L){let D=[],U=[],z=[];for(let F=0;F<t;F++)D[F]=0,U[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:L,attributes:{},index:null}}function m(L,D,U,z){let F=s.attributes,R=D.attributes,O=0,B=U.getAttributes();for(let A in B)if(B[A].location>=0){let H=F[A],q=R[A];if(q===void 0&&(A==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),A==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),H===void 0||H.attribute!==q||q&&H.data!==q.data)return!0;O++}return s.attributesNum!==O||s.index!==z}function d(L,D,U,z){let F={},R=D.attributes,O=0,B=U.getAttributes();for(let A in B)if(B[A].location>=0){let H=R[A];H===void 0&&(A==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),A==="instanceColor"&&L.instanceColor&&(H=L.instanceColor));let q={};q.attribute=H,H&&H.data&&(q.data=H.data),F[A]=q,O++}s.attributes=F,s.attributesNum=O,s.index=z}function x(){let L=s.newAttributes;for(let D=0,U=L.length;D<U;D++)L[D]=0}function p(L){g(L,0)}function g(L,D){let U=s.newAttributes,z=s.enabledAttributes,F=s.attributeDivisors;U[L]=1,z[L]===0&&(n.enableVertexAttribArray(L),z[L]=1),F[L]!==D&&(n.vertexAttribDivisor(L,D),F[L]=D)}function _(){let L=s.newAttributes,D=s.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==L[U]&&(n.disableVertexAttribArray(U),D[U]=0)}function b(L,D,U,z,F,R,O){O===!0?n.vertexAttribIPointer(L,D,U,F,R):n.vertexAttribPointer(L,D,U,z,F,R)}function S(L,D,U,z){x();let F=z.attributes,R=U.getAttributes(),O=D.defaultAttributeValues;for(let B in R){let A=R[B];if(A.location>=0){let I=F[B];if(I===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(I=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(I=L.instanceColor)),I!==void 0){let H=I.normalized,q=I.itemSize,se=e.get(I);if(se===void 0)continue;let Y=se.buffer,oe=se.type,ge=se.bytesPerElement,Ee=oe===n.INT||oe===n.UNSIGNED_INT||I.gpuType===Dh;if(I.isInterleavedBufferAttribute){let ae=I.data,Fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,nt=I.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let le=0;le<A.locationSize;le++)g(A.location+le,ae.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let le=0;le<A.locationSize;le++)p(A.location+le);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let le=0;le<A.locationSize;le++)b(A.location+le,q/A.locationSize,oe,H,Fe*ge,(nt+q/A.locationSize*le)*ge,Ee)}else{if(I.isInstancedBufferAttribute){for(let ae=0;ae<A.locationSize;ae++)g(A.location+ae,I.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=I.meshPerAttribute*I.count)}else for(let ae=0;ae<A.locationSize;ae++)p(A.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ae=0;ae<A.locationSize;ae++)b(A.location+ae,q/A.locationSize,oe,H,q*ge,q/A.locationSize*ae*ge,Ee)}}else if(O!==void 0){let H=O[B];if(H!==void 0)switch(H.length){case 2:n.vertexAttrib2fv(A.location,H);break;case 3:n.vertexAttrib3fv(A.location,H);break;case 4:n.vertexAttrib4fv(A.location,H);break;default:n.vertexAttrib1fv(A.location,H)}}}}_()}function E(){T();for(let L in i){let D=i[L];for(let U in D){let z=D[U];for(let F in z){let R=z[F];for(let O in R)h(R[O].object),delete R[O];delete z[F]}}delete i[L]}}function v(L){if(i[L.id]===void 0)return;let D=i[L.id];for(let U in D){let z=D[U];for(let F in z){let R=z[F];for(let O in R)h(R[O].object),delete R[O];delete z[F]}}delete i[L.id]}function y(L){for(let D in i){let U=i[D];for(let z in U){let F=U[z];if(F[L.id]===void 0)continue;let R=F[L.id];for(let O in R)h(R[O].object),delete R[O];delete F[L.id]}}}function M(L){for(let D in i){let U=i[D],z=L.isInstancedMesh===!0?L.id:0,F=U[z];if(F!==void 0){for(let R in F){let O=F[R];for(let B in O)h(O[B].object),delete O[B];delete F[R]}delete U[z],Object.keys(U).length===0&&delete i[D]}}}function T(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function LS(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let m=0;m<h;m++)f+=l[m];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function DS(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Hi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Qn&&y!==jn&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&($e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:S,maxSamples:E,samples:v}}function NS(n){let e=this,t=null,i=0,r=!1,s=!1,o=new zi,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||r;return r=f,i=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let d=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=n.get(u);if(!r||d===null||d.length===0||s&&!p)s?h(null):l();else{let _=s?0:i,b=_*4,S=g.clippingState||null;c.value=S,S=h(d,f,b,m);for(let E=0;E!==b;++E)S[E]=t[E];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,m,d){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,d!==!0||p===null){let g=m+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,S=m;b!==x;++b,S+=4)o.copy(u[b]).applyMatrix4(_,a),o.normal.toArray(p,S),p[S+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function zS(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${e1}u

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
	`)}function GS(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:t1}},`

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
	`)}function VS(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${FS}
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
	`)}function HS(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){let m=f.mapping;if(m===dc||m===pc)if(e.has(f)){let d=e.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let x=new Tc(d.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,d=m===dc||m===pc,x=m===zr||m===us;if(d||x){let p=t.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Mu(n)),p=d?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return d&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new Mu(n)),p=d?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,t.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,m){return m===dc?f.mapping=zr:m===pc&&(f.mapping=us),f}function c(f){let m=0,d=6;for(let x=0;x<d;x++)f[x]!==void 0&&m++;return m===d}function l(f){let m=f.target;m.removeEventListener("dispose",l);let d=e.get(m);d!==void 0&&(e.delete(m),d.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let d=t.get(m);d!==void 0&&(t.delete(m),d.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function WS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&tr("WebGLRenderer: "+i+" extension not supported."),r}}}function XS(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(d=>delete r[d]);function a(d){c(d.target)}function c(d){d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete r[d.id],o.unregister(d);let x=s.get(d);x&&(e.remove(x),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(d,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(d){let x=d.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function u(d){let x=d.index,p=d.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,b=p.count>=65535?Go:zo,S=new b(Math.ceil(_/3)*6,1),E=S.array;if(x!==null){let y=x.array;g=x.version;for(let M=0,T=0;M<_;M+=3){let w=y[M+0],L=y[M+1],D=y[M+2];E[T++]=w,E[T++]=L,E[T++]=L,E[T++]=D,E[T++]=D,E[T++]=w}}else{g=p.version;for(let y=0,M=0;y<_;y+=3){let T=y+0,w=y+1,L=y+2;E[M++]=T,E[M++]=w,E[M++]=w,E[M++]=L,E[M++]=L,E[M++]=T}}S.version=g;let v=s.get(d);v&&e.remove(v),s.set(d,S)}function f(d){let x=s.get(d);if(x){let p=d.index;p!==null&&x.version<p.version&&u(d)}else u(d);return s.get(d)}function m(){for(let d in r){let x=r[d].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:m}}function qS(n,e,t){let i;function r(u){i=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,s,u*o),t.update(f,i,1)}function l(u,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,u*o,m),t.update(f,i,m))}function h(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,u,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function YS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function jS(n,e,t){let i=new WeakMap,r=new zt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let T=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let m=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;m===!0&&(b=1),d===!0&&(b=2),x===!0&&(b=3);let S=a.attributes.position.count*b,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let v=new Float32Array(S*E*4*u),y=new Wa(v,S,E,u);y.type=jn,y.needsUpdate=!0;let M=b*4;for(let w=0;w<u;w++){let L=p[w],D=g[w],U=_[w],z=S*E*4*w;for(let F=0;F<L.count;F++){let R=F*M;m===!0&&(r.fromBufferAttribute(L,F),v[z+R+0]=r.x,v[z+R+1]=r.y,v[z+R+2]=r.z,v[z+R+3]=0),d===!0&&(r.fromBufferAttribute(D,F),v[z+R+4]=r.x,v[z+R+5]=r.y,v[z+R+6]=r.z,v[z+R+7]=0),x===!0&&(r.fromBufferAttribute(U,F),v[z+R+8]=r.x,v[z+R+9]=r.y,v[z+R+10]=r.z,v[z+R+11]=U.itemSize===4?r.w:1)}}f={count:u,texture:y,size:new Te(S,E)},i.set(a,f),a.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let x=0;x<l.length;x++)m+=l[x];let d=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function ZS(n,e,t,i,r){let s=new WeakMap;function o(l){let h=r.render.frame,u=l.geometry,f=e.get(l,u);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return f}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function JS(n,e,t,i,r,s){let o=new ci(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ft;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));let u=new _h({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ye(h,u),m=new ks(-1,1,1,-1,0,1),d=null,x=null,p=!1,g,_=null,b=[],S=!1,E=performance.now();this.setSize=function(v,y){o.setSize(v,y),a!==null&&a.setSize(v,y),c!==null&&c.setSize(v,y);for(let M=0;M<b.length;M++){let T=b[M];T.setSize&&T.setSize(v,y)}},this.setEffects=function(v){b=v,S=b.length>0&&b[0].isRenderPass===!0;let y=o.width,M=o.height;b.length>0&&a===null&&(a=new ci(y,M,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),c=new ci(y,M,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let T=r===!0&&b.some(w=>w.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Br(y,M),s===!0&&(l.format=lr,l.type=Xs)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let w=0;w<b.length;w++){let L=b[w];L.setSize&&L.setSize(y,M),T&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(v,y){if(p||v.toneMapping===cr&&b.length===0)return!1;if(_=y,y!==null){let M=y.width,T=y.height;(o.width!==M||o.height!==T)&&this.setSize(M,T)}return S===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=cr,!0},this.hasRenderPass=function(){return S},this.end=function(v){v.toneMapping=g,p=!0;let y=performance.now(),M=(y-E)/1e3;E=y;let T=o,w=a;for(let L=0;L<b.length;L++){let D=b[L];D.enabled!==!1&&(D.render(v,w,T,M),D.needsSwap!==!1&&(T=w,w=w===a?c:a))}if(d!==v.outputColorSpace||x!==v.toneMapping){d=v.outputColorSpace,x=v.toneMapping,u.defines={},Mt.getTransfer(d)===Ut&&(u.defines.SRGB_TRANSFER="");let L=$S[x];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(_),v.render(f,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ug[r];if(s===void 0&&(s=new Float32Array(r),Ug[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bu(n,e){let t=Fg[e];t===void 0&&(t=new Int32Array(e),Fg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function KS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function QS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function e2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function t2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function n2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;kg.set(i),n.uniformMatrix2fv(this.addr,!1,kg),xn(t,i)}}function i2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Bg.set(i),n.uniformMatrix3fv(this.addr,!1,Bg),xn(t,i)}}function r2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(gn(t,i))return;Og.set(i),n.uniformMatrix4fv(this.addr,!1,Og),xn(t,i)}}function s2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function o2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function a2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function c2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function l2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function h2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function u2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function f2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function Tu(n){return n.version===0&&(n.compareFunction=Dd,n.needsUpdate=!0),n}function d2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Tu(i1):s=n1,t.setTexture2D(e||s,r)}function p2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||o1,r)}function m2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Tu(r1):s=a1,t.setTextureCube(e||s,r)}function g2(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||s1,r)}function x2(n){switch(n){case 5126:return KS;case 35664:return QS;case 35665:return e2;case 35666:return t2;case 35674:return n2;case 35675:return i2;case 35676:return r2;case 5124:case 35670:return s2;case 35667:case 35671:return o2;case 35668:case 35672:return a2;case 35669:case 35673:return c2;case 5125:return l2;case 36294:return h2;case 36295:return u2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}function _2(n,e){n.uniform1fv(this.addr,e)}function y2(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function v2(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function M2(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function S2(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function b2(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function T2(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function w2(n,e){n.uniform1iv(this.addr,e)}function A2(n,e){n.uniform2iv(this.addr,e)}function E2(n,e){n.uniform3iv(this.addr,e)}function C2(n,e){n.uniform4iv(this.addr,e)}function R2(n,e){n.uniform1uiv(this.addr,e)}function P2(n,e){n.uniform2uiv(this.addr,e)}function I2(n,e){n.uniform3uiv(this.addr,e)}function L2(n,e){n.uniform4uiv(this.addr,e)}function D2(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Tu(i1):o=n1;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function N2(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||o1,s[o])}function U2(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Tu(r1):o=a1;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function F2(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);gn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||s1,s[o])}function O2(n){switch(n){case 5126:return _2;case 35664:return y2;case 35665:return v2;case 35666:return M2;case 35674:return S2;case 35675:return b2;case 35676:return T2;case 5124:case 35670:return w2;case 35667:case 35671:return A2;case 35668:case 35672:return E2;case 35669:case 35673:return C2;case 5125:return R2;case 36294:return P2;case 36295:return I2;case 36296:return L2;case 35678:case 36198:case 36298:case 36306:case 35682:return D2;case 35679:case 36299:case 36307:return N2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return F2}}function zg(n,e){n.seq.push(e),n.map[e.id]=e}function B2(n,e,t){let i=n.name,r=i.length;for(Xd.lastIndex=0;;){let s=Xd.exec(i),o=Xd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){zg(t,l===void 0?new jd(a,n,e):new Zd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new $d(a),zg(t,u)),t=u}}}function Gg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function G2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function V2(n){Mt._getMatrix(Vg,Mt.workingColorSpace,n);let e=`mat3( ${Vg.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+G2(n.getShaderSource(e),a)}else return s}function H2(n,e){let t=V2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function X2(n,e){let t=W2[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function q2(){Mt.getLuminanceCoefficients(_u);let n=_u.x.toFixed(4),e=_u.y.toFixed(4),t=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bc).join(`
`)}function j2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Z2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function bc(n){return n!==""}function Wg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Jd(n){return n.replace($2,J2)}function J2(n,e){let t=pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jd(t)}function qg(n){return n.replace(K2,Q2)}function Q2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tb(n){return eb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function ib(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":nb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function sb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":rb[n.combine]||"ENVMAP_BLENDING_NONE"}function ob(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=tb(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ib(t),u=sb(t),f=Y2(t),m=j2(s),d=r.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bc).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(bc).join(`
`),p.length>0&&(p+=`
`)):(x=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bc).join(`
`),p=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?pt.tonemapping_pars_fragment:"",t.toneMapping!==cr?X2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,H2("linearToOutputTexel",t.outputColorSpace),q2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bc).join(`
`)),o=Jd(o),o=Wg(o,t),o=Xg(o,t),a=Jd(a),a=Wg(a,t),a=Xg(a,t),o=qg(o),a=qg(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+o,b=g+p+a,S=Gg(r,r.VERTEX_SHADER,_),E=Gg(r,r.FRAGMENT_SHADER,b);r.attachShader(d,S),r.attachShader(d,E),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function v(w){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(d)||"",D=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(E)||"",z=L.trim(),F=D.trim(),R=U.trim(),O=!0,B=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,S,E);else{let A=Hg(r,S,"vertex"),I=Hg(r,E,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+A+`
`+I)}else z!==""?$e("WebGLProgram: Program Info Log:",z):(F===""||R==="")&&(B=!1);B&&(w.diagnostics={runnable:O,programLog:z,vertexShader:{log:F,prefix:x},fragmentShader:{log:R,prefix:p}})}r.deleteShader(S),r.deleteShader(E),y=new Ko(r,d),M=Z2(r,d)}let y;this.getUniforms=function(){return y===void 0&&v(this),y};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(d,k2)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=z2++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=E,this}function cb(n){return n===fs||n===yc||n===vc}function lb(n,e,t,i,r,s){let o=new Oo,a=new Kd,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function d(y,M,T,w,L,D){let U=w.fog,z=L.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,R=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||F,R),B=f[y.type],A=i.precision;y.precision!==null&&(A=i.getMaxPrecision(y.precision),A!==y.precision&&$e("WebGLProgram.getParameters:",y.precision,"not supported, using",A,"instead."));let I=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,H=I!==void 0?I.length:0,q=0;z.morphAttributes.position!==void 0&&(q=1),z.morphAttributes.normal!==void 0&&(q=2),z.morphAttributes.color!==void 0&&(q=3);let se,Y,oe,ge;if(B){let Pe=ur[B];se=Pe.vertexShader,Y=Pe.fragmentShader}else{se=y.vertexShader,Y=y.fragmentShader;let Pe=a.getVertexShaderStage(y),ft=a.getFragmentShaderStage(y);a.update(y,Pe,ft),oe=Pe.id,ge=ft.id}let Ee=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),Fe=L.isInstancedMesh===!0,nt=L.isBatchedMesh===!0,le=!!y.map,Ie=!!y.matcap,xe=!!O,me=xe&&O.isPMREMTexture===!0,re=!!y.aoMap,Le=!!y.lightMap,je=!!y.bumpMap&&y.wireframe===!1,He=!!y.normalMap,ot=!!y.displacementMap,lt=!!y.emissiveMap,Tt=!!y.metalnessMap,it=!!y.roughnessMap,_t=y.anisotropy>0,X=y.clearcoat>0,_n=y.diffuseRoughness>0,k=y.dispersion>0,Q=y.retroreflectivity>0,J=y.iridescence>0,Ne=y.sheen>0,Se=y.transmission>0,Oe=_t&&!!y.anisotropyMap,N=X&&!!y.clearcoatMap,C=X&&!!y.clearcoatNormalMap,j=X&&!!y.clearcoatRoughnessMap,ce=_n&&!!y.diffuseRoughnessMap,ie=J&&!!y.iridescenceMap,Me=J&&!!y.iridescenceThicknessMap,de=Ne&&!!y.sheenColorMap,te=Ne&&!!y.sheenRoughnessMap,ne=!!y.specularMap,be=!!y.specularColorMap,Be=!!y.specularIntensityMap,G=Se&&!!y.transmissionMap,ee=Se&&!!y.thicknessMap,he=!!y.gradientMap,ve=!!y.alphaMap,Ce=y.alphaTest>0,Re=!!y.alphaHash,Qe=!!y.extensions,ue=cr;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ue=n.toneMapping);let ht=me?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,qe={shaderID:B,shaderType:y.type,shaderName:y.name,vertexShader:se,fragmentShader:Y,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:ge,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:A,batching:nt,batchingColor:nt&&L._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&L.instanceColor!==null,instancingMorph:Fe&&L.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Ie,envMap:xe,envMapMode:xe&&O.mapping,envMapPMREM:me,envMapMaxLod:me?ht.length-1:null,envMapSize:me?ht[0].width:null,aoMap:re,lightMap:Le,bumpMap:je,normalMap:He,displacementMap:ot,emissiveMap:lt,normalMapObjectSpace:He&&y.normalMapType===mg,normalMapTangentSpace:He&&y.normalMapType===Jo,packedNormalMap:He&&y.normalMapType===Jo&&cb(y.normalMap.format),metalnessMap:Tt,roughnessMap:it,anisotropy:_t,anisotropyMap:Oe,clearcoat:X,clearcoatMap:N,clearcoatNormalMap:C,clearcoatRoughnessMap:j,diffuseRoughness:_n,diffuseRoughnessMap:ce,dispersion:k,retroreflection:Q,iridescence:J,iridescenceMap:ie,iridescenceThicknessMap:Me,sheen:Ne,sheenColorMap:de,sheenRoughnessMap:te,specularMap:ne,specularColorMap:be,specularIntensityMap:Be,transmission:Se,transmissionMap:G,thicknessMap:ee,gradientMap:he,opaque:y.transparent===!1&&y.blending===Zo&&y.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:Re,combine:y.combine,mapUv:le&&m(y.map.channel),aoMapUv:re&&m(y.aoMap.channel),lightMapUv:Le&&m(y.lightMap.channel),bumpMapUv:je&&m(y.bumpMap.channel),normalMapUv:He&&m(y.normalMap.channel),displacementMapUv:ot&&m(y.displacementMap.channel),emissiveMapUv:lt&&m(y.emissiveMap.channel),metalnessMapUv:Tt&&m(y.metalnessMap.channel),roughnessMapUv:it&&m(y.roughnessMap.channel),anisotropyMapUv:Oe&&m(y.anisotropyMap.channel),clearcoatMapUv:N&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:C&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&m(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&m(y.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:de&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(y.sheenRoughnessMap.channel),specularMapUv:ne&&m(y.specularMap.channel),specularColorMapUv:be&&m(y.specularColorMap.channel),specularIntensityMapUv:Be&&m(y.specularIntensityMap.channel),transmissionMapUv:G&&m(y.transmissionMap.channel),thicknessMapUv:ee&&m(y.thicknessMap.channel),alphaMapUv:ve&&m(y.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(He||_t),vertexNormals:!!z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(le||ve),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||z.attributes.normal===void 0&&He===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ae,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:q,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&Mt.getTransfer(y.map.colorSpace)===Ut,decodeVideoTextureEmissive:lt&&y.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(y.emissiveMap.colorSpace)===Ut,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===En,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let T in y.defines)M.push(T),M.push(y.defines[T]);return y.isRawShaderMaterial===!1&&(p(M,y),g(M,y)),M.push(y.customProgramCacheKey),M.join()}function p(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function g(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let M=f[y.type],T;if(M){let w=ur[M];T=Cg.clone(w.uniforms)}else T=y.uniforms;return T}function b(y,M){let T=h.get(M);return T!==void 0?++T.usedTimes:(T=new ob(n,M,y,r),l.push(T),h.set(M,T)),T}function S(y){if(--y.usedTimes===0){let M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){a.remove(y)}function v(){a.dispose()}return{getParameters:d,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:v}}function hb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ub(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function jg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Zg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,d,x,p,g){let _=n[e];return _===void 0?(_={id:f.id,object:f,geometry:m,material:d,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},n[e]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=d,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),e++,_}function c(f,m,d,x,p,g,_){_.reversedDepth===!0&&(p=-p);let b=a(f,m,d,x,p,g);d.transmission>0?i.push(b):d.transparent===!0?r.push(b):t.push(b)}function l(f,m,d,x,p,g){let _=a(f,m,d,x,p,g);d.transmission>0?i.unshift(_):d.transparent===!0?r.unshift(_):t.unshift(_)}function h(f,m){t.length>1&&t.sort(f||ub),i.length>1&&i.sort(m||jg),r.length>1&&r.sort(m||jg)}function u(){for(let f=e,m=n.length;f<m;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:u,sort:h}}function fb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Zg,n.set(i,[o])):r>=s.length?(o=new Zg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function db(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ge};break;case"SpotLight":t={position:new V,direction:new V,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function pb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function gb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xb(n){let e=new db,t=pb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new ut,o=new ut;function a(l){let h=0,u=0,f=0,m=0,d=0,x=0,p=0,g=0,_=0,b=0,S=0,E=0,v=0,y=0,M=0,T=0;l.sort(gb);for(let L=0,D=l.length;L<D;L++){let U=l[L],z=U.color,F=U.intensity,R=U.distance,O=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===fs?O=U.shadow.map.texture:O=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=z.r*F,u+=z.g*F,f+=z.b*F;else if(U.isSunLight){let B=e.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let A=U.shadow,I=t.get(U);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),i.sunShadow[d]=I,i.sunShadowMap[d]=O;let H=A.getViewportCount();for(let q=0;q<H;q++)i.sunShadowMatrix[x+q]=A.getMatrix(q),i.sunShadowCascade[x+q]=A._cascadeData[q];x+=H,d++}i.sun[m]=B,m++}else if(U.isDirectionalLight){let B=e.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let A=U.shadow,I=t.get(U);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize=A.mapSize,i.directionalShadow[p]=I,i.directionalShadowMap[p]=O,i.directionalShadowMatrix[p]=U.shadow.matrix,E++}i.directional[p]=B,p++}else if(U.isSpotLight){let B=e.get(U);B.position.setFromMatrixPosition(U.matrixWorld),B.color.copy(z).multiplyScalar(F),B.distance=R,B.coneCos=Math.cos(U.angle),B.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),B.decay=U.decay,i.spot[_]=B;let A=U.shadow;if(U.map&&(i.spotLightMap[M]=U.map,M++,A.updateMatrices(U),U.castShadow&&T++),i.spotLightMatrix[_]=A.matrix,U.castShadow){let I=t.get(U);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize=A.mapSize,i.spotShadow[_]=I,i.spotShadowMap[_]=O,y++}_++}else if(U.isRectAreaLight){let B=e.get(U);B.color.copy(z).multiplyScalar(F),B.halfWidth.set(U.width*.5,0,0),B.halfHeight.set(0,U.height*.5,0),i.rectArea[b]=B,b++}else if(U.isPointLight){let B=e.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),B.distance=U.distance,B.decay=U.decay,U.castShadow){let A=U.shadow,I=t.get(U);I.shadowIntensity=A.intensity,I.shadowBias=A.bias,I.shadowNormalBias=A.normalBias,I.shadowRadius=A.radius,I.shadowMapSize=A.mapSize,I.shadowCameraNear=A.camera.near,I.shadowCameraFar=A.camera.far,i.pointShadow[g]=I,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=U.shadow.matrix,v++}i.point[g]=B,g++}else if(U.isHemisphereLight){let B=e.get(U);B.skyColor.copy(U.color).multiplyScalar(F),B.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[S]=B,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let w=i.hash;(w.sunLength!==m||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==b||w.hemiLength!==S||w.numSunShadows!==d||w.numDirectionalShadows!==E||w.numPointShadows!==v||w.numSpotShadows!==y||w.numSpotMaps!==M)&&(i.sun.length=m,i.directional.length=p,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=S,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,w.sunLength=m,w.directionalLength=p,w.pointLength=g,w.spotLength=_,w.rectAreaLength=b,w.hemiLength=S,w.numSunShadows=d,w.numDirectionalShadows=E,w.numPointShadows=v,w.numSpotShadows=y,w.numSpotMaps=M,i.version=mb++)}function c(l,h){let u=0,f=0,m=0,d=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,b=l.length;_<b;_++){let S=l[_];if(S.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),f++}else if(S.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),o.identity(),s.copy(S.matrixWorld),s.premultiply(g),o.extractRotation(s),E.halfWidth.set(S.width*.5,0,0),E.halfHeight.set(0,S.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(S.matrixWorld),E.position.applyMatrix4(g),m++}else if(S.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(S.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function $g(n){let e=new xb(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function o(u){u.isLightProbeGrid?r.push(u):t.push(u)}function a(u){i.push(u)}function c(){e.setup(t),r.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function _b(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new $g(n),e.set(r,[a])):s>=o.length?(a=new $g(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function bb(n,e,t){let i=new ns,r=new Te,s=new Te,o=new zt,a=new yh,c=new vh,l={},h=t.maxTextureSize,u={[hs]:En,[En]:hs,[ln]:ln},f=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:yb,fragmentShader:vb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let d=new Ft;d.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ye(d,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zs;let g=this.type;this.render=function(v,y,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===qm&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zs);let T=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Gs),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=g!==this.type;U&&y.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(F=>F.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,F=v.length;z<F;z++){let R=v[z],O=R.shadow;if(O===void 0){$e("WebGLShadowMap:",R,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let B=O.getFrameExtents();r.multiply(B),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/B.x),r.x=s.x*B.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/B.y),r.y=s.y*B.y,O.mapSize.y=s.y));let A=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=A,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===jo){if(R.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ci(r.x,r.y,{format:fs,type:Vi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),O.map.texture.name=R.name+".shadowMap",O.map.depthTexture=new Br(r.x,r.y,jn),O.map.depthTexture.name=R.name+".shadowMapDepth",O.map.depthTexture.format=ir,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn}else R.isPointLight?(O.map=new Tc(r.x),O.map.depthTexture=new $a(r.x,Gi)):(O.map=new ci(r.x,r.y),O.map.depthTexture=new Br(r.x,r.y,Gi)),O.map.depthTexture.name=R.name+".shadowMap",O.map.depthTexture.format=ir,this.type===zs?(O.map.depthTexture.compareFunction=A?Ld:Id,O.map.depthTexture.minFilter=Vn,O.map.depthTexture.magFilter=Vn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=tn,O.map.depthTexture.magFilter=tn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let I=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();R.isPointLight!==!0&&O.updateMatrices(R,M);let H=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let q=0;q<I;q++){let se=O.getCamera(q);if(R.isPointLight){let Y=O.camera,oe=O.matrix,ge=R.distance||Y.far;ge!==Y.far&&(Y.far=ge,Y.updateProjectionMatrix()),Sc.setFromMatrixPosition(R.matrixWorld),Y.position.copy(Sc),qd.copy(Y.position),qd.add(Mb[q]),Y.up.copy(Sb[q]),Y.lookAt(qd),Y.updateMatrixWorld(),oe.makeTranslation(-Sc.x,-Sc.y,-Sc.z),Jg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Jg,Y.coordinateSystem,Y.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,q),n.clear();else{q===0&&(n.setRenderTarget(O.map),n.clear());let Y=O.getViewport(q);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),D.viewport(o)}i=O.getFrustum(q),S(y,M,se,R,H,this.type)}O.isPointLightShadow!==!0&&this.type===jo&&_(O,M),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(T,w,L)};function _(v,y){let M=e.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,m.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),v.mapPass===null?v.mapPass=new ci(r.x,r.y,{format:fs,type:Vi}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),f.uniforms.shadow_pass.value=v.map.depthTexture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(y,null,M,f,x,null),m.uniforms.shadow_pass.value=v.mapPass.texture,m.uniforms.resolution.value.set(v.map.width,v.map.height),m.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(y,null,M,m,x,null)}function b(v,y,M,T){let w=null,L=M.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(L!==void 0)w=L;else if(w=M.isPointLight===!0?c:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let D=w.uuid,U=y.uuid,z=l[D];z===void 0&&(z={},l[D]=z);let F=z[U];F===void 0&&(F=w.clone(),z[U]=F,y.addEventListener("dispose",E)),w=F}if(w.visible=y.visible,w.wireframe=y.wireframe,T===jo?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:u[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=n.properties.get(w);D.light=M}return w}function S(v,y,M,T,w,L){if(v.visible===!1)return;if(v.layers.test(w)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&L===jo)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,v.matrixWorld);let z=e.update(v),F=v.material;if(Array.isArray(F)){let R=z.groups;for(let O=0,B=R.length;O<B;O++){let A=R[O],I=F[A.materialIndex];if(I&&I.visible){let H=b(v,I,T,L);v.onBeforeShadow(n,v,y,M,z,H,A),n.renderBufferDirect(M,null,z,H,v,A),v.onAfterShadow(n,v,y,M,z,H,A)}}}else if(F.visible){let R=b(v,F,T,L);v.onBeforeShadow(n,v,y,M,z,R,null),n.renderBufferDirect(M,null,z,R,v,null),v.onAfterShadow(n,v,y,M,z,R,null)}}let U=v.children;for(let z=0,F=U.length;z<F;z++)S(U[z],y,M,T,w,L)}function E(v){v.target.removeEventListener("dispose",E);for(let M in l){let T=l[M],w=v.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}function Tb(n,e){function t(){let G=!1,ee=new zt,he=null,ve=new zt(0,0,0,0);return{setMask:function(Ce){he!==Ce&&!G&&(n.colorMask(Ce,Ce,Ce,Ce),he=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,Re,Qe,ue,ht){ht===!0&&(Ce*=ue,Re*=ue,Qe*=ue),ee.set(Ce,Re,Qe,ue),ve.equals(ee)===!1&&(n.clearColor(Ce,Re,Qe,ue),ve.copy(ee))},reset:function(){G=!1,he=null,ve.set(-1,0,0,0)}}}function i(){let G=!1,ee=!1,he=null,ve=null,Ce=null;return{setReversed:function(Re){if(ee!==Re){let Qe=e.get("EXT_clip_control");Re?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),ee=Re;let ue=Ce;Ce=null,this.setClear(ue)}},getReversed:function(){return ee},setTest:function(Re){Re?ae(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(Re){he!==Re&&!G&&(n.depthMask(Re),he=Re)},setFunc:function(Re){if(ee&&(Re=wg[Re]),ve!==Re){switch(Re){case Jl:n.depthFunc(n.NEVER);break;case Kl:n.depthFunc(n.ALWAYS);break;case Ql:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case eh:n.depthFunc(n.EQUAL);break;case th:n.depthFunc(n.GEQUAL);break;case nh:n.depthFunc(n.GREATER);break;case ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ve=Re}},setLocked:function(Re){G=Re},setClear:function(Re){Ce!==Re&&(Ce=Re,ee&&(Re=1-Re),n.clearDepth(Re))},reset:function(){G=!1,he=null,ve=null,Ce=null,ee=!1}}}function r(){let G=!1,ee=null,he=null,ve=null,Ce=null,Re=null,Qe=null,ue=null,ht=null;return{setTest:function(qe){G||(qe?ae(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!G&&(n.stencilMask(qe),ee=qe)},setFunc:function(qe,Pe,ft){(he!==qe||ve!==Pe||Ce!==ft)&&(n.stencilFunc(qe,Pe,ft),he=qe,ve=Pe,Ce=ft)},setOp:function(qe,Pe,ft){(Re!==qe||Qe!==Pe||ue!==ft)&&(n.stencilOp(qe,Pe,ft),Re=qe,Qe=Pe,ue=ft)},setLocked:function(qe){G=qe},setClear:function(qe){ht!==qe&&(n.clearStencil(qe),ht=qe)},reset:function(){G=!1,ee=null,he=null,ve=null,Ce=null,Re=null,Qe=null,ue=null,ht=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,h={},u={},f={},m=new WeakMap,d=[],x=null,p=!1,g=null,_=null,b=null,S=null,E=null,v=null,y=null,M=new Ge(0,0,0),T=0,w=!1,L=null,D=null,U=null,z=null,F=null,R=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,B=0,A=n.getParameter(n.VERSION);A.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(A)[1]),O=B>=1):A.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),O=B>=2);let I=null,H={},q=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),Y=new zt().fromArray(q),oe=new zt().fromArray(se);function ge(G,ee,he,ve){let Ce=new Uint8Array(4),Re=n.createTexture();n.bindTexture(G,Re),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<he;Qe++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,ve,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(ee+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return Re}let Ee={};Ee[n.TEXTURE_2D]=ge(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=ge(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=ge(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=ge(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(n.DEPTH_TEST),o.setFunc(Do),He(!1),ot(ud),ae(n.CULL_FACE),Le(Gs);function ae(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function Fe(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function nt(G,ee){return G===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ee&&f[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),f[n.DRAW_FRAMEBUFFER]=ee,f[n.READ_FRAMEBUFFER]=ee,!0):f[G]===ee?!1:(n.bindFramebuffer(G,ee),f[G]=ee,!0)}function le(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),f[G]||null}function Ie(G,ee){let he=d,ve=!1;if(G){he=m.get(ee),he===void 0&&(he=[],m.set(ee,he));let Ce=G.textures;if(he.length!==Ce.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Re=0,Qe=Ce.length;Re<Qe;Re++)he[Re]=n.COLOR_ATTACHMENT0+Re;he.length=Ce.length,ve=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,ve=!0);ve&&n.drawBuffers(he)}function xe(G){return x!==G?(n.useProgram(G),x=G,!0):!1}let me={[Hs]:n.FUNC_ADD,[jm]:n.FUNC_SUBTRACT,[Zm]:n.FUNC_REVERSE_SUBTRACT};me[$m]=n.MIN,me[Jm]=n.MAX;let re={[Km]:n.ZERO,[Qm]:n.ONE,[eg]:n.SRC_COLOR,[pd]:n.SRC_ALPHA,[og]:n.SRC_ALPHA_SATURATE,[rg]:n.DST_COLOR,[ng]:n.DST_ALPHA,[tg]:n.ONE_MINUS_SRC_COLOR,[md]:n.ONE_MINUS_SRC_ALPHA,[sg]:n.ONE_MINUS_DST_COLOR,[ig]:n.ONE_MINUS_DST_ALPHA,[ag]:n.CONSTANT_COLOR,[cg]:n.ONE_MINUS_CONSTANT_COLOR,[lg]:n.CONSTANT_ALPHA,[hg]:n.ONE_MINUS_CONSTANT_ALPHA};function Le(G,ee,he,ve,Ce,Re,Qe,ue,ht,qe){if(G===Gs){p===!0&&(Fe(n.BLEND),p=!1);return}if(p===!1&&(ae(n.BLEND),p=!0),G!==Ym){if(G!==g||qe!==w){if((_!==Hs||E!==Hs)&&(n.blendEquation(n.FUNC_ADD),_=Hs,E=Hs),qe)switch(G){case Zo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",G);break}else switch(G){case Zo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fd:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",G);break}b=null,S=null,v=null,y=null,M.set(0,0,0),T=0,g=G,w=qe}return}Ce=Ce||ee,Re=Re||he,Qe=Qe||ve,(ee!==_||Ce!==E)&&(n.blendEquationSeparate(me[ee],me[Ce]),_=ee,E=Ce),(he!==b||ve!==S||Re!==v||Qe!==y)&&(n.blendFuncSeparate(re[he],re[ve],re[Re],re[Qe]),b=he,S=ve,v=Re,y=Qe),(ue.equals(M)===!1||ht!==T)&&(n.blendColor(ue.r,ue.g,ue.b,ht),M.copy(ue),T=ht),g=G,w=!1}function je(G,ee){G.side===ln?Fe(n.CULL_FACE):ae(n.CULL_FACE);let he=G.side===En;ee&&(he=!he),He(he),G.blending===Zo&&G.transparent===!1?Le(Gs):Le(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let ve=G.stencilWrite;a.setTest(ve),ve&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Tt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function He(G){L!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),L=G)}function ot(G){G!==Wm?(ae(n.CULL_FACE),G!==D&&(G===ud?n.cullFace(n.BACK):G===Xm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),D=G}function lt(G){G!==U&&(O&&n.lineWidth(G),U=G)}function Tt(G,ee,he){G?(ae(n.POLYGON_OFFSET_FILL),(z!==ee||F!==he)&&(z=ee,F=he,o.getReversed()&&(ee=-ee,he=-he),n.polygonOffset(ee,he))):Fe(n.POLYGON_OFFSET_FILL)}function it(G){G?ae(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function _t(G){G===void 0&&(G=n.TEXTURE0+R-1),I!==G&&(n.activeTexture(G),I=G)}function X(G,ee,he){he===void 0&&(I===null?he=n.TEXTURE0+R-1:he=I);let ve=H[he];ve===void 0&&(ve={type:void 0,texture:void 0},H[he]=ve),(ve.type!==G||ve.texture!==ee)&&(I!==he&&(n.activeTexture(he),I=he),n.bindTexture(G,ee||Ee[G]),ve.type=G,ve.texture=ee)}function _n(){let G=H[I];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function k(){try{n.compressedTexImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Q(){try{n.compressedTexImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function J(){try{n.texSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function Se(){try{n.compressedTexSubImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function Oe(){try{n.compressedTexSubImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function N(){try{n.texStorage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function C(){try{n.texStorage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function j(){try{n.texImage2D(...arguments)}catch(G){Je("WebGLState:",G)}}function ce(){try{n.texImage3D(...arguments)}catch(G){Je("WebGLState:",G)}}function ie(G){return u[G]!==void 0?u[G]:n.getParameter(G)}function Me(G,ee){u[G]!==ee&&(n.pixelStorei(G,ee),u[G]=ee)}function de(G){Y.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function te(G){oe.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),oe.copy(G))}function ne(G,ee){let he=l.get(ee);he===void 0&&(he=new WeakMap,l.set(ee,he));let ve=he.get(G);ve===void 0&&(ve=n.getUniformBlockIndex(ee,G.name),n.uniformBlockBinding(ee,ve,ve),he.set(G,ve))}function be(G,ee,he){let Ce=l.get(ee).get(G);c[Ce]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,he),c[Ce]=he)}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},I=null,H={},f={},c={},m=new WeakMap,d=[],x=null,p=!1,g=null,_=null,b=null,S=null,E=null,v=null,y=null,M=new Ge(0,0,0),T=0,w=!1,L=null,D=null,U=null,z=null,F=null,Y.set(0,0,n.canvas.width,n.canvas.height),oe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:Fe,bindFramebuffer:nt,getBoundFramebuffer:le,drawBuffers:Ie,useProgram:xe,setBlending:Le,setMaterial:je,setFlipSided:He,setCullFace:ot,setLineWidth:lt,setPolygonOffset:Tt,setScissorTest:it,activeTexture:_t,bindTexture:X,unbindTexture:_n,compressedTexImage2D:k,compressedTexImage3D:Q,texImage2D:j,texImage3D:ce,pixelStorei:Me,getParameter:ie,updateUBOMapping:ne,uniformBlockBinding:be,texStorage2D:N,texStorage3D:C,texSubImage2D:J,texSubImage3D:Ne,compressedTexSubImage2D:Se,compressedTexSubImage3D:Oe,scissor:de,viewport:te,reset:Be}}function wb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,h=new WeakMap,u=new Set,f,m=new WeakMap,d=new Set,x=new FinalizationRegistry(N=>d.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,C){return p?new OffscreenCanvas(N,C):Va("canvas")}function _(N,C,j){let ce=1,ie=Oe(N);if((ie.width>j||ie.height>j)&&(ce=j/Math.max(ie.width,ie.height)),ce<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Me=Math.floor(ce*ie.width),de=Math.floor(ce*ie.height);f===void 0&&(f=g(Me,de));let te=C?g(Me,de):f;return te.width=Me,te.height=de,te.getContext("2d").drawImage(N,0,0,Me,de),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Me+"x"+de+")."),te}else return"data"in N&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),N;return N}function b(N){return N.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,C,j,ce,ie,Me=!1){if(N!==null){if(n[N]!==void 0)return n[N];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let de;ce&&(de=e.get("EXT_texture_norm16"),de||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=C;if(C===n.RED&&(j===n.FLOAT&&(te=n.R32F),j===n.HALF_FLOAT&&(te=n.R16F),j===n.UNSIGNED_BYTE&&(te=n.R8),j===n.UNSIGNED_SHORT&&de&&(te=de.R16_EXT),j===n.SHORT&&de&&(te=de.R16_SNORM_EXT)),C===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.R8UI),j===n.UNSIGNED_SHORT&&(te=n.R16UI),j===n.UNSIGNED_INT&&(te=n.R32UI),j===n.BYTE&&(te=n.R8I),j===n.SHORT&&(te=n.R16I),j===n.INT&&(te=n.R32I)),C===n.RG&&(j===n.FLOAT&&(te=n.RG32F),j===n.HALF_FLOAT&&(te=n.RG16F),j===n.UNSIGNED_BYTE&&(te=n.RG8),j===n.UNSIGNED_SHORT&&de&&(te=de.RG16_EXT),j===n.SHORT&&de&&(te=de.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RG8UI),j===n.UNSIGNED_SHORT&&(te=n.RG16UI),j===n.UNSIGNED_INT&&(te=n.RG32UI),j===n.BYTE&&(te=n.RG8I),j===n.SHORT&&(te=n.RG16I),j===n.INT&&(te=n.RG32I)),C===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RGB8UI),j===n.UNSIGNED_SHORT&&(te=n.RGB16UI),j===n.UNSIGNED_INT&&(te=n.RGB32UI),j===n.BYTE&&(te=n.RGB8I),j===n.SHORT&&(te=n.RGB16I),j===n.INT&&(te=n.RGB32I)),C===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(te=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(te=n.RGBA16UI),j===n.UNSIGNED_INT&&(te=n.RGBA32UI),j===n.BYTE&&(te=n.RGBA8I),j===n.SHORT&&(te=n.RGBA16I),j===n.INT&&(te=n.RGBA32I)),C===n.RGB&&(j===n.UNSIGNED_SHORT&&de&&(te=de.RGB16_EXT),j===n.SHORT&&de&&(te=de.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(te=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(te=n.R11F_G11F_B10F)),C===n.RGBA){let ne=Me?Ga:Mt.getTransfer(ie);j===n.FLOAT&&(te=n.RGBA32F),j===n.HALF_FLOAT&&(te=n.RGBA16F),j===n.UNSIGNED_BYTE&&(te=ne===Ut?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&de&&(te=de.RGBA16_EXT),j===n.SHORT&&de&&(te=de.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(te=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(te=n.RGB5_A1)}return(te===n.R16F||te===n.R32F||te===n.RG16F||te===n.RG32F||te===n.RGBA16F||te===n.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function y(N,C){let j;return N?C===null||C===Gi||C===Xs?j=n.DEPTH24_STENCIL8:C===jn?j=n.DEPTH32F_STENCIL8:C===$o&&(j=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Gi||C===Xs?j=n.DEPTH_COMPONENT24:C===jn?j=n.DEPTH_COMPONENT32F:C===$o&&(j=n.DEPTH_COMPONENT16),j}function M(N,C){return b(N)===!0||N.isFramebufferTexture&&N.minFilter!==tn&&N.minFilter!==Vn?Math.log2(Math.max(C.width,C.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?C.mipmaps.length:1}function T(N){let C=new WeakRef(N);i.get(N).__ref=C,d.add(C),x.register(N,C,C)}function w(N){let C=i.get(N).__ref;C!==void 0&&(d.delete(C),x.unregister(C))}function L(N){U(N.target)}function D(N){z(N.target)}function U(N){N.removeEventListener("dispose",L),w(N),R(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function z(N){N.removeEventListener("dispose",D),w(N),B(N)}function F(){for(let N of d){let C=N.deref();C!==void 0&&(C.isRenderTarget===!0?z(C):U(C))}d.clear(),u.clear()}function R(N){let C=i.get(N);if(C.__webglInit===void 0)return;let j=N.source,ce=m.get(j);if(ce){let ie=ce[C.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&O(N),Object.keys(ce).length===0&&m.delete(j)}i.remove(N)}function O(N){let C=i.get(N);n.deleteTexture(C.__webglTexture);let j=N.source,ce=m.get(j);delete ce[C.__cacheKey],o.memory.textures--}function B(N){let C=i.get(N);C.__depthDisposeCallback&&C.__depthDisposeCallback();let j=N.depthTexture;if(j&&j.renderTarget===N&&U(j),N.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(C.__webglFramebuffer[ie]))for(let Me=0;Me<C.__webglFramebuffer[ie].length;Me++)n.deleteFramebuffer(C.__webglFramebuffer[ie][Me]);else n.deleteFramebuffer(C.__webglFramebuffer[ie]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ie])}else{if(Array.isArray(C.__webglFramebuffer))for(let ie=0;ie<C.__webglFramebuffer.length;ie++)n.deleteFramebuffer(C.__webglFramebuffer[ie]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ie=0;ie<C.__webglColorRenderbuffer.length;ie++)C.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ie]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let ce=N.textures;for(let ie=0,Me=ce.length;ie<Me;ie++){let de=i.get(ce[ie]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(ce[ie])}i.remove(N)}let A=0;function I(){A=0}function H(){return A}function q(N){A=N}function se(){let N=A;return N>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),A+=1,N}function Y(N){let C=[];return C.push(N.wrapS),C.push(N.wrapT),C.push(N.wrapR||0),C.push(N.magFilter),C.push(N.minFilter),C.push(N.anisotropy),C.push(N.internalFormat),C.push(N.format),C.push(N.type),C.push(N.generateMipmaps),C.push(N.mipmapsAutoUpdate),C.push(N.premultiplyAlpha),C.push(N.flipY),C.push(N.unpackAlignment),C.push(N.colorSpace),C.join()}function oe(N,C){let j=i.get(N);if(N.isVideoTexture&&Ne(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&j.__version!==N.version){let ce=N.image;if(ce===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(j,N,C);return}}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+C)}function ge(N,C){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Le(j,N,C);return}else N.isExternalTexture&&(j.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+C)}function Ee(N,C){let j=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){Le(j,N,C);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+C)}function ae(N,C){let j=i.get(N);if(N.version>0&&j.__version!==N.version){je(j,N,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+C)}let Fe={[nr]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},nt={[tn]:n.NEAREST,[Lh]:n.NEAREST_MIPMAP_NEAREST,[Td]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[dg]:n.LINEAR_MIPMAP_NEAREST,[Ws]:n.LINEAR_MIPMAP_LINEAR},le={[xg]:n.NEVER,[Dd]:n.ALWAYS,[_g]:n.LESS,[Id]:n.LEQUAL,[yg]:n.EQUAL,[Ld]:n.GEQUAL,[vg]:n.GREATER,[Mg]:n.NOTEQUAL};function Ie(N,C){let j=C.magFilter,ce=C.minFilter;if(C.type===jn&&C.format!==ir&&C.format!==lr&&e.has("OES_texture_float_linear")===!1&&((j!==tn||ce!==tn&&ce!==Lh)&&tr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=tn,ce=ce!==tn&&ce!==Vn&&C.mipmaps.length>0?Lh:tn),n.texParameteri(N,n.TEXTURE_WRAP_S,Fe[C.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Fe[C.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Fe[C.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,nt[j]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,nt[ce]),C.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,le[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===tn||C.minFilter!==Td&&C.minFilter!==Ws||C.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function xe(N,C){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,C.addEventListener("dispose",L),T(C));let ce=C.source,ie=m.get(ce);ie===void 0&&(ie={},m.set(ce,ie));let Me=Y(C);if(Me!==N.__cacheKey){ie[Me]===void 0&&(ie[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,j=!0),ie[Me].usedTimes++;let de=ie[N.__cacheKey];de!==void 0&&(ie[N.__cacheKey].usedTimes--,de.usedTimes===0&&O(C)),N.__cacheKey=Me,N.__webglTexture=ie[Me].texture}return j}function me(N,C,j){return Math.floor(Math.floor(N/j)/C)}function re(N,C,j,ce){let Me=N.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,j,ce,C.data);else{Me.sort((Be,G)=>Be.start-G.start);let de=0;for(let Be=1;Be<Me.length;Be++){let G=Me[de],ee=Me[Be],he=G.start+G.count,ve=me(ee.start,C.width,4),Ce=me(G.start,C.width,4);ee.start<=he+1&&ve===Ce&&me(ee.start+ee.count-1,C.width,4)===ve?G.count=Math.max(G.count,ee.start+ee.count-G.start):(++de,Me[de]=ee)}Me.length=de+1;let te=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),be=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Be=0,G=Me.length;Be<G;Be++){let ee=Me[Be],he=Math.floor(ee.start/4),ve=Math.ceil(ee.count/4),Ce=he%C.width,Re=Math.floor(he/C.width),Qe=ve,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,Ce,Re,Qe,ue,j,ce,C.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,te),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,be)}}function Le(N,C,j){let ce=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ce=n.TEXTURE_3D);let ie=xe(N,C),Me=C.source;t.bindTexture(ce,N.__webglTexture,n.TEXTURE0+j);let de=i.get(Me);if(Me.version!==de.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ue=Mt.getPrimaries(Mt.workingColorSpace),ht=C.colorSpace===Gr?null:Mt.getPrimaries(C.colorSpace),qe=C.colorSpace===Gr||ue===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let ne=_(C.image,!1,r.maxTextureSize);ne=Se(C,ne);let be=s.convert(C.format,C.colorSpace),Be=s.convert(C.type),G=v(C.internalFormat,be,Be,C.normalized,C.colorSpace,C.isVideoTexture);Ie(ce,C);let ee,he=C.mipmaps,ve=C.isVideoTexture!==!0,Ce=de.__version===void 0||ie===!0,Re=Me.dataReady,Qe=M(C,ne);if(C.isDepthTexture)G=y(C.format===lr,C.type),Ce&&(ve?t.texStorage2D(n.TEXTURE_2D,1,G,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,G,ne.width,ne.height,0,be,Be,null));else if(C.isDataTexture)if(he.length>0){ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,Qe,G,he[0].width,he[0].height);for(let ue=0,ht=he.length;ue<ht;ue++)ee=he[ue],ve?Re&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ee.width,ee.height,be,Be,ee.data):t.texImage2D(n.TEXTURE_2D,ue,G,ee.width,ee.height,0,be,Be,ee.data);C.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(n.TEXTURE_2D,Qe,G,ne.width,ne.height),Re&&re(C,ne,be,Be)):t.texImage2D(n.TEXTURE_2D,0,G,ne.width,ne.height,0,be,Be,ne.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,G,he[0].width,he[0].height,ne.depth);for(let ue=0,ht=he.length;ue<ht;ue++)if(ee=he[ue],C.format!==Hi)if(be!==null)if(ve){if(Re)if(C.layerUpdates.size>0){let qe=Hd(ee.width,ee.height,C.format,C.type);for(let Pe of C.layerUpdates){let ft=ee.data.subarray(Pe*qe/ee.data.BYTES_PER_ELEMENT,(Pe+1)*qe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Pe,ee.width,ee.height,1,be,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ne.depth,be,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,G,ee.width,ee.height,ne.depth,0,ee.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,ee.width,ee.height,ne.depth,be,Be,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,G,ee.width,ee.height,ne.depth,0,be,Be,ee.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(n.TEXTURE_2D,Qe,G,he[0].width,he[0].height);for(let ue=0,ht=he.length;ue<ht;ue++)ee=he[ue],C.format!==Hi?be!==null?ve?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,ee.width,ee.height,be,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,G,ee.width,ee.height,0,ee.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ee.width,ee.height,be,Be,ee.data):t.texImage2D(n.TEXTURE_2D,ue,G,ee.width,ee.height,0,be,Be,ee.data)}else if(C.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,G,ne.width,ne.height,ne.depth),Re)if(C.layerUpdates.size>0){let ue=Hd(ne.width,ne.height,C.format,C.type);for(let ht of C.layerUpdates){let qe=ne.data.subarray(ht*ue/ne.data.BYTES_PER_ELEMENT,(ht+1)*ue/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,ne.width,ne.height,1,be,Be,qe)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,be,Be,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,ne.width,ne.height,ne.depth,0,be,Be,ne.data);else if(C.isData3DTexture)ve?(Ce&&t.texStorage3D(n.TEXTURE_3D,Qe,G,ne.width,ne.height,ne.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,be,Be,ne.data)):t.texImage3D(n.TEXTURE_3D,0,G,ne.width,ne.height,ne.depth,0,be,Be,ne.data);else if(C.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(n.TEXTURE_2D,Qe,G,ne.width,ne.height);else{let ue=ne.width,ht=ne.height;for(let qe=0;qe<Qe;qe++)t.texImage2D(n.TEXTURE_2D,qe,G,ue,ht,0,be,Be,null),ue>>=1,ht>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ue){ue.appendChild(ne),u.add(C),ue.onpaint=ft=>{let un=ft.changedElements;for(let Ni of u)un.includes(Ni.image)&&(Ni.needsUpdate=!0)},ue.requestPaint();return}let ht;try{ht=ue.getElementImageDefaultSize(ne)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ue.requestPaint();return}let qe=Math.ceil(ht.width),Pe=Math.ceil(ht.height);if(qe===0||Pe===0)return;(Ce||N.__width!==qe||N.__height!==Pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qe,Pe,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=qe,N.__height=Pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:qe,height:Pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(ve&&Ce){let ue=Oe(he[0]);t.texStorage2D(n.TEXTURE_2D,Qe,G,ue.width,ue.height)}for(let ue=0,ht=he.length;ue<ht;ue++)ee=he[ue],ve?Re&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,be,Be,ee):t.texImage2D(n.TEXTURE_2D,ue,G,be,Be,ee);C.generateMipmaps=!1}else if(ve){if(Ce){let ue=Oe(ne);t.texStorage2D(n.TEXTURE_2D,Qe,G,ue.width,ue.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,be,Be,ne)}else t.texImage2D(n.TEXTURE_2D,0,G,be,Be,ne);b(C)&&C.mipmapsAutoUpdate===!0&&S(ce),de.__version=Me.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function je(N,C,j){if(C.image.length!==6)return;let ce=xe(N,C),ie=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+j);let Me=i.get(ie);if(ie.version!==Me.__version||ce===!0){t.activeTexture(n.TEXTURE0+j);let de=Mt.getPrimaries(Mt.workingColorSpace),te=C.colorSpace===Gr?null:Mt.getPrimaries(C.colorSpace),ne=C.colorSpace===Gr||de===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let be=C.isCompressedTexture||C.image[0].isCompressedTexture,Be=C.image[0]&&C.image[0].isDataTexture,G=[];for(let Pe=0;Pe<6;Pe++)!be&&!Be?G[Pe]=_(C.image[Pe],!0,r.maxCubemapSize):G[Pe]=Be?C.image[Pe].image:C.image[Pe],G[Pe]=Se(C,G[Pe]);let ee=G[0],he=s.convert(C.format,C.colorSpace),ve=s.convert(C.type),Ce=v(C.internalFormat,he,ve,C.normalized,C.colorSpace),Re=C.isVideoTexture!==!0,Qe=Me.__version===void 0||ce===!0,ue=ie.dataReady,ht=M(C,ee);Ie(n.TEXTURE_CUBE_MAP,C);let qe;if(C.isDepthTexture){if(Ce=y(C.format===lr,C.type),Qe)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ce,ee.width,ee.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,ee.width,ee.height,0,he,ve,null)}else if(be){Re&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ce,ee.width,ee.height);for(let Pe=0;Pe<6;Pe++){qe=G[Pe].mipmaps;for(let ft=0;ft<qe.length;ft++){let un=qe[ft];C.format!==Hi?he!==null?Re?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,0,0,un.width,un.height,he,un.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,Ce,un.width,un.height,0,un.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,0,0,un.width,un.height,he,ve,un.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft,Ce,un.width,un.height,0,he,ve,un.data)}}}else{if(qe=C.mipmaps,Re&&Qe){qe.length>0&&ht++;let Pe=Oe(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Ce,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Be){Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,G[Pe].width,G[Pe].height,he,ve,G[Pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,G[Pe].width,G[Pe].height,0,he,ve,G[Pe].data);for(let ft=0;ft<qe.length;ft++){let Ni=qe[ft].image[Pe].image;Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,0,0,Ni.width,Ni.height,he,ve,Ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,Ce,Ni.width,Ni.height,0,he,ve,Ni.data)}}else{Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,he,ve,G[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,he,ve,G[Pe]);for(let ft=0;ft<qe.length;ft++){let un=qe[ft];Re?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,0,0,he,ve,un.image[Pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ft+1,Ce,he,ve,un.image[Pe])}}}b(C)&&C.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Me.__version=ie.version,C.onUpdate&&C.onUpdate(C)}N.__version=C.version}function He(N,C,j,ce,ie,Me){let de=s.convert(j.format,j.colorSpace),te=s.convert(j.type),ne=v(j.internalFormat,de,te,j.normalized,j.colorSpace),be=i.get(C),Be=i.get(j);if(Be.__renderTarget=C,!be.__hasExternalTextures){let G=Math.max(1,C.width>>Me),ee=Math.max(1,C.height>>Me);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Me,ne,G,ee,C.depth,0,de,te,null):t.texImage2D(ie,Me,ne,G,ee,0,de,te,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),J(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,ie,Be.__webglTexture,0,Q(C)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,ie,Be.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(N,C,j){if(n.bindRenderbuffer(n.RENDERBUFFER,N),C.depthBuffer){let ce=C.depthTexture,ie=ce&&ce.isDepthTexture?ce.type:null,Me=y(C.stencilBuffer,ie),de=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;J(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q(C),Me,C.width,C.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q(C),Me,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Me,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,N)}else{let ce=C.textures;for(let ie=0;ie<ce.length;ie++){let Me=ce[ie],de=s.convert(Me.format,Me.colorSpace),te=s.convert(Me.type),ne=v(Me.internalFormat,de,te,Me.normalized,Me.colorSpace);J(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q(C),ne,C.width,C.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q(C),ne,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ne,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function lt(N,C,j){let ce=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(C.depthTexture);ie.__renderTarget=C;let Me=ce?C.depthTexture.image[0]:C.depthTexture.image;(!ie.__webglTexture||Me.width!==C.width||Me.height!==C.height)&&(Me.width=C.width,Me.height=C.height,C.depthTexture.needsUpdate=!0),ce?ae(C.depthTexture,0):oe(C.depthTexture,0);let de=ie.__webglTexture,te=Q(C),ne=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,be=C.depthTexture.format===lr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===ir)J(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ne,de,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,be,ne,de,0);else if(C.depthTexture.format===lr)J(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,be,ne,de,0,te):n.framebufferTexture2D(n.FRAMEBUFFER,be,ne,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(N){let C=i.get(N),j=N.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==N.depthTexture){let ce=N.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ce){let ie=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ce.removeEventListener("dispose",ie)};ce.addEventListener("dispose",ie),C.__depthDisposeCallback=ie}C.__boundDepthTexture=ce}if(N.depthTexture&&!C.__autoAllocateDepthBuffer)if(j)for(let ce=0;ce<6;ce++)lt(C.__webglFramebuffer[ce],N,ce);else N.texture.mipmaps.length>0?lt(C.__webglFramebuffer[0],N,0):lt(C.__webglFramebuffer,N,0);else if(j){C.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ce]),C.__webglDepthbuffer[ce]===void 0)C.__webglDepthbuffer[ce]=n.createRenderbuffer(),ot(C.__webglDepthbuffer[ce],N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Me)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ot(C.__webglDepthbuffer,N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(N,C,j){let ce=i.get(N);C!==void 0&&He(ce.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Tt(N)}function _t(N){let C=N.texture,j=i.get(N),ce=i.get(C);N.addEventListener("dispose",D),T(N);let ie=N.textures,Me=N.isWebGLCubeRenderTarget===!0,de=ie.length>1;if(de||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=C.version,o.memory.textures++),Me){j.__webglFramebuffer=[];for(let te=0;te<6;te++)if(C.mipmaps.length>0){j.__webglFramebuffer[te]=[];for(let ne=0;ne<C.mipmaps.length;ne++)j.__webglFramebuffer[te][ne]=n.createFramebuffer()}else j.__webglFramebuffer[te]=n.createFramebuffer()}else{if(C.mipmaps.length>0){j.__webglFramebuffer=[];for(let te=0;te<C.mipmaps.length;te++)j.__webglFramebuffer[te]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(de)for(let te=0,ne=ie.length;te<ne;te++){let be=i.get(ie[te]);be.__webglTexture===void 0&&(be.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&J(N)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let te=0;te<ie.length;te++){let ne=ie[te];j.__webglColorRenderbuffer[te]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[te]);let be=s.convert(ne.format,ne.colorSpace),Be=s.convert(ne.type),G=v(ne.internalFormat,be,Be,ne.normalized,ne.colorSpace,N.isXRRenderTarget===!0),ee=Q(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,G,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,j.__webglColorRenderbuffer[te])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(j.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,C);for(let te=0;te<6;te++)if(C.mipmaps.length>0)for(let ne=0;ne<C.mipmaps.length;ne++)He(j.__webglFramebuffer[te][ne],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else He(j.__webglFramebuffer[te],N,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);b(C)?S(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(de){for(let te=0,ne=ie.length;te<ne;te++){let be=ie[te],Be=i.get(be),G=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,Be.__webglTexture),Ie(G,be),He(j.__webglFramebuffer,N,be,n.COLOR_ATTACHMENT0+te,G,0),b(be)&&S(G)}t.unbindTexture()}else{let te=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,ce.__webglTexture),Ie(te,C),C.mipmaps.length>0)for(let ne=0;ne<C.mipmaps.length;ne++)He(j.__webglFramebuffer[ne],N,C,n.COLOR_ATTACHMENT0,te,ne);else He(j.__webglFramebuffer,N,C,n.COLOR_ATTACHMENT0,te,0);b(C)?S(te):C.mipmaps.length>0&&n.texParameteri(te,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Tt(N)}function X(N){let C=N.textures;for(let j=0,ce=C.length;j<ce;j++){let ie=C[j];if(b(ie)&&ie.mipmapsAutoUpdate===!0){let Me=E(N),de=i.get(ie).__webglTexture;t.bindTexture(Me,de),S(Me),t.unbindTexture()}}}let _n=[];function k(N){if(N.samples>0){if(J(N)===!1){let C=N.textures,j=N.width,ce=N.height,ie=n.COLOR_BUFFER_BIT,Me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(N),te=C.length>1;if(te)for(let be=0;be<C.length;be++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let be=0;be<C.length;be++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),te){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[be]);let Be=i.get(C[be]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,j,ce,0,0,j,ce,ie,n.NEAREST),c===!0&&(_n.length=0,_n.push(n.COLOR_ATTACHMENT0+be),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&_n.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),te)for(let be=0;be<C.length;be++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.RENDERBUFFER,de.__webglColorRenderbuffer[be]);let Be=i.get(C[be]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+be,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&c){let C=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Q(N){return Math.min(r.maxSamples,N.samples)}function J(N){let C=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ne(N){let C=o.render.frame;h.get(N)!==C&&(h.set(N,C),N.update())}function Se(N,C){let j=N.colorSpace,ce=N.format,ie=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==za&&j!==Gr&&(Mt.getTransfer(j)===Ut?(ce!==Hi||ie!==Qn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",j)),C}function Oe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=I,this.getTextureUnits=H,this.setTextureUnits=q,this.setTexture2D=oe,this.setTexture2DArray=ge,this.setTexture3D=Ee,this.setTextureCube=ae,this.rebindTextures=it,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=k,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=He,this.useMultisampledRTT=J,this.dispose=F}function Ab(n,e){function t(i,r=Gr){let s,o=Mt.getTransfer(r);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Nh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Uh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ed)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wd)return n.BYTE;if(i===Ad)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===Dh)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===jn)return n.FLOAT;if(i===Vi)return n.HALF_FLOAT;if(i===Rd)return n.ALPHA;if(i===Pd)return n.RGB;if(i===Hi)return n.RGBA;if(i===ir)return n.DEPTH_COMPONENT;if(i===lr)return n.DEPTH_STENCIL;if(i===Fh)return n.RED;if(i===Oh)return n.RED_INTEGER;if(i===fs)return n.RG;if(i===Bh)return n.RG_INTEGER;if(i===kh)return n.RGBA_INTEGER;if(i===mc||i===gc||i===xc||i===_c)if(o===Ut)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===mc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===mc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===xc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zh||i===Gh||i===Vh||i===Hh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===zh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Hh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Wh||i===Xh||i===qh||i===Yh||i===jh||i===yc||i===Zh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Wh||i===Xh)return o===Ut?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===qh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yh)return s.COMPRESSED_R11_EAC;if(i===jh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===yc)return s.COMPRESSED_RG11_EAC;if(i===Zh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$h||i===Jh||i===Kh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===ru||i===su||i===ou||i===au||i===cu||i===lu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$h)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qh)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===eu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===tu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===nu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===iu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ru)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===su)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ou)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===au)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lu)return o===Ut?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hu||i===uu||i===fu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hu)return o===Ut?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===uu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===du||i===pu||i===vc||i===mu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===du)return s.COMPRESSED_RED_RGTC1_EXT;if(i===pu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Pb(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,zd(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,_,b,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),u(p,g)):g.isMeshPhongMaterial?(s(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),f(p,g),g.isMeshPhysicalMaterial&&m(p,g,S)):g.isMeshMatcapMaterial?(s(p,g),d(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,_,b):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===En&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===En&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=e.get(g),b=_.envMap,S=_.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(c1),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function d(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ib(n,e,t,i){let r={},s={};function o(_,b){let S=b.program;i.uniformBlockBinding(_,S,r[_.id])}function a(_,b){let S=r[_.id];S===void 0&&(d(_),S=c(_),r[_.id]=S,_.addEventListener("dispose",p));let E=b.program;i.updateUBOMapping(_,E);let v=e.render.frame;s[_.id]!==v&&(l(_),s[_.id]=v)}function c(_){let b=n.createBuffer(),S=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(_){let b=r[_.id],S=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,y=S.length;v<y;v++){let M=S[v];if(Array.isArray(M))for(let T=0,w=M.length;T<w;T++)h(M[T],v,T,E);else h(M,v,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,b,S,E){if(f(_,b,S,E)===!0){let v=_.__offset,y=_.value;if(Array.isArray(y)){let M=0;for(let T=0;T<y.length;T++){let w=y[T],L=x(w,!0);u(w,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,_.__data)}}function u(_,b,S){typeof _=="number"||typeof _=="boolean"?b[S]=_:_.isMatrix3?(b[S]=_.elements[0],b[S+1]=_.elements[1],b[S+2]=_.elements[2],b[S+3]=0,b[S+4]=_.elements[3],b[S+5]=_.elements[4],b[S+6]=_.elements[5],b[S+7]=0,b[S+8]=_.elements[6],b[S+9]=_.elements[7],b[S+10]=_.elements[8],b[S+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-S),S):_.toArray(b,S)}function f(_,b,S,E){let v=_.value,y=b+"_"+S;if(Array.isArray(v)){E[y]===void 0&&(E[y]=[]);let M=E[y],T=!1;for(let w=0;w<v.length;w++)m(v[w],M,w)===!0&&(T=!0);return T}return m(v,E,y)}function m(_,b,S){if(b[S]===void 0)return typeof _=="number"||typeof _=="boolean"?b[S]=_:ArrayBuffer.isView(_)?b[S]=_.slice():b[S]=_.clone(),!0;{let E=b[S];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function d(_){let b=_.uniforms,S=0,E=16;for(let y=0,M=b.length;y<M;y++){let T=Array.isArray(b[y])?b[y]:[b[y]];for(let w=0,L=T.length;w<L;w++){let D=T[w],U=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(b[y])||Array.isArray(D.value),F=S;for(let O=0,B=U.length;O<B;O++){let A=U[O],I=x(A,z),H=S%E,q=H%I.boundary,se=H+q;S+=q,se!==0&&E-se<I.storage&&(S+=E-se),O===0&&(F=S),S+=I.storage}let R=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new R((S-F)/Float32Array.BYTES_PER_ELEMENT),D.__offset=F}}let v=S%E;return v>0&&(S+=E-v),_.__size=S,_.__cache={},this}function x(_,b){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){let b=_.target;b.removeEventListener("dispose",p),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function g(){for(let _ in r)n.deleteBuffer(r[_]);r={},s={}}return{bind:o,update:a,dispose:g}}function Db(){return hr===null&&(hr=new Ya(Lb,16,16,fs,Vi),hr.name="DFG_LUT",hr.minFilter=Vn,hr.magFilter=Vn,hr.wrapS=er,hr.wrapT=er,hr.generateMipmaps=!1,hr.needsUpdate=!0),hr}var Yy,jy,Zy,$y,Jy,Ky,Qy,ev,tv,nv,iv,rv,sv,ov,av,cv,lv,hv,uv,fv,dv,pv,mv,gv,xv,_v,yv,vv,Mv,Sv,bv,Tv,wv,Av,Ev,Cv,Rv,Pv,Iv,Lv,Dv,Nv,Uv,Fv,Ov,Bv,kv,zv,Gv,Vv,Hv,Wv,Xv,qv,Yv,jv,Zv,$v,Jv,Kv,Qv,eM,tM,nM,iM,rM,sM,oM,aM,cM,lM,hM,uM,fM,dM,pM,mM,gM,xM,_M,yM,vM,MM,SM,bM,TM,wM,AM,EM,CM,RM,PM,IM,LM,DM,NM,UM,FM,OM,BM,kM,zM,GM,VM,HM,WM,XM,qM,YM,jM,ZM,$M,JM,KM,QM,eS,tS,nS,iS,rS,sS,oS,aS,cS,lS,hS,uS,fS,dS,pS,mS,gS,xS,_S,yS,vS,MS,SS,bS,TS,wS,pt,Tc,yu,AS,Dg,ES,Yd,De,ur,xu,RS,Qg,Ng,US,FS,e1,t1,OS,BS,kS,Mu,$S,n1,i1,r1,s1,o1,a1,Ug,Fg,Og,Bg,kg,jd,Zd,$d,Xd,Ko,k2,z2,Vg,W2,_u,$2,K2,eb,nb,rb,ab,Kd,Qd,mb,yb,vb,Mb,Sb,Jg,Sc,qd,Eb,Cb,ep,tp,Rb,c1,Lb,hr,Su,Cn=yt(()=>{Wd();Wd();Yy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jy=`#ifdef USE_ALPHAHASH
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
#endif`,Zy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$y=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ky=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qy=`#ifdef USE_AOMAP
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
#endif`,ev=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tv=`#ifdef USE_BATCHING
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
#endif`,nv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ov=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gv=`#define PI 3.141592653589793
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
} // validated`,xv=`vec3 transformedNormal = objectNormal;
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
#endif`,_v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Av=`#ifdef USE_ENVMAP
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
#endif`,Ev=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Iv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dv=`#ifdef USE_GRADIENTMAP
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
}`,Nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ov=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ANISOTROPY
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
#endif`,kv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hv=`PhysicalMaterial material;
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
#endif`,Wv=`uniform sampler2D dfgLUT;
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
}`,Xv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,eM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nM=`#if defined( USE_POINTS_UV )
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
#endif`,iM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,oM=`#if defined( USE_MORPHCOLORS )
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
#endif`,aM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cM=`#ifdef USE_MORPHTARGETS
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
#endif`,lM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mM=`#ifdef USE_NORMALMAP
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
#endif`,gM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_M=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,MM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,SM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,TM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,EM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,RM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,PM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,IM=`float getShadowMask() {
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
}`,LM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,DM=`#ifdef USE_SKINNING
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
#endif`,NM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UM=`#ifdef USE_SKINNING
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
#endif`,FM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,OM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,BM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zM=`#ifdef USE_TRANSMISSION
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
#endif`,GM=`#ifdef USE_TRANSMISSION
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
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,WM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YM=`uniform sampler2D t2D;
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
}`,jM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZM=`uniform float backgroundBlurriness;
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
}`,$M=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KM=`#include <common>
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
}`,QM=`#if DEPTH_PACKING == 3200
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
}`,eS=`#define DISTANCE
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
}`,tS=`#define DISTANCE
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
}`,nS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,iS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rS=`uniform float scale;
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
}`,sS=`uniform vec3 diffuse;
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
}`,oS=`#include <common>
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
}`,aS=`uniform vec3 diffuse;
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
}`,cS=`#define LAMBERT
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
}`,lS=`#define LAMBERT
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
}`,hS=`#define MATCAP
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
}`,uS=`#define MATCAP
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
}`,fS=`#define NORMAL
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
}`,dS=`#define NORMAL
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
}`,pS=`#define PHONG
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
}`,mS=`#define PHONG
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
}`,gS=`#define STANDARD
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
}`,xS=`#define STANDARD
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
}`,_S=`#define TOON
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
}`,yS=`#define TOON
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
}`,vS=`uniform float size;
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
}`,MS=`uniform vec3 diffuse;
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
}`,SS=`#include <common>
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
}`,bS=`uniform vec3 color;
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
}`,TS=`uniform float rotation;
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
}`,wS=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Yy,alphahash_pars_fragment:jy,alphamap_fragment:Zy,alphamap_pars_fragment:$y,alphatest_fragment:Jy,alphatest_pars_fragment:Ky,aomap_fragment:Qy,aomap_pars_fragment:ev,batching_pars_vertex:tv,batching_vertex:nv,begin_vertex:iv,beginnormal_vertex:rv,bsdfs:sv,iridescence_fragment:ov,bumpmap_pars_fragment:av,clipping_planes_fragment:cv,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:hv,clipping_planes_vertex:uv,color_fragment:fv,color_pars_fragment:dv,color_pars_vertex:pv,color_vertex:mv,common:gv,defaultnormal_vertex:xv,displacementmap_pars_vertex:_v,displacementmap_vertex:yv,emissivemap_fragment:vv,emissivemap_pars_fragment:Mv,colorspace_fragment:Sv,colorspace_pars_fragment:bv,envmap_fragment:Tv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Av,envmap_pars_vertex:Ev,envmap_physical_pars_fragment:Bv,envmap_vertex:Cv,fog_vertex:Rv,fog_pars_vertex:Pv,fog_fragment:Iv,fog_pars_fragment:Lv,gradientmap_pars_fragment:Dv,lightmap_pars_fragment:Nv,lights_lambert_fragment:Uv,lights_lambert_pars_fragment:Fv,lights_pars_begin:Ov,lights_toon_fragment:kv,lights_toon_pars_fragment:zv,lights_phong_fragment:Gv,lights_phong_pars_fragment:Vv,lights_physical_fragment:Hv,lights_physical_pars_fragment:Wv,lights_fragment_begin:Xv,lights_fragment_maps:qv,lights_fragment_end:Yv,lightprobes_pars_fragment:jv,logdepthbuf_fragment:Zv,logdepthbuf_pars_fragment:$v,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:Kv,map_fragment:Qv,map_pars_fragment:eM,map_particle_fragment:tM,map_particle_pars_fragment:nM,metalnessmap_fragment:iM,metalnessmap_pars_fragment:rM,morphinstance_vertex:sM,morphcolor_vertex:oM,morphnormal_vertex:aM,morphtarget_pars_vertex:cM,morphtarget_vertex:lM,normal_fragment_begin:hM,normal_fragment_maps:uM,normal_pars_fragment:fM,normal_pars_vertex:dM,normal_vertex:pM,normalmap_pars_fragment:mM,clearcoat_normal_fragment_begin:gM,clearcoat_normal_fragment_maps:xM,clearcoat_pars_fragment:_M,iridescence_pars_fragment:yM,opaque_fragment:vM,packing:MM,premultiplied_alpha_fragment:SM,project_vertex:bM,dithering_fragment:TM,dithering_pars_fragment:wM,roughnessmap_fragment:AM,roughnessmap_pars_fragment:EM,shadowmap_pars_fragment:CM,shadowmap_pars_vertex:RM,shadowmap_vertex:PM,shadowmask_pars_fragment:IM,skinbase_vertex:LM,skinning_pars_vertex:DM,skinning_vertex:NM,skinnormal_vertex:UM,specularmap_fragment:FM,specularmap_pars_fragment:OM,tonemapping_fragment:BM,tonemapping_pars_fragment:kM,transmission_fragment:zM,transmission_pars_fragment:GM,uv_pars_fragment:VM,uv_pars_vertex:HM,uv_vertex:WM,worldpos_vertex:XM,background_vert:qM,background_frag:YM,backgroundCube_vert:jM,backgroundCube_frag:ZM,cube_vert:$M,cube_frag:JM,depth_vert:KM,depth_frag:QM,distance_vert:eS,distance_frag:tS,equirect_vert:nS,equirect_frag:iS,linedashed_vert:rS,linedashed_frag:sS,meshbasic_vert:oS,meshbasic_frag:aS,meshlambert_vert:cS,meshlambert_frag:lS,meshmatcap_vert:hS,meshmatcap_frag:uS,meshnormal_vert:fS,meshnormal_frag:dS,meshphong_vert:pS,meshphong_frag:mS,meshphysical_vert:gS,meshphysical_frag:xS,meshtoon_vert:_S,meshtoon_frag:yS,points_vert:vS,points_frag:MS,shadow_vert:SS,shadow_frag:bS,sprite_vert:TS,sprite_frag:wS},Tc=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Za(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),s=new Mi({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:Gs});s.uniforms.tEquirect.value=t;let o=new Ye(r,s),a=t.minFilter;return t.minFilter===Ws&&(t.minFilter=Vn),new Yo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},yu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yo(1,10,null),this._boxMesh=new Ye(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===zr||e.mapping===us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ig(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};AS=256,Dg=256,ES=512,Yd=class{constructor(e){this._cubeMapGenerator=new yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Mc(6/s),16),AS),a=Math.min(2*o,Dg),c=2/a,l=2/o,h=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=vu(o,!1,!1),i.texture.minFilter=Vn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=CS());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===zr||e.mapping===us?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Mc(r),Dg),ES);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};De={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ur={basic:{uniforms:Fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Fn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Fn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Fn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Fn([De.points,De.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Fn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Fn([De.common,De.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Fn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Fn([De.sprite,De.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:Fn([De.common,De.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:Fn([De.lights,De.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};ur.physical={uniforms:Fn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};xu={r:0,b:0,g:0},RS=new ut,Qg=new st;Qg.set(-1,0,0,0,1,0,0,0,1);Ng=256,US=3,FS=20,e1=256,t1=16,OS=3,BS=new V,kS=new Ge,Mu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=BS}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,m=c.autoClearDepth,d=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(kS));let p=new Yo(i,r,h);return p.position.copy(a),p.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=m,c.autoClearStencil=d,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ng,Mc(e))}_fromTexture(e,t){e.mapping===zr||e.mapping===us?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vu(e,!1,!1),i=Math.log2(e)-US;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zS(),this._integrationMaterial=GS());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/t1);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-OS)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(e1*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=VS());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};$S={[gd]:"LINEAR_TONE_MAPPING",[xd]:"REINHARD_TONE_MAPPING",[_d]:"CINEON_TONE_MAPPING",[yd]:"ACES_FILMIC_TONE_MAPPING",[Md]:"AGX_TONE_MAPPING",[Sd]:"NEUTRAL_TONE_MAPPING",[vd]:"CUSTOM_TONE_MAPPING"};n1=new Wn,i1=new Br(1,1),r1=new $a(1),s1=new Wa,o1=new ch,a1=new Za,Ug=[],Fg=[],Og=new Float32Array(16),Bg=new Float32Array(9),kg=new Float32Array(4);jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x2(t.type)}},Zd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O2(t.type)}},$d=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Xd=/(\w+)(\])?(\[|\.)?/g;Ko=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);B2(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};k2=37297,z2=0;Vg=new st;W2={[gd]:"Linear",[xd]:"Reinhard",[_d]:"Cineon",[yd]:"ACESFilmic",[Md]:"AgX",[Sd]:"Neutral",[vd]:"Custom"};_u=new V;$2=/^[ \t]*#include +<([\w\d./]+)>/gm;K2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;eb={[zs]:"SHADOWMAP_TYPE_PCF",[jo]:"SHADOWMAP_TYPE_VSM"};nb={[us]:"ENVMAP_MODE_REFRACTION"};rb={[fc]:"ENVMAP_BLENDING_MULTIPLY",[ug]:"ENVMAP_BLENDING_MIX",[fg]:"ENVMAP_BLENDING_ADD"};ab=0,Kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Qd(e),t.set(e,i)),i}},Qd=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};mb=0;yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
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
}`,Mb=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Sb=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Jg=new ut,Sc=new V,qd=new V;Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cb=`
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

}`,ep=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mi({vertexShader:Eb,fragmentShader:Cb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tp=class extends rr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,m=null,d=null,x=typeof XRWebGLBinding<"u",p=new ep,g={},_=t.getContextAttributes(),b=null,S=null,E=[],v=[],y=new Te,M=null,T=null,w=new vn;w.viewport=new zt;let L=new vn;L.viewport=new zt;let D=[w,L],U=new Ih,z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Bo,E[Y]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Bo,E[Y]=oe),oe.getGripSpace()},this.getHand=function(Y){let oe=E[Y];return oe===void 0&&(oe=new Bo,E[Y]=oe),oe.getHandSpace()};function R(Y){let oe=v.indexOf(Y.inputSource);if(oe===-1)return;let ge=E[oe];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,l||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",R),r.removeEventListener("selectstart",R),r.removeEventListener("selectend",R),r.removeEventListener("squeeze",R),r.removeEventListener("squeezestart",R),r.removeEventListener("squeezeend",R),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",B);for(let Y=0;Y<E.length;Y++){let oe=v[Y];oe!==null&&(v[Y]=null,E[Y].disconnect(oe))}z=null,F=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(b),m=null,f=null,u=null,r=null,S=null,se.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),T!==null){let Y=T.camera;Y.fov=T.fov,Y.zoom=T.zoom,Y.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",R),r.addEventListener("selectstart",R),r.addEventListener("selectend",R),r.addEventListener("squeeze",R),r.addEventListener("squeezestart",R),r.addEventListener("squeezeend",R),r.addEventListener("end",O),r.addEventListener("inputsourceschange",B),_.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?lr:ir,Ee=_.stencil?Xs:Gi);let Fe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ci(f.textureWidth,f.textureHeight,{format:Hi,type:Qn,depthTexture:new Br(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ci(m.framebufferWidth,m.framebufferHeight,{format:Hi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(Y){for(let oe=0;oe<Y.removed.length;oe++){let ge=Y.removed[oe],Ee=v.indexOf(ge);Ee>=0&&(v[Ee]=null,E[Ee].disconnect(ge))}for(let oe=0;oe<Y.added.length;oe++){let ge=Y.added[oe],Ee=v.indexOf(ge);if(Ee===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=v.length){v.push(ge),Ee=Fe;break}else if(v[Fe]===null){v[Fe]=ge,Ee=Fe;break}if(Ee===-1)break}let ae=E[Ee];ae&&ae.connect(ge)}}function A(Y,oe){oe===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(oe.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let oe=Y.near,ge=Y.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),U.near=L.near=w.near=oe,U.far=L.far=w.far=ge,(z!==U.near||F!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,F=U.far),U.layers.mask=Y.layers.mask|6,w.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let Ee=Y.parent,ae=U.cameras;A(U,Ee);for(let Fe=0;Fe<ae.length;Fe++)A(ae[Fe],Ee);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),T===null&&Y.isPerspectiveCamera&&(T={camera:Y,fov:Y.fov,zoom:Y.zoom}),I(Y,U,Ee)};function I(Y,oe,ge){ge===null?Y.matrix.copy(oe.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(oe.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(oe.projectionMatrix),Y.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Y){return g[Y]};let H=null;function q(Y,oe){if(h=oe.getViewerPose(l||o),d=oe,h!==null){let ge=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ee=!1;ge.length!==U.cameras.length&&(U.cameras.length=0,Ee=!0);for(let le=0;le<ge.length;le++){let Ie=ge[le],xe=null;if(m!==null)xe=m.getViewport(Ie);else{let re=u.getViewSubImage(f,Ie);xe=re.viewport,le===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let me=D[le];me===void 0&&(me=new vn,me.layers.enable(le),me.viewport=new zt,D[le]=me),me.matrix.fromArray(Ie.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ie.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(xe.x,xe.y,xe.width,xe.height),le===0&&(U.matrix.copy(me.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ee===!0&&U.cameras.push(me)}let ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let le=u.getDepthInformation(ge[0]);le&&le.isValid&&le.texture&&p.init(le,r.renderState)}if(ae&&ae.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let le=0;le<ge.length;le++){let Ie=ge[le].camera;if(Ie){let xe=g[Ie];xe||(xe=new Ja,g[Ie]=xe);let me=u.getCameraImage(Ie);xe.sourceTexture=me}}}}for(let ge=0;ge<E.length;ge++){let Ee=v[ge],ae=E[ge];Ee!==null&&ae!==void 0&&ae.update(Ee,oe,l||o)}H&&H(Y,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),d=null}let se=new Kg;se.setAnimationLoop(q),this.setAnimationLoop=function(Y){H=Y},this.dispose=function(){}}},Rb=new ut,c1=new st;c1.set(-1,0,0,0,1,0,0,0,1);Lb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hr=null;Su=class{constructor(e={}){let{canvas:t=Sg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:m=Qn}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let x=m,p=new Set([kh,Bh,Oh]),g=new Set([Qn,Gi,$o,Xs,Nh,Uh]),_=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,v=null,y=[],M=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,D=null,U=null,z=null,F=null;this._outputColorSpace=Nt;let R=0,O=0,B=null,A=-1,I=null,H=new zt,q=new zt,se=null,Y=new Ge(0),oe=0,ge=t.width,Ee=t.height,ae=1,Fe=null,nt=null,le=new zt(0,0,ge,Ee),Ie=new zt(0,0,ge,Ee),xe=!1,me=new ns,re=new lh,Le=!1,je=!1,He=new ut,ot=new V,lt=new zt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function _t(){return B===null?ae:1}let X=i;function _n(P,W){return t.getContext(P,W)}let k,Q,J,Ne,Se,Oe,N,C,j,ce,ie,Me,de,te,ne,be,Be,G,ee,he,ve,Ce,Re;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),X===null){let W="webgl2";if(X=_n(W,P),X===null)throw _n(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(P){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Je("WebGLRenderer: "+P.message),P}function Qe(){k=new WS(X),k.init(),ve=new Ab(X,k),Q=new DS(X,k,e,ve),J=new Tb(X,k),Q.reversedDepthBuffer&&f&&J.buffers.depth.setReversed(!0),U=X.createFramebuffer(),z=X.createFramebuffer(),F=X.createFramebuffer(),Ne=new YS(X),Se=new hb,Oe=new wb(X,k,J,Se,Q,ve,Ne),N=new HS(w),C=new qy(X),Ce=new IS(X,C),j=new XS(X,C,Ne,Ce),ce=new ZS(X,j,C,Ce,Ne),G=new jS(X,Q,Oe),ne=new NS(Se),ie=new lb(w,N,k,Q,Ce,ne),Me=new Pb(w,Se),de=new fb,te=new _b(k),Be=new PS(w,N,J,ce,d,c),be=new bb(w,ce,Q),Re=new Ib(X,Ne,Q,J),ee=new LS(X,k,Ne),he=new qS(X,k,Ne),Ne.programs=ie.programs,w.capabilities=Q,w.extensions=k,w.properties=Se,w.renderLists=de,w.shadowMap=be,w.state=J,w.info=Ne}x!==Qn&&(T=new JS(x,t.width,t.height,a,r,s));let ue=new tp(w,X);this.xr=ue,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let P=k.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=k.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(P){P===void 0||P===ae||(ae=P,this.setSize(ge,Ee,!1))},this.getSize=function(P){return P.set(ge,Ee)},this.setSize=function(P,W,K=!0){if(ue.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=P,Ee=W,t.width=Math.floor(P*ae),t.height=Math.floor(W*ae),K===!0&&(t.style.width=P+"px",t.style.height=W+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(ge*ae,Ee*ae).floor()},this.setDrawingBufferSize=function(P,W,K){ge=P,Ee=W,ae=K,t.width=Math.floor(P*K),t.height=Math.floor(W*K),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(x===Qn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(H)},this.getViewport=function(P){return P.copy(le)},this.setViewport=function(P,W,K,Z){P.isVector4?le.set(P.x,P.y,P.z,P.w):le.set(P,W,K,Z),J.viewport(H.copy(le).multiplyScalar(_t()).round())},this.getScissor=function(P){return P.copy(Ie)},this.setScissor=function(P,W,K,Z){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,W,K,Z),J.scissor(q.copy(Ie).multiplyScalar(_t()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(P){J.setScissorTest(xe=P)},this.setOpaqueSort=function(P){Fe=P},this.setTransparentSort=function(P){nt=P},this.getClearColor=function(P){return P.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,K=!0){let Z=0;if(P){let $=!1;if(B!==null){let we=B.texture.format;$=p.has(we)}if($){let we=B.texture.type,ke=g.has(we),Ae=Be.getClearColor(),Ue=Be.getClearAlpha(),Ze=Ae.r,tt=Ae.g,vt=Ae.b;ke?(_[0]=Ze,_[1]=tt,_[2]=vt,_[3]=Ue,X.clearBufferuiv(X.COLOR,0,_)):(b[0]=Ze,b[1]=tt,b[2]=vt,b[3]=Ue,X.clearBufferiv(X.COLOR,0,b))}else Z|=X.COLOR_BUFFER_BIT}W&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),D=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),T!==null&&T.dispose(),Be.dispose(),de.dispose(),te.dispose(),Oe.dispose(),Se.dispose(),N.dispose(),ce.dispose(),j.dispose(),Ce.dispose(),Re.dispose(),ie.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",V0),ue.removeEventListener("sessionend",H0),Es.stop()};function ht(P){P.preventDefault(),Ha("WebGLRenderer: Context Lost."),L=!0}function qe(){Ha("WebGLRenderer: Context Restored."),L=!1;let P=Ne.autoReset,W=be.enabled,K=be.autoUpdate,Z=be.needsUpdate,$=be.type;Qe(),Ne.autoReset=P,be.enabled=W,be.autoUpdate=K,be.needsUpdate=Z,be.type=$}function Pe(P){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ft(P){let W=P.target;W.removeEventListener("dispose",ft),un(W)}function un(P){Ni(P),Se.remove(P)}function Ni(P){let W=Se.get(P).programs;W!==void 0&&(W.forEach(function(K){ie.releaseProgram(K)}),(P.isShaderMaterial||P.isNodeMaterial)&&ie.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,K,Z,$,we){W===null&&(W=Tt);let ke=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ae=C_(P,W,K,Z,$);J.setMaterial(Z,ke);let Ue=K.index,Ze=1;if(Z.wireframe===!0){if(Ue=j.getWireframeAttribute(K),Ue===void 0)return;Ze=2}let tt=K.drawRange,vt=K.attributes.position,Xe=tt.start*Ze,gt=(tt.start+tt.count)*Ze;we!==null&&(Xe=Math.max(Xe,we.start*Ze),gt=Math.min(gt,(we.start+we.count)*Ze)),Ue!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,Ue.count)):vt!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,vt.count));let rn=gt-Xe;if(rn<0||rn===1/0)return;Ce.setup($,Z,Ae,K,Ue);let qt,kt=ee;if(Ue!==null&&(qt=C.get(Ue),kt=he,kt.setIndex(qt)),$.isMesh)Z.wireframe===!0?(J.setLineWidth(Z.wireframeLinewidth*_t()),kt.setMode(X.LINES)):kt.setMode(X.TRIANGLES);else if($.isLine){let In=Z.linewidth;In===void 0&&(In=1),J.setLineWidth(In*_t()),$.isLineSegments?kt.setMode(X.LINES):$.isLineLoop?kt.setMode(X.LINE_LOOP):kt.setMode(X.LINE_STRIP)}else $.isPoints?kt.setMode(X.POINTS):$.isSprite&&kt.setMode(X.TRIANGLES);if($.isBatchedMesh)if(k.get("WEBGL_multi_draw"))kt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let In=$._multiDrawStarts,ze=$._multiDrawCounts,zn=$._multiDrawCount,Pt=Ue?C.get(Ue).bytesPerElement:1,Cs=Se.get(Z).currentProgram.getUniforms();for(let Ln=0;Ln<zn;Ln++)Cs.setValue(X,"_gl_DrawID",Ln),kt.render(In[Ln]/Pt,ze[Ln])}else if($.isInstancedMesh)kt.renderInstances(Xe,rn,$.count);else if(K.isInstancedBufferGeometry){let In=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ze=Math.min(K.instanceCount,In);kt.renderInstances(Xe,rn,ze)}else kt.render(Xe,rn)};function G0(P,W,K,Z){D!==null&&P.isNodeMaterial&&D.setObject(Z,P),Le===!0&&ne.setState(P,K,!1),P.transparent===!0&&P.side===ln&&P.forceSinglePass===!1?(P.side=En,P.needsUpdate=!0,Ta(P,W,Z),P.side=hs,P.needsUpdate=!0,Ta(P,W,Z),P.side=ln):Ta(P,W,Z)}this.compile=function(P,W,K=null){K===null&&(K=P),D!==null&&D.renderStart(P,W,K),v=te.get(K),v.init(W),M.push(v),K.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),P!==K&&P.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights(),D!==null&&D.updateLights(v.state.lightsArray),je=this.localClippingEnabled,Le=ne.init(this.clippingPlanes,je),Le===!0&&ne.setGlobalState(this.clippingPlanes,W),D!==null&&be.render(v.state.shadowsArray,K,W);let Z=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let ke=0;ke<we.length;ke++){let Ae=we[ke];G0(Ae,K,W,$),Z.add(Ae)}else G0(we,K,W,$),Z.add(we)}),v=M.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(P,W,K=null){let Z=this.compile(P,W,K);return new Promise($=>{function we(){if(Z.forEach(function(ke){let Ue=Se.get(ke).currentProgram;(Ue===void 0||Ue.isReady())&&Z.delete(ke)}),Z.size===0){$(P);return}setTimeout(we,10)}k.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let Tf=null;function A_(P){Tf&&Tf(P)}function V0(){Es.stop()}function H0(){Es.start()}let Es=new Kg;Es.setAnimationLoop(A_),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(P){Tf=P,ue.setAnimationLoop(P),P===null?Es.stop():Es.start()},ue.addEventListener("sessionstart",V0),ue.addEventListener("sessionend",H0),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;D!==null&&D.renderStart(P,W);let K=ue.enabled===!0&&ue.isPresenting===!0,Z=T!==null&&(B===null||K)&&T.begin(w,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(W),W=ue.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,W,B),v=te.get(P,M.length),v.init(W),v.state.textureUnits=Oe.getTextureUnits(),M.push(v),He.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?re.setFromArrayCamera(W):me.setFromProjectionMatrix(He,yi,W.reversedDepth),je=this.localClippingEnabled,Le=ne.init(this.clippingPlanes,je),E=de.get(P,y.length),E.init(),y.push(E),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let ke=w.xr.getDepthSensingMesh();ke!==null&&wf(ke,W,-1/0,w.sortObjects)}wf(P,W,0,w.sortObjects),E.finish(),D!==null&&D.updateLights(v.state.lightsArray),w.sortObjects===!0&&E.sort(Fe,nt),it=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,it&&Be.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Le===!0&&ne.beginShadows();let $=v.state.shadowsArray;if(be.render($,P,W),Le===!0&&ne.endShadows(),(Z&&T.hasRenderPass())===!1){let ke=E.opaque,Ae=E.transmissive;if(v.setupLights(),W.isArrayCamera){let Ue=W.cameras;if(Ae.length>0)for(let Ze=0,tt=Ue.length;Ze<tt;Ze++){let vt=Ue[Ze];X0(ke,Ae,P,vt)}it&&Be.render(P);for(let Ze=0,tt=Ue.length;Ze<tt;Ze++){let vt=Ue[Ze];W0(E,P,vt,vt.viewport)}}else Ae.length>0&&X0(ke,Ae,P,W),it&&Be.render(P),W0(E,P,W)}B!==null&&O===0&&(Oe.updateMultisampleRenderTarget(B),Oe.updateRenderTargetMipmap(B)),Z&&T.end(w),P.isScene===!0&&P.onAfterRender(w,P,W),Ce.resetDefaultState(),A=-1,I=null,M.pop(),M.length>0?(v=M[M.length-1],Oe.setTextureUnits(v.state.textureUnits),Le===!0&&ne.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,D!==null&&D.renderEnd()};function wf(P,W,K,Z){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)v.pushLight(P),P.castShadow&&v.pushShadow(P);else if(P.isSprite){let ke=W.isArrayCamera?re:me;if(!P.frustumCulled||P.intersectsFrustum(ke)){Z&&lt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(He);let Ae=ce.update(P),Ue=P.material;Ue.visible&&E.push(P,Ae,Ue,K,lt.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let ke=W.isArrayCamera?re:me;if(!P.frustumCulled||P.intersectsFrustum(ke)){let Ae=ce.update(P),Ue=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),lt.copy(P.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),lt.copy(Ae.boundingSphere.center)),lt.applyMatrix4(P.matrixWorld).applyMatrix4(He)),Array.isArray(Ue)){let Ze=Ae.groups;for(let tt=0,vt=Ze.length;tt<vt;tt++){let Xe=Ze[tt],gt=Ue[Xe.materialIndex];gt&&gt.visible&&E.push(P,Ae,gt,K,lt.z,Xe,W)}}else Ue.visible&&E.push(P,Ae,Ue,K,lt.z,null,W)}}}let we=P.children;for(let ke=0,Ae=we.length;ke<Ae;ke++)wf(we[ke],W,K,Z)}function W0(P,W,K,Z){let{opaque:$,transmissive:we,transparent:ke}=P;v.setupLightsView(K),Le===!0&&ne.setGlobalState(w.clippingPlanes,K),Z&&J.viewport(H.copy(Z)),$.length>0&&dl($,W,K),we.length>0&&dl(we,W,K),ke.length>0&&dl(ke,W,K),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function X0(P,W,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Z.id]===void 0){let Xe=k.has("EXT_color_buffer_half_float")||k.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Z.id]=new ci(1,1,{generateMipmaps:!0,type:Xe?Vi:Qn,minFilter:Ws,samples:Math.max(4,Q.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let we=v.state.transmissionRenderTarget[Z.id],ke=Z.viewport||H;we.setSize(ke.z*w.transmissionResolutionScale,ke.w*w.transmissionResolutionScale);let Ae=w.getRenderTarget(),Ue=w.getActiveCubeFace(),Ze=w.getActiveMipmapLevel();w.setRenderTarget(we),w.getClearColor(Y),oe=w.getClearAlpha(),oe<1&&w.setClearColor(16777215,.5),w.clear(),it&&Be.render(K);let tt=w.toneMapping;w.toneMapping=cr;let vt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),Le===!0&&ne.setGlobalState(w.clippingPlanes,Z),dl(P,K,Z),Oe.updateMultisampleRenderTarget(we),Oe.updateRenderTargetMipmap(we),k.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,rn=W.length;gt<rn;gt++){let qt=W[gt],{object:kt,geometry:In,material:ze,group:zn}=qt;if(ze.side===ln&&kt.layers.test(Z.layers)){let Pt=ze.side;ze.side=En,ze.needsUpdate=!0,q0(kt,K,Z,In,ze,zn),ze.side=Pt,ze.needsUpdate=!0,Xe=!0}}Xe===!0&&(Oe.updateMultisampleRenderTarget(we),Oe.updateRenderTargetMipmap(we))}w.setRenderTarget(Ae,Ue,Ze),w.setClearColor(Y,oe),vt!==void 0&&(Z.viewport=vt),w.toneMapping=tt}function dl(P,W,K){let Z=W.isScene===!0?W.overrideMaterial:null;for(let $=0,we=P.length;$<we;$++){let ke=P[$],{object:Ae,geometry:Ue,group:Ze}=ke,tt=ke.material;tt.allowOverride===!0&&Z!==null&&(tt=Z),Ae.layers.test(K.layers)&&q0(Ae,W,K,Ue,tt,Ze)}}function q0(P,W,K,Z,$,we){D!==null&&$.isNodeMaterial&&D.setObject(P,$),P.onBeforeRender(w,W,K,Z,$,we),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(w,W,K,Z,P,we),$.transparent===!0&&$.side===ln&&$.forceSinglePass===!1?($.side=En,$.needsUpdate=!0,w.renderBufferDirect(K,W,Z,$,P,we),$.side=hs,$.needsUpdate=!0,w.renderBufferDirect(K,W,Z,$,P,we),$.side=ln):w.renderBufferDirect(K,W,Z,$,P,we),P.onAfterRender(w,W,K,Z,$,we)}function Y0(P){let W=0;for(let K of P)K.texture!==null&&W++;return W}function Ta(P,W,K){W.isScene!==!0&&(W=Tt);let Z=Se.get(P),$=v.state.lights,we=v.state.shadowsArray,ke=$.state.version,Ae=ie.getParameters(P,$.state,we,W,K,v.state.lightProbeGridArray),Ue=ie.getProgramCacheKey(Ae),Ze=Z.programs;Z.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;let tt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;Z.envMap=N.get(P.envMap||Z.environment,tt),Z.envMapRotation=Z.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ze===void 0&&(P.addEventListener("dispose",ft),Ze=new Map,Z.programs=Ze,Z.programVariants=new Map);let vt=Ze.get(Ue);if(vt!==void 0){if(Z.currentProgram===vt&&Z.lightsStateVersion===ke)return Z0(P,Ae),vt}else Ae.uniforms=ie.getUniforms(P),D!==null&&P.isNodeMaterial&&D.build(P,K,Ae),P.onBeforeCompile(Ae,w),vt=ie.acquireProgram(Ae,Ue),Ze.set(Ue,vt),Z.uniforms=Ae.uniforms;let Xe=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Xe.clippingPlanes=ne.uniform),Z0(P,Ae),Z.needsLights=P_(P),Z.lightsStateVersion=ke,Z.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.sunLights.value=$.state.sun,Xe.sunLightShadows.value=$.state.sunShadow,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.sunShadowMatrix.value=$.state.sunShadowMatrix,Xe.sunShadowCascade.value=$.state.sunShadowCascade,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),Z.numLightProbeGrids=Y0(v.state.lightProbeGridArray),Z.currentProgram=vt,Z.uniformsList=null,vt}function E_(P,W,K,Z,$){let we=Se.get(P),ke=we.currentProgram.id+","+Z+","+$,Ae=we.programVariants.get(ke);return Ae===void 0?(Ae=Ta(P,W,K),we.programVariants.set(ke,Ae)):(we.currentProgram=Ae,we.uniformsList=null,we.outputColorSpace=Z,we.toneMapping=$),Ae}function j0(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Ko.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Z0(P,W){let K=Se.get(P);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function C_(P,W,K,Z,$){W.isScene!==!0&&(W=Tt),Oe.resetTextureUnits();let we=W.fog,ke=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,Ae=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Mt.workingColorSpace,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ze=N.get(Z.envMap||ke,Ue),tt=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,vt=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!K.morphAttributes.position,gt=!!K.morphAttributes.normal,rn=!!K.morphAttributes.color,qt=cr;Z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(qt=w.toneMapping);let kt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,In=kt!==void 0?kt.length:0,ze=Se.get(Z),zn=v.state.lights;if(Le===!0&&(je===!0||P!==I)){let $t=P===I&&Z.id===A;ne.setState(Z,P,$t)}let Pt=!1,Cs=!1;Z.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==zn.state.version||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==Ze||Z.fog===!0&&ze.fog!==we||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ne.numPlanes||ze.numIntersection!==ne.numIntersection)||ze.vertexAlphas!==tt||ze.vertexTangents!==vt||ze.morphTargets!==Xe||ze.morphNormals!==gt||ze.morphColors!==rn||ze.morphTargetsCount!==In||ze.numLightProbeGrids!==Y0(v.state.lightProbeGridArray)?Pt=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==qt)&&(Cs=!0):(Pt=!0,ze.__version=Z.version);let Ln=ze.currentProgram;(Pt===!0||Cs===!0)&&(Ln=Cs===!0?E_(Z,W,$,Ae,qt):Ta(Z,W,$),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,Ln,ze));let pl=!1,$r=!1,Rs=!1,Et=Ln.getUniforms(),yn=ze.uniforms;if(J.useProgram(Ln.program)&&(pl=!0,$r=!0,Rs=!0),Z.id!==A&&(A=Z.id,$r=!0),pl||I!==P){J.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Et.setValue(X,"projectionMatrix",P.projectionMatrix),Et.setValue(X,"viewMatrix",P.matrixWorldInverse);let mn=Et.map.cameraPosition;mn!==void 0&&mn.setValue(X,ot.setFromMatrixPosition(P.matrixWorld)),Q.logarithmicDepthBuffer&&Et.setValue(X,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(X,"isOrthographic",P.isOrthographicCamera===!0),I!==P&&(I=P,$r=!0,Rs=!0)}if(ze.needsLights&&(zn.state.sunShadowMap.length>0&&Et.setValue(X,"sunShadowMap",zn.state.sunShadowMap,Oe),zn.state.directionalShadowMap.length>0&&Et.setValue(X,"directionalShadowMap",zn.state.directionalShadowMap,Oe),zn.state.spotShadowMap.length>0&&Et.setValue(X,"spotShadowMap",zn.state.spotShadowMap,Oe),zn.state.pointShadowMap.length>0&&Et.setValue(X,"pointShadowMap",zn.state.pointShadowMap,Oe)),$.isSkinnedMesh){Et.setOptional(X,$,"bindMatrix"),Et.setOptional(X,$,"bindMatrixInverse");let $t=$.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Et.setValue(X,"boneTexture",$t.boneTexture,Oe))}$.isBatchedMesh&&(Et.setOptional(X,$,"batchingTexture"),Et.setValue(X,"batchingTexture",$._matricesTexture,Oe),Et.setOptional(X,$,"batchingIdTexture"),Et.setValue(X,"batchingIdTexture",$._indirectTexture,Oe),Et.setOptional(X,$,"batchingColorTexture"),$._colorsTexture!==null&&Et.setValue(X,"batchingColorTexture",$._colorsTexture,Oe));let Ui=K.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&G.update($,K,Ln),($r||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,Et.setValue(X,"receiveShadow",$.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(yn.envMapIntensity.value=W.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Db()),$r){if(Et.setValue(X,"toneMappingExposure",w.toneMappingExposure),ze.needsLights&&R_(yn,Rs),we&&Z.fog===!0&&Me.refreshFogUniforms(yn,we),Me.refreshMaterialUniforms(yn,Z,ae,Ee,v.state.transmissionRenderTarget[P.id]),ze.needsLights&&ze.numLightProbeGrids>0){let $t=S,mn=0;for(let Ji of v.state.lightProbeGridArray)Ji.texture!==null&&($t.textures[mn]=Ji.texture,$t.min[mn]=Ji.boundingBox.min,$t.max[mn]=Ji.boundingBox.max,$t.resolution[mn]=Ji.resolution,$t.intensity[mn]=Ji.intensity,mn++);for(let Ji in $t)$t[Ji].length=mn;yn.probesSH.value=$t.textures,yn.probesMin.value=$t.min,yn.probesMax.value=$t.max,yn.probesResolution.value=$t.resolution,yn.probesIntensity.value=$t.intensity}Ko.upload(X,j0(ze),yn,Oe)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ko.upload(X,j0(ze),yn,Oe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(X,"center",$.center),Et.setValue(X,"modelViewMatrix",$.modelViewMatrix),Et.setValue(X,"normalMatrix",$.normalMatrix),Et.setValue(X,"modelMatrix",$.matrixWorld),Z.uniformsGroups!==void 0){let $t=Z.uniformsGroups;for(let mn=0,Ji=$t.length;mn<Ji;mn++){let J0=$t[mn];Re.update(J0,Ln),Re.bind(J0,Ln)}}return Ln}function R_(P,W){P.ambientLightColor.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function P_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,W,K){let Z=Se.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Se.get(P.texture).__webglTexture=W,Se.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let K=Se.get(P);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,K=0){B=P,R=W,O=K;let Z=null,$=!1,we=!1;if(P){let Ae=Se.get(P);if(Ae.__useDefaultFramebuffer!==void 0){J.bindFramebuffer(X.FRAMEBUFFER,Ae.__webglFramebuffer),H.copy(P.viewport),q.copy(P.scissor),se=P.scissorTest,J.viewport(H),J.scissor(q),J.setScissorTest(se),A=-1;return}else if(Ae.__webglFramebuffer===void 0)Oe.setupRenderTarget(P);else if(Ae.__hasExternalTextures)Oe.rebindTextures(P,Se.get(P.texture).__webglTexture,Se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let tt=P.depthTexture;if(Ae.__boundDepthTexture!==tt){if(tt!==null&&Se.has(tt)&&(P.width!==tt.image.width||P.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(P)}}let Ue=P.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(we=!0);let Ze=Se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?Z=Ze[W][K]:Z=Ze[W],$=!0):P.samples>0&&Oe.useMultisampledRTT(P)===!1?Z=Se.get(P).__webglMultisampledFramebuffer:Array.isArray(Ze)?Z=Ze[K]:Z=Ze,H.copy(P.viewport),q.copy(P.scissor),se=P.scissorTest}else H.copy(le).multiplyScalar(ae).round(),q.copy(Ie).multiplyScalar(ae).round(),se=xe;if(K!==0&&(Z=U),J.bindFramebuffer(X.FRAMEBUFFER,Z)&&J.drawBuffers(P,Z),J.viewport(H),J.scissor(q),J.setScissorTest(se),$){let Ae=Se.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ae.__webglTexture,K)}else if(we){let Ae=W;for(let Ue=0;Ue<P.textures.length;Ue++){let Ze=Se.get(P.textures[Ue]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ue,Ze.__webglTexture,K,Ae)}}else if(P!==null&&K!==0){let Ae=Se.get(P.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ae.__webglTexture,K)}A=-1};function $0(P){let W=Se.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Q.textureFormatReadable(P.format),W.__typeReadable=Q.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,K,Z,$,we,ke,Ae=0){if(!(P&&P.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue){let Ze=J.getBoundFramebuffer(X.READ_FRAMEBUFFER);J.bindFramebuffer(X.READ_FRAMEBUFFER,Ue);try{let tt=P.textures[Ae],vt=tt.format,Xe=tt.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let gt=$0(tt);if(gt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-Z&&K>=0&&K<=P.height-$&&X.readPixels(W,K,Z,$,ve.convert(vt),ve.convert(Xe),we)}finally{J.bindFramebuffer(X.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,W,K,Z,$,we,ke,Ae=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke]),Array.isArray(Ue)&&(Ue=Ue[0]),Ue)if(W>=0&&W<=P.width-Z&&K>=0&&K<=P.height-$){let Ze=J.getBoundFramebuffer(X.READ_FRAMEBUFFER);J.bindFramebuffer(X.READ_FRAMEBUFFER,Ue);let tt=P.textures[Ae],vt=tt.format,Xe=tt.type;P.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Ae);let gt=$0(tt);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,rn),X.bufferData(X.PIXEL_PACK_BUFFER,we.byteLength,X.STREAM_READ),X.readPixels(W,K,Z,$,ve.convert(vt),ve.convert(Xe),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),J.bindFramebuffer(X.READ_FRAMEBUFFER,Ze);let qt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Tg(X,qt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,rn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,we),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(rn),X.deleteSync(qt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,K=0){let Z=Math.pow(2,-K),$=Math.floor(P.image.width*Z),we=Math.floor(P.image.height*Z),ke=W!==null?W.x:0,Ae=W!==null?W.y:0;Oe.setTexture2D(P,0),J.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,K,0,0,ke,Ae,$,we),J.unbindTexture()},this.copyTextureToTexture=function(P,W,K=null,Z=null,$=0,we=0){let ke,Ae,Ue,Ze,tt,vt,Xe,gt,rn,qt=P.isCompressedTexture?P.mipmaps[we]:P.image;if(K!==null)ke=K.max.x-K.min.x,Ae=K.max.y-K.min.y,Ue=K.isBox3?K.max.z-K.min.z:1,Ze=K.min.x,tt=K.min.y,vt=K.isBox3?K.min.z:0;else{let Et=Math.pow(2,-$);ke=Math.floor(P.width*Et),Ae=Math.floor(P.height*Et),P.isDataArrayTexture?Ue=qt.depth:P.isData3DTexture?Ue=Math.floor(qt.depth*Et):Ue=1,Ze=0,tt=0,vt=0}Z!==null?(Xe=Z.x,gt=Z.y,rn=Z.z):(Xe=0,gt=0,rn=0);let kt=ve.convert(W.format),In=ve.convert(W.type),ze;W.isData3DTexture?(Oe.setTexture3D(W,0),ze=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Oe.setTexture2DArray(W,0),ze=X.TEXTURE_2D_ARRAY):(Oe.setTexture2D(W,0),ze=X.TEXTURE_2D),J.activeTexture(X.TEXTURE0),J.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),J.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),J.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);let zn=J.getParameter(X.UNPACK_ROW_LENGTH),Pt=J.getParameter(X.UNPACK_IMAGE_HEIGHT),Cs=J.getParameter(X.UNPACK_SKIP_PIXELS),Ln=J.getParameter(X.UNPACK_SKIP_ROWS),pl=J.getParameter(X.UNPACK_SKIP_IMAGES);J.pixelStorei(X.UNPACK_ROW_LENGTH,qt.width),J.pixelStorei(X.UNPACK_IMAGE_HEIGHT,qt.height),J.pixelStorei(X.UNPACK_SKIP_PIXELS,Ze),J.pixelStorei(X.UNPACK_SKIP_ROWS,tt),J.pixelStorei(X.UNPACK_SKIP_IMAGES,vt);let $r=P.isDataArrayTexture||P.isData3DTexture,Rs=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Et=Se.get(P),yn=Se.get(W),Ui=Se.get(Et.__renderTarget),$t=Se.get(yn.__renderTarget);J.bindFramebuffer(X.READ_FRAMEBUFFER,Ui.__webglFramebuffer),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let mn=0;mn<Ue;mn++)$r&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(P).__webglTexture,$,vt+mn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Se.get(W).__webglTexture,we,rn+mn)),X.blitFramebuffer(Ze,tt,Ze+ke,tt+Ae,Xe,gt,Xe+ke,gt+Ae,X.DEPTH_BUFFER_BIT,X.NEAREST);J.bindFramebuffer(X.READ_FRAMEBUFFER,null),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||Se.has(P)){let Et=Se.get(P),yn=Se.get(W);J.bindFramebuffer(X.READ_FRAMEBUFFER,z),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,F);for(let Ui=0;Ui<Ue;Ui++)$r?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Et.__webglTexture,$,vt+Ui):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Et.__webglTexture,$),Rs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,yn.__webglTexture,we,rn+Ui):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,yn.__webglTexture,we),$!==0?X.blitFramebuffer(Ze,tt,Ze+ke,tt+Ae,Xe,gt,Xe+ke,gt+Ae,X.COLOR_BUFFER_BIT,X.NEAREST):Rs?X.copyTexSubImage3D(ze,we,Xe,gt,rn+Ui,Ze,tt,ke,Ae):X.copyTexSubImage2D(ze,we,Xe,gt,Ze,tt,ke,Ae);J.bindFramebuffer(X.READ_FRAMEBUFFER,null),J.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Rs?P.isDataTexture||P.isData3DTexture?X.texSubImage3D(ze,we,Xe,gt,rn,ke,Ae,Ue,kt,In,qt.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(ze,we,Xe,gt,rn,qt.width,qt.height,Ue,kt,qt.data):X.texSubImage3D(ze,we,Xe,gt,rn,ke,Ae,Ue,kt,In,qt):P.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,we,Xe,gt,ke,Ae,kt,In,qt.data):P.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,we,Xe,gt,qt.width,qt.height,kt,qt.data):X.texSubImage2D(X.TEXTURE_2D,we,Xe,gt,ke,Ae,kt,In,qt);J.pixelStorei(X.UNPACK_ROW_LENGTH,zn),J.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Pt),J.pixelStorei(X.UNPACK_SKIP_PIXELS,Cs),J.pixelStorei(X.UNPACK_SKIP_ROWS,Ln),J.pixelStorei(X.UNPACK_SKIP_IMAGES,pl),we===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(ze),J.unbindTexture()},this.initRenderTarget=function(P){Se.get(P).__webglFramebuffer===void 0&&Oe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?Oe.setTextureCube(P,0):P.isData3DTexture?Oe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?Oe.setTexture2DArray(P,0):Oe.setTexture2D(P,0),J.unbindTexture()},this.resetState=function(){R=0,O=0,B=null,J.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}});function wi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;wc.copy(e),wc[i]=0,wc.normalize();let l=.5*o/(o+a),h=1-wc.angleTo(n)/c;return Math.sign(wc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var wc,fr,Ac=yt(()=>{Cn();wc=new V;fr=class n extends Sn{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,h=new V(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,d=u.length/6,x=new V,p=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*s,u[g+1]=h.y*Math.sign(c.y)+l.y*s,u[g+2]=h.z*Math.sign(c.z)+l.z*s,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/d)){case 0:x.set(1,0,0),m[_+0]=wi(x,l,"z","y",s,i),m[_+1]=1-wi(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),m[_+0]=1-wi(x,l,"z","y",s,i),m[_+1]=1-wi(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),m[_+0]=1-wi(x,l,"x","z",s,e),m[_+1]=wi(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),m[_+0]=1-wi(x,l,"x","z",s,e),m[_+1]=1-wi(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),m[_+0]=1-wi(x,l,"x","y",s,e),m[_+1]=1-wi(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),m[_+0]=wi(x,l,"x","y",s,e),m[_+1]=1-wi(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}}});function Ob(n){let e=new wt;function t(i){let r=new Ye(Ub,i);return e.add(r),r.castShadow=!0,r}for(let i of[1,3]){let[r,,s]=n.limbs[i].children;t(r.material),t(s.material),t(s.material)}n.add(e),n.handRig=e}function h1(n,e,t,i){let r=t.clone().sub(e);n.position.copy(e).lerp(t,.5),n.quaternion.setFromUnitVectors(Fb,r.clone().normalize()),n.scale.set(i,r.length()+.042,i)}function np(n){if(n.handRig?.visible){n.handRig.visible=!1;for(let e of[1,3])n.limbs[e].visible=!0;for(let e of[0,2])n.limbs[e].rotation.z=0;n.position.y-=n.bounce||0,n.rotation.z=0,n.rotation.x=0,n.bubble&&(n.bubble.visible=!1)}}function Bb(n,e){if(!n.bubble){let s=document.createElement("canvas");s.width=512,s.height=128;let o=new sn(s);o.colorSpace=Nt;let a=new Or(new or({map:o,depthWrite:!1}));a.scale.set(2.22,.55,1),a.position.set(0,2.55,0),n.add(a),n.bubble=a}let t=n.bubble;if(t.visible=!0,t.userData.id===e)return;t.userData.id=e;let i=t.material.map,r=i.image.getContext("2d");r.clearRect(0,0,512,128),r.fillStyle="#ffdb70",r.beginPath(),r.roundRect(18,2,476,105,49),r.fill(),r.beginPath(),r.moveTo(226,100),r.lineTo(256,126),r.lineTo(286,100),r.fill(),r.fillStyle="#123331",r.font="bold 58px 'Noto Sans Devanagari', sans-serif",r.textAlign="center",r.fillText(ta[e][1],256,79,430),i.needsUpdate=!0}function ip(n,e,t=!0){if(!e||!ta[e[0]])return;let[i,r]=e;n.handRig||Ob(n),n.handRig.visible=!0,t&&Bb(n,i);let s=Ti.smoothstep(Math.min(r,ta[i][2]-r),0,.24),o=2*l1*r,a=wu(o),c=Nb(o),l=i>=3;n.bounce=l?s*(i===3?.147:.065)*a**2:0,n.position.y+=n.bounce,n.rotation.x=s*(i===1?-.22*wu(r*l1/3.25):0),n.rotation.z=s*(l?.11*a:i===2?.068*c:0);for(let h=0;h<2;h++){let u=h*2-1,f=n.limbs[2*h+1],m=n.limbs[2*h];f.visible=!1,l&&(m.rotation.x=u*s*(i===3?.46:.21)*a,m.rotation.z=u*s*(.14+.22*Math.max(0,u*c)));let d=[.405,1.07,-.045],x=[.43,.76,-.06],p=0;i===0&&u===-1?(d=[.616,1.553,-.1],x=[.62+.152*wu(2*o),1.925,-.196],p=.37*wu(2*o)):i===1?(d=[.37,1.105,-.206],x=[.058,1.302,-.405]):i===2?(d=[.595,1.193,-.079],x=[.79,1.263+.072*a,-.36],p=1.35):i===3?(d=[.634,1.51+u*.13*a,-.09],x=[.74+.12*c,d[1]+.339,-.2],p=.22*a):i===4&&(d=[.635,1.33+u*.18*c,-.091],x=[.65+.13*a,d[1]+.32*u,-.23],p=.67*c);let g=new V(.344*u,1.39,0),_=([M,T,w])=>new V(u*M,T,w),b=_([.355,1.06,0]).lerp(_(d),s),S=_([.36,.733,0]).lerp(_(x),s),[E,v,y]=n.handRig.children.slice(3*h);h1(E,g,b,.187),h1(v,b,S,.137),y.position.copy(S),y.position.y+=.048*s,y.scale.set(i===1?.106:.17,.22,.127),y.rotation.z=u*p}}function u1({clear:n,start:e,notify:t}){let i=s=>document.getElementById(s),r=i("gestures");return i("emote").onclick=()=>{n(),r.showModal()},i("closeMoves").onclick=()=>r.close(),ta.forEach(([s,o],a)=>{let c=document.createElement("button");c.textContent=s+" \xB7 "+o,c.onclick=()=>{r.close(),e(a)},i("moves").append(c)}),i("endMove").onclick=()=>{e(-1),r.close()},r}var ta,wu,Nb,l1,Ub,Fb,f1=yt(()=>{Cn();Ac();ta=[["Hello","\u0939\u0947\u0932\u094B!",2.75],["Namaste","\u0928\u092E\u0938\u094D\u0924\u0947!",3.25],["Ka haal?","\u0915\u093E \u0939\u093E\u0932 \u092C\u093E?",3.25],["Bhangra","\u092C\u0932\u094D\u0932\u0947 \u092C\u0932\u094D\u0932\u0947!",7.5],["Jhumka","\u091D\u0942\u092E\u093D \u0939\u094B!",7.5]],{sin:wu,cos:Nb,PI:l1}=Math,Ub=new fr(1,1,1,2,.23),Fb=new V(0,1,0)});function Ec(n){let e=n.getBoundingClientRect();return dr?{width:e.height,height:e.width,left:e.top,top:innerWidth-e.left-e.width}:e}function d1(){return!!globalThis.matchMedia?.("(any-pointer: coarse)").matches||globalThis.navigator?.maxTouchPoints>0}function rp(){let n=innerHeight>innerWidth&&d1();if(dr===n)return;dr=n;let e=document.querySelector?.("#layout"),t=document.querySelector?.("#rotatedLayout");e&&t&&(e.media=dr?"not all":"all",t.media=dr?"all":"not all"),document.body.classList.toggle("sideways",dr)}async function p1(){if(d1()){try{document.fullscreenEnabled&&!document.fullscreenElement&&await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{}try{await globalThis.screen?.orientation?.lock?.("landscape")}catch{}rp()}}function m1(){for(let[n,e]of Object.entries(kb)){let t=document.getElementById(n),i='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="1.95" stroke-linejoin="round" stroke-linecap="round"><path d="'+e+'"/></svg>';t.style.setProperty("--glyph",'url("data:image/svg+xml,'+encodeURIComponent(i)+'")'),t.classList.add("glyph")}}var dr,Ys,js,ti,pr,kb,na=yt(()=>{dr=!1,Ys=()=>dr?innerHeight:innerWidth,js=()=>dr?innerWidth:innerHeight,ti=n=>dr?n.clientY:n.clientX,pr=n=>dr?innerWidth-n.clientX:n.clientY;kb={emote:"M2 12A10 10 0 1 0 22 12A10 10 0 1 0 2 12M8 9V10M16 9V10M7 14Q12 20 17 14",menu:"M2 5L8 3L16 6L22 4V19L16 21L8 18L2 20ZM8 3V18M16 6V21",garageBtn:"M2 19V7L12 2L22 7V19M5 19V14L7 10H17L19 14V19H5ZM6 14H18M8 16H9M15 16H16",chatBtn:"M4 4H20Q22 4 22 6V16Q22 18 20 18H10L4 22V18Q2 18 2 16V6Q2 4 4 4ZM7 9H17M7 13H14",mic:"M9 5A3 3 0 0 1 15 5V11A3 3 0 0 1 9 11ZM5 10A7 7 0 0 0 19 10M12 17V22M8 22H16",rest:"M10 4A2 2 0 1 1 6 4A2 2 0 0 1 10 4M8 9L9 14H15L18 21M3 9L5 17H12M6 17V21M9 9L15 10",food:"M3 4V9Q3 12 7 12Q11 12 11 9V4M7 4V21M19 21V3Q14 6 15 13H19",run:"M16 4A2 2 0 1 1 12 4A2 2 0 1 1 16 4M4 11L8 7L13 8L16 12L21 11M13 8L10 14L16 16L18 22M10 14L7 19H2",jump:"M12 17V3M5 10L12 3L19 10M4 21H20",gun:"M2 6H22V11H11L8 20H3L6 11H2ZM10 11V15H14V11M5 6V3H10V6",reload:"M5 8A8 8 0 1 1 5 16M5 3V9H11",hit:"M4 13V7Q6 4 8 7V5Q10 2 12 5Q14 2 16 6Q20 4 20 8V15L17 21H7L3 15V12Q4 10 7 11L12 13M8 7V10M12 5V10M16 6V10",horn:"M3 10H8L14 5V19L8 14H3ZM17 8Q21 12 17 16M20 5Q26 12 20 19",brake:"M5 12A7 7 0 1 0 19 12A7 7 0 1 0 5 12M5 4Q-2 12 5 20M19 4Q26 12 19 20M12 8V12M12 15V16",act:"M5 12L10 17L20 7"}});function zb(n){try{let e=new URL(n.trim());if(e.protocol!=="https:"||e.username||e.password||e.port)return null;let t=e.hostname.toLowerCase(),i=e.pathname.split("/").filter(Boolean),r;return t==="youtu.be"&&i.length===1?r=i[0]:["youtube.com","www.youtube.com","m.youtube.com","music.youtube.com","www.youtube-nocookie.com"].includes(t)&&(e.pathname==="/watch"?r=e.searchParams.get("v"):i.length===2&&["embed","shorts","live"].includes(i[0])&&(r=i[1])),typeof r=="string"&&/^[\w-]{11}$/.test(r)?r:null}catch{return null}}function g1({clear:n,bg:e,play:t,quiet:i,notify:r,faceScreen:s}){let o=re=>document.getElementById(re),a=o("conversation"),c=o("cinema"),l=o("bigScreen"),h=o("chatInput"),u=o("chatLog"),f=o("videoHint"),m,d,x,p=!1,g=null,_=0,b=!1;function S(re){n(),i(),re.showModal()}function E({name:re,body:Le,mine:je}){let He=document.createElement("p"),ot=document.createElement("b");for(ot.textContent=je?"You":re,He.className=je?"mine":"",He.append(ot,Le),u.append(He);u.children.length>60;)u.firstElementChild.remove();u.scrollTop=u.scrollHeight,!a.open&&!je&&o("chatBtn").classList.add("unread")}let v=!1,y=null,M=!1,T=0,w=0,L=!1,D=null,U=0,z=!1,F="https://www.youtube-nocookie.com",R=()=>Math.max(0,(performance.now()-w)/1e3);function O(re){y?.contentWindow?.postMessage(JSON.stringify({...re,id:"village-stage"}),F)}function B(re,...Le){O({event:"command",func:re,args:Le})}function A(re=!1){if(!M||!L||D===null||z)return;let Le=performance.now(),je=R();!re&&Le-T<4500||Math.abs(je-D-(Le-U)/1e3)>2.1&&(B("seekTo",je,!0),T=Le)}globalThis.addEventListener?.("message",re=>{if(!y||re.source!==y.contentWindow||re.origin!==F)return;let Le=re.data;if(typeof Le=="string")try{Le=JSON.parse(Le)}catch{return}if(!Le)return;Le.event==="onReady"&&(M=!0,B("addEventListener","onStateChange"),B("addEventListener","onError"),B("addEventListener","onAutoplayBlocked")),Le.event==="onError"&&r("This video can\u2019t play here. Choose a different one."),Le.event==="onAutoplayBlocked"&&r("Tap Play on the stage to join");let je=Le.event==="onStateChange"?Le.info:Le.info?.playerState;if(Number.isFinite(Le.info?.currentTime)&&(D=Le.info.currentTime,U=performance.now()),typeof je=="number"){if(je===0){z=!0,v=!0,nt();return}let He=!L&&je===1;L=je===1,He&&A(!0)}});function I(re){if(re?.body==="off"&&(re=null),re&&!/^[\w-]{11}$/.test(re.body))return;let Le=re&&x&&re.body===x.body&&re.revision===x.revision;if(re&&(w=performance.now()-1e3*(re.elapsed||0)),Le){A();return}d&&nt(!0),x=re,v=!1,z=!1,o("endVideo").hidden=!re,o("suggestion").hidden=!re,o("suggestText").textContent=re?re.name+" \xB7 Stage video":"",re&&!re.mine&&r(re.name+" started a video at Party Square")}function H(re){b=re,o("chatHint").textContent=re?"Everyone in this room can read your messages.":"Chat needs a room. Join from the server menu.",re||(u.textContent="",h.value="",o("chatBtn").classList.remove("unread"),I(null),nt(),g&&ge("off",0,""))}function q(){S(a),o("chatBtn").classList.remove("unread"),h.focus?.(),u.scrollTop=u.scrollHeight}o("chatBtn").onclick=q,o("closeChat").onclick=()=>a.close(),o("chatForm").onsubmit=re=>{re.preventDefault();let Le=h.value.trim();if(!Le)return;m?.("chat",Le)?(h.value="",o("chatHint").textContent="Sent to this room."):o("chatHint").textContent=b?"Wait a moment before sending again.":"Join a public server or custom room to send a message.",h.focus?.()};let se=e.src,Y={summer:"Summer Lane",dance:"Dhol Night"};function oe(){if(!g||!Number.isFinite(e.duration)||!e.duration)return;let re=(performance.now()-_)/1e3%e.duration;Math.abs(re-e.currentTime)>.36&&(e.currentTime=Math.max(0,re))}e.onloadedmetadata=oe,document.addEventListener("visibilitychange",()=>{document.hidden||oe()});function ge(re,Le,je){let He=Y[re]?re:null;if(_=performance.now()-1e3*Le,g===He){oe();return}g=He,o("onAir").textContent=g?"ON AIR   \u2022   "+Y[g]:"TOWN RADIO",g&&r((je?je+"  \u2022  ":"")+"\u266B "+Y[g]+" \xB7 Town radio"),e.src=He==="dance"?o("danceAudio").src:se,!p&&!d&&He&&t(),He||e.pause(),oe()}function Ee(){d&&(v=!0),p=!e.paused,p?e.pause():(nt(!1),oe(),t())}function ae(re){if(x&&(v=!0),nt(!1),b&&!m("radio",re)){f.textContent="Please wait a moment before switching songs.";return}b||ge(re,0,""),re!=="off"&&(p=!1,t()),c.close()}o("danceSong").onclick=()=>ae("dance"),o("summerSong").onclick=()=>ae("summer"),o("radioOff").onclick=()=>ae("off");function Fe(){S(c),f.textContent="Videos join automatically when the screen is in view. Tap the player for sound or if autoplay is blocked."}function nt(re=!0){d&&(d=null,y=null,l.hidden=!0,l.replaceChildren(),o("stopVideo").hidden=!0,M=!1,D=null,L=!1,T=0,re&&!p&&(oe(),t()))}o("stopVideo").onclick=()=>{v=!0,nt(),c.close()},o("endVideo").onclick=()=>{if(b&&!m("video","off")){f.textContent="Wait a moment before stopping.";return}I(null),c.close()};function le(){if(!x||d||v)return;e.pause(),d=x.body,y=document.createElement("iframe");let re=globalThis.location?.origin;y.allow="autoplay; encrypted-media; picture-in-picture",y.referrerPolicy="strict-origin-when-cross-origin",y.title="Party Square stage",y.id="village-stage",y.onload=()=>O({event:"listening"}),y.src=F+"/embed/"+d+"?playsinline=1&rel=0&enablejsapi=1&autoplay=1&mute=1&start="+Math.floor(R())+(re?.startsWith("http")?"&origin="+encodeURIComponent(re):""),l.hidden=!1,l.replaceChildren(y),o("stopVideo").hidden=!1,r("Party Square \xB7 Tap the video for sound")}let Ie=new ut().set(13.67/640,0,0,105-13.67/2,0,-7.68/360,0,4.66+7.68/2,0,0,1,7.14,0,0,0,1),xe=new ut;function me(re,Le){if(!x||v)return;if(!Le||re.position.z<=7.2){nt();return}re.updateMatrixWorld(!0);let je=Ys()/2,He=js()/2;xe.set(je,0,0,je,0,-He,0,He,0,0,1,0,0,0,0,1),xe.multiply(re.projectionMatrix).multiply(re.matrixWorldInverse).multiply(Ie);let ot=xe.elements,lt=[[0,0],[0,360],[640,0],[640,360]].map(([Tt,it])=>{let _t=Tt*ot[3]+it*ot[7]+ot[15];return[(Tt*ot[0]+it*ot[4]+ot[12])/_t,(Tt*ot[1]+it*ot[5]+ot[13])/_t,_t]});if(lt.some(([Tt,it,_t])=>_t<=0)||lt.every(([Tt])=>Tt<0)||lt.every(([Tt])=>Tt>je*2)||lt.every(([,Tt])=>Tt<0)||lt.every(([,Tt])=>Tt>He*2)){nt();return}d||le(),ot[2]=ot[6]=ot[14]=0,l.style.transform="matrix3d("+ot.join(",")+")",l.hidden=!1}return o("videoForm").onsubmit=re=>{re.preventDefault();let Le=zb(o("videoUrl").value);if(!Le){f.textContent="Use a valid HTTPS YouTube video link.";return}if(b&&!m?.("video",Le)){f.textContent="Wait a moment, then share again.";return}b||I({name:"You",body:Le,mine:!0,revision:performance.now()}),v=!1,s(),c.close(),o("videoUrl").value=""},o("watch").onclick=()=>{x&&(z&&(w=performance.now()),z=!1,v=!1,s(),c.close())},o("closeCinema").onclick=()=>c.close(),c.onclose=()=>{o("videoUrl").value=""},H(!1),{openChat:q,toggle:Ee,project:me,leaveScreen:nt,get watching(){return!!d},get track(){return Y[g]},showScreen:Fe,get busy(){return c.open||a.open},channel:{bind:re=>m=re,room:H,tune:ge,message:E,suggest:I}}}var x1=yt(()=>{Cn();na()});function y1(n,e,t,i,r,s,o){let a=document.createElement("canvas");a.width=1024,a.height=Math.max(128,Math.round(1024*s/r));let c=a.getContext("2d");c.scale(1024/r,a.height/s),o(c);let l=new sn(a);l.colorSpace=Nt,l.anisotropy=4;let h=new Ye(new Yt(r,s),new Un({map:l,alphaTest:.45}));h.position.set(e,t,i),n.add(h)}function Gb(n,e){let t=new Xn(new Yn(.041,6,4),new Ot({color:16771986}),e.length);e.forEach((i,r)=>t.setMatrixAt(r,new ut().makeTranslation(...i))),n.add(t)}function v1({box:n,cyl:e,ball:t,block:i,scene:r}){i(5514010,-109,1.2,-48.85,5.1,.53,4.86),n(8795940,-109,1.49,-48.85,5.22,.1,4.89),n(Rn,-109,1.4,-48.85,5.13,.05,4.91),n(16364630,-109,3.06,-48.85-1.58,4.8,3.16,.23);for(let u of[-1,1]){for(let f of[-1.27,1.92]){e(Rn,-109+2.1*u,2.64,-48.85+f,.32,2.28,.32);for(let m of[1.61,1.76,3.53,3.71])e(14982452,-109+2.1*u,m,-48.85+f,.5,.12,.5)}for(let f=0;f<18;f++)e(_1,-109+2.1*u,2.8,-48.85-1.28+f*.18,.046,2.5,.046);for(let f of[1.62,3.04,3.91])n(_1,-109+2.1*u,f,-48.85+.28,.08,.055,3.34);e(Rn,-109+u*1.45,1.6,-48.85+1.38,.39,.095,.39),t(12878377,-109+u*1.45,1.73,-48.85+1.38,.21,.33,.21),t(Rn,-109+u*1.45,1.9,-48.85+1.38,.44,.1,.44),t(16767847,-109+u*1.45,2,-48.85+1.38,.09,.22,.09)}y1(r,-109,4.02,-48.85+1.98,4.84,1.27,u=>{u.fillStyle="#ffedcd",u.fillRect(0,0,4.84,1.27);for(let[f,m]of[["#db9527",0],["#fff2d8",.052],["#ae301c",.105],["#000",.2]]){u.beginPath(),u.moveTo(0,1.7);for(let d=0;d<=9;d++){let x=p=>.18+.93*((p-4.5)/4.5)**2+m;d?u.quadraticCurveTo((d-.5)*4.84/9,x(d-.5)-.27,d*4.84/9,x(d)):u.lineTo(0,x(0))}u.lineTo(4.84,1.7),u.closePath(),u.fillStyle=f,m===.2&&(u.globalCompositeOperation="destination-out"),u.fill()}}),t(7804470,-109,2.81,-48.85-.47,2.96,2.92,1.03);for(let u of[-1,1]){t(8789305,-109+u*.89,2.76,-48.85-.07,.85,2.82,.93,0,0,u*.29);for(let f=0;f<21;f++){let m=f/20,d=mi(m*pi/2);if(t(f%2?15644269:16767927,-109+u*(.41+.63*d),1.8+m*2.22,-48.85+.4,.078,.125,.076),f%3===0)for(let x=0;x<7;x++)t(16036223,-109+u*(.59+.67*d)+.076*mi(x*.9),1.8+m*2.13+.074*Ai(x*.9),-48.85+.36,.048,.047,.035)}}let a=new qn(.32,1.19,1.45,64,8),c=a.attributes.position;for(let u=0;u<c.count;u++){let f=Math.atan2(c.getX(u),c.getZ(u)),m=1+.085*mi(16*f);c.setXYZ(u,c.getX(u)*m,c.getY(u),c.getZ(u)*m*.79)}a.computeVertexNormals();let l=new Ye(a,new Si({color:15884312,roughness:.7}));l.position.set(-109,2.285,-48.85+.19),r.add(l);for(let u=0;u<44;u++)t(u%4?13530148:Rn,-109+1.16*Ai(u*.143),1.62,-48.85+.19+.89*mi(u*.143),.2,.11,.17);t(14636056,-109,2.97,-48.85+.06,.97,.9,.77);for(let u of[-1,1,0]){let p=function(g,_,b,S,E,v,y,M=0){t(g,f+_*mi(d)+S*Ai(d),x+b,m+S*mi(d)-_*Ai(d),E,v,y,0,d,M)},f=-109+u*.343,m=-48.85+(u?.045:.208),d=u*.92,x=u?3.39:3.46;p(Cc,0,0,0,.516,.65,.54),p(15777170,0,-.023,.257,.064,.113,.069);for(let g of[-1,1])p(3480089,g*.106,.034,.242,.082,.033,.035,g*.1),p(6959907,g*.11,.091,.235,.118,.019,.032,-g*.14),p(12792094,g*.032,-.119,.241,.08,.022,.032,g*.22),p(Rn,g*.246,-.119,.08,.064,.15,.078);p(sp,0,.126,.25,.035,.068,.023),e(Rn,f,x+.27,m,.512,.227,.512);for(let g=-3;g<=3;g++)p(Rn,g*.069,.399-.032*ia(g),.223-.017*ia(g),.123,.265,.14,g*-.14);p(sp,0,.36,.298,.083,.102,.045)}for(let u=-11;u<=11;u++)t(ia(u)>6?13113391:ia(u)>2?Cc:Rn,-109+.031*u,2.57+.0041*u*u,-48.85+.59-8e-4*u*u,.114,.151,.114);t(16482613,-109-.48,2.6,-48.85+.57,.31,.69,.29,0,0,-.23),t(Cc,-109-.537,2.986,-48.85+.636,.237,.271,.124);for(let u=-2;u<=2;u++)t(Cc,-109-.54+.046*u,3.104-.024*ia(u),-48.85+.64,.052,.224,.068,0,0,u*-.08);e(Rn,-109-.514,2.855,-48.85+.636,.247,.07,.243),e(13601089,-109,1.569,-48.85+1.76,.92,.074,.92);for(let u=0;u<27;u++)t([sp,Rn,16741925][u%3],-109+mi(u*2.4)*u*.014,1.72-u*.003,-48.85+1.76+Ai(u*2.4)*u*.014,.174,.11,.157);let h=new kr(16768942,11,7,1.7);return h.position.set(-109,3.52,-48.85+1.73),r.add(h),h}function M1({scene:n,box:e,cyl:t,ball:i,block:r,enamel:s}){let h=[];e(16775662,-20.5,.03,2,10.9,.14,11.8),r(16775662,-20.5,2.17,-3.45,10.8,4.34,.22);for(let x=-5;x<=5;x++)e(14141883,-20.5+x,.105,2,.019,.007,11),e(14141883,-20.5,.105,2+x,10.4,.007,.019);for(let x of[-1,1]){e(8482644,-20.5+x*5.09,2.56,2.7,.075,1.87,2.34),e(15389351,-20.5+x*5.04,2.56,2.7,.09,1.65,2.16);for(let p=-5;p<=5;p++)e(6376504,-20.5+x*4.985,2.56,2.7+p*.197,.034,1.68,.035);for(let p=-1;p<=1;p++)e(6376504,-20.5+x*4.96,2.56+p*.52,2.7,.031,.046,2.14);for(let p of[1.4,3.78])e(9664860,-20.5+x*5.09,p,2,.12,.08,10.88);r(16775662,-20.5+x*5.28,2.19,2,.26,4.38,11.04),e(10334120,-20.5+x*5.13,.78,2,.06,1.46,10.8),e(di,-20.5+x*5.423,.67,2,.036,1.36,11.1),e(di,-20.5+x*5.46,4.17,2,.29,.18,11.5);for(let p=-2;p<=2;p++)e(di,-20.5+x*5.42,2.16,2+p*2.07,.048,3.9,.11),i(di,-20.5+x*5.43,3,2+p*2.07+.76,.074,1.06,1.06),e(op,-20.5+x*5.47,1.86,2+p*2.07+.76,.054,.73,.39),x===1&&e(Rn,-20.5+p*1.95,2.76,-3.25,1.37,1.64,.12),x===1&&e(di,-20.5+p*1.95,2.76,-3.17,1.23,1.49,.12),x===1&&i(Cc,-20.5+p*1.95,2.79,-3.05,.89,.91,.19);e(3761742,-20.5+x*4.34,.114,3,1.38,.02,8.8);for(let p=0;p<14;p++)e(Rn,-20.5+x*4.34,.13,2-3.04+p*.627,1.28,.013,.025);e(16774619,-20.5+x*3.86,4.21,2,.21,.13,6.92)}for(let[x,p]of[[-5.4,-4.23],[-1.44,1.14],[2.94,5.4]]){let g=-20.5+(x+p)/2;r(16775662,g,2.24,7.5,p-x,4.48,.27),e(op,g,.7,7.5+.145,p-x,1.4,.055)}for(let[x,p,g]of[[-20.5-2.835,2.79,3.42],[-20.5+2.04,1.8,2.96]]){e(16775662,x,(4.5+g)/2,7.5,p,4.5-g,.28);for(let _ of[-1,1])e(di,x+_*p/2,g*.5,7.5+.1,.149,g,.36);e(di,x,g,7.5+.12,p+.38,.17,.42)}e(16775662,-20.5,5.35,2,10.88,2.22,11.32);for(let x of[4.33,5.2,6.45,6.73]){e(di,-20.5,x,2,11.32,.151,11.68);for(let p=-22;p<=22;p++)h.push([-20.5+p*.25,x+.04,7.88])}e(16775662,-20.5,4.79,7.5+.28,11.18,.75,.22),y1(n,-20.5,3.32,7.93,10.88,6.6,x=>{let p="#006337";x.lineWidth=.021,x.strokeStyle="#8c7b6847";for(let _=0;_<10;_++)for(let[b,S]of[[0,1.2],[4.1,6.49],[8.45,10.88]])x.strokeRect(b,2.42+_*.43,S-b,.43);x.fillStyle=p;for(let _ of[.46,4.52,6.18,9.01,10.42]){x.fillRect(_-.011,2.52,.022,2.67),x.fillRect(_-.011,.23,.022,1.07);for(let b=0;b<7;b++)x.beginPath(),x.ellipse(_+(b%2?.055:-.055),.26+b*.157,.089,.041,b%2?-.65:.65,0,2*pi),x.fill();for(let b=0;b<15;b++)x.beginPath(),x.ellipse(_+(b%2?.055:-.055),2.62+b*.176,.104,.055,b%2?-.7:.7,0,2*pi),x.fill()}for(let _=0;_<3;_++)for(let b=0;b<26;b++)for(let S=0;S<4;S++)x.beginPath(),x.arc(.132+b*.414+(_%2?.17:0)+.056*mi(S*pi/2),1.616+_*.21+.056*Ai(S*pi/2),.058,0,2*pi),x.fill();function g(_,b,S,E,v){x.fillStyle=v,x.beginPath(),x.moveTo(_-S,b),x.lineTo(_-S,b-.48*E),x.quadraticCurveTo(_-S,b-.78*E,_,b-E),x.quadraticCurveTo(_+S,b-.78*E,_+S,b-.48*E),x.lineTo(_+S,b),x.fill()}g(2.602,3.17,1.54,.76,p),g(2.602,3.11,1.36,.56,"#596965");for(let _=0;_<4;_++)for(let b=-9+_*2;b<=9-_*2;b++)x.fillStyle="#f7eed5",x.fillRect(2.58+b*.12,3.02-_*.097,.05,.05);for(let _ of[5.32,9.72])g(_,4.87,.362,1.31,p),g(_,4.8,.258,1.1,"#264838");for(let _ of[1.29,3.06,7.77,9.45])g(_,1.32,.47,1,p),g(_,1.3,.36,.86,"#053d28"),x.fillStyle="#ffebb6",x.textAlign="center",x.font=".35px serif",x.fillText("\u0627\u0644\u0644\u0647",_,1.14,.53);x.fillStyle="#063329",x.fillRect(4.7,.34,1.42,.99),x.fillStyle="#278363";for(let _=0;_<8;_++)x.fillRect(4.7,.37+_*.125,1.42,.041);for(let _=0;_<15;_++)x.fillRect(4.7+_*.097,.35,.027,.99)}),s(-20.5-2.83,4.065,7.975,4.07,.46,ap,"#fff5ca","#036341"),t(6714218,-20.5-4.99,3.1,.45,1.21,.092,1.21,0,0,pi/2);for(let x=0;x<3;x++){let p=x*pi*2/3;i(14342347,-20.5-4.92,3.1+.29*mi(p),.45+.29*Ai(p),.12,.57,.24,p)}for(let x=-4;x<=4;x++)e(2503726,-20.5-4.83,3.1,.45+x*.118,.037,1.17*Math.sqrt(1-(x/5)**2),.029);for(let x of[-5.35,-4.37,-1.28,1.02,3.1,5.35])for(let p=0;p<17;p++)h.push([-20.5+x,.27+p*.25,7.955]);for(let x of[-1,1]){let p=-20.5+x*5.01;e(16775662,p,6.14,7.42,.7,2.06,.75);for(let g of[-1,1])t(16775662,p+g*.248,7.49,7.56,.156,1.2,.156);for(let g of[6.89,7.07,7.93])e(di,p,g,7.43,.79,.12,.79);i(di,p,8.19,7.43,.68,.64,.68),t(Rn,p,8.58,7.43,.058,.41,.058),h.push([p,8.81,7.43]),t(6502185,-20.5+x*3.91,8.45,2,.052,4.16,.052);for(let g=0;g<16;g++)e(x>0?di:12328252,-20.5+x*(3.93+.105*g),9.96-.021*g,2+.15*Ai(g*.42),.115,1.06,.082)}let u=new Yn(3.65,128,22,0,2*pi,0,pi/2),f=[];for(let x=0;x<u.attributes.position.count;x++){let p=u.attributes.uv.getX(x);f.push(...new Ge(Math.abs(p*16-Math.round(p*16))<.126?di:16775662).toArray())}u.setAttribute("color",new rt(f,3));let m=new Ye(u,new bi({vertexColors:!0}));m.position.set(-20.5,6.76,2),n.add(m);for(let x=0;x<16;x++)for(let p=0;p<16;p++){let g=x*pi/8,_=p*pi/32;h.push([-20.5+3.69*mi(g)*mi(_),6.76+3.69*Ai(_),2+3.69*Ai(g)*mi(_)])}t(Rn,-20.5,10.85,2,.103,1.6,.103);for(let x=0;x<4;x++)i(Rn,-20.5,10.41+x*.294,2,.53-x*.104,.36,.53-x*.104);for(let x=-12;x<=12;x++){let p=.16-ia(x)*.011;i(Rn,-20.5+.387*Ai(x*.189),11.84-.41*mi(x*.189),2,p,p,p)}Gb(n,h);for(let x=0;x<3;x++)for(let p=0;p<31;p++){let g=p/30;e([13776462,2123950,13167863][(p+x)%3],-20.5+4.5+g*2,5.45-.97*Ai(pi*g)+.1*x,7.72+g*10,.052,.337,.31,0,0,.17)}r(di,-20.5+4.48,.55,4.51,.81,.94,.7),e(op,-20.5+4.48,1.025,4.51,.56,.02,.08),s(-20.5+4.48,.67,4.876,.66,.18,"\u0926\u093E\u0928 \u092A\u0947\u091F\u0940","#ffffff","#12563c");let d=x=>(p,g,_,...b)=>x(p,g,_-.9,...b);return{dx:-20.5,altar:.82,box:d(e),cyl:d(t),ball:d(i),block:d(r),enamel:(x,p,...g)=>s(x,p-.9,...g)}}var pi,Ai,mi,ia,Rn,Cc,sp,di,op,_1,ap,cp=yt(()=>{Cn();({PI:pi,sin:Ai,cos:mi,abs:ia}=Math),Rn=16759876,Cc=16774363,sp=12007457,di=27719,op=213805,_1=12831174,ap="Sayed Baba Dargah"});function T1({scene:n,box:e,cyl:t,ball:i,obj:r,solid:s,trees:o,tree:a,wallMaps:c}){let m=843,d=()=>(m=m*16807%2147483647)/2147483647;function x(T,w,L,D,U,z,F,R="stone"){e(T,w,L,D,U,z,F),s.push([w,D,U/2,F/2,R])}function p(T,w,L,D,U=t){let z=new V(...L).sub(new V(...w)),F=new An().setFromQuaternion(new Hn().setFromUnitVectors(new V(0,1,0),z.clone().normalize()));U(T,(w[0]+L[0])/2,(w[1]+L[1])/2,(w[2]+L[2])/2,D,z.length()+.012,D,F.x,F.y,F.z)}function g(T,w,L,D,U,z,F=!1,R=0,O=1){let B=document.createElement("canvas");B.width=1024,B.height=512;let A=B.getContext("2d");z(A);let I=new sn(B);I.colorSpace=Nt,I.anisotropy=4,I.wrapT=nr,I.repeat.y=O;let H=new Ye(new Yt(D,U),new Un({map:I}));return H.position.set(T,w,L),H.rotation.order="YXZ",H.rotation.x=F?-mr/2:0,H.rotation.y=R,H.receiveShadow=!0,n.add(H),H.material}e(6722878,65,.018,7,48,.061,39),e(4558911,111,.022,-1,35,.062,18);for(let[T,w,L,D,U]of[[65,7,48,38,.24],[111,-1,35,18,.48]]){let z=[],F=[];for(let B=0;B<7100;B++){let A=T+L*(d()-.5),I=w+D*(d()-.5),H=.04+d()*U;if(T===65&&(A<56&&A>46||I<9&&I>2&&A>52&&A<84)||T===111&&A>101&&A<109)continue;let q=new Ge([5209138,6786617,7707964,4953140][B%4]);for(let se=0;se<3;se++){let Y=d()*mr*2,oe=.105*Zs(Y),ge=.105*Wi(Y);z.push(A-oe,.048,I-ge,A+oe,.048,I+ge,A+ge,.048+H,I-oe),F.push(...q.toArray(),...q.toArray(),...q.clone().multiplyScalar(1.73).toArray())}}let R=new Ft;R.setAttribute("position",new rt(z,3)),R.setAttribute("color",new rt(F,3)),R.computeVertexNormals();let O=new Ye(R,new Un({vertexColors:!0,side:ln}));n.add(O),O.userData.grass=[T,w]}let _=T=>g(0,-2,0,1,1,w=>{if(w.fillStyle=T?"#b0916b":"#897762",w.fillRect(0,0,1024,512),!T)for(let L=0;L<9;L++)for(let D=-1;D<9;D++)w.fillStyle=["#bcaa96","#cab197","#c3ae99","#c9bba8"][Math.floor(d()*4)],w.fillRect(D*128+64*(L%2),L*57,124,54);for(let L=0;L<24e3;L++)w.fillStyle=d()>.5?"#30150518":"#fff6c52b",w.fillRect(d()*1024,d()*512,d()*6,d()*3);if(T)for(let L of[215,790])for(let D=0;D<31;D++)w.fillStyle="#64482d13",w.fillRect(L+30*Zs(D),D*17,73,16)},!0),b=[_(!1),_(!0)];for(let[T,w]of Rc.entries()){let L=T===0?4.6:T===1?4.2:3.84;for(let D=2;D<w.length;D+=2){let[U,z,F,R]=w.slice(D-2,D+2),O=b1(U-F,z-R),B=Math.atan2(F-U,R-z),A=new Yt(L,O+1.64),I=A.attributes.uv;for(let q=0;q<4;q++)I.setY(q,I.getY(q)*(O+1.64)/2.7);let H=new Ye(A,b[+(T>2||T===2&&D>=20)]);if(H.rotation.order="YXZ",H.rotation.x=-mr/2,H.rotation.y=B,H.position.set((U+F)/2,.081+3e-4*(D+2*T),(z+R)/2),H.receiveShadow=!0,n.add(H),T>2||T===2&&D>=20)for(let q=0;q<O/5;q++){let se=d(),Y=(d()-.5)*2.45;t(9207398,U+se*(F-U)+Y*Zs(B),.099,z+se*(R-z)-Y*Wi(B),.58+d()*.56,.012,1.32,0,B)}}}let S=60,E=1;s.push([S,E,1.58,1.56,"wood"]),t(6439986,S,2.88,E,2.48,5.76,2.49);for(let T=0;T<17;T++){let w=T*2.4,L=Wi(w),D=Zs(w),U=6+d()*2,z=6+d()*5,F=(R,O)=>[S+L*R,O,E+D*R];p(6703154,F(3.6,-.1),F(1.12,1.35),.56),p(T%3?7623480:5388582,F(1.21,.74),F(.86,4.37),.71),p(6505520,F(.59,3.82),F(3.67,U),1.07),p(5979177,F(3.5,U),F(z,U+1.47),.53),p(7031347,F(z*.6,U+.35),F(z*.6,U+3),.34);for(let R=0;R<5;R++){let[O,B,A]=F(z*.59+d()*z*.34,U+d()*1.7);i([2711347,3761705,5340465,3102247,5539634][R],O,B+2,A,5.84,4.8,5.63,d(),w,d())}for(let R=0;R<5;R++){let O=2.91+d()*(z-3),B=U+1.36*(O-3)/(z-3),A=d()*5.46+.37;p(R%2?7358514:5522213,F(O,B+.2),F(O+.16,B-A),.032+d()*.045)}}o.push([S,E,12.6,"crown"]);for(let[T,w]of[[63,4],[57,-2],[65,-1],[58,3]]){for(let L=0;L<5;L++)p(6440249,[T+.26*Zs(L*2),0,w+.26*Wi(L*2)],[T,7.5,w],.176);s.push([T,w,.29,.29,"wood"])}for(let[T,w]of[[44,4],[44,11],[45,-12],[77,1],[79,-6],[113,-25],[123,-23],[83,-38],[78,-51],[48,-42],[-16,22],[-24,23]])a(T,w);x(16773082,77,1.87,11,4.68,3.74,4.68),e(1475681,77,3.81,11,4.92,.17,4.92);for(let T=0;T<4;T++)for(let w=0;w<10-T*2;w++)e(6769977,75.3+.37*(T+w),2.96-.29*T,13.36,.16,.15,.04),e(6769977,74.64,2.96-.29*T,9.3+.37*(T+w),.04,.15,.16);function v(T,w,L,D,U,z){x(12166800,T,U/2,w,L,U,D),e(7956824,T,U-.35,w,L+.24,.34,D+.24);let F=new ar(.7071,z,4);F.rotateY(mr/4);let R=new Ye(F,new Un({color:7027755}));R.scale.set(L+.8,1,D+.8),R.position.set(T,U+z/2,w),R.castShadow=!0,n.add(R);for(let O of[-1,1])for(let B=-9;B<=9;B++){let A=B/9,I=[7684147,9786429,11954505,7881009][Math.floor(d()*4)];p(I,[T,U+z,w],[T+A*(L/2+.4),U,w+O*(D/2+.4)],.116),p(I,[T,U+z,w],[T+O*(L/2+.4),U,w+A*(D/2+.4)],.117)}t(3228998,T,U+z+.18,w,.14,.64,.14),e(4207665,T,1.3,w+D/2,1.47,2.62,.133);for(let O of[-1,1])e(5259574,T+O*L*.33,U-.96,w+D/2,.45,.26,.095)}v(72,-30,7.26,6.4,5.73,2.01),v(78,-28,2.82,3.32,2.93,.95),x(11245949,72,1.02,-25.92,13,2.04,.37);for(let T=0;T<100;T++){let w=66+d()*14,L=-25.65+d()*1.29;i(T%2?4555069:6132025,w,.65+d()*.6,L,.67,1.86,.1,d()-.5,d(),d()*1.7-.85)}x(16773082,108.65,1.27,-18,23.8,2.54,.25),e(1475681,108.65,2.59,-18,24,.13,.41),g(108.65,1.36,-17.86,23.74,2.1,T=>{T.scale(1,5.3);for(let w=0;w<10;w++){let L=w*102.4;if(T.fillStyle=w<5?"#ebcf78":"#e9ddbb",T.fillRect(L,0,101,99),w<5){T.strokeStyle=["#984e32","#325836","#24484d","#4b2825","#283c56"][w],T.lineCap="round",T.lineWidth=6,T.beginPath(),T.arc(L+51,23,7,0,2*mr),T.stroke();for(let D of[-1,1])T.beginPath(),T.moveTo(L+51,32),T.lineTo(L+51+24*D,47-w*6),T.lineTo(L+51+34*D,18+7*w),T.stroke(),T.beginPath(),T.moveTo(L+51,32),T.lineTo(L+51,60),T.lineTo(L+51+28*D,80),T.lineTo(L+51+13*D,80),T.stroke()}else{T.fillStyle="#40718f",T.fillRect(L+8,19,87,66),T.fillStyle="#f3de9a",T.font="bold 11px sans-serif",T.fillText(["\u0938\u094D\u0935\u091A\u094D\u091B \u0917\u093E\u0901\u0935","\u0936\u093F\u0915\u094D\u0937\u093E","\u0938\u094D\u0935\u093E\u0938\u094D\u0925\u094D\u092F","\u091C\u0932 \u092C\u091A\u093E\u0913","\u0939\u0930\u093F\u092F\u093E\u0932\u0940"][w-5],L+20,37,66);for(let D=0;D<4;D++)T.fillRect(L+18,46+D*8,51+d()*16,2)}}});for(let T=0;T<=10;T++)e(16773082,96.8+2.37*T,1.28,-17.84,.093,2.51,.11);x(16773082,102,2.16,-25,13,4.32,7.4),e(1475681,102,4.32,-25,13.5,.17,8),e(10107697,102,.36,-21.19,13,.72,.29);for(let T=-2;T<=2;T++)e(3166824,102+T*2.4,2.01,-21.2,1.23,2.08,.21),e(3228998,102+T*2.4,3.71,-21.2,.71,.39,.21);x(14795418,84,3.38,-22,10.3,6.76,6.48);for(let T of[3.51,6.87])for(let w=0;w<3;w++)e(12031860,84,T+w*.134,-20.95,10.9+.17*w,.14,8.75+.24*w);for(let T=0;T<4;T++){x(13545094,79.45+T*3.05,1.71,-16.98,.33,3.44,.38),e(3228998,80.1+T*2.56,5.18,-18.73,1.03,1,.18);for(let w=-2;w<=2;w++)e(12818793,80.1+T*2.56+w*.189,5.18,-18.62,.04,1,.04)}x(15984338,86.2,1.87,-5,7.45,3.74,6),e(11358535,86.2,.42,-8.04,7.48,.84,.12),e(3228998,86.2,1.56,-8.14,2.15,3.12,.2);for(let T=0;T<11;T++)e(12159567,85.2+T*.2,1.56,-8.27,.035,2.97,.04);for(let T=0;T<5;T++)e(3228998,82.64+1.78*T,4.35,-7.93,.21,1.27,.22);for(let T of[4,4.43,4.86])e(3228998,86.2,T,-7.93,7.26,.068,.065);let y=new Ye(new Sn(.42,1.95,7.84),new Un({map:c[0]}));y.position.set(90.2,.95,-4.5),y.castShadow=!0,n.add(y),s.push([90.2,-4.5,.21,3.92]);let M=[[52,22],[47,-4],[59,-17.5],[76,-12.6],[90,-15],[95,-32],[93,-49],[85,-69],[78,-86]];for(let T=0;T<M.length;T++){let[w,L]=M[T];x(9010543,w,3.65,L,.2,7.3,.2),e(3228998,w,6.73,L,2,.11,.1);for(let D of[-.86,0,.86]){if(t(3228998,w+D,6.89,L,.12,.37,.12),!T)continue;let[U,z]=M[T-1],F=R=>[U+D+(w-U)*R,7.04-Wi(R*mr)*.74,z+(L-z)*R];for(let R=0;R<7;R++)p(3228998,F(R/7),F((R+1)/7),.034,e)}}for(let[T,w]of[[80,-16.3],[95.7,-16.25]]){x(3228998,T,4,w,.127,8,.127),T===80&&e(3302028,T,7.9,w,1.68,.11,1.16,.45);for(let L=0;L<4;L++){let D=L*mr/2;e(16774606,T+.41*Wi(D),7.72,w+.41*Zs(D),.57,.44,.16,.55,D)}}x(16773082,109,2.34,-55,15.4,4.68,7);for(let T=-1;T<=1;T++){let w=109+T*4.91;e(8623261,w,1.93,-51.45,3.69,3.74,.16);for(let L=0;L<24;L++)e(5400953,w,.16+L*.151,-51.35,3.68,.035,.02)}for(let T of[-58.4,-55,-51.6]){p(3228998,[101,4.7,T],[117,4.7,T],.105);for(let w=-8;w<8;w++){let L=D=>4.86+1.7*(1-S1(D)/8);p(3228998,[109+w,L(w),T],[110+w,L(w+1),T],.111),p(3228998,[109+w,L(w),T],[109+w,4.67,T],.059),p(3228998,[109+w,4.67,T],[110+w,L(w+1),T],.06)}}for(let T of[99,118])x(15263451,T,1.3,-49.35,2.61,2.6,2.66),e(8424330,T,2.66,-49.35,2.84,.14,2.93),e(3228998,T,1.09,-48,.91,2.19,.16);x(2514569,96,1.21,-54,1.76,2.42,1.62);for(let T=0;T<9;T++)e(1457237,95.25+.18*T,1.57,-53.1,.11,1.31,.31);x(10309942,120,2,-62,7.6,4,6),e(4995885,120,1.61,-58.94,5.8,3.19,.12);for(let T=0;T<12;T++)i(9470324,113+d()*4,.07,-49+d()*2,1.9,1.2,1.6);for(let T of[-1,1])for(let w of[-1,1])p(3228998,[126+T*3,0,-64+w*3],[126+.43*T,21,-64+.43*w],.21);for(let T=0;T<10;T++){let w=3-.24*T;for(let L of[-1,1])p(3228998,[126-w,2*T,-64+L*w],[126+w-.23,2*T+2,-64+L*(w-.24)],.087)}for(let T of[13,16,19])e(3228998,126,T,-64,8,.19,.18);for(let T=-4;T<=4;T++){if(!T)continue;let w=66+T*2.58;x(16773082,w,1,-90.18,2.58,2,.22),e(16773082,w+1.16,1.44,-90.18,.34,2.88,.35),e(1475681,w,2.37,-90.18,2.58,.065,.12);for(let L=0;L<17;L++)e(8304544,w-1.23+L*.15,2.16,-90.18,.037,.43,.04)}for(let[T,w]of[[57,-94],[60,-98],[72,-94],[75,-97],[78,-9]]){let L=10+3*d();x(9135948,T,L/2,w,.42,L,.42,"wood");for(let D=0;D<24;D++)t(11569763,T,.44+D*L/24,w,.52,.057,.52);for(let D=0;D<14;D++){let U=D*2.4;for(let z=0;z<9;z++){let F=.34*z;i(D%2?4220213:6455607,T+Wi(U)*F,L+1.32*Wi(z*.45)+D%3*.37,w+Zs(U)*F,.47,.26,.93,.32*z-1.16,U)}}}return Vb(n,x,e,t,g)}function Vb(n,e,t,i,r){t(4339777,105,.028,15,21,.088,18),e(1581621,105,4.47,6.8,14.22,8.82,.6);for(let f of[-1,1]){let m=105+f*8.4;e(1581621,m,2.5,7.5,2.13,5,1.7);for(let d=0;d<3;d++)i(5330545,m,.91+1.53*d,8.4,1.37,.18,1.37,mr/2),i(2169905,m,.91+1.53*d,8.52,1.14,.18,1.14,mr/2),i(10965878,m,.91+1.53*d,8.62,.43,.12,.43,mr/2);for(let d of[6,21]){e(3815498,m,4.68,d,.22,9.36,.24),t(1581621,105,9.32,d,17.38,.21,.29);for(let x=0;x<15;x++)t([16758118,8908028,15952507][x%3],97.3+x*1.1,9.02,d,.4,.54,.39,.5)}}let o="Party Square";function a(f){f.fillStyle="#131435",f.fillRect(0,0,1024,512);for(let m=0;m<120;m++){let d=m/120;f.fillStyle="hsl("+(317+86*d)+",86%,65%)",f.fillRect(512-Math.sqrt(1-(2*d-1)**2)*144,56+m*2.4,Math.sqrt(1-(2*d-1)**2)*288,m>82?1.3:3)}for(let m=0;m<58;m++){let d=41+36*Wi(m*.31)+27*Wi(m*.71);f.fillStyle=m%2?"#4cbad7":"#a77ae6",f.fillRect(m*18,452-d,11,d+60)}f.fillStyle="#fff6d5",f.textAlign="center",f.font="bold 34px sans-serif",f.fillText("K I R I H A R A P U R",512,200),f.font="italic 900 108px sans-serif",f.fillText(o,512,313,928),f.font="bold 26px sans-serif",f.fillText(o==="Party Square"?"TOWN RADIO    /    VIDEO":"\u266B     ON AIR    \u2022    TOWN RADIO",512,375)}let c=r(105,4.66,7.13,13.67,7.68,a);c.emissiveMap=c.map,c.emissive.setHex(16777215);let l=new Xn(new Sn(1.44,.026,1.44),new Ot,88);for(let f=0;f<88;f++)l.setMatrixAt(f,new ut().makeTranslation(97.5+f%11*1.5,.1,10+1.5*Math.floor(f/11)));n.add(l);let h=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,u=-1;return(f,m,d,x)=>{let p=x||"Party Square";if(o!==p&&(o=p,a(c.map.image.getContext("2d")),c.map.needsUpdate=!0),h&&(f=0),!(b1(m-105,d-12)>55||Math.floor(f*4)===u)){u=Math.floor(f*4);for(let g=0;g<88;g++)l.setColorAt(g,new Ge().setHSL((.6+.061*(g%11)+f*.067)%1,.75,.22+.082*Wi(f*2+g*.91)));l.instanceColor.needsUpdate=!0}}}var mr,Wi,Zs,S1,b1,Rc,Pc,Ic,lp=yt(()=>{Cn();cp();({PI:mr,sin:Wi,cos:Zs,abs:S1,hypot:b1}=Math),Rc=[[0,13,-14,13,-30,12],[-20,13,-20,30],[54,30,54,17,54,9,53,5,51,1,49,-6,50,-11,55,-15,64,-16,77,-15,90,-12,112,-13,123,-18],[53,6,74,6,83,2,90,-12],[82,32,96,24,105,19,106,6,104,-12],[92,-12,93,-33,96,-47,94,-60,89,-70,77,-80,74,-86],[91,-45,110,-45,122,-47],[49,-6,45,-23,40,-31,27,-32],[64,-16,65,-22,70,-24]],Pc=[[ap,-23.76,16,.075,2.93,-20.5,2,"dome","Beside Warsu\u2019s home"],["Party Square",105,21,0,2,105,9,"film","Town radio and YouTube stage"],["Mural Lane",92,-7,.49,1,99,-19,"school","Painted walls and village houses"],["Old Tile House",69,-18,.15,1.85,72,-30,"home","Follow the brick path"],["Pump House",106,-42,.12,1.42,109,-55,"hall","Sheds beside the fields"]],Ic=(n,e)=>S1(n-105)<11&&e>=7&&e<25});function sa(n,e){let t=new Ye(Hb,e);return t.castShadow=!0,n.add(t),t}function Au(n,e,t,i){let r=t.clone().sub(e);n.position.copy(e).lerp(t,.5),n.scale.set(i,r.length()+.055,i),n.quaternion.setFromUnitVectors(Wb,r.normalize())}function Eu(n,e){if(!(!n.restLegs&&!e)){n.restLegs||(n.restLegs=[0,2].map(t=>{let[i,,r]=n.limbs[t].children;return[sa(n,i.material),sa(n,i.material),sa(n,r.material)]}));for(let t=0;t<2;t++){let i=t*2-1,[r,s,o]=n.restLegs[t];if(r.visible=s.visible=o.visible=e>0,n.limbs[2*t+1].rotation.z=.12*i*e,n.riding||(n.limbs[t*2].visible=e===0,!e))continue;let a=new ra(i*.14,.85,0),c=new ra(i*(.14-.264*e),.148+.67*e,-e*(.395+.145*t)),l=a.distanceTo(c),h=Math.sqrt(Math.max(0,.376*.376-.25*l*l)),u=new ra(i*(.12+1.2*e),.45*e,-1+e*.92),f=c.clone().sub(a).normalize();u.addScaledVector(f,-u.dot(f)).normalize();let m=a.clone().lerp(c,.5).addScaledVector(u,h);Au(r,a,m,.208),Au(s,m,c,.178),o.position.copy(c),o.position.z-=.061,o.scale.set(.206,.127,.316),o.rotation.y=i*1.29*e,n.limbs[2*t+1].rotation.x=.44*e}}}function w1(n,e){if(!n.bentArm&&e<0)return;let t=n.limbs[3];n.bentArm||(n.bentArm=[sa(n,t.children[0].material),sa(n,t.children[2].material),sa(n,t.children[2].material)]);let[i,r,s]=n.bentArm;if(t.visible=e<0,i.visible=r.visible=s.visible=e>=0,e<0)return;let o=new ra(.344,1.39,0),a=new ra(.338-.176*e,1.027+.438*e,-.434+.075*e),c=new ra(.416+.024*e,1.086+.064*e,-.124-.121*e);Au(i,o,c,.183),Au(r,c,a,.141),s.position.copy(a),s.scale.set(.17,.166,.174)}function A1({snacks:n,closest:e,use:t,stalls:i}){let r=h=>document.getElementById(h),s=r("picnic"),o=r("packSnack"),a=[1,1,1,1,1],c=[];for(let[h,u]of i.entries()){let f=document.createElement("button");f.innerHTML='<svg aria-hidden="true" viewBox="0 0 64 64">'+Xb[h]+"</svg><span>"+u.name+"</span>";let m=document.createElement("b");f.append(m),c.push({b:f,count:m}),r("snackItems").append(f),f.onclick=()=>{if(a[h]){if(!t(h)){r("bagInfo").textContent="Finish the last bite first.";return}a[h]--,s.close()}}}function l(){c.forEach(({b:u,count:f},m)=>{u.disabled=!a[m],f.textContent="\xD7 "+a[m]});let h=e();o.hidden=h<0,h>=0&&(o.textContent="Pack "+i[h].name+(h===0?" \xB7 \u20B95":"")),r("bagInfo").textContent=h>=0?"Eat now or pack some for later.":"Pick a snack. Refill at food stalls."}return o.onclick=()=>{let h=e();if(!(h<0)){if(!n.pay(h)){r("bagInfo").textContent="Collect a mango to earn \u20B95.";return}a[h]++,l(),r("bagInfo").textContent=i[h].name+" packed \xB7 \u20B9"+n.balance()+" left"}},r("bagClose").onclick=()=>s.close(),{panel:s,addMango(){a[4]++},open(){l(),s.showModal()}}}var Hb,Wb,ra,Xb,hp=yt(()=>{Cn();Ac();Hb=new fr(1,1,1,2,.17),Wb=new V(0,1,0),ra=V;Xb=['<path fill="#509346" d="M12 26C-3 1 30 2 32 18C42 0 70 10 53 30L31 55Z"/><path d="M32 47L16 18M32 47L47 18M32 46V19" stroke="#a6d163" stroke-width="3"/><circle cx="32" cy="21" r="6" fill="#da3c2c"/>','<path fill="#bc562e" d="M13 23H51L44 53H20Z"/><ellipse cx="32" cy="24" rx="20" ry="6" fill="#eb9460"/><ellipse cx="32" cy="25" rx="16" ry="4" fill="#773419"/><path d="M27 16C17 7 29 9 24 3M38 16C29 9 41 10 36 4" stroke="#966235" fill="none" stroke-width="2"/>','<path fill="#c7712b" d="M6 46L31 7L58 42L53 51L13 54Z"/><path fill="#f1ab40" d="M6 46L31 7L38 42L12 49Z"/><path fill="#fbc966" d="M32 10L58 42H38Z"/><path d="M33 13L39 43L13 49" stroke="#fff3b5" stroke-width="2" fill="none"/>','<path stroke="#ed701c" stroke-width="7" fill="none" d="M15 52C-9 14 38 -4 49 18S55 57 28 53S8 12 30 17S53 47 29 44S21 23 32 26S41 35 29 36"/>','<path fill="#f6a01c" d="M22 18C35 0 64 22 48 45C39 60 15 57 8 46Q17 41 22 18"/><path fill="#58843a" d="M37 15Q38 0 57 7Q54 20 37 15"/><path fill="#ffdd50" d="M14 45Q22 41 25 22Q33 8 42 23Q40 47 14 45"/>']});function It(n,e,t,i,r){n.beginPath(),n.arc(e,t,i,0,Yb),n.fillStyle=r,n.fill()}function Js(n,e,t,i){n.beginPath(),n.moveTo(e[0],e[1]);for(let r=2;r<e.length;r+=2)n.lineTo(e[r],e[r+1]);n.strokeStyle=t,n.lineWidth=i,n.stroke()}function Qt(n,e,t,i,r,s){n.fillStyle=s,n.fillRect(e,t,i,r)}function Ru(n,e,t,i,r,s){n.font="bold "+s+"px Arial, sans-serif",n.textBaseline="middle",n.textAlign="center",n.fillStyle=r,n.fillText(i,e,t)}function jb(n,{roads:e,trees:t,solid:i}){let r=3791,s=()=>(r=r*16807%2147483647)/2147483647;Qt(n,-420,-350,840,700,"#a9b979");for(let a=-10;a<=10;a++)for(let c=-14;c<=14;c++){let l=c*24-12,h=a*24-12,u=["#b5c980","#a3be76","#c7ca7b","#98b871","#cbcd8e","#b0c880","#d9c57b"][Math.floor(s()*7)];Qt(n,l,h,23.6,23.6,u);let f=s()<.54;for(let m=1;m<24;m+=1.32)Qt(n,l+(f?m:0),h+(f?0:m),f?.33:23.45,f?23.45:.33,"#fff9c424");s()>.5&&Qt(n,l+9,h,.38,23.5,"#85893943")}for(let a=0;a<1250;a++){let c=s()*350-175,l=s()*308-154;Js(n,[c,l,c+.77,l-.62],"#edf4aa57",.32)}Qt(n,-45,-51,87,100,"#c9ca89");for(let a=0;a<220;a++)It(n,s()*87-45,s()*100-51,s()*.53,"#828b503d");Qt(n,-96,-228,18,456,"#f5d89a"),Qt(n,-95,-228,16,456,"#489b9e"),Qt(n,-93.7,-228,13.4,456,"#61b5b9");for(let a=0;a<200;a++)Qt(n,-94+14*s(),s()*328-164,.19,1+s()*5,"#c7f2dc77");n.save(),n.translate(-87,19),n.rotate(-fp/2),Ru(n,0,0,"R I V E R","#e2fff8",3.4),n.restore(),It(n,50,-65,16.9,"#eee2b5"),It(n,50,-65,15.5,"#65afb0");for(let a=0;a<32;a++)Qt(n,41+s()*15,-74+s()*18,2,.3,"#def0d766");Qt(n,41,-12,48,39,"#80b868"),Qt(n,94,-10,35,18,"#6ca054"),Qt(n,95,6,20,18,"#655486");for(let a of Rc)Js(n,a,"#f4dbac",3.8);It(n,60,1,9,"#356440"),It(n,59,0,7,"#4b8f4c"),It(n,58,-1,4,"#7eb45e"),It(n,17,16,5,"#bd7956"),It(n,17,16,4.1,"#e9b782"),n.lineCap="round",n.lineJoin="round";for(let[a,c]of[[7.64,"#a18c5d"],[6.81,"#f7dfaa"],[4.12,"#fff0c9"]])e.forEach(l=>Js(n,l,c,a));Qt(n,-97,-36.1,20,8.2,"#755f48");for(let a=0;a<19;a++)Qt(n,a-96.7,-35.46,.83,7,"#d1a775");function o(a,c,l,h,u){Qt(n,a-l/2+1,c-h/2+1,l,h,"#624d4160"),Qt(n,a-l/2,c-h/2,l,h,"#fff1c9"),Qt(n,a-l/2+.5,c-h/2+.5,l-1,h-1,u),Qt(n,a-l/2+.5,c,l-1,h/2-.5,"#672f2044"),Js(n,[a-l/2+.42,c,a+l/2-.42,c],"#ffebc8aa",.37)}for(let[a,c,l,h]of i)l>=2.7&&h>=2.7&&l<12&&h<9&&o(a,c,l*2,h*2,s()>.6?"#bf6748":"#d9985a");for(let a of[6,97])o(-9,a,8,8,"#c5704e");o(-65,-50,24,8,"#318076"),o(-73,-43,5.5,11,"#318076"),o(-20.5,2,10.8,11,"#009057"),It(n,-20.5,2,3.7,"#e6f2ce"),o(-109,-47,15.4,12,"#e46230"),It(n,-109,-47,4.35,"#ce5129"),It(n,-109.7,-47.7,3.6,"#ffa844"),o(0,-44,16,10,"#506778"),Qt(n,-7.8,-40,15.6,1.35,"#c85047");for(let[a,c]of[[-6,-28],[6,-28],[-26,-37]])o(a,c,4.8,2.8,"#d75d3c");o(60,46,20,3,"#a06843");for(let[a,c,l]of t){if($s(a-50,c+65)<17)continue;let h=Math.abs(a)>48||Math.abs(c)>57,u=l*(h?.32:.394);if(h)for(let f=0;f<3;f++){let m=a+s()*6-3,d=c+s()*6-3;It(n,m,d,1.37,"#6d9050"),It(n,m-.28,d-.5,.96,"#8eaa58")}It(n,a+.8,c+1,u*1.06,"#4262356e"),It(n,a,c,u,"#39714d"),It(n,a-.39,c-.57,u*.87,"#528852"),It(n,a-.43,c-.73,u*.67,"#7caa5d")}for(let a=0;a<27;a++){let c=-74+a*.81;It(n,c,-38+.43*Cu(a*.73),.66,a%3?"#d76c36":"#e7b648")}for(let a=0;a<18;a++){let c=.68+a*.18;It(n,50+16.32*Cu(c),-65+16.32*up(c),.85,"#8da357"),It(n,50+15.8*Cu(c),-65+16.1*up(c),.43,"#9fc664")}for(let a=0;a<5;a++)Qt(n,-6+a*2.92,-47,.36,6,"#bde5db");for(let a of[1,-1])Qt(n,9*a-2,-11,4,1,"#fae5b6"),It(n,-64+5*a,-43,1.62,"#50724a")}function C1({roads:n,trees:e,solid:t,entries:i,state:r}){let s=B=>document.getElementById(B),o=s("places"),a=s("atlas"),c=a.getContext("2d"),l=s("landmark"),h=s("goPlace"),u=s("placeLabel"),f=s("placeInfo"),m=-1,d=-12,x=-1,p=1,g,_,b,S=[],E=!1,v=E1.map(([B,A,I,H],q)=>{let se=q>0&&q<5?"#a74325":q===0||q===9?"#245c82":q>=10&&q<12||q===16?"#87466b":q===5||q===7?"#136658":"#244741",Y=document.createElement("option");return Y.value=q,Y.textContent=i[q].name,l.append(Y),{x:B,z:A,i:q,color:se,glyph:I,info:H,icon:typeof Path2D>"u"?null:new Path2D(qb[I])}}),y=(B,A)=>[(B-d)*p+g/2,(A-x)*p+_/2];function M(){if(!g||!_)return;let B=g<650||_<390,A=B?12.8:16,I=r(),[H,q]=y(I.x,I.z),se=gr(H,14,g-14),Y=gr(q,14,_-14);c.save(),c.translate(g/2,_/2),c.scale(p,p),c.translate(-d,-x),jb(c,{roads:n,trees:e,solid:t}),c.restore();let oe=[[H-16,q-16,32,32],[g-58,_-157,58,157],[8,6,38,48],[10,_-33,90,33]],ge=(Ie,xe,me,re)=>Ie>2&&xe>3&&Ie+me<g-2&&xe+re<_-3&&!oe.some(([Le,je,He,ot])=>Ie<Le+He+2&&Ie+me>Le-2&&xe<je+ot+2&&xe+re>je-2),Ee=[],ae=[7,5,19,20,21,22,23,0,12,16,15,17,18,6,9,8,11,10,13,2,1,3,4,14];m>=0&&ae.unshift(...ae.splice(ae.indexOf(m),1));let Fe=B?12:14;for(let Ie of ae){let xe=v[Ie],[me,re]=y(xe.x,xe.z);if(me<0||re<0||me>g||re>_)continue;let Le;for(let ot=0;!Le&&ot<=128;ot+=8)for(let lt=0;lt<20;lt++){let Tt=(lt%2?1:-1)*Math.ceil(lt/2)*fp/10,it=me+up(Tt)*ot,_t=re-Cu(Tt)*ot;if(ge(it-A,_t-A,A*2,A*2)){Le={...xe,u:me,v:re,x:it,y:_t};break}}if(!Le)continue;let{x:je,y:He}=Le;oe.push([je-A,He-A,2*A,2*A]),Ee.push(Le),$s(je-me,He-re)>A&&(Js(c,[me,re,je,He],"#fcf4d0",3),Js(c,[me,re,je,He],xe.color,1.25),It(c,me,re,2.72,xe.color))}S=[];for(let Ie of Ee){let{x:xe,y:me,i:re,color:Le,icon:je}=Ie,He=re===m,ot=re===1?"Pappu Paan":i[re].name,lt=He?"#ffc64f":Le;It(c,xe+1,me+2,A+1,"#392b1e55"),It(c,xe,me,A,He?"#173730":"#fff8df"),It(c,xe,me,A-2,lt),je&&(c.save(),c.translate(xe,me),c.scale(A/18,A/18),c.translate(-12,-12),c.lineWidth=2.25,c.lineCap="round",c.lineJoin="round",c.strokeStyle=He?"#172d2a":"#fffefa",c.stroke(je),c.restore()),re>=12&&re<19&&I.done.has(re-12)&&It(c,xe+A*.68,me-A*.81,4.2,"#ffb634");let Tt=[xe-A,me-A,2*A,2*A,re];S.push(Tt),c.font="bold "+Fe+"px Arial, sans-serif";let it=(c.measureText(ot)?.width||ot.length*7)+12,_t=Fe+9,X=[[xe-it/2,me+A+3],[xe-it/2,me-A-_t-3],[xe+A+3,me-_t/2],[xe-it-A-3,me-_t/2]];for(let k of[me-A-_t-3,me+A+3])for(let Q of[xe-it/2,xe-it*.18,xe-it*.82])X.push([gr(Q,6,g-6-it),k]);(re===5||re===7)&&X.push([gr(xe-it/2,6,g-6-it),me-A-2*_t-7]);let _n=X.find(k=>ge(...k,it,_t));if(_n){let[k,Q]=_n;if(Q<me-A-_t-5)for(let J=Q+_t;J<me-A;J+=1)ge(xe,J,1,1)&&Qt(c,xe,J,1.3,1.2,Le);c.beginPath(),c.roundRect(k,Q,it,_t,5),c.fillStyle=He?"#ffd26c":"#fff9e7f5",c.fill(),Ru(c,k+it*.5,Q+_t*.5+.5,ot,"#1d3c33",Fe),oe.push([k,Q,it,_t]),S.push([k,Q,it,_t,re])}}for(let{state:Ie}of I.remotes.values()){let[xe,me]=y(Ie.x,Ie.z);It(c,xe,me,6,"#183d39"),It(c,xe,me,4,"#66fcff")}It(c,se,Y,16,"#066cd238"),It(c,se,Y,12,"#ffffff"),c.save(),c.translate(se,Y),c.rotate(se===H&&Y===q?I.yaw:Math.atan2(H-se,Y-q)),c.fillStyle="#166ac4",c.beginPath(),c.moveTo(0,-10),c.lineTo(8,8),c.lineTo(0,4),c.lineTo(-8,8),c.closePath(),c.fill(),c.restore(),It(c,29,31,20,"#fff9dfed"),Ru(c,29,22,"N","#14372c",11),c.fillStyle="#b33f1c",c.beginPath(),c.moveTo(29,28),c.lineTo(35,45),c.lineTo(29,40),c.lineTo(23,45),c.closePath(),c.fill();let nt=[1,2,5,10,20,50].filter(Ie=>Ie*p<90).pop()||1,le=17+nt*p;Qt(c,9,_-34,le,.001+28,"#fff8dcee"),Js(c,[17,_-17,17,_-12,le,_-12,le,_-17],"#27453c",2),Ru(c,(17+le)/2,_-24,nt+" m","#23483b",11),E=!0}function T(){let B=Ec(a),A=Math.min(devicePixelRatio||1,2);g=Math.max(B.width,1),_=Math.max(B.height,1),a.width=Math.round(g*A),a.height=Math.round(_*A),c.setTransform(A,0,0,A,0,0),b=Math.max(1,Math.min((g-54)/198,(_-51)/192)),E||(p=b),p=gr(p,b*.76,14),M()}function w(B,A=!1){m=B,l.value=String(B);let I=v[B],H=r();if(u.textContent=I?i[B].name:"Explore Kiriharapur",f.textContent=I?I.info+" \xB7 "+Math.round($s(I.x-H.x,I.z-H.z))+" m":"Select a pin to travel",h.disabled=!I,A&&!I){D();return}A&&I&&(d=I.x,x=I.z,p=Math.max(p,3.15)),M()}function L(B,A=g/2,I=_/2){let H=p;p=gr(H*B,b*.76,14),d=gr(d+(A-g/2)*(1/H-1/p),-143,143),x=gr(x+(I-_/2)*(1/H-1/p),-145,145),M()}function D(){E=!1,d=-15,x=0,T(),w(-1)}s("atlasPlus").onclick=()=>L(1.32),s("atlasMinus").onclick=()=>L(1/1.32),s("atlasMe").onclick=()=>{let B=r();d=B.x,x=B.z,p=Math.max(b*1.4,3.9),w(-1)},s("atlasAll").onclick=D,s("closeMap").onclick=()=>o.close(),h.onclick=()=>{m>=0&&i[m].action()},l.onchange=()=>w(+l.value,!0);let U=new Map,z=!1,F,R=B=>{let A=Ec(a);return{x:ti(B)-A.left,y:pr(B)-A.top}};a.onwheel=B=>{B.preventDefault();let A=R(B);L(Math.exp(-B.deltaY*.0016),A.x,A.y)},a.onpointerdown=B=>{a.setPointerCapture(B.pointerId);let A=R(B);U.set(B.pointerId,A),F=A,z=U.size>1};function O(B,A){return S.find(([I,H,q,se])=>B>I&&B<I+q&&A>H&&A<H+se)?.[4]??S.find(([I,H,q,se])=>q===se&&$s(B-I-q/2,A-H-se/2)<21)?.[4]}return a.onpointermove=B=>{let A=U.get(B.pointerId),I=R(B);if(!A){a.style.cursor=O(I.x,I.y)!==void 0?"pointer":"grab";return}$s(I.x-F.x,I.y-F.y)>5&&(z=!0);let H=[...U.entries()].find(([q])=>q!==B.pointerId)?.[1];U.set(B.pointerId,I),H?L($s(I.x-H.x,I.y-H.y)/Math.max(1,$s(A.x-H.x,A.y-H.y)),H.x,H.y):z&&(d=gr(d-(I.x-A.x)/p,-143,143),x=gr(x-(I.y-A.y)/p,-145,145),M())},a.onpointerup=B=>{if(!U.delete(B.pointerId)||z)return;let A=R(B);w(O(A.x,A.y)??-1)},a.onpointercancel=a.onlostpointercapture=B=>U.delete(B.pointerId),{show(){U.clear(),o.showModal(),D()},resize:T}}var E1,qb,Cu,up,fp,$s,gr,Yb,R1=yt(()=>{na();lp();E1=[[0,-44,"car","Choose a car or cycle"],[6,-28,"leaf","Pappu\u2019s sweet paan"],[-6,-28,"tea","A cup of masala chai"],[-26,-37,"dish","Samosas and jalebi"],[4,-6,"fruit","Fresh mangoes"],[-64,-47,"school","Visit the classroom"],[-87,-32,"bridge","Cross the river"],[-109,-47,"temple","Visit Gayatri Temple"],[39,-56,"clock","The pond road"],[-7,64,"bus","South road"],[60,54,"target","Five paintball targets"],[17,16,"sport","Sparring practice"],[-9,6,"home","Visit Dadi"],[-39,-21,"hall","Meet Meera"],[9,-9,"shop","Visit Deepu"],[66,-95,"temple","Visit Rani"],[60,1,"tree","Under the banyan with Golu"],[-9,97,"book","Meet Ravi"],[-60,19,"tree","Collect mangoes"]];E1.push(...Pc.map(n=>n.slice(5)));qb={car:"M3 17V12L6 5H18L21 12V17H3ZM4 11H20M6 14H8M16 14H18M6 18V20M18 18V20",leaf:"M4 21L15 10M6 18C1 12 6 5 20 4C20 16 15 21 6 18Z",tea:"M4 9H17V14Q17 19 10 19Q4 19 4 14ZM17 10Q23 10 20 14L17 15M3 21H19M8 6L7 3M12 6L11 3",dish:"M2 18H22M4 15C4 4 20 4 20 15ZM12 7V4M10 4H14",fruit:"M12 8C4 3 1 11 7 19Q10 22 12 20Q16 22 18 18C23 10 19 6 12 8ZM12 8Q11 3 8 3M13 6L17 3",school:"M2 9L12 4L22 9L12 14ZM6 12V17Q12 21 18 17V12M22 9V16",bridge:"M2 18H22M5 20V6M19 20V6M3 8Q12 21 21 8M9 13V18M15 13V18",dome:"M3 20H21M6 20V13H18V20M5 13C2 9 11 6 12 4C14 6 22 9 19 13ZM12 4V2M11 19V16H13V19",clock:"M21 12A9 9 0 1 1 3 12A9 9 0 0 1 21 12M12 6V12L16 14",bus:"M5 4H19V18H5ZM5 12H19M8 15H9M15 15H16M7 18V20M17 18V20",target:"M21 12A9 9 0 1 1 3 12A9 9 0 0 1 21 12M17 12A5 5 0 1 1 7 12A5 5 0 0 1 17 12M12 11V13",sport:"M6 6V18M3 9V15M18 6V18M21 9V15M6 12H18",home:"M2 11L12 3L22 11M5 10V20H10V14H14V20H19V10",hall:"M2 9L12 3L22 9ZM6 12V18M12 12V18M18 12V18M3 21H21",shop:"M3 10L5 4H19L21 10Q19 14 16 10Q12 14 8 10Q5 14 3 10M5 12V20H19V12M10 20V15H14V20",temple:"M3 20H21M6 20V14H18V20M5 14L12 5L19 14ZM12 5V2L17 3L12 4M10 20V17H14V20",film:"M2 4H22V19H2ZM10 8L16 11.5L10 15ZM8 22H16",book:"M12 7Q7 4 3 5V18Q8 17 12 20Q16 17 21 18V5Q16 4 12 7V20",tree:"M12 20V13M8 15Q1 15 6 9Q5 4 12 3Q19 4 18 9Q23 15 16 15Z"},{cos:Cu,sin:up,PI:fp,hypot:$s}=Math,gr=(n,e,t)=>Math.max(e,Math.min(n,t)),Yb=fp*2});function P1(n){return Iu.map((e,t)=>Number.isInteger(+n?.[t])&&+n[t]>=0&&+n[t]<e.length-1?+n[t]:0).join("")}function Pu(n,e){return parseInt(Iu[e][+n[e]+1][1].slice(1),16)}function Vr(n,e,t){if(e=P1(e),n.look===e&&n.shirtColor===t)return;n.look=e,n.shirtColor=t;for(let o of n.outfit.shirt)o.material.color.setHex(t??Pu(e,0));for(let o of n.outfit.legs)o.material.color.setHex(Pu(e,1));for(let o of n.outfit.shoes)o.material.color.setHex(Pu(e,2));let{cap:i,wrap:r,shades:s}=n.outfit;i.visible=e[3]==="1",r.visible=e[3]==="2",s.visible=e[4]!=="0",i.children[0].material.color.setHex(t??Pu(e,0));for(let o of s.children)o.name==="frame"&&o.material.color.setHex(e[4]==="2"?16761415:1447961)}function I1({person:n,renderer:e,hero:t,enter:i,clear:r,quiet:s}){let o=new ts,a=n(14432807),c=new ks(-1,1,1,-1,.1,30);o.add(a,new cs(16774350,16768942,1.55));for(let[D,U,z,F,R]of[[4,5,5,16772304,2.35],[-3,2,-1,16759640,2],[1,0,-4,16767935,.2]]){let O=new ls(F,R);O.position.set(D,U,z),o.add(O)}let l=document.createElement("canvas");l.width=l.height=128;let h=l.getContext("2d"),u=h.createRadialGradient(64,64,2,64,64,64);u.addColorStop(0,"#422009d9"),u.addColorStop(1,"#42200900"),h.fillStyle=u,h.fillRect(0,0,128,128);let f=new Ye(new Yt(1.75,.34),new Ot({map:new sn(l),transparent:!0,depthWrite:!1}));f.position.set(-.14,.045,-.24),o.add(f);let m=!0,d=!1,x=!1,p="00000",g=.32,_=0,b=null,S="Warsu",E=/^#room=[a-f0-9]{12}$/i.test(globalThis.location?.hash||"");try{let D=JSON.parse(localStorage.getItem("kiriharapur-player-v1"));D&&(p=P1(D.style),typeof D.name=="string"&&(S=D.name.slice(0,16)))}catch{}bn("nick").value=S;let v=[];function y(){Vr(a,p);for(let[D,U,z]of v)D.setAttribute("aria-pressed",String(+p[U]===z))}for(let[D,[U,...z]]of Iu.entries()){let F=document.createElement("div"),R=document.createElement("label"),O=document.createElement("div");R.textContent=U,O.className="choices",z.forEach(([B,A],I)=>{let H=document.createElement("button");H.title=B,H.setAttribute("aria-label",U+" \xB7 "+B),v.push([H,D,I]),A?(H.className="swatch",H.style.setProperty("--paint",A)):H.textContent=B,H.onclick=()=>{p=p.slice(0,D)+I+p.slice(D+1),y()},O.append(H)}),F.append(R,O),bn("palette").append(F)}function M(){let D=globalThis.navigator?.onLine===!1;bn("playLabel").textContent=x?"Resume":D?"Play solo":E?"Join room":"Play",bn("welcomeInfo").textContent=x?"Return to your current game":D?"Offline \xB7 Explore the village solo":E?"Private invitation \xB7 Voice off":"Public village \xB7 8 per room \xB7 Voice off"}globalThis.addEventListener?.("offline",M),globalThis.addEventListener?.("online",M);function T(D){d=D,document.body.classList.toggle("editing",D),bn("wardrobe").hidden=bn("looksTitle").hidden=!D,bn("editLabel").textContent=D?"Back":"Customize",M(),bn("cover").scrollTop=0}bn("customize").onclick=()=>T(!d),bn("randomLook").onclick=()=>{p=Iu.map(D=>Math.floor(Math.random()*(D.length-1))).join(""),y()},bn("startGame").onclick=()=>{if(m){p1(),S=bn("nick").value.trim().slice(0,16)||"Warsu",bn("nick").value=S;try{localStorage.setItem("kiriharapur-player-v1",JSON.stringify({name:S,style:p}))}catch{}Vr(t,p),m=!1,document.body.classList.remove("opening","editing"),r(),x||(x=!0,i())}},bn("nick").onkeydown=D=>{D.key==="Enter"&&!D.isComposing&&(D.preventDefault(),D.stopPropagation(),bn("startGame").onclick())},bn("profileBtn").onclick=()=>{x&&(bn("lobby").close(),m=!0,r(),s(),document.body.classList.add("opening"),T(!0))};let w=bn("turnLook");w.onpointerdown=D=>{w.setPointerCapture(D.pointerId),b=ti(D)},w.onpointermove=D=>{b!==null&&(g+=(ti(D)-b)*.014,b=ti(D))},w.onpointercancel=w.onlostpointercapture=w.onpointerup=()=>b=null,T(!1),y();function L(D){_+=D;let U=Ys(),z=js(),F=z>=U,R=F?d?.274:z<700?.345:.42:Math.min(.66,U/z*.65),O=F?d?.17:z<700?.411:.434:.547,B=2.25/R,A=U/z*B,I=F?.5:.734;c.left=-I*A,c.right=(1-I)*A,c.top=O*B,c.bottom=c.top-B,c.position.set(0,1.11,6),c.updateProjectionMatrix(),a.rotation.y=Math.PI+g+Math.sin(_*.79)*.09,a.position.y=.015+.01*Math.sin(_*2),a.walk(.055*Math.sin(_*1.6)),e.render(o,c)}return{get active(){return m},get name(){return S},draw:L}}var bn,Iu,Lu=yt(()=>{na();Cn();bn=n=>document.getElementById(n),Iu=[["Shirt",["Chilli","#dc3a27"],["River","#1689ce"],["Marigold","#ffba28"],["Mango","#3d9b59"],["Plum","#aa4bb8"],["Cream","#fbe9c4"]],["Trousers",["Denim","#253958"],["Charcoal","#282c32"],["Olive","#546736"],["Sand","#be9159"],["Sky","#729bc1"]],["Shoes",["Navy","#284156"],["Coral","#dd5234"],["Black","#1a2023"],["Ivory","#f7ecd9"],["Turquoise","#008d92"]],["Headwear",["None"],["Cap"],["Turban"]],["Glasses",["None"],["Shades"],["Gold"]]]});function Du(n,e){let t=-1,i=3.25;return xr.forEach((r,s)=>{if(s===4?n>4.7:e<r.z-.47)return;let o=Math.hypot(n-r.x,e-r.z);o<i&&(i=o,t=s)}),t}function L1({box:n,cyl:e,ball:t,obj:i,solid:r,sign:s,cream:o,teal:a,red:c,iron:l}){function u(f,m,d,x,p){n(9194027,f,1.52,m-1.76,d,3.05,.13),r.push([f,m-1.76,d*.5,.085,"wood"]);for(let g of[-1,1]){let _=f+g*(d/2-.063);n(p,_,1.58,m-.66,.14,3.13,2.3),r.push([_,m-.66,.075,1.16,"wood"]);for(let b=0;b<5;b++){n(o,f+g*(d*.5-.63),.82+b*.399,m-1.46,1,.079,.45);for(let S=0;S<4;S++){let E=f+g*(d*.5-.98+.219*S);e((S+b)%2?12046951:c,E,1+b*.399,m-1.4,.152,.3,.152),e(o,E,1.159+b*.399,m-1.4,.158,.032,.158)}}}n(p,f,.54,m,d,1.08,.8),r.push([f,m,d*.5,.46,"wood"]),n(o,f,1.126,m,d+.17,.096,.97),n(p,f,2.98,m-.39,d+.63,.23,3.32);for(let g=0;g<24;g++){let _=f+(g-11.5)*(d+.65)/24;n(g%2?o:p,_,3.127,m-.41,(d+.65)/24,.052,3.33),n(g%2?o:p,_,2.83,m+1.18,(d+.65)/24,.31,.13)}s(x,f,2.86,m+1.29,d+.38)}u(5.95,-27.8,4.2,"\u092A\u092A\u094D\u092A\u0942 \u092A\u093E\u0928 \u092D\u0902\u0921\u093E\u0930",2258521);for(let f=0;f<6;f++){let m=4.35+f*.24;e(11195067,m,1.39,-27.6,.208,.4,.208),e(f%2?c:15186761,m,1.58,-27.6,.226,.076,.226)}for(let f=0;f<3;f++)for(let m=0;m<5;m++)n([c,15320347,a,16156198][(f+m)%4],7.02+.24*f,2.51-.21*m,-27.48,.222,.194,.066),n(o,7.02+.24*f,2.51-.21*m,-27.438,.11,.033,.019);for(let f=0;f<14;f++)t(f%2?6336066:3372599,6.37+f*.06,1.21+f*.008,-27.65,.38,.075,.55,.04,.53);u(-26.04,-36.45,5.6,"\u0938\u092E\u094B\u0938\u093E   \u2022   \u091C\u0932\u0947\u092C\u0940",12861730);for(let f of[-1,1]){e(l,-26.04+f*.98,1.21,-36.42,1.07,.084,.85);for(let m=0;m<12;m++){let d=-26.04+f*.98+Math.sin(m*2.4)*.335,x=-36.42+Math.cos(m*2.4)*.215;f===1?e(16741398,d,1.31+m*.015,x,.238,.066,.217):i(3,15245622,d,1.39+m*.012,x,.316,.29,.267,0,m,.21)}}for(let f=0;f<3;f++)e(o,-28.22,1.23+f*.061,-36.35,.58,.049,.57);r.push([-5.8,-28,1.74,.8,"wood"],[3.82,-6.75,.77,1.26,"wood"])}function D1(n){return[0,1,2].map(e=>{let t=xr[e],i=n(t.color);return Vr(i,e===0?"01200":e===1?"50120":"51210",t.color),i.position.set(e===2?-26.04:t.x,.09,t.z-(e===1?1.22:.91)),i.rotation.y=Math.PI,i})}function dp(n){let e=[];function t(u,f,m=0,d=0,x=0){let p=new Ye(u,new Si({color:f}));return p.position.set(m,d,x),e.at(-1).add(p),p}for(let u=0;u<xr.length;u++){let f=new wt;if(e.push(f),n.add(f),f.visible=!1,u===0)t(new ar(.132,.258,3),3774007).rotation.z=Math.PI,t(new Yn(.036),13514273,0,.136,0);else if(u===1)t(new qn(.106,.069,.2,16),13199158),t(new qn(.092,.092,.014,16),6893851,0,.101);else if(u===2)t(new ar(.138,.202,3),15311688);else if(u===3)for(let m=0;m<3;m++)t(new ui(.123-.041*m,.023,6,16),16153106);else t(new Yn(.118,10,8),16760082).scale.y=1.34}let i=-10,r=-1,s=0,o=50;function a(u){let f=xr[u].price||0;return o<f?!1:(o-=f,!0)}function c(u,f,m,d=!1){if(f-i<1.8)return!1;let x=xr[u];if(!d&&!a(u))return m("\u092A\u092A\u094D\u092A\u0942 \u2022 \u092C\u0917\u0907\u091A\u093E \u0938\u0947 \u090F\u0915 \u0906\u092E \u0932\u0947 \u0906\u0935\u093D, \u092A\u093E\u0901\u091A \u0930\u0941\u092A\u092F\u0947 \u092E\u093F\u0932\u0947\u0902\u0917\u0947\u0964"),!1;r=u,i=f,s=f+30;let p=["\u0915\u093E \u0939\u094B \u092D\u0907\u092F\u093E, \u0932\u0940\u091C\u093F\u090F \u0924\u093E\u091C\u093C\u093E ","\u0930\u093E\u092E \u0930\u093E\u092E! \u0917\u0930\u092E \u092C\u093E, \u0938\u0901\u092D\u093E\u0932 \u0915\u0947 \u092A\u0940\u0928\u093E\u0964 ","\u0906\u0907\u090F, \u0905\u092D\u0940 \u0915\u0921\u093C\u093E\u0939\u0940 \u0938\u0947 \u0928\u093F\u0915\u0932\u093E \u0939\u0948\u0964 ","\u092A\u094D\u0930\u0923\u093E\u092E! \u092E\u0941\u0901\u0939 \u092E\u0940\u0920\u093E \u0915\u0930\u0940\u0902\u0964 ","\u0915\u093E \u0939\u093E\u0932 \u092C\u093E? \u092C\u093E\u0917 \u0938\u0947 \u0932\u093E\u090F \u0939\u0948\u0902\u0964 "];return m((d?"\u0928\u093E\u0936\u094D\u0924\u093E":x.host)+" \u2022 "+(d?"":p[u])+x.name+(x.price&&!d?" \xB7 \u20B9"+o+" \u092C\u091A\u0947":"")+" \xB7 \u092A\u0942\u0930\u0940 \u0924\u093E\u0915\u0924, \u0969\u0966 \u0938\u0947\u0915\u0902\u0921 \u0924\u0947\u091C\u093C \u0926\u094C\u0921\u093C"),!0}function l(u){let f=(u-i)/1.8;return r<0||f<0||f>=1?null:[r,f]}function h(u){let[f,m]=u||[-1,0];e.forEach((x,p)=>x.visible=f===p);let d=f<0?-1:Math.min(1,Math.sin(m*Math.PI)*1.38);w1(n,d),!(f<0)&&(e[f].position.set(.31-.234*d,1.086+.47*d,-.5+.196*d),e[f].rotation.x=.54*d)}return{serve:c,phase:l,present:h,pay:a,earn(){o+=5},boost(u){return s>u},balance(){return o},update(u,f){f&&(r=-1),h(l(u))}}}var xr,N1=yt(()=>{hp();Cn();Lu();xr=[{x:5.95,z:-27.8,host:"\u092A\u092A\u094D\u092A\u0942",name:"\u092E\u0940\u0920\u093E \u092A\u093E\u0928",action:"Paan \u20B95",price:5,color:16103730},{x:-5.8,z:-28,host:"\u0915\u093E\u0915\u093E",name:"\u092E\u0938\u093E\u0932\u093E \u091A\u093E\u092F",action:"Drink chai",color:12996653},{x:-27,z:-36.45,host:"\u092E\u094B\u0939\u0928",name:"\u0938\u092E\u094B\u0938\u093E",action:"\u0938\u092E\u094B\u0938\u093E",color:4565161},{x:-25.08,z:-36.45,host:"\u092E\u094B\u0939\u0928",name:"\u091C\u0932\u0947\u092C\u0940",action:"\u091C\u0932\u0947\u092C\u0940",color:4565161},{x:3.82,z:-6.75,host:"\u0926\u0940\u092A\u0942",name:"\u0924\u093E\u091C\u093C\u093E \u0906\u092E",action:"Mango",color:15310631}]});function F1(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ft;c.morphTargetsRelative=a;let l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,m=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let d=0;d<m.count;++d)u.push(m.getX(d)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=U1(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let m=[];for(let x=0;x<o[h].length;++x)m.push(o[h][x][f]);let d=U1(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}}return c}function U1(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?jn:h.gpuType;if(r===-1&&(r=u),r!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Mn(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,m=h.count;f<m;f++)for(let d=0;d<t;d++){let x=h.getComponent(f,d);a.setComponent(f+u,d,x)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Zb,nE,O1=yt(()=>{Cn();Zb=new Float64Array(1),nE=new Int32Array(Zb.buffer)});function ps(){let n=[];function e(i,r,s=0,o=0,a=0,c=1,l=1,h=1,u=0,f=0,m=0){let d=i.index?i.toNonIndexed():i.clone();d.deleteAttribute("uv"),d.scale(c,l,h),d.applyMatrix4(new ut().makeRotationFromEuler(new An(u,f,m))),d.translate(s,o,a);let x=new Ge(r),p=new Float32Array(3*d.attributes.position.count);for(let g=0;g<p.length;g+=3)x.toArray(p,g);d.setAttribute("color",new Mn(p,3)),n.push(d)}function t(){let i=new Ye(F1(n),new bi({vertexColors:!0,specular:4671301,shininess:42,side:ln}));return i.castShadow=i.receiveShadow=!0,i}return{add:e,merge:t}}function mp(n){let e=[],t=[];n.forEach(([o,a,c,l,h],u)=>{for(let f=0;f<24;f++){let m=Math.floor(f/6),d=(m+f%6/5)*Tn/2;e.push((m===0||m===3?1:-1)*(a-h)+h*Math.cos(d),o,(m<2?l-h:c+h)+h*Math.sin(d));let x=u*24+f,p=u*24+(f+1)%24;u&&t.push(x-24,x,p,p,p-24,x-24)}});let r=(n.length-1)*24;for(let o=1;o<23;o++)t.push(r,r+o+1,r+o,0,o,o+1);let s=new Ft;return s.setAttribute("position",new rt(e,3)),s.setIndex(t),s.computeVertexNormals(),s}function Jb(n,e,t){let{add:i,merge:r}=ps(),s=n,o=t?.34:.268;i(Ei,gp,0,0,0,2*s,o,2*s,0,0,Tn/2);let a=e?.76:t?.51:.62;for(let c of[-1,1]){i(Ei,dn,c*o*.498,0,0,s*a*2,.03,s*a*2,0,0,Tn/2),i(Ei,xt,c*(o*.5+.015),0,0,s*a*1.83,.014,s*a*1.83,0,0,Tn/2);for(let l=0;l<8;l++){let h=l*Tn/4;i(Hr,dn,c*(o*.5+.025),s*a*.51*Math.cos(h),s*a*.51*Math.sin(h),.025,s*a*.86,e?.037:.055,h)}i(Ei,t?xt:dn,c*(o*.5+.035),0,0,s*.44,.05,s*.44,0,0,Tn/2)}if(t)for(let c=0;c<24;c++){let l=2*Tn*c/24;i(Hr,gp,0,s*Math.cos(l),s*Math.sin(l),o*1.025,.039,.084,l)}return r()}function Kb(n,e=!1){let t=at[n],{paint:i,r,axle:s}=t,o=t.width/2,a=t.length/2,c=n===1||n===7,l=n===2,h=n===3,u=n===0,{add:f,merge:m}=ps(),d=(...F)=>f(Hr,...F),x=(...F)=>f(Xi,...F),p=[1.01,.853,1.27,1.205,1.02,1.08,1.24,.898][n],g=[1.59,1.32,1.978,1.898,1.57,1.65,2.25,1.34][n],_=[-1.13,-1.28,-.96,-1.44,-1.14,-1.19,-1.99,-1.57][n],b=[1.455,1.54,1.82,.32,1.65,2.16,2.26,1.27][n],S=_+[.46,.83,.17,.42,.49,.52,.29,.85][n],E=b-[.41,.9,.13,.1,.22,.28,.09,.53][n],v=o-(l?.129:.188),y=o-.074;f(mp([[r*.71,o-.13,-a+.12,a-.12,.18],[r+.058,o-.014,-a,a,.174],[p-.205,o,-a+.013,a-.008,.19],[p-.056,o-.025,-a+(c?.34:.08),a-.06,.22],[p,o-.098,-a+(c?.65:.17),a-.15,.22]]),i);let M=ps();(e?M.add:f)(mp([[p-.025,y,_,b,.128],[g-.09,v,S,E,.15]]),$b),f(mp([[g-.11,v+.034,S-.035,E+.045,.138],[g-.058,v+.04,S-.045,E+.053,.145],[g,v-.077,S+.06,E-.073,.16]]),u||l?Ks:i);for(let F of[-1,1]){for(let[R,O,B]of[[_+.05,S+.018,.076],[b-.047,E-.025,.099],[(_+b)*.5,(S+E)*.5,.083]]){let A=new V((v-y)*F,g-p-.063,O-R),I=new An().setFromQuaternion(new Hn().setFromUnitVectors(new V(0,1,0),A.clone().normalize()));d(R===(_+b)*.5?xt:i,F*(v+y)*.5,(g+p-.063)/2,(R+O)*.5,.066,A.length(),B,I.x,I.y,I.z)}d(u?dn:xt,F*(o-.048),p-.025,0,.046,.058,2*a-.62),d(l?xt:dn,F*(o-.018),r+.052,0,.069,.077,s*2-.79),x(xt,F*(o+.034),p+.105,_+.21,.26,.135,.165),d(dn,F*(o+.042),p+.11,_+.296,.188,.078,.012);for(let R of h||c?[b-.26]:[.014,b-.33])x(u?dn:xt,F*o,p-.19,R,.049,.056,.193);for(let R of[-1,1]){let O=new ui(r+.018,l?.065:.038,6,20,Tn);f(O,l?xt:i,F*(o+.01),r,s*R,1,1,1,0,Tn/2)}if(d(l||c?xt:dn,0,r+.094,F*(a+.032),o*2+.025,.158,.158),d(xt,F*.57,.32,a+.101,.214,.081,.116),l||u?(f(Ei,dn,F*o*.7,p-.237,-a,.323,.095,.323,Tn/2),f(Ei,16772016,F*o*.7,p-.237,-a-.062,.257,.036,.257,Tn/2)):(x(Ks,F*o*.642,p-.235,-a-.018,.504,.119,.066),d(16750103,F*o*.843,p-.24,-a-.053,.092,.102,.03)),c){d(xt,F*.652,1.025,a-.23,.066,.354,.125),d(xt,F*.866,1.18,a-.22,.053,.157,.406);for(let R=0;R<3;R++)d(xt,F*.42,p+.005,-1.49-R*.073,.245,.015,.031)}if(l){d(xt,F*.613,g+.082,.44,.053,.075,2.32),d(xt,F*.99,.583,0,.161,.092,1.642);for(let R=0;R<4;R++)d(xt,0,g+.079,-.48+R*.622,1.31,.058,.049)}if(h){d(i,F*(o-.094),p+.074,1.35,.129,.258,1.954);for(let R=0;R<2;R++)d(11166519,F*(o-.12),p+.288+R*.165,1.35,.067,.132,1.993);for(let R of[.44,1.38,2.24])d(t3,F*(o-.078),p+.284,R,.068,.616,.072)}}if(n===6||n===5){for(let F of[-1,1]){for(let R of[-.67,.75,1.39])d(Ks,F*(y+v)*.5,(g+p)/2,R,.093,g-p,.076,0,0,F*.13);d(dn,F*(o+.01),p-.29,0,.026,.08,a*1.82)}for(let F of[-1,1])d(xt,0,g+.04,F*.72+.14,v*1.96,.072,.123);if(n===6){x(Ks,0,g+.24,.02,1.27,.369,2.17);for(let F=-3;F<=3;F++)d(xt,F*.16,g+.253,-1.07,.08,.12,.021);for(let F of[-1,1])d(Ks,F*.41,1.46,a-.06,.16,.058,.074)}else{x(10314033,-.36,g+.24,.15,.61,.37,1.69),x(16437873,.36,g+.24,.12,.66,.36,1.45);for(let F of[-1,1])d(xt,0,g+.428,F*.46,1.46,.04,.073)}}if(n===4&&(x(xt,0,g-.03,E+.138,1.35,.079,.29),d(Ks,0,p-.233,-a-.07,.149,.141,.027)),n===7){for(let F of[-1,1])d(6546917,F*.197,g+.007,(S+E)/2,.16,.025,E-S-.09),d(6546917,F*.197,p+.008,1.69,.16,.025,.836),d(6546917,F*o,r+.083,0,.084,.087,2.05);x(xt,0,.257,-a,2.09,.092,.27)}if(c&&d(xt,0,1.166,a-.21,1.767,.068,.309),h){d(5848105,0,p+.017,1.37,1.63,.045,2);for(let F=-5;F<=5;F++)d(11830354,F*.142,p+.058,1.355,.129,.042,1.94);d(i,0,p+.083,a-.085,1.764,.245,.111)}if(u){x(dn,0,1.012,1.771,1.464,.045,.046);for(let F of[-1,1])x(i,F*.73,.84,1.845,.251,.446,.42)}let T=l?.945:1.043;d(xt,0,p-.249,-a-.024,T,.302,.07);for(let F=-4;F<=4;F++)d(dn,F*T*.103,p-.241,-a-.068,.034,.248,.025);let w=l?-.55:0;d(xt,w,r+.34,a+.005,.54,.185,.054),d(16770985,w,r+.34,a+.037,.502,.141,.021);for(let F=-5;F<=5;F++)F!==0&&d(xt,w+F*.039,r+.34,a+.052,F%2?.024:.014,.082,.009);let L=new wt,D=m();if(L.add(D),e){let F=M.merge();Object.assign(F.material,{transparent:!0,opacity:.25,depthWrite:!1}),F.castShadow=!1,L.add(F);let R=ps(),O=new Yn(.5,12,9),B=12614223,A=g-.344,I=Math.max(S+.24,-.26);R.add(Xi,1190194,.38,A-.33,I+.18,.49,.75,.16),R.add(Xi,n===2?16758076:15292742,.38,A-.408,I,.48,.53,.36),R.add(O,B,.38,A,I,.341,.394,.347),R.add(O,2694427,.38,A+.128,I+.017,.355,.216,.356);for(let q of[-1,1])R.add(O,xt,.38+q*.076,A+.01,I-.156,.037,.043,.023),R.add(Xi,B,.38+q*.205,A-.287,I-.23,.094,.114,.452,-.23);R.add(new ui(.199,.024,6,21),xt,.38,A-.32,I-.44,1,1,1,-.37);let H=R.merge();H.name="driver",L.add(H);for(let q=1;q<4;q++){let se=ps(),Y=q===3?.35:-.35,oe=q===1?I:Math.min(I+.77,E-.15);se.add(Xi,1190194,Y,A-.33,oe+.16,.47,.66,.13),se.add(Xi,[0,2598892,4636008,16759336][q],Y,A-.385,oe,.42,.43,.31),se.add(O,B,Y,A,oe,.325,.37,.342),se.add(O,2169108,Y,A+.12,oe+.02,.345,.21,.36);for(let Ee of[-1,1])se.add(O,xt,Y+Ee*.075,A+.018,oe-.15,.04,.046,.029);let ge=se.merge();ge.name="seat"+q,ge.visible=!1,L.add(ge)}}let U=Jb(r,c,l);for(let F of[-1,1])for(let R of[-1,1]){let O=U.clone();O.position.set(F*(o-.054),r,R*s),O.name=R<0?"front":"rear",L.add(O)}if(l){let F=U.clone();F.position.set(.159,1.157,a+.147),F.rotation.y=Tn/2,L.add(F)}let z=new Ot({color:11542044});for(let F of[-1,1]){let R=new Ye(Xi,z);R.name="tail",R.position.set(F*(o-.235),p-.254,a+.036),R.scale.set(c?.513:u?.174:.234,c?.093:.219,.069),L.add(R)}return L}function Qb(n){let{paint:e,r:t,axle:i}=at[n],r=n===9,s=n===10,{add:o,merge:a}=ps();function c(b,S,E,v=.022){let y=new V(...E).sub(new V(...S)),M=new An().setFromQuaternion(new Hn().setFromUnitVectors(new V(0,1,0),y.clone().normalize()));o(Ei,b,(S[0]+E[0])/2,(S[1]+E[1])/2,(S[2]+E[2])/2,v*2,y.length(),v*2,M.x,M.y,M.z)}let l=[0,.94,.18],h=[0,t,i],u=[0,.35,.02],f=[0,t,-i],m=[0,.92,-.39];c(e,l,u,.032),c(e,u,m,.039),c(e,[0,s?.68:.82,.14],m,.033),c(e,m,[0,.69,-.46],.043);for(let b of[-1,1]){let S=[b*.057,t,i],E=[b*.057,t,-i];c(e,S,l),c(e,S,u),c(dn,E,m,.026),c(r?2699051:e,E,[b*.042,.66,-.456],.034),c(xt,[b*.135,.96,-.38],[b*.24,1.14,-.39])}c(dn,m,[0,1.14,-.39],.025),c(dn,[-.36,1.14,-.39],[.36,1.14,-.39],.018),o(Xi,xt,0,.974,.176,.255,.083,.293);for(let b of[-1,1])o(Xi,xt,b*.303,1.14,-.39,.158,.05,.05),c(xt,[b*.235,1.12,-.39],[b*.34,1.11,-.46],.013);if(o(Ei,xt,0,.35,.02,.234,.078,.234,0,0,Tn/2),c(xt,[.064,t+.045,i],[.064,.45,.02],.011),c(xt,[.064,t-.045,i],[.064,.25,.02],.011),n===8){o(Xi,10180652,0,.952,-.631,.45,.265,.282);for(let b=0;b<5;b++)o(Hr,14855265,0,.839+b*.055,-.631,.459,.024,.294);for(let b=0;b<7;b++)o(new sc(.063,1),b%2?16758564:16767045,.062*(b-3),1.098,-.628+.05*Math.sin(b*3));o(Hr,xt,0,.811,.57,.298,.032,.53);for(let b of[-1,1])c(dn,[b*.068,t,.57],[b*.129,.81,.685],.014)}if(r&&(o(Ei,Ks,0,.562,.047,.102,.216,.102,.23),o(Ei,3703526,0,.679,.068,.071,.052,.071)),s)for(let b of[-1,1])o(Ei,dn,0,t,b*i,.062,.37,.062,0,0,Tn/2);let d=ps(),x=ps();d.add(new ui(t-.038,r?.044:.034,8,40),gp,0,0,0,1,1,1,0,Tn/2),d.add(new ui(t-.077,.014,6,36),s?e3:dn,0,0,0,1,1,1,0,Tn/2);for(let b=0;b<10;b++)d.add(Hr,dn,0,0,0,.009,.009,t*2-.151,b*Tn/10);d.add(Ei,xt,0,0,0,.096,.139,.096,0,0,Tn/2),d.add(Hr,16758016,0,0,t*.56,.025,.025,.078);for(let b of[-1,1])x.add(Hr,dn,b*.107,.08*b,0,.028,.176,.03),x.add(Hr,xt,b*.145,.16*b,0,.132,.04,.058);let p=new wt,g=d.merge(),_=x.merge();_.name="crank",_.position.set(...u),p.add(a(),_);for(let b of[-1,1]){let S=g.clone();S.name=b<0?"front":"rear",S.position.set(0,t,b*i),p.add(S)}return p}function Qs(n,e,t){let i=!!t&&!!at[e.userData.model]?.bike;if(!(!i&&!n.riding)){if(!n.pedalLegs){n.pedalLegs=[];for(let r of[0,2]){let s=[];for(let o=0;o<3;o++){let a=new Ye(Xi,n.limbs[r].children[o===2?2:0].material);a.castShadow=!0,s.push(a),n.add(a)}n.pedalLegs.push(s)}}n.riding=i;for(let r=0;r<2;r++){let[s,o,a]=n.pedalLegs[r],c=r?1:-1;if(s.visible=o.visible=a.visible=i,n.limbs[r*2].visible=!i,!i)continue;let l=e.userData.pedal||0,h=new V(.145*c,.877,0),u=new V(.145*c,.224+c*.16*Math.cos(l),-.19+c*.16*Math.sin(l)),f=h.clone().lerp(u,.5),m=h.distanceTo(u);f.z-=Math.sqrt(Math.max(.01,.431*.431-m*m/4));for(let[d,x,p]of[[s,h,f],[o,f,u]]){let g=p.clone().sub(x);d.position.copy(x).lerp(p,.5),d.scale.set(.189,g.length()+.042,.182),d.quaternion.setFromUnitVectors(new V(0,1,0),g.normalize())}a.position.copy(u),a.position.z-=.042,a.scale.set(.189,.112,.29),n.limbs[r*2+1].rotation.x=1.047}i&&(n.position.copy(e.position),n.position.y+=.165,n.rotation.y=e.rotation.y,n.translateZ(.21))}}function Ci(n,e,t=!1){let i=t&&!at[e].bike?e+at.length:e;pp.has(i)||pp.set(i,at[e].bike?Qb(e):Kb(e,t)),n.children.forEach(s=>{s.name==="tail"&&s.material.dispose()}),n.clear();let r=pp.get(i).clone();for(let s of[...r.children])s.name==="tail"&&(s.material=s.material.clone()),n.add(s);n.userData.cabin=t&&!at[e].bike,n.userData.model=e,n.userData.pedal=0}function Lc(n,e,t,i,r){let s=at[n.userData.model]?.r||.35;for(let o of n.children)(o.name==="front"||o.name==="rear")&&(o.rotation.order="YXZ",o.rotation.x-=e*i/s,o.name==="front"&&(o.rotation.y=-t*.41)),o.name==="crank"&&(o.rotation.x-=e*i*1.2,n.userData.pedal=o.rotation.x),o.name==="tail"&&o.material.color.setHex(r?16734263:9771552)}var at,Tn,xt,gp,dn,Ks,$b,pp,Hr,Xi,Ei,e3,t3,Dc=yt(()=>{Cn();O1();Ac();at=[{name:"Savera",type:"Classic sedan",paint:15901981,top:24,power:7.6,steer:1.89,length:4.28,width:1.82,r:.354,axle:1.34},{name:"Baaz GT",type:"Sport coup\xE9",paint:14362924,top:38,power:12.8,steer:2.25,length:4.38,width:1.98,r:.345,axle:1.36},{name:"Pahadi",type:"Trail 4\xD74",paint:1472867,top:21,power:8.6,steer:2.1,length:4.09,width:2.01,r:.458,axle:1.3},{name:"Neel",type:"Farm pickup",paint:2524351,top:19,power:6.6,steer:1.65,length:4.88,width:1.92,r:.412,axle:1.56},{name:"Tara",type:"City hatchback",paint:11194178,top:27,power:9.6,steer:2.55,length:3.54,width:1.68,r:.319,axle:1.12},{name:"Noor",type:"Touring wagon",paint:8721742,top:29,power:9.2,steer:1.9,length:4.66,width:1.84,r:.356,axle:1.46},{name:"Jalsa",type:"Festival van",paint:16742210,top:19,power:6.8,steer:1.79,length:4.78,width:2.03,r:.395,axle:1.52},{name:"Raat",type:"Midnight racer",paint:2302270,top:43,power:14,steer:2.12,length:4.58,width:2.12,r:.37,axle:1.42},{name:"Aam",type:"Market cycle",paint:2733469,top:6.6,power:3.2,steer:2.18,length:1.81,width:.64,r:.35,axle:.56,bike:!0},{name:"Pawan",type:"Mountain bike",paint:15419942,top:10.5,power:4.4,steer:2.53,length:1.89,width:.64,r:.376,axle:.574,bike:!0},{name:"Bijli",type:"BMX cycle",paint:16760613,top:8,power:5,steer:3.05,length:1.54,width:.64,r:.277,axle:.5,bike:!0}],Tn=Math.PI,xt=1120802,gp=1644830,dn=12110285,Ks=16774093,$b=2375505,pp=new Map,Hr=new Sn,Xi=new fr(1,1,1,2,.16),Ei=new qn(.5,.5,1,24);e3=16760876;t3=3491405});function yr(n){let e=at[n.userData.model];return[n.position.x,n.position.z,e.width/2,e.length/2,"metal",-n.rotation.y]}function gs(n,e,t,i=.22){let[r,s,o,a,,c=0]=n,l=e-r,h=t-s;return ms(l*Uu(c)+h*Nu(c))<o+i&&ms(h*Uu(c)-l*Nu(c))<a+i}function Fu(n,e,t){let i=1/0,r=null;for(let s of n){let o=at[s.userData.model],a=n3(s.position.x-e,s.position.z-t);a<i&&a<(o.bike?2.45:3.9)&&(i=a,r=s)}return r}function k1(n,e,t,i,r,s=!1){let o=new wt;return Ci(o,e,s),o.position.set(t,.083,i),o.rotation.y=-r,n.add(o),o}function z1(n){return[[8,3.56,16,0],[4,-26.12,19,_r],[2,22.18,-5,0],[10,-3.67,52,_r],[5,46,35.71,_r/2],[9,-56,-35.47,-_r/2]].map(e=>k1(n,...e))}function B1(n){let e=new rc,t=-30-n,i=26+n,r=-32-n-(n<0?.57:0),s=32+n,o=4.6+n;e.moveTo(t+o,r),e.lineTo(i-o,r),e.absarc(i-o,r+o,o,-_r/2,0,!1),e.lineTo(i,s-o),e.absarc(i-o,s-o,o,0,_r/2,!1),e.lineTo(t+o,s),e.absarc(t+o,s-o,o,_r/2,_r,!1),e.lineTo(t,r+o),e.absarc(t+o,r+o,o,_r,1.5*_r,!1);let a=e.getLength(),c=Math.ceil(a*4),l=Array.from({length:c},(u,f)=>e.getPoint(f/c));function h(u){let f=(u%1+1)%1*c,m=Math.floor(f);return l[m%c].clone().lerp(l[(m+1)%c],f-m)}return{length:a,sample:h}}function G1(n,e){let t=B1(1.52),i=B1(-1.52),r=[[2,t,.087,6.2],[8,t,.533,4.35],[5,i,.262,-5.65],[9,i,.803,-4.2]].map(([h,u,f,m])=>{let d=k1(n,h,0,0,0,!0),x=null;at[h].bike&&(x=e(16758588),Vr(x,h===8?"40210":"30120"));let p={vehicle:d,rider:x,route:u,f,cruise:m,v:0};return s(p,0),p});function s(h,u){let{vehicle:f,rider:m,route:d,cruise:x}=h,p=Math.sign(x);h.f=(1+h.f+u*h.v*p/d.length)%1;let g=d.sample(h.f),_=d.sample(h.f+p*.002),b=d.sample(h.f-p*.002),S=Math.atan2(_.x-b.x,b.y-_.y);f.position.set(g.x,.083,g.y),f.rotation.y=-S;let E=Math.atan2(_.x-g.x,g.y-_.y)-S;Lc(f,h.v,Math.sin(E)*6,u,h.v<ms(x)-.3),m&&Qs(m,f,!0)}let o=null;function a(h){o=h,h&&r.forEach((u,f)=>{let[m,d]=h[f],x=(m-u.f+1.5)%1-.5;u.f=(u.f+x*(ms(x)>.025?1:.53)+1)%1,u.v=d})}function c(){return r.map(h=>[h.f,h.v])}function l(h,u){if(o){for(let m of r)s(m,h);return}let f=u.concat(r.map(m=>yr(m.vehicle)));for(let m of r){let[d,x,p,g,,_]=yr(m.vehicle),b=Nu(_),S=Uu(_),E=ms(m.cruise);for(let[v,y,M,T,,w=0]of f){let L=v-d,D=y-x,U=L*b-D*S;if(U<=0||U>13)continue;let z=ms(Uu(_-w)),F=ms(Nu(_-w));if(ms(L*S+D*b)>p+M*z+T*F+.16)continue;let R=U-g-T*z-M*F-.88;E=Math.min(E,Math.max(0,R*1.9))}m.v+=Ti.clamp(E-m.v,-h*13,h*2.35),s(m,h)}}return{drivers:r,step:l,sync:a,snapshot:c}}var Nu,Uu,_r,n3,ms,V1=yt(()=>{Cn();Dc();Lu();({sin:Nu,cos:Uu,PI:_r,hypot:n3,abs:ms}=Math)});function H1(n,e){return Ou(n+109)>7.65||e<-53.2||e>-37.82?0:e<=-40.22?.9:Ou(n+109)>5.98?0:Math.min(6,Math.ceil((-e-37.82)/.4))*.15}function W1({box:n,cyl:e,ball:t,block:i,solid:r,sign:s,scene:o,tree:a,rand:c}){function g(A,I,H,q,se,Y,oe,ge,Ee=0){let ae=document.createElement("canvas");ae.width=1024,ae.height=Math.max(110,Math.round(1024*se/q));let Fe=ae.getContext("2d"),nt=ae.height;Fe.fillStyle=ge,Fe.fillRect(0,0,1024,nt),Fe.strokeStyle=oe,Fe.lineWidth=4,Fe.strokeRect(9,9,1006,nt-18),Fe.fillStyle=oe,Fe.font="900 "+Math.round(nt*.69)+"px Arial, sans-serif",Fe.textAlign="center",Fe.textBaseline="middle",Fe.fillText(Y,512,nt*.56,951);let le=new sn(ae);le.colorSpace=Nt,le.anisotropy=4;let Ie=new Ye(new Yt(q,se),new Ot({map:le}));Ie.position.set(A,I,H),Ie.rotation.y=Ee,o.add(Ie)}let _=-64;n(14990216,_,.036,-45,26,.103,17.8),n(14005646,_,.052,-49.92,24,.097,8.95),i(15850428,_,1.89,-53.74,24,3.78,.28);for(let A of[-1,1])i(16179901,_+11.85*A,1.9,-50,.3,3.8,7.66);n(15194558,_,5.57,-50.98,24,3.72,5.55),i(16050383,_-11.84,1.9,-41.7,.3,3.8,8.94),n(15721421,_-10.21,5.63,-41.64,3.55,3.56,9.7);for(let[A,I]of[[3.32,292181],[3.65,16775661],[3.98,15883045],[7.15,292181],[7.48,16775661],[7.81,15883045]])n(I,_,A,-49.88,24.6,.34,9.19),n(I,_-9.47,A,-41.5,5.67,.34,9.65);for(let A of[3.18,7.01])n(16775661,_,A,-45.24,24.73,.073,.4),n(16775661,_-6.63,A,-41.51,.4,.073,9.88);for(let A=0;A<8;A++){let I=_-10.5+A*3;n(2575969,I,5.42,-48.16,2.66,2.53,.1);for(let H of[-1,0,1])n(16775661,I+.68*H,5.42,-48.06,.042,2.54,.08);if(n(16775661,I,6.18,-48.07,2.66,.074,.1),Ou(I-_)>3){n(14796702,I,1.6,-47.52,3,3.23,.19),r.push([I,-47.52,1.5,.12]),n(2439225,I,1.76,-47.38,2.27,1.73,.11);for(let H=-4;H<=4;H++)n(1588282,I+.247*H,1.76,-47.29,.058,1.69,.09)}}for(let A of[-1,1]){i(3498835,_+A*3.06,1.33,-48.22,.12,2.67,1.46,"wood");for(let I=0;I<2;I++)for(let H=0;H<3;H++){let q=_+A*(2.43+H*3.44),se=-49.36-I*1.81;i(11364149,q,.846,se,2.34,.123,.59,"wood"),i(7946023,q,.48,se+.68,2.36,.115,.38,"wood");for(let Y of[-1,1])n(2439225,q+.99*Y,.44,se,.082,.8,.082),n(2439225,q+.99*Y,.27,se+.68,.079,.41,.078);n(H%2?15883045:292181,q+.36,.93,se,.38,.059,.47)}}n(1588282,_,1.95,-53.5,7.85,2.4,.18),s("A  B  C   \u2022   \u0905  \u0906  \u0907   \u2022   \u0967  \u0968  \u0969",_,2.1,-53.34,7.3);for(let A=-4;A<=4;A++){let I=_+3*A;A!==0&&i(A<0?15883045:292181,I,1.64,-45.73,.29,3.28,.3),n(16775661,I,5.46,-45.73,.19,3.16,.21),A!==4&&n(1588282,I+1.5,4.54,-45.6,2.98,1.04,.12)}for(let A=0;A<3;A++){let I=-38.64-A*3;i(15883045,_-7,1.7,I-.94,.29,3.39,.32),n(16775661,_-7,5.45,I-.94,.2,3.02,.2),n(2575969,_-8.4,5.46,I,.12,2.51,2.65),n(2439225,_-6.87,4.54,I,.1,1.04,2.92),n(1588282,_-11.62,1.43,I,.16,2.85,2.65),n(292181,_-11.5,1.46,I,.12,2.32,1.79)}for(let A=0;A<3;A++)n(16775661,_+5.15+A*2.5,8.78,-47.31,.14,1.97,.14);n(5984839,_+7.65,9.82,-47.7,6.22,.16,3.37,-.08),g(_+7.63,8.87,-46.1,3.54,1.56,"DPS","#bd2c25","#fffbed"),g(_,3.83,-45.02,8.45,1.19,xp,"#bc3027","#fff8e6");function b(A,I,H){e(7751463,A,H/2,I,.3,H,.3),r.push([A,I,.16,.16,"wood"]);for(let q=0;q<19;q++)e(10253136,A,.22+q*H/20,I,.326,.047,.326);for(let q=0;q<11;q++){let se=q*2.4;for(let Y=0;Y<6;Y++){let oe=.27+Y*.35,ge=H+gi((Y+.5)*.65)*.61-Y*.12+q%3*.17,Ee=A+oe*gi(se),ae=I+oe*qi(se);t([2843705,4685625,3765809][q%3],Ee,ge,ae,.4+.23*gi(Y*.72),.18,.82,.21*Y-.53,se)}}for(let q=0;q<3;q++)t(9868601,A+.21*qi(q*2),H-.25,I+.21*gi(q*2),.25,.32,.25)}b(_-4.6,-43.3,6.3),b(_+4.68,-43.73,6.65);for(let A of[-1,1]){for(let I=0;I<34;I++){let H=A*(4.72+I*.217),q=-37.71-Math.pow(I/34,2)*1.46;n(13800554,_+H,.205,q,.25,.34,1.13),t(4486200,_+H,.43,q,.56,.46,.98);for(let se=0;se<3;se++)t([16742211,16765252,16775661,13447480][(se+I)%4],_+H,.61+c()*.15,q+c()*.81-.4,.148,.143,.161)}r.push([_+8.39*A,-38.21,3.85,1.21])}let S=_+9.33,E=-41.4;for(let[A,I,H,q]of[[.23,3.44,.36,12093539],[.45,3.63,.19,16775661],[.56,3.16,.06,6075835],[.86,.49,.87,15190168],[1.35,1.77,.21,16775661],[1.48,1.53,.08,6600902]])e(q,S,A,E,I,H,I);t(16773049,S,1.67,E,.31,.42,.31),r.push([S,E,1.73,1.73]),a(-48.6,-39.65);let v=-109,y=-46.65,M=16343848,T=14173466,w=14801097;n(12429183,v,.039,y,20,.113,19),n(w,v,.492,y,15.28,.995,13.01),i(M,v,3.12,-53,15.18,4.38,.34),n(M,v,5.65,y,15.26,1.93,13.04),n(2575969,v,7.57,y,14.98,2.22,12.93),n(M,v,8.89,y,15.49,.53,13.15);for(let A of[5.01,8.91])n(T,v,A,y,16.71,.24,14.36),n(M,v,A+.11,y,16.82,.16,14.48);for(let A of[-1,1]){i(M,v+7.46*A,3.1,y,.32,4.17,12.95),i(M,v+A*5.64,3.15,-40.32,3.86,4.1,.38);for(let I of[2.31,5.9])e(16775661,v+I*A,2.37,-37.9,.23,4.7,.23),r.push([v+I*A,-37.9,.12,.12]);n(M,v+A*4.14,4.63,-38.98,4.7,.27,3.17),n(T,v+A*4.14,4.41,-38.98,4.92,.19,3.34);for(let I=0;I<6;I++){let H=.15*(I+1);n(16775661,v+4.21*A,.088+H/2,-38.02-.4*I,3.57,H,.418);for(let q of[2.48,5.91])e(16775661,v+A*q,H+.56,-38.02-.4*I,.086,.97,.086)}for(let I of[2.48,5.91])r.push([v+I*A,-39,.085,1.15]),n(16775661,v+I*A,1.57,-39.02,.124,.12,2.61,.36);i(M,v+6.81*A,.58,-39.05,1.59,1.16,2.28);for(let I=-3;I<=3;I++)n(16775661,v+I*2.48,7.51,y+A*6.47,.108,2.54,.15),n(16775661,v+A*7.49,7.51,y+I*2.125,.143,2.54,.108);for(let I=-6;I<=6;I++)n(2439225,v+I*1.239,7.51,y+A*6.47,.032,2.25,.04),n(2439225,v+A*7.49,7.51,y+I*1.062,.043,2.25,.037);for(let I of[-3.65,0,3.65]){n(7684148,v+A*7.65,3.2,y+I,.11,1.66,1.3);for(let H=-2;H<=2;H++)n(16775661,v+A*7.73,3.2,y+I+.217*H,.07,1.63,.046);n(T,v+A*7.94,4.13,y+I,.78,.137,1.68)}for(let I of[2.84,5.72])n(9253406,v+A*I,5.93,-40.08,1.07,.53,.16);for(let I of[4.8,6.49]){n(7813427,v+A*I,3.05,-40.04,1.21,1.57,.26),n(16775661,v+A*I,2.24,-39.93,1.4,.13,.41);for(let H=-2;H<=2;H++)n(16775661,v+A*I+.22*H,3.06,-39.88,.055,1.59,.066)}}for(let A=0;A<6;A++){let I=(A+1)*.15;n(15657697,v,.088+I/2,-38.02-A*.4,4.91,I,.409)}g(v,5.05,-39.31,7.8,1.12,_p,"#fff4c7","#922c19"),e(M,v,9.38,y,9.25,.56,9.25);for(let A=0;A<20;A++){let I=Yi*A/10;e(16775661,v+4.31*gi(I),10.27,y+4.31*qi(I),.14,1.81,.14);for(let H=0;H<5;H++){let q=I+(H+.5)*Yi/50,se=.48-.32*gi(Yi*(H+.5)/5);n(M,v+4.29*gi(q),11.21-se/2,y+4.29*qi(q),.275,se,.23,0,q)}}e(M,v,11.34,y,9.45,.32,9.45),e(14128703,v,11.62,y,7.05,.45,7.05);let L=[[3.28,0],[3.4,.67],[3.32,1.37],[3,2.15],[2.47,2.8],[1.64,3.46],[.73,3.87],[.21,4.35],[0,4.49]],D=new Ye(new oc(L.map(A=>new Te(...A)),48),new bi({color:16550200,specular:16764289,shininess:28}));D.position.set(v,11.78,y),D.castShadow=!0,o.add(D);let U=[];for(let A=0;A<26;A++)for(let I=0;I<L.length-1;I++){let H=A*Yi/13;for(let[q,se]of[L[I],L[I+1]])U.push(v+gi(H)*(q+.025),11.78+se,y+qi(H)*(q+.025))}let z=new Ft;z.setAttribute("position",new rt(U,3)),o.add(new ja(z,new is({color:16764537}))),e(2439225,v,17.11,y,.052,2.6,.052);for(let A=0;A<3;A++)t(14128703,v,16.2+A*.28,y,.48-A*.11,.46,.48-A*.11);n(16775661,v,.967,y,14.65,.046,12.54);for(let A=-6;A<7;A++)n(12434352,v+A,1,y,.016,.009,12.36),n(12434352,v,1,y+A,14.68,.009,.016),n(14010031,v+A,.98,-52.73,.033,7,.078);for(let A of[-1,1]){n(16775661,v+7.25*A,2.83,y,.145,3.78,12.41),n(3172697,v+5.46*A,1.02,y,2.23,.02,11.25);for(let I=0;I<16;I++)n(14128703,v+5.46*A,1.034,y-5.23+I*.688,1.99,.012,.03)}n(16775661,v,2.88,-52.71,14.58,3.9,.16);for(let A=-2;A<=2;A++){let I=v+A*2.18;n(14800068,I,2.8,-52.57,1.88,2.49,.08),n(16775661,I,2.81,-52.5,1.76,2.38,.09);for(let H of[-1,1]){n(14128703,I+H*.79,2.62,-52.4,.038,1.74,.042);for(let q=0;q<8;q++){let se=q*Yi/16;n(14128703,I+H*.79*qi(se),3.5+.38*gi(se),-52.4,.18,.052,.044,0,0,-H*qi(se)*1.16)}}}let F={scene:o,box:n,cyl:e,ball:t,solid:r,block:i,enamel:g},R=v1(F),O=M1(F);function B({dx:A,altar:I,box:H,ball:q,cyl:se,block:Y,enamel:oe}){function ge(le){let Ie=document.createElement("canvas");Ie.width=Ie.height=256;let xe=Ie.getContext("2d");xe.fillStyle=le?"#eee6da":"#12705d",xe.fillRect(0,0,256,256);for(let re=0;re<6;re++)for(let Le=0;Le<6;Le++){let je=51.2*Le,He=51.2*re;xe.strokeStyle=le?"#b9b1aa":"#f6cd65",xe.lineWidth=3,xe.beginPath(),xe.moveTo(je-25.6,He),xe.lineTo(je,He-25.6),xe.lineTo(je+25.6,He),xe.lineTo(je,He+25.6),xe.closePath(),xe.stroke();for(let ot=0;ot<6;ot++){let lt=ot*Yi/3;xe.fillStyle=le?"#bc3731":"#c72d31",xe.beginPath(),xe.ellipse(je+qi(lt)*7,He+gi(lt)*7,6,3,lt,0,Yi*2),xe.fill()}xe.fillStyle="#f9d171",xe.beginPath(),xe.arc(je,He,4,0,2*Yi),xe.fill()}let me=new sn(Ie);return me.colorSpace=Nt,me.wrapS=me.wrapT=nr,me.repeat.set(3,2),new Si({map:me,side:ln,roughness:.68,emissive:le?3419169:1380876})}let Ee=new Ye(new Yt(7.5,6.18,28,20),ge(!1)),ae=Ee.geometry.attributes.position;for(let le=0;le<ae.count;le++)ae.setZ(le,-.43*qi(ae.getX(le)*.42)*qi(ae.getY(le)*.51)+.048*gi(ae.getX(le)*14));Ee.geometry.computeVertexNormals(),Ee.rotation.x=-Yi/2,Ee.position.set(A,3.72,I),o.add(Ee);let Fe=new Ye(new Yn(1,38,18,0,Yi*2,0,Yi/2),ge(!0));Fe.position.set(A,.88,I),Fe.scale.set(2.45,.91,1.16),o.add(Fe),Y(13684422,A,1.39,I,5.85,.79,3.32);for(let le of[-1,1]){for(let Ie of[-1,1]){let xe=A+le*3.37,me=I+Ie*2.47;se(13683636,xe,2.83,me,.15,3.66,.15),r.push([xe,me,.104,.104,"metal"]);for(let re of[1.34,2.86,4.16])se(14128703,xe,re,me,.27,.121,.27)}for(let Ie=-14;Ie<=14;Ie++)se(12303798,A+Ie*.216,1.49,I+le*1.92,.063,.95,.063);for(let Ie of[1.11,1.77,1.93])H(Ie===1.77?14128703:16775661,A,Ie,I+le*1.92,6.32,.062,.091);r.push([A,I+le*1.92,3.14,.057,"metal"])}for(let le=-9;le<=9;le++){let Ie=A+le*.379,xe=Ou(le)>6?3.28:1.04+.16*qi(le*1.63);se(14128703,Ie,4.53-xe/2,I+2.64,.035,xe,.035);for(let me=0;me<xe*8;me++)q(me%3?16749074:16761636,Ie+.018*gi(me*2),4.53-me*.125,I+2.64,.12,.168,.12);for(let me=0;me<2;me++)q(me?16750625:16763682,Ie,3.61+me*.22+.48*(le/9)**2,I+2.59,.388,.162,.175)}for(let le=0;le<36;le++)for(let Ie of[-1,1]){let xe=-2.26+.128*le,me=.38+.12*gi(le*.37),re=.91*Math.sqrt(Math.max(0,1-(xe/2.45)**2-(me/1.16)**2));q(le%4?16757768:13909291,A+xe,1.82+re,I+Ie*me,.159,.16,.165)}for(let le=-2;le<=2;le++){let Ie=A+le*1.15;se(14128703,Ie,3.95,I,.035,.79,.035),q(16768391,Ie,3.52,I,.24,.37,.24)}oe(A+4.47,2.33,I+2.56,2.18,.68,"Sayed Baba Dargah","#ffffdd","#11604d"),H(2439225,A+4.47,1.69,I+2.48,.07,1.43,.06);let nt=new kr(16769710,13,8,1.8);return nt.position.set(A,2.76,I+1.93),o.add(nt),nt}return R.userData.dargah=B(O),R}var gi,qi,Ou,Yi,xp,_p,yp=yt(()=>{Cn();cp();({sin:gi,cos:qi,abs:Ou,PI:Yi}=Math),xp="DPS Kiriharapur",_p="Gayatri Temple"});function Uc(n,e){return n<-97?H1(n,e):e<-49||e>-36.7||oa(n)>8.1?0:e<-39||oa(n)<=4?1.6:Math.max(0,Math.ceil((7.6-oa(n))/.36))*.16}function q1({scene:n,box:e,cyl:t,ball:i,sign:r,solid:s,tree:o,cream:a,iron:c,teal:l,red:h}){function x(R,O,B,A,I,H,q,se="stone"){e(R,O,B,A,I,H,q),s.push([O,A,I/2,q/2,se])}let p=557,g=()=>(p=p*16807%2147483647)/2147483647;function _(R,O,B,A,I,H=!1){let q=document.createElement("canvas");q.width=1024,q.height=Math.max(96,Math.round(1024*A/B)),I(q.getContext("2d"),q.width,q.height);let se=new sn(q);se.colorSpace=Nt,se.anisotropy=4;let Y=new Ye(new Yt(B,A),H?new Ot({map:se}):new bi({map:se,specular:7640747,shininess:41}));Y.position.set(0,R,O),n.add(Y)}function b(R,O,B){for(let I=0;I<B;I++){let H=I/B;R.fillStyle="rgb("+[74+110*H,154+64*H,164+50*H].join(",")+")",R.fillRect(0,I,O,1)}for(let I=0;I<31;I++)R.fillStyle="#fffee81c",R.beginPath(),R.ellipse(g()*O,g()*B*.6,O*(.04+g()*.14),g()*B*.12,-.16,0,eo*2),R.fill();function A(I,H,q,se,Y){let oe=I+Nc(se)*q,ge=H-X1(se)*q;if(R.strokeStyle="#21556880",R.lineWidth=Y*1.6,R.beginPath(),R.moveTo(I,H),R.lineTo(oe,ge),R.stroke(),Y>0)for(let Ee=-1;Ee<=1;Ee++)A(oe,ge,q*(.48+g()*.29),se+Ee*.6+g()*.5-.25,Y-1);else for(let Ee=0;Ee<7;Ee++)R.fillStyle=Ee%3?"#1e566123":"#3f746125",R.beginPath(),R.arc(oe+O*(g()-.5)*.09,ge+B*(g()-.5)*.15,g()*O*.018,0,2*eo),R.fill()}A(O*.64,B*1.1,B*.28,.18,5),A(O*.43,B*1.3,B*.32,-.21,4);for(let I=0;I<8;I++)for(let H=0;H<12;H++)R.fillStyle=(H+I)%4===0?"#16526518":"#ffffff0b",R.fillRect(H*O/12,I*B/8,O/12,B/8),R.strokeStyle="#203b4899",R.lineWidth=2,R.strokeRect(H*O/12,I*B/8,O/12,B/8)}let S=11384509,E=13312303;e(12171699,0,.031,-39.4,19,.1,9.6),e(15197919,0,11.75,-44,16.4,11.5,10),e(4209721,0,14.96,-44,16.65,5.55,10.24);for(let R=0;R<31;R++)e(5656653,0,12.35+R*.177,-38.83,16.66,.029,.1);_(9.53,-38.68,13.35,6.96,b),e(16775143,0,14.54,-38.59,13.42,3.13,.26);for(let R of[-1,1]){e(5742251,2.91*R,14.54,-38.36,4.73,2.52,.2);for(let O=-1;O<=1;O++)e(3490125,2.91*R+O*1.17,14.54,-38.24,.036,2.54,.04);e(3490125,2.91*R,14.34,-38.23,4.7,.036,.05);for(let O=0;O<7;O++)e(S,7.43*R,6.78+O*.88,-38.94,1.47,.04,.2);x(16775143,R*8.05,3,-44,.36,6,10),x(16775143,R*7.56,3,-39.18,.64,6,.44),x(9352123,R*5.79,3.73,-39.12,3.68,4.64,.16),x(16775143,R*4.02,3.67,-39.05,.26,4.8,.32);for(let O=1;O<=3;O++)e(c,R*(4+O*.96),3.74,-38.99,.044,4.7,.06);e(c,R*2.5,6.62,-38.39,.13,1,.11,.52),e(3490125,R*2.5,7.04,-38.22,1.02,.53,.21,-.45),e(a,R*2.5,7.1,-38.08,.94,.44,.04,-.45)}for(let R of[-5.95,0,5.95])for(let O=0;O<5;O++)for(let B=0;B<12;B++)e(7696232,R+(O-2)*.19,13.41+B*.2,-38.39,.095,.095,.07,0,0,eo/4);e(15986925,0,5.92,-38.78,16.67,1.47,1.48),_(5.92,-38,16.61,1.31,(R,O,B)=>{R.fillStyle="#faf9f4",R.fillRect(0,0,O,B),R.fillStyle="#c92735",R.beginPath(),R.moveTo(553,0),R.lineTo(O,0),R.lineTo(O,B),R.lineTo(489,B),R.fill();for(let A of[454,477])R.fillStyle="#38353a",R.beginPath(),R.moveTo(A,94),R.lineTo(A+51,15),R.lineTo(A+67,15),R.lineTo(A+16,94),R.fill();R.fillStyle="#c42129",R.font="900 66px Arial",R.fillText("Hero",55,71),R.fillRect(19,17,14,49),R.fillStyle="#353437",R.fillRect(35,35,13,45),R.fillStyle="white",R.textAlign="right",R.font="bold 42px Arial",R.fillText("KIRIHARAPUR",993,45),R.font="bold 30px Arial",R.fillText("GARAGE   /   \u0917\u0947\u0930\u093E\u091C",993,80)},!0),x(c,0,3.01,-48.88,16.2,6.02,.3),s.push([0,-36.8,4,.07,"metal"]),e(14473680,0,.83,-37.84,8,1.67,2.16),e(15197407,0,.82,-43.84,16,1.69,10.01),e(16775143,0,5.48,-44,16,.22,10),x(16775143,0,3.46,-38.38,.36,3.76,.38);for(let R=-9;R<=9;R++)e(S,R*.43,2.14,-36.76,.047,.99,.05);for(let R of[1.87,2.22,2.64])e(S,0,R,-36.76,8,.049,.061);for(let R of[-1,1]){e(2237737,R*1.98,.76,-36.72,3.7,1.27,.1);for(let B=0;B<10;B++){let A=7.42-B*.36,I=(B+1)*.16;e(9738135,R*A,.06+I/2,-37.86,.365,I,2.08),e(E,R*A,.044+I/2,-36.78,.37,I,.11),e(16775143,R*A,.068+I,-37.86,.366,.026,2),e(S,R*A,I+.55,-36.78,.043,1,.046)}s.push([R*5.8,-36.79,1.8,.08,"metal"]);for(let B of[.28,.63,1.05])e(S,5.8*R,B+.8,-36.78,4,.055,.063,0,0,-R*.4182);for(let B=0;B<18;B++)e(3489866,1.98*R,.23+B*.064,-36.655,3.56,.017,.03);for(let B=0;B<6;B++)e(a,5.32*R,5.325,-39.8-B*1.5,3.7,.056,.24),e(3490125,5.32*R,1.663,-39.8-B*1.5,4,.016,.023);let O=new wt;Ci(O,R===1?9:1),O.rotation.y=R<0?2.77:2.22,O.position.set(4.65*R,1.78,-42.49),n.add(O),e(3490125,4.65*R,1.692,-42.49,4.3,.11,5.7),e(E,4.65*R,1.75,-42.49,4.28,.02,5.68),s.push([4.65*R,-42.49,R===1?1.1:1.67,R===1?1.05:2.32])}r("11 MODELS   \u2022   GARAGE",0,3.97,-48.67,7.9),x(E,0,2.12,-46.57,4.6,1.03,1),e(16775143,0,2.67,-46.57,4.8,.13,1.22);for(let R=0;R<10;R++)e(a,R*1.51-6.8,5.29,-38.42,.32,.06,.3);let v=[0,-43,8.23,6.32,"stone"];for(let R of[-1,1]){let O=-87+8.08*R;for(let[B,A]of[[-185,-36.48],[-27.52,185]]){let I=(B+A)/2;s.push([-87,I,8.05,(A-B)/2,"water"]),e(13147494,O,.031,I,.89,.13,A-B)}for(let B=0;B<136;B++){let A=B*2.27-154;if(oa(A+32)<6)continue;let I=O+R*(g()*.57-.2);i(B%2?9868158:12690297,I,.09,A,.7+g()*.8,.26+g()*.42,1.44);for(let H=0;H<6;H++)e(H%2?5535816:8624949,I+g()*.43,.34,A+g()*.75,.052,.82+g()*.54,.064,.24*H,0,.35-g()*.7)}}let y=new Yt(16,360,20,360);y.rotateX(-eo/2);let M=new Ye(y,new bi({color:3312794,shininess:47,specular:10078924,vertexColors:!0}));M.position.set(-87,.11,0),M.receiveShadow=!0,n.add(M);let T=y.attributes.position,w=new Float32Array(T.count*3);for(let R=0;R<T.count;R++){let O=oa(T.getX(R)/8);new Ge(10017006).lerp(new Ge(15663034),O*O).multiplyScalar(.76+g()*.3).toArray(w,3*R)}y.setAttribute("color",new Mn(w,3));let L=new Xn(new Yt,new Ot({color:9754574,transparent:!0,opacity:.69}),185),D=new Gt;for(let R=0;R<185;R++)D.rotation.x=-eo/2,D.position.set(-94+g()*14,.17,-94+g()*122),D.scale.set(.22+g()*1.4,.023+g()*.055,1),D.updateMatrix(),L.setMatrixAt(R,D.matrix);n.add(L);function U(R){for(let O=0;O<T.count;O++){let B=T.getX(O),A=T.getZ(O);T.setY(O,.036*Nc(2*B+.86*A-R*2)+.014*X1(A*2.1-R*3.4))}T.needsUpdate=!0,y.computeVertexNormals(),L.position.z=R*.51%6,L.position.x=.38*Nc(R*.65)}e(6777447,-87,.073,-32,20,.056,9.4);for(let R=-4;R<=4;R++)e(a,-87+R*2.14,.107,-32,1.23,.012,.135);for(let R of[-1,1]){let O=-32+4.43*R;x(3490125,-87,.26,O,20,.42,.24,"metal"),e(14141096,-87,.089,O-R*.52,20,.107,.9),e(a,-87,1.24,O,20,.075,.08);for(let B=0;B<=20;B++){let A=-97+B,I=1.2+Nc(B*eo/20)*3.44;if(e(3498613,A,.53+I*.5,O,.09,I-.67,.096),e(B%2?3490125:15909696,A,.35,O-R*.13,.98,.32,.042),B===20)continue;let H=1.2+Nc((B+1)*eo/20)*3.44-I;e(l,A+.5,I+H*.5,O,Math.hypot(1,H)+.014,.25,.33,0,0,Math.atan(H))}for(let B of[-1,1]){let A=-87+9.94*B;e(h,A,1.19,O,.73,2.36,.73),e(a,A,2.41,O,.94,.2,.94),i(16768130,A,2.8,O,.54,.64,.54)}}let z=W1({box:e,cyl:t,ball:i,block:x,solid:s,sign:r,scene:n,tree:o,rand:g});return{flow:U,garageBoundary:v,templeBoundary:[-109,-45.5,7.7,7.62,"stone"],lamp:z}}var eo,Nc,X1,oa,Bu,Y1=yt(()=>{yp();Cn();Dc();({PI:eo,sin:Nc,cos:X1,abs:oa}=Math);Bu=(n,e)=>oa(n)<8.45&&e>=-49&&e<=-33.1});function Z1(n,e){let t=n.map(([r,s,o,a,c])=>[r,s,o,a,c||"stone"]).filter(r=>r[0]!==50||r[1]!==-65),i=(r,s,o=.19,a="metal")=>t.push([r,s,o,o,a]);e.forEach(([r,s])=>i(r,s,.25,"wood"));for(let r=2;r<9;r++)i(-4.4,r*14-57,.12);for(let r of[-1,1]){for(let s of[-60])i(s+r*2,26);i(17+r*2,11)}for(let r=-2;r<=2;r++)i(60+r*3.1,48,.42);t.push([-8,64,1.82,4.12,"metal"]);for(let[r,s]of[[-3.6,1],[3.65,-13],[-3.7,-23]])t.push([r,s,.55,1.08,"wood"]);return t}function to(n,e,t,i,r,s=[]){let o=at[i],a=o.width/2+.09,c=o.length/2+.095,l=xs(t),h=_s(t),u=null;function f(m,d,x,p,g,_=0,b){let S=n-m,E=e-d;if(on(S)>x+p+c+a||on(E)>x+p+c+a)return;let v=xs(_),y=_s(_),M=1/0,T,w;for(let[L,D]of[[h,l],[-l,h],[y,v],[-v,y]]){let U=L*S+D*E,z=a*on(L*h+D*l)+c*on(D*h-L*l)+x*on(L*y+D*v)+p*on(D*y-L*v)-on(U);if(z<=0)return;z<M&&(M=z,T=L*(Fc(U)||1),w=D*(Fc(U)||1))}(!u||M>u.depth)&&(u={nx:T,nz:w,depth:M,kind:g,target:b})}if(on(n)>142||on(e)>143)return{nx:on(n)>142?-Fc(n):0,nz:on(e)>143?-Fc(e):0,kind:"edge",depth:1};if(j1((n-50)/17.5,(e+65)/16)<1){let m=j1(n-50,e+65)||1;return{nx:(n-50)/m,nz:(e+65)/m,kind:"water",depth:.1}}for(let m of r)on(n-m[0])<m[2]+4&&on(e-m[1])<m[3]+4&&f(...m);for(let m of s)f(...m);return u}function $1(n){let e=80,t=0,i=[],r,s,o,a,c,l=!1,h=new Sn,u=new Ot,f=new Xn(h,u,e),m=new Gt;f.frustumCulled=!1,f.count=0,n.add(f);function d(){if(globalThis.AudioContext){if(!r){r=new AudioContext,o=r.createGain(),o.gain.value=0,s=r.createOscillator(),s.type="sawtooth",a=r.createBiquadFilter(),a.frequency.value=140,s.connect(a).connect(o).connect(r.destination),s.start(),c=r.createBuffer(1,Math.round(r.sampleRate*.45),r.sampleRate);let b=c.getChannelData(0);for(let S=0;S<b.length;S++)b[S]=Math.random()*2-1}r.state==="suspended"&&r.resume().catch(()=>{})}}function x(b,S,E,v,y=!0){let M=E==="water",T=E==="soft",w=E==="wood",L=M?[8644863,14614527,5414600]:w||T?[12417339,16767619,11367992]:[16749090,16772231,16776162,6377538];for(let B=0;B<9+26*v;B++){let A=Math.random()*6.28,I=1+Math.random()*5*v;i[t++%e]={x:b,z:S,y:M?.2:.55,vx:I*xs(A),vz:I*_s(A),vy:1.4+Math.random()*(2.5+4*v),life:.25+Math.random()*.53,color:L[B%L.length],size:M?.125:T||w?.096:.058}}if(!y||!r||l)return;let D=r.currentTime,U=r.createBufferSource(),z=r.createBiquadFilter(),F=r.createGain();U.buffer=c,z.frequency.value=M?1400:T?350:w?850:3800,z.frequency.exponentialRampToValueAtTime(110,D+.29),F.gain.setValueAtTime(.17+.4*v,D),F.gain.exponentialRampToValueAtTime(1e-4,D+.35),U.connect(z).connect(F).connect(r.destination),U.start();let R=r.createOscillator(),O=r.createGain();R.frequency.value=120,R.frequency.exponentialRampToValueAtTime(38,D+.17),O.gain.value=.11+.13*v,O.gain.exponentialRampToValueAtTime(.001,D+.23),R.connect(O).connect(r.destination),R.start(),R.stop(D+.26)}let p=0;function g(b){if(!r||l||r.currentTime<p)return;let S=r.currentTime;p=S+.48;for(let E of b?[1560,2473,3451]:[335,426]){let v=r.createOscillator(),y=r.createGain();v.type=b?"sine":"triangle",v.frequency.value=E,y.gain.setValueAtTime(1e-4,S),y.gain.exponentialRampToValueAtTime(b?.062:.097,S+.008),b||y.gain.setValueAtTime(.097,S+.29),y.gain.exponentialRampToValueAtTime(1e-4,S+(b?1.07:.36)),v.connect(y).connect(r.destination),v.start(S),v.stop(S+1.1)}}function _(b,S,E,v){if(o){let M=on(E)/at[v].top;o.gain.setTargetAtTime(S&&!l&&!at[v].bike?.027+M*.028:0,r.currentTime,.045),s.frequency.setTargetAtTime(([42,61,36,31,48,45,34,68][v]||42)+M*65+M*3%1*27,r.currentTime,.08),a.frequency.setTargetAtTime(114+M*280,r.currentTime,.07)}let y=0;for(let M of i)if(M.life>0){M.life-=b,M.vy-=12*b,M.x+=M.vx*b,M.z+=M.vz*b,M.y+=M.vy*b,M.y<.11&&(M.y=.11,M.vy=on(M.vy)*.32),m.position.set(M.x,M.y,M.z),m.rotation.set(M.life*13,M.vz,M.life*9);let T=M.size*Oc(M.life*5,0,1);m.scale.set(T,T*2,T),m.updateMatrix(),f.setMatrixAt(y,m.matrix),f.setColorAt(y++,new Ge(M.color))}f.count=y,y&&(f.instanceMatrix.needsUpdate=!0,f.instanceColor.needsUpdate=!0)}return{burst:x,horn:g,wake:d,update:_,mute(b){l=b,o&&l&&o.gain.setTargetAtTime(0,r.currentTime,.01)}}}var xs,_s,on,j1,Fc,vp,Mp,Oc,ku,J1=yt(()=>{Cn();Dc();({sin:xs,cos:_s,abs:on,hypot:j1,sign:Fc,min:vp,max:Mp}=Math),Oc=(n,e,t)=>Mp(e,vp(n,t));ku=class{constructor(){this.reset()}reset(){this.v=0,this.steer=0,this.shock=0,this.delay=0,this.damage=0,this.brake=!1}step(e,t,i,r,s,o,a,c,l,h,u){let f=at[r];this.steer+=(s-this.steer)*(1-Math.exp(-c*10)),this.delay-=c,this.shock=Mp(0,this.shock-c*2.65),this.brake=a||o*this.v<0;let m=f.top*(1-this.damage*.004),d=a?0:o*(o<0?m*.35:m),x=a?22:this.brake?17:o?f.power:3.7+on(this.v)*.13;(this.delay<.22||a)&&(this.v+=Oc(d-this.v,-x*c,x*c));let p=Mp(1,Math.ceil(on(this.v)*c/.29));for(let g=0;g<p;g++){let _=this.v,b=i+this.steer*f.steer*Oc(_/4,-1,1)*c/p/(1+on(_)*.026),S=e+xs(b)*_*c/p,E=t-_s(b)*_*c/p,v=to(S,E,b,r,l,h);if(!v){e=S,t=E,i=b;continue}let y=to(e,t,i,r,l,h);if(y&&y.depth>v.depth){e=S,t=E,i=b;continue}let M=on(_)*(.37+.63*on(xs(b)*v.nx-_s(b)*v.nz)),T=Oc(M/19,.12,1);if(this.delay<=0&&on(_)>.28){this.shock=T,this.delay=.43,this.damage=vp(100,this.damage+(v.kind==="soft"?0:Math.round(M*.97)));let L=Fc(_)*f.length*.48,D=Oc(-v.nx*_s(i)-v.nz*xs(i),-1,1)*f.width*.5;u(e+L*xs(i)+D*_s(i),t-L*_s(i)+D*xs(i),v.kind,T,v.target)}this.v=-_*(v.kind==="soft"?.1:.27);let w=vp(.25,on(_)*.038);to(e+v.nx*w,t+v.nz*w,i,r,l,h)||(e+=v.nx*w,t+=v.nz*w);break}return{x:e,z:t,yaw:i}}}});function Sp(n,e){let t=n.firstElementChild,i={x:0,y:0,id:null,reset:r};function r(){i.x=i.y=0,i.id=null,t.style.transform="translate(0,0)",n.classList.remove("held")}function s(o){if(o.pointerId!==i.id)return;let a=Ec(n),c=a.width*.335;if(!c)return;let l=(ti(o)-a.left-a.width/2)/c,h=(a.top+a.height/2-pr(o))/c,u=Math.hypot(l,h),f=Math.max(1,u),m=Math.max(0,Math.min(1,(u-.12)/.88))/(u||1);i.x=l*m,i.y=h*m,t.style.transform="translate("+l/f*c+"px,"+-h/f*c+"px)"}return n.onpointerdown=o=>{i.id===null&&(o.preventDefault(),e(),i.id=o.pointerId,n.setPointerCapture(o.pointerId),n.classList.add("held"),s(o))},n.onpointermove=s,n.onpointerup=n.onpointercancel=n.onlostpointercapture=o=>{o.pointerId===i.id&&r()},i}var K1=yt(()=>{na()});function bp(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let r=new sn(i);return r.colorSpace=Nt,r.anisotropy=8,r}function i3(){return bp(1024,1024,(n,e,t)=>{let i=n.createImageData(e,t),r=new Float32Array(e*t);for(let s=4;s<=512;s*=2){let o=Float32Array.from({length:s*s},()=>jt()-.5);for(let a=0;a<t;a++){let c=a*s/t,l=c|0,h=c-l,u=(l+1)%s;for(let f=0;f<e;f++){let m=f*s/e,d=m|0,x=m-d,p=(d+1)%s;r[a*e+f]+=25*((1-h)*((1-x)*o[l*s+d]+x*o[l*s+p])+h*((1-x)*o[u*s+d]+x*o[u*s+p]))}}}for(let s=0;s<r.length;s++){let o=Math.abs(s%e/e-.5+.007*Ri(2*zu*s/r.length)),a=r[s]*.66+jt()*21-9-26*o-15*Math.exp(-(((o-.108)/.022)**2))-29*Math.max(0,o-.3)*4;i.data.set([216+a,176+a,127+a,255],s*4)}n.putImageData(i,0,0);for(let s=0;s<7800;s++){let o=jt()*e,a=jt()*t,c=jt()**3*3.9+.5;o>210&&o<814&&(c*=.46),n.fillStyle="#72411e58",n.fillRect(o,a,c*1.7,c),n.fillStyle="#fff5c566",n.fillRect(o,a-c*.4,c*1.45,c*.52)}})}function ex({scene:n,sky:e,roads:t,trees:i,box:r,ball:s,cyl:o,lamps:a}){e.material.fragmentShader=`
 varying vec3 v;uniform float day;
 float hash(vec2 p){vec3 t=fract(p.xyx*.1031);t+=dot(t,t.yzx+33.33);return fract((t.x+t.y)*t.z);}
 float cloudNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 void main(){
 vec3 d=normalize(v);
 float y=max(.0,d.y);
 vec3 c=mix(vec3(1.,.87,.68),vec3(.19,.61,.86),smoothstep(-.04,.42,y));
 vec2 uv=d.xz/(y+.065)*1.2;
 float a=distance(d,normalize(vec3(-.39,.28,-1.)));
 float m=cloudNoise(uv)*.54+cloudNoise(uv*2.7)*.27+cloudNoise(uv*5.1)*.13+cloudNoise(uv*12.)*.06;
 c=mix(c,vec3(1.,.969,.89),smoothstep(.51,.71,m)*smoothstep(.04,.25,y)*.94);
 c+=vec3(1.,.77,.41)*(.065/max(.05,a)+1.-smoothstep(.045,.048,a));
 vec3 moon=mix(vec3(.105,.18,.30),vec3(.014,.034,.112),smoothstep(0.,.62,y))+(.009/max(.01,a)+1.-smoothstep(.034,.036,a))*vec3(.78,.92,1.);
 gl_FragColor=vec4(mix(moon,c,day),1.);}`;let c=i3();c.wrapT=nr,t.forEach(([S,E,v,y],M)=>{let T=Math.hypot(v-S,y-E)+7.9,w=new Yt(9.95,T),L=w.attributes.uv;for(let U=0;U<L.count;U++)L.setY(U,L.getY(U)*T/10);let D=new Ye(w,new Un({map:c}));D.rotation.order="YXZ",D.rotation.x=-zu/2,D.rotation.y=Math.atan2(v-S,y-E),D.position.set((S+v)/2,.069+M*65e-5,(E+y)/2),D.receiveShadow=!0,n.add(D)});let l=bp(512,512,S=>{for(let E=0;E<156;E++){let v=jt()*6.28,y=Math.sqrt(jt())*200,M=256+no(v)*y,T=256+Ri(v)*y;for(let w=0;w<16;w++){let L=jt()*6.28,D=jt()*49;S.fillStyle=["#47732d","#729737","#8cb141","#b0ca4f","#648b2b","#4e832d"][Math.floor(jt()*6)],S.beginPath(),S.ellipse(M+D*Ri(L),T+D*no(L),4+jt()*5,11+jt()*10,-L,0,2*zu),S.fill()}}}),h=new Xn(new Yt,new Un({map:l,alphaTest:.46,side:ln}),i.length*24),u=new Gt,f=0;for(let[S,E,v,y]of i)if(!(Math.abs(S)>105||Math.abs(E)>111)){for(let M=0;M<24;M++){let T=M*2.4,w=Math.sqrt(jt())*v*.54;u.position.set(S+w*no(T),v+1.36-w*.57+jt(),E+w*Ri(T)),u.rotation.set(jt()-.55,T+1.4,jt()*3),u.scale.setScalar(2.8+jt()*2.45),u.updateMatrix(),h.setMatrixAt(f++,u.matrix)}if(y!=="crown")for(let M=0;M<4;M++)o(7557433,S+.5*no(M*1.57),v*.62,E+.5*Ri(M*1.57),.23,v*.5,.21,.5*Ri(M*1.57),0,-.5*no(M*1.57))}h.count=f,h.receiveShadow=!0,h.castShadow=!0,n.add(h);for(let S=0;S<2600;S++){let E=S%2?1:-1,v=(3.65+jt()*1.47)*E,y=-31+jt()*60;if(Math.abs((y+87)%14-7)<2.1)continue;let M=.09+jt()**3*.39;r(jt()>.5?9084215:11972419,v,M*.5+.07,y,.036,M,.043,0,jt(),jt()-.5)}for(let S=-54;S<54;S++)for(let E of[-1,1])r(S%3?12157014:12946273,E*4.75,.13,S*.54,.34,.16,.51,0,.035*Ri(S),0);let m=bp(128,128,S=>{let E=S.createRadialGradient(64,64,1,64,64,64);E.addColorStop(0,"#ffed9f"),E.addColorStop(.23,"#ffb84388"),E.addColorStop(1,"#ff922400"),S.fillStyle=E,S.fillRect(0,0,128,128)}),d=[],x=new Ot({color:16757566});for(let S of[-18,-3,12,25]){let E=new Or(new or({map:m,transparent:!0,blending:Vs,depthWrite:!1}));E.position.set(-3.69,5.15,S+.15),E.scale.setScalar(4),n.add(E),d.push(E);let v=new Ye(new Yt(11,11),new Ot({map:m,transparent:!0,blending:Vs,depthWrite:!1}));v.rotation.x=-zu/2,v.position.set(-3,.104,S),d.push(v),n.add(v)}for(let[S,E,v,y]of a){let M=new Ye(new Yt(1.43,1.37),x);M.position.set(S,E,v),M.rotation.y=y,n.add(M)}let p=[];for(let S=0;S<9;S++){let E=new wt;for(let v of[-1,1]){let y=new Ye(new ar(.13,.75,4),new Ot({color:4734009}));y.geometry.translate(0,.37,0),E.add(y)}p.push(E),n.add(E)}let g=new Ft,_=[];for(let S=0;S<480;S++)_.push(jt()*64-32,jt()*5,jt()*66-33);g.setAttribute("position",new rt(_,3));let b=new Os(g,new rs({color:16771704,size:.085,map:m,transparent:!0,depthWrite:!1,blending:Vs}));return n.add(b),(S,E,v)=>{h.visible=v,b.visible=v,x.visible=E<.49;for(let y of d)y.material.opacity=1-E;b.position.set(Ri(S*.33)*1.7,.4+.34*Ri(S),no(S*.39)),b.material.opacity=1-.55*E,p.forEach((y,M)=>{y.position.set(25*Ri(S*.13+M*.049)+M*.61,11+M*.39+Ri(M+S),-31+8*no(S*.13)-M),y.rotation.y=S*.13,y.children[0].rotation.z=1.36+.49*Ri(S*6+M),y.children[1].rotation.z=-y.children[0].rotation.z})}}var zu,Ri,no,Q1,jt,tx=yt(()=>{Cn();({PI:zu,sin:Ri,cos:no}=Math),Q1=39,jt=()=>(Q1=Q1*16807%2147483647)/2147483647});function nx({box:n,cyl:e,ball:t,sign:i,solid:r,obj:s,iron:o,cream:a,teal:c,red:l,pi:h}){let u=3834517,f=15046187,m=16760334,d=7881264;function x(p,g,_,b,S){let E=_*3.4;r.push([p,g,E/2+.15,4.23]),n(b,p,3.72,g-.8,E,7.44,6.4);for(let v=0;v<=_;v++){let y=p-E/2+v*3.4;n(a,y,3.69,g+3.75,.34,7.31,.38);for(let M of[.44,3,4.14,6.72])n(b,y,M,g+3.75,.52,.28,.55);if(v!==_){for(let M of[1.5,5.24]){n(a,y+1.7,M,g+2.42,1.95,2.74,.12),n(c,y+1.7,M,g+2.52,1.72,2.59,.1),n(o,y+1.7,M+.35,g+2.6,1.43,1.08,.06);for(let T=-3;T<=3;T++)n(a,y+1.7+T*.2,M+.35,g+2.66,.035,1.06,.03)}for(let M=1;M<12;M++)e(a,y+M*.28,4.3,g+3.75,.091,.93,.091);for(let M=0;M<9;M++)for(let T of[-1,1]){let w=.75-.74*Math.sqrt(1-((9-M)/9)**2);n(a,y+1.7+T*(1.53-M*.18),7.22-w*.5,g+3.75,.19,w+.12,.38)}}}for(let v of[.23,3.68,7.42])n(a,p,v,g,E+.86,.23,8.59),n(b,p,v+.13,g,E+1,.1,8.72);n(a,p,4.82,g+3.76,E,.14,.25),n(b,p,7.94,g+3.82,E,.84,.27);for(let v of[-1,1])n(a,p+v*E*.49,8,g+3.8,.5,1.3,.52);i(S,p,3.5,g+4.46,Math.min(7.8,E*.8))}x(-27,-44,4,14852164,"Kiriharapur  \u2022  Bazaar"),n(d,-5.8,.61,-28,3.4,1.18,1.57);for(let p of[-1,1])e(o,-5.8+p*1.53,1.53,-28,.13,3.06,.13);for(let p=0;p<18;p++){let g=p%2?l:a;n(g,-7.7+p*.22,2.9,-28,.22,.099,2.85,.16),t(g,-7.7+p*.22,2.63,-26.65,.23,.37,.1)}i("\u091A\u093E\u092F  \u2022  \u092E\u0938\u093E\u0932\u093E \u091A\u093E\u092F",-5.8,2.97,-26.56,3.16);for(let p=0;p<8;p++)e(a,-6.2+p*.24,1.33,-27.6,.17,.23,.17);t(o,-6.96,1.45,-27.7,.73,.6,.65),e(o,-6.96,1.78,-27.7,.34,.07,.34);for(let p of[-1,1])e(o,3.82+p*.6,.48,-6.75,.91,.09,.91,0,0,h/2),e(d,3.82+p*.6,.48,-6.75,.73,.1,.73,0,0,h/2);n(u,3.82,.98,-6.75,1.46,.26,2.57);for(let p=0;p<3;p++){n(d,3.82,1.16,-7.55+p*.8,1.43,.16,.79);for(let g=0;g<6;g++)for(let _=0;_<3;_++)t([16737060,m,7908907][p],3.24+g*.23,1.3,-7.8+p*.8+_*.23,.244,.25,.244)}r.push([39,-56,3.1,3.1]),n(12016440,39,6,-56,5,12,5);for(let p of[.5,6,8,12])n(a,39,p,-56,5.94,.29,5.94);for(let p of[-1,1])for(let g of[-1,1])e(a,39+p*2.3,7,-56+g*2.3,.47,14,.47);for(let p=0;p<4;p++){let g=p*h/2,_=Math.sin(g),b=Math.cos(g);e(o,39+_*2.52,10,-56+b*2.52,3.59,.12,3.59,h/2,0,g),t(a,39+_*2.6,10,-56+b*2.6,3.19,3.19,.16,0,g),n(o,39+_*2.7,10.51,-56+b*2.7,.13,1.21,.13),n(o,39+_*2.7+.4*b,10,-56+b*2.7-.4*_,.9,.12,.13,0,g)}s(3,4357488,39,14,-56,8.1,3.92,8.1),t(m,39,16,-56,.5,.62,.5);for(let p of[-1,1])for(let g of[-1,1])e(u,-8+p*1.6,1.7,64+g*3.95,.18,3.4,.18);n(c,-8,3.47,64,4.2,.23,9.2),n(a,-9.57,1.8,64,.17,3.2,7.8),n(d,-8.7,.6,64,.88,.2,7.4),i("Kiriharapur Bus Stand",-5.86,3.27,64,6,h/2);for(let p of[-1,1])n(o,-8.7,.27,64+p*3,.64,.58,.24);n(12799270,7,1.56,63,2.95,2.44,10),n(a,7,2.64,63,3,1.49,10.04);for(let p of[-1,1]){for(let g of[-1,1])e(o,7+p*1.43,.6,63+g*3.35,1.26,.29,1.26,0,0,h/2);for(let g=0;g<7;g++)n(3426645,7+p*1.52,2.57,59+g*1.33,.06,1.16,1.17);n(o,7,2.59,63+p*5.04,2.78,1.13,.08)}r.push([7,63,1.57,5.11]),n(11499080,60,.09,54,20,.07,19);for(let p=-26;p<=26;p++)n(p%2?9852471:12218953,60+p*.36,2.65,45,.35,5.3,.21);r.push([60,45,9.5,.21]);for(let p of[-1,1])n(o,60+p*7,3.1,45,.27,6.2,.27);i("PAINTBALL  \u2022  5 TARGETS",60,5.58,45.21,8.7);for(let p=0;p<5;p++){let g=60+(p-2)*3.1;e(o,g,1.16,48,.12,2.32,.12),n(a,g,.17,61,1.72,.075,.18)}}var Tp,ix=yt(()=>{yp();Tp=[[0,-24,"Hero Garage",0],[3.95,-25.65,"\u092A\u092A\u094D\u092A\u0942 \u092A\u093E\u0928 \u092D\u0902\u0921\u093E\u0930",.82],[-3.95,-25.65,"Chai junction",-.73],[-27,-34.82,"Samosa & jalebi",0],[1.65,-6.75,"Fruit cart",1.57],[-64,-32,xp,0],[-75.5,-32,"River bridge",-Math.PI/2],[-109,-31,_p,0],[26,-56,"Clock tower",1.57],[0,64,"Bus stand",-1.57],[60,62,"Paintball range",0]]});var rx,sx=yt(()=>{rx={kty:"EC",x:"OvO9DI5HuTTLARlsRwWykw6t-nqNEpoI9B-UnDmStvQ",y:"98lkcl1QeALMysCJmc5JtOuMBaGIJUh6xxAt7yF-QC0",crv:"P-256"}});async function Rp(n){try{return!Array.isArray(n?.proof)||n.proof.length!==64||typeof n.request!="object"?!1:(ox??=crypto.subtle.importKey("jwk",rx,r3,!1,["verify"]),await crypto.subtle.verify(s3,await ox,new Uint8Array(n.proof),new TextEncoder().encode(JSON.stringify(n.request))))}catch{return!1}}function ax(n,e,t,i){let r=Gu(),s=!1,o=!1,a,c="",l=setTimeout(()=>{s||n.close()},12e3);function h(f){if(!n.open)return;let m=t(),d=JSON.stringify(m);(f||c!==d)&&(n.send({kind:"roster",room:e,nonce:r,rows:m,ack:f}),c=d)}function u(){clearTimeout(l),clearInterval(a)}n.on("close",u),n.on("error",u),n.on("open",()=>n.send({kind:"challenge",nonce:r,room:e})),n.on("data",async f=>{let m=f?.request;if(o||m?.nonce!==r||m?.room!==e)return;o=!0;let d=await Rp(f);if(o=!1,!n.open)return;if(!d){u(),n.close();return}if(r=Gu(),!s){if(m.command!=="list"){n.close();return}clearTimeout(l),s=!0,h("Ready"),a=setInterval(()=>h(),900);return}if(!t().find(p=>p.session===m.target)||!["move","remove"].includes(m.command)||m.command==="move"&&(!Cp(m.to)||m.to===e)){h("Action declined. Refresh the roster.");return}h(m.command==="remove"?"Removal sent":"Transfer sent"),i(f)})}var wp,Ap,Ep,Cp,Gu,r3,s3,ox,cx=yt(()=>{sx();wp="kiriharapur-benjaminlinus3301-v6-main",Ap=4,Ep=n=>typeof n=="string"&&/^[A-F0-9]{12}$/.test(n),Cp=n=>Ep(n)||Number.isInteger(n)&&n>=1&&n<=Ap,Gu=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,"0")).join(""),r3={name:"ECDSA",namedCurve:"P-256"},s3={name:"ECDSA",hash:"SHA-256"}});function hx(){let n=new Map,e=new Map;function t(){n.clear(),e.clear()}function i(r){let s=new Map;for(let[c,l]of r)s.set(c,{...l,riding:null,seat:0,occupancy:l.drive?1:0});for(let c of e.keys())s.has(c)||e.delete(c);let o=new Map;function a(c,l){let h=s.get(c),u=s.get(l.id);if(!h||h.drive||!u?.drive||u.trip!==l.trip||h.request!==l.id||h.ticket!==l.ticket||h===u)return!1;let f=o.get(l.id)||new Set;if(!l.seat){if(h.height>.35||Math.hypot(u.x-h.x,u.z-h.z)>4.35||Math.abs(u.speed)>1.55)return!1;for(let m=1;m<lx(u.model);m++)if(!f.has(m)){l.seat=m;break}}return!l.seat||l.seat>=lx(u.model)||f.has(l.seat)?!1:(o.set(l.id,f.add(l.seat)),Object.assign(h,{riding:l.id,seat:l.seat,x:u.x,z:u.z,yaw:u.yaw,height:0,walk:!1,sit:0,armed:!1,gesture:null,meal:null}),u.occupancy++,!0)}for(let[c,l]of n)a(c,l)||n.delete(c);for(let[c,l]of s){if(!l.request||!l.ticket||e.get(c)===l.ticket)continue;e.set(c,l.ticket);let h={id:l.request,ticket:l.ticket,trip:s.get(l.request)?.trip};a(c,h)&&n.set(c,h)}return s}return{update:i,clear:t}}var lx,ux=yt(()=>{lx=n=>n>=8?2:4});function o3(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n){let s=new Uint8Array(r.buffer,r.byteOffset,r.byteLength);t.set(s,i),i+=r.byteLength}return t}function Dp(n){return new Ip(n).unpack()}function Np(n){let e=new Lp,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var Pp,Ip,Lp,fx=yt(()=>{Pp=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return o3(e).buffer}};Ip=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,r="",s,o;for(;i<e;)s=t[i],s<160?(o=s,i++):(s^192)<32?(o=(s&31)<<6|t[i+1]&63,i+=2):(s^224)<16?(o=(s&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(o=(s&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),r+=String.fromCodePoint(o);return this.index+=e,r}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let r=this.unpack();t[r]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,r=e&8388607|8388608;return(t===0?1:-1)*r*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,r=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(r-20)+t*2**(r-52);return(i===0?1:-1)*o}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},Lp=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=r=>{if(r<t){let s=this.pack(e[r]);return s instanceof Promise?s.then(()=>i(r+1)):i(r+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),r=e/2**i-1,s=Math.floor(r*2**52),o=2**32,a=t<<31|i+1023<<20|s/o&1048575,c=s%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let r=s=>{if(s<t.length){let o=t[s];if(e.hasOwnProperty(o)){this.pack(o);let a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>r(s+1))}return r(s+1)}};return r(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new Pp,this._textEncoder=new TextEncoder}}});function aa(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function vr(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Bc("Unable to polyfill events");return}let r=n.RTCPeerConnection.prototype,s=r.addEventListener;r.addEventListener=function(a,c){if(a!==e)return s.apply(this,arguments);let l=h=>{let u=t(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),s.apply(this,[a,l])};let o=r.removeEventListener;r.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(r,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function gx(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(px=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function xx(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(mx=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function Bc(){if(typeof window=="object"){if(px)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function ca(n,e){mx&&console.warn(n+" is deprecated, please use "+e+" instead.")}function _x(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(r=>r.brand==="Chromium");if(i){let r=parseInt(i.version,10);if(r>=90)return{browser:"chrome",version:r}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(aa(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(aa(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(aa(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=aa(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function dx(n){return Object.prototype.toString.call(n)==="[object Object]"}function Fp(n){return dx(n)?Object.keys(n).reduce(function(e,t){let i=dx(n[t]),r=i?Fp(n[t]):n[t],s=i&&!Object.keys(r).length;return r===void 0||s?e:Object.assign(e,{[t]:r})},{}):n}function Up(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?Up(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(r=>{Up(n,n.get(r),t)})}))}function Op(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",r=new Map;if(e===null)return r;let s=[];return n.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&s.push(o)}),s.forEach(o=>{n.forEach(a=>{a.type===i&&a.trackId===o.id&&Up(n,a,r)})}),r}var px,mx,ys=yt(()=>{"use strict";px=!0,mx=!0});function Vu(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;let c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);let u=function(f,m){return f?f+m.charAt(0).toUpperCase()+m.slice(1):m==="deviceId"?"sourceId":m};if(h.ideal!==void 0){c.optional=c.optional||[];let f={};typeof h.ideal=="number"?(f[u("min",l)]=h.ideal,c.optional.push(f),f={},f[u("max",l)]=h.ideal,c.optional.push(f)):(f[u("",l)]=h.ideal,c.optional.push(f))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(f=>{h[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(f,l)]=h[f])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},r=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){let l=function(h,u,f){u in h&&!(f in h)&&(h[f]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=i(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let h=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(d=>d.kind==="videoinput");let m=f.find(d=>u.some(x=>d.label.toLowerCase().includes(x)));return!m&&f.length&&u.includes("back")&&(m=f[f.length-1]),m&&(a.video.deviceId=l.exact?{exact:m.deviceId}:{ideal:m.deviceId}),a.video=i(a.video),yx("chrome: "+JSON.stringify(a)),c(a)})}a.video=i(a.video)}return yx("chrome: "+JSON.stringify(a)),c(a)},s=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){r(a,h=>{t.webkitGetUserMedia(h,c,u=>{l&&l(s(u))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){let a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return r(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(s(h))))}}}var yx,vx=yt(()=>{"use strict";ys();yx=Bc});var Wu={};ml(Wu,{fixNegotiationNeeded:()=>Hp,shimAddTrackRemoveTrack:()=>Vp,shimAddTrackRemoveTrackWithNative:()=>Mx,shimGetSendersWithDtmf:()=>zp,shimGetUserMedia:()=>Vu,shimMediaStream:()=>Bp,shimOnTrack:()=>kp,shimPeerConnection:()=>Hu,shimSenderReceiverGetStats:()=>Gp});function Bp(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function kp(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=r=>{r.stream.addEventListener("addtrack",s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.track.id):o={track:s.track};let a=new Event("track");a.track=s.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)}),r.stream.getTracks().forEach(s=>{let o;n.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===s.id):o={track:s};let a=new Event("track");a.track=s,a.receiver=o,a.transceiver={receiver:o},a.streams=[r.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else vr(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function zp(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(r,s){return{track:s,get dtmf(){return this._dtmf===void 0&&(s.kind==="audio"?this._dtmf=r.createDTMFSender(s):this._dtmf=null),this._dtmf},_pc:r}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let r=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,c){let l=r.apply(this,arguments);return l||(l=e(this,a),this._senders.push(l)),l};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){s.apply(this,arguments);let c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(s){this._senders=this._senders||[],t.apply(this,[s]),s.getTracks().forEach(o=>{this._senders.push(e(this,o))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(s){this._senders=this._senders||[],i.apply(this,[s]),s.getTracks().forEach(o=>{let a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Gp(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let o=i.apply(this,[]);return o.forEach(a=>a._pc=this),o});let r=n.RTCPeerConnection.prototype.addTrack;r&&(n.RTCPeerConnection.prototype.addTrack=function(){let o=r.apply(this,arguments);return o._pc=this,o}),n.RTCRtpSender.prototype.getStats=function(){let o=this;return this._pc.getStats().then(a=>Op(a,o.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let s=i.apply(this,[]);return s.forEach(o=>o._pc=this),s}),vr(n,"track",r=>(r.receiver._pc=r.srcElement,r)),n.RTCRtpReceiver.prototype.getStats=function(){let s=this;return this._pc.getStats().then(o=>Op(o,s.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let r=arguments[0],s,o,a;return this.getSenders().forEach(c=>{c.track===r&&(s?a=!0:s=c)}),this.getReceivers().forEach(c=>(c.track===r&&(o?a=!0:o=c),c.track===r)),a||s&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):s?s.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function Mx(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let a=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],i.apply(this,arguments)};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{let c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),r.apply(this,arguments)}}function Vp(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return Mx(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let h=t.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(m=>m.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){let u=new n.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}i.apply(this,[h])};let r=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},r.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},n.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(x=>x===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(x=>x.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let d=this._streams[u.id];if(d)d.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let x=new n.MediaStream([h]);this._streams[u.id]=x,this._reverseStreams[x.id]=u,this.addStream(x)}return this.getSenders().find(x=>x.track===h)};function s(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let m=l._reverseStreams[f],d=l._streams[m.id];u=u.replace(new RegExp(d.id,"g"),m.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let m=l._reverseStreams[f],d=l._streams[m.id];u=u.replace(new RegExp(m.id,"g"),d.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){let h=n.RTCPeerConnection.prototype[l],u={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[d=>{let x=s(this,d);f[0].apply(null,[x])},d=>{f[1]&&f[1].apply(null,d)},arguments[2]]):h.apply(this,arguments).then(d=>s(this,d))}};n.RTCPeerConnection.prototype[l]=u[l]});let a=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:s(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(m=>{this._streams[m].getTracks().find(x=>h.track===x)&&(f=this._streams[m])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Hu(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]})}function Hp(n,e){e.version>102||vr(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Sx=yt(()=>{"use strict";ys();vx()});function Xu(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(r,s,o){ca("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(r).then(s,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let r=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},s=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),r(o.audio,"autoGainControl","mozAutoGainControl"),r(o.audio,"noiseSuppression","mozNoiseSuppression")),s(o)},i&&i.prototype.getSettings){let o=i.prototype.getSettings;i.prototype.getSettings=function(){let a=o.apply(this,arguments);return r(a,"mozAutoGainControl","autoGainControl"),r(a,"mozNoiseSuppression","noiseSuppression"),a}}if(i&&i.prototype.applyConstraints){let o=i.prototype.applyConstraints;i.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),r(a,"autoGainControl","mozAutoGainControl"),r(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}var bx=yt(()=>{"use strict";ys()});function Tx(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let r=new DOMException("getDisplayMedia without video constraints is undefined");return r.name="NotFoundError",r.code=8,Promise.reject(r)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}var wx=yt(()=>{"use strict"});var Yu={};ml(Yu,{shimAddTransceiver:()=>$p,shimCreateAnswer:()=>Qp,shimCreateOffer:()=>Kp,shimGetDisplayMedia:()=>Tx,shimGetParameters:()=>Jp,shimGetStats:()=>Xp,shimGetUserMedia:()=>Xu,shimOnTrack:()=>Wp,shimPeerConnection:()=>qu,shimRTCDataChannel:()=>Zp,shimReceiverGetStats:()=>Yp,shimRemoveStream:()=>jp,shimSenderGetStats:()=>qp});function Wp(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function qu(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],r={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=r[t]}))}function Xp(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[s,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[s||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:t[h.type]||h.type}))})}return c}).then(o,a)}}function qp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let r=e.apply(this,[]);return r.forEach(s=>s._pc=this),r});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let r=t.apply(this,arguments);return r._pc=this,r}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Yp(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(r=>r._pc=this),i}),vr(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function jp(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){ca("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function Zp(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function $p(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let r=arguments[1]&&arguments[1].sendEncodings;r===void 0&&(r=[]),r=[...r];let s=r.length>0;s&&r.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let o=t.apply(this,arguments);if(s){let{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=r,a.sendEncodings=r,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Jp(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let r=t.apply(this,arguments);return"encodings"in r||(r.encodings=[].concat(this.sendEncodings||[{}])),r})}function Kp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Qp(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Ax=yt(()=>{"use strict";ys();bx();wx()});var ju={};ml(ju,{shimAudioContext:()=>a0,shimCallbacksAPI:()=>n0,shimConstraints:()=>Ex,shimCreateOfferLegacy:()=>o0,shimGetUserMedia:()=>i0,shimLocalStreamsAPI:()=>e0,shimRTCIceServerUrls:()=>r0,shimRemoteStreamsAPI:()=>t0,shimTrackEventTransceiver:()=>s0});function e0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(r=>e.call(this,r,i)),i.getVideoTracks().forEach(r=>e.call(this,r,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...r){return r&&r.forEach(s=>{this._localStreams?this._localStreams.includes(s)||this._localStreams.push(s):this._localStreams=[s]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let r=t.getTracks();this.getSenders().forEach(s=>{r.includes(s.track)&&this.removeTrack(s)})})}}function t0(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(r=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(r))return;this._remoteStreams.push(r);let s=new Event("addstream");s.stream=r,this.dispatchEvent(s)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(r){r.streams.forEach(s=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(s)>=0)return;i._remoteStreams.push(s);let o=new Event("addstream");o.stream=s,i.dispatchEvent(o)})}),e.apply(i,arguments)}}}function n0(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,r=e.setLocalDescription,s=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f},e.createAnswer=function(l,h){let u=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[u]);return h?(f.then(l,h),Promise.resolve()):f};let a=function(c,l,h){let u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};e.setLocalDescription=a,a=function(c,l,h){let u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.setRemoteDescription=a,a=function(c,l,h){let u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},e.addIceCandidate=a}function i0(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=r=>i(Ex(r))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,r,s){e.mediaDevices.getUserMedia(i).then(r,s)}.bind(e))}function Ex(n){return n&&n.video!==void 0?Object.assign({},n,{video:Fp(n.video)}):n}function r0(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,r){if(i&&i.iceServers){let s=[];for(let o=0;o<i.iceServers.length;o++){let a=i.iceServers[o];a.urls===void 0&&a.url?(ca("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,s.push(a)):s.push(i.iceServers[o])}i.iceServers=s}return new e(i,r)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function s0(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function o0(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let r=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveAudio===!0&&!r&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let s=this.getTransceivers().find(o=>o.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveVideo===!0&&!s&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function a0(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var Cx=yt(()=>{"use strict";ys()});var l0=K0((DE,c0)=>{"use strict";var pe={};pe.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};pe.localCName=pe.generateIdentifier();pe.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};pe.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};pe.getDescription=function(n){let e=pe.splitSections(n);return e&&e[0]};pe.getMediaSections=function(n){let e=pe.splitSections(n);return e.shift(),e};pe.matchPrefix=function(n,e){return pe.splitLines(n).filter(t=>t.indexOf(e)===0)};pe.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};pe.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};pe.parseIceOptions=function(n){return n.substring(14).split(" ")};pe.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};pe.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};pe.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};pe.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};pe.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[r,...s]=t[i].trim().split("=");e[r.trim()]=s.length?s.join("="):void 0}return e};pe.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(r=>{n.parameters[r]!==void 0?i.push(r+"="+n.parameters[r]):i.push(r)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};pe.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};pe.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};pe.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};pe.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};pe.getMid=function(n){let e=pe.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};pe.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};pe.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:pe.matchPrefix(n+e,"a=fingerprint:").map(pe.parseFingerprint)}};pe.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};pe.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};pe.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?pe.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};pe.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};pe.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};pe.getCryptoParameters=function(n,e){return pe.matchPrefix(n+e,"a=crypto:").map(pe.parseCryptoLine)};pe.getIceParameters=function(n,e){let t=pe.matchPrefix(n+e,"a=ice-ufrag:")[0],i=pe.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};pe.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};pe.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=pe.splitLines(n)[0].split(" ");e.profile=i[2];for(let s=3;s<i.length;s++){let o=i[s],a=pe.matchPrefix(n,"a=rtpmap:"+o+" ")[0];if(a){let c=pe.parseRtpMap(a),l=pe.matchPrefix(n,"a=fmtp:"+o+" ");switch(c.parameters=l.length?pe.parseFmtp(l[0]):{},c.rtcpFeedback=pe.matchPrefix(n,"a=rtcp-fb:"+o+" ").map(pe.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}pe.matchPrefix(n,"a=extmap:").forEach(s=>{e.headerExtensions.push(pe.parseExtmap(s))});let r=pe.matchPrefix(n,"a=rtcp-fb:* ").map(pe.parseRtcpFb);return e.codecs.forEach(s=>{r.forEach(o=>{s.rtcpFeedback.find(c=>c.type===o.type&&c.parameter===o.parameter)||s.rtcpFeedback.push(o)})}),e};pe.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(r=>r.preferredPayloadType!==void 0?r.preferredPayloadType:r.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(r=>{t+=pe.writeRtpMap(r),t+=pe.writeFmtp(r),t+=pe.writeRtcpFb(r)});let i=0;return e.codecs.forEach(r=>{r.maxptime>i&&(i=r.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(r=>{t+=pe.writeExtmap(r)}),t};pe.parseRtpEncodingParameters=function(n){let e=[],t=pe.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,r=t.fecMechanisms.indexOf("ULPFEC")!==-1,s=pe.matchPrefix(n,"a=ssrc:").map(h=>pe.parseSsrcMedia(h)).filter(h=>h.attribute==="cname"),o=s.length>0&&s[0].ssrc,a,c=pe.matchPrefix(n,"a=ssrc-group:FID").map(h=>h.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===o&&(a=c[0][1]),t.codecs.forEach(h=>{if(h.name.toUpperCase()==="RTX"&&h.parameters.apt){let u={ssrc:o,codecPayloadType:parseInt(h.parameters.apt,10)};o&&a&&(u.rtx={ssrc:a}),e.push(u),i&&(u=JSON.parse(JSON.stringify(u)),u.fec={ssrc:o,mechanism:r?"red+ulpfec":"red"},e.push(u))}}),e.length===0&&o&&e.push({ssrc:o});let l=pe.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(h=>{h.maxBitrate=l})),e};pe.parseRtcpParameters=function(n){let e={},t=pe.matchPrefix(n,"a=ssrc:").map(s=>pe.parseSsrcMedia(s)).filter(s=>s.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=pe.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let r=pe.matchPrefix(n,"a=rtcp-mux");return e.mux=r.length>0,e};pe.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};pe.parseMsid=function(n){let e,t=pe.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=pe.matchPrefix(n,"a=ssrc:").map(r=>pe.parseSsrcMedia(r)).filter(r=>r.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};pe.parseSctpDescription=function(n){let e=pe.parseMLine(n),t=pe.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let r=pe.matchPrefix(n,"a=sctp-port:");if(r.length>0)return{port:parseInt(r[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let s=pe.matchPrefix(n,"a=sctpmap:");if(s.length>0){let o=s[0].substring(10).split(" ");return{port:parseInt(o[0],10),protocol:o[1],maxMessageSize:i}}};pe.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};pe.generateSessionId=function(){return Math.random().toString().substr(2,22)};pe.writeSessionBoilerplate=function(n,e,t){let i,r=e!==void 0?e:2;return n?i=n:i=pe.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+r+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};pe.getDirection=function(n,e){let t=pe.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?pe.getDirection(e):"sendrecv"};pe.getKind=function(n){return pe.splitLines(n)[0].split(" ")[0].substring(2)};pe.isRejected=function(n){return n.split(" ",2)[1]==="0"};pe.parseMLine=function(n){let t=pe.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};pe.parseOLine=function(n){let t=pe.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};pe.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=pe.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof c0=="object"&&(c0.exports=pe)});var h0={};ml(h0,{removeExtmapAllowMixed:()=>Ju,shimAddIceCandidateNullOrEmpty:()=>Vc,shimConnectionState:()=>$u,shimMaxMessageSize:()=>zc,shimParameterlessSetLocalDescription:()=>Hc,shimRTCIceCandidate:()=>kc,shimRTCIceCandidateRelayProtocol:()=>Zu,shimSendThrowTypeError:()=>Gc});function kc(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let r=new e(i),s=la.default.parseCandidate(i.candidate);for(let o in s)o in r||Object.defineProperty(r,o,{value:s[o]});return r.toJSON=function(){return{candidate:r.candidate,sdpMid:r.sdpMid,sdpMLineIndex:r.sdpMLineIndex,usernameFragment:r.usernameFragment}},r}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,vr(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Zu(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||vr(n,"icecandidate",e=>{if(e.candidate){let t=la.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function zc(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(a){if(!a||!a.sdp)return!1;let c=la.default.splitSections(a.sdp);return c.shift(),c.some(l=>{let h=la.default.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},i=function(a){let c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},r=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},s=function(a,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let h=la.default.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=r(c),h=s(arguments[0],c),u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return u}}),this._sctp=f}return o.apply(this,arguments)}}function Gc(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(r,s){let o=r.send;r.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(r.readyState==="open"&&s.sctp&&l>s.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+s.sctp.maxMessageSize+" bytes)");return o.apply(r,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let s=i.apply(this,arguments);return t(s,this),s},vr(n,"datachannel",r=>(t(r.channel,r.target),r))}function $u(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=r=>{let s=r.target;if(s._lastConnectionState!==s.connectionState){s._lastConnectionState=s.connectionState;let o=new Event("connectionstatechange",r);s.dispatchEvent(o)}return r},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Ju(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(r){if(r&&r.sdp&&r.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let s=r.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&r instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:r.type,sdp:s}):r.sdp=s}return t.apply(this,arguments)}}function Vc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Hc(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let r=arguments[0]||{};if(typeof r!="object"||r.type&&r.sdp)return t.apply(this,arguments);if(r={type:r.type,sdp:r.sdp},!r.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":r.type="offer";break;default:r.type="answer";break}return r.sdp||r.type!=="offer"&&r.type!=="answer"?t.apply(this,[r]):(r.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}var la,Rx=yt(()=>{"use strict";la=Q0(l0());ys()});function Px({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=Bc,i=_x(n),r={browserDetails:i,commonShim:h0,extractVersion:aa,disableLog:gx,disableWarnings:xx,sdp:a3};switch(i.browser){case"chrome":if(!Wu||!Hu||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),r;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),r;t("adapter.js shimming chrome."),r.browserShim=Wu,Vc(n,i),Hc(n,i),Vu(n,i),Bp(n,i),Hu(n,i),kp(n,i),Vp(n,i),zp(n,i),Gp(n,i),Hp(n,i),kc(n,i),Zu(n,i),$u(n,i),zc(n,i),Gc(n,i),Ju(n,i);break;case"firefox":if(!Yu||!qu||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),r;t("adapter.js shimming firefox."),r.browserShim=Yu,Vc(n,i),Hc(n,i),Xu(n,i),qu(n,i),Xp(n,i),Wp(n,i),jp(n,i),qp(n,i),Yp(n,i),Zp(n,i),$p(n,i),Jp(n,i),Kp(n,i),Qp(n,i),kc(n,i),$u(n,i),zc(n,i),Gc(n,i);break;case"safari":if(!ju||!e.shimSafari)return t("Safari shim is not included in this adapter release."),r;t("adapter.js shimming safari."),r.browserShim=ju,Vc(n,i),Hc(n,i),r0(n,i),o0(n,i),n0(n,i),e0(n,i),t0(n,i),s0(n,i),i0(n,i),a0(n,i),kc(n,i),Zu(n,i),zc(n,i),Gc(n,i),Ju(n,i);break;default:t("Unsupported browser!");break}return r}var a3,Ix=yt(()=>{ys();Sx();Ax();Cx();Rx();a3=Q0(l0())});var c3,u0,Lx=yt(()=>{"use strict";Ix();c3=Px({window:typeof window>"u"?void 0:window}),u0=c3});function ro(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}function l3(n){let e=0;for(let r of n)e+=r.byteLength;let t=new Uint8Array(e),i=0;for(let r of n)t.set(r,i),i+=r.byteLength;return t}function qc(){}function d3(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function Ux(n,e,t,i,r){if(typeof t!="function")throw new TypeError("The listener must be a function");var s=new d3(t,i||n,r),o=Zn?Zn+e:e;return n._events[o]?n._events[o].fn?n._events[o]=[n._events[o],s]:n._events[o].push(s):(n._events[o]=s,n._eventsCount++),n}function Ku(n,e){--n._eventsCount===0?n._events=new qc:delete n._events[e]}function Bn(){this._events=new qc,this._eventsCount=0}var Qu,f0,Wc,h3,Nx,Dx,d0,ni,u3,p0,Ve,M0,f3,Zn,so,Ms,pn,m0,S0,af,vs,On,Fx,g0,ef,tf,x0,nf,rf,_0,sf,Yc,Xc,y0,v0,of,Ox=yt(()=>{fx();Lx();Qu=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,r=Math.ceil(i/this.chunkedMTU),s=0,o=0;for(;o<i;){let a=Math.min(i,o+this.chunkedMTU),c=e.slice(o,a),l={__peerData:this._dataCount,n:s,data:c,total:r};t.push(l),o=a,s++}return this._dataCount++,t}}};f0=u0.default||u0,Wc=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return f0.browserDetails.browser}getVersion(){return f0.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=f0.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},h3=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),Nx=()=>Math.random().toString(36).slice(2),Dx={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},d0=class extends Qu{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(r){r.target&&t(r.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Dx,this.browser=Wc.getBrowser(),this.browserVersion=Wc.getVersion(),this.pack=Np,this.unpack=Dp,this.supports=(function(){let t={browser:Wc.isBrowserSupported(),webRTC:Wc.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(Dx),t.audioVideo=!0;let r;try{r=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!r.ordered;try{r.binaryType="blob",t.binaryBlob=!Wc.isIOS}catch{}}catch{}finally{r&&r.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=h3,this.randomToken=Nx}},ni=new d0,u3="PeerJS: ",p0=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[u3,...t];for(let r in i)i[r]instanceof Error&&(i[r]="("+i[r].name+") "+i[r].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},Ve=new p0,M0={},f3=Object.prototype.hasOwnProperty,Zn="~";Object.create&&(qc.prototype=Object.create(null),new qc().__proto__||(Zn=!1));Bn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)f3.call(t,i)&&e.push(Zn?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Bn.prototype.listeners=function(e){var t=Zn?Zn+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var r=0,s=i.length,o=new Array(s);r<s;r++)o[r]=i[r].fn;return o};Bn.prototype.listenerCount=function(e){var t=Zn?Zn+e:e,i=this._events[t];return i?i.fn?1:i.length:0};Bn.prototype.emit=function(e,t,i,r,s,o){var a=Zn?Zn+e:e;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,r),!0;case 5:return c.fn.call(c.context,t,i,r,s),!0;case 6:return c.fn.call(c.context,t,i,r,s,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var f=c.length,m;for(u=0;u<f;u++)switch(c[u].once&&this.removeListener(e,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,t);break;case 3:c[u].fn.call(c[u].context,t,i);break;case 4:c[u].fn.call(c[u].context,t,i,r);break;default:if(!h)for(m=1,h=new Array(l-1);m<l;m++)h[m-1]=arguments[m];c[u].fn.apply(c[u].context,h)}}return!0};Bn.prototype.on=function(e,t,i){return Ux(this,e,t,i,!1)};Bn.prototype.once=function(e,t,i){return Ux(this,e,t,i,!0)};Bn.prototype.removeListener=function(e,t,i,r){var s=Zn?Zn+e:e;if(!this._events[s])return this;if(!t)return Ku(this,s),this;var o=this._events[s];if(o.fn)o.fn===t&&(!r||o.once)&&(!i||o.context===i)&&Ku(this,s);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==t||r&&!o[a].once||i&&o[a].context!==i)&&c.push(o[a]);c.length?this._events[s]=c.length===1?c[0]:c:Ku(this,s)}return this};Bn.prototype.removeAllListeners=function(e){var t;return e?(t=Zn?Zn+e:e,this._events[t]&&Ku(this,t)):(this._events=new qc,this._eventsCount=0),this};Bn.prototype.off=Bn.prototype.removeListener;Bn.prototype.addListener=Bn.prototype.on;Bn.prefixed=Zn;Bn.EventEmitter=Bn;M0=Bn;so={};ro(so,"ConnectionType",()=>Ms);ro(so,"PeerErrorType",()=>pn);ro(so,"BaseConnectionErrorType",()=>m0);ro(so,"DataConnectionErrorType",()=>S0);ro(so,"SerializationType",()=>af);ro(so,"SocketEventType",()=>vs);ro(so,"ServerMessageType",()=>On);Ms=(function(n){return n.Data="data",n.Media="media",n})({}),pn=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),m0=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),S0=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),af=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),vs=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),On=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),Fx="1.5.5",g0=class extends M0.EventEmitter{constructor(e,t,i,r,s,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];let a=e?"wss://":"ws://";this._baseUrl=a+t+":"+i+r+"peerjs?key="+s}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+Fx),this._disconnected=!1,this._socket.onmessage=r=>{let s;try{s=JSON.parse(r.data),Ve.log("Server message received:",s)}catch{Ve.log("Invalid server message",r.data);return}this.emit(vs.Message,s)},this._socket.onclose=r=>{this._disconnected||(Ve.log("Socket closed.",r),this._cleanup(),this._disconnected=!0,this.emit(vs.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ve.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ve.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:On.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(vs.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},ef=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===Ms.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,r={ordered:!!e.reliable},s=t.createDataChannel(i.label,r);i._initializeDataChannel(s),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){Ve.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,r=this.connection.type,s=this.connection.provider;Ve.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ve.log(`Received ICE candidates for ${t}:`,o.candidate),s.socket.send({type:On.Candidate,payload:{candidate:o.candidate,type:r,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":Ve.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(m0.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":Ve.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(m0.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":Ve.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},Ve.log("Listening for data channel"),e.ondatachannel=o=>{Ve.log("Received data channel");let a=o.channel;s.getConnection(t,i)._initializeDataChannel(a)},Ve.log("Listening for remote stream"),e.ontrack=o=>{Ve.log("Received remote stream");let a=o.streams[0],c=s.getConnection(t,i);if(c.type===Ms.Media){let l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ve.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,r=this.connection.dataChannel;r&&(i=!!r.readyState&&r.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);Ve.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ve.log("Set localDescription:",i,`for:${this.connection.peer}`);let r={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===Ms.Data){let s=this.connection;r={...r,label:s.label,reliable:s.reliable,serialization:s.serialization}}t.socket.send({type:On.Offer,payload:r,dst:this.connection.peer})}catch(r){r!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(pn.WebRTC,r),Ve.log("Failed to setLocalDescription, ",r))}}catch(i){t.emitError(pn.WebRTC,i),Ve.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();Ve.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),Ve.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:On.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(r){t.emitError(pn.WebRTC,r),Ve.log("Failed to setLocalDescription, ",r)}}catch(i){t.emitError(pn.WebRTC,i),Ve.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,r=this.connection.provider;Ve.log("Setting remote description",t);let s=this;try{await i.setRemoteDescription(t),Ve.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await s._makeAnswer()}catch(o){r.emitError(pn.WebRTC,o),Ve.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){Ve.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),Ve.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(pn.WebRTC,t),Ve.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(Ve.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return Ve.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){Ve.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},tf=class extends M0.EventEmitter{emitError(e,t){Ve.error("Error:",t),this.emit("error",new x0(`${e}`,t))}},x0=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},nf=class extends tf{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},rf=class n extends nf{static#e=this.ID_PREFIX="mc_";get type(){return Ms.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+ni.randomToken(),this._negotiator=new ef(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){Ve.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case On.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case On.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:Ve.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){Ve.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let r of i)this.handleMessage(r);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},_0=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:r,path:s,key:o}=this._options,a=new URL(`${t}://${i}:${r}${s}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Fx),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){Ve.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==ni.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===ni.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw Ve.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},sf=class n extends nf{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return Ms.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+Nx(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new ef(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{Ve.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{Ve.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{Ve.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(S0.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case On.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case On.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:Ve.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},Yc=class extends sf{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>sf.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return Ve.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},Xc=class extends Yc{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new Qu,this.serialization=af.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=Dp(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let r=l3(i.data);this._handleDataMessage({data:r})}}_send(e,t){let i=Np(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);Ve.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},y0=class extends Yc{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=af.None}},v0=class extends Yc{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=ni.chunkedMTU){this.emitError(S0.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=af.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}},of=class n extends tf{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:y0,json:v0,binary:Xc,"binary-utf8":Xc,default:Xc},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:ni.CLOUD_HOST,port:ni.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:ni.randomToken(),config:ni.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==ni.CLOUD_HOST?this._options.secure=ni.isSecure():this._options.host==ni.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ve.setLogFunction(this._options.logFunction),Ve.logLevel=this._options.debug||0,this._api=new _0(t),this._socket=this._createServerConnection(),!ni.supports.audioVideo&&!ni.supports.data){this._delayedAbort(pn.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!ni.validateId(i)){this._delayedAbort(pn.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(r=>this._initialize(r)).catch(r=>this._abort(pn.ServerError,r))}_createServerConnection(){let e=new g0(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(vs.Message,t=>{this._handleMessage(t)}),e.on(vs.Error,t=>{this._abort(pn.SocketError,t)}),e.on(vs.Disconnected,()=>{this.disconnected||(this.emitError(pn.Network,"Lost connection to server."),this.disconnect())}),e.on(vs.Close,()=>{this.disconnected||this._abort(pn.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,r=e.src;switch(t){case On.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case On.Error:this._abort(pn.ServerError,i.msg);break;case On.IdTaken:this._abort(pn.UnavailableID,`ID "${this.id}" is taken`);break;case On.InvalidKey:this._abort(pn.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case On.Leave:Ve.log(`Received leave message from ${r}`),this._cleanupPeer(r),this._connections.delete(r);break;case On.Expire:this.emitError(pn.PeerUnavailable,`Could not connect to peer ${r}`);break;case On.Offer:{let s=i.connectionId,o=this.getConnection(r,s);if(o&&(o.close(),Ve.warn(`Offer received for existing Connection ID:${s}`)),i.type===Ms.Media){let c=new rf(r,this,{connectionId:s,_payload:i,metadata:i.metadata});o=c,this._addConnection(r,o),this.emit("call",c)}else if(i.type===Ms.Data){let c=new this._serializers[i.serialization](r,this,{connectionId:s,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});o=c,this._addConnection(r,o),this.emit("connection",c)}else{Ve.warn(`Received malformed connection type:${i.type}`);return}let a=this._getMessages(s);for(let c of a)o.handleMessage(c);break}default:{if(!i){Ve.warn(`You received a malformed message from ${r} of type ${t}`);return}let s=i.connectionId,o=this.getConnection(r,s);o&&o.peerConnection?o.handleMessage(e):s?this._storeMessage(s,e):Ve.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(pn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){Ve.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(pn.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){Ve.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let r=new rf(e,this,{...i,_stream:t});return this._addConnection(e,r),r}_addConnection(e,t){Ve.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let r of i)if(r.connectionId===t)return r;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){Ve.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ve.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;Ve.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)Ve.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ve.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(pn.ServerError,t))}}});function Bx(n,e,t,i,r={}){let s=r.broker||{config:{iceServers:[{urls:"stun:stun.l.google.com:19302"}]}},o=1,a=!0,c,l=0,h=!1,u=0,f=r.node||(k=>document.getElementById(k)),m=f("lobby"),d=new Map,x=new Map,p=new Map,g,_=null;function b(){return a?o:w}function S(){return[[M?.id,{...n(),session:g}],...x].map(([k,Q])=>({session:Q.session,name:Q.name,host:k===T,activity:Q.riding||Q.request?"Passenger":Q.drive?"Driving":"On foot"})).filter(k=>k.session)}function E(k){if(!(k.target!==g||k.room!==b())){if(k.command==="remove")le("Removed by admin"),i("Removed by admin \xB7 now playing solo");else if(k.command==="move"&&Cp(k.to)&&k.to!==b()){let Q=b();v(k.to,Q)}}}function v(k,Q){let J=Ep(k)?"join":"main";J==="join"&&(f("room").value=k),it(J,J==="main"?k:1),_=Q??null,i(Q?"Admin transfer \xB7 "+(J==="main"?"Server "+k:"Custom room"):"Could not transfer \xB7 returning to previous room")}function y(k){if(!(!L||!U)){if(k.request.target===g){setTimeout(()=>E(k.request),160);return}for(let[Q,J]of x){if(J.session!==k.request.target)continue;let Ne=d.get(Q);if(!Ne?.open)return;Ne.send({kind:"moderate",packet:k}),setTimeout(()=>{d.get(Q)===Ne&&(d.delete(Q),x.delete(Q),Fe(Q),Ne.close())},1250);return}}}let M,T,w,L,D,U=!1,z,F=0,R=r.channel,O=new Map,B=hx(),A=null,I=0,H=null,q=null,se=0;function Y(k){H&&k.open&&k.send({...H,elapsed:(performance.now()-H.start)/1e3}),q&&k.open&&k.send({kind:"radio",body:q.body,name:q.name,elapsed:Math.max(0,(performance.now()-q.start)/1e3)})}function oe(k,Q){return typeof Q!="string"||Q.length>360?"":k==="radio"?["summer","dance","off"].includes(Q)?Q:"":k==="video"?Q==="off"||/^[\w-]{11}$/.test(Q)?Q:"":k==="chat"?Q.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g," ").trim().slice(0,180):""}function ge(k,Q,J,Ne){if(!Q||!Ne)return!1;let Se=k+":"+J,Oe=Date.now();if(Oe-(O.get(Se)||0)<(J==="chat"?390:1100)||J!=="chat"&&(Math.abs(Q.x-105)>11.5||Q.z<6.5||Q.z>25.5))return!1;O.set(Se,Oe);let N={kind:J,body:Ne,author:k,name:Q.name.slice(0,16)};J==="radio"&&(q=Ne==="off"?null:{...N,start:performance.now()}),J==="video"&&(N.revision=++I,H=Ne==="off"?null:{...N,start:performance.now()});for(let C of d.values())C.open&&x.has(C.peer)&&C.send(N);return Ee(N),!0}function Ee(k){let Q=oe(k.kind,k.body);if(!Q||typeof k.name!="string")return;let J={body:Q,name:k.name.slice(0,16),mine:k.author===M.id};k.kind==="radio"?R?.tune?.(Q,Number.isFinite(k.elapsed)?Math.max(0,k.elapsed):0,J.name):k.kind==="video"?R?.suggest({...J,revision:k.revision,elapsed:Number.isFinite(k.elapsed)?Math.max(0,k.elapsed):0}):R?.message(J)}R?.bind((k,Q)=>{let J=oe(k,Q);if(!U||!M||!J)return!1;if(L)return ge(M.id,n(),k,J);let Ne=d.get(T);if(!Ne?.open)return!1;let Se="self:"+k;return Date.now()-(O.get(Se)||0)<(k==="chat"?405:1130)?!1:(O.set(Se,Date.now()),k!=="chat"&&Ne.send({...n(),session:g}),Ne.send({kind:k,body:J}),!0)});function ae(k){f("status").textContent=k}function Fe(k){let Q=p.get(k);Q&&(p.delete(k),Q.audio.pause(),Q.audio.srcObject=null,Q.call.close())}function nt(){F++,D?.getTracks().forEach(k=>k.stop()),D=null;for(let k of p.keys())Fe(k);f("mic").textContent="Voice off",f("mic").classList.remove("live")}function le(k){clearTimeout(c);let Q=M;M=null,_=null,g=null,U=!1,clearTimeout(z),nt(),Q?.destroy(),d.clear(),x.clear(),B.clear(),A=null,t(),H=null,q=null,O.clear(),R?.room(!1),f("main").disabled=!1,f("setup").hidden=!1,f("code").value="",f("invite").hidden=!0,f("connected").hidden=!0,f("mic").hidden=!0,f("friends").textContent=k==="Main full"?"Main full":"Offline",f("friends").classList.remove("joined"),f("clock").disabled=!1,ae(k||"Solo mode"),f("roster").textContent=""}function Ie(k){if(!k)return;let Q=k.peer;if(!D||!x.has(Q)||p.has(Q)){k.close();return}let J=new Audio;J.autoplay=!0,p.set(Q,{audio:J,call:k}),k.on("stream",Se=>{J.srcObject=Se,J.play().catch(()=>i("Tap the game to hear voice"))});let Ne=()=>{p.get(Q)?.call===k&&Fe(Q)};k.on("close",Ne),k.on("error",Ne)}document.addEventListener("pointerdown",()=>{for(let{audio:k}of p.values())k.srcObject&&k.paused&&k.play().catch(()=>{})}),f("mic").onclick=async()=>{if(D){nt();return}let k=++F;try{let Q=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0},video:!1});if(k!==F||!U){Q.getTracks().forEach(J=>J.stop());return}D=Q,f("mic").textContent="Mic live",f("mic").classList.add("live"),Q.getAudioTracks()[0].onended=()=>{D===Q&&nt()}}catch{i("Voice needs HTTPS and microphone permission")}};function xe(){_=null,U=!0,R?.room(!0),clearTimeout(z),f("setup").hidden=!a,f("connected").hidden=!1,f("mic").hidden=!1,f("clock").disabled=!L,l=0,u=Date.now(),f("friends").classList.add("joined"),f("invite").hidden=a,ae(a?"Public server "+o+" \xB7 open village":L?"Custom room \xB7 hosting":"Custom room \xB7 joined"),a&&o>1&&i("Joined server "+o+" \xB7 8 player limit"),f("main").disabled=a,f("code").value=w}function me(k,Q){d.set(k.peer,k);let J=Date.now();k.lastSeen=()=>J,k.on("open",()=>{Q===M&&!L&&k.send({...n(),session:g})}),k.on("data",Se=>{if(!(Q!==M||d.get(k.peer)!==k)){if(Se?.kind==="moderate"){!L&&k.peer===T&&Se.packet?.request?.target===g&&Rp(Se.packet).then(Oe=>{Oe&&Q===M&&d.get(k.peer)===k&&E(Se.packet.request)});return}if(Se?.kind==="chat"||Se?.kind==="video"||Se?.kind==="radio"){L?ge(k.peer,x.get(k.peer),Se.kind,oe(Se.kind,Se.body)):k.peer===T&&Ee(Se);return}if(J=Date.now(),L)Le(Se)&&(x.has(k.peer)||Y(k),x.set(k.peer,re(Se)));else if(Se==="full"){if(_!==null){v(_);return}a?He("full"):je("Custom room full. Create another room or join the public village.")}else if(Array.isArray(Se)&&Se.length<=b0&&Se.every(Oe=>Array.isArray(Oe)&&typeof Oe[0]=="string"&&Le(Oe[1]))&&Se.some(([Oe])=>Oe===T)){u=Date.now(),x.clear();for(let[Oe,N]of Se)Oe===M.id?A=re(N,!0):x.set(Oe,re(N,!0));U||(xe(),a||m.close())}}});function Ne(){Q!==M||d.get(k.peer)!==k||(d.delete(k.peer),O.delete(k.peer+":chat"),O.delete(k.peer+":video"),x.delete(k.peer),Fe(k.peer),L||lt("Host left the room"))}k.on("close",Ne),k.on("error",Ne)}function re(k,Q=!1){let J=de=>typeof de=="string"&&de.length>0&&de.length<=96?de:null,Ne=de=>Number.isSafeInteger(de)&&de>0?de:0,{name:Se,x:Oe,z:N,height:C,hour:j,color:ce,score:ie,yaw:Me}=k;return{name:Se,x:Oe,z:N,height:C,hour:j,color:ce,score:ie,yaw:Me,voice:k.voice===!0,session:typeof k.session=="string"&&/^[0-9a-f]{32}$/.test(k.session)?k.session:null,request:J(k.request),ticket:Ne(k.ticket),trip:Ne(k.trip),riding:Q?J(k.riding):null,seat:Q&&[1,2,3].includes(k.seat)?k.seat:0,occupancy:Q&&[1,2,3,4].includes(k.occupancy)?k.occupancy:0,hurt:Math.max(0,Math.min(1,Number.isFinite(k.hurt)?k.hurt:0)),gesture:!k.drive&&Array.isArray(k.gesture)&&Number.isInteger(k.gesture[0])&&k.gesture[0]>=0&&k.gesture[0]<5&&Number.isFinite(k.gesture[1])&&k.gesture[1]>=0&&k.gesture[1]<8?[k.gesture[0],k.gesture[1]]:null,walk:!!k.walk,sit:!k.drive&&Number.isFinite(k.sit)?Math.min(1,Math.max(0,k.sit)):0,meal:!k.drive&&Array.isArray(k.meal)&&k.meal.length===2&&Number.isInteger(k.meal[0])&&k.meal[0]>=0&&k.meal[0]<5&&Number.isFinite(k.meal[1])&&k.meal[1]>=0&&k.meal[1]<1?k.meal:null,drivers:Array.isArray(k.drivers)&&k.drivers.length===4&&k.drivers.every(de=>Array.isArray(de)&&de.length===2&&Number.isFinite(de[0])&&de[0]>=0&&de[0]<1&&Number.isFinite(de[1])&&de[1]>=0&&de[1]<=8)?k.drivers:null,drive:!!k.drive,style:typeof k.style=="string"&&/^[0-9]{5}$/.test(k.style)?k.style:"00000",model:Number.isInteger(k.model)&&k.model>=0&&k.model<11?k.model:0,speed:Number.isFinite(k.speed)?Math.max(-20,Math.min(42,k.speed)):0,steer:Number.isFinite(k.steer)?Math.max(-1,Math.min(1,k.steer)):0,braking:!!k.braking,impactCount:Number.isSafeInteger(k.impactCount)?k.impactCount:0,impact:k.impact&&[k.impact.x,k.impact.z,k.impact.n].every(Number.isFinite)&&Math.abs(k.impact.x)<148&&Math.abs(k.impact.z)<148?{target:J(k.impact.target),x:k.impact.x,z:k.impact.z,n:Math.min(1,Math.max(0,k.impact.n)),kind:["water","wood","soft"].includes(k.impact.kind)?k.impact.kind:"metal"}:null,punch:+!!k.punch,armed:!!k.armed,shot:Number.isSafeInteger(k.shot)?k.shot:0,aim:Number.isFinite(k.aim)?Math.max(-1,Math.min(1,k.aim)):0,points:Number.isSafeInteger(k.points)?k.points:0}}function Le(k){return k&&typeof k.name=="string"&&k.name.length<=16&&Math.abs(k.x)<150&&Math.abs(k.z)<150&&k.height>=0&&k.height<10&&k.hour>=0&&k.hour<24&&[k.x,k.z,k.yaw,k.height,k.hour,k.color,k.score].every(Number.isFinite)}function je(k){le(k),i(k),!m.open&&!document.querySelector?.("dialog[open]")&&m.showModal()}function He(k){if(o>=Ap){je("No public slots available. Create a custom room or try again.");return}i("Server "+o+" "+k+" \xB7 Trying server "+(o+1)),it("main",o+1)}function ot(k,Q=1200+Math.random()*2e3){le(k),!h&&(f("connected").hidden=!1,f("friends").textContent=k==="Main full"?"Main full":"Retry main",f("main").disabled=!1,ae(k+" \xB7 auto-retry on. Play solo or start a custom room."),c=setTimeout(()=>it("main",o),Q))}function lt(k){if(_!==null){v(_);return}if(a&&!L&&!U){He("unavailable");return}if(a&&l>=2){je("Network unavailable. Play solo, retry or create a room when connected.");return}a?ot(k,Math.min(3e4,Math.pow(2,++l)*1200)+Math.random()*1200):je(k)}function Tt(){le("Solo play \xB7 Offline"),i("Playing offline \xB7 Reconnect and use the room menu to join friends")}function it(k,Q=1){if(globalThis.navigator?.onLine===!1){Tt();return}let J=f("room").value.trim().toUpperCase();if(k==="join"&&!/^[A-F0-9]{12}$/.test(J)){ae("Enter the 12-character room code");return}le(),g=Gu(),a=k==="main",o=Q,w=a?"":k==="create"?Array.from(crypto.getRandomValues(new Uint8Array(6)),Ne=>Ne.toString(16).padStart(2,"0")).join("").toUpperCase():J,T=a?Q===1?wp:wp+"-"+Q:"kiriharapur-v6-"+w,f("friends").textContent=a?"Server "+Q+" \u2026":"Custom \u2026",f("main").disabled=a,f("connected").hidden=!1,f("setup").hidden=!a,ae(a?"Joining server "+Q+"\u2026":"Connecting to custom room\u2026"),_t(k!=="join")}function _t(k){L=k;let Q;try{Q=M=new of(L?T:void 0,s)}catch{lt("WebRTC unavailable");return}clearTimeout(z),z=setTimeout(()=>{M===Q&&lt("Connection timed out")},16e3),Q.on("open",()=>{M===Q&&(L?xe():me(Q.connect(T,{reliable:!0}),Q))}),Q.on("connection",J=>{if(Q===M&&L&&U&&J.metadata?.role==="village-admin"){ax(J,b(),S,y);return}if(Q!==M||!L||d.has(J.peer)){J.close();return}if(d.size>=b0-1){J.on("open",()=>{J.send("full"),setTimeout(()=>J.close(),500)});return}me(J,Q)}),Q.on("call",J=>{if(Q!==M||!D||!x.has(J.peer)||p.has(J.peer)){J.close();return}Ie(J),J.answer(D)}),Q.on("error",J=>{if(M===Q){if(a&&!U&&L&&J.type==="unavailable-id"){M=null,Q.destroy(),_t(!1);return}U?i("Network \u2022 "+J.type):lt("Cannot connect \xB7 "+J.type)}}),Q.on("disconnected",()=>{M===Q&&lt("Signaling disconnected")})}setInterval(()=>{if(!M||!U)return;if(!L&&Date.now()-u>16e3){lt("Host stopped responding");return}if(L)for(let Ne of d.values())Date.now()-Ne.lastSeen()>2e4&&(d.delete(Ne.peer),O.delete(Ne.peer+":chat"),O.delete(Ne.peer+":video"),x.delete(Ne.peer),Fe(Ne.peer),Ne.close());if(L&&(H||q)&&performance.now()-se>3e3){se=performance.now();for(let Ne of d.values())x.has(Ne.peer)&&Y(Ne);q&&R?.tune?.(q.body,(se-q.start)/1e3,q.name)}let k={...n(),session:g,voice:!!D},Q=x,J=k;L&&(Q=B.update(new Map([[M.id,k],...x])),J=[...Q],A=Q.get(M.id),Q.delete(M.id));for(let Ne of d.values())Ne.open&&Ne.dataChannel.bufferedAmount<32e3&&Ne.send(J);e(Q,L?null:Q.get(T),A,M.id),f("friends").textContent=(a?"S"+o+" \xB7 ":"Custom ")+(x.size+1)+"/"+b0,f("roster").textContent=[k,...x.values()].map(Ne=>Ne.name+(Ne.riding?" \xB7 Passenger":"")+" \xB7 "+Ne.score+" memories \xB7 "+(Ne.points||0)+" pts"+(Ne.voice?" \u266B":"")).join(`
`);for(let Ne of p.keys())x.get(Ne)?.voice||Fe(Ne);for(let[Ne,Se]of x){D&&Se.voice&&!p.has(Ne)&&M.id<Ne&&Ie(M.call(Ne,D));let Oe=p.get(Ne)?.audio;Oe&&(Oe.volume=Math.max(0,1-Math.hypot(k.x-Se.x,k.z-Se.z)/36))}},100),f("friends").onclick=()=>m.showModal(),f("main").onclick=()=>it("main"),f("create").onclick=()=>it("create"),f("join").onclick=()=>it("join"),f("leave").onclick=()=>{le(),f("main").disabled=!1},f("back").onclick=()=>m.close();async function X(k){let Q=location.href.split("#")[0]+"#room="+w;try{await navigator.clipboard.writeText(k?Q:w),ae(k?"Invite link copied":"Room code copied")}catch{f("code").select(),ae("Copy the selected room code")}}f("copy").onclick=()=>X(!1),f("link").onclick=()=>X(!0),addEventListener("offline",Tt),addEventListener("online",()=>{!M&&!h&&(ae("Back online \xB7 Choose a room to join"),i("Back online \xB7 Open the room menu to join friends"))}),addEventListener("pagehide",()=>{h=!0,le()}),addEventListener("pageshow",k=>{k.persisted&&(h=!1,a?it("main",o):L||it("join"))});let _n=/^#room=([a-f0-9]{12})$/i.exec(location.hash||"");_n?(f("room").value=_n[1],it("join")):it("main")}var b0,kx=yt(()=>{cx();ux();Ox();b0=8});var B3=K0(()=>{f1();x1();na();lp();hp();R1();N1();V1();Y1();Lu();Dc();J1();K1();Ac();tx();ix();Cn();kx();var sl=[],Jn=!globalThis.villageLaunch?.lite,fe=n=>document.getElementById(n),Rt=new ts,an=new vn(60,1,.08,350),Zr=new Su({alpha:!0,antialias:Jn&&!Ts()&&innerWidth>700,powerPreference:Jn?"default":"low-power"}),ws=Zr.domElement;ws.id="world";document.body.append(ws);m1();function L0(){rp(),Zr.setPixelRatio(Math.min(devicePixelRatio,Jn?Ts()?1.5:2:1,Math.sqrt((Jn?Ts()?175e4:26e5:105e4)/(innerWidth*innerHeight)))),Zr.setSize(Ys(),js()),an.aspect=Ys()/js(),an.fov=an.aspect<.65?71:an.aspect<1?65:60,an.updateProjectionMatrix()}L0();fe("quality").onclick=()=>{Jn=!Jn,fe("quality").textContent=Jn?"HD":"Lite",Zr.shadowMap.enabled=Jn,L0()};onresize=()=>{L0(),rl.open&&__.resize(),d_(),Kn()};var ga=V,Ct=Math.PI,{sin:St,cos:Vt,hypot:Wt}=Math;Rt.background=new Ge("#ffebbc");Rt.fog=new Xa(16769975,.013);var Yr=new ls(16769712,2.3),Xx=new cs(16775935,15777690,1.7);Rt.add(Yr,Yr.target,Xx);fe("quality").textContent=Jn?"HD":"Lite";Zr.shadowMap.enabled=Jn;Zr.shadowMap.type=zs;Yr.castShadow=!0;Object.assign(Yr.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:140});var zx=Ts()?1024:2048;Yr.shadow.mapSize.set(zx,zx);Yr.shadow.normalBias=.035;var pf=new Ye(new Yn(260,32,24),new Mi({side:En,uniforms:{day:{value:1}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}));Rt.add(pf);var Gx=391,Xt=()=>(Gx=Gx*16807%2147483647)/2147483647,xa=n=>n[Math.floor(Xt()*n.length)],ol=[new Sn,new qn(.5,.5,1,14),new Qa(.5),new qn(.05,.5,1,8)],qx=ol.map(()=>[]),si=[],Yx=[],p3=new fr(1,1,1,2,.15);function Rr(n,e,t,i,r,s,o,a,c=0,l=0,h=0,u){let f=u?new Ye(n===0?p3:ol[n],new Si({color:e})):new Gt;return f.position.set(t,i,r),f.scale.set(s,o,a),f.rotation.set(c,l,h),f.updateMatrix(),u?(f.castShadow=!0,u.add(f)):qx[n].push([f.matrix,e]),f}var Zt=(...n)=>Rr(0,...n),hn=(...n)=>Rr(1,...n),Ar=(...n)=>Rr(2,...n),Kt=16773072,Ht=3424582,co=13190696,ji=1670524,fa=[co,ji,16761920,16738710,Kt,4540333];function ho(n,e,t,i,r,s=0){let o=document.createElement("canvas");o.width=768,o.height=144;let a=o.getContext("2d");a.fillStyle="#15483e",a.fillRect(0,0,768,144),a.strokeStyle="#ffdd83",a.lineWidth=6,a.strokeRect(8,8,752,128),a.font="bold 66px Arial",a.textAlign="center",a.fillStyle="#fff2cf",a.fillText(n,384,96,710);let c=new sn(o);c.colorSpace=Nt;let l=new Ye(new Yt(r,r*.1875),new Ot({map:c,side:ln}));l.position.set(e,t,i),l.rotation.y=s,Rt.add(l)}var jx=[0,1,2].map(n=>{let e=document.createElement("canvas");e.width=1024,e.height=512;let t=e.getContext("2d");t.fillStyle="#e7dac9",t.fillRect(0,0,1024,512);for(let r=0;r<32;r++)for(let s=-1;s<29;s++){let o=s*36+r%2*18,a=r*16;t.fillStyle=xa(["#c58060","#b97053","#d89779","#b07054"]),t.fillRect(o,a,34,14),n!==0&&(a<398+40*St(o*.015)+Xt()*52||n===2)&&(t.fillStyle="#f8f6f0",t.fillRect(o,a,36,16))}for(let r=0;r<64e3;r++)t.fillStyle="rgba(68,44,29,"+Xt()*.18+")",t.fillRect(Xt()*1024,Xt()*512,1+Xt()*3,1+Xt()*2);for(let r=0;r<150;r++)t.fillStyle="#3523100b",t.fillRect(Xt()*1024,0,Xt()*19,Xt()*125);let i=new sn(e);return i.colorSpace=Nt,i.anisotropy=4,i});function Er(n,e,t,i,r){let s=r===1||e===-21&&n===12||e===-9&&n===-9||e===20&&n<0?6.6:3.6,o=xa([13866871,16372354,15326154,12245972,15908777,12874580]),a=Vt(t),c=St(t),l=(d,x)=>n+a*d+c*x,h=(d,x)=>e-c*d+a*x;function u(d,x,p,g,_,b,S){Zt(d,l(x,g),p,h(x,g),_,b,S,0,t)}let f=new Ye(new Sn(8.015,s,8.015),new Un({map:jx[Math.abs(Math.round(n+e))%3],color:o}));f.position.set(n,s/2,e),f.rotation.y=t,f.receiveShadow=!0;let m=r===0||r===5;if(m||Rt.add(f),r!==3){u(Kt,0,s+.86,3.94,8.2,.12,.28);for(let d of[-1,1]){u(Kt,d*3.84,s*.5,4.06,.26,s,.19);for(let x of[-2,2]){u(Ht,d*4.04,1.95,x,.1,1.4,1.32),u(Kt,d*4.23,2.74,x,.62,.15,1.8);for(let p=-2;p<=2;p++)u(ji,d*4.105,1.95,x+p*.21,.04,1.4,.055)}if(u(Kt,d*.92,1.26,4.13,.14,2.55,.19),!m)for(let x=0;x<4;x++)u(2448983,d*.34,.4+x*.51,4.16,.56,.39,.04);m||u(15774295,d*.1,1.17,4.21,.05,.24,.08)}for(let d=-8;d<=8;d++)u(10187348,d*.44,s+.22,4.04,.42,.18,.1);if(n<0&&r!==1){u(11249569,1.65,s+1.08,-1.25,3.2,2,2.5);for(let d=0;d<24;d++)u(d%2?6580329:9671306,d*.16-.17,s+2.12,-1.25,.16,.1,3);u(Ht,1.6,s+1,.02,1,1.96,.07)}if(r===0||r===2){u(Ht,-3,s+2.2,-1,.05,4.4,.05),u(15768603,-2.2,s+4,-1,1.6,.7,.04);for(let d=0;d<5;d++){let x=-3+d*1.5;u(Ht,x,s+.88,4.06,.04,.28,.04),u(12215619,x,s+1,4.06,.38,.34,.38),u(6856770,x,s+1.3,4.06,.45,.4,.44)}}}if(s>5){u(Kt,0,3.54,4.52,8.4,.18,1.6);for(let d of[-1,1]){u(Kt,d*3.82,5.08,5.15,.26,3,.26),u(Kt,d*3.82,1.79,5.15,.3,3.44,.3),u(Ht,d*2,5,4.09,1.37,1.39,.12);for(let x=0;x<6;x++)u(Kt,d*2-.55+x*.22,5,4.17,.048,1.37,.04)}u(Kt,0,s,4.73,8.42,.21,1.81),u(ji,0,4.51,5.15,7.9,.08,.085);for(let d=-15;d<=15;d++)u(ji,d*.25,4.05,5.15,.05,.92,.05);for(let d=0;d<6;d++)u(fa[d],d*.86-2.5,4.11,5.27,.77,1.03,.046)}if(m){let d=function(x,p,g,_,b,S=3.62){u(x,p,S*.5,g,_,S,b),si.push([l(p,g),h(p,g),b/2,_/2])};d(o,0,-3.9,8,.2),u(Kt,0,.024,0,8,.11,8),u(9651750,0,.09,-.43,3.45,.024,4.71),u(15575120,0,.105,-.43,2.47,.013,3.76);for(let x of[-1,1])if(d(o,x*3.92,0,.22,8),d(o,x*2.51,3.93,3.03,.18),d(ji,x*1.03,3.15,.11,1.52,2.41),u(16099665,x*1.14,1.26,2.57,.12,.13,.09),r===5){d(7092518,x*3.33,-.38,.58,5.73,2.3);for(let p=0;p<4;p++)for(let g=0;g<29;g++)u(fa[(g*3+p+Math.floor(g/3))%6],x*2.99,.31+p*.55,g*.19-3,.22,.38+g%3*.044,.169)}else d(9131051,2.64*x,-1.5,1.48,3.78,.48),u(x>0?ji:co,2.64*x,.52,-1.5,1.45,.12,3.73),u(Kt,2.64*x,.69,-2.82,1.21,.22,.64);u(o,0,3.04,3.93,2.2,1.14,.18),ho(r===5?"Larsiya \u2022 \u092A\u0941\u0938\u094D\u0924\u0915\u093E\u0932\u092F":"\u0918\u0930  \u2022  Warsu",n-3.75,2.19,e,4.4,t)}else si.push([n,e,4.2,4.2]),u(o,0,s/2,0,8,s,8),u(9464147,0,.24,0,8.1,.48,8.1);u(Kt,0,s,0,8.5,.22,8.5);for(let d of[-1,1]){u(o,0,s+.43,d*3.94,8,.76,.17),u(o,d*3.94,s+.43,0,.17,.76,8),Yx.push([l(d*2.55,4.067),1.75,h(d*2.55,4.067),t]),u(Ht,d*2.55,1.75,4.02,1.56,1.48,.08),u(Kt,d*2.55,2.56,4.25,1.95,.12,.69);for(let x=-.6;x<.7;x+=.3)u(9599065,d*2.55+x,1.75,4.09,.045,1.46,.05);s>4&&u(ji,d*2,5,4.02,1.6,1.6,.08)}if(m||(u(5783346,0,1.23,4.03,1.65,2.46,.12),u(ji,0,1.18,4.11,1.39,2.36,.07),u(Kt,0,.13,4.33,2.5,.26,.72)),i&&ho(i,l(0,4.26),3.05,h(0,4.26),5.3,t),r===2){for(let d=0;d<14;d++)u(d%2?Kt:co,d*.49-3.2,2.55,4.8,.49,.14,1.7);for(let d=0;d<24;d++)u(xa(fa),Xt()*6-3,2.22,5.4,.17,.37,.13)}if(r===3){Rr(3,16741654,n,s+3,e,8.27,6.48,8.27);for(let d=0;d<7;d++)hn(15181608,n,s+6.29+d*.158,e,.67-d*.079,.18,.67-d*.079);hn(Ht,n,s+8,e,.054,2.4,.054),u(16761120,.69,s+8.72,0,1.38,.78,.038);return}if(r===1){for(let d of[-2,2])for(let x of[-2,2])u(Kt,d,s+1.4,x,.32,2.8,.32);u(co,0,s+2.8,0,5,.28,5)}else{let d=l(-2.4,1.6),x=h(-2.4,1.6);hn(Kt,d,s+1,x,1.55,1.85,1.55);for(let p=0;p<6;p++)hn(14735817,d,s+.35+p*.29,x,1.62,.07,1.62);hn(Ht,d,s+2,x,.78,.13,.78);for(let p of[-2,2])u(Ht,p,s+1,3.4,.05,2,.05);u(Ht,0,s+1.85,3.4,4,.03,.03);for(let p=0;p<5;p++)u(xa(fa),p*.74-1.5,s+1.42,3.4,.65,.91,.045);Ar(12236717,l(2,1),s+1.2,h(2,1),1.5,.24,1.5,.9),u(Ht,2,s+.6,1,.07,1.3,.07)}}function al(n,e){let t=4.4+Xt()*4;if(!(Math.abs(n+87)<9||n<-50&&e<-40&&e>-55&&n>-123||n<-36&&Math.abs(e+32)<5||n<=-50&&e===-38)){sl.push([n,e,t]),hn(7820599,n,t*.38,e,.51,t*.76,.51);for(let i=0;i<13;i++){let r=Xt()*6.28,s=Xt()*t*.43;Ar(xa([6591023,4356407,9678134,4685351,8497199]),n+s*St(r),t-s*.55+Xt(),e+s*Vt(r),3+Xt(),3,3,Xt(),r)}}}Zt(11318621,0,-.23,0,510,.38,510);for(let n=-7;n<=7;n++)for(let e=-7;e<=7;e++){let t=n*24,i=e*24;if(!(Math.abs(t)<50&&Math.abs(i)<60)){Zt(xa([9677879,7775303,13939012,5870388]),t,-.04,i,23.5,.08,23.5);for(let r=-11;r<=11;r+=3)Zt(8951603,t+r,.017,i,.12,.04,23);Xt()<.83&&!(t+11>38&&t+11<133&&i+10>-104&&i+10<28)&&al(t+11,i+10)}}var cl=[[-30,-32,-127,-32],[58,32,82,32],[82,32,82,62],[82,62,60,62],[0,0,0,107],[0,0,0,-32],[0,-32,26,-32],[26,-32,26,-86],[26,-86,78,-86],[-30,-32,0,-32],[-30,-32,-30,32],[-72,32,85,32],[26,-86,-70,-59],[26,-86,97,-108],[26,-32,26,32]];for(let[n,e,t,i]of cl){let r=Wt(t-n,i-e),s=Math.atan2(t-n,i-e);Zt(14004604,(n+t)/2,.025,(e+i)/2,10,.04,r+8,0,s),Zt(15123858,(n+t)/2,.05,(e+i)/2,6.3,.035,r+6,0,s)}var Li=[[0,6,"Home","\u0926\u093E\u0926\u0940","\u0915\u093E \u0939\u094B \u092C\u092C\u0941\u0906, \u0906 \u0917\u0907\u0932\u093D? \u0930\u0938\u094B\u0908 \u092E\u0947\u0902 \u0906\u092E \u092A\u0928\u093E \u0930\u0916\u0932 \u092C\u093E\u0964"],[-30,-21,"Samrat Bhavan","\u092E\u0940\u0930\u093E","\u0905\u0930\u0947, \u0928\u092E\u0938\u094D\u0924\u0947! \u091A\u0932\u094B \u0924\u093E\u0932\u093E\u092C \u0924\u0915 \u0926\u094C\u0921\u093C \u0932\u0917\u093E\u090F\u0901\u0964 \u0926\u0947\u0916\u093D, \u0915\u0947 \u092A\u0939\u093F\u0932\u0947 \u092A\u0939\u0941\u0901\u091A\u0947 \u0932\u093E!"],[0,-9,"Deepu Maurya Kirana","\u0926\u0940\u092A\u0942","\u0915\u093E \u0939\u093E\u0932 \u092C\u093E? \u0932\u094B, \u0938\u0902\u0924\u0930\u0947 \u0935\u093E\u0932\u0940 \u092C\u0930\u094D\u092B\u093C\u0964 \u091C\u0932\u094D\u0926\u0940 \u0916\u093E \u0932\u094B, \u092A\u093F\u0918\u0932 \u091C\u093E\u090F\u0917\u0940!"],[66,-86,"Palm Mandir","\u0930\u093E\u0928\u0940","\u0930\u093E\u092E \u0930\u093E\u092E! \u092F\u093E\u0926 \u092C\u093E? \u0918\u0902\u091F\u0940 \u092C\u091C\u0947 \u0924\u0915 \u0939\u092E \u092F\u0939\u0940\u0902 \u0932\u0939\u0930\u0947\u0902 \u0917\u093F\u0928\u0924\u0947 \u0925\u0947\u0964"],[57,13,"Banyan Field","\u0917\u094B\u0932\u0942","\u0915\u093E \u0939\u094B \u0926\u094B\u0938\u094D\u0924, \u091D\u0942\u0932\u093E \u091D\u0942\u0932\u092C\u093D? \u0926\u093E\u0926\u0940 \u0915\u0940 \u0906\u0935\u093E\u091C\u093C \u0924\u0915 \u0939\u092E \u092F\u0939\u0940\u0902 \u0916\u0947\u0932\u0924\u0947 \u0925\u0947\u0964"],[0,97,"Larsiya Library","\u0930\u0935\u093F","\u0928\u092E\u0938\u094D\u0924\u0947! \u0924\u094B\u0939\u093E\u0930 \u0915\u0949\u092E\u093F\u0915 \u0938\u0901\u092D\u093E\u0932 \u0915\u0947 \u0930\u0916\u0932\u0947 \u092C\u093E\u0928\u0940\u0964 \u0928\u0940\u092E \u0915\u093E \u092A\u0924\u094D\u0924\u093E \u0905\u092D\u0940 \u092D\u0940 \u0939\u0948\u0964"],[-60,32,"Mango grove","\u0938\u094B\u0928\u0942","\u0905\u0930\u0947 \u092D\u0907\u092F\u093E, \u0915\u0907\u0938\u0928 \u092C\u093E\u0921\u093C\u093D? \u0915\u091A\u094D\u091A\u093E \u0906\u092E \u0914\u0930 \u0915\u093E\u0932\u093E \u0928\u092E\u0915 \u0916\u093E\u0913\u0917\u0947?"]];Er(-9,6,Ct/2,"Warsu\u2019s Home",0);Er(-39,-21,Ct/2,Li[1][2],1);Er(9,-9,-Ct/2,Li[2][2],2);Er(66,-95,0,Li[3][2],3);Er(-9,97,Ct/2,Li[5][2],5);for(let n of[-1,1])for(let e of[-21,-9,6,20,46])n===-1&&e===6||n===1&&e===-9||Er(n===1&&e===-21?12:n*9,e,-n*Ct/2);for(let n of[-21,-8,7,20])Er(35,n,-Ct/2),n!==-21&&Er(-39,n,Ct/2);for(let n of[-24,14,27])Er(n,42,Ct);for(let n of[-15,16])Er(n,-42,0);for(let n of[-27,-15,-1,13,26,39,56])for(let e of[-1,1])al(e*(5.5+Xt()),n);for(let n=0;n<15;n++)al(-50-Xt()*24,5+Xt()*19);for(let n=2;n<9;n++){let e=n*14-57;hn(8943978,-4.4,3.6,e,.21,7.2,.21),Zt(Ht,-4.4,6.9,e,1.6,.12,.13);for(let t of[-5,-4])for(let i=0;i<8;i++)Zt(Ht,t,6.95-.59*St((i+.5)*Ct/8),e+(i+.5)*1.75,.035,.035,1.78,.134*Vt((i+.5)*Ct/8))}for(let n=0;n<3e3;n++){let e=Xt()*160-80,t=Xt()*160-80;e>40&&t<28||e<-13&&e>-26&&t>-4&&t<14||t<-36&&e<9&&t>-54||cl.some(([i,r,s,o])=>Math.abs(i-s)<1?Math.abs(e-i)<5:Math.abs(t-r)<5)||Rr(3,8822327,e,.14,t,.15,.16+Xt()*.34,.14,0,0,Xt()-.5)}hn(4234927,50,.09,-65,32,.1,29);si.push([50,-65,13,12]);ho("Mango Grove",-60,2.1,26,6);for(let n of[-60])for(let e of[-2,2])Zt(Ht,n+e,.9,26,.12,1.8,.12);hn(12615755,17,.075,16,10,.13,10);hn(15317369,17,.14,16,8.7,.06,8.7);ho("Akhara",17,2.7,11,5);for(let n of[-1,1])Zt(Ht,17+n*2,.99,11,.13,2.65,.13);for(let[n,e]of[[-3.6,1],[3.65,-13],[-3.7,-23]]){for(let t of[-.48,.48])for(let i of[-1,1])hn(7486243,n+t,.32,e+i,.11,.64,.11);for(let t=0;t<24;t++)Zt(t%3?14722651:10041393,n,.52,e+t*.085-1,1.1,.1,.082)}for(let n of[-18,-3,12,25]){for(let t=0;t<36;t++){let i=t/36,r=5.45-St(i*Ct)*.94;Zt(Ht,10*i-5,r,n,.3,.023,.026,0,0,-.29*Vt(i*Ct)),t%2===0&&Rr(3,fa[t/2%6],10*i-5,r-.23,n,.38,.48,.034,0,0,Ct)}Zt(Ht,-4.04,5.7,n,.88,.09,.1),hn(Ht,-3.72,5.49,n,.05,.46,.05);let e=new Ye(ol[2],new Ot({color:16772246}));e.position.set(-3.72,5.15,n),e.scale.set(.38,.52,.38),Rt.add(e)}var Zx=new Ft,$x=[];for(let n=0;n<1200;n++){let e=Xt()*2*Ct,t=Xt()*1.4;$x.push(180*St(e)*Vt(t),180*St(t),180*Vt(e)*Vt(t))}Zx.setAttribute("position",new rt($x,3));var T0=new Os(Zx,new rs({size:.52,fog:!1}));Rt.add(T0);nx({box:Zt,cyl:hn,ball:Ar,sign:ho,solid:si,obj:Rr,iron:Ht,cream:Kt,teal:ji,red:co,pi:Ct});L1({box:Zt,cyl:hn,ball:Ar,obj:Rr,solid:si,sign:ho,cream:Kt,teal:ji,red:co,iron:Ht});var Zc=q1({scene:Rt,box:Zt,cyl:hn,ball:Ar,sign:ho,solid:si,tree:al,cream:Kt,iron:Ht,teal:ji,red:co}),m3=T1({scene:Rt,box:Zt,cyl:hn,ball:Ar,obj:Rr,solid:si,tree:al,trees:sl,wallMaps:jx}),g3=ex({scene:Rt,sky:pf,roads:cl,trees:sl,box:Zt,ball:Ar,cyl:hn,lamps:Yx}),Jx=[],x3=new Un;for(let[n,e]of qx.entries()){let t=new Map;for(let i of e){let r=i[0].elements,s=Math.round(r[12]/48),o=Math.round(r[14]/48),a=Math.max(Math.abs(r[0]),Math.abs(r[2]),Math.abs(r[8]),Math.abs(r[10]))>22?"terrain":s+","+o;t.has(a)||t.set(a,{u:s*48,v:o*48,items:[]}),t.get(a).items.push(i)}for(let[i,{u:r,v:s,items:o}]of t){let a=new Xn(ol[n],x3,o.length);o.forEach(([c,l],h)=>{a.setMatrixAt(h,c),a.setColorAt(h,new Ge(l))}),a.castShadow=a.receiveShadow=!0,Rt.add(a),i!=="terrain"&&Jx.push({u:r,v:s,mesh:a})}}var _3=Rt.children.filter(n=>n.userData.grass);function uo(n){let e=new wt;Rt.add(e);function t(c,l,h,u,f,m,d,x,p=e){return Rr(c,l,h,u,f,m,d,x,0,0,0,p)}let i=11032884;t(0,n,0,1.12,0,.54,.68,.33),t(1,i,0,1.48,0,.21,.21,.21),t(2,i,0,1.7,0,.46,.52,.46),t(2,2694682,0,1.86,.02,.51,.34,.51),t(2,2694682,0,1.77,.125,.49,.34,.32),t(1,16768660,0,1.425,0,.33,.067,.34);for(let c of[-1,1]){t(2,i,.201*c,1.69,0,.091,.13,.091);for(let l=0;l<4;l++)t(2,2498078,c*(l*.049+.021),1.91-l*.011,-.1+l*.04,.176,.133,.238)}let r=[];for(let c of[-1,1]){t(0,Ht,c*.09,1.69,-.203,.042,.041,.028);let l=new wt,h=new wt;e.add(l,h),r.push(l,h),l.position.set(c*.144,.85,0),h.position.set(c*.344,1.39,0),t(0,2439512,0,-.35,0,.225,.72,.25,l),t(0,Kt,0,-.69,-.05,.236,.16,.39,l),t(0,n,0,-.118,0,.16,.3,.27,h),t(1,Kt,0,-.22,0,.187,.05,.254,h),t(2,i,0,-.656,0,.17,.196,.177,h),t(0,2638166,0,-.646,-.057,.255,.13,.391,l),t(1,i,0,-.46,0,.143,.43,.16,h)}let s=new wt,o=new wt,a=new wt;e.add(s,o,a),t(2,n,0,1.955,0,.59,.327,.605,s),t(0,2112581,0,1.883,-.241,.51,.05,.355,s),t(1,16764785,0,2.118,0,.077,.034,.077,s);for(let c=0;c<5;c++){let l=t(2,[15633955,16762957,15034401][c%3],0,1.884+c*.054,.015,.625-c*.018,.226,.605,o);l.rotation.z=c%2?.13:-.11}for(let c of[-1,1])t(0,Ht,c*.11,1.695,-.222,.194,.119,.04,a).name="frame",t(0,1385780,c*.11,1.695,-.245,.159,.087,.023,a),t(0,5533823,c*.095,1.718,-.26,.068,.012,.007,a),t(0,Ht,c*.195,1.727,-.123,.025,.018,.2,a).name="frame",t(0,3481883,c*.091,1.763,-.204,.083,.016,.021).rotation.z=c*.09,t(2,16774877,c*.089,1.705,-.219,.014,.014,.014),t(0,Kt,c*.164,1.225,-.173,.094,.082,.024);t(0,Ht,0,1.716,-.231,.095,.025,.025,a).name="frame",t(2,12150082,0,1.653,-.211,.062,.065,.056),t(0,6960936,0,1.596,-.183,.097,.018,.018);for(let c of[-1,1])t(0,7354924,c*.058,1.609,-.179,.041,.018,.019).rotation.z=c*.48;return e.outfit={cap:s,wrap:o,shades:a,shirt:[e.children[0],r[1].children[0],r[3].children[0]],legs:[r[0].children[0],r[2].children[0]],shoes:[r[0].children[2],r[2].children[2]]},e.limbs=r,Vr(e,"00000",n),e.walk=c=>r.forEach((l,h)=>l.rotation.x=[1,-1,-1,1][h]*c),e.punch=c=>{c>0&&(r[3].rotation.x=c*1.65)},e}var Bt=uo(14300448);Zt(2309448,0,1.17,.22,.43,.54,.21,0,0,0,Bt);Zt(11761983,0,1.09,.33,.35,.24,.06,0,0,0,Bt);for(let n of[-1,1])Zt(7357992,n*.194,1.215,.16,.064,.514,.22,0,0,0,Bt),Zt(16173213,n*.11,1.09,.363,.03,.12,.032,0,0,0,Bt);Zt(16371060,0,1.329,.326,.134,.079,.025,0,0,0,Bt);var Kx=Li.map(([n,e],t)=>{let i=uo(fa[(t+2)%6]);return i.position.set(n-(t===1||t===6?3.75:2),.08,e),i.rotation.y=-2,i}),da=new hc(16769969,0,19,.52,.55,1.4);Rt.add(da,da.target);var w0=new kr(16763768,0,20);Rt.add(w0);var ye=0,_e=5,mt=0,Pn=.244,Ss=16,We=0,et=!1,ii={},oo=0,tl=!1,va=new Set,uf=!1,Xr=0,Qx="",wn,A0=!1,Sa=fe("garage"),Di=$1(Rt),bt=new ku,fo=[...Z1(si,sl),Zc.garageBoundary,Zc.templeBoundary,[-20.5,2,5.38,5.6,"stone"]],e_=D1(uo),br=dp(Bt),Tr=z1(Rt),jr=G1(Rt,uo),Ke=new wt;Rt.add(Ke);Ke.position.set(1.58,.08,2);var Lt=0,Cr=0,Mr=0,mf=0,Wr=!1,qr=0,t_=0,n_=null,ll=!1,cf=!1,E0=0;Ci(Ke,Lt);var ba=new ts,gf=new wt,jc=new vn(36,1,.05,90);ba.background=new Ge(1057579);ba.add(new cs(16774887,8232623,2.2),gf);for(let[n,e,t,i]of[[-5,6,-3,16769463],[4,3,4,13692927]]){let r=new ls(i,2.28);r.position.set(n,e,t),ba.add(r)}var i_=new Ye(new qn(3.12,3.2,.22,72),new Si({color:2834759}));i_.position.y=-.11;ba.add(i_);var r_=new Ye(new ui(3.04,.018,8,80),new Ot({color:16762981}));r_.rotation.x=Ct/2;ba.add(r_);function Mf(n){Cr=n,Ci(gf,n),E0=0;let e=at[n];fe("carName").textContent=e.name,fe("carInfo").textContent=e.type+"  \xB7  "+Math.round(e.top*3.6)+" km/h",fe("choose").textContent=(e.bike?"Ride ":"Drive ")+e.name,gf.scale.setScalar(e.bike?1.68:1),fe("carNumber").textContent=n+1+" / "+at.length+" \xB7 "+(e.bike?"Show cars":"Show cycles")}fe("carNumber").onclick=()=>Mf(at[Cr].bike?0:8);function y3(n){E0+=n,gf.rotation.y=(at[Cr].bike?1.88:2.44)+E0*.31;let e=an.aspect;jc.aspect=e,jc.updateProjectionMatrix(),jc.position.set(0,3.55,Math.max(8.9,8.7/e)),jc.lookAt(0,.8,0),Zr.render(ba,jc)}var xf=[[0,12],[0,-9],[0,-30],[22,-32],[26,-9],[26,17],[26,31],[4,32],[0,24]],kn=new wt,v3=new Ye(new ui(3.5,.128,8,54),new Ot({color:16761924,fog:!1})),s_=new Ye(new ac(3.2,3.5,44),new Ot({color:16771997,side:ln}));s_.rotation.x=-Ct/2;kn.add(v3,s_);Rt.add(kn);kn.visible=!1;var Sr=-1,o_=0;function a_(){let[n,e]=xf[Sr],[t,i]=xf[Sr-1]||[0,24];kn.position.set(n,.22,e),kn.rotation.y=Math.atan2(n-t,e-i)}function M3(){$i();let n=As(),e=[24,26,22,20].find(t=>!to(0,t,0,Cr,fo,n));if(e===void 0){fe("carInfo").textContent="Start line busy. Try again.";return}At&&xi(!1),Lt=Cr,Ci(Ke,Lt),bt.reset(),Ke.rotation.set(0,0,0),Ke.position.set(0,.09,e),ul(!0),Sa.close(),Sr=0,o_=We,kn.visible=!0,a_(),Dt("Village loop \u2022 Follow the golden gates")}fe("trial").onclick=M3;function S3(){if(Sr<0)return;let n=We-o_;if(Wt(ye-kn.position.x,_e-kn.position.z)<3.5){if(Sr++,Sr===xf.length){let t="kiriharapur-best-"+Lt,i=n;try{i=Math.min(n,Number(localStorage.getItem(t))||1/0),localStorage.setItem(t,String(i))}catch{}Dt("Finish \u2022 "+n.toFixed(1)+" s \xB7 Best "+i.toFixed(1)+" s"),kn.visible=!1,Sr=-1;return}a_()}fe("goal").textContent="Gate "+(Sr+1)+" / "+xf.length+" \xB7 "+n.toFixed(1)+" s",We>=Xr&&(fe("tip").textContent="Golden gate \xB7 "+Math.round(Wt(ye-kn.position.x,_e-kn.position.z))+" m")}var cn=null,D0=0,c_=0,ct=null,lo="",_f=0,nl=1,l_=0,h_=0,C0=0,pa=0,N0=n=>at[n]?.bike?2:4;function u_(){if(et||ct||nn>.2)return;let n=4,e;for(let[t,{state:i}]of en){if(!i.drive||Math.abs(i.speed)>1.45)continue;let r=Wt(ye-i.x,_e-i.z);r<n&&(n=r,e={id:t,s:i,full:i.occupancy>=N0(i.model)})}return e}function b3({id:n,s:e,full:t}){if(t){Dt("Vehicle full");return}cn||(At&&xi(!1),Pr(!0),Kn(),$n=null,cn=n,D0++,l_=We,Dt("Joining "+e.name+"\u2026"))}function hl(n){if(cn=null,!ct)return;let e=en.get(ct)?.state,t=e?.yaw??mt,i=e?.x??ye,r=e?.z??_e,s=[...As(),yr(Ke),...fo],o=_f===3?1:-1;e:for(let a of[1.92,2.45,3.34,4.2,5.2,6.6,8.2])for(let c of[0,4,1,7,3,5,2,6]){let l=t+Ct*c/4,h=i+o*Vt(l)*a,u=r+o*St(l)*a;if(Sf(h,u)&&!s.some(f=>gs(f,h,u,.29))){ye=h,_e=u;break e}}ct=null,_f=0,$n=null,Mr=0,qr=mt=t,Bt.visible=!0,Kn(),nn=wr=0,Pn=.22,C0=We+1.65,document.body.classList.remove("riding"),fe("rideBadge").hidden=!0;for(let a of["jump","hit","gun","run"])fe(a).hidden=!1;n&&Dt(n)}function T3(n,e){if(!e)return;if(lo=e,nl=n?.occupancy||1,ct&&(!en.get(ct)?.state.drive||n?.riding!==ct)){hl("Ride ended");return}if(!cn||n?.ticket!==D0||n.request!==cn)return;if(!n.riding){cn=null,Dt("No seat available \xB7 wait for a stop");return}if(ct)return;let t=en.get(n.riding)?.state;if(t?.drive){ct=n.riding,_f=n.seat,At&&xi(!1),Pr(!0),$n=null,Bt.visible=!1,Kn(),nn=wr=0,Mr=0,Zi=0,Pn=.23,ye=t.x,_e=t.z,mt=t.yaw,document.body.classList.add("riding");for(let i of["jump","hit","gun","run"])fe(i).hidden=!0;Dt("Riding with "+t.name+" \xB7 Look around freely")}}function w3(){let n=new Map;for(let[t,i]of en)i.state.riding&&n.set(t,[i.body,i.state.riding,i.state.seat]);ct&&n.set(lo,[Bt,ct,_f]);function e(t,i,r){if(at[r]?.bike)return;let s=[...n.values()].filter(o=>o[1]===i).map(o=>o[2]);if(!!t.userData.cabin!=!!s.length&&Ci(t,r,!!s.length),s.length)for(let o=1;o<=3;o++)t.getObjectByName("seat"+o).visible=s.includes(o)}et&&e(Ke,lo,Lt);for(let[t,i]of en)i.state.drive&&e(i.vehicle,t,i.state.model);for(let[t,[i,r,s]]of n){let o=r===lo?Ke:en.get(r)?.vehicle;if(i.visible=!1,!o)continue;if(at[o.userData.model]?.bike){i.visible=!0,i.position.copy(o.position),i.rotation.set(0,o.rotation.y,0),i.translateZ(.715),i.position.y+=.043,i.walk(0);for(let c of[0,2])i.limbs[c].rotation.x=.61,i.limbs[c+1].rotation.x=1.23}let a=en.get(t)?.tag;a&&(a.position.copy(o.position),a.position.y+=3.12+.43*s)}}function A3(n){let e=n.impact;if(!e||e.kind!=="soft"||!lo||e.target!==lo||ct||et||nn>1.15||We<C0||Wt(ye-e.x,_e-e.z)>3.75||Wt(ye-n.x,_e-n.z)>5.35)return;At&&xi(!1),Pr(!0),$n=null,Kn(),C0=We+1.85,pa=.61,h_=We+6,ri=Math.max(0,ri-(e.n>.71?2:1));let t=ye-n.x,i=_e-n.z,r=Wt(t,i)||1,s=t/r,o=i/r,a=[...fo,yr(Ke),...As()];for(let c=0;c<5+10*e.n;c++){let l=ye+s*.118,h=_e+o*.118;if(!Sf(l,h)||a.some(u=>gs(u,l,h,.23)))break;ye=l,_e=h}wr=2.1+2.6*e.n,fe("impact").classList.remove("flash"),fe("impact").offsetWidth,fe("impact").classList.add("flash"),Dt(n.name+" \xB7 Vehicle hit! "+ri+"/3 hearts"),ri||(Ma(0,5,0),ri=3,Dt("Back at home \xB7 Health restored"))}function E3(){let n=en.get(ct)?.state,e=fe("rideBadge"),t=fe("wound");e.hidden=!n&&!(et&&nl>1),e.hidden||(e.textContent=(n?"Passenger \xB7 "+n.name:"Driver")+" \xB7 "+(n?.occupancy||nl)+"/"+N0(n?.model??Lt)+" seats"),t.hidden=We>h_||!!ct||et||ri>=3,t.hidden||(t.textContent="\u2665".repeat(ri)+"\u2661".repeat(3-ri)+" \xB7 Eat to recover")}function U0(){if(ct||cn){Dt("Exit your ride first");return}Kn(),Di.update(0,!1,0,Lt),Mf(Lt),Sa.showModal(),fe("choose").focus?.()}fe("garageBtn").onclick=U0;fe("previous").onclick=()=>Mf((Cr+at.length-1)%at.length);fe("next").onclick=()=>Mf((Cr+1)%at.length);fe("cancelGarage").onclick=()=>Sa.close();fe("sound").onclick=()=>{cf=!cf,Di.mute(cf),fe("sound").textContent=cf?"Vehicle sounds off":"Vehicle sounds on"};function As(n=!0){let e=Tr.map(yr);if(n)for(let t of jr.drivers)e.push(yr(t.vehicle));for(let[t,{state:i}]of en)if(!i.riding)if(i.drive){let r=at[i.model]||at[0];e.push([i.x,i.z,r.width/2,r.length/2,"metal",i.yaw])}else i.height<1.2&&e.push([i.x,i.z,.27,.27,"soft",0,t]);for(let t of[...Kx,...e_,ma])e.push([t.position.x,t.position.z,.31,.31,"soft"]);return e}function ul(n){!n&&Ke.userData.cabin&&Ci(Ke,Lt,!1),n&&c_++,nl=1,cn=null,Pr(!0),et=n,Zi=0,Bt.visible=!n||!!at[Lt].bike,Qs(Bt,Ke,!1),Sr=-1,kn.visible=!1,Mr=mf=0,bt.v=bt.steer=bt.shock=bt.delay=0,ll=!1,Pn=.244,Kn(),document.body.classList.toggle("driving",n),fe("dash").hidden=fe("brake").hidden=fe("horn").hidden=!n,fe("horn").textContent=at[Lt].bike?"Bell":"Horn";for(let e of["jump","hit","gun","run"])fe(e).hidden=n;fe("moveLabel").textContent=n?at[Lt].bike?"Ride":"Drive":"Move",n?(Di.wake(),nn=wr=0,At=!1,Bt.weapon.visible=!1,ye=Ke.position.x,_e=Ke.position.z,mt=-Ke.rotation.y):(Di.update(0,!1,0,Lt),Ke.rotation.x=Ke.rotation.z=0)}function C3(){let n=St(mt),e=Vt(mt);for(let[t,i]of[[1.83,0],[-1.83,0],[0,3.19],[0,-3.19],[2.2,1],[-2.2,1]]){let r=ye+e*t-n*i,s=_e+n*t+e*i;if(Sf(r,s)&&!As().some(o=>gs(o,r,s,.31))&&!fo.some(([o,a,c,l])=>Math.abs(r-o)<c+.31&&Math.abs(s-a)<l+.31)){ul(!1),ye=r,_e=s;return}}Dt("Move to an open spot to exit")}function Sf(n,e){return Math.abs(n)<143&&Math.abs(e)<145&&Wt((n-50)/16,(e+65)/14.5)>1}function F0(){$i();let n=As(),e=!1,t=et?mt:-Ke.rotation.y,i=(r,s,o)=>!to(r,s,o,Cr,fo,n)&&!(Math.abs(r+9)<4.27&&(Math.abs(s-6)<4.27||Math.abs(s-97)<4.27));if(!et&&Bu(ye,_e)){t=Math.PI;for(let[r,s]of[[0,-23],[0,-18],[0,-12],[10,-32],[-12,-32]]){let o=r===0?Math.PI:Math.sign(r)*Math.PI/2;if(i(r,s,o)){t=o,Ke.position.set(r,.09,s),e=!0;break}}}else if((et||Wt(ye-Ke.position.x,_e-Ke.position.z)<4)&&i(Ke.position.x,Ke.position.z,t))e=!0;else for(let r of[0,2.5,4,7,11])for(let s=0;s<8&&!e;s++){let o=ye+r*St(s*Ct/4),a=_e-r*Vt(s*Ct/4);for(let c of[mt,0,Ct/2])if(i(o,a,c)){Ke.position.set(o,.08,a),t=c,e=!0;break}}if(!e){fe("carInfo").textContent="No room here. Move to a wider road.";return}At&&xi(!1),Lt=Cr,Ci(Ke,Lt),Ke.rotation.set(0,-t,0),bt.reset(),ul(!0),Sa.close(),Dt(at[Lt].name+" \u2022 Ready to drive")}fe("choose").onclick=F0;fe("horn").onclick=()=>{et&&Di.horn(at[Lt].bike)};fe("brake").onpointerdown=n=>{fe("brake").setPointerCapture(n.pointerId),ll=!0};fe("brake").onlostpointercapture=fe("brake").onpointercancel=fe("brake").onpointerup=()=>ll=!1;function R3(n,e,t,i,r){t_++,n_={x:n,z:e,kind:t,n:i,target:r},Di.burst(n,e,t,i),fe("impact").classList.remove("flash"),fe("impact").offsetWidth,fe("impact").classList.add("flash"),Dt(t==="soft"?"Emergency stop":t==="water"?"Water\u2019s edge":t==="edge"?"Village boundary":"Impact \u2022 "+Math.round(100-bt.damage)+"% condition")}function P3(){let n=at[Lt];da.intensity=et&&tl?155:0,da.intensity&&(da.position.set(ye+St(mt)*n.length*.52,1.11,_e-Vt(mt)*n.length*.52),da.target.position.set(ye+St(mt)*10,.06,_e-Vt(mt)*10))}function I3(){let n=Math.round(Math.abs(bt.v)*3.6);fe("speed").textContent=n,fe("gear").textContent=bt.v<-.2?"R":n?"D":"N",fe("make").textContent=at[Lt].name,fe("health").value=100-bt.damage,fe("health").classList.toggle("worn",bt.damage>=50),fe("condition").textContent=100-bt.damage+"%",fe("health").title=Math.ceil(100-bt.damage)+"% condition"}function f_(n,e){Zi=0,et||ct?(Mr+=n,mf=1.1):mt+=n,Pn=Ti.clamp(Pn+e,At?-.65:.05,At?.59:1.05)}function Kn(){ii={},wn=null,ff.reset(),ha.reset(),ll=!1,Wr=!1}function Ts(){return!!globalThis.matchMedia?.("(any-pointer:coarse), (max-width:920px)").matches||globalThis.navigator?.maxTouchPoints>0}var ff=Sp(fe("moveStick"),$i),ha=Sp(fe("viewStick"),$i);function d_(){document.body.classList.toggle("touch",Ts())}d_();var fl=fe("bg");fl.volume=.42;function p_(){fl.play().catch(()=>{fe("music").textContent="\u266B Tap"})}function $i(){A0||(A0=!0,p_())}fl.onplay=()=>fe("music").textContent="\u266B On";fl.onpause=()=>fe("music").textContent="\u266B Off";fe("music").onclick=()=>{A0=!0,Ii.toggle()};fe("clock").onclick=()=>Ss=tl?10:22;fe("run").onclick=()=>{uf=!uf,fe("run").textContent=uf?"Slow":"Run"};function Dt(n){Qx=n,Xr=We+5}var bs=!1,Pi=0,il=A1({stalls:xr,snacks:br,closest:()=>Du(ye,_e),use(n){return br.serve(n,We,Dt,!0)?(ri=3,!0):!1}});function Pr(n=!1){bs=!1,n&&(Pi=0),fe("rest").textContent="Sit",fe("rest").setAttribute("aria-pressed","false")}function m_(){if(!(et||ct||cn||nn||wr>0)){if(bs){Pr();return}At&&xi(!1),Kn(),Zi=0,bs=!0,fe("rest").textContent="Stand",fe("rest").setAttribute("aria-pressed","true")}}function g_(){et||ct||cn||nn||(At&&xi(!1),Kn(),il.open())}fe("rest").onclick=m_;fe("food").onclick=g_;function x_(){if($i(),ct||cn){hl("Left the vehicle");return}let n=u_();if(n){b3(n);return}if(At&&xi(!1),nn>0)return;if(et){C3();return}if(Ic(ye,_e)&&!Fu([Ke,...Tr],ye,_e)){Ii.showScreen();return}let e=Du(ye,_e);if(e>=0){br.serve(e,We,Dt)&&(ri=3);return}if(Bu(ye,_e)){U0();return}let t=Fu([Ke,...Tr],ye,_e);if(t){if(t!==Ke){let i=Tr.indexOf(t);Ke.userData.damage=bt.damage,Tr[i]=Ke,Ke=t,Lt=Ke.userData.model,bt.reset(),bt.damage=Ke.userData.damage||0}to(Ke.position.x,Ke.position.z,-Ke.rotation.y,Lt,fo,As())?(Cr=Lt,F0()):ul(!0);return}if(oo<0){O0();return}va.add(oo),Dt(Li[oo][3]+" \u2022 "+Li[oo][4])}fe("act").onclick=x_;var rl=fe("places"),Zi=0;function Ma(n,e,t,i=0){hl(),Ii.leaveScreen(),$n=null,ul(!1),Zi=i,nn=wr=0;let r=[Ke,...Tr,...jr.drivers.map(s=>s.vehicle)].map(yr);e:for(let s of[0,1,2,3,4,5])for(let o=0;o<8;o++){let a=n+St(o*Ct/4)*s,c=e+Vt(o*Ct/4)*s;if(!(si.some(l=>gs(l,a,c,.3))||r.some(l=>gs(l,a,c,.32)))){ye=a,_e=c;break e}}mt=qr=t,Pn=.16,Xr=0,rl.close()}var bf=Tp.map(([n,e,t,i],r)=>({name:t,action(){Ma(n,e,i,r===0?3.29:r===7?3.39:r===5?1.58:0),(r===1||r===2)&&(Pn=.338),r===0&&Dt("Hero Garage \u2022 Approach the steps to choose a vehicle"),t==="Paintball range"&&(xi(!0),Pn=.01,Dt("Hit all five \u2022 Drag to aim, tap or press F to fire"))}}));bf.push({name:"Akhara",action(){Ma(17,17,0),Dt("F to punch \u2022 Space to dodge the counter")}});Li.forEach(([n,e,t],i)=>bf.push({name:t,action:()=>i===4?Ma(n,e+4,.115,2.33):Ma(n,e+1,i===0||i===5?-Ct/2:-.42)}));for(let[n,e,t,i,r]of Pc)bf.push({name:n,action:()=>Ma(e,t,i,r)});var __=C1({roads:cl,trees:sl,solid:si,entries:bf,state:()=>({x:ye,z:_e,yaw:mt,remotes:en,done:va})});function O0(){Kn(),At&&xi(!1),__.show()}fe("menu").onclick=fe("map").onclick=O0;onkeydown=n=>{if(vf.active||Ii.busy||T_.open||n.isComposing)return;if(il.panel.open){n.key.toLowerCase()==="b"&&!n.repeat&&il.panel.close();return}if(Sa.open){n.key==="ArrowRight"&&fe("next").onclick(),n.key==="ArrowLeft"&&fe("previous").onclick(),n.key==="Enter"&&document.activeElement?.tagName!=="BUTTON"&&(n.preventDefault(),F0());return}if(rl.open){n.key.toLowerCase()==="m"&&!n.repeat&&rl.close();return}if(fe("lobby").open)return;$i();let e=n.key.toLowerCase();if(e===" "){n.preventDefault(),et?ii[" "]=1:n.repeat||M_();return}if(ii[e]=1,!n.repeat){if(e==="t"){n.preventDefault(),Ii.openChat();return}e==="q"&&fe("emote").onclick(),e==="h"&&et&&fe("horn").onclick(),e==="c"&&m_(),e==="b"&&g_(),e==="v"&&U0(),e==="g"&&xi(!At),e==="r"&&yf(),e==="f"&&(At?z0():S_()),e==="e"&&x_(),e==="m"&&O0(),e==="n"&&fe("clock").click()}};onkeyup=n=>ii[n.key.toLowerCase()]=0;onblur=()=>{Kn(),Di.update(0,!1,0,Lt)};document.addEventListener("visibilitychange",()=>{document.hidden&&onblur()});ws.onpointerdown=n=>{wn||($i(),wn=[ti(n),pr(n),ti(n),pr(n),n.pointerId],ws.setPointerCapture(n.pointerId))};ws.onpointermove=n=>{wn&&n.pointerId===wn[4]&&(f_((ti(n)-wn[0])*.007,(pr(n)-wn[1])*.005),wn[0]=ti(n),wn[1]=pr(n))};ws.onpointerup=n=>{wn&&wn[4]===n.pointerId&&(At&&Wt(ti(n)-wn[2],pr(n)-wn[3])<6&&z0(),wn=null)};ws.onlostpointercapture=ws.onpointercancel=n=>{wn&&wn[4]===n.pointerId&&(wn=null)};function L3(){let n=fe("map").getContext("2d");n.fillStyle="#899e60",n.fillRect(0,0,320,320),n.save(),n.translate(160,160),n.rotate(-mt-(et?Mr:0)),n.scale(2,2),n.translate(-ye,-_e),n.fillStyle="#469998",n.beginPath(),n.fillRect(-95,-182,16,364),n.arc(50,-65,15,0,7),n.fill();for(let[e,t,i,r]of cl)n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.lineWidth=7,n.strokeStyle="#f6dda7",n.stroke();for(let e of Rc){n.beginPath(),n.moveTo(e[0],e[1]);for(let t=2;t<e.length;t+=2)n.lineTo(e[t],e[t+1]);n.lineWidth=3.5,n.strokeStyle="#ebc597",n.stroke()}for(let[e,t,i,r]of si)e===50&&t===-65||e===-87&&r>25||(n.fillStyle="#ad7151",n.fillRect(e-i,t-r,i*2,r*2));n.fillStyle="#ffe58d";for(let e of Tr){let t=e.position.x,i=e.position.z;n.fillStyle=at[e.userData.model].bike?"#3a4C59":"#db4836",n.fillRect(t-1.65,i-1.65,3.3,3.3)}for(let e of jr.drivers)n.fillStyle="#243337",n.beginPath(),n.arc(e.vehicle.position.x,e.vehicle.position.z,1.5,0,Ct*2),n.fill();for(let[e,t]of[...Tp,...Pc.map(i=>i.slice(5))])n.fillStyle="#f7faf6",n.fillRect(e-2.7,t-2.7,5.4,5.4);Li.forEach(([e,t],i)=>{n.beginPath(),n.arc(e,t,4,0,7),n.fillStyle=va.has(i)?"#ffffff":"#ffb419",n.fill(),n.strokeStyle="#583920",n.lineWidth=1,n.stroke()});for(let{state:e}of en.values())n.beginPath(),n.arc(e.x,e.z,3.4,0,Ct*2),n.fillStyle="#52edff",n.fill(),n.strokeStyle="#153331",n.lineWidth=1,n.stroke();Sr>=0&&(n.beginPath(),n.moveTo(ye,_e),n.lineTo(kn.position.x,kn.position.z),n.strokeStyle="#ffe250",n.lineWidth=2,n.stroke(),n.beginPath(),n.arc(kn.position.x,kn.position.z,6,0,2*Ct),n.fillStyle="#ff9932",n.fill(),n.strokeStyle="white",n.stroke()),et||(n.fillStyle="#ec6946",n.fillRect(Ke.position.x-2,Ke.position.z-2,4,4)),n.restore(),n.beginPath(),n.moveTo(160,141),n.lineTo(147,176),n.lineTo(160,170),n.lineTo(173,176),n.closePath(),n.fillStyle="#172f31",n.fill()}var nn=0,wr=0,$c=0,R0=-1,Jc="",ri=3,Kc=0,ua=0,Qc=0,lf=0,ma=uo(4017086);ma.position.set(17,.18,15.55);var D3=Array.from({length:8},(n,e)=>{let t=new wt;return Rt.add(t),Ar(16755988,0,0,0,.58,.76,.54,0,0,.36,t),Ar(3705390,.2,.39,0,.45,.14,.25,0,0,.6,t),t.position.set(-60+St(e*2.4)*7,1,24-e*2.2),t}),At=!1,B0=0,k0=0,_a=12,ao=0,P0=-1,I0=-1,Vx=0,hf=0,ya=[],df=[],el=[];function y_(n){let e=new wt;n.add(e),e.position.set(.32,1.31,-.64),Zt(2241084,0,-.035,-.14,.18,.19,.66,0,0,0,e),Zt(16676917,0,.012,-.26,.185,.146,.45,0,0,0,e),hn(Ht,0,0,-.6,.105,.43,.105,Ct/2,0,0,e),hn(16755477,0,0,-.81,.124,.1,.124,Ct/2,0,0,e),hn(Ht,0,.144,-.22,.085,.27,.085,0,0,0,e),Ar(1782588,0,.27,-.22,.27,.22,.41,0,0,0,e),Zt(53165,0,.29,-.22,.269,.055,.25,0,0,0,e),e.visible=!1,n.weapon=e}y_(Bt);for(let n=0;n<5;n++){let e=new wt;Rt.add(e),e.position.set(60+(n-2)*3.1,2.28,48);for(let t=0;t<5;t++)hn(t%2?Kt:14235689,0,0,.025*t,2.14-t*.423,.05,2.14-t*.423,Ct/2,0,0,e);ya.push(e)}function xi(n){n&&Pr(!0),(et||ct||cn)&&(n&&Dt("Step out of the car first"),n=!1),At=n,Bt.weapon.visible=n,fe("reticle").hidden=fe("ammo").hidden=fe("reload").hidden=!n,fe("gun").textContent=n?"Holster":"Paint gun",fe("hit").textContent=n?"Fire":"Punch",n?(Pn=.09,Dt("Aim with drag \u2022 Fire with F or tap the view")):Pn=.26}function yf(){At&&_a<12&&!ao&&(ao=We+1.15)}function v_(n,e,t){let i=new Wo(new Ft().setFromPoints([n,e]),new is({color:7995373,transparent:!0}));if(Rt.add(i),df.push({line:i,death:We+.14}),t&&n.distanceTo(e)<53){let r=new Ye(ol[2],new Ot({color:[16731267,1369282,16760360][B0%3]}));if(r.scale.setScalar(.27),r.position.copy(e),Rt.add(r),el.push(r),el.length>30){let s=el.shift();Rt.remove(s),s.material.dispose()}}}function z0(){if(!At||ao||We-P0<.19)return;if(!_a){yf();return}$i(),P0=We,B0++,_a--;let n=new uc;n.setFromCamera({x:0,y:0},an);let e=Bt.weapon.localToWorld(new ga(0,0,-.87)),t=n.ray.origin.distanceTo(e)+54,i=new ga,r=new vi;for(let[o,a,c,l]of si)r.min.set(o-c,0,a-l),r.max.set(o+c,5,a+l),n.ray.intersectBox(r,i)&&(t=Math.min(t,i.distanceTo(n.ray.origin)));n.ray.direction.y<0&&(t=Math.min(t,(n.ray.origin.y-.11)/-n.ray.direction.y));let s=n.intersectObjects(ya.filter(o=>o.visible),!0)[0];if(s&&s.distance<t){let o=s.object.parent;ya.every(c=>c.visible)&&(Vx=We);let a=s.point.distanceTo(o.position)<.39?30:10;if(k0+=a,o.visible=!1,I0=We,t=s.distance,Dt(a===30?"Bullseye  +30":"Target hit  +10"),ya.every(c=>!c.visible)){let c=+(We-Vx).toFixed(1);hf=hf?Math.min(hf,c):c,Dt("All five \u2022 "+c+"s \u2022 Best "+hf+"s")}}v_(e,n.ray.at(t,new ga),!0),_a||yf()}function N3(){if(ao&&We>=ao&&(_a=12,ao=0),At&&(Bt.punch(.95),Bt.weapon.rotation.x=-(Pn-.04)+Math.max(0,.16-We+P0),fe("ammo").textContent=(ao?"Reloading\u2026":_a+" / 12")+"   \xB7   "+k0+" pts",fe("reticle").classList.toggle("on",We-I0<.28)),We-I0>2&&ya.every(n=>!n.visible)){ya.forEach(n=>n.visible=!0);for(let n of el)Rt.remove(n),n.material.dispose();el.length=0}for(let n=df.length-1;n>=0;n--){let{line:e,death:t}=df[n];e.material.opacity=(t-We)/.14,We>t&&(Rt.remove(e),e.geometry.dispose(),e.material.dispose(),df.splice(n,1))}}fe("gun").onclick=()=>xi(!At);fe("reload").onclick=yf;function M_(){$i(),!et&&!ct&&!cn&&!nn&&(Pr(!0),wr=7)}function S_(){$i(),!(et||ct||cn||We-R0<.44)&&(Pr(!0),R0=We,We>=Qc&&Wt(ye-17,_e-15.55)<2.25&&St(mt)*(17-ye)-Vt(mt)*(15.55-_e)>.12&&(Kc++,Kc>=5&&(Dt("\u0936\u093E\u092C\u093E\u0936 \u092A\u0939\u0932\u0935\u093E\u0928! \u092A\u093E\u0901\u091A\u094B\u0902 \u0926\u093E\u0901\u0935 \u0938\u0939\u0940 \u0932\u0917\u0932\u0947\u0902!"),Qc=We+5,ri=3,Kc=0,ua=0)))}fe("jump").onclick=M_;fe("hit").onclick=()=>At?z0():S_();function U3(n){wr-=18*n,nn=Math.max(0,nn+wr*n),nn||(wr=0),$c=Math.max(0,1-Math.abs(We-R0-.16)*6),T0.visible=tl,T0.position.set(ye,0,_e),Jc="",ma.rotation.y=Math.atan2(17-ye,15.55-_e),ma.walk(0),ma.rotation.z=Qc>We?.5:0,!et&&!ct&&Wt(ye-17,_e-15.55)<4.8&&Qc<We&&(ua+=n,Jc="\u0915\u093E \u0939\u094B \u092A\u0939\u0932\u0935\u093E\u0928!  "+Kc+"/5 \u0926\u093E\u0901\u0935 \u2022 "+ri+" \u091C\u093E\u0928 \u2022 "+(ua>1.38?"\u0905\u092C \u0915\u0942\u0926\u094B!":"\u0938\u093E\u092E\u0928\u0947 \u0906\u0915\u0947 \u0926\u093E\u0901\u0935 \u0932\u0917\u093E\u0935\u093D!"),ma.punch(ua>1.75?1:.34),ua>2&&(ua=0,nn<.45&&Wt(ye-17,_e-15.55)<2.6&&!--ri&&(Dt("\u0915\u093E \u0939\u094B \u092A\u0939\u0932\u0935\u093E\u0928, \u090F\u0915 \u092C\u093E\u0930 \u0914\u0930 \u0906\u091C\u093C\u092E\u093E\u0913!"),Kc=0,ri=3,Qc=We+4))),D3.forEach((e,t)=>{e.position.y=1+.14*St(We*3+t),e.rotation.y=We*2,e.visible&&!et&&!ct&&Wt(ye-e.position.x,_e-e.position.z)<1.65&&(e.visible=!1,lf++,br.earn(),il.addMango(),Dt(lf===8?"Basket full! All eight mangoes collected.":"Mangoes \u2022 "+lf+" / 8"))}),Wt(ye+60,_e-22)<19&&(Jc="Collect golden mangoes \u2022 "+lf+" / 8");for(let{body:e,vehicle:t,tag:i,meal:r,state:s}of en.values()){if(np(e),e.rotation.z=.41*(s.hurt||0),s.riding){e.visible=!1,t.visible=!1,Qs(e,t,!1),Eu(e,0),r.present(null);continue}e.visible=!s.drive||!!at[s.model]?.bike,t.visible=!!s.drive,s.drive&&Lc(t,s.speed||0,s.steer||0,n,s.braking);let o=s.drive?t:e;o.position.lerp(new ga(s.x,.09+s.height-.67*(s.sit||0),s.z),Math.min(1,n*15)),o.rotation.y=-s.yaw,e.walk(s.walk?St(We*11)*.55:0),e.punch(s.armed?.95:+s.punch||0),e.weapon.visible=s.armed,e.weapon.rotation.x=-s.aim,Qs(e,t,s.drive),Eu(e,s.drive?0:s.sit||0),r.present(s.drive?null:s.meal),!s.drive&&!s.walk&&!s.armed&&!s.meal&&!s.sit&&ip(e,s.gesture),i.position.copy(o.position),i.position.y+=s.drive?3.07:s.gesture?3.21:2.5}}var en=new Map;function b_(n){let e=en.get(n);Rt.remove(e.body,e.vehicle,e.tag);for(let t of e.vehicle.children)t.name==="tail"&&t.material.dispose();e.tag.material.map.dispose(),e.body.bubble?.material.map.dispose(),e.tag.material.dispose(),e.body.traverse(t=>t.material?.dispose()),en.delete(n)}function F3(n,e,t,i){if(jr.sync(e?.drivers),e&&(Ss=e.hour,!en.size&&Wt(e.x-ye,e.z-_e)<1.5)){let r=[[-1.55,1.5],[1.6,1.5],[-1.55,3.5],[1.6,3.5],[0,5],[-2,5.7],[2,5.7]],[s,o]=r.find(([a,c])=>[...n.values()].every(l=>Wt(l.x-ye-a,l.z-_e-c)>1))||r[0];!et&&Wt(ye,_e-5)<2&&(ye+=s,_e+=o)}for(let r of en.keys())n.has(r)||b_(r);for(let[r,s]of n){if(!en.has(r)){let a=uo(s.color),c=new wt,l=document.createElement("canvas");l.width=384,l.height=64;let h=new sn(l);h.colorSpace=Nt;let u=new Or(new or({map:h}));u.scale.set(2.7,.45,1),y_(a),Rt.add(u,c),a.position.set(s.x,.09,s.z),en.set(r,{body:a,vehicle:c,tag:u,c:l,meal:dp(a)})}let o=en.get(r);if(o.state?.name!==s.name||o.state?.score!==s.score){let a=o.c.getContext("2d");a.fillStyle="#153635",a.fillRect(0,0,384,64),a.fillStyle="#ffe4a4",a.font="bold 36px Arial",a.textAlign="center",a.fillText(s.name+" \xB7 "+s.score,192,45,370),o.tag.material.map.needsUpdate=!0}if(o.state&&s.shot!==o.state.shot&&s.armed){let a=new ga(s.x,1.42+s.height,s.z);v_(a,a.clone().addScaledVector(new ga(St(s.yaw),-s.aim,-Vt(s.yaw)),19),!1)}if(s.drive&&o.vehicle.userData.model!==(s.model||0)&&Ci(o.vehicle,s.model||0),s.drive&&!o.state?.drive&&o.vehicle.position.set(s.x,.09,s.z),s.drive&&o.state&&s.impactCount!==o.state.impactCount&&s.impact){let a=s.impact;A3(s),Di.burst(a.x,a.z,a.kind,a.n,!1)}Vr(o.body,s.style,s.color),o.state=s}T3(t,i)}var $n=null,T_=u1({clear:Kn,notify:Dt,start(n){if(n<0){$n=null;return}if(et||ct||cn||nn||br.phase(We)){Dt("Stand on foot with empty hands to emote");return}Pr(!0),At&&xi(!1),$n=[n,0],qr=mt+Ct}}),Ii=g1({faceScreen(){mt=qr=Math.atan2(105-ye,_e-7.13),Pn=.03,Zi=1.8},clear:Kn,bg:fl,play:p_,notify:Dt,quiet:()=>Di.update(0,!1,0,Lt)});function O3(){$i(),Bx(()=>({x:ye,z:_e,yaw:et?mt:qr,model:Lt,speed:bt.v,drivers:jr.snapshot(),request:cn,ticket:D0,trip:c_,hurt:Math.min(1,pa*1.65),sit:Pi,meal:br.phase(We),gesture:$n,steer:bt.steer,braking:bt.brake,impactCount:t_,impact:n_,height:nn+(et?0:Uc(ye,_e)),hour:Ss,score:va.size,armed:At,shot:B0,aim:Pn,points:k0,drive:et,punch:$c,walk:Wr,name:vf.name,style:Bt.look,color:Bt.children[0].material.color.getHex()}),F3,()=>{jr.sync(null),hl(),lo="",nl=1;for(let n of en.keys())b_(n)},Dt,{channel:Ii.channel})}var vf=I1({person:uo,renderer:Zr,hero:Bt,enter:O3,clear:Kn,quiet:()=>Di.update(0,!1,0,Lt)}),Hx=0,Wx=!0;function w_(n){let e=Math.min(.07,(n-Hx)/1e3);if(Hx=n,requestAnimationFrame(w_),vf.active){Ii.leaveScreen(),vf.draw(e),Wx&&(Wx=!1,globalThis.villageLaunch?.ready());return}if(Sa.open){Ii.leaveScreen(),y3(e);return}if(rl.open||il.panel.open||fe("lobby").open||T_.open||Ii.busy){Kn(),Di.update(0,!1,0,Lt);return}We+=e,!ct&&cn&&We-l_>3&&(cn=null,Dt("No response from the driver")),ct&&!en.get(ct)?.state.drive&&hl("Ride ended"),pa=Math.max(0,pa-e),Ss=(Ss+e/25)%24;let t=Ti.smoothstep(St((Ss-6)*Ct/12),-.18,.23);tl=t<.5,pf.material.uniforms.day.value=t,Xx.intensity=.42+t*1.36,Yr.intensity=.16+t*2.18,Rt.fog.color.set(2306903).lerp(new Ge(16772041),t),w0.intensity=(1-t)*68,w0.position.set(ye,4,_e-2);let i=(ii.d||ii.arrowright||0)-(ii.a||ii.arrowleft||0),r=(ii.w||ii.arrowup||0)-(ii.s||ii.arrowdown||0),s=ff.x,o=ff.y;(ha.x||ha.y)&&f_(ha.x*e*(At?1.35:2.45),-ha.y*e*.88),Wr=!1;let a=As(!1);a.push(yr(Ke)),!et&&!ct&&a.push([ye,_e,.32,.32,"soft"]),jr.step(e,a);let c=Jn?104:64;for(let{u:_,v:b,mesh:S}of Jx)S.visible=Wt(_-ye,b-_e)<(Jn?184:137);for(let _ of _3)_.visible=Jn&&Wt(_.userData.grass[0]-ye,_.userData.grass[1]-_e)<64;for(let _ of Tr)_.visible=Wt(ye-_.position.x,_e-_.position.z)<c;Ke.visible=!0;for(let{vehicle:_,rider:b}of jr.drivers)_.visible=Wt(ye-_.position.x,_e-_.position.z)<c,b&&(b.visible=_.visible);if(bs&&Wt(s,r+o)>.05&&Pr(),Pi=Ti.clamp(Pi+(bs?1:-1)*e*2.66,0,1),ct){let _=en.get(ct).vehicle;ye=_.position.x,_e=_.position.z,mt=qr=-_.rotation.y,Mr+=i*e*1.94}else if(cn||pa>.24)Wr=!1;else if(et){let _=Ti.clamp(i+s,-1,1),b=Ti.clamp(r+o,-1,1),S=bt.step(ye,_e,mt,Lt,_,b,ll||!!ii[" "],e,fo,As(),R3);ye=S.x,_e=S.z,mt=S.yaw,mf-=e,mf<=0&&!wn&&ha.id===null&&Math.abs(bt.v)>.12&&(Mr=Math.atan2(St(Mr),Vt(Mr))*Math.exp(-4*e)),Lc(Ke,bt.v,bt.steer,e,bt.brake||bt.delay>0),Ke.rotation.order="YXZ",Ke.rotation.z=.043*bt.steer*bt.v/at[Lt].top+.04*bt.shock*St(We*54),Ke.rotation.x=bt.shock*.091*St(We*47)+(bt.brake?.032:0),I3()}else{mt+=i*e*2.15;let _=r+o,b=Wt(s,_),S=4*(ii.shift||uf?br.boost(We)?2.04:1.7:1)*e/Math.max(1,b),E=ye+(St(mt)*_+Vt(mt)*s)*S,v=_e+(-Vt(mt)*_+St(mt)*s)*S;if(b>.03&&Pi===0){Wr=!0;let y=[Ke,...Tr,...jr.drivers.map(T=>T.vehicle)].map(yr),M=(T,w)=>Sf(T,w)&&Math.abs(Uc(T,w)-Uc(ye,_e))<.37&&!si.some(L=>gs(L,T,w,.243))&&!y.some(L=>gs(L,T,w,.19));M(E,_e)&&(ye=E),M(ye,v)&&(_e=v)}!bs&&(!$n||Wr)&&(qr=mt+(!At&&ff.id!==null&&b>.05?Math.atan2(s,_):0))}P3(),Di.update(e,et,bt.v,Lt),np(Bt);let l=et?Ke:Bt;if(U3(e),ct){let _=en.get(ct).vehicle;ye=_.position.x,_e=_.position.z,mt=qr=-_.rotation.y}let h=et||ct?0:Uc(ye,_e);l.position.set(ye,.09+nn+h-.67*Pi,_e),l.rotation.y=et?-mt:-qr,Bt.rotation.z=pa*.78,Bt.walk(Wr?St(We*11)*.58:0),Bt.punch($c),Eu(Bt,Pi),Bt.limbs[3].rotation.y=0,br.update(We,et||!!ct||At||!!$c),e_.forEach((_,b)=>{let S=Wt(ye-_.position.x,_e-_.position.z);_.visible=S<c,_.rotation.y=S<5?Math.PI+Math.atan2(ye-_.position.x,Math.max(.5,_e-_.position.z)):Ct,_.limbs[3].rotation.x=.79+.24*St(We*2.75+b*2),_.limbs[1].rotation.x=1.13+.13*Vt(We*2.45+b*2)}),$n&&($n[1]+=e,Wr||$c||nn||bs||et||At||br.phase(We)||$n[1]>=ta[$n[0]][2]?$n=null:ip(Bt,$n)),Qs(Bt,Ke,et),w3(),N3(),g3(We,t,Jn),m3(We,ye,_e,Ii.track),Zc.lamp.userData.dargah.visible=Math.abs(ye+20.5)<19&&Math.abs(_e-2)<17,Zc.lamp.visible=Math.abs(ye+109)<25&&Math.abs(_e+46)<25,Math.abs(ye+87)<(Jn?88:60)&&Zc.flow(We),Kx.forEach((_,b)=>{_.visible=Wt(ye-_.position.x,_e-_.position.z)<c,_.position.z=Li[b][1]+St(We*.8+b)*1.65,_.walk(.24*St(We*5)),_.rotation.y=Math.atan2(_.position.x-ye,_.position.z-_e)}),oo=Li.findIndex(([_,b])=>Wt(_-ye,b-_e)<6);let u=mt+(et||ct?Mr:0),f=et||ct?an.aspect<.7?8.8:7.65:At?3.4:5.3;ye<-99&&!et&&!At&&(f+=Zi*.85);for(let _=.6;_<f;_+=.2)if(si.some(([b,S,E,v,y])=>y!=="water"&&y!=="metal"&&Math.abs(ye-_*St(u)-b)<E+.12&&Math.abs(_e+_*Vt(u)-S)<v+.12)){f=_;break}an.position.set(ye-f*St(u),(et||ct?2.04:1.55)+h+nn*.65+Pn*f+(et||ct?Math.max(0,4-f)*.78:0),_e+f*Vt(u));let m=!et&&(ye<-4.6&&ye>-13.1&&(Math.abs(_e-6)<4.2||Math.abs(_e-97)<4.2)||Math.abs(ye+20.5)<5.43&&Math.abs(_e-2)<5.6||h>1.2||Math.abs(ye+64)<12&&_e<-37&&_e>-54||Math.abs(ye+109)<8.2&&_e<-37.5&&_e>-53.3);m&&(an.position.y=Math.min(an.position.y,3.14+h)),Pi&&(an.position.y-=.34*Pi),(Wr||i||At)&&(Zi*=Math.exp(-e*5.5)),Zi<.001&&(Zi=0),an.lookAt(ye+St(u)*(2-2*Pi),Zi+h+1.28+nn*.65-.58*Pi,_e-Vt(u)*(2-2*Pi)),et&&bt.shock&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches&&(an.position.x+=St(We*141)*.138*bt.shock,an.position.y+=Vt(We*104)*.13*bt.shock),At&&(an.position.set(ye-f*St(mt)+.67*Vt(mt),h+Math.max(.4,Math.min(m?3.14:12,1.69+nn+Pn*f)),_e+f*Vt(mt)+.67*St(mt)),an.lookAt(ye+St(mt)*12,h+1.69+nn-12*Pn,_e-Vt(mt)*12)),Ii.watching&&!et&&!At&&(an.position.y+=1.74,an.lookAt(ye+St(u)*2,3.86+nn-Pn*6,_e-Vt(u)*2)),pf.position.copy(an.position),Yr.position.set(ye-39,31+t*10,_e-22),Yr.target.position.set(ye,0,_e),fe("clock").textContent=(tl?"\u263E ":"\u2600 ")+String(Math.floor(Ss)).padStart(2,"0")+":"+String(Math.floor(Ss*60)%60).padStart(2,"0"),fe("goal").textContent=va.size===7?"All seven memories found":"\u2726  Summer memories   "+va.size+" / 7";let d=Du(ye,_e),x=Fu([Ke,...Tr],ye,_e),p=Bu(ye,_e);if(fe("act").textContent=et?at[Lt].bike?"Dismount":"Exit car":Ic(ye,_e)&&!x?"Screen":d>=0?xr[d].action:p?"Browse":x?at[x.userData.model].bike?"Ride":"Drive":oo<0?"Travel":"\u092C\u093E\u0924 \xB7 "+Li[oo][3],fe("tip").textContent=We<Xr?Qx:Ts()?"Left stick moves \xB7 Right stick looks":"W S Move  \xB7  A D Turn  \xB7  Drag to look  \xB7  M Map",We>Xr&&Jc&&(fe("tip").textContent=Jc),At&&We>Xr&&(fe("tip").textContent=Ts()?"Drag to aim \xB7 Tap to fire":"Drag to aim \xB7 Tap or F to fire \xB7 R to reload"),!et&&!At&&We>=Xr){let _=fe("tip");bs?_.textContent="Seated \xB7 Look around or open Food":Ic(ye,_e)&&!x?_.textContent="Party Square \xB7 Choose a song or video":d>=0?_.textContent=xr[d].host+" \u2022 "+xr[d].name+(d===0?" \xB7 Wallet \u20B9"+br.balance():""):p?_.textContent="Hero Garage \u2022 Browse all 11 models":x?_.textContent=at[x.userData.model].name+" \u2022 "+at[x.userData.model].type:Math.abs(ye)<9&&_e<-20&&_e>-35&&(_.textContent="Hero Garage \u2022 Walk up either side staircase")}et&&We>Xr&&(fe("tip").textContent=bt.damage>=50?"Low condition \xB7 Select a vehicle in Garage to repair":Ts()?"Left stick drives \xB7 Right stick looks":"W S Drive \xB7 A D Steer \xB7 Space Brake \xB7 V Garage");let g=u_();(g||cn||ct)&&(fe("act").textContent=ct?"Exit":cn?"Cancel":g.full?"Full":"Join ride",We>Xr&&(fe("tip").textContent=ct?"Passenger \xB7 Drag to look \xB7 Exit to get out":cn?"Waiting for a seat":g.s.name+" \xB7 "+(g.s.occupancy||1)+"/"+N0(g.s.model)+" seats")),E3(),S3(),L3(),Zr.render(Rt,an),Ii.project(an,Ic(ye,_e))}requestAnimationFrame(w_)});B3();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
