(()=>{var kn=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var ru=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function rn(i,t,e){return Math.max(t,Math.min(e,i))}function Ol(i,t){return(i%t+t)%t}function Xu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qu(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function Yu(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function Zu(i,t=1){return t-Math.abs(Ol(i,t*2)-t)}function $u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ju(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ku(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ju(i,t){return i+Math.random()*(t-i)}function Qu(i){return i*(.5-Math.random())}function td(i){i!==void 0&&(ic=i);let t=ic+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ed(i){return i*hr}function nd(i){return i*gr}function id(i){return(i&i-1)===0&&i!==0}function sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function od(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*x,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*x,a*c);break;case"ZYZ":i.set(l*x,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ps(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function vh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ad(){let i=_r("canvas");return i.style.display="block",i}function lr(i){i in sc||(sc[i]=!0,console.warn(i))}function ld(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Ho(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);let a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function ea(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function bd(i,t,e,n,s,r,o,a){let l;if(t.side===fn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yr);return c<e.near||c>e.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Gr),i.getVertexPosition(l,Wr),i.getVertexPosition(c,Xr);let h=bd(i,t,e,n,Gr,Wr,Xr,Mc);if(h){let d=new Z;es.getBarycoord(Mc,Gr,Wr,Xr,d),s&&(h.uv=es.getInterpolatedAttribute(s,a,l,c,d,new jt)),r&&(h.uv1=es.getInterpolatedAttribute(r,a,l,c,d,new jt)),o&&(h.normal=es.getInterpolatedAttribute(o,a,l,c,d,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new Z,materialIndex:0};es.getNormal(Gr,Wr,Xr,f.normal),h.face=f,h.barycoord=d}return h}function Hs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function _n(i){let t={};for(let e=0;e<i.length;e++){let n=Hs(i[e]);for(let s in n)t[s]=n[s]}return t}function Sd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}function bh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Rd(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<d.length;p++){let x=d[f],y=d[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++f,d[f]=y)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let y=d[p];i.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function um(i,t,e,n,s,r,o){let a=new de(0),l=r===!0?0:1,c,h,d=null,f=0,p=null;function x(T){let M=T.isScene===!0?T.background:null;return M&&M.isTexture&&(M=(T.backgroundBlurriness>0?e:t).get(M)),M}function y(T){let M=!1,_=x(T);_===null?u(a,l):_&&_.isColor&&(u(_,1),M=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,M){let _=x(M);_&&(_.isCubeTexture||_.mapping===Co)?(h===void 0&&(h=new ze(new yr(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Hs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ki.copy(M.backgroundRotation),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(Ki)),h.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,(d!==_||f!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new ze(new Vi(2,2),new Xe({name:"BackgroundMaterial",uniforms:Hs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Te.getTransfer(_.colorSpace)!==Ue,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function u(T,M){T.getRGB(Jr,Mh(i)),n.buffers.color.setClear(Jr.r,Jr.g,Jr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,u(a,l)},render:y,addToRenderList:m}}function dm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,D,j,V,H){let at=!1,tt=d(V,j,D);r!==tt&&(r=tt,c(r.object)),at=p(b,V,j,H),at&&x(b,V,j,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,_(b,D,j,V),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,D,j){let V=j.wireframe===!0,H=n[b.id];H===void 0&&(H={},n[b.id]=H);let at=H[D.id];at===void 0&&(at={},H[D.id]=at);let tt=at[V];return tt===void 0&&(tt=f(l()),at[V]=tt),tt}function f(b){let D=[],j=[],V=[];for(let H=0;H<e;H++)D[H]=0,j[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:j,attributeDivisors:V,object:b,attributes:{},index:null}}function p(b,D,j,V){let H=r.attributes,at=D.attributes,tt=0,bt=j.getAttributes();for(let et in bt)if(bt[et].location>=0){let Pt=H[et],vt=at[et];if(vt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(vt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(vt=b.instanceColor)),Pt===void 0||Pt.attribute!==vt||vt&&Pt.data!==vt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==V}function x(b,D,j,V){let H={},at=D.attributes,tt=0,bt=j.getAttributes();for(let et in bt)if(bt[et].location>=0){let Pt=at[et];Pt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(Pt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(Pt=b.instanceColor));let vt={};vt.attribute=Pt,Pt&&Pt.data&&(vt.data=Pt.data),H[et]=vt,tt++}r.attributes=H,r.attributesNum=tt,r.index=V}function y(){let b=r.newAttributes;for(let D=0,j=b.length;D<j;D++)b[D]=0}function m(b){u(b,0)}function u(b,D){let j=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;j[b]=1,V[b]===0&&(i.enableVertexAttribArray(b),V[b]=1),H[b]!==D&&(i.vertexAttribDivisor(b,D),H[b]=D)}function T(){let b=r.newAttributes,D=r.enabledAttributes;for(let j=0,V=D.length;j<V;j++)D[j]!==b[j]&&(i.disableVertexAttribArray(j),D[j]=0)}function M(b,D,j,V,H,at,tt){tt===!0?i.vertexAttribIPointer(b,D,j,H,at):i.vertexAttribPointer(b,D,j,V,H,at)}function _(b,D,j,V){y();let H=V.attributes,at=j.getAttributes(),tt=D.defaultAttributeValues;for(let bt in at){let et=at[bt];if(et.location>=0){let wt=H[bt];if(wt===void 0&&(bt==="instanceMatrix"&&b.instanceMatrix&&(wt=b.instanceMatrix),bt==="instanceColor"&&b.instanceColor&&(wt=b.instanceColor)),wt!==void 0){let Pt=wt.normalized,vt=wt.itemSize,Ut=t.get(wt);if(Ut===void 0)continue;let Ht=Ut.buffer,ut=Ut.type,Mt=Ut.bytesPerElement,Dt=ut===i.INT||ut===i.UNSIGNED_INT||wt.gpuType===Pl;if(wt.isInterleavedBufferAttribute){let Tt=wt.data,Wt=Tt.stride,St=wt.offset;if(Tt.isInstancedInterleavedBuffer){for(let qt=0;qt<et.locationSize;qt++)u(et.location+qt,Tt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let qt=0;qt<et.locationSize;qt++)m(et.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let qt=0;qt<et.locationSize;qt++)M(et.location+qt,vt/et.locationSize,ut,Pt,Wt*Mt,(St+vt/et.locationSize*qt)*Mt,Dt)}else{if(wt.isInstancedBufferAttribute){for(let Tt=0;Tt<et.locationSize;Tt++)u(et.location+Tt,wt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Tt=0;Tt<et.locationSize;Tt++)m(et.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Ht);for(let Tt=0;Tt<et.locationSize;Tt++)M(et.location+Tt,vt/et.locationSize,ut,Pt,vt*Mt,vt/et.locationSize*Tt*Mt,Dt)}}else if(tt!==void 0){let Pt=tt[bt];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(et.location,Pt);break;case 3:i.vertexAttrib3fv(et.location,Pt);break;case 4:i.vertexAttrib4fv(et.location,Pt);break;default:i.vertexAttrib1fv(et.location,Pt)}}}}T()}function C(){U();for(let b in n){let D=n[b];for(let j in D){let V=D[j];for(let H in V)h(V[H].object),delete V[H];delete D[j]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let D=n[b.id];for(let j in D){let V=D[j];for(let H in V)h(V[H].object),delete V[H];delete D[j]}delete n[b.id]}function I(b){for(let D in n){let j=n[D];if(j[b.id]===void 0)continue;let V=j[b.id];for(let H in V)h(V[H].object),delete V[H];delete j[b.id]}}function U(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfProgram:I,initAttributes:y,enableAttribute:m,disableUnusedAttributes:T}}function fm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x];e.update(p,n,1)}function l(c,h,d,f){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let x=0;for(let y=0;y<d;y++)x+=h[y]*f[y];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==on&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===Kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==wn&&!U)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:T,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:C,maxSamples:R}}function mm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Un,a=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let x=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let T=r?0:n,M=T*4,_=u.clippingState||null;l.value=_,_=h(x,f,M,p);for(let C=0;C!==M;++C)_[C]=e[C];u.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,x){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let u=p+y*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<u)&&(m=new Float32Array(u));for(let M=0,_=p;M!==y;++M,_+=4)o.copy(d[M]).applyMatrix4(T,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function gm(i){let t=new WeakMap;function e(o,a){return a===ba?o.mapping=zs:a===Sa&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ba||a===Sa)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new el(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}function _m(i){let t=[],e=[],n=[],s=i,r=i-Is+1+wc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Is?l=wc[o-i+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,x=6,y=3,m=2,u=1,T=new Float32Array(y*x*p),M=new Float32Array(m*x*p),_=new Float32Array(u*x*p);for(let R=0;R<p;R++){let I=R%3*2/3-1,U=R>2?0:-1,S=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];T.set(S,y*x*R),M.set(f,m*x*R);let b=[R,R,R,R,R,R];_.set(b,u*x*R)}let C=new ln;C.setAttribute("position",new Fe(T,y)),C.setAttribute("uv",new Fe(M,m)),C.setAttribute("faceIndex",new Fe(_,u)),t.push(C),s>Is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ac(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=Co,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xm(i,t,e){let n=new Float32Array(ns),s=new Z(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Cc(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function Rc(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tn,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function vm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ba||l===Sa,h=l===zs||l===Bs;if(c||h){let d=t.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Gs(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Gs(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let y=f.morphAttributes[x];for(let m=0,u=y.length;m<u;m++)t.remove(y[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){let f=d.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let x in p){let y=p[x];for(let m=0,u=y.length;m<u;m++)t.update(y[m],i.ARRAY_BUFFER)}}function c(d){let f=[],p=d.index,x=d.attributes.position,y=0;if(p!==null){let T=p.array;y=p.version;for(let M=0,_=T.length;M<_;M+=3){let C=T[M+0],R=T[M+1],I=T[M+2];f.push(C,R,R,I,I,C)}}else if(x!==void 0){let T=x.array;y=x.version;for(let M=0,_=T.length/3-1;M<_;M+=3){let C=M+0,R=M+1,I=M+2;f.push(C,R,R,I,I,C)}}else return;let m=new(vh(f)?fo:uo)(f,1);m.version=y;let u=r.get(d);u&&t.remove(u),r.set(d,m)}function h(d){let f=r.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function bm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function c(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*o,x),e.update(p,n,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let u=0;u<x;u++)m+=p[u];e.update(m,n,1)}function d(f,p,x,y){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/o,p[u],y[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,y,0,x);let u=0;for(let T=0;T<x;T++)u+=p[T]*y[T];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wm(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let S=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),y===!0&&(M=3);let _=a.attributes.position.count*M,C=1;_>t.maxTextureSize&&(C=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let R=new Float32Array(_*C*4*d),I=new ho(R,_,C,d);I.type=wn,I.needsUpdate=!0;let U=M*4;for(let b=0;b<d;b++){let D=m[b],j=u[b],V=T[b],H=_*C*4*b;for(let at=0;at<D.count;at++){let tt=at*U;p===!0&&(s.fromBufferAttribute(D,at),R[H+tt+0]=s.x,R[H+tt+1]=s.y,R[H+tt+2]=s.z,R[H+tt+3]=0),x===!0&&(s.fromBufferAttribute(j,at),R[H+tt+4]=s.x,R[H+tt+5]=s.y,R[H+tt+6]=s.z,R[H+tt+7]=0),y===!0&&(s.fromBufferAttribute(V,at),R[H+tt+8]=s.x,R[H+tt+9]=s.y,R[H+tt+10]=s.z,R[H+tt+11]=V.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new jt(_,C)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}function $s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ic[s];if(r===void 0&&(r=new Float32Array(s),Ic[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Io(i,t){let e=Lc[t];e===void 0&&(e=new Int32Array(t),Lc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Nc.set(n),i.uniformMatrix2fv(this.addr,!1,Nc),je(e,n)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Uc.set(n),i.uniformMatrix3fv(this.addr,!1,Uc),je(e,n)}}function Lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Dc.set(n),i.uniformMatrix4fv(this.addr,!1,Dc),je(e,n)}}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Pc.compareFunction=_h,r=Pc):r=Sh,e.setTexture2D(t||r,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Th,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Eh,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||wh,s)}function Xm(i){switch(i){case 5126:return Em;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Pm;case 35675:return Im;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return zm;case 36295:return Bm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){let e=$s(t,this.size,2);i.uniform2fv(this.addr,e)}function Zm(i,t){let e=$s(t,this.size,3);i.uniform3fv(this.addr,e)}function $m(i,t){let e=$s(t,this.size,4);i.uniform4fv(this.addr,e)}function Jm(i,t){let e=$s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Km(i,t){let e=$s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jm(i,t){let e=$s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function tg(i,t){i.uniform2iv(this.addr,t)}function eg(i,t){i.uniform3iv(this.addr,t)}function ng(i,t){i.uniform4iv(this.addr,t)}function ig(i,t){i.uniform1uiv(this.addr,t)}function sg(i,t){i.uniform2uiv(this.addr,t)}function rg(i,t){i.uniform3uiv(this.addr,t)}function og(i,t){i.uniform4uiv(this.addr,t)}function ag(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Sh,r[o])}function lg(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Th,r[o])}function cg(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Eh,r[o])}function hg(i,t,e){let n=this.cache,s=t.length,r=Io(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||wh,r[o])}function ug(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return $m;case 35674:return Jm;case 35675:return Km;case 35676:return jm;case 5124:case 35670:return Qm;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return sg;case 36295:return rg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return hg}}function Fc(i,t){i.seq.push(t),i.map[t.id]=t}function dg(i,t,e){let n=i.name,s=n.length;for(ha.lastIndex=0;;){let r=ha.exec(n),o=ha.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fc(e,c===void 0?new nl(a,i,t):new il(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new sl(a),Fc(e,d)),e=d}}}function Oc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function mg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function gg(i){Te._getMatrix(zc,Te.workingColorSpace,i);let t=`mat3( ${zc.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(i)){case Po:return[t,"LinearTransferOETF"];case Ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+mg(i.getShaderSource(t),o)}else return s}function _g(i,t){let e=gg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function xg(i,t){let e;switch(t){case Au:e="Linear";break;case Cu:e="Reinhard";break;case Ru:e="Cineon";break;case Rl:e="ACESFilmic";break;case Iu:e="AgX";break;case Lu:e="Neutral";break;case Pu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function vg(){Te.getLuminanceCoefficients(jr);let i=jr.x.toFixed(4),t=jr.y.toFixed(4),e=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function Mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cr(i){return i!==""}function kc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function rl(i){return i.replace(Sg,Tg)}function Tg(i,t){let e=oe[t];if(e===void 0){let n=wg.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}function Hc(i){return i.replace(Eg,Ag)}function Ag(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Cg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ao?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===mi&&(t="SHADOWMAP_TYPE_VSM"),t}function Rg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zs:case Bs:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Bs&&(t="ENVMAP_MODE_REFRACTION"),t}function Ig(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case Tu:t="ENVMAP_BLENDING_MIX";break;case Eu:t="ENVMAP_BLENDING_ADD";break}return t}function Lg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Cg(e),c=Rg(e),h=Pg(e),d=Ig(e),f=Lg(e),p=yg(e),x=Mg(r),y=s.createProgram(),m,u,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(cr).join(`
`),u.length>0&&(u+=`
`)):(m=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),u=[Gc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?oe.tonemapping_pars_fragment:"",e.toneMapping!==zi?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,_g("linearToOutputTexel",e.outputColorSpace),vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=rl(o),o=kc(o,e),o=Vc(o,e),a=rl(a),a=kc(a,e),a=Vc(a,e),o=Hc(o),a=Hc(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===si?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===si?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=T+m+o,_=T+u+a,C=Oc(s,s.VERTEX_SHADER,M),R=Oc(s,s.FRAGMENT_SHADER,_);s.attachShader(y,C),s.attachShader(y,R),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function I(D){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(y).trim(),V=s.getShaderInfoLog(C).trim(),H=s.getShaderInfoLog(R).trim(),at=!0,tt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,R);else{let bt=Bc(s,C,"vertex"),et=Bc(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+j+`
`+bt+`
`+et)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(V===""||H==="")&&(tt=!1);tt&&(D.diagnostics={runnable:at,programLog:j,vertexShader:{log:V,prefix:m},fragmentShader:{log:H,prefix:u}})}s.deleteShader(C),s.deleteShader(R),U=new Fs(s,y),S=bg(s,y)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,fg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pg++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=R,this}function Ng(i,t,e,n,s,r,o){let a=new vr,l=new ol,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,b,D,j,V){let H=j.fog,at=V.geometry,tt=S.isMeshStandardMaterial?j.environment:null,bt=(S.isMeshStandardMaterial?e:t).get(S.envMap||tt),et=bt&&bt.mapping===Co?bt.image.height:null,wt=x[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Pt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,vt=Pt!==void 0?Pt.length:0,Ut=0;at.morphAttributes.position!==void 0&&(Ut=1),at.morphAttributes.normal!==void 0&&(Ut=2),at.morphAttributes.color!==void 0&&(Ut=3);let Ht,ut,Mt,Dt;if(wt){let fe=ni[wt];Ht=fe.vertexShader,ut=fe.fragmentShader}else Ht=S.vertexShader,ut=S.fragmentShader,l.update(S),Mt=l.getVertexShaderID(S),Dt=l.getFragmentShaderID(S);let Tt=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),St=V.isInstancedMesh===!0,qt=V.isBatchedMesh===!0,yt=!!S.map,ot=!!S.matcap,lt=!!bt,P=!!S.aoMap,Et=!!S.lightMap,xt=!!S.bumpMap,Nt=!!S.normalMap,J=!!S.displacementMap,gt=!!S.emissiveMap,$=!!S.metalnessMap,v=!!S.roughnessMap,g=S.anisotropy>0,E=S.clearcoat>0,N=S.dispersion>0,Y=S.iridescence>0,G=S.sheen>0,L=S.transmission>0,z=g&&!!S.anisotropyMap,O=E&&!!S.clearcoatMap,pt=E&&!!S.clearcoatNormalMap,K=E&&!!S.clearcoatRoughnessMap,st=Y&&!!S.iridescenceMap,ct=Y&&!!S.iridescenceThicknessMap,mt=G&&!!S.sheenColorMap,dt=G&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,At=!!S.specularColorMap,Kt=!!S.specularIntensityMap,F=L&&!!S.transmissionMap,_t=L&&!!S.thicknessMap,A=!!S.gradientMap,ht=!!S.alphaMap,Ct=S.alphaTest>0,Lt=!!S.alphaHash,Qt=!!S.extensions,Ce=zi;S.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let Pe={shaderID:wt,shaderType:S.type,shaderName:S.name,vertexShader:Ht,fragmentShader:ut,defines:S.defines,customVertexShaderID:Mt,customFragmentShaderID:Dt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:qt,batchingColor:qt&&V._colorsTexture!==null,instancing:St,instancingColor:St&&V.instanceColor!==null,instancingMorph:St&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Tt===null?i.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Zs,alphaToCoverage:!!S.alphaToCoverage,map:yt,matcap:ot,envMap:lt,envMapMode:lt&&bt.mapping,envMapCubeUVHeight:et,aoMap:P,lightMap:Et,bumpMap:xt,normalMap:Nt,displacementMap:f&&J,emissiveMap:gt,normalMapObjectSpace:Nt&&S.normalMapType===Ou,normalMapTangentSpace:Nt&&S.normalMapType===gh,metalnessMap:$,roughnessMap:v,anisotropy:g,anisotropyMap:z,clearcoat:E,clearcoatMap:O,clearcoatNormalMap:pt,clearcoatRoughnessMap:K,dispersion:N,iridescence:Y,iridescenceMap:st,iridescenceThicknessMap:ct,sheen:G,sheenColorMap:mt,sheenRoughnessMap:dt,specularMap:Yt,specularColorMap:At,specularIntensityMap:Kt,transmission:L,transmissionMap:F,thicknessMap:_t,gradientMap:A,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:ht,alphaTest:Ct,alphaHash:Lt,combine:S.combine,mapUv:yt&&y(S.map.channel),aoMapUv:P&&y(S.aoMap.channel),lightMapUv:Et&&y(S.lightMap.channel),bumpMapUv:xt&&y(S.bumpMap.channel),normalMapUv:Nt&&y(S.normalMap.channel),displacementMapUv:J&&y(S.displacementMap.channel),emissiveMapUv:gt&&y(S.emissiveMap.channel),metalnessMapUv:$&&y(S.metalnessMap.channel),roughnessMapUv:v&&y(S.roughnessMap.channel),anisotropyMapUv:z&&y(S.anisotropyMap.channel),clearcoatMapUv:O&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:pt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(S.sheenRoughnessMap.channel),specularMapUv:Yt&&y(S.specularMap.channel),specularColorMapUv:At&&y(S.specularColorMap.channel),specularIntensityMapUv:Kt&&y(S.specularIntensityMap.channel),transmissionMapUv:F&&y(S.transmissionMap.channel),thicknessMapUv:_t&&y(S.thicknessMap.channel),alphaMapUv:ht&&y(S.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(Nt||g),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!at.attributes.uv&&(yt||ht),fog:!!H,useFog:S.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Wt,skinning:V.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:yt&&S.map.isVideoTexture===!0&&Te.getTransfer(S.map.colorSpace)===Ue,decodeVideoTextureEmissive:gt&&S.emissiveMap.isVideoTexture===!0&&Te.getTransfer(S.emissiveMap.colorSpace)===Ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&S.extensions.multiDraw===!0||qt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function u(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let D in S.defines)b.push(D),b.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(b,S),M(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function T(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let b=x[S.type],D;if(b){let j=ni[b];D=wd.clone(j.uniforms)}else D=S.uniforms;return D}function C(S,b){let D;for(let j=0,V=h.length;j<V;j++){let H=h[j];if(H.cacheKey===b){D=H,++D.usedTimes;break}}return D===void 0&&(D=new Dg(i,b,S,r),h.push(D)),D}function R(S){if(--S.usedTimes===0){let b=h.indexOf(S);h[b]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:_,acquireProgram:C,releaseProgram:R,releaseShaderCache:I,programs:h,dispose:U}}function Fg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Wc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,p,x,y,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:x,renderOrder:d.renderOrder,z:y,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=x,u.renderOrder=d.renderOrder,u.z=y,u.group=m),t++,u}function a(d,f,p,x,y,m){let u=o(d,f,p,x,y,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(d,f,p,x,y,m){let u=o(d,f,p,x,y,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,f){e.length>1&&e.sort(d||Og),n.length>1&&n.sort(f||Wc),s.length>1&&s.sort(f||Wc)}function h(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Xc,i.set(n,[o])):s>=r.length?(o=new Xc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new Z,color:new de};break;case"SpotLight":e={position:new Z,direction:new Z,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function Hg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gg(i){let t=new Bg,e=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let s=new Z,r=new he,o=new he;function a(c){let h=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,y=0,m=0,u=0,T=0,M=0,_=0,C=0,R=0,I=0;c.sort(Hg);for(let S=0,b=c.length;S<b;S++){let D=c[S],j=D.color,V=D.intensity,H=D.distance,at=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=j.r*V,d+=j.g*V,f+=j.b*V;else if(D.isLightProbe){for(let tt=0;tt<9;tt++)n.probe[tt].addScaledVector(D.sh.coefficients[tt],V);I++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let bt=D.shadow,et=e.get(D);et.shadowIntensity=bt.intensity,et.shadowBias=bt.bias,et.shadowNormalBias=bt.normalBias,et.shadowRadius=bt.radius,et.shadowMapSize=bt.mapSize,n.directionalShadow[p]=et,n.directionalShadowMap[p]=at,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=tt,p++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(j).multiplyScalar(V),tt.distance=H,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,n.spot[y]=tt;let bt=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,bt.updateMatrices(D),D.castShadow&&R++),n.spotLightMatrix[y]=bt.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=bt.intensity,et.shadowBias=bt.bias,et.shadowNormalBias=bt.normalBias,et.shadowRadius=bt.radius,et.shadowMapSize=bt.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=at,_++}y++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(j).multiplyScalar(V),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=tt,m++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let bt=D.shadow,et=e.get(D);et.shadowIntensity=bt.intensity,et.shadowBias=bt.bias,et.shadowNormalBias=bt.normalBias,et.shadowRadius=bt.radius,et.shadowMapSize=bt.mapSize,et.shadowCameraNear=bt.camera.near,et.shadowCameraFar=bt.camera.far,n.pointShadow[x]=et,n.pointShadowMap[x]=at,n.pointShadowMatrix[x]=D.shadow.matrix,M++}n.point[x]=tt,x++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(V),tt.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[u]=tt,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let U=n.hash;(U.directionalLength!==p||U.pointLength!==x||U.spotLength!==y||U.rectAreaLength!==m||U.hemiLength!==u||U.numDirectionalShadows!==T||U.numPointShadows!==M||U.numSpotShadows!==_||U.numSpotMaps!==C||U.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=u,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+C-R,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=I,U.directionalLength=p,U.pointLength=x,U.spotLength=y,U.rectAreaLength=m,U.hemiLength=u,U.numDirectionalShadows=T,U.numPointShadows=M,U.numSpotShadows=_,U.numSpotMaps=C,U.numLightProbes=I,n.version=Vg++)}function l(c,h){let d=0,f=0,p=0,x=0,y=0,m=h.matrixWorldInverse;for(let u=0,T=c.length;u<T;u++){let M=c[u];if(M.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(M.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let _=n.rectArea[x];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let _=n.hemi[y];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function qc(i){let t=new Gg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Wg(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qc(i),t.set(s,[a])):r>=o.length?(a=new qc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Yg(i,t,e){let n=new as,s=new jt,r=new jt,o=new Ee,a=new ll({depthPacking:Fu}),l=new cl,c={},h=e.maxTextureSize,d={[Bi]:fn,[fn]:Bi,[nn]:nn},f=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:Xg,fragmentShader:qg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new ln;x.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ao;let u=this.type;this.render=function(R,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Tn),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let V=u!==mi&&this.type===mi,H=u===mi&&this.type!==mi;for(let at=0,tt=R.length;at<tt;at++){let bt=R[at],et=bt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",bt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);let wt=et.getFrameExtents();if(s.multiply(wt),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/wt.x),s.x=r.x*wt.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/wt.y),s.y=r.y*wt.y,et.mapSize.y=r.y)),et.map===null||V===!0||H===!0){let vt=this.type!==mi?{minFilter:sn,magFilter:sn}:{};et.map!==null&&et.map.dispose(),et.map=new Fn(s.x,s.y,vt),et.map.texture.name=bt.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();let Pt=et.getViewportCount();for(let vt=0;vt<Pt;vt++){let Ut=et.getViewport(vt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),j.viewport(o),et.updateMatrices(bt,vt),n=et.getFrustum(),_(I,U,et.camera,bt,this.type)}et.isPointLightShadow!==!0&&this.type===mi&&T(et,U),et.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,D)};function T(R,I){let U=t.update(y);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(I,null,U,f,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(I,null,U,p,y,null)}function M(R,I,U,S){let b=null,D=U.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)b=D;else if(b=U.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let j=b.uuid,V=I.uuid,H=c[j];H===void 0&&(H={},c[j]=H);let at=H[V];at===void 0&&(at=b.clone(),H[V]=at,I.addEventListener("dispose",C)),b=at}if(b.visible=I.visible,b.wireframe=I.wireframe,S===mi?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:d[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let j=i.properties.get(b);j.light=U}return b}function _(R,I,U,S,b){if(R.visible===!1)return;if(R.layers.test(I.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===mi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld);let V=t.update(R),H=R.material;if(Array.isArray(H)){let at=V.groups;for(let tt=0,bt=at.length;tt<bt;tt++){let et=at[tt],wt=H[et.materialIndex];if(wt&&wt.visible){let Pt=M(R,wt,S,b);R.onBeforeShadow(i,R,I,U,V,Pt,et),i.renderBufferDirect(U,null,V,Pt,R,et),R.onAfterShadow(i,R,I,U,V,Pt,et)}}}else if(H.visible){let at=M(R,H,S,b);R.onBeforeShadow(i,R,I,U,V,at,null),i.renderBufferDirect(U,null,V,at,R,null),R.onAfterShadow(i,R,I,U,V,at,null)}}let j=R.children;for(let V=0,H=j.length;V<H;V++)_(j[V],I,U,S,b)}function C(R){R.target.removeEventListener("dispose",C);for(let U in c){let S=c[U],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}function $g(i,t){function e(){let F=!1,_t=new Ee,A=null,ht=new Ee(0,0,0,0);return{setMask:function(Ct){A!==Ct&&!F&&(i.colorMask(Ct,Ct,Ct,Ct),A=Ct)},setLocked:function(Ct){F=Ct},setClear:function(Ct,Lt,Qt,Ce,Pe){Pe===!0&&(Ct*=Ce,Lt*=Ce,Qt*=Ce),_t.set(Ct,Lt,Qt,Ce),ht.equals(_t)===!1&&(i.clearColor(Ct,Lt,Qt,Ce),ht.copy(_t))},reset:function(){F=!1,A=null,ht.set(-1,0,0,0)}}}function n(){let F=!1,_t=!1,A=null,ht=null,Ct=null;return{setReversed:function(Lt){if(_t!==Lt){let Qt=t.get("EXT_clip_control");_t?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT);let Ce=Ct;Ct=null,this.setClear(Ce)}_t=Lt},getReversed:function(){return _t},setTest:function(Lt){Lt?Tt(i.DEPTH_TEST):Wt(i.DEPTH_TEST)},setMask:function(Lt){A!==Lt&&!F&&(i.depthMask(Lt),A=Lt)},setFunc:function(Lt){if(_t&&(Lt=Zg[Lt]),ht!==Lt){switch(Lt){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case va:i.depthFunc(i.GEQUAL);break;case ya:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Lt}},setLocked:function(Lt){F=Lt},setClear:function(Lt){Ct!==Lt&&(_t&&(Lt=1-Lt),i.clearDepth(Lt),Ct=Lt)},reset:function(){F=!1,A=null,ht=null,Ct=null,_t=!1}}}function s(){let F=!1,_t=null,A=null,ht=null,Ct=null,Lt=null,Qt=null,Ce=null,Pe=null;return{setTest:function(fe){F||(fe?Tt(i.STENCIL_TEST):Wt(i.STENCIL_TEST))},setMask:function(fe){_t!==fe&&!F&&(i.stencilMask(fe),_t=fe)},setFunc:function(fe,Ve,Ye){(A!==fe||ht!==Ve||Ct!==Ye)&&(i.stencilFunc(fe,Ve,Ye),A=fe,ht=Ve,Ct=Ye)},setOp:function(fe,Ve,Ye){(Lt!==fe||Qt!==Ve||Ce!==Ye)&&(i.stencilOp(fe,Ve,Ye),Lt=fe,Qt=Ve,Ce=Ye)},setLocked:function(fe){F=fe},setClear:function(fe){Pe!==fe&&(i.clearStencil(fe),Pe=fe)},reset:function(){F=!1,_t=null,A=null,ht=null,Ct=null,Lt=null,Qt=null,Ce=null,Pe=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,p=[],x=null,y=!1,m=null,u=null,T=null,M=null,_=null,C=null,R=null,I=new de(0,0,0),U=0,S=!1,b=null,D=null,j=null,V=null,H=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,bt=0,et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(bt=parseFloat(/^WebGL (\d)/.exec(et)[1]),tt=bt>=1):et.indexOf("OpenGL ES")!==-1&&(bt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),tt=bt>=2);let wt=null,Pt={},vt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Ht=new Ee().fromArray(vt),ut=new Ee().fromArray(Ut);function Mt(F,_t,A,ht){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(F,Lt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<A;Qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(_t+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Dt={};Dt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(i.DEPTH_TEST),o.setFunc(Os),xt(!1),Nt(Zl),Tt(i.CULL_FACE),P(Tn);function Tt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Wt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function St(F,_t){return d[F]!==_t?(i.bindFramebuffer(F,_t),d[F]=_t,F===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=_t),F===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function qt(F,_t){let A=p,ht=!1;if(F){A=f.get(_t),A===void 0&&(A=[],f.set(_t,A));let Ct=F.textures;if(A.length!==Ct.length||A[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Qt=Ct.length;Lt<Qt;Lt++)A[Lt]=i.COLOR_ATTACHMENT0+Lt;A.length=Ct.length,ht=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,ht=!0);ht&&i.drawBuffers(A)}function yt(F){return x!==F?(i.useProgram(F),x=F,!0):!1}let ot={[ts]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};ot[uu]=i.MIN,ot[du]=i.MAX;let lt={[fu]:i.ZERO,[Cl]:i.ONE,[pu]:i.SRC_COLOR,[pa]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[gu]:i.DST_ALPHA,[mu]:i.ONE_MINUS_SRC_COLOR,[fr]:i.ONE_MINUS_SRC_ALPHA,[vu]:i.ONE_MINUS_DST_COLOR,[_u]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function P(F,_t,A,ht,Ct,Lt,Qt,Ce,Pe,fe){if(F===Tn){y===!0&&(Wt(i.BLEND),y=!1);return}if(y===!1&&(Tt(i.BLEND),y=!0),F!==Al){if(F!==m||fe!==S){if((u!==ts||_!==ts)&&(i.blendEquation(i.FUNC_ADD),u=ts,_=ts),fe)switch(F){case Ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $l:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,M=null,C=null,R=null,I.set(0,0,0),U=0,m=F,S=fe}return}Ct=Ct||_t,Lt=Lt||A,Qt=Qt||ht,(_t!==u||Ct!==_)&&(i.blendEquationSeparate(ot[_t],ot[Ct]),u=_t,_=Ct),(A!==T||ht!==M||Lt!==C||Qt!==R)&&(i.blendFuncSeparate(lt[A],lt[ht],lt[Lt],lt[Qt]),T=A,M=ht,C=Lt,R=Qt),(Ce.equals(I)===!1||Pe!==U)&&(i.blendColor(Ce.r,Ce.g,Ce.b,Pe),I.copy(Ce),U=Pe),m=F,S=!1}function Et(F,_t){F.side===nn?Wt(i.CULL_FACE):Tt(i.CULL_FACE);let A=F.side===fn;_t&&(A=!A),xt(A),F.blending===Ds&&F.transparent===!1?P(Tn):P(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ht=F.stencilWrite;a.setTest(ht),ht&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),gt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Tt(i.SAMPLE_ALPHA_TO_COVERAGE):Wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(F){b!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),b=F)}function Nt(F){F!==ou?(Tt(i.CULL_FACE),F!==D&&(F===Zl?i.cullFace(i.BACK):F===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Wt(i.CULL_FACE),D=F}function J(F){F!==j&&(tt&&i.lineWidth(F),j=F)}function gt(F,_t,A){F?(Tt(i.POLYGON_OFFSET_FILL),(V!==_t||H!==A)&&(i.polygonOffset(_t,A),V=_t,H=A)):Wt(i.POLYGON_OFFSET_FILL)}function $(F){F?Tt(i.SCISSOR_TEST):Wt(i.SCISSOR_TEST)}function v(F){F===void 0&&(F=i.TEXTURE0+at-1),wt!==F&&(i.activeTexture(F),wt=F)}function g(F,_t,A){A===void 0&&(wt===null?A=i.TEXTURE0+at-1:A=wt);let ht=Pt[A];ht===void 0&&(ht={type:void 0,texture:void 0},Pt[A]=ht),(ht.type!==F||ht.texture!==_t)&&(wt!==A&&(i.activeTexture(A),wt=A),i.bindTexture(F,_t||Dt[F]),ht.type=F,ht.texture=_t)}function E(){let F=Pt[wt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function N(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Y(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function L(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function z(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function O(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(F){Ht.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ht.copy(F))}function dt(F){ut.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ut.copy(F))}function Yt(F,_t){let A=c.get(_t);A===void 0&&(A=new WeakMap,c.set(_t,A));let ht=A.get(F);ht===void 0&&(ht=i.getUniformBlockIndex(_t,F.name),A.set(F,ht))}function At(F,_t){let ht=c.get(_t).get(F);l.get(_t)!==ht&&(i.uniformBlockBinding(_t,ht,F.__bindingPointIndex),l.set(_t,ht))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},wt=null,Pt={},d={},f=new WeakMap,p=[],x=null,y=!1,m=null,u=null,T=null,M=null,_=null,C=null,R=null,I=new de(0,0,0),U=0,S=!1,b=null,D=null,j=null,V=null,H=null,Ht.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Wt,bindFramebuffer:St,drawBuffers:qt,useProgram:yt,setBlending:P,setMaterial:Et,setFlipSided:xt,setCullFace:Nt,setLineWidth:J,setPolygonOffset:gt,setScissorTest:$,activeTexture:v,bindTexture:g,unbindTexture:E,compressedTexImage2D:N,compressedTexImage3D:Y,texImage2D:st,texImage3D:ct,updateUBOMapping:Yt,uniformBlockBinding:At,texStorage2D:pt,texStorage3D:K,texSubImage2D:G,texSubImage3D:L,compressedTexSubImage2D:z,compressedTexSubImage3D:O,scissor:mt,viewport:dt,reset:Kt}}function Yc(i,t,e,n){let s=Jg(n);switch(e){case hh:return i*t;case dh:return i*t;case fh:return i*t*2;case Ro:return i*t/s.components*s.byteLength;case Dl:return i*t/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case on:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case eo:case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case so:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ea:case Ca:return Math.max(i,16)*Math.max(t,8)/4;case Ta:case Aa:return Math.max(i,8)*Math.max(t,8)/2;case Ra:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ba:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ro:case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mh:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $a:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Jg(i){switch(i){case Nn:case ah:return{byteLength:1,components:1};case mr:case lh:case Kn:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case xi:case Pl:case wn:return{byteLength:4,components:1};case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Kg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(v,g){return p?new OffscreenCanvas(v,g):_r("canvas")}function y(v,g,E){let N=1,Y=$(v);if((Y.width>E||Y.height>E)&&(N=E/Math.max(Y.width,Y.height)),N<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let G=Math.floor(N*Y.width),L=Math.floor(N*Y.height);d===void 0&&(d=x(G,L));let z=g?x(G,L):d;return z.width=G,z.height=L,z.getContext("2d").drawImage(v,0,0,G,L),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+G+"x"+L+")."),z}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),v;return v}function m(v){return v.generateMipmaps}function u(v){i.generateMipmap(v)}function T(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(v,g,E,N,Y=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let G=g;if(g===i.RED&&(E===i.FLOAT&&(G=i.R32F),E===i.HALF_FLOAT&&(G=i.R16F),E===i.UNSIGNED_BYTE&&(G=i.R8)),g===i.RED_INTEGER&&(E===i.UNSIGNED_BYTE&&(G=i.R8UI),E===i.UNSIGNED_SHORT&&(G=i.R16UI),E===i.UNSIGNED_INT&&(G=i.R32UI),E===i.BYTE&&(G=i.R8I),E===i.SHORT&&(G=i.R16I),E===i.INT&&(G=i.R32I)),g===i.RG&&(E===i.FLOAT&&(G=i.RG32F),E===i.HALF_FLOAT&&(G=i.RG16F),E===i.UNSIGNED_BYTE&&(G=i.RG8)),g===i.RG_INTEGER&&(E===i.UNSIGNED_BYTE&&(G=i.RG8UI),E===i.UNSIGNED_SHORT&&(G=i.RG16UI),E===i.UNSIGNED_INT&&(G=i.RG32UI),E===i.BYTE&&(G=i.RG8I),E===i.SHORT&&(G=i.RG16I),E===i.INT&&(G=i.RG32I)),g===i.RGB_INTEGER&&(E===i.UNSIGNED_BYTE&&(G=i.RGB8UI),E===i.UNSIGNED_SHORT&&(G=i.RGB16UI),E===i.UNSIGNED_INT&&(G=i.RGB32UI),E===i.BYTE&&(G=i.RGB8I),E===i.SHORT&&(G=i.RGB16I),E===i.INT&&(G=i.RGB32I)),g===i.RGBA_INTEGER&&(E===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),E===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),E===i.UNSIGNED_INT&&(G=i.RGBA32UI),E===i.BYTE&&(G=i.RGBA8I),E===i.SHORT&&(G=i.RGBA16I),E===i.INT&&(G=i.RGBA32I)),g===i.RGB&&E===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),g===i.RGBA){let L=Y?Po:Te.getTransfer(N);E===i.FLOAT&&(G=i.RGBA32F),E===i.HALF_FLOAT&&(G=i.RGBA16F),E===i.UNSIGNED_BYTE&&(G=L===Ue?i.SRGB8_ALPHA8:i.RGBA8),E===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),E===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(v,g){let E;return v?g===null||g===xi||g===ks?E=i.DEPTH24_STENCIL8:g===wn?E=i.DEPTH32F_STENCIL8:g===mr&&(E=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===xi||g===ks?E=i.DEPTH_COMPONENT24:g===wn?E=i.DEPTH_COMPONENT32F:g===mr&&(E=i.DEPTH_COMPONENT16),E}function C(v,g){return m(v)===!0||v.isFramebufferTexture&&v.minFilter!==sn&&v.minFilter!==dn?Math.log2(Math.max(g.width,g.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?g.mipmaps.length:1}function R(v){let g=v.target;g.removeEventListener("dispose",R),U(g),g.isVideoTexture&&h.delete(g)}function I(v){let g=v.target;g.removeEventListener("dispose",I),b(g)}function U(v){let g=n.get(v);if(g.__webglInit===void 0)return;let E=v.source,N=f.get(E);if(N){let Y=N[g.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&S(v),Object.keys(N).length===0&&f.delete(E)}n.remove(v)}function S(v){let g=n.get(v);i.deleteTexture(g.__webglTexture);let E=v.source,N=f.get(E);delete N[g.__cacheKey],o.memory.textures--}function b(v){let g=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(g.__webglFramebuffer[N]))for(let Y=0;Y<g.__webglFramebuffer[N].length;Y++)i.deleteFramebuffer(g.__webglFramebuffer[N][Y]);else i.deleteFramebuffer(g.__webglFramebuffer[N]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[N])}else{if(Array.isArray(g.__webglFramebuffer))for(let N=0;N<g.__webglFramebuffer.length;N++)i.deleteFramebuffer(g.__webglFramebuffer[N]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let N=0;N<g.__webglColorRenderbuffer.length;N++)g.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[N]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let E=v.textures;for(let N=0,Y=E.length;N<Y;N++){let G=n.get(E[N]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(E[N])}n.remove(v)}let D=0;function j(){D=0}function V(){let v=D;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),D+=1,v}function H(v){let g=[];return g.push(v.wrapS),g.push(v.wrapT),g.push(v.wrapR||0),g.push(v.magFilter),g.push(v.minFilter),g.push(v.anisotropy),g.push(v.internalFormat),g.push(v.format),g.push(v.type),g.push(v.generateMipmaps),g.push(v.premultiplyAlpha),g.push(v.flipY),g.push(v.unpackAlignment),g.push(v.colorSpace),g.join()}function at(v,g){let E=n.get(v);if(v.isVideoTexture&&J(v),v.isRenderTargetTexture===!1&&v.version>0&&E.__version!==v.version){let N=v.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(E,v,g);return}}e.bindTexture(i.TEXTURE_2D,E.__webglTexture,i.TEXTURE0+g)}function tt(v,g){let E=n.get(v);if(v.version>0&&E.__version!==v.version){ut(E,v,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,E.__webglTexture,i.TEXTURE0+g)}function bt(v,g){let E=n.get(v);if(v.version>0&&E.__version!==v.version){ut(E,v,g);return}e.bindTexture(i.TEXTURE_3D,E.__webglTexture,i.TEXTURE0+g)}function et(v,g){let E=n.get(v);if(v.version>0&&E.__version!==v.version){Mt(E,v,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+g)}let wt={[pr]:i.REPEAT,[is]:i.CLAMP_TO_EDGE,[wa]:i.MIRRORED_REPEAT},Pt={[sn]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[Lr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[ii]:i.LINEAR_MIPMAP_LINEAR},vt={[zu]:i.NEVER,[Wu]:i.ALWAYS,[Bu]:i.LESS,[_h]:i.LEQUAL,[ku]:i.EQUAL,[Gu]:i.GEQUAL,[Vu]:i.GREATER,[Hu]:i.NOTEQUAL};function Ut(v,g){if(g.type===wn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===dn||g.magFilter===Oo||g.magFilter===Lr||g.magFilter===ii||g.minFilter===dn||g.minFilter===Oo||g.minFilter===Lr||g.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,wt[g.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,wt[g.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,wt[g.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,Pt[g.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,Pt[g.minFilter]),g.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,vt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===sn||g.minFilter!==Lr&&g.minFilter!==ii||g.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let E=t.get("EXT_texture_filter_anisotropic");i.texParameterf(v,E.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Ht(v,g){let E=!1;v.__webglInit===void 0&&(v.__webglInit=!0,g.addEventListener("dispose",R));let N=g.source,Y=f.get(N);Y===void 0&&(Y={},f.set(N,Y));let G=H(g);if(G!==v.__cacheKey){Y[G]===void 0&&(Y[G]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,E=!0),Y[G].usedTimes++;let L=Y[v.__cacheKey];L!==void 0&&(Y[v.__cacheKey].usedTimes--,L.usedTimes===0&&S(g)),v.__cacheKey=G,v.__webglTexture=Y[G].texture}return E}function ut(v,g,E){let N=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(N=i.TEXTURE_3D);let Y=Ht(v,g),G=g.source;e.bindTexture(N,v.__webglTexture,i.TEXTURE0+E);let L=n.get(G);if(G.version!==L.__version||Y===!0){e.activeTexture(i.TEXTURE0+E);let z=Te.getPrimaries(Te.workingColorSpace),O=g.colorSpace===Oi?null:Te.getPrimaries(g.colorSpace),pt=g.colorSpace===Oi||z===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let K=y(g.image,!1,s.maxTextureSize);K=gt(g,K);let st=r.convert(g.format,g.colorSpace),ct=r.convert(g.type),mt=M(g.internalFormat,st,ct,g.colorSpace,g.isVideoTexture);Ut(N,g);let dt,Yt=g.mipmaps,At=g.isVideoTexture!==!0,Kt=L.__version===void 0||Y===!0,F=G.dataReady,_t=C(g,K);if(g.isDepthTexture)mt=_(g.format===Vs,g.type),Kt&&(At?e.texStorage2D(i.TEXTURE_2D,1,mt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,mt,K.width,K.height,0,st,ct,null));else if(g.isDataTexture)if(Yt.length>0){At&&Kt&&e.texStorage2D(i.TEXTURE_2D,_t,mt,Yt[0].width,Yt[0].height);for(let A=0,ht=Yt.length;A<ht;A++)dt=Yt[A],At?F&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,dt.width,dt.height,st,ct,dt.data):e.texImage2D(i.TEXTURE_2D,A,mt,dt.width,dt.height,0,st,ct,dt.data);g.generateMipmaps=!1}else At?(Kt&&e.texStorage2D(i.TEXTURE_2D,_t,mt,K.width,K.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,K.width,K.height,st,ct,K.data)):e.texImage2D(i.TEXTURE_2D,0,mt,K.width,K.height,0,st,ct,K.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){At&&Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,mt,Yt[0].width,Yt[0].height,K.depth);for(let A=0,ht=Yt.length;A<ht;A++)if(dt=Yt[A],g.format!==on)if(st!==null)if(At){if(F)if(g.layerUpdates.size>0){let Ct=Yc(dt.width,dt.height,g.format,g.type);for(let Lt of g.layerUpdates){let Qt=dt.data.subarray(Lt*Ct/dt.data.BYTES_PER_ELEMENT,(Lt+1)*Ct/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,Lt,dt.width,dt.height,1,st,Qt)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,dt.width,dt.height,K.depth,st,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,A,mt,dt.width,dt.height,K.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,dt.width,dt.height,K.depth,st,ct,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,A,mt,dt.width,dt.height,K.depth,0,st,ct,dt.data)}else{At&&Kt&&e.texStorage2D(i.TEXTURE_2D,_t,mt,Yt[0].width,Yt[0].height);for(let A=0,ht=Yt.length;A<ht;A++)dt=Yt[A],g.format!==on?st!==null?At?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,A,0,0,dt.width,dt.height,st,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,A,mt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?F&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,dt.width,dt.height,st,ct,dt.data):e.texImage2D(i.TEXTURE_2D,A,mt,dt.width,dt.height,0,st,ct,dt.data)}else if(g.isDataArrayTexture)if(At){if(Kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,mt,K.width,K.height,K.depth),F)if(g.layerUpdates.size>0){let A=Yc(K.width,K.height,g.format,g.type);for(let ht of g.layerUpdates){let Ct=K.data.subarray(ht*A/K.data.BYTES_PER_ELEMENT,(ht+1)*A/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ht,K.width,K.height,1,st,ct,Ct)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,st,ct,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,mt,K.width,K.height,K.depth,0,st,ct,K.data);else if(g.isData3DTexture)At?(Kt&&e.texStorage3D(i.TEXTURE_3D,_t,mt,K.width,K.height,K.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,st,ct,K.data)):e.texImage3D(i.TEXTURE_3D,0,mt,K.width,K.height,K.depth,0,st,ct,K.data);else if(g.isFramebufferTexture){if(Kt)if(At)e.texStorage2D(i.TEXTURE_2D,_t,mt,K.width,K.height);else{let A=K.width,ht=K.height;for(let Ct=0;Ct<_t;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,mt,A,ht,0,st,ct,null),A>>=1,ht>>=1}}else if(Yt.length>0){if(At&&Kt){let A=$(Yt[0]);e.texStorage2D(i.TEXTURE_2D,_t,mt,A.width,A.height)}for(let A=0,ht=Yt.length;A<ht;A++)dt=Yt[A],At?F&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,st,ct,dt):e.texImage2D(i.TEXTURE_2D,A,mt,st,ct,dt);g.generateMipmaps=!1}else if(At){if(Kt){let A=$(K);e.texStorage2D(i.TEXTURE_2D,_t,mt,A.width,A.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st,ct,K)}else e.texImage2D(i.TEXTURE_2D,0,mt,st,ct,K);m(g)&&u(N),L.__version=G.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function Mt(v,g,E){if(g.image.length!==6)return;let N=Ht(v,g),Y=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+E);let G=n.get(Y);if(Y.version!==G.__version||N===!0){e.activeTexture(i.TEXTURE0+E);let L=Te.getPrimaries(Te.workingColorSpace),z=g.colorSpace===Oi?null:Te.getPrimaries(g.colorSpace),O=g.colorSpace===Oi||L===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let pt=g.isCompressedTexture||g.image[0].isCompressedTexture,K=g.image[0]&&g.image[0].isDataTexture,st=[];for(let ht=0;ht<6;ht++)!pt&&!K?st[ht]=y(g.image[ht],!0,s.maxCubemapSize):st[ht]=K?g.image[ht].image:g.image[ht],st[ht]=gt(g,st[ht]);let ct=st[0],mt=r.convert(g.format,g.colorSpace),dt=r.convert(g.type),Yt=M(g.internalFormat,mt,dt,g.colorSpace),At=g.isVideoTexture!==!0,Kt=G.__version===void 0||N===!0,F=Y.dataReady,_t=C(g,ct);Ut(i.TEXTURE_CUBE_MAP,g);let A;if(pt){At&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Yt,ct.width,ct.height);for(let ht=0;ht<6;ht++){A=st[ht].mipmaps;for(let Ct=0;Ct<A.length;Ct++){let Lt=A[Ct];g.format!==on?mt!==null?At?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Lt.width,Lt.height,mt,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,Yt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,0,0,Lt.width,Lt.height,mt,dt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct,Yt,Lt.width,Lt.height,0,mt,dt,Lt.data)}}}else{if(A=g.mipmaps,At&&Kt){A.length>0&&_t++;let ht=$(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Yt,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(K){At?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,st[ht].width,st[ht].height,mt,dt,st[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,st[ht].width,st[ht].height,0,mt,dt,st[ht].data);for(let Ct=0;Ct<A.length;Ct++){let Qt=A[Ct].image[ht].image;At?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,Qt.width,Qt.height,mt,dt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,Yt,Qt.width,Qt.height,0,mt,dt,Qt.data)}}else{At?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,mt,dt,st[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Yt,mt,dt,st[ht]);for(let Ct=0;Ct<A.length;Ct++){let Lt=A[Ct];At?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,0,0,mt,dt,Lt.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Ct+1,Yt,mt,dt,Lt.image[ht])}}}m(g)&&u(i.TEXTURE_CUBE_MAP),G.__version=Y.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function Dt(v,g,E,N,Y,G){let L=r.convert(E.format,E.colorSpace),z=r.convert(E.type),O=M(E.internalFormat,L,z,E.colorSpace),pt=n.get(g),K=n.get(E);if(K.__renderTarget=g,!pt.__hasExternalTextures){let st=Math.max(1,g.width>>G),ct=Math.max(1,g.height>>G);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,G,O,st,ct,g.depth,0,L,z,null):e.texImage2D(Y,G,O,st,ct,0,L,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,v),Nt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,Y,K.__webglTexture,0,xt(g)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,Y,K.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(v,g,E){if(i.bindRenderbuffer(i.RENDERBUFFER,v),g.depthBuffer){let N=g.depthTexture,Y=N&&N.isDepthTexture?N.type:null,G=_(g.stencilBuffer,Y),L=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=xt(g);Nt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,G,g.width,g.height):E?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,G,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,G,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,L,i.RENDERBUFFER,v)}else{let N=g.textures;for(let Y=0;Y<N.length;Y++){let G=N[Y],L=r.convert(G.format,G.colorSpace),z=r.convert(G.type),O=M(G.internalFormat,L,z,G.colorSpace),pt=xt(g);E&&Nt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,O,g.width,g.height):Nt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,O,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,O,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(v,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,v),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(g.depthTexture);N.__renderTarget=g,(!N.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),at(g.depthTexture,0);let Y=N.__webglTexture,G=xt(g);if(g.depthTexture.format===Us)Nt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(g.depthTexture.format===Vs)Nt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function St(v){let g=n.get(v),E=v.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==v.depthTexture){let N=v.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),N){let Y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,N.removeEventListener("dispose",Y)};N.addEventListener("dispose",Y),g.__depthDisposeCallback=Y}g.__boundDepthTexture=N}if(v.depthTexture&&!g.__autoAllocateDepthBuffer){if(E)throw new Error("target.depthTexture not supported in Cube render targets");Wt(g.__webglFramebuffer,v)}else if(E){g.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[N]),g.__webglDepthbuffer[N]===void 0)g.__webglDepthbuffer[N]=i.createRenderbuffer(),Tt(g.__webglDepthbuffer[N],v,!1);else{let Y=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=g.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,G)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Tt(g.__webglDepthbuffer,v,!1);else{let N=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,N,i.RENDERBUFFER,Y)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(v,g,E){let N=n.get(v);g!==void 0&&Dt(N.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),E!==void 0&&St(v)}function yt(v){let g=v.texture,E=n.get(v),N=n.get(g);v.addEventListener("dispose",I);let Y=v.textures,G=v.isWebGLCubeRenderTarget===!0,L=Y.length>1;if(L||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=g.version,o.memory.textures++),G){E.__webglFramebuffer=[];for(let z=0;z<6;z++)if(g.mipmaps&&g.mipmaps.length>0){E.__webglFramebuffer[z]=[];for(let O=0;O<g.mipmaps.length;O++)E.__webglFramebuffer[z][O]=i.createFramebuffer()}else E.__webglFramebuffer[z]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){E.__webglFramebuffer=[];for(let z=0;z<g.mipmaps.length;z++)E.__webglFramebuffer[z]=i.createFramebuffer()}else E.__webglFramebuffer=i.createFramebuffer();if(L)for(let z=0,O=Y.length;z<O;z++){let pt=n.get(Y[z]);pt.__webglTexture===void 0&&(pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(v.samples>0&&Nt(v)===!1){E.__webglMultisampledFramebuffer=i.createFramebuffer(),E.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,E.__webglMultisampledFramebuffer);for(let z=0;z<Y.length;z++){let O=Y[z];E.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,E.__webglColorRenderbuffer[z]);let pt=r.convert(O.format,O.colorSpace),K=r.convert(O.type),st=M(O.internalFormat,pt,K,O.colorSpace,v.isXRRenderTarget===!0),ct=xt(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,st,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,E.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(E.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(E.__webglDepthRenderbuffer,v,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,g);for(let z=0;z<6;z++)if(g.mipmaps&&g.mipmaps.length>0)for(let O=0;O<g.mipmaps.length;O++)Dt(E.__webglFramebuffer[z][O],v,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,O);else Dt(E.__webglFramebuffer[z],v,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(g)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(L){for(let z=0,O=Y.length;z<O;z++){let pt=Y[z],K=n.get(pt);e.bindTexture(i.TEXTURE_2D,K.__webglTexture),Ut(i.TEXTURE_2D,pt),Dt(E.__webglFramebuffer,v,pt,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,0),m(pt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(z=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,N.__webglTexture),Ut(z,g),g.mipmaps&&g.mipmaps.length>0)for(let O=0;O<g.mipmaps.length;O++)Dt(E.__webglFramebuffer[O],v,g,i.COLOR_ATTACHMENT0,z,O);else Dt(E.__webglFramebuffer,v,g,i.COLOR_ATTACHMENT0,z,0);m(g)&&u(z),e.unbindTexture()}v.depthBuffer&&St(v)}function ot(v){let g=v.textures;for(let E=0,N=g.length;E<N;E++){let Y=g[E];if(m(Y)){let G=T(v),L=n.get(Y).__webglTexture;e.bindTexture(G,L),u(G),e.unbindTexture()}}}let lt=[],P=[];function Et(v){if(v.samples>0){if(Nt(v)===!1){let g=v.textures,E=v.width,N=v.height,Y=i.COLOR_BUFFER_BIT,G=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=n.get(v),z=g.length>1;if(z)for(let O=0;O<g.length;O++)e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,L.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglFramebuffer);for(let O=0;O<g.length;O++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,L.__webglColorRenderbuffer[O]);let pt=n.get(g[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,E,N,0,0,E,N,Y,i.NEAREST),l===!0&&(lt.length=0,P.length=0,lt.push(i.COLOR_ATTACHMENT0+O),v.depthBuffer&&v.resolveDepthBuffer===!1&&(lt.push(G),P.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let O=0;O<g.length;O++){e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,L.__webglColorRenderbuffer[O]);let pt=n.get(g[O]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,L.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&l){let g=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function xt(v){return Math.min(s.maxSamples,v.samples)}function Nt(v){let g=n.get(v);return v.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function J(v){let g=o.render.frame;h.get(v)!==g&&(h.set(v,g),v.update())}function gt(v,g){let E=v.colorSpace,N=v.format,Y=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||E!==Zs&&E!==Oi&&(Te.getTransfer(E)===Ue?(N!==on||Y!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",E)),g}function $(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(c.width=v.naturalWidth||v.width,c.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(c.width=v.displayWidth,c.height=v.displayHeight):(c.width=v.width,c.height=v.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=j,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=bt,this.setTextureCube=et,this.rebindTextures=qt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=Nt}function jg(i,t){function e(n,s=Oi){let r,o=Te.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.BYTE;if(n===lh)return i.SHORT;if(n===mr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===on)return i.RGBA;if(n===dh)return i.LUMINANCE;if(n===fh)return i.LUMINANCE_ALPHA;if(n===Us)return i.DEPTH_COMPONENT;if(n===Vs)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===eo||n===no||n===io||n===so)if(o===Ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Ea||n===Aa||n===Ca)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ra||n===Pa||n===Ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ra||n===Pa)return o===Ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ia)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===La||n===Da||n===Ua||n===Na||n===Fa||n===Oa||n===za||n===Ba||n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===La)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Da)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Na)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===za)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ba)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ka)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Va)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ha)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===Ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ro||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ro)return o===Ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===Za||n===$a||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function i0(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Mh(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,T,M,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(m,u):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,_)):u.isMeshMatcapMaterial?(r(m,u),x(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),y(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(o(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?l(m,u,T,M):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===fn&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===fn&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let T=t.get(u),M=T.envMap,_=T.envMapRotation;M&&(m.envMap.value=M,ji.copy(_),ji.x*=-1,ji.y*=-1,ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(ji)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function o(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,T,M){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*T,m.scale.value=M*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,T){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===fn&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,u){u.matcap&&(m.matcap.value=u.matcap)}function y(m,u){let T=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,M){let _=M.program;n.uniformBlockBinding(T,_)}function c(T,M){let _=s[T.id];_===void 0&&(x(T),_=h(T),s[T.id]=_,T.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(T,C);let R=t.render.frame;r[T.id]!==R&&(f(T),r[T.id]=R)}function h(T){let M=d();T.__bindingPointIndex=M;let _=i.createBuffer(),C=T.__size,R=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let M=s[T.id],_=T.uniforms,C=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,I=_.length;R<I;R++){let U=Array.isArray(_[R])?_[R]:[_[R]];for(let S=0,b=U.length;S<b;S++){let D=U[S];if(p(D,R,S,C)===!0){let j=D.__offset,V=Array.isArray(D.value)?D.value:[D.value],H=0;for(let at=0;at<V.length;at++){let tt=V[at],bt=y(tt);typeof tt=="number"||typeof tt=="boolean"?(D.__data[0]=tt,i.bufferSubData(i.UNIFORM_BUFFER,j+H,D.__data)):tt.isMatrix3?(D.__data[0]=tt.elements[0],D.__data[1]=tt.elements[1],D.__data[2]=tt.elements[2],D.__data[3]=0,D.__data[4]=tt.elements[3],D.__data[5]=tt.elements[4],D.__data[6]=tt.elements[5],D.__data[7]=0,D.__data[8]=tt.elements[6],D.__data[9]=tt.elements[7],D.__data[10]=tt.elements[8],D.__data[11]=0):(tt.toArray(D.__data,H),H+=bt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,M,_,C){let R=T.value,I=M+"_"+_;if(C[I]===void 0)return typeof R=="number"||typeof R=="boolean"?C[I]=R:C[I]=R.clone(),!0;{let U=C[I];if(typeof R=="number"||typeof R=="boolean"){if(U!==R)return C[I]=R,!0}else if(U.equals(R)===!1)return U.copy(R),!0}return!1}function x(T){let M=T.uniforms,_=0,C=16;for(let I=0,U=M.length;I<U;I++){let S=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,D=S.length;b<D;b++){let j=S[b],V=Array.isArray(j.value)?j.value:[j.value];for(let H=0,at=V.length;H<at;H++){let tt=V[H],bt=y(tt),et=_%C,wt=et%bt.boundary,Pt=et+wt;_+=wt,Pt!==0&&C-Pt<bt.storage&&(_+=C-Pt),j.__data=new Float32Array(bt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=_,_+=bt.storage}}}let R=_%C;return R>0&&(_+=C-R),T.__size=_,T.__cache={},this}function y(T){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=48,M.storage=48):T.isMatrix4?(M.boundary=64,M.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),M}function m(T){let M=T.target;M.removeEventListener("dispose",m);let _=o.indexOf(M.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:u}}function to(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function a0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function sh(i,t){return i.distance-t.distance}function El(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)El(r[o],t,e,!0)}}var oi,Si,ou,Zl,au,Ao,lu,mi,Bi,fn,nn,Tn,Ds,$l,Jl,Kl,Al,ts,cu,hu,uu,du,fu,Cl,pu,mu,pa,fr,gu,_u,xu,vu,yu,Mu,bu,Su,wu,ma,ga,_a,Os,xa,va,ya,Ma,rh,Tu,Eu,zi,Au,Cu,Ru,Rl,Pu,Iu,Lu,jl,Du,oh,zs,Bs,ba,Sa,Co,pr,is,wa,sn,Uu,Lr,dn,Oo,ii,Nn,ah,lh,mr,Pl,xi,wn,Kn,Il,Ll,ks,ch,hh,uh,on,dh,fh,Us,Vs,Ro,Dl,ph,Ul,Nl,eo,no,io,so,Ta,Ea,Aa,Ca,Ra,Pa,Ia,La,Da,Ua,Na,Fa,Oa,za,Ba,ka,Va,Ha,Ga,Wa,Xa,ro,qa,Ya,mh,Za,$a,Ja,oo,Ka,zo,Ql,tc,ec,Nu,Fu,gh,Ou,Oi,Sn,Zs,Po,Ue,gs,nc,zu,Bu,ku,_h,Vu,Hu,Gu,Wu,ao,Fl,si,gi,lo,vi,hn,ic,hr,gr,xh,jt,ce,Bo,sc,Te,rc,oc,ac,lc,cc,_s,ja,ud,co,dd,an,Ee,Qa,Fn,ho,xr,_e,Z,Vo,hc,ri,hi,Yn,Dr,xs,vs,ys,Ii,Li,Yi,sr,Ur,Nr,Zi,fd,rr,Go,ss,ui,Wo,Fr,Di,Xo,Or,qo,rs,he,Ms,Zn,pd,md,Ui,zr,Ln,uc,dc,pn,vr,gd,fc,bs,di,Br,or,_d,xd,pc,mc,gc,_c,vd,Ss,Yo,vn,$n,fi,Zo,pi,ws,Ts,xc,$o,Jo,Ko,jo,Qo,ta,es,yh,Ni,kr,de,un,yd,os,yi,We,Vr,Fe,uo,fo,Je,Md,Vn,na,Es,Dn,ar,en,ln,vc,$i,Hr,yc,Gr,Wr,Xr,ia,qr,Mc,Yr,ze,yr,wd,Td,Ed,Xe,ki,Fi,bc,Sc,xn,As,Cs,tl,po,el,sa,Ad,Cd,Un,Ji,$r,as,Vi,Pd,Id,Ld,Dd,Ud,Nd,Fd,Od,zd,Bd,kd,Vd,Hd,Gd,Wd,Xd,qd,Yd,Zd,$d,Jd,Kd,jd,Qd,tf,ef,nf,sf,rf,of,af,lf,cf,hf,uf,df,ff,pf,mf,gf,_f,xf,vf,yf,Mf,bf,Sf,wf,Tf,Ef,Af,Cf,Rf,Pf,If,Lf,Df,Uf,Nf,Ff,Of,zf,Bf,kf,Vf,Hf,Gf,Wf,Xf,qf,Yf,Zf,$f,Jf,Kf,jf,Qf,tp,ep,np,ip,sp,rp,op,ap,lp,cp,hp,up,dp,fp,pp,mp,gp,_p,xp,vp,yp,Mp,bp,Sp,wp,Tp,Ep,Ap,Cp,Rp,Pp,Ip,Lp,Dp,Up,Np,Fp,Op,zp,Bp,kp,Vp,Hp,Gp,Wp,Xp,qp,Yp,Zp,$p,Jp,Kp,jp,Qp,tm,em,nm,im,sm,rm,om,am,lm,cm,oe,kt,ni,Jr,Ki,hm,mo,Is,wc,ns,ra,Tc,oa,aa,la,ca,Qi,Rs,Ec,Gs,Ws,Sh,Pc,wh,Th,Eh,Ic,Lc,Dc,Uc,Nc,nl,il,sl,ha,Fs,fg,pg,zc,jr,Sg,wg,Eg,Ug,ol,al,Vg,ll,cl,Xg,qg,Zg,hl,Ls,Qg,dr,t0,e0,ul,dl,ji,n0,go,Mi,Zc,$c,Jc,r0,Kc,Qr,ua,jc,da,Xs,Mr,bi,Qc,o0,_o,qs,xo,vo,br,yo,Ys,fl,pl,ml,Jn,ls,gl,_l,xl,Mo,cs,vl,th,yl,l0,Sr,Ml,bo,bl,fa,eh,nh,Sl,wl,So,wo,Bl,c0,kl,h0,u0,d0,f0,p0,m0,g0,Tl,Oe,H0,ih,To,wr,Eo,us=kn(()=>{oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ou=0,Zl=1,au=2,Ao=1,lu=2,mi=3,Bi=0,fn=1,nn=2,Tn=0,Ds=1,$l=2,Jl=3,Kl=4,Al=5,ts=100,cu=101,hu=102,uu=103,du=104,fu=200,Cl=201,pu=202,mu=203,pa=204,fr=205,gu=206,_u=207,xu=208,vu=209,yu=210,Mu=211,bu=212,Su=213,wu=214,ma=0,ga=1,_a=2,Os=3,xa=4,va=5,ya=6,Ma=7,rh=0,Tu=1,Eu=2,zi=0,Au=1,Cu=2,Ru=3,Rl=4,Pu=5,Iu=6,Lu=7,jl="attached",Du="detached",oh=300,zs=301,Bs=302,ba=303,Sa=304,Co=306,pr=1e3,is=1001,wa=1002,sn=1003,Uu=1004,Lr=1005,dn=1006,Oo=1007,ii=1008,Nn=1009,ah=1010,lh=1011,mr=1012,Pl=1013,xi=1014,wn=1015,Kn=1016,Il=1017,Ll=1018,ks=1020,ch=35902,hh=1021,uh=1022,on=1023,dh=1024,fh=1025,Us=1026,Vs=1027,Ro=1028,Dl=1029,ph=1030,Ul=1031,Nl=1033,eo=33776,no=33777,io=33778,so=33779,Ta=35840,Ea=35841,Aa=35842,Ca=35843,Ra=36196,Pa=37492,Ia=37496,La=37808,Da=37809,Ua=37810,Na=37811,Fa=37812,Oa=37813,za=37814,Ba=37815,ka=37816,Va=37817,Ha=37818,Ga=37819,Wa=37820,Xa=37821,ro=36492,qa=36494,Ya=36495,mh=36283,Za=36284,$a=36285,Ja=36286,oo=2300,Ka=2301,zo=2302,Ql=2400,tc=2401,ec=2402,Nu=3200,Fu=3201,gh=0,Ou=1,Oi="",Sn="srgb",Zs="srgb-linear",Po="linear",Ue="srgb",gs=7680,nc=519,zu=512,Bu=513,ku=514,_h=515,Vu=516,Hu=517,Gu=518,Wu=519,ao=35044,Fl=35048,si="300 es",gi=2e3,lo=2001,vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ic=1234567,hr=Math.PI/180,gr=180/Math.PI;xh={DEG2RAD:hr,RAD2DEG:gr,generateUUID:hs,clamp:rn,euclideanModulo:Ol,mapLinear:Xu,inverseLerp:qu,lerp:ur,damp:Yu,pingpong:Zu,smoothstep:$u,smootherstep:Ju,randInt:Ku,randFloat:ju,randFloatSpread:Qu,seededRandom:td,degToRad:ed,radToDeg:nd,isPowerOfTwo:id,ceilPowerOfTwo:sd,floorPowerOfTwo:rd,setQuaternionFromProperEuler:od,normalize:gn,denormalize:Ps},jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],p=n[5],x=n[8],y=s[0],m=s[3],u=s[6],T=s[1],M=s[4],_=s[7],C=s[2],R=s[5],I=s[8];return r[0]=o*y+a*T+l*C,r[3]=o*m+a*M+l*R,r[6]=o*u+a*_+l*I,r[1]=c*y+h*T+d*C,r[4]=c*m+h*M+d*R,r[7]=c*u+h*_+d*I,r[2]=f*y+p*T+x*C,r[5]=f*m+p*M+x*R,r[8]=f*u+p*_+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,p=c*r-o*l,x=e*d+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=d*y,t[1]=(s*c-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bo=new ce;sc={};Te={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ue&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ue&&(i.r=Ns(i.r),i.g=Ns(i.g),i.b=Ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?Po:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};rc=[.64,.33,.3,.6,.15,.06],oc=[.2126,.7152,.0722],ac=[.3127,.329],lc=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Te.define({[Zs]:{primaries:rc,whitePoint:ac,transfer:Po,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:rc,whitePoint:ac,transfer:Ue,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:oc,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});ja=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{_s===void 0&&(_s=_r("canvas")),_s.width=t.width,_s.height=t.height;let n=_s.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=_s}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ud=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=hs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ko(s[o].image)):r.push(ko(s[o]))}else r=ko(s);n.url=r}return e||(t.images[this.uuid]=n),n}};dd=0,an=class i extends vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=is,s=is,r=dn,o=ii,a=on,l=Nn,c=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=hs(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==oh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case is:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case is:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=oh;an.DEFAULT_ANISOTROPY=1;Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],p=l[5],x=l[9],y=l[2],m=l[6],u=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,C=(u+1)/2,R=(h+f)/4,I=(d+y)/4,U=(x+m)/4;return M>_&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=I/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=R/s,r=U/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=I/r,s=U/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-x)*(m-x)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-x)/T,this.y=(d-y)/T,this.z=(f-h)/T,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ho=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},xr=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_e=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=y;return}if(d!==y||l!==f||c!==p||h!==x){let m=1-a,u=l*f+c*p+h*x+d*y,T=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let C=Math.sqrt(M),R=Math.atan2(C,u*T);m=Math.sin(m*R)/C,a=Math.sin(a*R)/C}let _=a*T;if(l=l*m+f*_,c=c*m+p*_,h=h*m+x*_,d=d*m+y*_,m===1-a){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*d+l*p-c*f,t[e+1]=l*x+h*f+c*d-a*p,t[e+2]=c*x+h*p+a*f-l*d,t[e+3]=h*x-a*d-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),p=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*p*x,this._y=c*p*d-f*h*x,this._z=c*h*x+f*p*d,this._w=c*h*d-f*p*x;break;case"YXZ":this._x=f*h*d+c*p*x,this._y=c*p*d-f*h*x,this._z=c*h*x-f*p*d,this._w=c*h*d+f*p*x;break;case"ZXY":this._x=f*h*d-c*p*x,this._y=c*p*d+f*h*x,this._z=c*h*x+f*p*d,this._w=c*h*d-f*p*x;break;case"ZYX":this._x=f*h*d-c*p*x,this._y=c*p*d+f*h*x,this._z=c*h*x-f*p*d,this._w=c*h*d+f*p*x;break;case"YZX":this._x=f*h*d+c*p*x,this._y=c*p*d+f*h*x,this._z=c*h*x-f*p*d,this._w=c*h*d-f*p*x;break;case"XZY":this._x=f*h*d-c*p*x,this._y=c*p*d-f*h*x,this._z=c*h*x+f*p*d,this._w=c*h*d+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(rn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vo.copy(this).projectOnVector(t),this.sub(Vo)}reflect(t){return this.sub(Vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(rn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vo=new Z,hc=new _e,ri=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Ur.subVectors(this.max,sr),xs.subVectors(t.a,sr),vs.subVectors(t.b,sr),ys.subVectors(t.c,sr),Ii.subVectors(vs,xs),Li.subVectors(ys,vs),Yi.subVectors(xs,ys);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!Ho(e,xs,vs,ys,Ur)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,xs,vs,ys,Ur))?!1:(Nr.crossVectors(Ii,Li),e=[Nr.x,Nr.y,Nr.z],Ho(e,xs,vs,ys,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Yn=new Z,Dr=new ri,xs=new Z,vs=new Z,ys=new Z,Ii=new Z,Li=new Z,Yi=new Z,sr=new Z,Ur=new Z,Nr=new Z,Zi=new Z;fd=new ri,rr=new Z,Go=new Z,ss=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(Go)),this.expandByPoint(rr.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ui=new Z,Wo=new Z,Fr=new Z,Di=new Z,Xo=new Z,Or=new Z,qo=new Z,rs=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ui.copy(this.origin).addScaledVector(this.direction,e),ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wo.copy(t).add(e).multiplyScalar(.5),Fr.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(Wo);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fr),a=Di.dot(this.direction),l=-Di.dot(Fr),c=Di.lengthSq(),h=Math.abs(1-o*o),d,f,p,x;if(h>0)if(d=o*l-a,f=o*a-l,x=r*h,d>=0)if(f>=-x)if(f<=x){let y=1/h;d*=y,f*=y,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-x?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Wo).addScaledVector(Fr,f),p}intersectSphere(t,e){ui.subVectors(t.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ui)!==null}intersectTriangle(t,e,n,s,r){Xo.subVectors(e,t),Or.subVectors(n,t),qo.crossVectors(Xo,Or);let o=this.direction.dot(qo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,t);let l=a*this.direction.dot(Or.crossVectors(Di,Or));if(l<0)return null;let c=a*this.direction.dot(Xo.cross(Di));if(c<0||l+c>o)return null;let h=-a*Di.dot(qo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class i{constructor(t,e,n,s,r,o,a,l,c,h,d,f,p,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,p,x,y,m)}set(t,e,n,s,r,o,a,l,c,h,d,f,p,x,y,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=x,u[11]=y,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),o=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*d,x=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+x*c,e[5]=f-y*c,e[9]=-a*l,e[2]=y-f*c,e[6]=x+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*d,x=c*h,y=c*d;e[0]=f+y*a,e[4]=x*a-p,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=y+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*d,x=c*h,y=c*d;e[0]=f-y*a,e[4]=-o*d,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=y-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*d,x=a*h,y=a*d;e[0]=l*h,e[4]=x*c-p,e[8]=f*c+y,e[1]=l*d,e[5]=y*c+f,e[9]=p*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=y-f*d,e[8]=x*d+p,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+x,e[10]=f-y*d}else if(t.order==="XZY"){let f=o*l,p=o*c,x=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+y,e[5]=o*h,e[9]=p*d-x,e[2]=x*d-p,e[6]=a*h,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){let s=this.elements;return Ln.subVectors(t,e),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),Ui.crossVectors(n,Ln),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),Ui.crossVectors(n,Ln)),Ui.normalize(),zr.crossVectors(Ln,Ui),s[0]=Ui.x,s[4]=zr.x,s[8]=Ln.x,s[1]=Ui.y,s[5]=zr.y,s[9]=Ln.y,s[2]=Ui.z,s[6]=zr.z,s[10]=Ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],p=n[13],x=n[2],y=n[6],m=n[10],u=n[14],T=n[3],M=n[7],_=n[11],C=n[15],R=s[0],I=s[4],U=s[8],S=s[12],b=s[1],D=s[5],j=s[9],V=s[13],H=s[2],at=s[6],tt=s[10],bt=s[14],et=s[3],wt=s[7],Pt=s[11],vt=s[15];return r[0]=o*R+a*b+l*H+c*et,r[4]=o*I+a*D+l*at+c*wt,r[8]=o*U+a*j+l*tt+c*Pt,r[12]=o*S+a*V+l*bt+c*vt,r[1]=h*R+d*b+f*H+p*et,r[5]=h*I+d*D+f*at+p*wt,r[9]=h*U+d*j+f*tt+p*Pt,r[13]=h*S+d*V+f*bt+p*vt,r[2]=x*R+y*b+m*H+u*et,r[6]=x*I+y*D+m*at+u*wt,r[10]=x*U+y*j+m*tt+u*Pt,r[14]=x*S+y*V+m*bt+u*vt,r[3]=T*R+M*b+_*H+C*et,r[7]=T*I+M*D+_*at+C*wt,r[11]=T*U+M*j+_*tt+C*Pt,r[15]=T*S+M*V+_*bt+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],p=t[14],x=t[3],y=t[7],m=t[11],u=t[15];return x*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*p-n*l*p)+y*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*h-r*l*h)+m*(+e*c*d-e*a*p-r*o*d+n*o*p+r*a*h-n*c*h)+u*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],p=t[11],x=t[12],y=t[13],m=t[14],u=t[15],T=d*m*c-y*f*c+y*l*p-a*m*p-d*l*u+a*f*u,M=x*f*c-h*m*c-x*l*p+o*m*p+h*l*u-o*f*u,_=h*y*c-x*d*c+x*a*p-o*y*p-h*a*u+o*d*u,C=x*d*l-h*y*l-x*a*f+o*y*f+h*a*m-o*d*m,R=e*T+n*M+s*_+r*C;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/R;return t[0]=T*I,t[1]=(y*f*r-d*m*r-y*s*p+n*m*p+d*s*u-n*f*u)*I,t[2]=(a*m*r-y*l*r+y*s*c-n*m*c-a*s*u+n*l*u)*I,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*p-n*l*p)*I,t[4]=M*I,t[5]=(h*m*r-x*f*r+x*s*p-e*m*p-h*s*u+e*f*u)*I,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*u-e*l*u)*I,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*p+e*l*p)*I,t[8]=_*I,t[9]=(x*d*r-h*y*r-x*n*p+e*y*p+h*n*u-e*d*u)*I,t[10]=(o*y*r-x*a*r+x*n*c-e*y*c-o*n*u+e*a*u)*I,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*p-e*a*p)*I,t[12]=C*I,t[13]=(h*y*s-x*d*s+x*n*f-e*y*f-h*n*m+e*d*m)*I,t[14]=(x*a*s-o*y*s-x*n*l+e*y*l+o*n*m-e*a*m)*I,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,p=r*h,x=r*d,y=o*h,m=o*d,u=a*d,T=l*c,M=l*h,_=l*d,C=n.x,R=n.y,I=n.z;return s[0]=(1-(y+u))*C,s[1]=(p+_)*C,s[2]=(x-M)*C,s[3]=0,s[4]=(p-_)*R,s[5]=(1-(f+u))*R,s[6]=(m+T)*R,s[7]=0,s[8]=(x+M)*I,s[9]=(m-T)*I,s[10]=(1-(f+y))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),a=Ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);let c=1/r,h=1/o,d=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(a===gi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===lo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*c,p=(n+s)*h,x,y;if(a===gi)x=(o+r)*d,y=-2*d;else if(a===lo)x=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new Z,Zn=new he,pd=new Z(0,0,0),md=new Z(1,1,1),Ui=new Z,zr=new Z,Ln=new Z,uc=new he,dc=new _e,pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(rn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-rn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dc.setFromEuler(this),this.setFromQuaternion(dc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gd=0,fc=new Z,bs=new _e,di=new he,Br=new Z,or=new Z,_d=new Z,xd=new _e,pc=new Z(1,0,0),mc=new Z(0,1,0),gc=new Z(0,0,1),_c={type:"added"},vd={type:"removed"},Ss={type:"childadded",child:null},Yo={type:"childremoved",child:null},vn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new pn,n=new _e,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new ce}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.multiply(bs),this}rotateOnWorldAxis(t,e){return bs.setFromAxisAngle(t,e),this.quaternion.premultiply(bs),this}rotateX(t){return this.rotateOnAxis(pc,t)}rotateY(t){return this.rotateOnAxis(mc,t)}rotateZ(t){return this.rotateOnAxis(gc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pc,t)}translateY(t){return this.translateOnAxis(mc,t)}translateZ(t){return this.translateOnAxis(gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(or,Br,this.up):di.lookAt(Br,or,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),bs.setFromRotationMatrix(di),this.quaternion.premultiply(bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_c),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(vd),Yo.child=t,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),di.multiply(t.parent.matrixWorld)),t.applyMatrix4(di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_c),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};vn.DEFAULT_UP=new Z(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;$n=new Z,fi=new Z,Zo=new Z,pi=new Z,ws=new Z,Ts=new Z,xc=new Z,$o=new Z,Jo=new Z,Ko=new Z,jo=new Ee,Qo=new Ee,ta=new Ee,es=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),fi.subVectors(n,e),Zo.subVectors(t,e);let o=$n.dot($n),a=$n.dot(fi),l=$n.dot(Zo),c=fi.dot(fi),h=fi.dot(Zo),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,pi.x),l.addScaledVector(o,pi.y),l.addScaledVector(a,pi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return jo.setScalar(0),Qo.setScalar(0),ta.setScalar(0),jo.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),ta.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jo,r.x),o.addScaledVector(Qo,r.y),o.addScaledVector(ta,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),fi.subVectors(t,e),$n.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),$n.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ws.subVectors(s,n),Ts.subVectors(r,n),$o.subVectors(t,n);let l=ws.dot($o),c=Ts.dot($o);if(l<=0&&c<=0)return e.copy(n);Jo.subVectors(t,s);let h=ws.dot(Jo),d=Ts.dot(Jo);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ws,o);Ko.subVectors(t,r);let p=ws.dot(Ko),x=Ts.dot(Ko);if(x>=0&&p<=x)return e.copy(r);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(Ts,a);let m=h*x-p*d;if(m<=0&&d-h>=0&&p-x>=0)return xc.subVectors(r,s),a=(d-h)/(d-h+(p-x)),e.copy(s).addScaledVector(xc,a);let u=1/(m+y+f);return o=y*u,a=f*u,e.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},kr={h:0,s:0,l:0};de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Te.workingColorSpace){return this.r=t,this.g=e,this.b=n,Te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Te.workingColorSpace){if(t=Ol(t,1),e=rn(e,0,1),n=rn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ea(o,r,t+1/3),this.g=ea(o,r,t),this.b=ea(o,r,t-1/3)}return Te.toWorkingColorSpace(this,s),this}setStyle(t,e=Sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Sn){let n=yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Sn){return Te.fromWorkingColorSpace(un.copy(this),t),Math.round(rn(un.r*255,0,255))*65536+Math.round(rn(un.g*255,0,255))*256+Math.round(rn(un.b*255,0,255))}getHexString(t=Sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.fromWorkingColorSpace(un.copy(this),e);let n=un.r,s=un.g,r=un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Te.workingColorSpace){return Te.fromWorkingColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=Sn){Te.fromWorkingColorSpace(un.copy(this),t);let e=un.r,n=un.g,s=un.b;return t!==Sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(kr);let n=ur(Ni.h,kr.h,e),s=ur(Ni.s,kr.s,e),r=ur(Ni.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new de;de.NAMES=yh;yd=0,os=class extends vi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=hs(),this.name="",this.blending=Ds,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=fr,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pa&&(n.blendSrc=this.blendSrc),this.blendDst!==fr&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yi=class extends os{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},We=new Z,Vr=new jt,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ao,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vr.fromBufferAttribute(this,e),Vr.applyMatrix3(t),this.setXY(e,Vr.x,Vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=gn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=gn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=gn(e,this.array),n=gn(n,this.array),s=gn(s,this.array),r=gn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ao&&(t.usage=this.usage),t}},uo=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}},fo=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}},Je=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Md=0,Vn=new he,na=new vn,Es=new Z,Dn=new ri,ar=new ri,en=new Z,ln=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vh(t)?fo:uo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return na.lookAt(t),na.updateMatrix(),this.applyMatrix4(na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Dn.min,ar.min),Dn.expandByPoint(en),en.addVectors(Dn.max,ar.max),Dn.expandByPoint(en)):(Dn.expandByPoint(ar.min),Dn.expandByPoint(ar.max))}Dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)en.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(en));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)en.fromBufferAttribute(a,c),l&&(Es.fromBufferAttribute(t,c),en.add(Es)),s=Math.max(s,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new Z,l[U]=new Z;let c=new Z,h=new Z,d=new Z,f=new jt,p=new jt,x=new jt,y=new Z,m=new Z;function u(U,S,b){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),p.fromBufferAttribute(r,S),x.fromBufferAttribute(r,b),h.sub(c),d.sub(c),p.sub(f),x.sub(f);let D=1/(p.x*x.y-x.x*p.y);isFinite(D)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(D),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(D),a[U].add(y),a[S].add(y),a[b].add(y),l[U].add(m),l[S].add(m),l[b].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,S=T.length;U<S;++U){let b=T[U],D=b.start,j=b.count;for(let V=D,H=D+j;V<H;V+=3)u(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new Z,_=new Z,C=new Z,R=new Z;function I(U){C.fromBufferAttribute(s,U),R.copy(C);let S=a[U];M.copy(S),M.sub(C.multiplyScalar(C.dot(S))).normalize(),_.crossVectors(R,S);let D=_.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,D)}for(let U=0,S=T.length;U<S;++U){let b=T[U],D=b.start,j=b.count;for(let V=D,H=D+j;V<H;V+=3)I(t.getX(V+0)),I(t.getX(V+1)),I(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,h=new Z,d=new Z;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),p=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let u=0;u<h;u++)f[x++]=c[p++]}return new Fe(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vc=new he,$i=new rs,Hr=new ss,yc=new Z,Gr=new Z,Wr=new Z,Xr=new Z,ia=new Z,qr=new Z,Mc=new Z,Yr=new Z,ze=class extends vn{constructor(t=new ln,e=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(ia.fromBufferAttribute(d,t),o?qr.addScaledVector(ia,h):qr.addScaledVector(ia.sub(e),h))}e.add(qr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(Hr.containsPoint($i.origin)===!1&&($i.intersectSphere(Hr,yc)===null||$i.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(vc.copy(r).invert(),$i.copy(t.ray).applyMatrix4(vc),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],u=o[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,C=M;_<C;_+=3){let R=a.getX(_),I=a.getX(_+1),U=a.getX(_+2);s=Zr(this,u,t,n,c,h,d,R,I,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,u=y;m<u;m+=3){let T=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Zr(this,o,t,n,c,h,d,T,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=f.length;x<y;x++){let m=f[x],u=o[m.materialIndex],T=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=T,C=M;_<C;_+=3){let R=_,I=_+1,U=_+2;s=Zr(this,u,t,n,c,h,d,R,I,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,u=y;m<u;m+=3){let T=m,M=m+1,_=m+2;s=Zr(this,o,t,n,c,h,d,T,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};yr=class i extends ln{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(d,2));function x(y,m,u,T,M,_,C,R,I,U,S){let b=_/I,D=C/U,j=_/2,V=C/2,H=R/2,at=I+1,tt=U+1,bt=0,et=0,wt=new Z;for(let Pt=0;Pt<tt;Pt++){let vt=Pt*D-V;for(let Ut=0;Ut<at;Ut++){let Ht=Ut*b-j;wt[y]=Ht*T,wt[m]=vt*M,wt[u]=H,c.push(wt.x,wt.y,wt.z),wt[y]=0,wt[m]=0,wt[u]=R>0?1:-1,h.push(wt.x,wt.y,wt.z),d.push(Ut/I),d.push(1-Pt/U),bt+=1}}for(let Pt=0;Pt<U;Pt++)for(let vt=0;vt<I;vt++){let Ut=f+vt+at*Pt,Ht=f+vt+at*(Pt+1),ut=f+(vt+1)+at*(Pt+1),Mt=f+(vt+1)+at*Pt;l.push(Ut,Ht,Mt),l.push(Ht,ut,Mt),et+=6}a.addGroup(p,et,S),p+=et,f+=bt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};wd={clone:Hs,merge:_n},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends os{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Sd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ki=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new Z,bc=new jt,Sc=new jt,xn=class extends ki{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Sc),e.subVectors(Sc,bc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Cs=1,tl=class extends vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(As,Cs,t,e);s.layers=this.layers,this.add(s);let r=new xn(As,Cs,t,e);r.layers=this.layers,this.add(r);let o=new xn(As,Cs,t,e);o.layers=this.layers,this.add(o);let a=new xn(As,Cs,t,e);a.layers=this.layers,this.add(a);let l=new xn(As,Cs,t,e);l.layers=this.layers,this.add(l);let c=new xn(As,Cs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},po=class extends an{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},el=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new po(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yr(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Tn});r.uniforms.tEquirect.value=e;let o=new ze(s,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=dn),new tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},sa=new Z,Ad=new Z,Cd=new ce,Un=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sa.subVectors(n,e).cross(Ad.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new ss,$r=new Z,as=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,o=new Un){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],p=s[8],x=s[9],y=s[10],m=s[11],u=s[12],T=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-p,_-u).normalize(),n[1].setComponents(l+r,f+c,m+p,_+u).normalize(),n[2].setComponents(l+o,f+h,m+x,_+T).normalize(),n[3].setComponents(l-o,f-h,m-x,_-T).normalize(),n[4].setComponents(l-a,f-d,m-y,_-M).normalize(),e===gi)n[5].setComponents(l+a,f+d,m+y,_+M).normalize();else if(e===lo)n[5].setComponents(a,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($r.x=s.normal.x>0?t.max.x:t.min.x,$r.y=s.normal.y>0?t.max.y:t.min.y,$r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};Vi=class i extends ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,p=[],x=[],y=[],m=[];for(let u=0;u<h;u++){let T=u*f-o;for(let M=0;M<c;M++){let _=M*d-r;x.push(_,-T,0),y.push(0,0,1),m.push(M/a),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let T=0;T<a;T++){let M=T+c*u,_=T+c*(u+1),C=T+1+c*(u+1),R=T+1+c*u;p.push(M,_,R),p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new Je(x,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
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
#endif`,Bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,tf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ef=`vec3 transformedNormal = objectNormal;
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
#endif`,nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,af="gl_FragColor = linearToOutputTexel( gl_FragColor );",lf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cf=`PhysicalMaterial material;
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
#endif`,Rf=`struct PhysicalMaterial {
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
}`,Pf=`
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
#endif`,If=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Pp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ip=`uniform sampler2D t2D;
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
}`,Lp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,Bp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Jp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,jp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,im=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,lm=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Pd,alphahash_pars_fragment:Id,alphamap_fragment:Ld,alphamap_pars_fragment:Dd,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:zd,batching_vertex:Bd,begin_vertex:kd,beginnormal_vertex:Vd,bsdfs:Hd,iridescence_fragment:Gd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:Xd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Yd,clipping_planes_vertex:Zd,color_fragment:$d,color_pars_fragment:Jd,color_pars_vertex:Kd,color_vertex:jd,common:Qd,cube_uv_reflection_fragment:tf,defaultnormal_vertex:ef,displacementmap_pars_vertex:nf,displacementmap_vertex:sf,emissivemap_fragment:rf,emissivemap_pars_fragment:of,colorspace_fragment:af,colorspace_pars_fragment:lf,envmap_fragment:cf,envmap_common_pars_fragment:hf,envmap_pars_fragment:uf,envmap_pars_vertex:df,envmap_physical_pars_fragment:Sf,envmap_vertex:ff,fog_vertex:pf,fog_pars_vertex:mf,fog_fragment:gf,fog_pars_fragment:_f,gradientmap_pars_fragment:xf,lightmap_pars_fragment:vf,lights_lambert_fragment:yf,lights_lambert_pars_fragment:Mf,lights_pars_begin:bf,lights_toon_fragment:wf,lights_toon_pars_fragment:Tf,lights_phong_fragment:Ef,lights_phong_pars_fragment:Af,lights_physical_fragment:Cf,lights_physical_pars_fragment:Rf,lights_fragment_begin:Pf,lights_fragment_maps:If,lights_fragment_end:Lf,logdepthbuf_fragment:Df,logdepthbuf_pars_fragment:Uf,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Ff,map_fragment:Of,map_pars_fragment:zf,map_particle_fragment:Bf,map_particle_pars_fragment:kf,metalnessmap_fragment:Vf,metalnessmap_pars_fragment:Hf,morphinstance_vertex:Gf,morphcolor_vertex:Wf,morphnormal_vertex:Xf,morphtarget_pars_vertex:qf,morphtarget_vertex:Yf,normal_fragment_begin:Zf,normal_fragment_maps:$f,normal_pars_fragment:Jf,normal_pars_vertex:Kf,normal_vertex:jf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:op,project_vertex:ap,dithering_fragment:lp,dithering_pars_fragment:cp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:up,shadowmap_pars_fragment:dp,shadowmap_pars_vertex:fp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:_p,skinning_vertex:xp,skinnormal_vertex:vp,specularmap_fragment:yp,specularmap_pars_fragment:Mp,tonemapping_fragment:bp,tonemapping_pars_fragment:Sp,transmission_fragment:wp,transmission_pars_fragment:Tp,uv_pars_fragment:Ep,uv_pars_vertex:Ap,uv_vertex:Cp,worldpos_vertex:Rp,background_vert:Pp,background_frag:Ip,backgroundCube_vert:Lp,backgroundCube_frag:Dp,cube_vert:Up,cube_frag:Np,depth_vert:Fp,depth_frag:Op,distanceRGBA_vert:zp,distanceRGBA_frag:Bp,equirect_vert:kp,equirect_frag:Vp,linedashed_vert:Hp,linedashed_frag:Gp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:Zp,meshmatcap_frag:$p,meshnormal_vert:Jp,meshnormal_frag:Kp,meshphong_vert:jp,meshphong_frag:Qp,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:rm,shadow_vert:om,shadow_frag:am,sprite_vert:lm,sprite_frag:cm},kt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},ni={basic:{uniforms:_n([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:_n([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new de(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:_n([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:_n([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:_n([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new de(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:_n([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:_n([kt.points,kt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:_n([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:_n([kt.common,kt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:_n([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:_n([kt.sprite,kt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:_n([kt.common,kt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:_n([kt.lights,kt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ni.physical={uniforms:_n([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};Jr={r:0,b:0,g:0},Ki=new pn,hm=new he;mo=class extends ki{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Is=4,wc=[.125,.215,.35,.446,.526,.582],ns=20,ra=new mo,Tc=new de,oa=null,aa=0,la=0,ca=!1,Qi=(1+Math.sqrt(5))/2,Rs=1/Qi,Ec=[new Z(-Qi,Rs,0),new Z(Qi,Rs,0),new Z(-Rs,0,Qi),new Z(Rs,0,Qi),new Z(0,Qi,-Rs),new Z(0,Qi,Rs),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Gs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oa,aa,la),this._renderer.xr.enabled=ca,t.scissorTest=!1,Kr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zs||t.mapping===Bs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oa=this._renderer.getRenderTarget(),aa=this._renderer.getActiveCubeFace(),la=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Kn,format:on,colorSpace:Zs,depthBuffer:!1},s=Ac(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ac(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=xm(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,ra)}_sceneToCubeUV(t,e,n,s){let a=new xn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Tc),h.toneMapping=zi,h.autoClear=!1;let p=new yi({name:"PMREM.Background",side:fn,depthWrite:!1,depthTest:!1}),x=new ze(new yr,p),y=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,y=!0):(p.color.copy(Tc),y=!0);for(let u=0;u<6;u++){let T=u%3;T===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):T===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let M=this._cubeSize;Kr(s,T*M,u>2?M:0,M,M),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zs||t.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Kr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,ra)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ec[(s-r-1)%Ec.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new ze(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ns-1),y=r/x,m=isFinite(r)?1+Math.floor(h*y):ns;m>ns&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ns}`);let u=[],T=0;for(let I=0;I<ns;++I){let U=I/y,S=Math.exp(-U*U/2);u.push(S),I===0?T+=S:I<m&&(T+=2*S)}for(let I=0;I<u.length;I++)u[I]=u[I]/T;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:M}=this;f.dTheta.value=x,f.mipInt.value=M-n;let _=this._sizeLods[s],C=3*_*(s>M-Is?s-M+Is:0),R=4*(this._cubeSize-_);Kr(e,C,R,3*_,2*_),l.setRenderTarget(e),l.render(d,ra)}};Ws=class extends an{constructor(t,e,n,s,r,o,a,l,c,h=Us){if(h!==Us&&h!==Vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Us&&(n=xi),n===void 0&&h===Vs&&(n=ks),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Sh=new an,Pc=new Ws(1,1),wh=new ho,Th=new xr,Eh=new po,Ic=[],Lc=[],Dc=new Float32Array(16),Uc=new Float32Array(9),Nc=new Float32Array(4);nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}},il=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ug(e.type)}},sl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ha=/(\w+)(\])?(\[|\.)?/g;Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};fg=37297,pg=0;zc=new ce;jr=new Z;Sg=/^[ \t]*#include +<([\w\d./]+)>/gm;wg=new Map;Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ug=0,ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new al(t),e.set(t,n)),n}},al=class{constructor(t){this.id=Ug++,this.code=t,this.usedTimes=0}};Vg=0;ll=class extends os{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends os{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Xg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qg=`uniform sampler2D shadow_pass;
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
}`;Zg={[ma]:ga,[_a]:ya,[xa]:Ma,[Os]:va,[ga]:ma,[ya]:_a,[Ma]:xa,[va]:Os};hl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ls=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ls,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ls,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ls,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),u=this._getHandJoint(c,y);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,x=.005;c.inputState.pinching&&f>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ls;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e0=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xe({vertexShader:t0,fragmentShader:e0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,p=null,x=null,y=new ul,m=e.getContextAttributes(),u=null,T=null,M=[],_=[],C=new jt,R=null,I=new xn;I.viewport=new Ee;let U=new xn;U.viewport=new Ee;let S=[I,U],b=new hl,D=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Mt=M[ut];return Mt===void 0&&(Mt=new dr,M[ut]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ut){let Mt=M[ut];return Mt===void 0&&(Mt=new dr,M[ut]=Mt),Mt.getGripSpace()},this.getHand=function(ut){let Mt=M[ut];return Mt===void 0&&(Mt=new dr,M[ut]=Mt),Mt.getHandSpace()};function V(ut){let Mt=_.indexOf(ut.inputSource);if(Mt===-1)return;let Dt=M[Mt];Dt!==void 0&&(Dt.update(ut.inputSource,ut.frame,c||o),Dt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function H(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",at);for(let ut=0;ut<M.length;ut++){let Mt=_[ut];Mt!==null&&(_[ut]=null,M[ut].disconnect(Mt))}D=null,j=null,y.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,T=null,Ht.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ut){c=ut},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",H),s.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let Mt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Fn(p.framebufferWidth,p.framebufferHeight,{format:on,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Mt=null,Dt=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=m.stencil?Vs:Us,Dt=m.stencil?ks:xi);let Wt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new Fn(f.textureWidth,f.textureHeight,{format:on,type:Nn,depthTexture:new Ws(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ht.setContext(s),Ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function at(ut){for(let Mt=0;Mt<ut.removed.length;Mt++){let Dt=ut.removed[Mt],Tt=_.indexOf(Dt);Tt>=0&&(_[Tt]=null,M[Tt].disconnect(Dt))}for(let Mt=0;Mt<ut.added.length;Mt++){let Dt=ut.added[Mt],Tt=_.indexOf(Dt);if(Tt===-1){for(let St=0;St<M.length;St++)if(St>=_.length){_.push(Dt),Tt=St;break}else if(_[St]===null){_[St]=Dt,Tt=St;break}if(Tt===-1)break}let Wt=M[Tt];Wt&&Wt.connect(Dt)}}let tt=new Z,bt=new Z;function et(ut,Mt,Dt){tt.setFromMatrixPosition(Mt.matrixWorld),bt.setFromMatrixPosition(Dt.matrixWorld);let Tt=tt.distanceTo(bt),Wt=Mt.projectionMatrix.elements,St=Dt.projectionMatrix.elements,qt=Wt[14]/(Wt[10]-1),yt=Wt[14]/(Wt[10]+1),ot=(Wt[9]+1)/Wt[5],lt=(Wt[9]-1)/Wt[5],P=(Wt[8]-1)/Wt[0],Et=(St[8]+1)/St[0],xt=qt*P,Nt=qt*Et,J=Tt/(-P+Et),gt=J*-P;if(Mt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(gt),ut.translateZ(J),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),Wt[10]===-1)ut.projectionMatrix.copy(Mt.projectionMatrix),ut.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{let $=qt+J,v=yt+J,g=xt-gt,E=Nt+(Tt-gt),N=ot*yt/v*$,Y=lt*yt/v*$;ut.projectionMatrix.makePerspective(g,E,N,Y,$,v),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function wt(ut,Mt){Mt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Mt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Mt=ut.near,Dt=ut.far;y.texture!==null&&(y.depthNear>0&&(Mt=y.depthNear),y.depthFar>0&&(Dt=y.depthFar)),b.near=U.near=I.near=Mt,b.far=U.far=I.far=Dt,(D!==b.near||j!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,j=b.far),I.layers.mask=ut.layers.mask|2,U.layers.mask=ut.layers.mask|4,b.layers.mask=I.layers.mask|U.layers.mask;let Tt=ut.parent,Wt=b.cameras;wt(b,Tt);for(let St=0;St<Wt.length;St++)wt(Wt[St],Tt);Wt.length===2?et(b,I,U):b.projectionMatrix.copy(I.projectionMatrix),Pt(ut,b,Tt)};function Pt(ut,Mt,Dt){Dt===null?ut.matrix.copy(Mt.matrixWorld):(ut.matrix.copy(Dt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Mt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Mt.projectionMatrix),ut.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=gr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ut){l=ut,f!==null&&(f.fixedFoveation=ut),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ut)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let vt=null;function Ut(ut,Mt){if(h=Mt.getViewerPose(c||o),x=Mt,h!==null){let Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let Tt=!1;Dt.length!==b.cameras.length&&(b.cameras.length=0,Tt=!0);for(let St=0;St<Dt.length;St++){let qt=Dt[St],yt=null;if(p!==null)yt=p.getViewport(qt);else{let lt=d.getViewSubImage(f,qt);yt=lt.viewport,St===0&&(t.setRenderTargetTextures(T,lt.colorTexture,f.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(T))}let ot=S[St];ot===void 0&&(ot=new xn,ot.layers.enable(St),ot.viewport=new Ee,S[St]=ot),ot.matrix.fromArray(qt.transform.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.projectionMatrix.fromArray(qt.projectionMatrix),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert(),ot.viewport.set(yt.x,yt.y,yt.width,yt.height),St===0&&(b.matrix.copy(ot.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Tt===!0&&b.cameras.push(ot)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")){let St=d.getDepthInformation(Dt[0]);St&&St.isValid&&St.texture&&y.init(t,St,s.renderState)}}for(let Dt=0;Dt<M.length;Dt++){let Tt=_[Dt],Wt=M[Dt];Tt!==null&&Wt!==void 0&&Wt.update(Tt,Mt,c||o)}vt&&vt(ut,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),x=null}let Ht=new bh;Ht.setAnimationLoop(Ut),this.setAnimationLoop=function(ut){vt=ut},this.dispose=function(){}}},ji=new pn,n0=new he;go=class{constructor(t={}){let{canvas:e=ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,u=null,T=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=zi,this.toneMappingExposure=1;let _=this,C=!1,R=0,I=0,U=null,S=-1,b=null,D=new Ee,j=new Ee,V=null,H=new de(0),at=0,tt=e.width,bt=e.height,et=1,wt=null,Pt=null,vt=new Ee(0,0,tt,bt),Ut=new Ee(0,0,tt,bt),Ht=!1,ut=new as,Mt=!1,Dt=!1,Tt=new he,Wt=new he,St=new Z,qt=new Ee,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function lt(){return U===null?et:1}let P=n;function Et(w,q){return e.getContext(w,q)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),P===null){let q="webgl2";if(P=Et(q,w),P===null)throw Et(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let xt,Nt,J,gt,$,v,g,E,N,Y,G,L,z,O,pt,K,st,ct,mt,dt,Yt,At,Kt,F;function _t(){xt=new ym(P),xt.init(),At=new jg(P,xt),Nt=new pm(P,xt,t,At),J=new $g(P,xt),Nt.reverseDepthBuffer&&f&&J.buffers.depth.setReversed(!0),gt=new Sm(P),$=new Fg,v=new Kg(P,xt,J,$,Nt,At,gt),g=new gm(_),E=new vm(_),N=new Rd(P),Kt=new dm(P,N),Y=new Mm(P,N,gt,Kt),G=new Tm(P,Y,N,gt),mt=new wm(P,Nt,v),K=new mm($),L=new Ng(_,g,E,xt,Nt,Kt,K),z=new i0(_,$),O=new zg,pt=new Wg(xt),ct=new um(_,g,E,J,G,p,l),st=new Yg(_,G,Nt),F=new s0(P,gt,Nt,J),dt=new fm(P,xt,gt),Yt=new bm(P,xt,gt),gt.programs=L.programs,_.capabilities=Nt,_.extensions=xt,_.properties=$,_.renderLists=O,_.shadowMap=st,_.state=J,_.info=gt}_t();let A=new dl(_,P);this.xr=A,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=xt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(w){w!==void 0&&(et=w,this.setSize(tt,bt,!1))},this.getSize=function(w){return w.set(tt,bt)},this.setSize=function(w,q,it=!0){if(A.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,bt=q,e.width=Math.floor(w*et),e.height=Math.floor(q*et),it===!0&&(e.style.width=w+"px",e.style.height=q+"px"),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(tt*et,bt*et).floor()},this.setDrawingBufferSize=function(w,q,it){tt=w,bt=q,et=it,e.width=Math.floor(w*it),e.height=Math.floor(q*it),this.setViewport(0,0,w,q)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(vt)},this.setViewport=function(w,q,it,nt){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,q,it,nt),J.viewport(D.copy(vt).multiplyScalar(et).round())},this.getScissor=function(w){return w.copy(Ut)},this.setScissor=function(w,q,it,nt){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,q,it,nt),J.scissor(j.copy(Ut).multiplyScalar(et).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(w){J.setScissorTest(Ht=w)},this.setOpaqueSort=function(w){wt=w},this.setTransparentSort=function(w){Pt=w},this.getClearColor=function(w){return w.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(w=!0,q=!0,it=!0){let nt=0;if(w){let X=!1;if(U!==null){let Rt=U.texture.format;X=Rt===Nl||Rt===Ul||Rt===Dl}if(X){let Rt=U.texture.type,Ot=Rt===Nn||Rt===xi||Rt===mr||Rt===ks||Rt===Il||Rt===Ll,Gt=ct.getClearColor(),Xt=ct.getClearAlpha(),te=Gt.r,ae=Gt.g,Zt=Gt.b;Ot?(x[0]=te,x[1]=ae,x[2]=Zt,x[3]=Xt,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=te,y[1]=ae,y[2]=Zt,y[3]=Xt,P.clearBufferiv(P.COLOR,0,y))}else nt|=P.COLOR_BUFFER_BIT}q&&(nt|=P.DEPTH_BUFFER_BIT),it&&(nt|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),O.dispose(),pt.dispose(),$.dispose(),g.dispose(),E.dispose(),G.dispose(),Kt.dispose(),F.dispose(),L.dispose(),A.dispose(),A.removeEventListener("sessionstart",yn),A.removeEventListener("sessionend",Ai),ke.stop()};function ht(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=gt.autoReset,q=st.enabled,it=st.autoUpdate,nt=st.needsUpdate,X=st.type;_t(),gt.autoReset=w,st.enabled=q,st.autoUpdate=it,st.needsUpdate=nt,st.type=X}function Lt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Qt(w){let q=w.target;q.removeEventListener("dispose",Qt),Ce(q)}function Ce(w){Pe(w),$.remove(w)}function Pe(w){let q=$.get(w).programs;q!==void 0&&(q.forEach(function(it){L.releaseProgram(it)}),w.isShaderMaterial&&L.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,it,nt,X,Rt){q===null&&(q=yt);let Ot=X.isMesh&&X.matrixWorld.determinant()<0,Gt=Pr(w,q,it,nt,X);J.setMaterial(nt,Ot);let Xt=it.index,te=1;if(nt.wireframe===!0){if(Xt=Y.getWireframeAttribute(it),Xt===void 0)return;te=2}let ae=it.drawRange,Zt=it.attributes.position,ye=ae.start*te,Ie=(ae.start+ae.count)*te;Rt!==null&&(ye=Math.max(ye,Rt.start*te),Ie=Math.min(Ie,(Rt.start+Rt.count)*te)),Xt!==null?(ye=Math.max(ye,0),Ie=Math.min(Ie,Xt.count)):Zt!=null&&(ye=Math.max(ye,0),Ie=Math.min(Ie,Zt.count));let Le=Ie-ye;if(Le<0||Le===1/0)return;Kt.setup(X,nt,Gt,it,Xt);let B,k=dt;if(Xt!==null&&(B=N.get(Xt),k=Yt,k.setIndex(B)),X.isMesh)nt.wireframe===!0?(J.setLineWidth(nt.wireframeLinewidth*lt()),k.setMode(P.LINES)):k.setMode(P.TRIANGLES);else if(X.isLine){let W=nt.linewidth;W===void 0&&(W=1),J.setLineWidth(W*lt()),X.isLineSegments?k.setMode(P.LINES):X.isLineLoop?k.setMode(P.LINE_LOOP):k.setMode(P.LINE_STRIP)}else X.isPoints?k.setMode(P.POINTS):X.isSprite&&k.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)k.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))k.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let W=X._multiDrawStarts,Q=X._multiDrawCounts,rt=X._multiDrawCount,Ft=Xt?N.get(Xt).bytesPerElement:1,It=$.get(nt).currentProgram.getUniforms();for(let Vt=0;Vt<rt;Vt++)It.setValue(P,"_gl_DrawID",Vt),k.render(W[Vt]/Ft,Q[Vt])}else if(X.isInstancedMesh)k.renderInstances(ye,Le,X.count);else if(it.isInstancedBufferGeometry){let W=it._maxInstanceCount!==void 0?it._maxInstanceCount:1/0,Q=Math.min(it.instanceCount,W);k.renderInstances(ye,Le,Q)}else k.render(ye,Le)};function fe(w,q,it){w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=fn,w.needsUpdate=!0,Wn(w,q,it),w.side=Bi,w.needsUpdate=!0,Wn(w,q,it),w.side=nn):Wn(w,q,it)}this.compile=function(w,q,it=null){it===null&&(it=w),u=pt.get(it),u.init(q),M.push(u),it.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),w!==it&&w.traverseVisible(function(X){X.isLight&&X.layers.test(q.layers)&&(u.pushLight(X),X.castShadow&&u.pushShadow(X))}),u.setupLights();let nt=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Rt=X.material;if(Rt)if(Array.isArray(Rt))for(let Ot=0;Ot<Rt.length;Ot++){let Gt=Rt[Ot];fe(Gt,it,X),nt.add(Gt)}else fe(Rt,it,X),nt.add(Rt)}),M.pop(),u=null,nt},this.compileAsync=function(w,q,it=null){let nt=this.compile(w,q,it);return new Promise(X=>{function Rt(){if(nt.forEach(function(Ot){$.get(Ot).currentProgram.isReady()&&nt.delete(Ot)}),nt.size===0){X(w);return}setTimeout(Rt,10)}xt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ve=null;function Ye(w){Ve&&Ve(w)}function yn(){ke.stop()}function Ai(){ke.start()}let ke=new bh;ke.setAnimationLoop(Ye),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(w){Ve=w,A.setAnimationLoop(w),w===null?ke.stop():ke.start()},A.addEventListener("sessionstart",yn),A.addEventListener("sessionend",Ai),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(A.cameraAutoUpdate===!0&&A.updateCamera(q),q=A.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,q,U),u=pt.get(w,M.length),u.init(q),M.push(u),Wt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ut.setFromProjectionMatrix(Wt),Dt=this.localClippingEnabled,Mt=K.init(this.clippingPlanes,Dt),m=O.get(w,T.length),m.init(),T.push(m),A.enabled===!0&&A.isPresenting===!0){let Rt=_.xr.getDepthSensingMesh();Rt!==null&&Gn(Rt,q,-1/0,_.sortObjects)}Gn(w,q,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(wt,Pt),ot=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,ot&&ct.addToRenderList(m,w),this.info.render.frame++,Mt===!0&&K.beginShadows();let it=u.state.shadowsArray;st.render(it,w,q),Mt===!0&&K.endShadows(),this.info.autoReset===!0&&this.info.reset();let nt=m.opaque,X=m.transmissive;if(u.setupLights(),q.isArrayCamera){let Rt=q.cameras;if(X.length>0)for(let Ot=0,Gt=Rt.length;Ot<Gt;Ot++){let Xt=Rt[Ot];Wi(nt,X,w,Xt)}ot&&ct.render(w);for(let Ot=0,Gt=Rt.length;Ot<Gt;Ot++){let Xt=Rt[Ot];Ci(m,w,Xt,Xt.viewport)}}else X.length>0&&Wi(nt,X,w,q),ot&&ct.render(w),Ci(m,w,q);U!==null&&(v.updateMultisampleRenderTarget(U),v.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(_,w,q),Kt.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(u=M[M.length-1],Mt===!0&&K.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Gn(w,q,it,nt){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)it=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)u.pushLight(w),w.castShadow&&u.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ut.intersectsSprite(w)){nt&&qt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Wt);let Ot=G.update(w),Gt=w.material;Gt.visible&&m.push(w,Ot,Gt,it,qt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||ut.intersectsObject(w))){let Ot=G.update(w),Gt=w.material;if(nt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qt.copy(w.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),qt.copy(Ot.boundingSphere.center)),qt.applyMatrix4(w.matrixWorld).applyMatrix4(Wt)),Array.isArray(Gt)){let Xt=Ot.groups;for(let te=0,ae=Xt.length;te<ae;te++){let Zt=Xt[te],ye=Gt[Zt.materialIndex];ye&&ye.visible&&m.push(w,Ot,ye,it,qt.z,Zt)}}else Gt.visible&&m.push(w,Ot,Gt,it,qt.z,null)}}let Rt=w.children;for(let Ot=0,Gt=Rt.length;Ot<Gt;Ot++)Gn(Rt[Ot],q,it,nt)}function Ci(w,q,it,nt){let X=w.opaque,Rt=w.transmissive,Ot=w.transparent;u.setupLightsView(it),Mt===!0&&K.setGlobalState(_.clippingPlanes,it),nt&&J.viewport(D.copy(nt)),X.length>0&&On(X,q,it),Rt.length>0&&On(Rt,q,it),Ot.length>0&&On(Ot,q,it),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Wi(w,q,it,nt){if((it.isScene===!0?it.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[nt.id]===void 0&&(u.state.transmissionRenderTarget[nt.id]=new Fn(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?Kn:Nn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Te.workingColorSpace}));let Rt=u.state.transmissionRenderTarget[nt.id],Ot=nt.viewport||D;Rt.setSize(Ot.z,Ot.w);let Gt=_.getRenderTarget();_.setRenderTarget(Rt),_.getClearColor(H),at=_.getClearAlpha(),at<1&&_.setClearColor(16777215,.5),_.clear(),ot&&ct.render(it);let Xt=_.toneMapping;_.toneMapping=zi;let te=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),u.setupLightsView(nt),Mt===!0&&K.setGlobalState(_.clippingPlanes,nt),On(w,it,nt),v.updateMultisampleRenderTarget(Rt),v.updateRenderTargetMipmap(Rt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Zt=0,ye=q.length;Zt<ye;Zt++){let Ie=q[Zt],Le=Ie.object,B=Ie.geometry,k=Ie.material,W=Ie.group;if(k.side===nn&&Le.layers.test(nt.layers)){let Q=k.side;k.side=fn,k.needsUpdate=!0,Rr(Le,it,nt,B,k,W),k.side=Q,k.needsUpdate=!0,ae=!0}}ae===!0&&(v.updateMultisampleRenderTarget(Rt),v.updateRenderTargetMipmap(Rt))}_.setRenderTarget(Gt),_.setClearColor(H,at),te!==void 0&&(nt.viewport=te),_.toneMapping=Xt}function On(w,q,it){let nt=q.isScene===!0?q.overrideMaterial:null;for(let X=0,Rt=w.length;X<Rt;X++){let Ot=w[X],Gt=Ot.object,Xt=Ot.geometry,te=nt===null?Ot.material:nt,ae=Ot.group;Gt.layers.test(it.layers)&&Rr(Gt,q,it,Xt,te,ae)}}function Rr(w,q,it,nt,X,Rt){w.onBeforeRender(_,q,it,nt,X,Rt),w.modelViewMatrix.multiplyMatrices(it.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(_,q,it,nt,w,Rt),X.transparent===!0&&X.side===nn&&X.forceSinglePass===!1?(X.side=fn,X.needsUpdate=!0,_.renderBufferDirect(it,q,nt,X,w,Rt),X.side=Bi,X.needsUpdate=!0,_.renderBufferDirect(it,q,nt,X,w,Rt),X.side=nn):_.renderBufferDirect(it,q,nt,X,w,Rt),w.onAfterRender(_,q,it,nt,X,Rt)}function Wn(w,q,it){q.isScene!==!0&&(q=yt);let nt=$.get(w),X=u.state.lights,Rt=u.state.shadowsArray,Ot=X.state.version,Gt=L.getParameters(w,X.state,Rt,q,it),Xt=L.getProgramCacheKey(Gt),te=nt.programs;nt.environment=w.isMeshStandardMaterial?q.environment:null,nt.fog=q.fog,nt.envMap=(w.isMeshStandardMaterial?E:g).get(w.envMap||nt.environment),nt.envMapRotation=nt.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,te===void 0&&(w.addEventListener("dispose",Qt),te=new Map,nt.programs=te);let ae=te.get(Xt);if(ae!==void 0){if(nt.currentProgram===ae&&nt.lightsStateVersion===Ot)return js(w,Gt),ae}else Gt.uniforms=L.getUniforms(w),w.onBeforeCompile(Gt,_),ae=L.acquireProgram(Gt,Xt),te.set(Xt,ae),nt.uniforms=Gt.uniforms;let Zt=nt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=K.uniform),js(w,Gt),nt.needsLights=fs(w),nt.lightsStateVersion=Ot,nt.needsLights&&(Zt.ambientLightColor.value=X.state.ambient,Zt.lightProbe.value=X.state.probe,Zt.directionalLights.value=X.state.directional,Zt.directionalLightShadows.value=X.state.directionalShadow,Zt.spotLights.value=X.state.spot,Zt.spotLightShadows.value=X.state.spotShadow,Zt.rectAreaLights.value=X.state.rectArea,Zt.ltc_1.value=X.state.rectAreaLTC1,Zt.ltc_2.value=X.state.rectAreaLTC2,Zt.pointLights.value=X.state.point,Zt.pointLightShadows.value=X.state.pointShadow,Zt.hemisphereLights.value=X.state.hemi,Zt.directionalShadowMap.value=X.state.directionalShadowMap,Zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Zt.spotShadowMap.value=X.state.spotShadowMap,Zt.spotLightMatrix.value=X.state.spotLightMatrix,Zt.spotLightMap.value=X.state.spotLightMap,Zt.pointShadowMap.value=X.state.pointShadowMap,Zt.pointShadowMatrix.value=X.state.pointShadowMatrix),nt.currentProgram=ae,nt.uniformsList=null,ae}function ti(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=Fs.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function js(w,q){let it=$.get(w);it.outputColorSpace=q.outputColorSpace,it.batching=q.batching,it.batchingColor=q.batchingColor,it.instancing=q.instancing,it.instancingColor=q.instancingColor,it.instancingMorph=q.instancingMorph,it.skinning=q.skinning,it.morphTargets=q.morphTargets,it.morphNormals=q.morphNormals,it.morphColors=q.morphColors,it.morphTargetsCount=q.morphTargetsCount,it.numClippingPlanes=q.numClippingPlanes,it.numIntersection=q.numClipIntersection,it.vertexAlphas=q.vertexAlphas,it.vertexTangents=q.vertexTangents,it.toneMapping=q.toneMapping}function Pr(w,q,it,nt,X){q.isScene!==!0&&(q=yt),v.resetTextureUnits();let Rt=q.fog,Ot=nt.isMeshStandardMaterial?q.environment:null,Gt=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Zs,Xt=(nt.isMeshStandardMaterial?E:g).get(nt.envMap||Ot),te=nt.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,ae=!!it.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Zt=!!it.morphAttributes.position,ye=!!it.morphAttributes.normal,Ie=!!it.morphAttributes.color,Le=zi;nt.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Le=_.toneMapping);let B=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,k=B!==void 0?B.length:0,W=$.get(nt),Q=u.state.lights;if(Mt===!0&&(Dt===!0||w!==b)){let be=w===b&&nt.id===S;K.setState(nt,w,be)}let rt=!1;nt.version===W.__version?(W.needsLights&&W.lightsStateVersion!==Q.state.version||W.outputColorSpace!==Gt||X.isBatchedMesh&&W.batching===!1||!X.isBatchedMesh&&W.batching===!0||X.isBatchedMesh&&W.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&W.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&W.instancing===!1||!X.isInstancedMesh&&W.instancing===!0||X.isSkinnedMesh&&W.skinning===!1||!X.isSkinnedMesh&&W.skinning===!0||X.isInstancedMesh&&W.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&W.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&W.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&W.instancingMorph===!1&&X.morphTexture!==null||W.envMap!==Xt||nt.fog===!0&&W.fog!==Rt||W.numClippingPlanes!==void 0&&(W.numClippingPlanes!==K.numPlanes||W.numIntersection!==K.numIntersection)||W.vertexAlphas!==te||W.vertexTangents!==ae||W.morphTargets!==Zt||W.morphNormals!==ye||W.morphColors!==Ie||W.toneMapping!==Le||W.morphTargetsCount!==k)&&(rt=!0):(rt=!0,W.__version=nt.version);let Ft=W.currentProgram;rt===!0&&(Ft=Wn(nt,q,X));let It=!1,Vt=!1,se=!1,$t=Ft.getUniforms(),ue=W.uniforms;if(J.useProgram(Ft.program)&&(It=!0,Vt=!0,se=!0),nt.id!==S&&(S=nt.id,Vt=!0),It||b!==w){J.buffers.depth.getReversed()?(Tt.copy(w.projectionMatrix),cd(Tt),hd(Tt),$t.setValue(P,"projectionMatrix",Tt)):$t.setValue(P,"projectionMatrix",w.projectionMatrix),$t.setValue(P,"viewMatrix",w.matrixWorldInverse);let Me=$t.map.cameraPosition;Me!==void 0&&Me.setValue(P,St.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&$t.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&$t.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Vt=!0,se=!0)}if(X.isSkinnedMesh){$t.setOptional(P,X,"bindMatrix"),$t.setOptional(P,X,"bindMatrixInverse");let be=X.skeleton;be&&(be.boneTexture===null&&be.computeBoneTexture(),$t.setValue(P,"boneTexture",be.boneTexture,v))}X.isBatchedMesh&&($t.setOptional(P,X,"batchingTexture"),$t.setValue(P,"batchingTexture",X._matricesTexture,v),$t.setOptional(P,X,"batchingIdTexture"),$t.setValue(P,"batchingIdTexture",X._indirectTexture,v),$t.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&$t.setValue(P,"batchingColorTexture",X._colorsTexture,v));let le=it.morphAttributes;if((le.position!==void 0||le.normal!==void 0||le.color!==void 0)&&mt.update(X,it,Ft),(Vt||W.receiveShadow!==X.receiveShadow)&&(W.receiveShadow=X.receiveShadow,$t.setValue(P,"receiveShadow",X.receiveShadow)),nt.isMeshGouraudMaterial&&nt.envMap!==null&&(ue.envMap.value=Xt,ue.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),nt.isMeshStandardMaterial&&nt.envMap===null&&q.environment!==null&&(ue.envMapIntensity.value=q.environmentIntensity),Vt&&($t.setValue(P,"toneMappingExposure",_.toneMappingExposure),W.needsLights&&Ir(ue,se),Rt&&nt.fog===!0&&z.refreshFogUniforms(ue,Rt),z.refreshMaterialUniforms(ue,nt,et,bt,u.state.transmissionRenderTarget[w.id]),Fs.upload(P,ti(W),ue,v)),nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Fs.upload(P,ti(W),ue,v),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&$t.setValue(P,"center",X.center),$t.setValue(P,"modelViewMatrix",X.modelViewMatrix),$t.setValue(P,"normalMatrix",X.normalMatrix),$t.setValue(P,"modelMatrix",X.matrixWorld),nt.isShaderMaterial||nt.isRawShaderMaterial){let be=nt.uniformsGroups;for(let Me=0,Se=be.length;Me<Se;Me++){let Ze=be[Me];F.update(Ze,Ft),F.bind(Ze,Ft)}}return Ft}function Ir(w,q){w.ambientLightColor.needsUpdate=q,w.lightProbe.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function fs(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,q,it){$.get(w.texture).__webglTexture=q,$.get(w.depthTexture).__webglTexture=it;let nt=$.get(w);nt.__hasExternalTextures=!0,nt.__autoAllocateDepthBuffer=it===void 0,nt.__autoAllocateDepthBuffer||xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),nt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,q){let it=$.get(w);it.__webglFramebuffer=q,it.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,it=0){U=w,R=q,I=it;let nt=!0,X=null,Rt=!1,Ot=!1;if(w){let Xt=$.get(w);if(Xt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(P.FRAMEBUFFER,null),nt=!1;else if(Xt.__webglFramebuffer===void 0)v.setupRenderTarget(w);else if(Xt.__hasExternalTextures)v.rebindTextures(w,$.get(w.texture).__webglTexture,$.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Zt=w.depthTexture;if(Xt.__boundDepthTexture!==Zt){if(Zt!==null&&$.has(Zt)&&(w.width!==Zt.image.width||w.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(w)}}let te=w.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ot=!0);let ae=$.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ae[q])?X=ae[q][it]:X=ae[q],Rt=!0):w.samples>0&&v.useMultisampledRTT(w)===!1?X=$.get(w).__webglMultisampledFramebuffer:Array.isArray(ae)?X=ae[it]:X=ae,D.copy(w.viewport),j.copy(w.scissor),V=w.scissorTest}else D.copy(vt).multiplyScalar(et).floor(),j.copy(Ut).multiplyScalar(et).floor(),V=Ht;if(J.bindFramebuffer(P.FRAMEBUFFER,X)&&nt&&J.drawBuffers(w,X),J.viewport(D),J.scissor(j),J.setScissorTest(V),Rt){let Xt=$.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+q,Xt.__webglTexture,it)}else if(Ot){let Xt=$.get(w.texture),te=q||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xt.__webglTexture,it||0,te)}S=-1},this.readRenderTargetPixels=function(w,q,it,nt,X,Rt,Ot){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=$.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Gt=Gt[Ot]),Gt){J.bindFramebuffer(P.FRAMEBUFFER,Gt);try{let Xt=w.texture,te=Xt.format,ae=Xt.type;if(!Nt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-nt&&it>=0&&it<=w.height-X&&P.readPixels(q,it,nt,X,At.convert(te),At.convert(ae),Rt)}finally{let Xt=U!==null?$.get(U).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(w,q,it,nt,X,Rt,Ot){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=$.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ot!==void 0&&(Gt=Gt[Ot]),Gt){let Xt=w.texture,te=Xt.format,ae=Xt.type;if(!Nt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=w.width-nt&&it>=0&&it<=w.height-X){J.bindFramebuffer(P.FRAMEBUFFER,Gt);let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,Rt.byteLength,P.STREAM_READ),P.readPixels(q,it,nt,X,At.convert(te),At.convert(ae),0);let ye=U!==null?$.get(U).__webglFramebuffer:null;J.bindFramebuffer(P.FRAMEBUFFER,ye);let Ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ld(P,Ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Rt),P.deleteBuffer(Zt),P.deleteSync(Ie),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,q=null,it=0){w.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,w=arguments[1]);let nt=Math.pow(2,-it),X=Math.floor(w.image.width*nt),Rt=Math.floor(w.image.height*nt),Ot=q!==null?q.x:0,Gt=q!==null?q.y:0;v.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,it,0,0,Ot,Gt,X,Rt),J.unbindTexture()},this.copyTextureToTexture=function(w,q,it=null,nt=null,X=0){w.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),nt=arguments[0]||null,w=arguments[1],q=arguments[2],X=arguments[3]||0,it=null);let Rt,Ot,Gt,Xt,te,ae,Zt,ye,Ie,Le=w.isCompressedTexture?w.mipmaps[X]:w.image;it!==null?(Rt=it.max.x-it.min.x,Ot=it.max.y-it.min.y,Gt=it.isBox3?it.max.z-it.min.z:1,Xt=it.min.x,te=it.min.y,ae=it.isBox3?it.min.z:0):(Rt=Le.width,Ot=Le.height,Gt=Le.depth||1,Xt=0,te=0,ae=0),nt!==null?(Zt=nt.x,ye=nt.y,Ie=nt.z):(Zt=0,ye=0,Ie=0);let B=At.convert(q.format),k=At.convert(q.type),W;q.isData3DTexture?(v.setTexture3D(q,0),W=P.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(v.setTexture2DArray(q,0),W=P.TEXTURE_2D_ARRAY):(v.setTexture2D(q,0),W=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,q.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,q.unpackAlignment);let Q=P.getParameter(P.UNPACK_ROW_LENGTH),rt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ft=P.getParameter(P.UNPACK_SKIP_PIXELS),It=P.getParameter(P.UNPACK_SKIP_ROWS),Vt=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Le.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Le.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Xt),P.pixelStorei(P.UNPACK_SKIP_ROWS,te),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ae);let se=w.isDataArrayTexture||w.isData3DTexture,$t=q.isDataArrayTexture||q.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let ue=$.get(w),le=$.get(q),be=$.get(ue.__renderTarget),Me=$.get(le.__renderTarget);J.bindFramebuffer(P.READ_FRAMEBUFFER,be.__webglFramebuffer),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Se=0;Se<Gt;Se++)se&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(w).__webglTexture,X,ae+Se),w.isDepthTexture?($t&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,$.get(q).__webglTexture,X,Ie+Se),P.blitFramebuffer(Xt,te,Rt,Ot,Zt,ye,Rt,Ot,P.DEPTH_BUFFER_BIT,P.NEAREST)):$t?P.copyTexSubImage3D(W,X,Zt,ye,Ie+Se,Xt,te,Rt,Ot):P.copyTexSubImage2D(W,X,Zt,ye,Ie+Se,Xt,te,Rt,Ot);J.bindFramebuffer(P.READ_FRAMEBUFFER,null),J.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else $t?w.isDataTexture||w.isData3DTexture?P.texSubImage3D(W,X,Zt,ye,Ie,Rt,Ot,Gt,B,k,Le.data):q.isCompressedArrayTexture?P.compressedTexSubImage3D(W,X,Zt,ye,Ie,Rt,Ot,Gt,B,Le.data):P.texSubImage3D(W,X,Zt,ye,Ie,Rt,Ot,Gt,B,k,Le):w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,X,Zt,ye,Rt,Ot,B,k,Le.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,X,Zt,ye,Le.width,Le.height,B,Le.data):P.texSubImage2D(P.TEXTURE_2D,X,Zt,ye,Rt,Ot,B,k,Le);P.pixelStorei(P.UNPACK_ROW_LENGTH,Q),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ft),P.pixelStorei(P.UNPACK_SKIP_ROWS,It),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Vt),X===0&&q.generateMipmaps&&P.generateMipmap(W),J.unbindTexture()},this.copyTextureToTexture3D=function(w,q,it=null,nt=null,X=0){return w.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),it=arguments[0]||null,nt=arguments[1]||null,w=arguments[2],q=arguments[3],X=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,q,it,nt,X)},this.initRenderTarget=function(w){$.get(w).__webglFramebuffer===void 0&&v.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?v.setTextureCube(w,0):w.isData3DTexture?v.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?v.setTexture2DArray(w,0):v.setTexture2D(w,0),J.unbindTexture()},this.resetState=function(){R=0,I=0,U=null,J.reset(),Kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}},Mi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pn,this.environmentIntensity=1,this.environmentRotation=new pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Zc=new Z,$c=new Ee,Jc=new Ee,r0=new Z,Kc=new he,Qr=new Z,ua=new ss,jc=new he,da=new rs,Xs=class extends ze{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jl,this.bindMatrix=new he,this.bindMatrixInverse=new he,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingBox.expandByPoint(Qr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ss),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Qr),this.boundingSphere.expandByPoint(Qr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(s),t.ray.intersectsSphere(ua)!==!1&&(jc.copy(s).invert(),da.copy(t.ray).applyMatrix4(jc),!(this.boundingBox!==null&&da.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,da)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ee,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Du?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;$c.fromBufferAttribute(s.attributes.skinIndex,t),Jc.fromBufferAttribute(s.attributes.skinWeight,t),Zc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=Jc.getComponent(r);if(o!==0){let a=$c.getComponent(r);Kc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(r0.copy(Zc).applyMatrix4(Kc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Mr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends an{constructor(t=null,e=1,n=1,s,r,o,a,l,c=sn,h=sn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Qc=new he,o0=new he,_o=class i{constructor(t=[],e=[]){this.uuid=hs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new he)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new he;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:o0;Qc.multiplyMatrices(a,e[r]),Qc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new bi(e,t,t,on,wn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Mr),this.bones.push(o),this.boneInverses.push(new he().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},qs=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xo=class extends an{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vo=class i extends ln{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new Z,f=new Z,p=[],x=[],y=[],m=[];for(let u=0;u<=n;u++){let T=[],M=u/n,_=0;u===0&&o===0?_=.5/e:u===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){let R=C/e;d.x=-t*Math.cos(s+R*r)*Math.sin(o+M*a),d.y=t*Math.cos(o+M*a),d.z=t*Math.sin(s+R*r)*Math.sin(o+M*a),x.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(R+_,1-M),T.push(c++)}h.push(T)}for(let u=0;u<n;u++)for(let T=0;T<e;T++){let M=h[u][T+1],_=h[u][T],C=h[u+1][T],R=h[u+1][T+1];(u!==0||o>0)&&p.push(M,_,R),(u!==n-1||l<Math.PI)&&p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new Je(x,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},br=class extends os{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gh,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},yo=class extends br{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return rn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};Ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case tc:r=t,a=2*e-n;break;case ec:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case tc:o=t,l=2*n-e;break;case ec:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,u=-f*m+2*f*y-f*x,T=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*x+1,M=(-1-p)*m+(1.5+p)*y+.5*x,_=p*m-p*y;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+T*o[c+C]+M*o[l+C]+_*o[d+C];return r}},pl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},ml=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case Ka:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return Ka;case this.InterpolantFactoryMethodSmooth:return zo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&a0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let x=0;x!==n;++x){let y=e[d+x];if(y!==e[f+x]||y!==e[p+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[d+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Ka;ls=class extends Jn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=oo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;gl=class extends Jn{};gl.prototype.ValueTypeName="color";_l=class extends Jn{};_l.prototype.ValueTypeName="number";xl=class extends Ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)_e.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Jn{InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;cs=class extends Jn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=oo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;vl=class extends Jn{};vl.prototype.ValueTypeName="vector";th={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],x=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},l0=new yl,Sr=class{constructor(t){this.manager=t!==void 0?t:l0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Sr.DEFAULT_MATERIAL_NAME="__DEFAULT";Ml=class extends Sr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=th.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;let a=_r("img");function l(){h(),th.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}},bo=class extends Sr{constructor(t){super(t)}load(t,e,n,s){let r=new an,o=new Ml(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},bl=class extends vn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fa=new he,eh=new Z,nh=new Z,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new jt(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new jt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),fa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(fa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wl=class extends Sl{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends bl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new wl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},wo=class extends ln{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Bl="\\[\\]\\.:\\/",c0=new RegExp("["+Bl+"]","g"),kl="[^"+Bl+"]",h0="[^"+Bl.replace("\\.","")+"]",u0=/((?:WC+[\/:])*)/.source.replace("WC",kl),d0=/(WCOD+)?/.source.replace("WCOD",h0),f0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kl),p0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kl),m0=new RegExp("^"+u0+d0+f0+p0+"$"),g0=["material","materials","bones","map"],Tl=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c0,"")}static parseTrackName(t){let e=m0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Tl;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];H0=new Float32Array(1),ih=new he,To=class{constructor(t,e,n=0,s=1/0){this.ray=new rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ih),this}intersectObject(t,e=!0,n=[]){return El(t,this,n,e),n.sort(sh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)El(t[s],this,n,e);return n.sort(sh),n}};wr=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(rn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Eo=class extends vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170")});function x0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function v0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function y0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Rh),this.state=Ne.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function M0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ne.DOLLY;break;case oi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}break;case oi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ne.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ne.PAN}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(Hl)}function b0(i){switch(this.state){case Ne.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ne.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ne.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function S0(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ne.NONE||(i.preventDefault(),this.dispatchEvent(Hl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Rh))}function w0(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function T0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Si.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ne.TOUCH_ROTATE;break;case Si.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ne.TOUCH_PAN;break;default:this.state=Ne.NONE}break;case 2:switch(this.touches.TWO){case Si.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ne.TOUCH_DOLLY_PAN;break;case Si.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ne.TOUCH_DOLLY_ROTATE;break;default:this.state=Ne.NONE}break;default:this.state=Ne.NONE}this.state!==Ne.NONE&&this.dispatchEvent(Hl)}function E0(i){switch(this._trackPointer(i),this.state){case Ne.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ne.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ne.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ne.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ne.NONE}}function A0(i){this.enabled!==!1&&i.preventDefault()}function C0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function R0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ah,Hl,Rh,Lo,Ch,_0,Qe,En,Ne,Vl,Do,Ph=kn(()=>{us();Ah={type:"change"},Hl={type:"start"},Rh={type:"end"},Lo=new rs,Ch=new Un,_0=Math.cos(70*xh.DEG2RAD),Qe=new Z,En=2*Math.PI,Ne={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Vl=1e-6,Do=class extends Eo{constructor(t,e=null){super(t,e),this.state=Ne.NONE,this.enabled=!0,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:Si.ROTATE,TWO:Si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new Z,this._lastQuaternion=new _e,this._lastTargetPosition=new Z,this._quat=new _e().setFromUnitVectors(t.up,new Z(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wr,this._sphericalDelta=new wr,this._scale=1,this._panOffset=new Z,this._rotateStart=new jt,this._rotateEnd=new jt,this._rotateDelta=new jt,this._panStart=new jt,this._panEnd=new jt,this._panDelta=new jt,this._dollyStart=new jt,this._dollyEnd=new jt,this._dollyDelta=new jt,this._dollyDirection=new Z,this._mouse=new jt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v0.bind(this),this._onPointerDown=x0.bind(this),this._onPointerUp=y0.bind(this),this._onContextMenu=A0.bind(this),this._onMouseWheel=S0.bind(this),this._onKeyDown=w0.bind(this),this._onTouchStart=T0.bind(this),this._onTouchMove=E0.bind(this),this._onMouseDown=M0.bind(this),this._onMouseMove=b0.bind(this),this._interceptControlDown=C0.bind(this),this._interceptControlUp=R0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ah),this.update(),this.state=Ne.NONE}update(t=null){let e=this.object.position;Qe.copy(e).sub(this.target),Qe.applyQuaternion(this._quat),this._spherical.setFromVector3(Qe),this.autoRotate&&this.state===Ne.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=En:n>Math.PI&&(n-=En),s<-Math.PI?s+=En:s>Math.PI&&(s-=En),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qe.setFromSpherical(this._spherical),Qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new Z(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new Z(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lo.origin.copy(this.object.position),Lo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lo.direction))<_0?this.object.lookAt(this.target):(Ch.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lo.intersectPlane(Ch,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Vl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Vl||this._lastTargetPosition.distanceToSquared(this.target)>Vl?(this.dispatchEvent(Ah),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?En/60*this.autoRotateSpeed*t:En/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Qe.setFromMatrixColumn(e,0),Qe.multiplyScalar(-t),this._panOffset.add(Qe)}_panUp(t,e){this.screenSpacePanning===!0?Qe.setFromMatrixColumn(e,1):(Qe.setFromMatrixColumn(e,0),Qe.crossVectors(this.object.up,Qe)),Qe.multiplyScalar(t),this._panOffset.add(Qe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qe.copy(s).sub(this.target);let r=Qe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(En*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-En*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(En*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-En*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(En*this._rotateDelta.x/e.clientHeight),this._rotateUp(En*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new jt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function P0(i,t,e,n,s){let{o:r,h:o,n:a,d:l,u:c}=i,h=(t-r[0])/o,d=(e-r[1])/o,f=(n-r[2])/o;if(h<0||d<0||f<0||h>=a[0]-1||d>=a[1]-1||f>=a[2]-1)return s[3]=1,!1;let p=h|0,x=d|0,y=f|0,m=a[0],u=m*a[1],T=p+x*m+y*u;h-=p,d-=x,f-=y;let M=l[T],_=l[T+1],C=l[T+m],R=l[T+m+1],I=l[T+u],U=l[T+u+1],S=l[T+u+m],b=l[T+u+m+1],D=M+(_-M)*h,j=C+(R-C)*h,V=I+(U-I)*h,H=S+(b-S)*h,at=D+(j-D)*d,tt=V+(H-V)*d;s[3]=(at+(tt-at)*f)*c,s[2]=tt-at,s[1]=(j-D)*(1-f)+(H-V)*f,s[0]=((_-M)*(1-d)+(R-C)*d)*(1-f)+((U-I)*(1-d)+(b-S)*d)*f;let bt=Math.hypot(s[0],s[1],s[2])||1;return s[0]/=bt,s[1]/=bt,s[2]/=bt,!0}function Lh({rest:i,G:t,K:e,lay:n,fields:s,caps:r,links:o}){let a=t*e,l=Float32Array.from(i),c=l.slice(),h=new Float32Array(a*3),d=new Float32Array(a*3),f=new Float32Array(a),p=new Float32Array(e),x=new Float32Array(e),y=new Float32Array(4),m=yt=>{for(let ot=0;ot<t;ot++)for(let lt=1;lt<e;lt++){let P=(ot*e+lt)*3,Et=0;for(let xt=0;xt<3;xt++)d[P+xt]=yt[P+xt]-yt[P-3+xt],Et+=d[P+xt]**2;f[ot*e+lt]=Math.sqrt(Et)}};m(i);let u={drag:2.2,air:1.1,rub:.01,bend:.02,grav:9.8,k0:.4,k1:.008,fric:.55,near:.35,skin:14,mates:.26,along:.18},T=()=>{for(let yt=0;yt<e;yt++){let ot=yt/(e-1);p[yt]=u.k1+(u.k0-u.k1)*Math.exp(-ot*7),x[yt]=Math.min(1,Math.max(0,1-(ot-.12)/.4))}};T();let M=new Float64Array(e*3+3),_=new Float64Array(e+1),C=new Float64Array(e+1),R=new Float64Array(e+1),I=new Float64Array(r.length*8),U={x:l,v:h,cfg:u,style:T,setRest:m,L:f,N:a,G:t,K:e,W:I,caps:r},S=(yt,ot,lt,P,Et)=>{let xt=lt,Nt=l[yt]-xt[9],J=l[yt+1]-xt[10],gt=l[yt+2]-xt[11],$=xt[0]*Nt+xt[1]*J+xt[2]*gt,v=xt[3]*Nt+xt[4]*J+xt[5]*gt,g=xt[6]*Nt+xt[7]*J+xt[8]*gt;!P0(P,$,v,g,y)||y[3]>=ot||at(yt,ot-y[3],xt[0]*y[0]+xt[3]*y[1]+xt[6]*y[2],xt[1]*y[0]+xt[4]*y[1]+xt[7]*y[2],xt[2]*y[0]+xt[5]*y[1]+xt[8]*y[2],lt,$,v,g)},b=null,D=null,j=new Uint8Array(a),V=new Float32Array(a*3),H=new Float32Array(a*3),at=(yt,ot,lt,P,Et,xt,Nt,J,gt)=>{l[yt]+=lt*ot,l[yt+1]+=P*ot,l[yt+2]+=Et*ot;let $=b[xt.k],v=xt[0]*Nt+xt[3]*J+xt[6]*gt+xt[9]-($[0]*Nt+$[3]*J+$[6]*gt+$[9]),g=xt[1]*Nt+xt[4]*J+xt[7]*gt+xt[10]-($[1]*Nt+$[4]*J+$[7]*gt+$[10]),E=xt[2]*Nt+xt[5]*J+xt[8]*gt+xt[11]-($[2]*Nt+$[5]*J+$[8]*gt+$[11]),N=l[yt]-c[yt]-v,Y=l[yt+1]-c[yt+1]-g,G=l[yt+2]-c[yt+2]-E,L=N*lt+Y*P+G*Et;N-=L*lt,Y-=L*P,G-=L*Et;let z=xt.k==="head"||xt.k==="neck",O=z?.02:Math.min(u.fric,6e-4/(Math.sqrt(N*N+Y*Y+G*G)+1e-6)+.12);z&&(j[yt/3]|=64),l[yt]-=N*O,l[yt+1]-=Y*O,l[yt+2]-=G*O,j[yt/3]++,V[yt]=lt,V[yt+1]=P,V[yt+2]=Et,H[yt]=v,H[yt+1]=g,H[yt+2]=E},tt={},bt=(yt,ot,lt,P)=>{for(let Et=0;Et<12;Et++)P[Et]=yt[Et]+(ot[Et]-yt[Et])*lt;for(let Et=0;Et<9;Et+=3){let xt=1/Math.hypot(P[Et],P[Et+1],P[Et+2]);P[Et]*=xt,P[Et+1]*=xt,P[Et+2]*=xt}return P},et=null;U.reset=(yt,ot)=>{if(et=null,ot){for(let P=0;P<a*3;P++)l[P]=ot[P]/5e4+(P%3===1?1.5:0);h.fill(0),wt.set(l),Pt=0,vt=Ut=null;return}let lt=yt.head;for(let P=0;P<a*3;P+=3){let Et=i[P],xt=i[P+1],Nt=i[P+2];for(let J=0;J<3;J++)l[P+J]=lt[J]*Et+lt[3+J]*xt+lt[6+J]*Nt+lt[9+J]}h.fill(0),wt.set(l),Pt=0,vt=Ut=null};let wt=l.slice(),Pt=0,vt=null,Ut=null,Ht=(yt,ot={})=>{for(let lt in yt)(ot[lt]??=new Float64Array(12)).set(yt[lt]),ot[lt].k=lt;return ot};U.step=(yt,ot,lt=2)=>{et||(et=Ht(ot));let P=Ht(et),Et={};for(let xt=1;xt<=lt;xt++){let Nt=Ht(P);for(let J in ot)bt(et[J],ot[J],xt/lt,Et[J]??=new Float64Array(12)),Et[J].k=J;qt(yt/lt,Nt,Et),Ht(Et,P)}Ht(ot,et)};let ut=1/120,Mt={},Dt={},Tt={},Wt=(yt,ot,lt,P,Et)=>{ot-=yt[9],lt-=yt[10],P-=yt[11],Et[0]=yt[0]*ot+yt[1]*lt+yt[2]*P,Et[1]=yt[3]*ot+yt[4]*lt+yt[5]*P,Et[2]=yt[6]*ot+yt[7]*lt+yt[8]*P},St=[0,0,0];U.advance=(yt,ot,lt)=>{(!et||!Ut)&&(et=Ht(ot),vt=Ht(ot),Ut=Ht(ot),wt.set(l));let P=Pt;Pt+=yt;let Et=Math.floor(Pt/ut);Et>5&&(Pt-=(Et-5)*ut,Et=5);for(let v=1;v<=Et;v++){let g=yt>0?Ih(1-(Pt-v*ut)/yt,0,1):1;wt.set(l),Ht(Ut,vt);for(let E in ot)bt(et[E],ot[E],g,Ut[E]);qt(ut,vt,Ut)}Pt-=Et*ut;let xt=Pt/ut;Ht(ot,et);for(let v of["head","chest"])bt(vt[v],Ut[v],xt,Tt[v]??=new Float64Array(12));let Nt=Tt.head,J=Tt.chest,gt=ot.head,$=ot.chest;for(let v=0;v<t;v++)for(let g=0;g<e;g++){let E=(v*e+g)*3,N=(v*e+g)*4;if(g<2){let st=i[E],ct=i[E+1],mt=i[E+2];for(let dt=0;dt<3;dt++)lt[N+dt]=gt[dt]*st+gt[3+dt]*ct+gt[6+dt]*mt+gt[9+dt];continue}let Y=wt[E]+(l[E]-wt[E])*xt,G=wt[E+1]+(l[E+1]-wt[E+1])*xt,L=wt[E+2]+(l[E+2]-wt[E+2])*xt,z=x[g],O=0,pt=0,K=0;if(z>0){Wt(Nt,Y,G,L,St);let[st,ct,mt]=St;O+=z*(gt[0]*st+gt[3]*ct+gt[6]*mt+gt[9]),pt+=z*(gt[1]*st+gt[4]*ct+gt[7]*mt+gt[10]),K+=z*(gt[2]*st+gt[5]*ct+gt[8]*mt+gt[11])}if(z<1){Wt(J,Y,G,L,St);let[st,ct,mt]=St,dt=1-z;O+=dt*($[0]*st+$[3]*ct+$[6]*mt+$[9]),pt+=dt*($[1]*st+$[4]*ct+$[7]*mt+$[10]),K+=dt*($[2]*st+$[5]*ct+$[8]*mt+$[11])}lt[N]=O,lt[N+1]=pt,lt[N+2]=K}};let qt=(yt,ot,lt)=>{b=ot,D=lt,j.fill(0);{let P=D.head,Et=D.hang,xt=Math.exp(-u.drag*yt),Nt=-u.grav*yt*yt;c.set(l);for(let $=0;$<r.length;$++){let v=r[$],g=D[v.bone],E=$*8;for(let N=0;N<3;N++)I[E+N]=g[N]*v.a[0]+g[3+N]*v.a[1]+g[6+N]*v.a[2]+g[9+N],I[E+3+N]=g[N]*v.d[0]+g[3+N]*v.d[1]+g[6+N]*v.d[2];I[E+6]=1/v.l2}for(let $=0;$<t;$++){let v=$*e*3;for(let g=0;g<2;g++){let E=v+g*3,N=i[E],Y=i[E+1],G=i[E+2];for(let L=0;L<3;L++)l[E+L]=P[L]*N+P[3+L]*Y+P[6+L]*G+P[9+L]}for(let g=2;g<e;g++){let E=v+g*3,N=yt*xt/(1+u.air*yt*Math.sqrt(h[E]*h[E]+h[E+1]*h[E+1]+h[E+2]*h[E+2]));l[E]+=h[E]*N,l[E+1]+=h[E+1]*N+Nt,l[E+2]+=h[E+2]*N,u.force&&u.force(l,E,g,$,yt)}for(let g=2;g<e;g++){let E=v+g*3,N=x[g],Y=d[E],G=d[E+1],L=d[E+2],z=1-N,O=p[g],pt=l[E-3]+N*(P[0]*Y+P[3]*G+P[6]*L)+z*(Et[0]*Y+Et[3]*G+Et[6]*L),K=l[E-2]+N*(P[1]*Y+P[4]*G+P[7]*L)+z*(Et[1]*Y+Et[4]*G+Et[7]*L),st=l[E-1]+N*(P[2]*Y+P[5]*G+P[8]*L)+z*(Et[2]*Y+Et[5]*G+Et[8]*L);l[E]+=(pt-l[E])*O,l[E+1]+=(K-l[E+1])*O,l[E+2]+=(st-l[E+2])*O}}if(o)for(let $=0;$<o.length;$+=2){let v=o[$]*e,g=o[$+1]*e;for(let E=3;E<e;E++){let N=(v+E)*3,Y=(g+E)*3,G=l[Y]-l[N],L=l[Y+1]-l[N+1],z=l[Y+2]-l[N+2],O=Math.sqrt(G*G+L*L+z*z)+1e-9,pt=o.d[($>>1)*e+E];if(!pt)continue;let K=O<pt*.75?O-pt*.75:O>pt*1.35+.004?O-pt*1.35-.004:0;if(K){let st=K/O*.5*u.near;l[N]+=G*st,l[N+1]+=L*st,l[N+2]+=z*st,l[Y]-=G*st,l[Y+1]-=L*st,l[Y+2]-=z*st}}}for(let $=0;$<t;$++){let v=$*e*3,g=n[$];for(let E=0;E<2;E++){for(let N=2;N<e;N++){let Y=v+N*3,G=l[Y]-l[Y-3],L=l[Y+1]-l[Y-2],z=l[Y+2]-l[Y-1],O=Math.sqrt(G*G+L*L+z*z)+1e-9,pt=N*3;M[pt]=G/O,M[pt+1]=L/O,M[pt+2]=z/O;let K=N>2?M[pt]*M[pt-3]+M[pt+1]*M[pt-2]+M[pt+2]*M[pt-1]:0,st=1/((N>2?2:1)-(N>2?K*K*_[N-1]:0)+1e-4);C[N]=K,_[N]=st,R[N]=(O-f[$*e+N]+(N>2?K*R[N-1]:0))*st}for(let N=e-2;N>=2;N--)R[N]+=_[N]*C[N+1]*R[N+1];for(let N=2;N<e;N++){let Y=v+N*3,G=N*3,L=-R[N],z=N<e-1?R[N+1]:0;l[Y]+=L*M[G]+(z?z*M[G+3]:0),l[Y+1]+=L*M[G+1]+(z?z*M[G+4]:0),l[Y+2]+=L*M[G+2]+(z?z*M[G+5]:0)}}for(let E=2;E<e;E++){let N=v+E*3;for(let Y of s)S(N,g+(Y.pad||0),D[Y.bone],Y.F,yt);for(let Y=0;Y<r.length;Y++){let G=Y*8,L=l[N]-I[G],z=l[N+1]-I[G+1],O=l[N+2]-I[G+2],pt=I[G+3],K=I[G+4],st=I[G+5],ct=Ih((L*pt+z*K+O*st)*I[G+6],0,1),mt=L-pt*ct,dt=z-K*ct,Yt=O-st*ct,At=r[Y],Kt=At.ra+(At.rb-At.ra)*ct+g,F=mt*mt+dt*dt+Yt*Yt;if(F>=Kt*Kt)continue;let _t=Math.sqrt(F)+1e-9,A=D[At.bone],ht=l[N]-A[9],Ct=l[N+1]-A[10],Lt=l[N+2]-A[11];at(N,Kt-_t,mt/_t,dt/_t,Yt/_t,A,A[0]*ht+A[1]*Ct+A[2]*Lt,A[3]*ht+A[4]*Ct+A[5]*Lt,A[6]*ht+A[7]*Ct+A[8]*Lt)}}}for(let $=0;$<a;$++)if((j[$]&63)>1){let v=$*3;for(let g=0;g<3;g++)l[v+g]=c[v+g]+H[v+g]+(l[v+g]-c[v+g]-H[v+g])*.3}for(let $=0;$<a*3;$++)h[$]=(l[$]-c[$])/yt;let J=Math.exp(-u.skin*yt),gt=Math.exp(-3*yt);for(let $=0;$<a;$++)if(j[$]){let v=j[$]&64?gt:J,g=$*3,E=H[g]/yt,N=H[g+1]/yt,Y=H[g+2]/yt,G=h[g]-E,L=h[g+1]-N,z=h[g+2]-Y,O=G*V[g]+L*V[g+1]+z*V[g+2];h[g]=E+(G-O*V[g])*v,h[g+1]=N+(L-O*V[g+1])*v,h[g+2]=Y+(z-O*V[g+2])*v}if(o)for(let $=0;$<o.length;$+=2){let v=o[$]*e*3,g=o[$+1]*e*3;for(let E=6;E<e*3;E+=3){let N=h[g+E]-h[v+E],Y=h[g+E+1]-h[v+E+1],G=h[g+E+2]-h[v+E+2],L=Math.sqrt(N*N+Y*Y+G*G)*u.mates,z=L>u.rub?u.mates*u.rub/L:u.mates;N*=z,Y*=z,G*=z,h[v+E]+=N,h[v+E+1]+=Y,h[v+E+2]+=G,h[g+E]-=N,h[g+E+1]-=Y,h[g+E+2]-=G}}for(let $=0;$<t;$++){let v=$*e*3;for(let g=e*3-6;g>=6;g-=3){let E=v+g,N=h[E+3]-h[E],Y=h[E+4]-h[E+1],G=h[E+5]-h[E+2],L=Math.sqrt(N*N+Y*Y+G*G)*u.along,z=L>u.bend?u.along*u.bend/L:u.along;N*=z,Y*=z,G*=z,h[E]+=N,h[E+1]+=Y,h[E+2]+=G,h[E+3]-=N,h[E+4]-=Y,h[E+5]-=G}for(let g=2;g<e;g++){let E=v+g*3,N=Math.sqrt(h[E]**2+h[E+1]**2+h[E+2]**2);if(N>6){let Y=6/N;h[E]*=Y,h[E+1]*=Y,h[E+2]*=Y}}}}};return U}var Ih,Er,Dh=kn(()=>{Ih=(i,t,e)=>i<t?t:i>e?e:i;Er=(i,t,e,n,s)=>{let r=[t[0]-i[0],t[1]-i[1],t[2]-i[2]];return{a:i,d:r,ra:e,rb:n,bone:s,l2:r[0]**2+r[1]**2+r[2]**2}}});function Uh(i,t){let e=Kn,n=(S={})=>new Fn(4,4,{type:e,depthBuffer:!1,...S}),s=n({count:3,samples:4,depthBuffer:!0});s.textures[2].type=Nn,s.depthTexture=new Ws(4,4,xi);let r=n(),o=n(),a=n(),l=new ln;l.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3)),l.setAttribute("uv",new Je([0,0,2,0,0,2],2));let c=new ze(l),h=new Mi;c.frustumCulled=!1,h.add(c);let d=new ki,f=(S,b)=>new Xe({uniforms:S,vertexShader:I0,fragmentShader:`varying vec2 vUv;uniform float near,far;float dist(float d){return near*far/(far-d*(far-near));}
`+b,depthTest:!1,depthWrite:!1,blending:Tn}),p={near:{value:t.near},far:{value:t.far}},x={value:new jt},y={value:1},m={value:1.5},u={value:0},T=f({...p,tI:{value:null},tD:{value:s.depthTexture},dir:{value:new jt},px:x,scale:y},`uniform sampler2D tI,tD;uniform vec2 dir,px;uniform float scale;
vec3 K(float x){vec3 a=vec3(.0011,.0007,.00045),b=vec3(.0036,.0017,.0009);return .62*exp(-x*x/(2.*a*a))+.38*exp(-x*x/(2.*b*b))*a/b*1.8;}
void main(){vec4 c=texture2D(tI,vUv);if(c.a<.004){gl_FragColor=vec4(0.);return;}float z=dist(texture2D(tD,vUv).r),R=.0085*scale/z;// reach in pixels
 vec3 s=vec3(0.),w=vec3(0.);for(int i=-5;i<=5;i++){float t=float(i)/5.,o=t*abs(t);vec2 u=vUv+dir*px*o*R;vec4 q=texture2D(tI,u);float dz=dist(texture2D(tD,u).r)-z;vec3 k=K(length(vec2(o*.0085,dz)))*(abs(t)+.09);s+=k*q.rgb;w+=k*q.a;}
 gl_FragColor=vec4(s/max(w,vec3(1e-4))*c.a,c.a);}`),M=f({tC:{value:s.textures[0]},tI:{value:null},tA:{value:s.textures[2]},tF:{value:s.textures[1]},...p,px:x,tD:{value:s.depthTexture}},`uniform sampler2D tC,tI,tA,tF,tD;uniform vec2 px;
vec3 wall(vec2 u){float a=px.y/px.x;vec2 q=(u-vec2(.5,.56))*vec2(1./a*px.y*0.+px.y/px.x,1.);float d=length(q);return mix(vec3(.118,.122,.128),vec3(.017,.018,.021),smoothstep(.0,.95,d));}
void main(){vec4 c=texture2D(tC,vUv),a=texture2D(tA,vUv);vec4 f=texture2D(tF,vUv);vec3 al=f.a>.003?min(vec3(1.),a.rgb/f.a):vec3(0.);if(f.a>.003){vec4 b=texture2D(tI,vUv);c.rgb+=al*al*mix(b.a>.02?b.rgb/b.a*f.a:f.rgb,f.rgb,vec3(.06,.16,.3));}c.rgb+=wall(vUv)*(1.-c.a);gl_FragColor=vec4(c.rgb,dist(texture2D(tD,vUv).r));}`),_=f({...p,tC:{value:a.texture},px:x,scale:y,focus:m,time:u},`uniform sampler2D tC;uniform vec2 px;uniform float scale,focus,time;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float coc(float z){return min(max(0.,abs(z-focus)-.075)/z*scale*.0105/max(focus,.8),.009/px.y);}
void main(){vec4 p=texture2D(tC,vUv);float z=p.a;vec3 c=p.rgb;bool bg=z>18.;float me=bg?0.:coc(z),far=max(me,.0014*scale/max(focus,.8));bool go=me>=.6;
 if(bg)for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*far*.75;if(texture2D(tC,vUv+o*px).a<18.)go=true;}
 if(go){float r0=h(gl_FragCoord.xy)*2.2,w=1.;for(int i=1;i<15;i++){float R=sqrt(float(i)/15.)*far,an=float(i)*2.39996+r0;vec4 q=texture2D(tC,vUv+vec2(cos(an),sin(an))*R*px);float cc=q.a>18.?me:min(coc(q.a),bg?far*.8:1e3);if(q.a>z+.01)cc=min(cc,me);float k=smoothstep(R-1.,R+.5,cc+.5);c+=q.rgb*k;w+=k;}c/=w;}
 vec2 q=vUv-.5;c*=1.-.42*dot(q,q);
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 float g=h(gl_FragCoord.xy+fract(time*7.13)*517.)+h(gl_FragCoord.yx+fract(time*3.7)*911.)-1.;gl_FragColor.rgb+=g*.017*(1.-.6*gl_FragColor.g);}`),C=0,R=new jt,I=new Z,U=(S,b)=>{c.material=S,i.setRenderTarget(b),i.render(h,d)};return{G:s,pass:U,blur:T,join:M,A:r,B:o,C:a,lens:_,focus:m,resize(){if(i.getDrawingBufferSize(R),s.width!==R.x||s.height!==R.y){for(let S of[s,a])S.setSize(R.x,R.y);for(let S of[r,o])S.setSize(R.x+1>>1,R.y+1>>1);x.value.set(1/R.x,1/R.y)}},render(S,b,D,j){this.resize(),t.updateMatrixWorld(),y.value=R.y/(2*Math.tan(t.fov*Math.PI/360)),I.copy(b).applyMatrix4(t.matrixWorldInverse),m.value=Math.max(.1,-I.z),j&&(I.copy(j).applyMatrix4(t.matrixWorldInverse),m.value=Math.max(.1,Math.min(m.value,-I.z-.05))),u.value=D||0,i.shadowMap.autoUpdate=!1,(!D||(C^=1))&&(i.shadowMap.needsUpdate=!0),i.setRenderTarget(s),i.clear(),i.render(S,t),T.uniforms.tI.value=s.textures[1],T.uniforms.dir.value.set(1,0),U(T,r),T.uniforms.tI.value=r.texture,T.uniforms.dir.value.set(0,1),U(T,o),M.uniforms.tI.value=o.texture,U(M,a),U(_,null)}}}function Nh(){let i=new Mi,t=(r,o,a,l,c,h,d)=>{let f=new ze(new Vi(a,l),new yi({color:new de(r).multiplyScalar(o),side:nn}));f.position.set(c,h,d),f.lookAt(0,0,0),i.add(f)},e=new vo(9,32,16),n=[],s=e.attributes.position;for(let r=0;r<s.count;r++){let o=s.getY(r)/9,a=.16+.2*Math.max(0,o)+.05*Math.max(0,-o);n.push(a*1,a*.99,a*.98)}return e.setAttribute("color",new Je(n,3)),i.add(new ze(e,new yi({vertexColors:!0,side:fn}))),t(16774376,17,2.6,3,2.7,3.1,4.2),t(15660031,3,2.4,4.2,-5.2,1.2,2.6),t(15134463,8,1.2,4,-4,2.2,-4),t(16769734,6,1.2,4,4.6,1.6,-3.6),t(10127996,.8,9,9,0,-4.5,1),i}var Ar,I0,Gl=kn(()=>{us();Ar="layout(location=1) out highp vec4 gIrr;layout(location=2) out highp vec4 gAlb;",I0="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}"});function Fh({bin:i,info:t,by:e,bones:n,meta:s,scene:r,key:o,lamps:a,r:l}){let c=J=>{let[gt,$,v]=t[J];return new{Float32Array,Int16Array,Uint16Array,Uint8Array,Int8Array}[gt](i,$,v)},{G:h,K:d,M:f}=t,p=J=>s.bones.find(gt=>gt.name===J).pos,x=c("rest"),y=(J,gt)=>J.map(($,v)=>$+gt[v]),m=[Er(y(p("Neck"),[0,-.02,.012]),y(p("Head"),[0,.03,.012]),.052,.05,"neck"),...["L","R"].flatMap(J=>[Er(p(J+"_UpperArm"),p(J+"_Forearm"),.067,.057,J+"u"),Er(p(J+"_Forearm"),p(J+"_Hand"),.056,.05,J+"f"),Er(p(J+"_Hand"),p(J+"_Finger2").map((gt,$)=>gt+(gt-p(J+"_Hand")[$])*.6),.044,.036,J+"h")])],u=c("links");u.d=new Float32Array(u.length/2*d);for(let J=0;J<u.length;J+=2)for(let gt=0;gt<d;gt++){let $=(u[J]*d+gt)*3,v=(u[J+1]*d+gt)*3,g=Math.hypot(x[$]-x[v],x[$+1]-x[v+1],x[$+2]-x[v+2]);u.d[(J>>1)*d+gt]=g>.05?0:g}let T=Lh({rest:x,G:h,K:d,lay:c("lay"),caps:m,links:u,fields:[{F:{d:c("fh"),...t.FH},bone:"head"},{F:{d:c("fc"),...t.FC},bone:"chest",pad:.003}]}),M={head:"Head",chest:"Spine2",neck:"Neck",Lu:"L_UpperArm",Lf:"L_Forearm",Ru:"R_UpperArm",Rf:"R_Forearm",Lh:"L_Hand",Rh:"R_Hand"},_={hang:new Float64Array(12)},C=new he,R=new pn,I=new _e,U=new he;for(let J in M)_[J]=new Float64Array(12);let S=()=>{for(let gt in M){let $=e[M[gt]],v=p(M[gt]);$.updateWorldMatrix(!0,!1),C.copy($.matrixWorld);let g=C.elements,E=_[gt];E[0]=g[0],E[1]=g[1],E[2]=g[2],E[3]=g[4],E[4]=g[5],E[5]=g[6],E[6]=g[8],E[7]=g[9],E[8]=g[10];for(let N=0;N<3;N++)E[9+N]=g[12+N]-(g[N]*v[0]+g[4+N]*v[1]+g[8+N]*v[2])}R.setFromRotationMatrix(C.extractRotation(e.Spine2.matrixWorld),"YXZ"),U.makeRotationY(R.y);let J=U.elements;return _.hang.set([J[0],J[1],J[2],J[4],J[5],J[6],J[8],J[9],J[10],0,0,0]),_},b=new Float32Array(h*d*4),D=new bi(b,d,h,on,wn);D.minFilter=D.magFilter=sn;let j=()=>{let J=T.x;for(let gt=0,$=0;gt<b.length;gt+=4,$+=3)b[gt]=J[$],b[gt+1]=J[$+1],b[gt+2]=J[$+2];D.needsUpdate=!0},V=(J,gt,$)=>{let v=new wo,g=[],E=[];for(let ct=0;ct<=gt;ct++)if(g.push(ct/gt,-1,0,ct/gt,1,0),ct<gt){let mt=ct*2;E.push(mt,mt+1,mt+2,mt+1,mt+3,mt+2)}v.setAttribute("position",new Je(g,3)),v.setIndex(E);let N=c("root"),Y=c("lock"),G=c("rnd"),L=c("lp"),z=new Float32Array(f*3),O=new Float32Array(f*2),pt=ct=>{let mt=Math.sin(ct*91.345)*47453.5;return mt-Math.floor(mt)},K=new Uint8Array(f*4),st=Uint32Array.from({length:f},(ct,mt)=>mt);$&&st.sort((ct,mt)=>N[mt*3+1]-N[ct*3+1]);for(let ct=0;ct<f;ct++){let mt=ct,dt=Y[st[ct]],Yt=st[ct];for(let At=0;At<4;At++)K[ct*4+At]=G[Yt*4+At];for(let At=0;At<3;At++)z[mt*3+At]=(N[Yt*3+At]-L[dt*3+At])/1e5;O[mt*2]=dt,O[mt*2+1]=pt(dt+3)}return v.setAttribute("aR",new qs(z,3)),v.setAttribute("aK",new qs(O,2)),v.setAttribute("aN",new qs(K,4,!0)),v.instanceCount=J,v},H={uQ:{value:1},uG:{value:D},uH:{value:new ce},uPx:{value:24e-5},uS:{value:null},uSM:{value:o.shadow.matrix},uSd:{value:new jt(1,0)},uWide:{value:1},uEye:{value:new Z},uC0:{value:new de(.038,.0205,.0125)},uC1:{value:new de(.142,.077,.041)},uL:{value:a.map(J=>J.position.clone().sub(J.target.position).normalize())},uC:{value:a.map(J=>J.color.clone().multiplyScalar(J.intensity))},uHead:{value:new Z}},at=t.locks,tt=21,bt=c("li"),et=c("lw"),wt=c("lp"),Pt=new Float32Array(at*3*4);for(let J=0;J<at;J++)for(let gt=0;gt<3;gt++)Pt[J*12+gt]=bt[J*3+gt],Pt[J*12+4+gt]=et[J*3+gt]/255,Pt[J*12+8+gt]=wt[J*3+gt]/1e5+(gt===1?1.68:0);let vt=new bi(Pt,3,at,on,wn);vt.minFilter=vt.magFilter=sn,vt.needsUpdate=!0,H.uLd={value:vt};let Ut=new Fn(tt,at,{count:3,type:l.extensions.has("EXT_color_buffer_float")?wn:Kn,minFilter:sn,magFilter:sn,depthBuffer:!1});H.uP={value:Ut.textures[0]},H.uT={value:Ut.textures[1]},H.uB={value:Ut.textures[2]};let Ht=(J,gt)=>{let $=c(J),v=new Uint8Array($.length);for(let E=0;E<v.length;E++)v[E]=$[E]+128;let g=new xr(v,...gt.n);return g.format=Ro,g.type=Nn,g.minFilter=g.magFilter=dn,g.unpackAlignment=1,g.needsUpdate=!0,g};H.uF0={value:Ht("fh",t.FH)},H.uF1={value:Ht("fc",t.FC)},H.uM0={value:new he},H.uM1={value:new he},H.uCa={value:m.map(()=>new Ee)},H.uCb={value:m.map(()=>new Ee)};let ut=J=>`vec3(${J.map(gt=>gt.toFixed(5)).join()})`,Mt=J=>`${ut(J.o)},${ut(J.n.map(gt=>gt*J.h))},${J.h.toFixed(5)}`,Dt=new ln;Dt.setAttribute("position",new Je([-1,-1,0,3,-1,0,-1,3,0],3));let Tt=new Mi,Wt=new ki,St=new ze(Dt,new Xe({glslVersion:si,depthTest:!1,depthWrite:!1,blending:Tn,uniforms:H,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`#include <packing>
uniform highp sampler2D uG,uLd;uniform sampler2D uS;uniform mat3 uH;uniform vec3 uHead;uniform mat4 uSM;uniform vec2 uSd;layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;
uniform highp sampler3D uF0,uF1;uniform mat4 uM0,uM1;uniform vec4 uCa[${m.length}],uCb[${m.length}];
float sd(highp sampler3D F,vec3 o,vec3 e,float h,vec3 p){vec3 u=(p-o+.5*h)/e;if(any(lessThan(u,vec3(.0)))||any(greaterThan(u,vec3(1.)-h/e)))return .06;return(textureLod(F,u,0.).r*255.-128.)*.0005;}
// push p out to at least m, and note the nearest surface: normal and distance
void out1(highp sampler3D F,vec3 o,vec3 e,float h,mat4 M,float m,inout vec3 p,inout vec4 best){mat3 R=mat3(M);vec3 q=(p-M[3].xyz)*R;float d=sd(F,o,e,h,q);if(d>.05)return;vec2 k=vec2(h*.7,0.);vec3 n=R*normalize(vec3(sd(F,o,e,h,q+k.xyy)-sd(F,o,e,h,q-k.xyy),sd(F,o,e,h,q+k.yxy)-sd(F,o,e,h,q-k.yxy),sd(F,o,e,h,q+k.yyx)-sd(F,o,e,h,q-k.yyx))+1e-6);
 float a=max(0.,m-d);p+=n*a;d+=a;if(d<best.w)best=vec4(n,d);}
float h1(float x){return fract(sin(x*91.345)*47453.5);}
float lit(vec3 p){if(uSd.y<.5)return 1.;vec4 q=uSM*vec4(p,1.);vec3 c=q.xyz/q.w;if(any(lessThan(c.xy,vec2(0.)))||any(greaterThan(c.xy,vec2(1.))))return 1.;float o=0.;vec2 e=vec2(2.2/1024.);for(int i=0;i<9;i++){vec2 k=vec2(float(i%3)-1.,float(i/3)-1.);float z=unpackRGBAToDepth(textureLod(uS,c.xy+k*e,0.));o+=exp(-max(0.,(c.z-z)*uSd.x-.0035)*75.);}return o/9.;}
void main(){int q=int(gl_FragCoord.y);vec3 g=texelFetch(uLd,ivec2(0,q),0).xyz,w=texelFetch(uLd,ivec2(1,q),0).xyz,L=texelFetch(uLd,ivec2(2,q),0).xyz;w/=w.x+w.y+w.z;
 #define gp(i,k) texelFetch(uG,ivec2(k,int(i+.5)),0).xyz
 #define mixG(k) (gp(g.x,k)*w.x+gp(g.y,k)*w.y+gp(g.z,k)*w.z)
 float s=floor(gl_FragCoord.x)/float(${tt-1}),f=s*float(${d-1});int k=int(min(f,float(${d-2})));float u=f-float(k);vec3 a=mixG(max(k-1,0)),b=mixG(k),c=mixG(k+1),d=mixG(min(k+2,${d-1}));
 vec3 p=.5*(2.*b+(c-a)*u+(2.*a-5.*b+4.*c-d)*u*u+(3.*b-a-3.*c+d)*u*u*u),t=normalize(.5*((c-a)+(4.*a-10.*b+8.*c-2.*d)*u+(9.*b-3.*a-9.*c+3.*d)*u*u));
 p+=(uH*L+uHead-mixG(0))*mix(1.,.72,s);float lk=float(q),w1=s*(7.+3.*h1(lk+1.))+h1(lk+2.)*6.28,am=smoothstep(.03,.35,s)*(.0018+.0026*s)*(.4+h1(lk+5.));vec3 e1=normalize(cross(t,vec3(.31,.22,.93))),e2=cross(t,e1);
 p+=am*(e1*sin(w1)+e2*cos(w1*.83));
 // loose waves that neighbouring locks share, starting below the temples
 {float an=atan(L.x,L.z+.01),c1=h1(lk+11.),ph=an*3.+sin(an*7.)*.8+c1*1.5,wf=14.+2.*sin(an*2.+1.)+2.*c1,wa=smoothstep(.12,.60,s)*(.0105+.0065*h1(lk+13.));vec3 b1=normalize(cross(t,vec3(L.x,0.,L.z)+1e-4)),b2=cross(t,b1);float q0=s*wf+ph;
  p+=wa*(b1*sin(q0)+b2*.55*cos(q0*.93+c1));t=normalize(t+wa*wf*2.1*(b1*cos(q0)-b2*.51*sin(q0*.93+c1)));}
 t=normalize(t+am*18.*(e1*cos(w1)-e2*sin(w1*.83)));vec4 bs=vec4(0.,1.,0.,1.);float m=.0045*smoothstep(.10,.22,s);
 out1(uF0,${Mt(t.FH)},uM0,m*.6,p,bs);
 for(int i=1;i<${m.length};i++){vec3 q=p-uCa[i].xyz;float h=clamp(dot(q,uCb[i].xyz)/dot(uCb[i].xyz,uCb[i].xyz),0.,1.);vec3 z=q-uCb[i].xyz*h;float l=length(z)+1e-5,D=l-uCa[i].w-uCb[i].w*h,a=max(0.,m-D);p+=z/l*a;D+=a;if(D<bs.w)bs=vec4(z/l,D);}
 if(s>.1)out1(uF1,${Mt(t.FC)},uM1,m,p,bs);o2=bs;
 o0=vec4(p,lit(p));o1=vec4(t,h1(lk+9.));}`}));St.frustumCulled=!1,Tt.add(St);let qt=`uniform highp sampler2D uP,uT,uB;uniform mat3 uH;uniform float uWide,uPx;uniform vec3 uHead;in vec3 aR;in vec4 aN;in vec2 aK;
void hairAt(float t,out vec3 p,out vec3 tg,out float s,out float sh,out float lc){float id=aN.x+aN.y*7.3,h3=aK.y;float len=.80+.20*sqrt(aN.z)-.19*h3*h3;if(aN.w<.002)len=.035+.10*aN.x*aN.x;else if(aN.w<.09)len*=.45+aN.x*.5;s=t*len;int q=int(aK.x+.5);
 float f=s*float(${tt-1});int k=int(min(f,float(${tt-2})));vec4 a=mix(texelFetch(uP,ivec2(k,q),0),texelFetch(uP,ivec2(k+1,q),0),f-float(k)),b=texelFetch(uT,ivec2(k,q),0),c=texelFetch(uT,ivec2(k+1,q),0);p=a.xyz;sh=a.w;vec3 p0=p;tg=normalize(mix(b.xyz,c.xyz,f-float(k)));lc=b.w;
 // hairs gather into the lock on the way down; toward the ends they separate a little, and a few stray
 p+=uH*aR*(1.-smoothstep(.02,.45,s)*(.62+.25*lc))*mix(1.,.8,s);
 vec3 e1=normalize(cross(tg,vec3(.31,.22,.93))),e2=cross(tg,e1);float w2=s*(17.+9.*aN.x)+id*20.,fr=(.0011+.0060*step(.94,aN.y)*aN.z*aN.z+.0030*s)*smoothstep(.02,.35,s)+(aN.w<.002?.0035*t*aN.z:0.);vec2 sc=sin(vec2(w2,w2+1.571));
 p+=(e1*sc.x+e2*sc.y)*fr;
 // this hair's own distance to the body, from its lock's; it lies on the surface instead of passing through
 {vec4 b0=texelFetch(uB,ivec2(k,q),0),b1=texelFetch(uB,ivec2(k+1,q),0);vec4 bn=mix(b0,b1,f-float(k));if(bn.w<.05){vec3 n=normalize(bn.xyz);p+=n*max(0.,(.0012+.0035*aN.z)*smoothstep(.10,.22,s)-bn.w-dot(p-p0,n));}}
 tg=normalize(tg+(e1*sc.y-e2*sc.x)*fr*42.);}`,yt=new Xe({glslVersion:si,side:nn,uniforms:H,vertexShader:`#include <common>
${qt}
uniform vec3 uL[4],uC[4],uC0,uC1;uniform float uQ;out vec3 vC;
void main(){if(fract(aN.y*5.17+aN.x*9.73+aN.z*3.31)>uQ){gl_Position=vec4(2.,2.,2.,1.);vC=vec3(0.);return;}vec3 p,tg;float s,sh,lk;hairAt(position.x,p,tg,s,sh,lk);float t=position.x;vec4 mv=viewMatrix*vec4(p,1.);float px=-mv.z*uPx;
 // hair rooted on the far side is mostly hidden by the head: draw a third of it, thicker
 float far=1.;{vec3 r0=texelFetch(uP,ivec2(0,int(aK.x+.5)),0).xyz-(uHead+vec3(0.,.075,-.005)),vd=cameraPosition-uHead-vec3(0.,.075,0.);if(dot(normalize(r0),normalize(vd))<-.12){if(fract(aN.y*7.31+aN.w*3.17)>.36){gl_Position=vec4(2.,2.,2.,1.);vC=vec3(0.);return;}far=1.7;}}
 // far away fewer hairs are drawn, each a little wider, so the mass stays the same
 float w=(.000088+.000045*aN.w)*(aN.w<.002?.55:1.)*uWide*(1.-.72*smoothstep(.72,1.,t))*(.75+.25*smoothstep(0.,.06,t));w=max(w,px*.42)*far;
 vec3 v=normalize(cameraPosition-p),ax=uHead+vec3(0.,.09,-.01);ax.y=min(ax.y,p.y);vec3 n=normalize(p-ax);n=normalize(n-tg*dot(n,tg)+1e-5);
 float id=aN.y;vec3 t1=normalize(tg+n*(-.06-.10*id)),t2=normalize(tg+n*(.10+.16*id));
 float mel=clamp(.05+.40*lk*lk+.42*aN.x*aN.x+.34*s,0.,1.);vec3 base=mix(uC0,uC1,mel)*mix(vec3(1.04,.98,.92),vec3(.95,1.,1.08),fract(aN.y*3.7+lk));base*=1.+.40*step(.84,fract(lk*7.3+aN.x*.22))*smoothstep(.05,.4,s);
 float deep=mix(.42,1.,smoothstep(0.,.10,s))*mix(.50,1.,aN.z)*(.78+.34*lk);vec3 d=vec3(0.),sp=vec3(0.);
 for(int i=0;i<4;i++){vec3 l=uL[i],h=normalize(l+v);float nl=dot(n,l),vis=smoothstep(-.55,.65,nl)*(i==0?sh:mix(.55,1.,sh));float tl=dot(tg,l),a=dot(t1,h),b=dot(t2,h),a2=max(0.,1.-a*a),b2=max(0.,1.-b*b),st=sqrt(max(0.,1.-tl*tl)),b8=b2*b2;b8*=b8;b8*=b8;
  d+=uC[i]*vis*mix(st,max(nl,0.),.45);sp+=uC[i]*vis*(vec3(.046,.043,.040)*pow(a2,70.)*(.65+.7*aN.w)+base*.85*b8*b8);
  // light coming through from behind
  float bt=max(0.,-dot(l,v));bt*=bt;sp+=uC[i]*sh*base*.35*bt*bt*st;}
 if(aN.w<.002)sp*=.15;vC=(base*(d*.318+mix(vec3(.10,.085,.075),vec3(.17,.172,.18),n.y*.5+.5)*mix(.55,1.,sh))+sp*.8)*deep;
 vec3 tv=(viewMatrix*vec4(tg,0.)).xyz,sd=normalize(cross(tv,normalize(mv.xyz)));mv.xyz+=sd*position.y*w;gl_Position=projectionMatrix*mv;}`,fragmentShader:`layout(location=0) out highp vec4 c0;in vec3 vC;${Ar}
void main(){c0=vec4(vC,1.);gIrr=vec4(0.);gAlb=vec4(0.,0.,0.,1.);}`}),ot=new ze(V(f,14,!0),yt);ot.frustumCulled=!1,ot.renderOrder=1,r.add(ot);let lt=new ze(V(f>>2,8),new yi({colorWrite:!1,depthWrite:!1}));lt.frustumCulled=!1,lt.castShadow=!0,lt.layers.set(0),r.add(lt),lt.customDepthMaterial=new Xe({glslVersion:si,side:nn,uniforms:H,vertexShader:`#include <common>
${qt}
void main(){vec3 p,tg;float s,sh,lk;hairAt(position.x,p,tg,s,sh,lk);vec4 mv=viewMatrix*vec4(p,1.);vec3 tv=(viewMatrix*vec4(tg,0.)).xyz;mv.xyz+=normalize(cross(tv,vec3(0.,0.,1.)))*position.y*.0006;gl_Position=projectionMatrix*mv;}`,fragmentShader:`#include <packing>
layout(location=0) out highp vec4 c0;void main(){c0=packDepthToRGBA(gl_FragCoord.z);}`}),lt.onBeforeShadow=()=>{lt.geometry.instanceCount=f>>2},lt.onBeforeRender=()=>{lt.geometry.instanceCount=0};let P=p("Head"),Et=new he,xt=0,Nt={budget:1,rt:Ut,caps:m,sim:T,px:b,mesh:ot,caster:lt,U:H,warm:!0,now:_,read:S,view(J,gt){{let g=l.getRenderTarget();H.uS.value=o.shadow.map?.texture??null;let E=o.shadow.camera;H.uSd.value.set(E.far-E.near,H.uS.value?1:0),l.setRenderTarget(Ut);let N=l.autoClear,Y=l.shadowMap.needsUpdate;l.autoClear=!1,l.shadowMap.needsUpdate=!1,l.render(Tt,Wt),l.autoClear=N,l.shadowMap.needsUpdate=Y,l.setRenderTarget(g)}let $=J.position.distanceTo(H.uEye.value.set(0,1.68,0));H.uPx.value=2*Math.tan(J.fov*Math.PI/360)/gt;let v=Math.min(1,Math.max(.3,Math.ceil(.8/$*16)/16))*Nt.budget;H.uQ.value=v,H.uWide.value=1/v**.9},update(J,gt){S(),Nt.warm&&(T.reset(_,c("start")),Nt.warm=!1),T.advance(J,_,b),D.needsUpdate=!0;let $=(g,E)=>g.set(E[0],E[3],E[6],E[9],E[1],E[4],E[7],E[10],E[2],E[5],E[8],E[11],0,0,0,1);$(H.uM0.value,_.head),$(H.uM1.value,_.chest),m.forEach((g,E)=>{let N=_[g.bone],Y=[0,1,2].map(L=>N[L]*g.a[0]+N[3+L]*g.a[1]+N[6+L]*g.a[2]+N[9+L]),G=[0,1,2].map(L=>N[L]*g.d[0]+N[3+L]*g.d[1]+N[6+L]*g.d[2]);H.uCa.value[E].set(...Y,g.ra),H.uCb.value[E].set(...G,g.rb-g.ra)});let v=Et.copy(e.Head.matrixWorld).elements;H.uH.value.setFromMatrix4(Et),H.uHead.value.set(v[12]-(v[0]*P[0]+v[4]*P[1]+v[8]*P[2]),v[13]-(v[1]*P[0]+v[5]*P[1]+v[9]*P[2]),v[14]-(v[2]*P[0]+v[6]*P[1]+v[10]*P[2]))}};return Nt}var Oh=kn(()=>{us();Dh();Gl()});function zh(i,t,e){return Math.max(t,Math.min(e,i))}var J0,K0,Bh=kn(()=>{J0=Math.PI/180,K0=180/Math.PI});function L0(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function D0(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=zh(i,-65504,65504),wi.floatView[0]=i;let t=wi.uint32View[0],e=t>>23&511;return wi.baseTable[e]+((t&8388607)>>wi.shiftTable[e])}function U0(i){let t=i>>10;return wi.uint32View[0]=wi.mantissaTable[wi.offsetTable[t]+(i&1023)]+wi.exponentTable[t],wi.floatView[0]}var wi,kh,Vh=kn(()=>{Bh();wi=L0();kh={toHalfFloat:D0,fromHalfFloat:U0}});function Wl(i,t,e){let n=new Float32Array(4096);for(let M=0;M<4096;M++)n[M]=i()*2-1;let s=(M,_)=>{let C=Math.floor(M),R=Math.floor(_),I=M-C,U=_-R,S=I*I*(3-2*I),b=U*U*(3-2*U),D=(j,V)=>n[(C+j)*57+(R+V)*131&4095];return(D(0,0)*(1-S)+D(1,0)*S)*(1-b)+(D(0,1)*(1-S)+D(1,1)*S)*b},r=new Float32Array(jn*jn*4),o=new Float32Array(jn*jn*4).fill(1.7),a=t[2]/jn,l=0,c=(M,_)=>.5+.5*n[M*313+_*77+4096*8&4095],h=(M,_,C,R)=>{let I=Math.floor(M),U=Jt(.3,.7,M-I);return C+(R-C)*(c(I,_)*(1-U)+c(I+1,_)*U)},d=(M,_,C,R,I,U)=>{let S=Math.max(0,(_-t[0])/a|0),b=Math.min(jn-1,(R-t[0])/a|0),D=Math.max(0,(C-t[1])/a|0),j=Math.min(jn-1,(I-t[1])/a|0);for(let V=D;V<=j;V++)for(let H=S;H<=b;H++){l=0;let at=U(t[0]+(H+.5)*a,t[1]+(V+.5)*a),tt=(V*jn+H)*4+M;at&&(r[tt]+=at,o[tt]=Math.min(o[tt],l))}},f=(M,_,C,R,I)=>{let U=Math.round(M),S=(M-U)*_,b=M-Math.floor(M),D=ai(.62+.75*s(R/48+U*9.7,U*3.1+I));return .5*(1-(2*b-1)**2)-1.05*D*ds(S,C)},p=(M,_)=>{let C=0;for(;C<M.length-2&&_>M[C+1][0];)C++;let R=M[C],I=M[C+1],U=ai((_-R[0])/(I[0]-R[0]));return R[1]+(I[1]-R[1])*U},x=M=>{let _=[],C=M[0][0],R=M[M.length-1][0];for(let I=C-40;I<=R+40;I+=4){let U=0,S=0;for(let b=-24;b<=24;b+=4){let D=Re(b,14);U+=p(M,I+b)*D,S+=D}_.push(U/S)}return I=>{let U=ai((I-C+40)/(R-C+80))*(_.length-1.001),S=U|0;return _[S]+(_[S+1]-_[S])*(U-S)}},y=(M,_,C)=>{let R=1e9,I=0;for(let U=0;U<M.length-1;U++){let[S,b]=M[U],D=M[U+1][0]-S,j=M[U+1][1]-b,V=ai(((_-S)*D+(C-b)*j)/(D*D+j*j)),H=Math.hypot(_-S-D*V,C-b-j*V);H<R&&(R=H,I=(U+V)/(M.length-1))}return[R,I]};if(e==="neck"){d(0,740,1070,1310,1450,(M,_)=>{let C=(M-1024)/270,R=_+44*C*C+16*s(M/120,_/110),I=(R-1130)/64;return l=h(I,3,.05,.5)+.3*C*C+.12*s(M/60,_/40),1.5*f(I,64,7,M,20)*Jt(1.02,.6,Math.abs(C))*Jt(1085,1130,_)*Jt(1445,1370,_)*(.7+.3*s(M/90,_/50+7))});for(let[M,_]of[[1,1],[2,-1]]){let C=U=>1024+_*(U-1024),R=[[1470,970],[1385,1115],[1285,1250],[1178,1385],[1092,1492]],I=[[1405,1180],[1330,1310],[1255,1430]];d(M,560,1e3,1490,1560,(U,S)=>{let b=C(U),[D,j]=y(R,b,S),[V,H]=y(I,b,S),at=0;l=.05+.35*j,D<110&&(at+=(3.4*Re(D,25)-1.1*Re(D-46,24))*Jt(.02,.55,j)*Jt(1.02,.86,j)*(.9+.2*s(j*9,3))),V<60&&(at+=1.3*Re(V,17)*Jt(0,.3,H)*Jt(1,.6,H));let tt=2048-b;if(tt>1090&&tt<1430&&S<1400){let bt=S-1010+(tt-1090)*.42+15*s(U/85,S/70),et=bt/50;l=ai(.02+.085*Math.max(0,et)+.1*c(Math.round(et),50+M)+.35*Math.abs((tt-1240)/170)**1.5+.1*s(U/50,S/50)),at+=1.55*f(et,50,6,(tt+S)*.8,40+M)*Jt(1090,1180,tt)*Jt(1430,1350,tt)*Jt(1030,1090,S)*Jt(1380,1270,S)}return at})}d(3,930,1120,1118,1540,(M,_)=>{let C=M-1024;return l=0,3*Re(C,24)*Re(_-1205,34)+1.5*(Re(C,26)-.6*Re(Math.abs(C)-46,16))*Jt(1230,1270,_)*Jt(1470,1420,_)+.22*Math.cos(_/17*Math.PI)*Re(C,18)*Jt(1250,1290,_)*Jt(1440,1390,_)-2*Re(C,34)*Re(_-1498,24)})}else{d(0,775,280,1273,482,(_,C)=>{let R=(_-1024)/235,I=C-4.5*Math.cos(R*4.6)+6.5*s(_/85,C/120)+1.8*s(_/22,C/60),U=(I-296)/31+.22*s(3.3,C/46);return l=h(U,5,.03,.42)+.24*Math.abs((Math.abs(_-1024)-80)/140)**2+.06*s(_/60,U*1.3),(1.12*f(U,31,4.4,_,1)-.22*ds(((U*2+.5)%1-.5)*15,2.2)*ai(s(_/30,Math.round(U*2)*2.1)))*Jt(1.04,.62,Math.abs(R)+.1*s(_/40,C/22))*Jt(286,318,C)*Jt(480,448,C)*(.78+.3*s(_/70+4,C/45))}),d(1,950,436,1100,572,(_,C)=>{let R=Jt(436,492,C)*Jt(556,512,C),I=_-(1006+1.4*s(2,C/40)+(C-490)*.05),U=_-(1042-1.2*s(5,C/40)-(C-490)*.07);return l=ai(.05+.22*Jt(1016,1034,_)+.14*Math.abs((C-508)/45)**2+.25*Jt(538,550,C)),1.5*R*(-.8*ds(I,6)-.66*ds(U,5.4)*Jt(452,492,C)+.75*Re(I+17,14)+.7*Re(U-17,14)+.55*Re(_-1024,11))+.8*Jt(962,995,_)*Jt(1088,1052,_)*(.5*Re(C-540,9)-ds(C-553-3*s(_/20,1),4)+.4*Re(C-564,8))}),d(2,700,500,1348,690,(_,C)=>{let R=Math.abs(_-1024),I=_<1024?0:50,U=R-192,S=C-579,b=0;if(U>6){let V=Math.hypot(U,S),H=Math.atan2(S,U)-V*.0016+.13*s(_/30+I,C/30),at=H/.31+.35;l=ai(h(at,60+I,.02,.3)+.55*Jt(22,88,V)+.1*s(_/20,C/20));let tt=Jt(14,34,V)*Jt(98,56,V)*Jt(1.05,.62,Math.abs(H));tt>0&&(b+=1.1*f(at,.31*V,Math.min(4,.09*V+.8),V*1.4,60+I)*tt)}let D=(R-144)/66,j=Jt(1.05,.6,Math.abs(D));if(j>0){let V=613+11*(1-D*D)+3*s(_/28,I),H=C-V;l=ai(.05+.3*Math.abs(D)+.3*Jt(5,14,H)),b+=j*(.95*Re(H+11,9)-.85*ds(H,4)+.4*Re(H-8,6)-.38*ds(H-17-3*D,3.4)*Jt(1,.3,Math.abs(D+.1)))}return b});let M=x([[676,76],[700,96],[726,115],[752,129],[784,139],[816,143],[850,140],[872,136]]);d(3,790,660,1258,930,(_,C)=>{let R=Math.abs(_-1024),I=_<1024?0:30,U=R-M(C)-4*s(C/34,I+1),S=Jt(672,706,C)*Jt(868,806,C)*(1+.18*s(C/40,I+8)),b=0;if(l=0,R>50){b+=S*(U>0?3.3*(1-Math.exp(-U*U/420))*Math.exp(-U/52)-.55*Re(U,11):-.55*Re(U,15));let j=R-(120+(C-826)*.16);b+=.9*Jt(822,840,C)*Jt(886,860,C)*(.6*Re(j-14,11)-.8*Re(j,8))}let D=C-(884-10*(1-((_-1024)/70)**2));return C>862&&R<90&&(l=.15),b+.95*Jt(80,45,Math.abs(_-1024))*(-Re(D,11)+.45*Re(D-24,15))})}let m=(M,_)=>{let C=new Uint16Array(M.length);for(let R=0;R<C.length;R++)C[R]=kh.toHalfFloat(M[R]);return{h:C,n:_}},u=jn/2,T=new Float32Array(u*u*4);for(let M=0;M<u;M++)for(let _=0;_<u;_++)for(let C=0;C<4;C++)T[(M*u+_)*4+C]=o[(M*2*jn+_*2)*4+C];return{shape:m(r,jn),when:m(T,u)}}function Hh(i,t,e){let n=i.attributes.position.array,s=i.attributes.uv.array,r=i.index.array,o=n.length/3,a=t.map(()=>null),l=new Float32Array(o),c=new Float32Array(o);for(let f=0;f<o;f++)l[f]=s[f*2]*2048,c[f]=(1-s[f*2+1])*2048;let h=[];for(let f=0;f<r.length;f+=3){let p=r[f];c[p]>200&&c[p]<960&&l[p]>690&&l[p]<1360&&h.push(f)}let d=f=>{let p=new Float32Array(o),x=new Float32Array(o);for(let u of h){let T=r[u],M=r[u+1],_=r[u+2],C=s[M*2]-s[T*2],R=s[M*2+1]-s[T*2+1],I=s[_*2]-s[T*2],U=s[_*2+1]-s[T*2+1],S=C*U-I*R;if(Math.abs(S)<1e-9)continue;let b=0,D=0;for(let H=0;H<3;H++){let at=((n[_*3+H]-n[T*3+H])*C-(n[M*3+H]-n[T*3+H])*I)/S,tt=((f[_*3+H]-f[T*3+H])*C-(f[M*3+H]-f[T*3+H])*I)/S;b+=at*tt,D+=at*at}let j=Math.abs(S),V=Math.max(-.6,Math.min(.6,b/(D||1)));for(let H of[T,M,_])p[H]+=V*j,x[H]+=j}for(let u=0;u<o;u++)x[u]&&(p[u]/=x[u]);let y=new Float32Array(o),m=new Float32Array(o);for(let u=0;u<8;u++){y.fill(0),m.fill(0);for(let T of h)for(let M=0;M<3;M++){let _=r[T+M],C=r[T+(M+1)%3];y[_]+=p[C],y[C]+=p[_],m[_]++,m[C]++}for(let T=0;T<o;T++)m[T]&&(p[T]=p[T]*.4+.6*y[T]/m[T])}return p};for(let f of["BrowInnerUp","BrowOuterUpLeft","BrowOuterUpRight","BrowDownLeft","BrowDownRight","EyeSquintLeft","EyeSquintRight","EyeBlinkLeft","EyeBlinkRight","MouthSmileLeft","MouthSmileRight","MouthUpperUpLeft","MouthUpperUpRight","MouthPressLeft","MouthPressRight","JawOpen"]){let p=/Right$/.test(f)?-1:1,x=f.replace(/Left|Right/,""),y=/^Brow/.test(x),m=y?d(i.morphAttributes.position[e[f]].array):null,u=new Float32Array(o*4);for(let T=0;T<o;T++){let M=l[T]-1024,_=c[T];if(_<230||_>950||Math.abs(M)>345)continue;let C=M*p,R=Math.abs(M),I=Jt(-14,14,C);if(y&&_<500){let U=x==="BrowInnerUp"?1.5*Re(R,95)*Jt(270,440,_):x==="BrowOuterUp"?1.35*Re(C-150,75)*Jt(285,440,_):-1.2*I*Jt(300,440,_);u[T*4]=(-m[T]*5.5+U)*Jt(505,470,_)}x==="BrowDown"&&(u[T*4+1]=1.5*Re(C-16,24)*Jt(430,520,_)*Jt(585,550,_)),x==="BrowInnerUp"&&(u[T*4+1]=-1.2*Re(M,50)*Jt(430,470,_)*Jt(585,550,_));{let U=C-196,S=Math.hypot(U,_-580),b=U>-6?Math.exp(-S/58):0,D=Re(C-144,64)*Re(_-618,26);x==="EyeSquint"&&(u[T*4+2]=1.9*b+1.5*D),x==="EyeBlink"&&(u[T*4+2]=.62*b*Jt(620,570,_)+.25*D),x==="MouthSmile"&&(u[T*4+2]=1.7*b*Jt(545,600,_)+1.2*D),x==="BrowDown"&&U>-6&&(u[T*4+2]=.8*b*Jt(590,555,_)),x==="BrowOuterUp"&&U>-6&&(u[T*4+2]=-.9*b*Jt(600,560,_))}if(_>655&&I>0){let U=Jt(690,820,_);x==="MouthSmile"&&(u[T*4+3]=I*(1.05+.65*U)*Jt(905,850,_)),x==="MouthUpperUp"&&(u[T*4+3]=I*(1.5-1.1*U)),x==="MouthPress"&&(u[T*4+3]=I*(.25*U+1.1*Jt(850,875,_)*Jt(100,60,R)))}x==="JawOpen"&&_>655&&(u[T*4+3]=.22*Jt(690,760,_)*Jt(850,800,_)-.5*Jt(855,880,_))}a[e[f]]=u}return a}var Ti,Js,jn,ai,Jt,Re,ds,Xl=kn(()=>{Vh();Ti=[696,270,656],Js=[554,1e3,940],jn=768,ai=i=>i<0?0:i>1?1:i,Jt=(i,t,e)=>(e=ai((e-i)/(t-i)),e*e*(3-2*e)),Re=(i,t)=>Math.exp(-i*i/(t*t)),ds=(i,t)=>Math.exp(-Math.pow(Math.abs(i)/t,1.25))});var Ks,Hi,xe,Uo,N0,F0,Ei,Cr,Gh,O0,ql,Wh=kn(()=>{Xl();Ks={pores:11,soft:1463558554,follicle:1692851840,grain:2126240572,knit:652385722,beard:652385722,veins:640086069,face:2027610502,neck:1282364063},Hi=11,xe=()=>(Hi=Hi*16807%2147483647,Hi/2147483647),Uo=(i,t,e,n)=>{let s=new Float32Array(i*i);t(s,i);let r=new Uint8Array(i*i*4),o=a=>(a+i)%i;for(let a=0;a<i;a++)for(let l=0;l<i;l++){let c=(a*i+l)*4,h=(s[a*i+o(l+1)]-s[a*i+o(l-1)])*e,d=(s[o(a+1)*i+l]-s[o(a-1)*i+l])*e;r[c]=127.5-h*127,r[c+1]=127.5-d*127,r[c+2]=255*Math.min(1,Math.max(0,s[a*i+l])),r[c+3]=n?n(l,a):255}return r},N0=(i,t,e,n,s,r,o,a,l)=>{let c=Math.ceil(Math.max(s,r)*2.4),h=Math.cos(o),d=Math.sin(o),f=Math.floor(e),p=Math.floor(n);for(let x=-c;x<=c;x++)for(let y=-c;y<=c;y++){let m=f+y+.5-e,u=p+x+.5-n,T=(m*h+u*d)/s,M=(-m*d+u*h)/r,_=T*T+M*M;i[(p+x+t)%t*t+(f+y+t)%t]+=a*(Math.exp(-_*1.25)-l*Math.exp(-(_-2.6)*(_-2.6)*.6))}},F0=()=>{let t=Float32Array.from({length:1024},()=>xe());return(e,n,s)=>{e*=s,n*=s;let r=Math.floor(e),o=Math.floor(n),a=e-r,l=n-o,c=a*a*(3-2*a),h=l*l*(3-2*l),d=(f,p)=>t[(o+p)%s*32+(r+f)%s];return(d(0,0)*(1-c)+d(1,0)*c)*(1-h)+(d(0,1)*(1-c)+d(1,1)*c)*h}},Cr=()=>{if(!Ei){let i=Hi;Hi=Ks.soft??Hi,Ei=F0(),Ks.soft&&(Hi=i)}return Ei},Gh=()=>Cr(),O0={pores:()=>Uo(512,(i,t)=>{i.fill(.75);let e=(n,s,r,o,a,l)=>{let c=Math.ceil(Math.max(r,o)*2),h=Math.cos(a),d=Math.sin(a);for(let f=-c;f<=c;f++)for(let p=-c;p<=c;p++){let x=(p*h+f*d)/r,y=(-p*d+f*h)/o;i[((s+f+t)%t|0)*t+((n+p+t)%t|0)]+=l*Math.exp(-(x*x+y*y))}};for(let n=0;n<900;n++)e(xe()*t|0,xe()*t|0,9+xe()*9,7+xe()*7,xe()*3.1,(xe()-.5)*.16);for(let n=0;n<2600;n++)e(xe()*t|0,xe()*t|0,1.6+xe()*1.5,2+xe()*2,xe()*3.1,-.12-.22*xe());for(let n=0;n<1500;n++)e(xe()*t|0,xe()*t|0,.9,5+xe()*7,xe()*3.1,-.07)},1.7),soft:()=>{Cr()},follicle:()=>(Cr(),Uo(512,(i,t)=>{i.fill(.8);let e=36,n=t/e;for(let s=0;s<e;s++)for(let r=0;r<e;r++){let o=xe();if(o<.12)continue;let a=1.45+1.35*o*o*o+xe()*.5;N0(i,t,(r+.5+(s&1?.25:-.25)+(xe()-.5)*.85)*n,(s+.5+(xe()-.5)*.85)*n,a,a*(1.05+xe()*.55),xe()*3.14,-.26-.36*o*o,.2)}},1.5,(i,t)=>255*(.6*Ei(i/512,t/512,9)+.4*Ei(i/512,t/512,23)))),grain:()=>(Cr(),Uo(512,(i,t)=>{let n=[];for(let r=0;r<1444;r++)n.push([xe(),xe(),xe()]);let s=t/38;for(let r=0;r<t;r++)for(let o=0;o<t;o++){let a=o/s+.5*(Ei(o/t,r/t,13)-.5)*2,l=r/s+.5*(Ei(r/t,o/t,13)-.5)*2,c=Math.floor(a),h=Math.floor(l),d=9,f=9,p=0;for(let y=-1;y<=1;y++)for(let m=-1;m<=1;m++){let u=n[(h+y+38)%38*38+(c+m+38)%38],T=c+m+.1+.8*u[0]-a,M=h+y+.1+.8*u[1]-l,_=Math.sqrt(T*T+M*M);_<d?(f=d,d=_,p=u[2]):_<f&&(f=_)}let x=Math.min(1,(f-d)/.42);i[r*t+o]=.42+.36*x*(2-x)*(.6+.4*p)+.1*Ei(o/t,r/t,29)}},1.5)),knit:()=>Uo(128,(i,t)=>{for(let e=0;e<t;e++)for(let n=0;n<t;n++){let s=n/16%1,r=(e/16+(s<.5?s:1-s)*.9)%1;i[e*t+n]=Math.pow(Math.abs(Math.sin(s*Math.PI*2)),.6)*(.45+.55*Math.pow(Math.sin(r*Math.PI),.7))}},1.1),beard:()=>{Cr();let i=1024,t=new Uint8Array(i*i*4).fill(0);for(let e=0;e<1900;e++){let n=xe()*i,s=xe()*i,r=-Math.PI/2+(Ei(n/i,s/i,5)-.5)*1.7+(xe()-.5)*.55,o=5+xe()*xe()*21,a=.7+xe()*.65,l=xe()<.2,c=.6+.4*xe(),h=(xe()-.5)*.012;for(let d=-3;d<=o;d+=.5){let f=r+h*d,p=n+Math.cos(f)*d,x=s+Math.sin(f)*d,y=a*(1-.55*Math.max(0,d/o)**2);for(let m=-4;m<=4;m++)for(let u=-4;u<=4;u++){let T=Math.hypot(Math.floor(p)+u+.5-p,Math.floor(x)+m+.5-x),M=Math.max(0,Math.min(1,y-T+.5))*c*255,_=((Math.floor(x)+m+i)%i*i+(Math.floor(p)+u+i)%i)*4+(l?1:0);M>t[_]&&(t[_]=M)}}for(let d=-9;d<=9;d++)for(let f=-9;f<=9;f++){let p=(((s+d|0)+i)%i*i+((n+f|0)+i)%i)*4+2,x=190*Math.exp(-(f*f+d*d)/22);x>t[p]&&(t[p]=x)}}return t},veins:()=>0,face:()=>Wl(xe,Ti),neck:()=>Wl(xe,Js,"neck")},ql=i=>(Ks[i]&&(Hi=Ks[i]),O0[i]())});function Xh(i){let t=new Uint8Array(i),e=new DataView(i).getUint32(0,!0),{n,L:s}=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),r=new ArrayBuffer(n),o=4+e;for(let[a,l,c,h,d]of s){let f=c/h;if(a==="b"||a==="B"){let T=new Uint8Array(r,l,c);for(let M=0;M<h;M++){let _=0;for(let C=0,R=M;C<f;C++,R+=h)_=_+t[o++]&255,T[R]=_}continue}let p=a==="s"?2:3,x=new{f:Float32Array,I:Uint32Array,s:Int16Array}[a](r,l,c),y=o+c,m=y+c,u=d?1/d:1;for(let T=0,M=0;T<h;T++){let _=0;for(let C=0,R=T;C<f;C++,R+=h,M++){let I=t[o+M]|t[y+M]<<8|(p===3?t[m+M]<<16:0);_+=I&1?-(I+1>>1):I>>1,x[R]=_*u}}o+=c*p}return r}var qh=kn(()=>{});function Yh({by:i,cam:t,meta:e,turn:n,aim:s,el:r,HANG:o,YL:a,PL:l}){let c=L=>me(...e.bones.find(z=>z.name===L).pos),h={},d={q:me(),t:me()},f=.34;for(let L of["Spine2","L_Clavicle","R_Clavicle","L_UpperArm","R_UpperArm","L_UpTwist","R_UpTwist","L_Forearm","R_Forearm","L_ForeTwist","R_ForeTwist","L_Hand","R_Hand"])h[L]={q:new _e,t:new _e};let p={x:0,y:0,z:0},x={x:0,y:0,z:0},y=new _e,m={},u=0,T=0;for(let[L,z]of[["L",1],["R",-1]]){let O={S:L,s:z,shZ:0,shY:0,auto:0,clav:c(L+"_Clavicle").sub(c("Spine2")),off:c(L+"_UpperArm").sub(c(L+"_Clavicle")),el:c(L+"_Forearm").sub(c(L+"_UpperArm")),hand:me(z*.215,-.3,.07)};O.B=new _e().setFromAxisAngle(me(0,0,1),-z*o),O.U0=O.el.clone().normalize().applyQuaternion(O.B),O.a=O.el.length(),O.ub=O.el.clone().normalize(),O.fb=c(L+"_Hand").sub(c(L+"_Forearm")).normalize(),O.hinge=O.ub.clone().cross(O.fb).normalize();let pt=c(L+"_Hand"),K=c(L+"_Finger1").sub(pt),st=c(L+"_Finger4").sub(pt);O.hd=c(L+"_Finger2").sub(pt).normalize(),O.palm=K.cross(st).normalize(),O.palm.x*z>0&&O.palm.negate(),O.fing=[];for(let ct=0;ct<5;ct++)for(let mt=0;mt<3;mt++){let dt=L+"_Finger"+ct+(mt||""),Yt=c(dt),At=mt<2?c(L+"_Finger"+ct+(mt+1)):Yt.clone().multiplyScalar(2).sub(c(L+"_Finger"+ct+"1")),Kt=At.sub(Yt).normalize();O.fing.push({b:i[dt],ax:Kt.cross(O.palm).normalize(),k:ct,j:mt,c:ct?[.16,.24,.15][mt]*(.75+.28*ct):[.02,.1,.12][mt]})}O.on=0,O.w=0,O.up=0,O.fwd=0,m[L]=O}let M=new _e,_=new _e,C=new _e,R=new _e,I=new _e,U={P:c("Pelvis").sub(c("Spine1")),S:c("Spine").sub(c("Spine1"))},S=new pn,b=L=>h[L.S+"_Clavicle"].t.setFromEuler(S.set(0,L.shY,L.s*(L.shZ+L.auto),"YXZ")),D=L=>L.off.clone().applyQuaternion(b(L)).add(L.clav),j=(L,z)=>{for(let O=0;O<3;O++){let pt=L.x*z;pt=Math.max(pt,.07-.62*li(.15,.8,L.z)),L.set(z*pt,Math.min(L.y,.72),Math.max(L.z,-.55)).normalize()}return L},V=(L,z)=>{let O=me();if(L.y<.12){let mt=.19+z,dt=.155+z,Yt=L.z-.035;if(Math.hypot(L.x/mt,Yt/dt)<1){let Kt=dt*Math.sqrt(1-(L.x/mt)**2);O.z=(Yt>-.09?Kt:-Kt)-Yt,L.y>.04&&(O.y+=.02)}}let pt=me(0,.36,.05),K=L.clone().sub(pt),st=K.length(),ct=.125+z;if(st<ct){let mt=Math.sqrt(ct*ct-K.x*K.x-K.y*K.y);O.z+=(K.z>-.05?mt:-mt)-K.z}return O},H=(L,z)=>{L.auto=.34*li(-.35,.72,z.y)},at=new _e,tt=new _e,bt=new _e,et=(L,z,O)=>Math.atan2(me().crossVectors(L,z).dot(O),L.dot(z)),wt=(L,z)=>L.addScaledVector(z,-L.dot(z)),Pt=(L,z,O,pt=L.fb)=>{let K=L.S,st=h[K+"_UpperArm"].t.setFromUnitVectors(L.U0,z),ct=L.hinge.clone().applyQuaternion(L.B).applyQuaternion(st),mt=me().crossVectors(z,O),dt=Math.asin(qe(mt.length()))*1;wt(ct,z).normalize(),wt(mt,z);let Yt=z.dot(O)<0?1:li(.12,.5,dt),At=mt.lengthSq()>1e-8?et(ct,mt.normalize(),z)*Yt:0;At*L.s>2.4&&(At-=L.s*Math.PI*2),At=qe(At,-1.45,1.45),L.th=At;let Kt=h[K+"_UpTwist"].t.setFromAxisAngle(L.ub,At),F=at.copy(st).multiply(L.B).multiply(Kt),_t=O.clone().applyQuaternion(tt.copy(F).invert()),A=h[K+"_Forearm"].t.setFromUnitVectors(pt,_t),ht=2*Math.acos(qe(Math.abs(A.w)));ht>2.3&&A.slerp(bt,1-2.3/ht),F.multiply(A);let Ct=L.fb.clone().applyQuaternion(F),Lt=D(L).addScaledVector(z,L.a).addScaledVector(Ct,L.hand.length()*.85),Qt=me(0,qe(Lt.y,-.3,.36),.02).sub(Lt).normalize();Qt.y-=.55*li(.3,.6,Math.abs(Lt.x)),wt(Qt,Ct);let Ce=wt(L.palm.clone().applyQuaternion(F),Ct).normalize(),Pe=Qt.length(),fe=Pe>.05?et(Ce,Qt.normalize(),Ct)*li(.05,.4,Pe):0;fe=qe(fe*.8,-1.15,1.15)*L.on,F.multiply(h[K+"_ForeTwist"].t.setFromAxisAngle(L.fb,fe));let Ve=me(0,-1,0).applyQuaternion(tt.copy(F).invert()),Ye=me().crossVectors(L.hd,Ve),yn=Ye.length();h[K+"_Hand"].t.identity(),yn>.001&&h[K+"_Hand"].t.setFromAxisAngle(Ye.divideScalar(yn),.42*yn*li(-.75,.2,Ct.y)*L.on),L.up=li(-.35,.9,z.y),L.fwd=li(.12,.5,Lt.z)},vt=(L,z,O)=>{let pt=O.length(),K=O.clone().normalize(),st=z.clone(),ct=me(),mt=me(),dt=()=>D(L).addScaledVector(mt,L.a).addScaledVector(ct,pt);for(let At=0;At<5;At++){let Kt=D(L),F=st.clone().sub(Kt),_t=qe(F.length(),Math.sqrt(L.a*L.a+pt*pt-2*L.a*pt*Math.cos(.62)),(L.a+pt)*.998);F.normalize();let A=li(-.05,.38,st.y),ht=me(L.s*(.5+.35*A),-.7,-.7+.85*A);ht.addScaledVector(F,-ht.dot(F)),ht.lengthSq()<1e-4&&ht.set(L.s,0,0),ht.normalize();let Ct=qe((L.a*L.a+_t*_t-pt*pt)/(2*L.a*_t),-1,1),Lt=Math.sqrt(1-Ct*Ct),Qt=me().crossVectors(F,ht),Ce=0,Pe=0;for(let ke=-8;ke<=8;ke++){let Gn=ke*.19,Ci=me().copy(F).multiplyScalar(Ct).addScaledVector(ht,Lt*Math.cos(Gn)).addScaledVector(Qt,Lt*Math.sin(Gn)).normalize(),Wi=j(Ci.clone(),L.s).distanceTo(Ci),On=Math.exp(-Wi*22-Gn*Gn*.9);Ce+=On,Pe+=On*Gn}let fe=Pe/Ce;mt.copy(F).multiplyScalar(Ct).addScaledVector(ht,Lt*Math.cos(fe)).addScaledVector(Qt,Lt*Math.sin(fe)).normalize(),j(mt,L.s),H(L,mt);let Ve=D(L).addScaledVector(mt,L.a);ct.copy(Kt).addScaledVector(F,_t).sub(Ve).normalize();let Ye=L.hand.length(),yn=V(Ve.clone().addScaledVector(ct,Ye*.92),.05),Ai=V(Ve.clone().addScaledVector(ct,Ye*.5),.045);if(Ai.lengthSq()>yn.lengthSq()&&yn.copy(Ai),yn.lengthSq()<1e-7&&At>1)break;st.copy(Ve).addScaledVector(ct,pt).addScaledVector(yn,1.15)}let Yt=dt();return Pt(L,mt,ct,K),Yt},Ut=(L,z)=>z.applyMatrix4(i[L].matrixWorld),Ht=(L,z,O,pt)=>me(z,O,pt).sub(c(L)),ut=()=>{let L=[{k:"head",name:"Head",r:.108,s:[Ut("Head",me(0,.06,.03)),Ut("Head",me(0,.12,0))],dot:Ut("Head",me(0,.1,.095))},{k:"head",name:"Neck",r:.062,s:[Ut("Neck",me(0,0,0)),Ut("Head",me())]},{k:"chest",name:"Chest",r:.125,s:[Ut("Spine2",Ht("Spine2",-.09,1.37,0)),Ut("Spine2",Ht("Spine2",.09,1.37,0))],dot:Ut("Spine2",Ht("Spine2",0,1.36,.13))},{k:"chest",name:"Chest",r:.13,s:[Ut("Spine2",Ht("Spine2",-.07,1.26,.01)),Ut("Spine2",Ht("Spine2",.07,1.26,.01))]},{k:"body",name:"Body",r:.14,s:[Ut("Spine1",Ht("Spine1",-.05,1.1,.01)),Ut("Spine1",Ht("Spine1",.05,.92,.01))],dot:Ut("Spine1",Ht("Spine1",0,1.05,.14))}];for(let z in m){let O=m[z],pt=Ut(z+"_UpperArm",me()),K=Ut(z+"_Forearm",me()),st=Ut(z+"_Forearm",O.hand.clone());L.push({k:"shoulder",name:"Shoulder",A:O,r:.078,s:[pt.clone().lerp(K,-.04),pt.clone().lerp(K,.04)],dot:pt.clone()},{k:"upper",name:"Upper arm",A:O,r:.056,s:[pt.clone().lerp(K,.35),K],dot:K.clone()},{k:"fore",name:"Forearm",A:O,r:.05,s:[K.clone().lerp(st,.12),st],dot:st.clone()})}return L},Mt=new To,Dt=new jt,Tt=(L,z)=>{let O=r.getBoundingClientRect();return Dt.set((L-O.left)/O.width*2-1,1-(z-O.top)/O.height*2),t.updateMatrixWorld(),Mt.setFromCamera(Dt,t),Mt.ray},Wt=(L,z)=>{let O=Tt(L,z),pt=me(),K=me(),st=null;for(let ct of ut()){let mt=Math.sqrt(Math.max(0,O.distanceSqToSegment(ct.s[0],ct.s[1],pt,K)));if(!(mt<=ct.r))continue;let dt=pt.distanceTo(O.origin)-Math.sqrt(ct.r*ct.r-mt*mt);(!st||dt<st.t)&&(st={...ct,t:dt,at:O.at(dt,me())})}return st},St=null,qt=new Un,yt=new _e,ot=L=>L.applyMatrix4(i.Spine2.matrixWorld.clone().invert()),lt=(L,z)=>{let O=Wt(L,z);if(!O)return!1;let pt=t.getWorldDirection(me());return qt.setFromNormalAndCoplanarPoint(pt,O.at),St={...O,x:L,y:z,from:O.at.clone(),base:{root:d.t.clone(),lean:{...p}}},O.A&&(O.A.on=1),O.k==="head"&&(u=1,St.piv=Ut("Head",me()).lerp(Ut("Neck",me()),.3),St.R0=new _e().setFromEuler(S.set(n.x,n.y,n.z,"YXZ")),i.Spine2.getWorldQuaternion(yt).multiply(y),St.v0=O.at.clone().sub(St.piv).applyQuaternion(yt.invert()).normalize()),O.k==="chest"&&(St.lev=O.at.clone().sub(Ut("Spine2",me())),St.q0=h.Spine2.t.clone().invert()),O.k==="fore"&&(St.g=O.at.clone().applyMatrix4(i[O.A.S+"_Forearm"].matrixWorld.clone().invert())),O.k==="upper"&&(St.g=O.at.clone().applyMatrix4(i[O.A.S+"_UpperArm"].matrixWorld.clone().invert())),O.k==="shoulder"&&(St.sh=[O.A.shZ,O.A.shY]),!0},P=()=>{let L=Tt(St.x,St.y).intersectPlane(qt,me());if(!L)return;let z=St.A,O=L.clone().sub(St.from);if(St.k==="head"){i.Spine2.getWorldQuaternion(yt).multiply(y);let pt=L.clone().sub(St.piv).applyQuaternion(yt.invert()).normalize(),K=new _e().setFromUnitVectors(St.v0,pt).multiply(St.R0);S.setFromQuaternion(K,"YXZ"),s(S.y,S.x),n.tz=qe(S.z,-f,f)}else if(St.k==="body")d.t.copy(St.base.root).add(O).set(qe(d.t.x,-.15,.15),qe(d.t.y,-.07,.05),qe(d.t.z,-.15,.15));else if(St.k==="chest"){let pt=St.base.lean;p.z=qe(pt.z-O.x/.42,-.28,.28),p.y=qe(pt.y+O.x*1.3,-.4,.4),p.x=qe(pt.x+O.z/.42-O.y/.5,-.2,.38),h.Spine2.t.setFromEuler(S.set(p.x,p.y,p.z,"YXZ"));let K=St.lev.clone().applyQuaternion(yt.copy(h.Spine2.t).multiply(St.q0)),st=St.base.root;d.t.x=qe(st.x+O.x-(K.x-St.lev.x),-.15,.15),d.t.z=qe(st.z+O.z-(K.z-St.lev.z),-.15,.15)}else{let pt=ot(L.clone());if(St.k==="shoulder"){let K=ot(St.from.clone()),st=pt.sub(K);z.shZ=qe(St.sh[0]+st.y/.15,-.12,.34),z.shY=qe(St.sh[1]-z.s*st.z/.15,-.28,.28),b(z)}else if(St.k==="upper"){let K=St.g.clone().applyQuaternion(z.B).normalize(),st=z.U0.clone();for(let ct=0;ct<2;ct++){let mt=new _e().setFromUnitVectors(K,pt.clone().sub(D(z)).normalize());st.copy(z.U0).applyQuaternion(mt),j(st,z.s),H(z,st)}if(b(z),z.held){let ct=z.fb.clone().applyQuaternion(h[z.S+"_Forearm"].t).applyQuaternion(h[z.S+"_UpTwist"].t).applyQuaternion(z.B).applyQuaternion(h[z.S+"_UpperArm"].t),mt=at.setFromUnitVectors(z.U0.clone().applyQuaternion(h[z.S+"_UpperArm"].t),st);Pt(z,st,ct.applyQuaternion(mt))}else{let ct=st.clone();ct.y-=.35+.3*li(-.6,.3,st.y),ct.z+=.38,Pt(z,st,ct.normalize())}}else{z.held=1;let K=vt(z,pt,St.g);for(let st=0;st<2;st++){let ct=Mt.ray,mt=K.applyMatrix4(i.Spine2.matrixWorld).sub(ct.origin).dot(ct.direction);K=vt(z,ot(ct.at(Math.max(.2,mt),me())),St.g)}b(z)}}},Et=["L","R"].map(L=>{let z=c(L+"_Thigh"),O=c(L+"_Calf"),pt=c(L+"_Foot");return{S:L,h:z.clone().sub(c("Pelvis")),t:O.clone().sub(z),c:pt.clone().sub(O),f:pt,a:O.distanceTo(z),b:pt.distanceTo(O)}}),xt=me(),Nt=new _e,J=new _e,gt=new _e,$=new _e,v=me(),g=me(),E=me(),N=()=>{Nt.copy(i.Spine1.quaternion).multiply(i.Pelvis.quaternion);let L=(O,pt)=>pt.copy(O.h).applyQuaternion(i.Pelvis.quaternion).add(i.Pelvis.position).applyQuaternion(i.Spine1.quaternion).add(i.Spine1.position),z=0;for(let O of Et){L(O,xt);let pt=(O.a+O.b)*.9995,K=xt.x-O.f.x,st=xt.z-O.f.z;z=Math.max(z,xt.y-O.f.y-Math.sqrt(Math.max(.01,pt*pt-K*K-st*st)))}i.Spine1.position.y-=z;for(let O of Et){L(O,xt),v.copy(O.f).sub(xt);let pt=Math.min(v.length(),O.a+O.b);v.normalize();let K=qe((O.a*O.a+pt*pt-O.b*O.b)/(2*O.a*pt),-1,1);E.set(O.f.x>0?.18:-.18,0,1).applyQuaternion(Nt),E.addScaledVector(v,-E.dot(v)).normalize(),g.copy(v).multiplyScalar(K).addScaledVector(E,Math.sqrt(1-K*K)).normalize(),J.copy(Nt).invert();let st=g.clone().applyQuaternion(J);i[O.S+"_Thigh"].quaternion.setFromUnitVectors(O.t.clone().normalize(),st),gt.copy(Nt).multiply(i[O.S+"_Thigh"].quaternion);let ct=v.clone().multiplyScalar(pt).addScaledVector(g,-O.a).normalize().applyQuaternion(J.copy(gt).invert());i[O.S+"_Calf"].quaternion.setFromUnitVectors(O.c.clone().normalize(),ct),gt.multiply(i[O.S+"_Calf"].quaternion),i[O.S+"_Foot"].quaternion.copy($.copy(gt).invert()),i[O.S+"_Toe0"].quaternion.identity()}},Y=["L","R"].flatMap(L=>[["Shoulder2","UpperArm"],["Elbow2","Forearm"],["Hip2","Thigh"],["Knee2","Calf"]].map(([z,O])=>[i[L+"_"+z],i[L+"_"+O]]));return{halves(){for(let[L,z]of Y)L.quaternion.identity().slerp(z.quaternion,.5)},off:U,bp:c,pz:h,root:d,arms:m,parts:ut,pick:Wt,down:lt,isPosed:()=>d.t.lengthSq()+d.q.lengthSq()>1e-6||Object.values(h).some(L=>Math.abs(L.t.w)<.99999||Math.abs(L.q.w)<.99999),get drag(){return St},move(L,z){St&&(St.x=L,St.y=z)},up(){St=null},reset(){St=null;for(let L of Object.values(h))L.t.identity();d.t.set(0,0,0),p.x=p.y=p.z=0;for(let L in m)Object.assign(m[L],{shZ:0,shY:0,auto:0,on:0,held:0,up:0,fwd:0});n.tz=0,u=0},apply(L,z,O){St&&P();let pt=1-Math.exp(-L*16),K=1-Math.exp(-L*6);for(let Kt in h)h[Kt].q.slerp(h[Kt].t,pt);d.q.lerp(d.t,pt),T+=(u-T)*K;let st=0,ct=0,mt=0;for(let Kt in m){let F=m[Kt];F.w+=(F.on-F.w)*K,st+=.05*F.fwd*(1-F.up)*F.on,ct-=F.s*(.1*F.fwd-.03*F.up)*F.on,mt+=F.s*.075*F.up*F.on}ct+=.14*n.y*u,mt+=.12*n.z*u,st+=.06*n.x*u,x.x+=(st-x.x)*K,x.y+=(ct-x.y)*K,x.z+=(mt-x.z)*K;let dt=d.q.z*.35,Yt=-d.q.x*.35;M.identity(),_.setFromEuler(S.set(x.x-dt*.8,x.y,x.z-Yt*.8,"YXZ")),C.copy(h.Spine2.q).multiply(_),R.identity().slerp(C,.45),tt.copy(R).invert();let At=I.copy(tt).multiply(C);i.Spine1.position.add(d.q),i.Spine1.quaternion.premultiply(R).premultiply(M),i.Spine2.quaternion.premultiply(At),i.Pelvis.quaternion.copy(tt),at.identity().slerp(tt,.5),i.Spine.quaternion.copy(at),i.Spine.position.copy(U.S).applyQuaternion(at),i.Pelvis.position.copy(U.P).sub(U.S).applyQuaternion(tt).add(i.Spine.position),N(),y.identity().slerp(at.copy(C).invert(),.5),i.Neck.quaternion.premultiply(y);for(let Kt of["L","R"]){let F=m[Kt],_t=h[Kt+"_Clavicle"].q;i[Kt+"_Clavicle"].quaternion.premultiply(_t),at.copy(C).invert(),R.identity().slerp(at,.8*(1-F.w)),i[Kt+"_UpperArm"].quaternion.premultiply(h[Kt+"_UpperArm"].q).premultiply(R).premultiply(yt.copy(_t).invert());for(let ht of["_UpTwist","_Forearm","_ForeTwist","_Hand"])i[Kt+ht].quaternion.copy(h[Kt+ht].q);let A=.035*O;for(let ht of F.fing)ht.b.quaternion.setFromAxisAngle(ht.ax,ht.c*(1-.3*F.w)+(ht.j<2?A*Math.sin(z*.37+ht.k*.9+F.s)*Math.sin(z*.21+F.s*2):0))}}}}var me,qe,li,Zh=kn(()=>{us();me=(i=0,t=0,e=0)=>new Z(i,t,e),qe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),li=(i,t,e)=>(e=qe((e-i)/(t-i)),e*e*(3-2*e))});async function Jh({D:i,by:t,cam:e,ctl:n,key:s,off:r,bp:o}){let a=await i.bin,l=typeof a=="string"?Uint8Array.from(atob(a),ot=>ot.charCodeAt(0)):a,c=await new Response(new Blob([l]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),h=i.frames,d=i.bones.length,f=new Float32Array(c,0,h*3),p=new Int16Array(c,h*12,h*d*4),x=i.bones.map(ot=>t[ot]),y=(h-1)/i.fps,m=new _e,u=new _e,T=new Z,M=new Z,_=r.P.clone().sub(r.S),C=i.beats,R=60/i.bpm,I=C.length,U=C.map((ot,lt)=>{let P=lt?C[lt]-C[lt-1]:C[1]-C[0],Et=lt<I-1?C[lt+1]-C[lt]:P;return 2*P*Et/(P+Et)}),S=ot=>{let lt=Math.max(0,ot/R),P=Math.min(I-2,Math.floor(lt)),Et=lt-P;if(lt>=I-1)return Math.min(y,C[I-1]+(lt-I+1)*U[I-1]);let xt=Et*Et,Nt=xt*Et;return(2*Nt-3*xt+1)*C[P]+(Nt-2*xt+Et)*U[P]+(3*xt-2*Nt)*C[P+1]+(Nt-xt)*U[P+1]},b=R*(I-1),D=null,j=null,V=null,H=null,at=0,tt,bt=()=>tt??=i.musicUrl?fetch(i.musicUrl).then(ot=>ot.arrayBuffer()).catch(ot=>{throw tt=null,ot}):Promise.resolve(Uint8Array.from(atob(i.music),ot=>ot.charCodeAt(0)).buffer),et=()=>{try{D??=new(window.AudioContext||window.webkitAudioContext),D.resume(),j??=bt().then(lt=>D.decodeAudioData(lt.slice(0)));let ot=vt.run;j.then(lt=>{if(!vt.on||vt.run!==ot||D.state!=="running"&&D.state!=="suspended")return;wt(0),H=D.createGain(),H.gain.value=.75,H.connect(D.destination),V=D.createBufferSource(),V.buffer=lt,V.connect(H);let P=Math.max(0,vt.m);at=D.currentTime+.02-P,V.start(D.currentTime+.02,i.first+P)}).catch(()=>{V=null})}catch{V=null}},wt=(ot=.5)=>{if(!V)return;let lt=V,P=H,Et=D.currentTime;V=null,P.gain.cancelScheduledValues(Et),P.gain.setValueAtTime(P.gain.value,Et),P.gain.linearRampToValueAtTime(0,Et+ot),lt.stop(Et+ot+.02)},Pt=()=>V&&D.state==="running"?D.currentTime-at-(D.outputLatency||D.baseLatency||0):null;document.addEventListener("visibilitychange",()=>{document.hidden&&vt.on&&vt.stop()});let vt={on:!1,w:0,t:0,m:0,run:0,len:y,heard:Pt,danceAt:S,endM:b},Ut="",Ht=new Z,ut=new Z,Mt=null,Dt=null,Tt=s.shadow.camera,Wt=[Tt.left,Tt.right,Tt.top,Tt.bottom,s.shadow.normalBias],St=!1,qt=ot=>{if(ot===St)return;St=ot;let lt=ot?[-1.05,1.05,.75,-1.75,.012]:Wt;[Tt.left,Tt.right,Tt.top,Tt.bottom,s.shadow.normalBias]=lt,Tt.updateProjectionMatrix()},yt=(ot,lt,P)=>{let Et=e.position.clone().sub(n.target);Dt={s:0,t0:n.target.clone(),t1:ot,d0:Et.length(),d1:lt,o0:Et.normalize(),o1:P}};return vt.start=()=>{if(vt.on)return;vt.on=!0,vt.t=0,vt.m=0,vt.run++,document.body.classList.add("dancing"),et(),ut.set(0,0,0),Mt||(Mt={t:n.target.clone(),o:e.position.clone().sub(n.target)});let ot=e.position.clone().sub(n.target);ot.y=Math.min(Math.max(ot.y,-.05*ot.length()),.3*ot.length()),yt(new Z(0,1,0),Math.max(5.4,4.1/Math.min(1,e.aspect)),ot.normalize())},vt.stop=ot=>{vt.on&&(vt.on=!1,document.body.classList.remove("dancing"),ot?V=null:wt(),Mt&&(yt(Mt.t,Mt.o.length(),Mt.o.clone().normalize()),Mt=null))},vt.key=ot=>{if(!(ot.ctrlKey||ot.altKey||ot.metaKey)){if(ot.key==="Escape"){vt.stop(),Ut="";return}ot.key.length===1&&(Ut=(Ut+ot.key.toLowerCase()).slice(-5),Ut==="dance"&&(Ut="",vt.start()))}},vt.preload=()=>bt().catch(()=>{}),vt.apply=(ot,lt)=>{if(!vt.on&&vt.w===0)return;vt.m+=ot;{let J=vt.on?Pt():null;if(J!==null){let gt=J-vt.m;vt.m=Math.max(0,Math.abs(gt)>.1?J:vt.m+gt*Math.min(1,ot*6))}}vt.t=S(vt.m),vt.on&&vt.m>=b+.05&&vt.stop(!0),vt.w=Math.min(1,Math.max(0,vt.w+(vt.on?ot/.55:-ot/.7))),qt(vt.w>0);let P=$h(vt.w),Et=Math.min(h-1.001,vt.t*i.fps),xt=Et|0,Nt=Et-xt;for(let J=0;J<d;J++){let gt=(xt*d+J)*4,$=gt+d*4;m.set(p[gt],p[gt+1],p[gt+2],p[gt+3]).normalize(),u.set(p[$],p[$+1],p[$+2],p[$+3]).normalize(),m.slerp(u,Nt),x[J].quaternion.slerp(m,P)}T.fromArray(f,xt*3).lerp(M.fromArray(f,xt*3+3),Nt),Ht.set(T.x*P,0,T.z*P),t.Spine1.position.lerp(T,P),t.Spine.position.copy(r.S).applyQuaternion(t.Spine.quaternion),t.Pelvis.position.copy(_).applyQuaternion(t.Pelvis.quaternion).add(t.Spine.position),t.Head.quaternion.multiply(m.setFromEuler(new pn(lt.x*.7*P,lt.y*.7*P,0,"YXZ")))},vt.camera=ot=>{if(Dt){Dt.s=Math.min(1,Dt.s+ot/1.3);let lt=$h(Dt.s),P=T.copy(Dt.o0).lerp(Dt.o1,lt).normalize();n.target.lerpVectors(Dt.t0,Dt.t1,lt),e.position.copy(n.target).addScaledVector(P,Dt.d0+(Dt.d1-Dt.d0)*lt),Dt.s>=1&&(Dt=null),ut.set(0,0,0)}else vt.on&&(T.copy(Ht).multiplyScalar(.75).sub(ut).multiplyScalar(1-Math.exp(-ot*2.5)),ut.add(T),n.target.add(T),e.position.add(T))},vt.busy=()=>!!Dt,vt.home=()=>{Mt=null,Dt=null},vt.mute=()=>wt(0),vt}function Kh(i,t){let e={f:{value:[0,1,2,3].map(()=>new Ee)},h:{value:new Z}},n=new ze(new Vi(4,4).rotateX(-Math.PI/2),new Xe({glslVersion:si,uniforms:e,transparent:!0,depthWrite:!1,blending:Al,blendSrc:Cl,blendDst:fr,vertexShader:"out vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`in vec3 w;uniform vec4 f[4];uniform vec3 h;layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;
float cap(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/max(dot(d,d),1e-6),0.,1.));}
void main(){float s=1.;for(int i=0;i<4;i+=2){float up=max(0.,min(f[i].y,f[i+1].y)),r=.05+up*.6,d=cap(w.xz,f[i].xz,f[i+1].xz);s*=1.-.72/(1.+up*14.)*exp(-d*d/(r*r));s*=1.-.28*exp(-d*d/.045);}
 float g=length(w.xz-h.xz);s*=1.-.32*exp(-g*g/.22);o0=vec4(0.,0.,0.,1.-s);o1=vec4(0.);o2=vec4(0.);}`}));n.frustumCulled=!1,n.renderOrder=5,i.add(n);let s=new Z;return()=>{["L_Foot","L_Toe0","R_Foot","R_Toe0"].forEach((r,o)=>{s.setFromMatrixPosition(t[r].matrixWorld),e.f.value[o].set(s.x,s.y-(o&1?.03:.1),s.z+(o&1,0),0)}),e.h.value.setFromMatrixPosition(t.Pelvis.matrixWorld),n.position.set(e.h.value.x,0,e.h.value.z)}}var $h,jh=kn(()=>{us();$h=i=>i*i*i*(10-15*i+6*i*i)});var k0=ru(()=>{us();Ph();Oh();Xl();Wh();qh();Zh();jh();Gl();var ve=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Hn=i=>document.querySelector(i),Qn=window.HEAD_DATA,z0=i=>Uint8Array.from(atob(i),t=>t.charCodeAt(0)),Gi=i=>performance.mark(i),Qh=async i=>(i=await i,new Response(new Blob([typeof i=="string"?z0(i):i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());async function B0(){Gi("start");let i=Qh(Qn.bin),t=Qh(Qn.hbin),e=Qn.meta,n=new go({antialias:!0,alpha:!0,premultipliedAlpha:!0});n.setPixelRatio(Math.min(devicePixelRatio,1.5)),n.toneMapping=Rl,n.toneMappingExposure=.95,n.shadowMap.enabled=!0,n.shadowMap.type=Ao,Hn("#stage").append(n.domElement);let s=new Mi;s.environment=new Gs(n).fromScene(Nh(),.015).texture,s.environmentIntensity=.34;let r=(B,k,W,Q,rt)=>{let Ft=new So(B,k);return Ft.position.set(W,Q,rt),Ft.target.position.set(0,1.62,0),s.add(Ft,Ft.target),Ft},o=r(16774118,2.15,.95,2.45,1.5),a=[o,r(15657704,.55,-1.6,1.7,1.1),r(15790584,1.2,-1.1,2.2,-1.5),r(16767416,.9,1.5,1.9,-1.2)];o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-.3,right:.3,top:.3,bottom:-.32,near:.5,far:3.2}),o.shadow.bias=-6e-4,o.shadow.normalBias=.004,o.shadow.radius=4;let l=new xn(24,1,.05,20),c=new Do(l,n.domElement);c.enableDamping=!0,c.dampingFactor=.07,c.enablePan=!1,c.mouseButtons={LEFT:null,MIDDLE:oi.DOLLY,RIGHT:oi.ROTATE},c.touches={ONE:null,TWO:Si.DOLLY_ROTATE},c.minPolarAngle=0,c.maxPolarAngle=Math.PI,c.minDistance=.42,c.maxDistance=9,c.rotateSpeed=.85;let h=()=>{let B=Math.max(1.12,.8/Math.min(l.aspect,1));c.target.set(0,1.645,.02),l.position.set(.2*B,1.665,.02+.98*B),c.update()},d=null,f=()=>{let B=innerWidth,k=innerHeight,W=Math.min(105,B*.13);d=W,l.setViewOffset(B,k,-W,0,B,k),l.updateProjectionMatrix()},p=()=>{let B=innerWidth,k=innerHeight;n.setSize(B,k),l.aspect=B/k,f()};addEventListener("resize",p),p(),h();let x=e.bones.map(B=>{let k=new Mr;return k.name=B.name,k}),y={};e.bones.forEach((B,k)=>{y[B.name]=x[k];let W=B.parent<0?[0,0,0]:e.bones[B.parent].pos;x[k].position.set(...B.pos.map((Q,rt)=>Q-W[rt])),B.parent<0?s.add(x[k]):x[B.parent].add(x[k])});for(let B of["L_Clavicle","R_Clavicle"]){let k=y[B];k.position.add(y.Neck.position),y.Spine2.add(k)}s.updateMatrixWorld(!0);let m=new _o(x),u=Uh(n,l),T=new bo,M=async(B,k)=>{let W;return typeof Qn.tex[B]=="string"?W=await T.loadAsync("data:image/jpeg;base64,"+Qn.tex[B]):(W=new an(await Qn.tex[B]),W.needsUpdate=!0),k&&(W.colorSpace=Sn),W.anisotropy=B==="hs"?1:4,W},[_,C,R,I,U]=await Promise.all([M("hc",1),M("hn"),M("hs"),M("bc",1),M("bn")]),S=B=>Qn.maps?Qn.maps[B].catch(()=>ql(B)):ql(B),b=(B,k,W)=>{let Q=new bi(B,k,k);return Q.wrapS=Q.wrapT=pr,Q.minFilter=ii,Q.magFilter=dn,Q.generateMipmaps=!0,Q.anisotropy=W,Q.needsUpdate=!0,Q},D=({h:B,n:k},W)=>{let Q=new bi(B,k,k,on,Kn);return Q.magFilter=dn,Q.minFilter=W?ii:dn,Q.generateMipmaps=W,Q.needsUpdate=!0,Q},j=Ks.veins,V=()=>(j=j*16807%2147483647,j/2147483647),H=Gh(),at=(()=>{let k=document.createElement("canvas");k.width=k.height=512;let W=k.getContext("2d");W.fillStyle="#000",W.fillRect(0,0,512,512),W.lineCap="round";let Q=512/7,rt=(It,Vt,se,$t,ue,le)=>{for(let be=0;be<ue;be++){let Me=It+Math.cos(se)*3,Se=Vt+Math.sin(se)*3,Ze=Math.hypot(Me-512/2,Se-512/2)/Q;if(Ze<1.16)return;W.strokeStyle="rgba(255,255,255,"+le*Math.min(1,Math.max(.2,(Ze-1.02)/.65))+")",W.lineWidth=$t*(1-.6*be/ue),W.beginPath(),W.moveTo(It,Vt),W.lineTo(Me,Se),W.stroke(),It=Me,Vt=Se;let zn=Math.atan2(512/2-Vt,512/2-It);se+=(V()-.5)*1.05+Math.sin(zn-se)*.07,V()<.055&&$t>.5&&rt(It,Vt,se+(V()<.5?-1:1)*(.4+V()*.5),$t*.62,ue*.55|0,le*.8)}};for(let It=0;It<44;It++){let Vt=It&1?0:Math.PI,se=Vt+(V()-.5)*1.7+(It%5?0:V()*6.3),$t=(1.85+V()*.75)*Q;rt(512/2+Math.cos(se)*$t,512/2+Math.sin(se)*$t,se+Math.PI+(V()-.5)*.5,.9+V()*V()*2,22+V()*34|0,.35+V()*.6)}let Ft=new xo(k);return Ft.anisotropy=4,Ft})(),[tt,bt,et,wt,Pt]=(await Promise.all(["pores","follicle","grain","knit","beard"].map(S))).map((B,k)=>b(B,[512,512,512,128,1024][k],k<3?1:4)),[vt,Ut]=(await Promise.all(["face","neck"].map(S))).map(B=>({shape:D(B.shape,!0),when:D(B.when,!1)}));Gi("maps");let Ht={uWr:{value:vt.shape},uWt:{value:vt.when},uNk:{value:Ut.shape},uNt:{value:Ut.when},uN:{value:new Ee},uVein:{value:at},uBeard:{value:Pt},uJaw:{value:0},uSpec:{value:R},uPore:{value:tt},uFol:{value:bt},uGrain:{value:et},uKnit:{value:wt},uLid:{value:new jt},uPupil:{value:0},uWide:{value:0},uBr:{value:0},uYaw:{value:new jt(0,1)}},ut=(B,k)=>(B.onBeforeCompile=W=>{Object.assign(W.uniforms,Ht),W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
${k?"uniform sampler2D uWr,uWt;attribute vec4 fold;varying vec4 vF;":"uniform float uBr;"}attribute vec2 ao;varying vec2 vAo;varying vec3 vW;varying vec3 vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vR=position;vR.y-=.0102*smoothstep(1.590,1.6187,position.y)*smoothstep(1.642,1.6187,position.y);vAo=ao;`+(k?`vF=fold;vec2 fq=(vec2(uv.x,1.-uv.y)*2048.-vec2(${Ti[0]}.,${Ti[1]}.))/${Ti[2]}.;if(fq.x>.002&&fq.x<.998&&fq.y>.002&&fq.y<.998){vec4 fa=smoothstep(vec4(0.),vec4(.8),fold-textureLod(uWt,fq,0.));transformed+=objectNormal*.001*clamp(dot(textureLod(uWr,fq,1.5),fa*vec4(.6,1.,.6,1.)),-1.5,3.);}`:"{float rb=smoothstep(1.02,1.24,position.y)*smoothstep(1.44,1.36,position.y)*smoothstep(.24,.14,abs(position.x));transformed+=vec3(objectNormal.x*.0022,0.,.0032*smoothstep(-.02,.08,position.z))*rb*uBr;}")).replace("#include <project_vertex>",`vW=transformed;
#include <project_vertex>`);let Q=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vAo;varying vec3 vW;varying vec3 vR;uniform float uJaw,uPupil,uWide;uniform vec2 uLid;uniform vec2 uYaw;uniform sampler2D uSpec,uPore,uFol,uGrain,uKnit,uBeard,uVein,uWr,uWt,uNk,uNt;uniform vec4 uN;varying vec4 vF;
// a fold starts once the squeeze passes its own limit: first a wide shallow dip, then narrower and deeper; a trace of the old ones always stays
vec4 give(vec4 c,vec4 t){return smoothstep(vec4(0.),vec4(.8),c-t);}
float lidH(vec2 p){float x=(p.x-1167.)/60.,d=p.y-(544.5+x*x*21.);return smoothstep(1.35,.75,abs(x))*(-.62*exp(-d*d/9.)+.62*exp(-(d+13.)*(d+13.)/95.)+.3*exp(-(d-6.)*(d-6.)/22.));}vec3 gW=vec3(0.);float gLid,gNs=0.,gOil=0.,gTg=0.,gTooth=0.;vec4 gPo,gGr;vec3 gFw=vec3(0.,0.,1.);float gBk=0.,gEar=0.;vec3 gSd=vec3(0.);float gScalp=0.;float gPz=0.,gFar=0.,gLip=0.;vec4 gLc=vec4(.5,.5,.75,1.);
float gEye,gMouth,gSkin,gCloth;
${Ar}`);k&&(Q=Q.replace("#include <map_fragment>",`vec2 mu=vMapUv;gPo=texture2D(uFol,vMapUv*17.);gGr=texture2D(uGrain,vMapUv*15.3+.37);vec2 dxu=dFdx(vMapUv),dyu=dFdy(vMapUv);gFar=clamp(.5*log2(max(dot(dxu,dxu),dot(dyu,dyu))*7.5e7)/3.5,0.,1.);
{vec2 ic=vec2(.2633,.0675);vec2 e=mu-ic;float er=length(e)/.0175;if(er<1.&&er>.001)mu=ic+e*pow(er,uPupil);}
{vec2 e=vec2(abs(vMapUv.x-.5)-.07,vMapUv.y-.7285);gLid=(vMapUv.x>.5?uLid.x:uLid.y)*smoothstep(1.5,.5,length(e/vec2(.036,.012)));}
vec4 tc=texture2D(map,mu);if(gLid>.01){vec3 soft=textureLod(map,vec2(vMapUv.x,.7345),5.).rgb;tc.rgb=mix(tc.rgb,mix(soft*1.12,tc.rgb,.22),gLid);}
{vec2 q=(vec2(vMapUv.x,1.-vMapUv.y)*2048.-vec2(${Ti[0]}.,${Ti[1]}.))/${Ti[2]}.;if(all(greaterThan(q,vec2(.002)))&&all(lessThan(q,vec2(.998)))){const float e=1./768.;vec4 a=give(vF,textureLod(uWt,q,0.));float am=max(max(a.r,a.g),max(a.b,a.a));if(am>.012){float l=2.1*(1.-smoothstep(.1,.85,am))*step(.11,am);
 float h=dot(textureLod(uWr,q,l),a),hx=dot(textureLod(uWr,q+vec2(e,0.),l),a),hy=dot(textureLod(uWr,q+vec2(0.,e),l),a);gW=vec3(h-hx,hy-h,clamp(-h*.6-.1,0.,.62));}
 vec2 lp=vec2(abs(vMapUv.x-.5)*2048.+1024.,(1.-vMapUv.y)*2048.);if(abs(lp.x-1167.)<82.&&abs(lp.y-550.)<44.){float o=1.-(vMapUv.x>.5?uLid.x:uLid.y),l0=lidH(lp),lx=lidH(lp+vec2(.85,0.)),ly=lidH(lp+vec2(0.,.85));gW+=vec3((l0-lx)*sign(vMapUv.x-.5),ly-l0,clamp(-l0,0.,1.)*.85)*o;float w=o*exp(-(lp.y-538.)*(lp.y-538.)/420.)*smoothstep(80.,50.,abs(lp.x-1167.));tc.rgb=mix(tc.rgb,vec3(dot(tc.rgb,vec3(.35,.55,.1)))*vec3(1.52,.83,.57),w*.55);}}
 vec2 nq=(vec2(vMapUv.x,1.-vMapUv.y)*2048.-vec2(${Js[0]}.,${Js[1]}.))/${Js[2]}.;if(nq.y>0.&&all(greaterThan(nq,vec2(.002)))&&all(lessThan(nq,vec2(.998)))&&vR.z>-.03){const float e=1./768.;vec4 a=give(uN,textureLod(uNt,nq,0.));float am=max(max(a.r,a.g),max(a.b,a.a));if(am>.012){float l=2.2*(1.-smoothstep(.1,.85,am));
 float h=dot(textureLod(uNk,nq,l),a),hx=dot(textureLod(uNk,nq+vec2(e,0.),l),a),hy=dot(textureLod(uNk,nq+vec2(0.,e),l),a);float ed=smoothstep(0.,.05,nq.y);gW+=vec3(h-hx,hy-h,clamp(-h*.42,0.,1.)*.75)*ed*.72;}}}
if(gLid>.01){float cr=texture2D(uPore,vec2(vMapUv.x*7.,vMapUv.y*52.)).b;tc.rgb*=mix(vec3(1.),mix(vec3(.80,.66,.64),vec3(1.05),smoothstep(.45,.85,cr)),gLid*.8);}
gW*=.42;{float l=dot(tc.rgb,vec3(.3,.59,.11));gScalp=smoothstep(.20,.10,l)*smoothstep(1.60,1.63,vR.y)*(1.-smoothstep(1.745,1.725,vR.y)*smoothstep(.045,.055,vR.z)*smoothstep(.078,.070,abs(vR.x)))*step(.42,vMapUv.y);tc.rgb=mix(tc.rgb,vec3(.030,.015,.009)*(.5+l*8.),gScalp*.85);}
diffuseColor*=tc;
gEye=step(vMapUv.y,.42)*step(vMapUv.x,.4)*step(1.664,vR.y);gMouth=step(vMapUv.y,.42)*step(vMapUv.x,.235)*(1.-gEye);gSkin=1.-max(gEye,gMouth);
if(gSkin>.5){float neck=smoothstep(1.6,1.54,vR.y+vR.z*.35);float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec4 po=gPo;{float jn=smoothstep(1.50,1.44,vR.y);diffuseColor.rgb=mix(mix(vec3(l),diffuseColor.rgb,mix(.96,.9,neck))*mix(vec3(1.02,1.,1.),vec3(1.02,1.01,1.01),neck),diffuseColor.rgb,jn);}{float m1=texture2D(uPore,vMapUv*2.3+.11).b-.75,m2=texture2D(uPore,vMapUv*.9+.4).b-.75;float ax=abs(vR.x);
 float nose=smoothstep(.03,.008,length(vec3(vR.x,vR.y-1.647,(vR.z-.135)*.6))),chk=smoothstep(.032,.008,length(vec2(ax-.045,vR.y-1.648)))*step(.03,vR.z),ear=smoothstep(.071,.079,ax)*smoothstep(1.72,1.70,vR.y)*smoothstep(1.625,1.645,vR.y)*(1.-smoothstep(.03,.045,vR.z));
 gEar=ear;gSd=(viewMatrix[0].xyz*uYaw.y-viewMatrix[2].xyz*uYaw.x)*sign(vR.x);
 float red=clamp(m1*2.2+m2*1.6,-.35,.5)+nose*.55+chk*.38+ear*.4;diffuseColor.rgb*=mix(vec3(1.),vec3(1.03,.94,.93),red);diffuseColor.rgb*=vec3(1.015,.972,1.045);
 float eb=smoothstep(.016,.006,length(vec2(ax-.03,(vR.y-1.674)*1.5)))*step(.05,vR.z);diffuseColor.rgb*=mix(vec3(1.),vec3(.93,.89,.93),eb*.35);
 gOil=clamp(nose*1.+smoothstep(.045,.015,ax)*smoothstep(1.70,1.72,vR.y)*smoothstep(1.765,1.745,vR.y)*.75+chk*.35,0.,1.);
 float brow=smoothstep(.055,.02,ax)*smoothstep(1.695,1.715,vR.y)*smoothstep(1.775,1.75,vR.y),chin=smoothstep(.034,.012,length(vec2(vR.x,vR.y-1.575)))*step(.05,vR.z);
 float nb=smoothstep(.024,.012,ax)*smoothstep(1.695,1.67,vR.y)*smoothstep(1.625,1.638,vR.y)*step(.09,vR.z);
 gPz=clamp(max(nb,nose)+chk*.85+brow*.45+chin*.55+.16,0.,1.)*(1.-gLid)*(1.-neck*.6);
 {vec2 l=vec2(abs(vMapUv.x-.5)*2048./95.,(1.-vMapUv.y)*2048.);if(l.x<1.05&&abs(l.y-835.)<52.){float up=829.-35.*(1.-pow(l.x,1.6))+7.*exp(-l.x*l.x*70.),dn=829.+48.*(1.-pow(l.x,2.4));gLip=smoothstep(up-2.,up+4.,l.y)*smoothstep(dn+3.,dn-5.,l.y)*smoothstep(1.03,.9,l.x);
  if(gLip>.01){vec2 k=vec2(15.,3.1);gLc=textureGrad(uGrain,vMapUv*k+.21,dxu*k,dyu*k);float seam=exp(-(l.y-828.)*(l.y-828.)/60.),low=smoothstep(826.,834.,l.y);
   diffuseColor.rgb*=mix(vec3(1.),vec3(1.,.93,.94)*(.86+.22*gLc.b)*(1.-.12*seam),gLip);gPz*=1.-gLip;}}}
 float pit=clamp((.76-po.b)*2.2,0.,1.)*gPz,gv=clamp((.74-gGr.b)*2.6,0.,1.);
 diffuseColor.rgb*=1.-pit*vec3(.15,.20,.21);diffuseColor.rgb*=1.025-gv*vec3(.06,.085,.09);
 float bl=po.a-.5;diffuseColor.rgb*=1.+bl*vec3(.05,-.10,-.12);}
diffuseColor.rgb*=1.-gW.z*vec3(.40,.46,.48);gBk=smoothstep(.062,.036,abs(vR.x))*smoothstep(.055,.085,vR.z)*smoothstep(1.74,1.71,vR.y)*.93;gFw=viewMatrix[0].xyz*uYaw.x+viewMatrix[2].xyz*uYaw.y;
{float ns=gNs=smoothstep(1.,.55,length(vec2(abs(vMapUv.x-.5)-.0142,vMapUv.y-.6458)/vec2(.0102,.0072)));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.065,.05),ns*.8);}{float L=dot(diffuseColor.rgb,vec3(.35,.55,.1)),ax=abs(vR.x);
 float tp=smoothstep(.046,.062,ax)*smoothstep(1.685,1.705,vR.y)*smoothstep(1.785,1.76,vR.y)*0.;
 float ey=smoothstep(1.,.45,length(vec2(ax-.036,(vR.y-1.682)*1.25)/.04))*step(.03,vR.z)*.12*(1.-gLid*.6);
 diffuseColor.rgb=mix(diffuseColor.rgb,L*vec3(1.42,.85,.68),max(tp,ey));}{float mxc=max(diffuseColor.r,.001),ex=smoothstep(.66,.86,1.-diffuseColor.b/mxc)*0.;float L=dot(diffuseColor.rgb,vec3(.35,.55,.1));diffuseColor.rgb=mix(diffuseColor.rgb,L*vec3(1.55,.80,.62),ex*.7);}float sc=0.;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1)))*vec3(1.06,.99,.93),sc);}

if(gEye>.5){vec2 ie=vMapUv-vec2(.2633,.0675);float ir=length(ie)/.0175,an=atan(ie.y,ie.x);
 // the photo only shows a sliver of eye white between painted lids, so the rest of the ball gets its own
 vec2 vq=(ie/.0175)/7.;vq.x*=vR.x<0.?-1.:1.;float vein=texture2D(uVein,vq+.5).r,deep=textureLod(uVein,vq*.8+.53,3.2).r,mott=texture2D(uPore,vq*.9+.2).b;
 vec3 wh=mix(vec3(.68,.655,.635),vec3(.64,.50,.44),smoothstep(1.3,2.8,ir)*.6);wh*=.93+.12*mott;wh=mix(wh,vec3(.56,.30,.25),deep*.35);wh=mix(wh,vec3(.47,.10,.075),vein*.62);
 diffuseColor.rgb=mix(diffuseColor.rgb,wh,smoothstep(.98,1.14,ir));diffuseColor.rgb*=mix(vec3(.66,.66,.68),vec3(.92,.92,.93),smoothstep(.98,1.14,ir));float iz=smoothstep(1.02,.86,ir)*smoothstep(.36,.5,ir);diffuseColor.rgb*=1.+iz*(.5+.6*smoothstep(-.6,.8,sin(an+2.4)));float ey=vR.y-1.69;diffuseColor.rgb*=mix(vec3(1.),vec3(.52,.46,.44),smoothstep(-.0005,.0062,ey)*.9)*mix(vec3(1.),vec3(.66,.52,.48),smoothstep(-.0025,-.0065,ey));}
if(gSkin>.5&&!gl_FrontFacing&&vR.y>1.57&&vR.y<1.66&&vR.z>.06)diffuseColor.rgb=vec3(.085,.02,.018);
if(gMouth>.5){float lum=dot(diffuseColor.rgb,vec3(.333)),sat=(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b)))/max(lum,.001);
 vec2 pm=vec2(vMapUv.x,1.-vMapUv.y)*2048.;float tooth=smoothstep(1.1,.45,sat)*smoothstep(.06,.2,lum);
 // enamel: glassy and cooler at the biting edge, warmer towards the gum and on the teeth further back, each tooth slightly its own shade
 bool upr=pm.x>150.;float gm=clamp(upr?(pm.x-248.)/24.:(46.-pm.x)/26.,0.,1.),side=abs(pm.y-1672.)/120.,own=texture2D(uPore,vec2(floor(pm.y/19.)*.137,.31)).b-.75;
 vec3 en=mix(vec3(.63,.62,.585),vec3(.72,.665,.55),smoothstep(.0,.42,gm));en=mix(en,vec3(.64,.54,.39),smoothstep(.6,1.,gm)*.55+side*.4);en*=1.+own*.55;en*=.93+.14*texture2D(uPore,vMapUv*vec2(9.,70.)).b;
 vec3 gum=mix(diffuseColor.rgb*1.5,vec3(.36,.135,.125)*(.55+lum*3.),.65*smoothstep(1525.,1560.,pm.y)*smoothstep(1815.,1780.,pm.y)*(pm.x<142.?smoothstep(75.,45.,pm.x):smoothstep(205.,235.,pm.x)*smoothstep(330.,290.,pm.x)));
 float tg=smoothstep(1.05,.85,length((pm-vec2(142.,1662.))/vec2(66.,94.)));vec3 tong=diffuseColor.rgb*vec3(1.75,2.1,2.)+vec3(.035,.012,.012);tong=mix(tong,vec3(.44,.27,.25),(.12+.35*texture2D(uPore,vMapUv*3.7).b)*.7*smoothstep(60.,10.,abs(pm.y-1662.)));tong*=.93+.1*texture2D(uPore,vMapUv*31.).b;
 diffuseColor.rgb=mix(mix(gum,tong,tg),en*smoothstep(.0,.36,lum)*1.12,tooth*(1.-tg));gTg=tg;gTooth=tooth*(1.-tg);
 diffuseColor.rgb*=smoothstep(-.01,.07,vR.z);diffuseColor.rgb=mix(vec3(.16,.055,.045),diffuseColor.rgb,smoothstep(.02,.14,uJaw));}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.64,.38,smoothstep(.05,.55,texture2D(uSpec,vMapUv).g));roughnessFactor+=gSkin*(.30*gPz*(.78-gPo.b)+.2*(.72-gGr.b)+(gPo.a-.5)*.16+gFar*(.03+.05*gPz)-gOil*.15-.055+.055*smoothstep(1.53,1.45,vR.y)-gLip*(.23-.12*(.75-gLc.b)));roughnessFactor=mix(roughnessFactor,mix(.3,.17,gTooth)+gTg*.08,gMouth);roughnessFactor=mix(roughnessFactor,.06,gEye);").replace("#include <normal_fragment_maps>",oe.normal_fragment_maps.replace("mapN.xy *= normalScale;","mapN.xy*=normalScale*(1.-gLid*.85);mapN.xy+=gSkin*((gPo.xy*2.-1.)*2.*gPz+(gGr.xy*2.-1.)*(.95-.35*gPz)*(1.-gLid)*(1.-.85*gLip)+(gLc.xy*2.-1.)*vec2(.85,.3)*gLip+gW.xy*4.7+(texture2D(uPore,vec2(vMapUv.x*7.,vMapUv.y*52.)).xy*2.-1.)*vec2(.1,.55)*gLid);")+`
if(gEye>.5)normal=normalize(vNormal);if(gTg>.01){vec3 b=vec3(texture2D(uPore,vMapUv*46.).xy*2.-1.,0.);normal=normalize(normal+b*.34*gTg);}`).replace("#include <lights_physical_pars_fragment>",oe.lights_physical_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;","float blk=1.-gBk*smoothstep(-.12,-.42,dot(directLight.direction,gFw));vec3 irradiance = dotNL * directLight.color*blk; float rawNL=dot(geometryNormal,directLight.direction); float softNL=dot(normalize(vNormal)*(gl_FrontFacing?1.:-1.),directLight.direction); vec3 nl=mix(vec3(rawNL),vec3(softNL),vec3(.35,.2,.1)); vec3 wr=vec3(.12,.05,.03)*gSkin; vec3 scatter=max(vec3(0.),(nl+wr)/((1.+wr)*(1.+wr)))*directLight.color*blk;if(gEar>.01)scatter+=gEar*clamp(-softNL*.8+.15,0.,1.)*smoothstep(-.05,.35,dot(directLight.direction,gSd))*vec3(.62,.12,.055)*directLight.color;").replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );","reflectedLight.directDiffuse += mix(irradiance,scatter,gSkin) * BRDF_Lambert( material.diffuseColor );")).replace("#include <aomap_fragment>",`#include <aomap_fragment>
float o1=mix(vAo.x,vAo.y,uJaw);if(gEye>.5){vec2 eq=vec2(abs(vR.x)-.0325,vR.y-1.69);o1=1.-.55*smoothstep(.006,.0165,length(eq*vec2(1.,1.7)));}vec3 occ=pow(vec3(o1),vec3(.85,1.12,1.2));float d1=mix(1.,smoothstep(.0,.55,o1),max(gMouth,gEye*.75));
reflectedLight.indirectDiffuse*=occ;reflectedLight.indirectSpecular*=mix(o1*o1,min(1.,o1*1.6)*.42,gEye);float crease=mix(1.,smoothstep(.08,.42,o1),gSkin*.85);reflectedLight.directDiffuse*=d1*crease*mix(vec3(1.),occ,.35);reflectedLight.directSpecular*=crease;reflectedLight.directSpecular*=mix(o1*o1*mix(1.,.15,gMouth),1.,gEye*.6);reflectedLight.indirectSpecular*=mix(1.,.85*crease*o1,gSkin)*(1.-gNs);reflectedLight.directSpecular*=(1.-gNs)*(1.-gScalp);reflectedLight.indirectSpecular*=1.-gScalp;{float cv=1.-gSkin*clamp((.76-gPo.b)*2.2*gPz+(.72-gGr.b)*.8,0.,.8);reflectedLight.directSpecular*=cv;reflectedLight.indirectSpecular*=cv;}{float jn=mix(1.,.79,smoothstep(1.53,1.45,vR.y)*gSkin);reflectedLight.directSpecular*=jn;reflectedLight.indirectSpecular*=jn;}reflectedLight.directSpecular*=1.-.7*gW.z;reflectedLight.indirectSpecular*=1.-.7*gW.z;if(!gl_FrontFacing&&gSkin>.5&&vR.z>.05)reflectedLight.indirectDiffuse+=vec3(.040,.0125,.0105)*(.4+.6*uJaw);reflectedLight.directSpecular*=1.+gSkin*(.2+.35*gOil);{float fz=1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);fz=gSkin*fz*fz*fz*fz*o1*(1.-gLip)*(1.-gNs);reflectedLight.indirectDiffuse+=fz*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*vec3(.55,.5,.46);}reflectedLight.directSpecular/=1.+gSkin*reflectedLight.directSpecular*2.;reflectedLight.directDiffuse*=1.-.6*gNs;reflectedLight.indirectDiffuse+=gMouth*(1.-smoothstep(.02,.14,uJaw))*vec3(.030,.010,.008);reflectedLight.indirectDiffuse+=gMouth*uJaw*diffuseColor.rgb*vec3(.34,.3,.29)*smoothstep(-.02,.1,vR.z);reflectedLight.indirectDiffuse+=gMouth*uJaw*vec3(.034,.0095,.0085)*smoothstep(.02,.11,vR.z);
if(gEye>.5){vec3 cn=normalize(vNormal),cv=normalize(vViewPosition),ch=normalize(cv+normalize((viewMatrix*vec4(.36,.17,1.,0.)).xyz));float cd=dot(cn,ch);reflectedLight.directSpecular+=vec3(.85,.88,.92)*smoothstep(.9978,.9988,cd)*mix(1.,.22,smoothstep(.85,1.1,length(vMapUv-vec2(.2633,.0675))/.0175));}`)),k||(Q=Q.replace("#include <normal_fragment_maps>",oe.normal_fragment_maps.replace("mapN.xy *= normalScale;","float kF=1.-smoothstep(.03,.1,length(fwidth(vNormalMapUv))*42.);mapN.xy*=normalScale*mix(.4,1.,kF);mapN.xy+=(texture2D(uGrain,vNormalMapUv*30.).xy*2.-1.)*.5*gCloth*kF+(texture2D(uGrain,vNormalMapUv*38.).xy*2.-1.)*.10*(1.-gCloth);")).replace("#include <map_fragment>",`#include <map_fragment>
gCloth=1.-smoothstep(.22,.34,diffuseColor.r)*smoothstep(1.2,1.4,diffuseColor.r/max(diffuseColor.b,.001));diffuseColor.rgb*=mix(1.,1.0+.28*(mix(.5,texture2D(uGrain,vMapUv*30.).b,1.-smoothstep(.03,.1,length(fwidth(vMapUv))*30.))-.5),gCloth);if(gCloth<.99)diffuseColor.rgb*=mix(vec3(1.035,.991,1.082)*(1.+.07*(texture2D(uGrain,vMapUv*38.).b-.5)+.07*(texture2D(uGrain,vMapUv*5.).b-.5)),vec3(1.),gCloth);`).replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse*=vAo.x;reflectedLight.indirectSpecular*=vAo.x;reflectedLight.directDiffuse*=mix(1.,vAo.x,.4);{float fz=1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.);fz*=fz*fz;vec3 lt=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;reflectedLight.indirectDiffuse+=gCloth*fz*(lt*1.6+vec3(.006,.0065,.0075)*vAo.x);}")),Q=Q.replace("#include <dithering_fragment>",`#include <dithering_fragment>
gl_FragColor.rgb*=pow(mix(mix(.42,.9,uWide),1.,smoothstep(.7,1.42,vW.y)),2.2);${k?"float sk=gSkin*step(.5,float(gl_FrontFacing));vec3 td=max(totalDiffuse,vec3(0.));if(any(isnan(td))||any(isinf(td)))td=vec3(0.);td=min(td,vec3(8.));vec3 ts=gl_FragColor.rgb-totalDiffuse*sk;if(any(isnan(ts))||any(isinf(ts)))ts=sk>.5?vec3(0.):td;gl_FragColor.rgb=clamp(ts,vec3(0.),vec3(30.));gIrr=vec4(td/max(diffuseColor.rgb,vec3(.012)),1.)*sk;gAlb=vec4(sqrt(max(diffuseColor.rgb,vec3(.012))),1.);":"gIrr=vec4(0.);gAlb=vec4(0.,0.,0.,1.);"}`),W.fragmentShader=Q},B.blending=Tn,B.customProgramCacheKey=()=>k?"e2":"eb",B),Mt={head:ut(new yo({map:_,normalMap:C,normalScale:new jt(.9,.9),specularIntensity:.95,side:nn}),!0),body:ut(new br({map:I,normalMap:U,normalScale:new jt(1.1,1.1),roughness:.8,side:nn}),!1)};Gi("tex");let Dt=Xh(await i);Gi("unpack");let Tt=(B,k)=>{let W=new Float32Array(B.length);for(let Q=0;Q<W.length;Q++)W[Q]=B[Q]/k;return W},Wt={},St=[];e.names.forEach((B,k)=>Wt[B]=k);let qt={};for(let B of["head","body"]){let k=e.parts[B],W=new ln,Q=(Ft,[It,Vt])=>new Ft(Dt,It,Vt);W.setAttribute("position",new Fe(Q(Float32Array,k.pos),3)),W.setAttribute("normal",new Fe(Tt(Q(Int8Array,k.nor),127),3)),W.setAttribute("uv",new Fe(Q(Float32Array,k.uv),2)),W.setAttribute("ao",new Fe(Q(Uint8Array,k.ao),2,!0)),W.setAttribute("skinIndex",new Fe(Q(Uint8Array,k.ji),4)),W.setAttribute("skinWeight",new Fe(Q(Uint8Array,k.jw),4,!0)),W.setIndex(new Fe(Q(Uint32Array,k.idx),1)),k.morphs.length&&(W.morphTargetsRelative=!0,W.morphAttributes.position=k.morphs.map(Ft=>new Fe(Tt(Q(Int16Array,Ft[0]),2e5),3)),W.morphAttributes.normal=k.morphs.map(Ft=>new Fe(Tt(Q(Int8Array,Ft[1]),63),3)));let rt=new Xs(W,Mt[B]);rt.bind(m,new he),rt.frustumCulled=!1,rt.castShadow=rt.receiveShadow=!0,s.add(rt),qt[B]=rt}Gi("meshes");let yt=(()=>{let B=[];for(let Q in qt){let rt=new ln,Ft=qt[Q].geometry;for(let Vt in Ft.attributes)rt.setAttribute(Vt,Ft.attributes[Vt]);Q==="head"&&rt.setAttribute("fold",new Fe(new Float32Array(4),4));let It=new Xs(rt,Mt[Q]);It.bind(m,new he),It.receiveShadow=!0,qt[Q].visible=!1,s.add(It),B.push(It)}let k=n.getRenderTarget();n.setRenderTarget(u.G);let W=n.compileAsync(s,l).catch(()=>{});n.setRenderTarget(k);for(let Q of B)s.remove(Q);for(let Q in qt)qt[Q].visible=!0;return W})(),ot=new Float32Array(e.names.length),lt=(B,k)=>ot[Wt[B]]=k;P();function P(){let B=qt.head.geometry,k=B.attributes.position.array,W=B.attributes.normal.array,Q=B.attributes.uv.array,rt=B.index.array,Ft=B.attributes.ao.array,It=1024,Vt=document.createElement("canvas");Vt.width=Vt.height=It;let se=Vt.getContext("2d",{willReadFrequently:!0});se.filter="blur(2px)",se.drawImage(_.image,0,0,It,It);let $t=se.getImageData(0,0,It,It).data,ue=(ft,zt)=>{let Bt=(Math.min(It-1,(1-zt)*It|0)*It+Math.min(It-1,ft*It|0))*4;return[$t[Bt],$t[Bt+1],$t[Bt+2]]},le=ft=>.3*ft[0]+.59*ft[1]+.11*ft[2],be=7,Me=()=>(be=be*16807%2147483647,be/2147483647),Se=(ft,zt)=>ft+Me()*(zt-ft),Ze=(ft,zt,Bt)=>(Bt=Math.min(1,Math.max(0,(Bt-ft)/(zt-ft))),Bt*Bt*(3-2*Bt)),zn=(ft,zt)=>[ft[zt*3],ft[zt*3+1],ft[zt*3+2]],Mn=(ft,zt,Bt)=>{let ee=[0,0,0];for(let re=0;re<3;re++){let ie=rt[zt+re]*3;for(let ge=0;ge<3;ge++)ee[ge]+=ft[ie+ge]*Bt[re]}return ee},Xi=(ft,zt)=>ft[0]*zt[0]+ft[1]*zt[1]+ft[2]*zt[2],ne=ft=>{let zt=Math.hypot(...ft)||1;return[ft[0]/zt,ft[1]/zt,ft[2]/zt]},we=(ft,zt,Bt)=>[ft[0]+zt[0]*Bt,ft[1]+zt[1]*Bt,ft[2]+zt[2]*Bt],$e=(ft,zt)=>ne(we(ft,zt,-Xi(ft,zt))),ei=(ft,zt)=>[0,1].map(Bt=>Q[rt[ft]*2+Bt]*zt[0]+Q[rt[ft+1]*2+Bt]*zt[1]+Q[rt[ft+2]*2+Bt]*zt[2]),mn=[],Qs=[],Ri=0,ci=new Map;for(let ft=0;ft<rt.length;ft+=3){let zt=[Q[rt[ft]*2],Q[rt[ft+1]*2],Q[rt[ft+2]*2]],Bt=[Q[rt[ft]*2+1],Q[rt[ft+1]*2+1],Q[rt[ft+2]*2+1]];if(Math.min(...Bt)<.45)continue;let ee=zn(k,rt[ft]),re=we(zn(k,rt[ft+1]),ee,-1),ie=we(zn(k,rt[ft+2]),ee,-1);Ri+=Math.hypot(re[1]*ie[2]-re[2]*ie[1],re[2]*ie[0]-re[0]*ie[2],re[0]*ie[1]-re[1]*ie[0])/2,mn.push(Ri),Qs.push(ft);for(let ge=Math.floor(Math.min(...zt)*64);ge<=Math.max(...zt)*64;ge++)for(let De=Math.floor(Math.min(...Bt)*64);De<=Math.max(...Bt)*64;De++){let He=ge*100+De;ci.has(He)?ci.get(He).push(ft):ci.set(He,[ft])}}let ps=()=>{let ft=Me()*Ri,zt=0,Bt=mn.length-1;for(;zt<Bt;){let ie=zt+Bt>>1;mn[ie]<ft?zt=ie+1:Bt=ie}let ee=Me(),re=Me();return ee+re>1&&(ee=1-ee,re=1-re),[Qs[zt],[1-ee-re,ee,re]]},ms=(ft,zt)=>{for(let Bt of ci.get(Math.floor(ft*64)*100+Math.floor(zt*64))||[]){let[ee,re,ie]=[0,1,2].map(cn=>[Q[rt[Bt+cn]*2],Q[rt[Bt+cn]*2+1]]),ge=(re[1]-ie[1])*(ee[0]-ie[0])+(ie[0]-re[0])*(ee[1]-ie[1]);if(!ge)continue;let De=((re[1]-ie[1])*(ft-ie[0])+(ie[0]-re[0])*(zt-ie[1]))/ge,He=((ie[1]-ee[1])*(ft-ie[0])+(ee[0]-ie[0])*(zt-ie[1]))/ge;if(De>=-.001&&He>=-.001&&De+He<=1.001)return[Bt,[De,He,1-De-He]]}},An=2,Cn=(ft,zt)=>{let Bt=ft.length*(An+1)*2,ee=new Float32Array(Bt*3),re=new Float32Array(Bt*3),ie=new Float32Array(Bt*3),ge=new Float32Array(Bt),De=new Float32Array(Bt*3),He=[],cn=(pe,In,bn)=>{let qi=[],tn=pe.lash?ne(pe.dir):ne(we($e(pe.dir,bn),bn,pe.lift)),Bn=we(In,bn,-3e-4),Ge=tn;qi.push([Bn,Ge]);for(let qn=1;qn<=An;qn++)Ge=ne(we(we(Ge,pe.bend||bn,pe.curl/An),[0,0,0],0)),Bn=we(Bn,Ge,pe.len/An),qi.push([Bn,Ge]);return qi};ft.forEach((pe,In)=>{let bn=ne(Mn(W,pe.t,pe.w));cn(pe,Mn(k,pe.t,pe.w),bn).forEach(([qi,tn],Bn)=>{for(let Ge=0;Ge<2;Ge++){let qn=In*(An+1)*2+Bn*2+Ge;ee.set(qi,qn*3),re.set(bn,qn*3),ie.set(tn,qn*3),ge[qn]=(Ge?1:-1)*pe.wid*(pe.wet?1:1-.96*(Bn/An)**1.6);let ir=pe.wet?1:.55+.45*Bn/An;De.set(pe.col.map(No=>No*ir),qn*3)}if(Bn<An){let Ge=In*(An+1)*2+Bn*2;He.push(Ge,Ge+1,Ge+2,Ge+1,Ge+3,Ge+2)}})});let Be=new ln,Rn=(pe,In,bn)=>Be.setAttribute(pe,new Fe(In,bn));Rn("position",ee,3),Rn("normal",re,3),Rn("tang",ie,3),Rn("side",ge,1),Rn("color",De,3);let Pn=new Uint8Array(Bt*4),Xn=new Float32Array(Bt*4);for(let pe=0;pe<Bt;pe++)Pn[pe*4]=x.indexOf(y.Head),Xn[pe*4]=1;Rn("skinIndex",Pn,4),Rn("skinWeight",Xn,4),Be.setIndex(He),zt&&(Be.morphTargetsRelative=!0,Be.morphAttributes.position=B.morphAttributes.position.map((pe,In)=>{let bn=new Float32Array(Bt*3),qi=B.morphAttributes.normal[In].array;return ft.forEach((tn,Bn)=>{let Ge=Mn(k,tn.t,tn.w),qn=Mn(pe.array,tn.t,tn.w);if(Math.hypot(...qn)<1e-6)return;let ir=ne(Mn(W,tn.t,tn.w)),No=ne(we(ir,Mn(qi,tn.t,tn.w),1)),tu=tn.lash&&/Blink|LookDown/.test(e.names[In])?{...tn,dir:tn.dir2}:tn,eu=cn(tn,Ge,ir),nu=cn(tu,we(Ge,qn,1),tn.lash?ir:No);eu.forEach(([iu],Yl)=>{let su=we(nu[Yl][0],iu,-1);for(let Fo=0;Fo<2;Fo++)bn.set(su,(Bn*(An+1)*2+Yl*2+Fo)*3)})}),new Fe(bn,3)}));let Ae=new Xe({transparent:!0,depthWrite:!1,side:nn,vertexColors:!0,glslVersion:si,uniforms:{uL:{value:a.map(pe=>pe.position.clone().sub(pe.target.position).normalize())},uC:{value:a.map(pe=>pe.color.clone().multiplyScalar(pe.intensity))}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
attribute vec3 tang;attribute float side;uniform vec3 uL[4],uC[4];out vec4 vC;
void main(){
#include <skinbase_vertex>
#ifdef USE_SKINNING
mat4 sm=bindMatrixInverse*(boneMatX*skinWeight.x+boneMatY*skinWeight.y+boneMatZ*skinWeight.z+boneMatW*skinWeight.w)*bindMatrix;
#else
mat4 sm=mat4(1.);
#endif
mat4 mm=modelMatrix*sm;vec3 t=normalize((mm*vec4(tang,0.)).xyz),n=normalize((mm*vec4(normal,0.)).xyz);vec4 w=mm*vec4(position,1.);vec3 v=normalize(cameraPosition-w.xyz);
float id=fract(sin(float(gl_VertexID/6)*12.9898)*43758.5453);vec3 t1=normalize(t+n*(.06+.1*id)),t2=normalize(t-n*(.1+.12*id));
vec3 d=vec3(0.),s=vec3(0.);for(int i=0;i<4;i++){vec3 l=uL[i],h=normalize(l+v);float nl=dot(n,l),vis=smoothstep(-.25,.55,nl),tl=dot(t,l),a=dot(t1,h),b=dot(t2,h);
 d+=uC[i]*vis*mix(sqrt(max(0.,1.-tl*tl)),max(nl,0.),.5);s+=uC[i]*vis*(vec3(.030)*pow(max(0.,1.-a*a),70.)+color*.55*pow(max(0.,1.-b*b),14.));}
vC.rgb=color*(d*.318+mix(vec3(.10,.085,.075),vec3(.17,.172,.18),n.y*.5+.5))+s*(.5+.5*id);
vec4 mv=viewMatrix*w;vec3 tv=(viewMatrix*vec4(t,0.)).xyz,sd=normalize(cross(tv,normalize(mv.xyz)));float px=-mv.z*.00024,q=abs(side);vC.a=min(1.,clamp(q/px,0.,1.)*1.25);mv.xyz+=sd*sign(side)*max(q,px);gl_Position=projectionMatrix*mv;}`,fragmentShader:`layout(location=0) out highp vec4 c0;in vec4 vC;${Ar}
void main(){c0=vC;gIrr=vec4(0.);gAlb=vec4(0.,0.,0.,1.-sqrt(1.-vC.a));}`});if(!zt){Be.deleteAttribute("skinIndex"),Be.deleteAttribute("skinWeight");let pe=new ze(Be,Ae),In=e.bones.find(bn=>bn.name==="Head").pos;return pe.position.set(-In[0],-In[1],-In[2]),pe.frustumCulled=!1,pe.receiveShadow=!0,y.Head.add(pe),pe}let nr=new Xs(Be,Ae);return nr.bind(m,new he),nr.frustumCulled=!1,nr.receiveShadow=!0,s.add(nr),nr},tr=ft=>ft.map(zt=>Math.pow(zt/255,2.2)),Pi=[];{let ft=[[0,519],[.25,507],[.5,503],[.7,509],[.85,519],[1,533]],zt=Bt=>{let ee=0;for(;ee<4&&ft[ee+1][0]<Bt;)ee++;let re=(Bt-ft[ee][0])/(ft[ee+1][0]-ft[ee][0]);return ft[ee][1]*(1-re)+ft[ee+1][1]*re};for(let Bt=0;Bt<3e4&&Pi.length<2300;Bt++){let ee=Se(-.03,1.03),re=Bt&1,ie=1063+ee*208,ge=zt(ee)+Se(-17,17),De=re?2048-ie:ie,He=le(ue(De/2048,1-ge/2048)),cn=le(ue(De/2048,1-(zt(ee)+30)/2048));if(Me()>Ze(.86,.52,He/cn))continue;let Be=ms(De/2048,1-ge/2048);if(!Be)continue;let Rn=Mn(k,...Be)[0]>0?1:-1,Pn=(ge-zt(ee))/12;Pi.push({t:Be[0],w:Be[1],dir:[Rn*(.35+.75*Ze(0,.3,ee)),1.05*(1-Ze(0,.45,ee))+.3-.75*ee+Pn*.42+Se(-.2,.2),-.15],lift:Se(.12,.36),curl:Se(-.3,.02),len:(Me()<.35?Se(.002,.004):Se(.0038,.0072))*(1-.25*ee),wid:17e-6+3e-5*Me()**1.6,col:tr([70,49,35].map((Xn=>Ae=>Ae*Xn)(Se(.65,1.35))))})}}let er=(ft,zt,Bt)=>{for(let ee of[0,1])for(let re=0;re<zt;re++){let ie=(re+Me()*.8)/zt*(ft.length-1),ge=Math.min(ft.length-2,ie|0),De=ie-ge,He=ft[ge][0]*(1-De)+ft[ge+1][0]*De,cn=ft[ge][1]*(1-De)+ft[ge+1][1]*De,Be=He,Rn=cn;ee&&(Be=2048-Be);let Pn=ms(Be/2048,1-Rn/2048);if(!Pn)continue;let Xn=Mn(k,...Pn)[0]>0?1:-1,Ae=ie/(ft.length-1);Pi.push({t:Pn[0],w:Pn[1],lash:1,dir:[Xn*((Ae-.4)*1.1+(Bt?Se(-.1,.1):Se(-.38,.38))),Bt?.02:-.5,1],dir2:[Xn*(Ae-.4)*1.1,-.8,1],lift:Bt?.05:0,bend:[0,Bt?1:-.4,0],curl:Bt?.7:-.1,len:Bt?Se(.0058,.0088)*(.55+.55*Math.sin(.5+Ae*2.1)):Se(.0022,.0044)*(.6+.5*Ae),wid:Bt?62e-6:34e-6,col:tr([30,20,16])})}};er([[1117,583],[1132,567],[1150,556.5],[1169,554.5],[1189,560],[1207,573],[1218,585]],150,!0),er([[1137,598],[1158,603.5],[1180,602.5],[1201,596.5],[1214,589]],60,!1);{let ft=[[1119,588],[1136,598],[1158,603.5],[1180,602.5],[1201,596.5],[1215,588]],zt=46,Bt=(ee,re)=>{let ie=Math.min(ft.length-2,ee|0),ge=ee-ie,De=ft[ie][0]*(1-ge)+ft[ie+1][0]*ge,He=ft[ie][1]*(1-ge)+ft[ie+1][1]*ge-2.3;return re&&(De=2048-De),ms(De/2048,1-He/2048)};for(let ee of[0,1])for(let re=0;re<zt;re++){let ie=re/zt*(ft.length-1),ge=Bt(ie,ee),De=Bt(ie+(ft.length-1)/zt,ee);if(!ge||!De)continue;let He=Mn(k,...ge),cn=we(Mn(k,...De),He,-1),Be=Math.hypot(...cn);Be>.003||Be<1e-5||Pi.push({t:ge[0],w:ge[1],lash:1,wet:1,dir:cn,dir2:cn,lift:0,bend:[0,0,1],curl:0,len:Be*1.5,wid:16e-5,col:tr([214,168,156])})}}window.__hair=[null,Cn(Pi,!0)]}{let B=performance.now(),k=qt.body.geometry,W=k.attributes.position.array,Q=k.attributes.normal.array,rt=(ne,we,$e)=>($e=Math.min(1,Math.max(0,($e-ne)/(we-ne))),$e*$e*(3-2*$e)),Ft=ne=>Math.sin(ne)-.28*Math.cos(2*ne),It=k.index.array,Vt=It.length/3,se=new Float32Array(Vt),$t=ne=>{let we=Math.abs(W[ne*3])-.21,$e=W[ne*3+1]-1.43;return we>0&&we*.72-$e*.69>.1?1.43-we*Math.sin(.72)+$e*Math.cos(.72):$e+1.43},ue=new Uint32Array(Vt);for(let ne=0;ne<Vt;ne++)se[ne]=Math.max($t(It[ne*3]),$t(It[ne*3+1]),$t(It[ne*3+2])),ue[ne]=ne;let le=[];for(let ne=1.3;ne>.25;ne-=.05)le.push(ne);let be=ne=>{let we=Math.ceil((1.3-se[ne])/.05-1e-6);return we<0?0:we>le.length?le.length:we},Me=new Uint32Array(le.length+2);for(let ne=0;ne<Vt;ne++)Me[be(ne)+1]++;for(let ne=1;ne<Me.length;ne++)Me[ne]+=Me[ne-1];let Se=Me.slice(),Ze=new It.constructor(It.length);for(let ne=0;ne<Vt;ne++){let we=Se[be(ne)]++*3;Ze[we]=It[ne*3],Ze[we+1]=It[ne*3+1],Ze[we+2]=It[ne*3+2]}It.set(Ze);let zn=new as,Mn=new he,Xi=new ri;s.onBeforeRender=(ne,we,$e)=>{Ht.uWide.value=ve(($e.position.distanceTo(c.target)-1.6)/2),zn.setFromProjectionMatrix(Mn.multiplyMatrices($e.projectionMatrix,$e.matrixWorldInverse));let ei=Vt;if(!window.__posed?.()){for(let mn=0;mn<le.length;mn++)if(Xi.min.set(-.75,-.1,-.4),Xi.max.set(.75,le[mn]+.05,.4),!zn.intersectsBox(Xi)){ei=Me[mn+1];break}}k.setDrawRange(0,ei*3)},window.__foldMs=performance.now()-B}let Et=Fh({bin:await t,info:Qn.hair,by:y,bones:x,meta:e,scene:s,key:o,lamps:a,r:n});qt.body.geometry.attributes.position.setUsage(ao);let xt=B=>{let k=B.geometry,W=[];for(let Q of["position","normal"]){let rt=k.attributes[Q],Ft=k.morphAttributes[Q];Ft&&(rt.setUsage(Fl),W.push({at:rt,base:rt.array.slice(),t:Ft.map(It=>{let Vt=It.array,se=[],$t=Q==="position"?12e-6:.012;for(let le=0;le<Vt.length;le+=3)Math.abs(Vt[le])+Math.abs(Vt[le+1])+Math.abs(Vt[le+2])>$t&&se.push(le);let ue=new Float32Array(se.length*3);return se.forEach((le,be)=>{ue[be*3]=Vt[le],ue[be*3+1]=Vt[le+1],ue[be*3+2]=Vt[le+2]}),{id:Uint32Array.from(se),d:ue}})}))}return k.morphAttributes={},B.updateMorphTargets(),B.morphTargetInfluences=void 0,W},Nt=(()=>{let B=qt.head.geometry,k=B.attributes.position.count,W=new Fe(new Float32Array(k*4),4);W.setUsage(Fl);let Q=Hh(B,e.names,Wt).map(rt=>{if(!rt)return null;let Ft=[];for(let It=0;It<rt.length;It++)Math.abs(rt[It])>.004&&Ft.push(It);return{id:Uint32Array.from(Ft),d:Float32Array.from(Ft,It=>rt[It])}});return B.setAttribute("fold",W),{at:W,t:Q,w:new Float32Array(Q.length)}})(),J=B=>{let k=Nt.at.array,W=Nt.w,Q=0;for(let rt=0;rt<W.length;rt++){if(!Nt.t[rt])continue;let Ft=ot[rt],It=B<0?Ft:W[rt]+(Ft-W[rt])*(1-Math.exp(-B/(Ft>W[rt]?.045:.17)));Q=Math.max(Q,Math.abs(It-(W.seen?.[rt]??-9))),W[rt]=It}if(!(Q<.002)){W.seen=W.slice(),k.fill(0);for(let rt=0;rt<W.length;rt++){let Ft=Nt.t[rt],It=W[rt];if(!Ft||It<.002)continue;let{id:Vt,d:se}=Ft;for(let $t=0;$t<Vt.length;$t++)k[Vt[$t]]+=se[$t]*It}Nt.at.needsUpdate=!0}},gt=[...xt(qt.head),...xt(window.__hair[1])],$=()=>{for(let{at:B,base:k,t:W}of gt){let Q=B.array;Q.set(k);for(let rt=0;rt<W.length;rt++){let Ft=ot[rt];if(Ft<5e-4)continue;let{id:It,d:Vt}=W[rt];for(let se=0,$t=0;se<It.length;se++,$t+=3){let ue=It[se];Q[ue]+=Vt[$t]*Ft,Q[ue+1]+=Vt[$t+1]*Ft,Q[ue+2]+=Vt[$t+2]*Ft}}B.needsUpdate=!0}};y.L_UpperArm.rotation.z=-.72,y.R_UpperArm.rotation.z=.72;let v={y:0,x:0,z:0,ty:0,tx:0,tz:0,vy:0,vx:0,vz:0},g=1.1,E=.5,N=n.domElement,Y=(B,k)=>{v.ty=Math.min(g,Math.max(-g,B)),v.tx=Math.min(E,Math.max(-E,k))},G=Yh({by:y,cam:l,meta:e,turn:v,aim:Y,el:N,HANG:.72,YL:g,PL:E}),L=await Jh({D:Qn.dance,by:y,cam:l,ctl:c,key:o,off:G.off,bp:G.bp}),z=Kh(s,y);addEventListener("keydown",B=>{B.repeat||L.key(B),L.on&&G.drag&&G.up()});let O=null,pt=!1,K=!1,st=new Set,ct=()=>!A.idle&&!L.on&&(pt||K);N.tabIndex=0,N.setAttribute("aria-label","3D head. Drag or use the arrow keys to turn it.");for(let B of["keydown","keyup"])addEventListener(B,k=>{pt=k.shiftKey});addEventListener("blur",()=>{pt=!1}),N.addEventListener("pointerdown",B=>{if(pt=B.shiftKey,st.add(B.pointerId),B.button===0&&st.size===1){if(ct()){G.down(B.clientX,B.clientY)&&N.setPointerCapture(B.pointerId);return}O=[B.clientX,B.clientY,v.ty,v.tx],N.setPointerCapture(B.pointerId)}else O=null,G.up()});let mt=null;N.addEventListener("pointermove",B=>{pt=B.shiftKey,mt=[B.clientX,B.clientY],G.drag?G.move(B.clientX,B.clientY):O&&Y(O[2]+(B.clientX-O[0])*.0055,O[3]+(B.clientY-O[1])*.0045)}),N.addEventListener("pointerleave",()=>{mt=null});for(let B of["pointerup","pointercancel"])N.addEventListener(B,k=>{st.delete(k.pointerId),O=null,G.up()});N.addEventListener("keydown",B=>{let k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[B.key];k&&(Y(v.ty+k[0],v.tx+k[1]),B.preventDefault())});let dt=(B,k)=>B+Math.random()*(k-B),Yt=B=>B*B*(3-2*B),At=(B,k)=>(Math.sin(B*.31+k)+.6*Math.sin(B*.73+k*2.3)+.35*Math.sin(B*1.37+k*4.1))/1.95,Kt=y.Spine1.position.clone(),F={x:0,y:0,z:0},_t={at:2.5,t:-9,d:1,side:Math.random()<.5?-1:1,a:[0,0,0,0,0],b:[0,0,0,0,0],v:[0,0,0,0,0],l:[0,0,0,0,0]},A={eyes:!0,ea:1,ex:0,ey:0,lidL:.115,lidR:.107,jaw:0,lip:0,target:0,idle:!0,amt:1,blinkAt:1.4,blinkT:-1,blinkDur:1,again:!1,gx:0,gy:0,tx:0,ty:0,look:.8,ph:0};Object.assign(A,{deep:1,sigh:dt(18,40),poseAt:1.5,p:[0,0,0],p0:[0,0,0],p1:[0,0,0],pT:0,pD:1,see:!0});let ht=0,Ct=new Z,Lt=new he,Qt={smile:[14,34,.7,1.4,1.3],brow:[9,24,.22,.25,.5],think:[16,38,.6,1.2,.9],swallow:[16,36,.25,.2,.45],nod:[12,30,.35,.05,.5]},Ce={};for(let B in Qt)Ce[B]={at:dt(Qt[B][0]*.4,Qt[B][1]*.8),s:1};function Pe(B,k){let[W,Q,rt,Ft,It]=Qt[B],Vt=Ce[B],se=k-Vt.at;return se<0?0:se>rt+Ft+It?(Vt.at=k+dt(W,Q),Vt.s=dt(.55,1.1),0):Vt.s*(se<rt?Yt(se/rt):se<rt+Ft?1:1-Yt((se-rt-Ft)/It))}let fe=B=>B<.075?Yt(B/.075):B<.115?1:B<.3?1-Yt((B-.115)/.185):0;function Ve(B,k,W){A.jaw+=(A.target-A.jaw)*(1-Math.exp(-(W??B)*70)),A.amt+=((A.idle?1:0)-A.amt)*(1-Math.exp(-B*5));let Q=A.amt,rt=A.jaw;A.ph+=B/(4.2+.7*At(k,9)+(A.deep>1.2?1.6:0)),A.ph>=1&&(A.ph-=1,A.deep=k>A.sigh?2.3:dt(.85,1.15),A.deep>2&&(A.sigh=k+dt(35,70)));let Ft=A.ph,It=(Ft<.38?Yt(Ft/.38):Ft<.86?1-Yt((Ft-.38)/.48):0)*A.deep*Q;if(k>_t.at){_t.a=[..._t.v];let ft=Math.random()<.6;ft&&(_t.side=-_t.side),_t.b=[_t.side*dt(.004,.011),dt(-.004,.004),_t.side*dt(.004,.02)+dt(-.008,.008),dt(-.012,.012),dt(-.012,.012)],_t.t=k,_t.d=ft?dt(1.8,3):dt(1.2,2),_t.at=k+_t.d+dt(3,9)}{let ft=ve((k-_t.t)/_t.d),zt=Ae=>Ae*Ae*Ae*(10-15*Ae+6*Ae*Ae),Bt=zt(ft);for(let Ae=0;Ae<5;Ae++)_t.v[Ae]=_t.a[Ae]+(_t.b[Ae]-_t.a[Ae])*Bt;let ee=1-Math.exp(-B*2.2);for(let Ae=0;Ae<5;Ae++)_t.l[Ae]+=(_t.v[Ae]-_t.l[Ae])*ee;let[re,ie,ge,De,He]=_t.v,cn=.0022*At(k*1.1,51),Be=.0028*At(k*.9,57),Rn=.0016*Math.sin(Math.PI*Bt)*Math.min(1,Math.abs(_t.b[0]-_t.a[0])*70),Pn=(re+cn)*Q,Xn=(ie+Be)*Q;y.Spine1.position.set(Kt.x+Pn,Kt.y-Rn*Q+9e-4*It,Kt.z+Xn),y.Spine1.rotation.set(Xn*.85,ge*.6*Q+.004*At(k*.6,61)*Q,-Pn*1.5,"YXZ"),y.Spine2.rotation.set(-.013*It-Xn*.5,_t.l[2]*.4*Q,Pn*.4+_t.l[0]*1*Q,"YXZ"),F.x=y.Spine1.rotation.x+y.Spine2.rotation.x,F.y=y.Spine1.rotation.y+y.Spine2.rotation.y,F.z=y.Spine1.rotation.z+y.Spine2.rotation.z;for(let Ae of["L_Clavicle","R_Clavicle","L_UpperArm","R_UpperArm"])y[Ae].rotation.set(0,0,0);y.L_Clavicle.rotation.z=.019*It+_t.l[3]*Q,y.R_Clavicle.rotation.z=-.019*It-_t.l[4]*Q,y.L_Clavicle.rotation.y=-.006*It,y.R_Clavicle.rotation.y=.006*It,y.L_UpperArm.rotation.z=-.72-F.z*.8-.012*It-_t.l[3]*Q,y.R_UpperArm.rotation.z=.72-F.z*.8+.012*It+_t.l[4]*Q,y.L_UpperArm.rotation.x=-F.x*.8+.007*At(k*.9,71)*Q,y.R_UpperArm.rotation.x=-F.x*.8+.007*At(k*.9,77)*Q,Ht.uBr.value=It}k>A.poseAt&&(A.p0=[...A.p],A.p1=[dt(-.055,.055),dt(-.022,.03),dt(-.035,.035)],A.pT=k,A.pD=dt(.9,1.9),A.poseAt=k+A.pD+dt(2.5,8),Math.random()<.35&&(A.blinkAt=Math.min(A.blinkAt,k+.05)));{let ft=ve((k-A.pT)/A.pD),zt=ft*ft*ft*(10-15*ft+6*ft*ft);for(let Bt=0;Bt<3;Bt++)A.p[Bt]=A.p0[Bt]+(A.p1[Bt]-A.p0[Bt])*zt}let Vt=Math.sin(k*27)*4e-4+Math.sin(k*41+2)*3e-4,se=(A.p[0]+.01*At(k,1)+Vt)*Q,$t=(A.p[1]+.008*At(k,4)+Vt*.7)*Q+.007*It-.012*Pe("nod",k)*Q,ue=(A.p[2]+.007*At(k,7))*Q,le=ve((Math.max(Math.abs(v.y),Math.min(Math.abs(v.ty),Math.abs(v.y)+.25))-.27)/.4),be=.52-le*le*(3-2*le)*(.03+.24*Math.pow(ve(Math.max(A.jaw,A.target)),1.1)),Me={y:v.ty,x:Math.min(v.tx,be),z:v.tz};v.x>be&&(v.x+=(be-v.x)*(1-Math.exp(-B*30)));for(let ft of["y","x","z"]){let zt="v"+ft,Bt=15,ee=v[ft]-Me[ft],re=(v[zt]+Bt*ee)*B,ie=Math.exp(-Bt*B);v[ft]=Me[ft]+(ee+re)*ie,v[zt]=(v[zt]-Bt*re)*ie}if(y.Neck.rotation.set($t*.45+v.x*.3-F.x*.45,se*.4+v.y*.3-F.y*.35,ue*.5-v.y*.03+v.z*.35-F.z*.4,"YXZ"),y.Head.rotation.set($t*.55-F.x*.4-.02*rt-.05*A.lip*A.lip+v.x*.7,se*.6+v.y*.7-F.y*.35,ue*.5+v.z*.65-F.z*.4,"YXZ"),G.apply(B,k,Q),L.apply(Math.min(.25,W??B),v),G.halves(),k>A.look){let ft=Math.random()<.2;A.tx=ft?dt(-.26,.26):dt(-.022,.022),A.ty=ft?dt(-.12,.09):dt(-.018,.022),A.look=k+(ft?dt(.6,1.5):dt(.35,2.2)),ft&&Math.random()<.35&&(A.blinkAt=Math.min(A.blinkAt,k+.03))}y.Head.updateWorldMatrix(!0,!1);{let ft=y.Head.matrixWorld.elements,zt=Math.hypot(ft[8],ft[10]);Ht.uYaw.value.set(ft[8]/zt,ft[10]/zt)}Ct.copy(l.position).applyMatrix4(Lt.copy(y.Head.matrixWorld).invert()),Ct.y-=.099,Ct.z-=.09;let Se=Math.atan2(Ct.x,Ct.z),Ze=Math.atan2(Ct.y,Math.hypot(Ct.x,Ct.z)),zn=A.see?.62:.5;A.see=Math.abs(Se)<zn&&Math.abs(Ze)<.42;let Mn=(A.see?Se:ve((v.ty-v.y)*.6+v.y*.12,-.3,.3))+A.tx*A.ea,Xi=(A.see?Ze:-v.x*.15)+A.ty*A.ea;A.ea+=((A.eyes?1:0)-A.ea)*(1-Math.exp(-B*5));let ne=1-Math.exp(-B*(A.eyes?60:22));A.gx+=((A.eyes?Mn:A.ex)-A.gx)*ne,A.gy+=((A.eyes?Xi:A.ey)-A.gy)*ne;let we=ve(A.gx/.52,-1,1),$e=ve(A.gy/.5,-.9,.9);lt("EyeLookOutLeft",ve(we)),lt("EyeLookInRight",ve(we)),lt("EyeLookInLeft",ve(-we)),lt("EyeLookOutRight",ve(-we));for(let ft of["Left","Right"])lt("EyeLookUp"+ft,ve($e)),lt("EyeLookDown"+ft,ve(-$e));A.idle&&k>A.blinkAt&&A.blinkT<0&&(A.blinkT=0,A.blinkDur=dt(.92,1.2));let ei=0,mn=0;if(A.blinkT>=0&&(A.blinkT+=B/A.blinkDur,ei=fe(A.blinkT),mn=fe(A.blinkT-.008),A.blinkT>.32)){A.blinkT=-1;let ft=!A.again&&Math.random()<.14;A.again=ft,A.blinkAt=k+(ft?dt(.08,.2):2.4+5.2*Math.pow(Math.random(),1.2))}{let ft=(.115+.03*At(k*.35,41)*Q)*(1-.7*ve($e))-.05*ht;if(A.idle)A.lL=Math.max(ei,ft),A.lR=Math.max(mn,ft*.93);else{let zt=1-Math.exp(-B*30);A.lL+=(A.lidL-A.lL)*zt,A.lR+=(A.lidR-A.lR)*zt,ei=ve((A.lL-.13)/.87),mn=ve((A.lR-.13)/.87)}lt("EyeBlinkLeft",A.lL),lt("EyeBlinkRight",A.lR)}let Qs=(.14+.05*At(k,3))*Q,Ri=Pe("smile",k)*Q,ci=Pe("brow",k)*Q,ps=Pe("think",k)*Q;ht=ci;let ms=Pe("swallow",k)*Q;lt("EyeSquintLeft",Qs+.14*ei+.16*Ri+.12*ps),lt("EyeSquintRight",Qs*.85+.14*mn+.14*Ri+.12*ps),Ht.uPupil.value=.13+.05*At(k*1.6,31)*Q,lt("BrowInnerUp",ve(.05*At(k,12)*Q+.07*rt+.24*ci)),lt("BrowOuterUpLeft",ve(.05*At(k*.8,15)*Q+.06*rt+.3*ci)),lt("BrowOuterUpRight",ve(.04*At(k*.8,17)*Q+.06*rt+.22*ci)),lt("BrowDownLeft",ve(.05*At(k*.7,20)*Q+.05*ei+.22*ps)),lt("BrowDownRight",ve(.05*At(k*.7,20.4)*Q+.05*mn+.25*ps)),lt("MouthSmileLeft",ve(((.035+.03*At(k*.6,23))*Q+.2*Ri)*(1-rt))),lt("MouthSmileRight",ve(((.025+.03*At(k*.6,23.5))*Q+.15*Ri)*(1-rt)));let An=ve(.12*At(k*.5,27)*Q+.45*ms+.12*ps)*(1-ve(rt*5));lt("MouthPressLeft",An),lt("MouthPressRight",An),lt("NosetrilInflated",.22*It*(Ft<.4?1:.6)),A.lip+=(rt-A.lip)*(1-Math.exp(-B*26));let Cn=A.lip,tr=rt*(.72-.02*rt)+(.005*It+.02*Math.max(0,A.deep-1.5)*It+.02*ms)*(1-rt);lt("JawOpen",tr),lt("AA_VI_10_aa",.12*rt+.26*rt*rt),lt("MouthRound",.95*(.45*rt+.55*Cn)-.1*Cn*Cn),lt("Cheek_Suck",.12*Cn*Cn),lt("LipsPart",ve(rt*6)*(1-rt)*.08),Ht.uJaw.value=ve(rt);let Pi=.14*Cn+.06*Cn*Cn,er=.05*Cn+.1*Cn*Cn;lt("MouthLowerDownLeft",Pi),lt("MouthLowerDownRight",Pi),lt("MouthUpperUpLeft",er),lt("MouthUpperUpRight",er),Ht.uLid.value.set(ei,mn);{let ft=(y.Neck.rotation.y+y.Head.rotation.y)/1.1,zt=(y.Neck.rotation.x+y.Head.rotation.x)/.5,Bt=ee=>ve(ee)*ve(ee)*(3-2*ve(ee));Ht.uN.value.set(1.45*ve(zt*1.1),1.5*ve(-ft*1.15),1.5*ve(ft*1.15),.3+.42*Bt(-zt*1.3)+.3*Pe("swallow",k)*A.amt)}$(),J(B)}window.__posed=()=>L.w>0||G.isPosed();let Ye=(B,k)=>{let W=Hn("#"+B),Q=Hn("#"+B+"V"),rt=()=>{Q.textContent=W.value+"%",W.style.setProperty("--p",W.value+"%"),k(W.value/100)};return W.addEventListener("input",rt),rt(),Ft=>{W.value=Math.round(Ft*100),rt()}};Ye("mouth",B=>{A.target=B});let yn=Ye("lidA",B=>{A.lidR=1-B}),Ai=Ye("lidB",B=>{A.lidL=1-B}),ke=Hn("#ball"),Gn=ke.getContext("2d"),Ci=.5,Wi=.42,On=1.75,Rr=()=>{let B=Math.min(2,devicePixelRatio||1),k=Math.round(104*B);ke.width!==k&&(ke.width=ke.height=k);let W=Gn,Q=k/2-2*B,rt=k/2;W.clearRect(0,0,k,k);let Ft=W.createRadialGradient(rt-Q*.3,rt-Q*.38,Q*.08,rt,rt,Q);Ft.addColorStop(0,"#f4eee6"),Ft.addColorStop(.62,"#d9cfc5"),Ft.addColorStop(1,"#83766e"),W.fillStyle=Ft,W.beginPath(),W.arc(rt,rt,Q,0,7),W.fill();let It=A.ex*On,Vt=A.ey*On,se=(ue,le)=>{let be=Math.sin(ue)*Math.cos(le),Me=Math.sin(ue)*Math.sin(le),Se=Math.cos(ue),Ze=Me*Math.cos(Vt)+Se*Math.sin(Vt),zn=Se*Math.cos(Vt)-Me*Math.sin(Vt);return[rt+Q*(be*Math.cos(It)+zn*Math.sin(It)),rt-Q*Ze]},$t=ue=>{W.beginPath();for(let le=0;le<=48;le++)W.lineTo(...se(ue,le/48*Math.PI*2));W.closePath()};$t(.5),W.fillStyle="#3a3c2c",W.fill(),$t(.45),W.fillStyle="#7d7a52",W.fill(),W.strokeStyle="#b2a672",W.lineWidth=B*.8,W.beginPath();for(let ue=0;ue<40;ue++){let le=ue/40*Math.PI*2;W.moveTo(...se(.22,le)),W.lineTo(...se(.4+.03*Math.sin(ue*2.4),le))}W.stroke(),$t(.2),W.fillStyle="#0c0c0b",W.fill(),W.fillStyle="#ffffffd9",W.beginPath(),W.arc(rt+Q*(Math.sin(It)*.8-.13),rt-Q*(Math.sin(Vt)*.8+.15),Q*.07,0,7),W.fill()},Wn=(B,k)=>{A.ex=ve(B,-Ci,Ci),A.ey=ve(k,-Wi,Wi),Rr()},ti=null;ke.addEventListener("pointerdown",B=>{ti=[B.clientX,B.clientY,A.ex,A.ey],ke.setPointerCapture(B.pointerId)}),ke.addEventListener("pointermove",B=>{ti&&Wn(ti[2]+(B.clientX-ti[0])/52/On,ti[3]-(B.clientY-ti[1])/52/On)});for(let B of["pointerup","pointercancel"])ke.addEventListener(B,()=>{ti=null});ke.addEventListener("dblclick",()=>Wn(0,0)),ke.addEventListener("keydown",B=>{let k={ArrowLeft:[-.05,0],ArrowRight:[.05,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Home:[-A.ex,-A.ey]}[B.key];k&&(Wn(A.ex+k[0],A.ey+k[1]),B.preventDefault())});let js=Hn("#idle");js.onclick=()=>{A.idle=!A.idle,js.setAttribute("aria-pressed",A.idle),document.body.classList.toggle("manual",!A.idle),G.up(),A.idle?A.blinkAt=Rt+dt(.6,1.6):(A.blinkT=-1,yn(1-.107),Ai(1-.115)),f()};let Pr=Hn("#autoEyes");Pr.onclick=()=>{A.eyes=!A.eyes,Pr.setAttribute("aria-pressed",A.eyes),document.body.classList.toggle("eyesOff",!A.eyes),A.eyes||Wn(A.gx,A.gy)},Hn("#reset").onclick=()=>{Y(0,0),v.tz=0,L.home(),L.stop(),h()},Hn("#unpose").onclick=()=>{G.reset(),Y(0,0),Wn(0,0),yn(1-.107),Ai(1-.115)};let Ir=Hn("#touchPose");Ir.onclick=()=>{K=!K,Ir.setAttribute("aria-pressed",K)};let fs=Hn("#dots"),w=new Z,q=!1,it=()=>{let B=ct();if(!B&&!q)return;if(q=B,fs.hidden=!B,!B){N.style.cursor="";return}let k=G.parts().filter(Q=>Q.dot),W=G.drag||mt&&G.pick(...mt);for(N.style.cursor=G.drag?"grabbing":W?"grab":"default";fs.children.length<k.length;)fs.append(document.createElement("i"));k.forEach((Q,rt)=>{let Ft=fs.children[rt];w.copy(Q.dot).project(l),Ft.style.transform=`translate(${(w.x*.5+.5)*innerWidth}px,${(.5-w.y*.5)*innerHeight}px)`;let It=W&&W.k===Q.k&&W.A===Q.A;Ft.className=It?"on":"",Ft.dataset.n=It?Q.name:""})};f();let nt=0,X=performance.now(),Rt=0,Ot=16,Gt=16,Xt=0,te=Math.min(devicePixelRatio,1.5);window.__head={rate:()=>[+Ot.toFixed(1),+Gt.toFixed(1),te],dance:L,floor:z,pose:G,look:Wn,showDots:it,bd:_t,U:Ht,uj:B=>{Ht.uJaw.value=B},blend:()=>{$(),J(-1)},foldA:Nt,hair:Et,turn:v,aim:Y,by:y,scene:s,meshes:qt,st:A,step:Ve,inf:ot,I:Wt,cam:l,ctl:c,home:h,r:n,key:o,frozen:!1,post:u,render:()=>u.render(s,Le(),0,ye())};let ae=new Z(...e.bones.find(B=>B.name==="Head").pos),Zt=new Z,ye=()=>Zt.set(0,.1,.01).applyMatrix4(y.Head.matrixWorld),Ie=new Z,Le=()=>Ie.set(0,.09,.095).applyMatrix4(y.Head.matrixWorld);Gi("built"),await yt,Gi("compiled"),X=performance.now(),Hn("#load").remove(),Gi("ready"),Qn.maps&&setTimeout(()=>L.preload?.(),1500),n.setAnimationLoop(B=>{let k=(B-X)/1e3,W=Math.min(.05,k);B-X<180&&(Ot+=(B-X-Ot)*.03),X=B,L.w>0&&!nt?nt=te:L.w===0&&nt&&(te!==nt&&(te=nt,n.setPixelRatio(te)),nt=0,Ot=16,Xt=0),k>.003&&k<.05&&(Gt+=(k*1e3-Gt)*(k*1e3<Gt?.2:5e-4)),++Xt>90&&te>1&&Ot>19&&(Et.budget>.8?Et.budget=.78:(te=Math.max(Ot>21?1:1.5,te-.25),n.setPixelRatio(te)),Xt=0),__head.frozen||(Rt+=W,Ve(W,Rt,k)),__head.frozen||L.camera(Math.min(.25,k)),c.update(),z(),__head.frozen||Et.update(k>.25?0:W),Et.view(l,n.domElement.height);{let Q=Zt.setFromMatrixPosition(y.Head.matrixWorld);Q.sub(ae);let rt=Q.length(),Ft=rt>.08?1-.08/rt:0;o.target.position.set(Q.x*Ft,1.62+Q.y*Ft,Q.z*Ft),o.position.set(.95+Q.x*Ft,2.45+Q.y*Ft,1.5+Q.z*Ft)}u.render(s,Le(),Rt,ye()),it()})}B0().catch(i=>{console.error(i),Hn("#load").textContent="Could not load the head: "+i.message})});k0();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
