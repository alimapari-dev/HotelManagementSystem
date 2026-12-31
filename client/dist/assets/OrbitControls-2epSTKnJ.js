import{v as it,_ as ue}from"./constants-BK2oRaek.js";import{r as E}from"./index-L746punS.js";import{V as _,aX as Ve,a2 as Ge,al as ye,v as C,P as Ee,aY as K,aZ as q,a_ as At,d as Lt,a$ as Ot,q as Ze,b0 as _e,ar as $,b1 as Pt,w as Ae,p as ot,g as Mt,U as Xe,b2 as Ke,b as Tt,f as Q,b3 as Dt,e as Ut,M as jt,u as W,c as zt,b4 as Ct,a as It}from"./react-three-fiber.esm-FVLMveQm.js";const st=it>=125?"uv1":"uv2";var Rt=Object.defineProperty,Nt=(u,n,i)=>n in u?Rt(u,n,{enumerable:!0,configurable:!0,writable:!0,value:i}):u[n]=i,Bt=(u,n,i)=>(Nt(u,n+"",i),i);class Ht{constructor(){Bt(this,"_listeners")}addEventListener(n,i){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[n]===void 0&&(e[n]=[]),e[n].indexOf(i)===-1&&e[n].push(i)}hasEventListener(n,i){if(this._listeners===void 0)return!1;const e=this._listeners;return e[n]!==void 0&&e[n].indexOf(i)!==-1}removeEventListener(n,i){if(this._listeners===void 0)return;const o=this._listeners[n];if(o!==void 0){const a=o.indexOf(i);a!==-1&&o.splice(a,1)}}dispatchEvent(n){if(this._listeners===void 0)return;const e=this._listeners[n.type];if(e!==void 0){n.target=this;const o=e.slice(0);for(let a=0,m=o.length;a<m;a++)o[a].call(this,n);n.target=null}}}var kt=Object.defineProperty,Ft=(u,n,i)=>n in u?kt(u,n,{enumerable:!0,configurable:!0,writable:!0,value:i}):u[n]=i,l=(u,n,i)=>(Ft(u,typeof n!="symbol"?n+"":n,i),i);const re=new At,qe=new Lt,Yt=Math.cos(70*(Math.PI/180)),$e=(u,n)=>(u%n+n)%n;let Wt=class extends Ht{constructor(n,i){super(),l(this,"object"),l(this,"domElement"),l(this,"enabled",!0),l(this,"target",new _),l(this,"minDistance",0),l(this,"maxDistance",1/0),l(this,"minZoom",0),l(this,"maxZoom",1/0),l(this,"minPolarAngle",0),l(this,"maxPolarAngle",Math.PI),l(this,"minAzimuthAngle",-1/0),l(this,"maxAzimuthAngle",1/0),l(this,"enableDamping",!1),l(this,"dampingFactor",.05),l(this,"enableZoom",!0),l(this,"zoomSpeed",1),l(this,"enableRotate",!0),l(this,"rotateSpeed",1),l(this,"enablePan",!0),l(this,"panSpeed",1),l(this,"screenSpacePanning",!0),l(this,"keyPanSpeed",7),l(this,"zoomToCursor",!1),l(this,"autoRotate",!1),l(this,"autoRotateSpeed",2),l(this,"reverseOrbit",!1),l(this,"reverseHorizontalOrbit",!1),l(this,"reverseVerticalOrbit",!1),l(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),l(this,"mouseButtons",{LEFT:K.ROTATE,MIDDLE:K.DOLLY,RIGHT:K.PAN}),l(this,"touches",{ONE:q.ROTATE,TWO:q.DOLLY_PAN}),l(this,"target0"),l(this,"position0"),l(this,"zoom0"),l(this,"_domElementKeyEvents",null),l(this,"getPolarAngle"),l(this,"getAzimuthalAngle"),l(this,"setPolarAngle"),l(this,"setAzimuthalAngle"),l(this,"getDistance"),l(this,"getZoomScale"),l(this,"listenToKeyEvents"),l(this,"stopListenToKeyEvents"),l(this,"saveState"),l(this,"reset"),l(this,"update"),l(this,"connect"),l(this,"dispose"),l(this,"dollyIn"),l(this,"dollyOut"),l(this,"getScale"),l(this,"setScale"),this.object=n,this.domElement=i,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>f.phi,this.getAzimuthalAngle=()=>f.theta,this.setPolarAngle=t=>{let s=$e(t,2*Math.PI),c=f.phi;c<0&&(c+=2*Math.PI),s<0&&(s+=2*Math.PI);let b=Math.abs(s-c);2*Math.PI-b<b&&(s<c?s+=2*Math.PI:c+=2*Math.PI),h.phi=s-c,e.update()},this.setAzimuthalAngle=t=>{let s=$e(t,2*Math.PI),c=f.theta;c<0&&(c+=2*Math.PI),s<0&&(s+=2*Math.PI);let b=Math.abs(s-c);2*Math.PI-b<b&&(s<c?s+=2*Math.PI:c+=2*Math.PI),h.theta=s-c,e.update()},this.getDistance=()=>e.object.position.distanceTo(e.target),this.listenToKeyEvents=t=>{t.addEventListener("keydown",ge),this._domElementKeyEvents=t},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",ge),this._domElementKeyEvents=null},this.saveState=()=>{e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=()=>{e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(o),e.update(),d=r.NONE},this.update=(()=>{const t=new _,s=new _(0,1,0),c=new Ge().setFromUnitVectors(n.up,s),b=c.clone().invert(),A=new _,k=new Ge,V=2*Math.PI;return function(){const We=e.object.position;c.setFromUnitVectors(n.up,s),b.copy(c).invert(),t.copy(We).sub(e.target),t.applyQuaternion(c),f.setFromVector3(t),e.autoRotate&&d===r.NONE&&fe(lt()),e.enableDamping?(f.theta+=h.theta*e.dampingFactor,f.phi+=h.phi*e.dampingFactor):(f.theta+=h.theta,f.phi+=h.phi);let F=e.minAzimuthAngle,Y=e.maxAzimuthAngle;isFinite(F)&&isFinite(Y)&&(F<-Math.PI?F+=V:F>Math.PI&&(F-=V),Y<-Math.PI?Y+=V:Y>Math.PI&&(Y-=V),F<=Y?f.theta=Math.max(F,Math.min(Y,f.theta)):f.theta=f.theta>(F+Y)/2?Math.max(F,f.theta):Math.min(Y,f.theta)),f.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,f.phi)),f.makeSafe(),e.enableDamping===!0?e.target.addScaledVector(j,e.dampingFactor):e.target.add(j),e.zoomToCursor&&R||e.object.isOrthographicCamera?f.radius=me(f.radius):f.radius=me(f.radius*w),t.setFromSpherical(f),t.applyQuaternion(b),We.copy(e.target).add(t),e.object.matrixAutoUpdate||e.object.updateMatrix(),e.object.lookAt(e.target),e.enableDamping===!0?(h.theta*=1-e.dampingFactor,h.phi*=1-e.dampingFactor,j.multiplyScalar(1-e.dampingFactor)):(h.set(0,0,0),j.set(0,0,0));let te=!1;if(e.zoomToCursor&&R){let ne=null;if(e.object instanceof Ee&&e.object.isPerspectiveCamera){const ie=t.length();ne=me(ie*w);const ae=ie-ne;e.object.position.addScaledVector(J,ae),e.object.updateMatrixWorld()}else if(e.object.isOrthographicCamera){const ie=new _(I.x,I.y,0);ie.unproject(e.object),e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/w)),e.object.updateProjectionMatrix(),te=!0;const ae=new _(I.x,I.y,0);ae.unproject(e.object),e.object.position.sub(ae).add(ie),e.object.updateMatrixWorld(),ne=t.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),e.zoomToCursor=!1;ne!==null&&(e.screenSpacePanning?e.target.set(0,0,-1).transformDirection(e.object.matrix).multiplyScalar(ne).add(e.object.position):(re.origin.copy(e.object.position),re.direction.set(0,0,-1).transformDirection(e.object.matrix),Math.abs(e.object.up.dot(re.direction))<Yt?n.lookAt(e.target):(qe.setFromNormalAndCoplanarPoint(e.object.up,e.target),re.intersectPlane(qe,e.target))))}else e.object instanceof ye&&e.object.isOrthographicCamera&&(te=w!==1,te&&(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/w)),e.object.updateProjectionMatrix()));return w=1,R=!1,te||A.distanceToSquared(e.object.position)>x||8*(1-k.dot(e.object.quaternion))>x?(e.dispatchEvent(o),A.copy(e.object.position),k.copy(e.object.quaternion),te=!1,!0):!1}})(),this.connect=t=>{e.domElement=t,e.domElement.style.touchAction="none",e.domElement.addEventListener("contextmenu",Fe),e.domElement.addEventListener("pointerdown",He),e.domElement.addEventListener("pointercancel",ee),e.domElement.addEventListener("wheel",ke)},this.dispose=()=>{var t,s,c,b,A,k;e.domElement&&(e.domElement.style.touchAction="auto"),(t=e.domElement)==null||t.removeEventListener("contextmenu",Fe),(s=e.domElement)==null||s.removeEventListener("pointerdown",He),(c=e.domElement)==null||c.removeEventListener("pointercancel",ee),(b=e.domElement)==null||b.removeEventListener("wheel",ke),(A=e.domElement)==null||A.ownerDocument.removeEventListener("pointermove",be),(k=e.domElement)==null||k.ownerDocument.removeEventListener("pointerup",ee),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",ge)};const e=this,o={type:"change"},a={type:"start"},m={type:"end"},r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let d=r.NONE;const x=1e-6,f=new Ve,h=new Ve;let w=1;const j=new _,L=new C,D=new C,U=new C,O=new C,z=new C,p=new C,y=new C,S=new C,v=new C,J=new _,I=new C;let R=!1;const g=[],oe={};function lt(){return 2*Math.PI/60/60*e.autoRotateSpeed}function G(){return Math.pow(.95,e.zoomSpeed)}function fe(t){e.reverseOrbit||e.reverseHorizontalOrbit?h.theta+=t:h.theta-=t}function Pe(t){e.reverseOrbit||e.reverseVerticalOrbit?h.phi+=t:h.phi-=t}const Me=(()=>{const t=new _;return function(c,b){t.setFromMatrixColumn(b,0),t.multiplyScalar(-c),j.add(t)}})(),Te=(()=>{const t=new _;return function(c,b){e.screenSpacePanning===!0?t.setFromMatrixColumn(b,1):(t.setFromMatrixColumn(b,0),t.crossVectors(e.object.up,t)),t.multiplyScalar(c),j.add(t)}})(),X=(()=>{const t=new _;return function(c,b){const A=e.domElement;if(A&&e.object instanceof Ee&&e.object.isPerspectiveCamera){const k=e.object.position;t.copy(k).sub(e.target);let V=t.length();V*=Math.tan(e.object.fov/2*Math.PI/180),Me(2*c*V/A.clientHeight,e.object.matrix),Te(2*b*V/A.clientHeight,e.object.matrix)}else A&&e.object instanceof ye&&e.object.isOrthographicCamera?(Me(c*(e.object.right-e.object.left)/e.object.zoom/A.clientWidth,e.object.matrix),Te(b*(e.object.top-e.object.bottom)/e.object.zoom/A.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}})();function pe(t){e.object instanceof Ee&&e.object.isPerspectiveCamera||e.object instanceof ye&&e.object.isOrthographicCamera?w=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function se(t){pe(w/t)}function he(t){pe(w*t)}function De(t){if(!e.zoomToCursor||!e.domElement)return;R=!0;const s=e.domElement.getBoundingClientRect(),c=t.clientX-s.left,b=t.clientY-s.top,A=s.width,k=s.height;I.x=c/A*2-1,I.y=-(b/k)*2+1,J.set(I.x,I.y,1).unproject(e.object).sub(e.object.position).normalize()}function me(t){return Math.max(e.minDistance,Math.min(e.maxDistance,t))}function Ue(t){L.set(t.clientX,t.clientY)}function ct(t){De(t),y.set(t.clientX,t.clientY)}function je(t){O.set(t.clientX,t.clientY)}function dt(t){D.set(t.clientX,t.clientY),U.subVectors(D,L).multiplyScalar(e.rotateSpeed);const s=e.domElement;s&&(fe(2*Math.PI*U.x/s.clientHeight),Pe(2*Math.PI*U.y/s.clientHeight)),L.copy(D),e.update()}function ut(t){S.set(t.clientX,t.clientY),v.subVectors(S,y),v.y>0?se(G()):v.y<0&&he(G()),y.copy(S),e.update()}function ft(t){z.set(t.clientX,t.clientY),p.subVectors(z,O).multiplyScalar(e.panSpeed),X(p.x,p.y),O.copy(z),e.update()}function pt(t){De(t),t.deltaY<0?he(G()):t.deltaY>0&&se(G()),e.update()}function ht(t){let s=!1;switch(t.code){case e.keys.UP:X(0,e.keyPanSpeed),s=!0;break;case e.keys.BOTTOM:X(0,-e.keyPanSpeed),s=!0;break;case e.keys.LEFT:X(e.keyPanSpeed,0),s=!0;break;case e.keys.RIGHT:X(-e.keyPanSpeed,0),s=!0;break}s&&(t.preventDefault(),e.update())}function ze(){if(g.length==1)L.set(g[0].pageX,g[0].pageY);else{const t=.5*(g[0].pageX+g[1].pageX),s=.5*(g[0].pageY+g[1].pageY);L.set(t,s)}}function Ce(){if(g.length==1)O.set(g[0].pageX,g[0].pageY);else{const t=.5*(g[0].pageX+g[1].pageX),s=.5*(g[0].pageY+g[1].pageY);O.set(t,s)}}function Ie(){const t=g[0].pageX-g[1].pageX,s=g[0].pageY-g[1].pageY,c=Math.sqrt(t*t+s*s);y.set(0,c)}function mt(){e.enableZoom&&Ie(),e.enablePan&&Ce()}function bt(){e.enableZoom&&Ie(),e.enableRotate&&ze()}function Re(t){if(g.length==1)D.set(t.pageX,t.pageY);else{const c=ve(t),b=.5*(t.pageX+c.x),A=.5*(t.pageY+c.y);D.set(b,A)}U.subVectors(D,L).multiplyScalar(e.rotateSpeed);const s=e.domElement;s&&(fe(2*Math.PI*U.x/s.clientHeight),Pe(2*Math.PI*U.y/s.clientHeight)),L.copy(D)}function Ne(t){if(g.length==1)z.set(t.pageX,t.pageY);else{const s=ve(t),c=.5*(t.pageX+s.x),b=.5*(t.pageY+s.y);z.set(c,b)}p.subVectors(z,O).multiplyScalar(e.panSpeed),X(p.x,p.y),O.copy(z)}function Be(t){const s=ve(t),c=t.pageX-s.x,b=t.pageY-s.y,A=Math.sqrt(c*c+b*b);S.set(0,A),v.set(0,Math.pow(S.y/y.y,e.zoomSpeed)),se(v.y),y.copy(S)}function gt(t){e.enableZoom&&Be(t),e.enablePan&&Ne(t)}function vt(t){e.enableZoom&&Be(t),e.enableRotate&&Re(t)}function He(t){var s,c;e.enabled!==!1&&(g.length===0&&((s=e.domElement)==null||s.ownerDocument.addEventListener("pointermove",be),(c=e.domElement)==null||c.ownerDocument.addEventListener("pointerup",ee)),xt(t),t.pointerType==="touch"?wt(t):yt(t))}function be(t){e.enabled!==!1&&(t.pointerType==="touch"?St(t):Et(t))}function ee(t){var s,c,b;_t(t),g.length===0&&((s=e.domElement)==null||s.releasePointerCapture(t.pointerId),(c=e.domElement)==null||c.ownerDocument.removeEventListener("pointermove",be),(b=e.domElement)==null||b.ownerDocument.removeEventListener("pointerup",ee)),e.dispatchEvent(m),d=r.NONE}function yt(t){let s;switch(t.button){case 0:s=e.mouseButtons.LEFT;break;case 1:s=e.mouseButtons.MIDDLE;break;case 2:s=e.mouseButtons.RIGHT;break;default:s=-1}switch(s){case K.DOLLY:if(e.enableZoom===!1)return;ct(t),d=r.DOLLY;break;case K.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(e.enablePan===!1)return;je(t),d=r.PAN}else{if(e.enableRotate===!1)return;Ue(t),d=r.ROTATE}break;case K.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(e.enableRotate===!1)return;Ue(t),d=r.ROTATE}else{if(e.enablePan===!1)return;je(t),d=r.PAN}break;default:d=r.NONE}d!==r.NONE&&e.dispatchEvent(a)}function Et(t){if(e.enabled!==!1)switch(d){case r.ROTATE:if(e.enableRotate===!1)return;dt(t);break;case r.DOLLY:if(e.enableZoom===!1)return;ut(t);break;case r.PAN:if(e.enablePan===!1)return;ft(t);break}}function ke(t){e.enabled===!1||e.enableZoom===!1||d!==r.NONE&&d!==r.ROTATE||(t.preventDefault(),e.dispatchEvent(a),pt(t),e.dispatchEvent(m))}function ge(t){e.enabled===!1||e.enablePan===!1||ht(t)}function wt(t){switch(Ye(t),g.length){case 1:switch(e.touches.ONE){case q.ROTATE:if(e.enableRotate===!1)return;ze(),d=r.TOUCH_ROTATE;break;case q.PAN:if(e.enablePan===!1)return;Ce(),d=r.TOUCH_PAN;break;default:d=r.NONE}break;case 2:switch(e.touches.TWO){case q.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;mt(),d=r.TOUCH_DOLLY_PAN;break;case q.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;bt(),d=r.TOUCH_DOLLY_ROTATE;break;default:d=r.NONE}break;default:d=r.NONE}d!==r.NONE&&e.dispatchEvent(a)}function St(t){switch(Ye(t),d){case r.TOUCH_ROTATE:if(e.enableRotate===!1)return;Re(t),e.update();break;case r.TOUCH_PAN:if(e.enablePan===!1)return;Ne(t),e.update();break;case r.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;gt(t),e.update();break;case r.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;vt(t),e.update();break;default:d=r.NONE}}function Fe(t){e.enabled!==!1&&t.preventDefault()}function xt(t){g.push(t)}function _t(t){delete oe[t.pointerId];for(let s=0;s<g.length;s++)if(g[s].pointerId==t.pointerId){g.splice(s,1);return}}function Ye(t){let s=oe[t.pointerId];s===void 0&&(s=new C,oe[t.pointerId]=s),s.set(t.pageX,t.pageY)}function ve(t){const s=t.pointerId===g[0].pointerId?g[1]:g[0];return oe[s.pointerId]}this.dollyIn=(t=G())=>{he(t),e.update()},this.dollyOut=(t=G())=>{se(t),e.update()},this.getScale=()=>w,this.setScale=t=>{pe(t),e.update()},this.getZoomScale=()=>G(),i!==void 0&&this.connect(i),this.update()}};const Qe=new Ae,le=new _;class Le extends Ot{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const n=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],e=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(e),this.setAttribute("position",new Ze(n,3)),this.setAttribute("uv",new Ze(i,2))}applyMatrix4(n){const i=this.attributes.instanceStart,e=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(n),e.applyMatrix4(n),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(n){let i;n instanceof Float32Array?i=n:Array.isArray(n)&&(i=new Float32Array(n));const e=new _e(i,6,1);return this.setAttribute("instanceStart",new $(e,3,0)),this.setAttribute("instanceEnd",new $(e,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(n,i=3){let e;n instanceof Float32Array?e=n:Array.isArray(n)&&(e=new Float32Array(n));const o=new _e(e,i*2,1);return this.setAttribute("instanceColorStart",new $(o,i,0)),this.setAttribute("instanceColorEnd",new $(o,i,i)),this}fromWireframeGeometry(n){return this.setPositions(n.attributes.position.array),this}fromEdgesGeometry(n){return this.setPositions(n.attributes.position.array),this}fromMesh(n){return this.fromWireframeGeometry(new Pt(n.geometry)),this}fromLineSegments(n){const i=n.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ae);const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;n!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(n),Qe.setFromBufferAttribute(i),this.boundingBox.union(Qe))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ot),this.boundingBox===null&&this.computeBoundingBox();const n=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(n!==void 0&&i!==void 0){const e=this.boundingSphere.center;this.boundingBox.getCenter(e);let o=0;for(let a=0,m=n.count;a<m;a++)le.fromBufferAttribute(n,a),o=Math.max(o,e.distanceToSquared(le)),le.fromBufferAttribute(i,a),o=Math.max(o,e.distanceToSquared(le));this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(n){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(n)}}class at extends Le{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(n){const i=n.length-3,e=new Float32Array(2*i);for(let o=0;o<i;o+=3)e[2*o]=n[o],e[2*o+1]=n[o+1],e[2*o+2]=n[o+2],e[2*o+3]=n[o+3],e[2*o+4]=n[o+4],e[2*o+5]=n[o+5];return super.setPositions(e),this}setColors(n,i=3){const e=n.length-i,o=new Float32Array(2*e);if(i===3)for(let a=0;a<e;a+=i)o[2*a]=n[a],o[2*a+1]=n[a+1],o[2*a+2]=n[a+2],o[2*a+3]=n[a+3],o[2*a+4]=n[a+4],o[2*a+5]=n[a+5];else for(let a=0;a<e;a+=i)o[2*a]=n[a],o[2*a+1]=n[a+1],o[2*a+2]=n[a+2],o[2*a+3]=n[a+3],o[2*a+4]=n[a+4],o[2*a+5]=n[a+5],o[2*a+6]=n[a+6],o[2*a+7]=n[a+7];return super.setColors(o,i),this}fromLine(n){const i=n.geometry;return this.setPositions(i.attributes.position.array),this}}class Oe extends Mt{constructor(n){super({type:"LineMaterial",uniforms:Xe.clone(Xe.merge([Ke.common,Ke.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new C(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${it>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(i){this.uniforms.diffuse.value=i}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(i){i===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(i){this.uniforms.linewidth.value=i}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(i){!!i!="USE_DASH"in this.defines&&(this.needsUpdate=!0),i===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(i){this.uniforms.dashScale.value=i}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(i){this.uniforms.dashSize.value=i}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(i){this.uniforms.dashOffset.value=i}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(i){this.uniforms.gapSize.value=i}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(i){this.uniforms.opacity.value=i}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(i){this.uniforms.resolution.value.copy(i)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(i){!!i!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),i===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(n)}}const we=new Q,Je=new _,et=new _,P=new Q,M=new Q,N=new Q,Se=new _,xe=new Ut,T=new Dt,tt=new _,ce=new Ae,de=new ot,B=new Q;let H,Z;function nt(u,n,i){return B.set(0,0,-n,1).applyMatrix4(u.projectionMatrix),B.multiplyScalar(1/B.w),B.x=Z/i.width,B.y=Z/i.height,B.applyMatrix4(u.projectionMatrixInverse),B.multiplyScalar(1/B.w),Math.abs(Math.max(B.x,B.y))}function Vt(u,n){const i=u.matrixWorld,e=u.geometry,o=e.attributes.instanceStart,a=e.attributes.instanceEnd,m=Math.min(e.instanceCount,o.count);for(let r=0,d=m;r<d;r++){T.start.fromBufferAttribute(o,r),T.end.fromBufferAttribute(a,r),T.applyMatrix4(i);const x=new _,f=new _;H.distanceSqToSegment(T.start,T.end,f,x),f.distanceTo(x)<Z*.5&&n.push({point:f,pointOnLine:x,distance:H.origin.distanceTo(f),object:u,face:null,faceIndex:r,uv:null,[st]:null})}}function Gt(u,n,i){const e=n.projectionMatrix,a=u.material.resolution,m=u.matrixWorld,r=u.geometry,d=r.attributes.instanceStart,x=r.attributes.instanceEnd,f=Math.min(r.instanceCount,d.count),h=-n.near;H.at(1,N),N.w=1,N.applyMatrix4(n.matrixWorldInverse),N.applyMatrix4(e),N.multiplyScalar(1/N.w),N.x*=a.x/2,N.y*=a.y/2,N.z=0,Se.copy(N),xe.multiplyMatrices(n.matrixWorldInverse,m);for(let w=0,j=f;w<j;w++){if(P.fromBufferAttribute(d,w),M.fromBufferAttribute(x,w),P.w=1,M.w=1,P.applyMatrix4(xe),M.applyMatrix4(xe),P.z>h&&M.z>h)continue;if(P.z>h){const p=P.z-M.z,y=(P.z-h)/p;P.lerp(M,y)}else if(M.z>h){const p=M.z-P.z,y=(M.z-h)/p;M.lerp(P,y)}P.applyMatrix4(e),M.applyMatrix4(e),P.multiplyScalar(1/P.w),M.multiplyScalar(1/M.w),P.x*=a.x/2,P.y*=a.y/2,M.x*=a.x/2,M.y*=a.y/2,T.start.copy(P),T.start.z=0,T.end.copy(M),T.end.z=0;const D=T.closestPointToPointParameter(Se,!0);T.at(D,tt);const U=jt.lerp(P.z,M.z,D),O=U>=-1&&U<=1,z=Se.distanceTo(tt)<Z*.5;if(O&&z){T.start.fromBufferAttribute(d,w),T.end.fromBufferAttribute(x,w),T.start.applyMatrix4(m),T.end.applyMatrix4(m);const p=new _,y=new _;H.distanceSqToSegment(T.start,T.end,y,p),i.push({point:y,pointOnLine:p,distance:H.origin.distanceTo(y),object:u,face:null,faceIndex:w,uv:null,[st]:null})}}}class rt extends Tt{constructor(n=new Le,i=new Oe({color:Math.random()*16777215})){super(n,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const n=this.geometry,i=n.attributes.instanceStart,e=n.attributes.instanceEnd,o=new Float32Array(2*i.count);for(let m=0,r=0,d=i.count;m<d;m++,r+=2)Je.fromBufferAttribute(i,m),et.fromBufferAttribute(e,m),o[r]=r===0?0:o[r-1],o[r+1]=o[r]+Je.distanceTo(et);const a=new _e(o,2,1);return n.setAttribute("instanceDistanceStart",new $(a,1,0)),n.setAttribute("instanceDistanceEnd",new $(a,1,1)),this}raycast(n,i){const e=this.material.worldUnits,o=n.camera;o===null&&!e&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const a=n.params.Line2!==void 0&&n.params.Line2.threshold||0;H=n.ray;const m=this.matrixWorld,r=this.geometry,d=this.material;Z=d.linewidth+a,r.boundingSphere===null&&r.computeBoundingSphere(),de.copy(r.boundingSphere).applyMatrix4(m);let x;if(e)x=Z*.5;else{const h=Math.max(o.near,de.distanceToPoint(H.origin));x=nt(o,h,d.resolution)}if(de.radius+=x,H.intersectsSphere(de)===!1)return;r.boundingBox===null&&r.computeBoundingBox(),ce.copy(r.boundingBox).applyMatrix4(m);let f;if(e)f=Z*.5;else{const h=Math.max(o.near,ce.distanceToPoint(H.origin));f=nt(o,h,d.resolution)}ce.expandByScalar(f),H.intersectsBox(ce)!==!1&&(e?Vt(this,i):Gt(this,o,i))}onBeforeRender(n){const i=this.material.uniforms;i&&i.resolution&&(n.getViewport(we),this.material.uniforms.resolution.value.set(we.z,we.w))}}class Zt extends rt{constructor(n=new at,i=new Oe({color:Math.random()*16777215})){super(n,i),this.isLine2=!0,this.type="Line2"}}const Xt=E.forwardRef(function({points:n,color:i=16777215,vertexColors:e,linewidth:o,lineWidth:a,segments:m,dashed:r,...d},x){var f,h;const w=W(O=>O.size),j=E.useMemo(()=>m?new rt:new Zt,[m]),[L]=E.useState(()=>new Oe),D=(e==null||(f=e[0])==null?void 0:f.length)===4?4:3,U=E.useMemo(()=>{const O=m?new Le:new at,z=n.map(p=>{const y=Array.isArray(p);return p instanceof _||p instanceof Q?[p.x,p.y,p.z]:p instanceof C?[p.x,p.y,0]:y&&p.length===3?[p[0],p[1],p[2]]:y&&p.length===2?[p[0],p[1],0]:p});if(O.setPositions(z.flat()),e){i=16777215;const p=e.map(y=>y instanceof zt?y.toArray():y);O.setColors(p.flat(),D)}return O},[n,m,e,D]);return E.useLayoutEffect(()=>{j.computeLineDistances()},[n,j]),E.useLayoutEffect(()=>{r?L.defines.USE_DASH="":delete L.defines.USE_DASH,L.needsUpdate=!0},[r,L]),E.useEffect(()=>()=>{U.dispose(),L.dispose()},[U]),E.createElement("primitive",ue({object:j,ref:x},d),E.createElement("primitive",{object:U,attach:"geometry"}),E.createElement("primitive",ue({object:L,attach:"material",color:i,vertexColors:!!e,resolution:[w.width,w.height],linewidth:(h=o??a)!==null&&h!==void 0?h:1,dashed:r,transparent:D===4},d)))}),en=E.forwardRef(({threshold:u=15,geometry:n,...i},e)=>{const o=E.useRef(null);E.useImperativeHandle(e,()=>o.current,[]);const a=E.useMemo(()=>[0,0,0,1,0,0],[]),m=E.useRef(null),r=E.useRef(null);return E.useLayoutEffect(()=>{const d=o.current.parent,x=n??(d==null?void 0:d.geometry);if(!x||m.current===x&&r.current===u)return;m.current=x,r.current=u;const h=new Ct(x,u).attributes.position.array;o.current.geometry.setPositions(h),o.current.geometry.attributes.instanceStart.needsUpdate=!0,o.current.geometry.attributes.instanceEnd.needsUpdate=!0,o.current.computeLineDistances()}),E.createElement(Xt,ue({segments:!0,points:a,ref:o,raycast:()=>null},i))}),tn=E.forwardRef(({makeDefault:u,camera:n,regress:i,domElement:e,enableDamping:o=!0,keyEvents:a=!1,onChange:m,onStart:r,onEnd:d,...x},f)=>{const h=W(v=>v.invalidate),w=W(v=>v.camera),j=W(v=>v.gl),L=W(v=>v.events),D=W(v=>v.setEvents),U=W(v=>v.set),O=W(v=>v.get),z=W(v=>v.performance),p=n||w,y=e||L.connected||j.domElement,S=E.useMemo(()=>new Wt(p),[p]);return It(()=>{S.enabled&&S.update()},-1),E.useEffect(()=>(a&&S.connect(a===!0?y:a),S.connect(y),()=>void S.dispose()),[a,y,i,S,h]),E.useEffect(()=>{const v=R=>{h(),i&&z.regress(),m&&m(R)},J=R=>{r&&r(R)},I=R=>{d&&d(R)};return S.addEventListener("change",v),S.addEventListener("start",J),S.addEventListener("end",I),()=>{S.removeEventListener("start",J),S.removeEventListener("end",I),S.removeEventListener("change",v)}},[m,r,d,S,h,D]),E.useEffect(()=>{if(u){const v=O().controls;return U({controls:S}),()=>U({controls:v})}},[u,S]),E.createElement("primitive",ue({ref:f,object:S,enableDamping:o},x))});export{en as E,tn as O};
