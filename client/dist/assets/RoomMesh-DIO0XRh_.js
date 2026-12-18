import{_ as Ce,v as _t}from"./constants-CdUEx6Yj.js";import{r as f,p as Ut,j as u}from"./index-D5F3_ruk.js";import{u as se,a as ot,D as tt,V as O,b as Z,P as ze,O as De,c as ft,Q as ht,d as we,T as Ee,R as Nt,e as Bt,I as Ht,F as pt,f as nt,g as Me,W as Wt,B as st,h as jt,i as kt,U as mt,j as yt,k as Ft,l as Pe,L as Yt,m as Vt,M as Gt,n as Zt,E as $t,o as Xt,p as Kt}from"./react-three-fiber.esm-m87XVcn6.js";import{e as qt}from"./earcut-DvxMIieZ.js";import{g as Qt}from"./roomGeometry-DD5xAmk0.js";import{g as Jt}from"./roomBounds-AG3M0fPy.js";import{o as Se}from"./ownerModelPalette-CiUnQYOV.js";const Re=new O,rt=new O,en=new O,gt=new Z;function tn(o,t,i){const e=Re.setFromMatrixPosition(o.matrixWorld);e.project(t);const s=i.width/2,r=i.height/2;return[e.x*s+s,-(e.y*r)+r]}function nn(o,t){const i=Re.setFromMatrixPosition(o.matrixWorld),e=rt.setFromMatrixPosition(t.matrixWorld),s=i.sub(e),r=t.getWorldDirection(en);return s.angleTo(r)>Math.PI/2}function on(o,t,i,e){const s=Re.setFromMatrixPosition(o.matrixWorld),r=s.clone();r.project(t),gt.set(r.x,r.y),i.setFromCamera(gt,t);const y=i.intersectObjects(e,!0);if(y.length){const a=y[0].distance;return s.distanceTo(i.ray.origin)<a}return!0}function sn(o,t){if(t instanceof De)return t.zoom;if(t instanceof ze){const i=Re.setFromMatrixPosition(o.matrixWorld),e=rt.setFromMatrixPosition(t.matrixWorld),s=t.fov*Math.PI/180,r=i.distanceTo(e);return 1/(2*Math.tan(s/2)*r)}else return 1}function rn(o,t,i){if(t instanceof ze||t instanceof De){const e=Re.setFromMatrixPosition(o.matrixWorld),s=rt.setFromMatrixPosition(t.matrixWorld),r=e.distanceTo(s),y=(i[1]-i[0])/(t.far-t.near),a=i[1]-y*t.far;return Math.round(y*r+a)}}const it=o=>Math.abs(o)<1e-10?0:o;function Lt(o,t,i=""){let e="matrix3d(";for(let s=0;s!==16;s++)e+=it(t[s]*o.elements[s])+(s!==15?",":")");return i+e}const an=(o=>t=>Lt(t,o))([1,-1,1,1,1,-1,1,1,1,-1,1,1,1,-1,1,1]),cn=(o=>(t,i)=>Lt(t,o(i),"translate(-50%,-50%)"))(o=>[1/o,1/o,1/o,1,-1/o,-1/o,-1/o,-1,1/o,1/o,1/o,1,1,1,1,1]);function ln(o){return o&&typeof o=="object"&&"current"in o}const dn=f.forwardRef(({children:o,eps:t=.001,style:i,className:e,prepend:s,center:r,fullscreen:y,portal:a,distanceFactor:d,sprite:v=!1,transform:h=!1,occlude:p,onOcclude:S,castShadow:C,receiveShadow:T,material:z,geometry:R,zIndexRange:j=[16777271,0],calculatePosition:I=tn,as:g="div",wrapperClass:w,pointerEvents:P="auto",...x},V)=>{const{gl:F,camera:A,scene:c,size:M,raycaster:D,events:N,viewport:$}=se(),[L]=f.useState(()=>document.createElement(g)),q=f.useRef(null),U=f.useRef(null),G=f.useRef(0),Q=f.useRef([0,0]),J=f.useRef(null),pe=f.useRef(null),ae=(a==null?void 0:a.current)||N.connected||F.domElement.parentNode,X=f.useRef(null),me=f.useRef(!1),be=f.useMemo(()=>p&&p!=="blending"||Array.isArray(p)&&p.length&&ln(p[0]),[p]);f.useLayoutEffect(()=>{const Y=F.domElement;p&&p==="blending"?(Y.style.zIndex=`${Math.floor(j[0]/2)}`,Y.style.position="absolute",Y.style.pointerEvents="none"):(Y.style.zIndex=null,Y.style.position=null,Y.style.pointerEvents=null)},[p]),f.useLayoutEffect(()=>{if(U.current){const Y=q.current=Ut.createRoot(L);if(c.updateMatrixWorld(),h)L.style.cssText="position:absolute;top:0;left:0;pointer-events:none;overflow:hidden;";else{const _=I(U.current,A,M);L.style.cssText=`position:absolute;top:0;left:0;transform:translate3d(${_[0]}px,${_[1]}px,0);transform-origin:0 0;`}return ae&&(s?ae.prepend(L):ae.appendChild(L)),()=>{ae&&ae.removeChild(L),Y.unmount()}}},[ae,h]),f.useLayoutEffect(()=>{w&&(L.className=w)},[w]);const Ae=f.useMemo(()=>h?{position:"absolute",top:0,left:0,width:M.width,height:M.height,transformStyle:"preserve-3d",pointerEvents:"none"}:{position:"absolute",transform:r?"translate3d(-50%,-50%,0)":"none",...y&&{top:-M.height/2,left:-M.width/2,width:M.width,height:M.height},...i},[i,r,y,M,h]),Ye=f.useMemo(()=>({position:"absolute",pointerEvents:P}),[P]);f.useLayoutEffect(()=>{if(me.current=!1,h){var Y;(Y=q.current)==null||Y.render(f.createElement("div",{ref:J,style:Ae},f.createElement("div",{ref:pe,style:Ye},f.createElement("div",{ref:V,className:e,style:i,children:o}))))}else{var _;(_=q.current)==null||_.render(f.createElement("div",{ref:V,style:Ae,className:e,children:o}))}});const ue=f.useRef(!0);ot(Y=>{if(U.current){A.updateMatrixWorld(),U.current.updateWorldMatrix(!0,!1);const _=h?Q.current:I(U.current,A,M);if(h||Math.abs(G.current-A.zoom)>t||Math.abs(Q.current[0]-_[0])>t||Math.abs(Q.current[1]-_[1])>t){const ee=nn(U.current,A);let K=!1;be&&(Array.isArray(p)?K=p.map(te=>te.current):p!=="blending"&&(K=[c]));const fe=ue.current;if(K){const te=on(U.current,A,D,K);ue.current=te&&!ee}else ue.current=!ee;fe!==ue.current&&(S?S(!ue.current):L.style.display=ue.current?"block":"none");const xe=Math.floor(j[0]/2),Ve=p?be?[j[0],xe]:[xe-1,0]:j;if(L.style.zIndex=`${rn(U.current,A,Ve)}`,h){const[te,_e]=[M.width/2,M.height/2],ve=A.projectionMatrix.elements[5]*_e,{isOrthographicCamera:Ue,top:Ge,left:Ne,bottom:je,right:ye}=A,Ze=an(A.matrixWorldInverse),$e=Ue?`scale(${ve})translate(${it(-(ye+Ne)/2)}px,${it((Ge+je)/2)}px)`:`translateZ(${ve}px)`;let ne=U.current.matrixWorld;v&&(ne=A.matrixWorldInverse.clone().transpose().copyPosition(ne).scale(U.current.scale),ne.elements[3]=ne.elements[7]=ne.elements[11]=0,ne.elements[15]=1),L.style.width=M.width+"px",L.style.height=M.height+"px",L.style.perspective=Ue?"":`${ve}px`,J.current&&pe.current&&(J.current.style.transform=`${$e}${Ze}translate(${te}px,${_e}px)`,pe.current.style.transform=cn(ne,1/((d||10)/400)))}else{const te=d===void 0?1:sn(U.current,A)*d;L.style.transform=`translate3d(${_[0]}px,${_[1]}px,0) scale(${te})`}Q.current=_,G.current=A.zoom}}if(!be&&X.current&&!me.current)if(h){if(J.current){const _=J.current.children[0];if(_!=null&&_.clientWidth&&_!=null&&_.clientHeight){const{isOrthographicCamera:ee}=A;if(ee||R)x.scale&&(Array.isArray(x.scale)?x.scale instanceof O?X.current.scale.copy(x.scale.clone().divideScalar(1)):X.current.scale.set(1/x.scale[0],1/x.scale[1],1/x.scale[2]):X.current.scale.setScalar(1/x.scale));else{const K=(d||10)/400,fe=_.clientWidth*K,xe=_.clientHeight*K;X.current.scale.set(fe,xe,1)}me.current=!0}}}else{const _=L.children[0];if(_!=null&&_.clientWidth&&_!=null&&_.clientHeight){const ee=1/$.factor,K=_.clientWidth*ee,fe=_.clientHeight*ee;X.current.scale.set(K,fe,1),me.current=!0}X.current.lookAt(Y.camera.position)}});const Ie=f.useMemo(()=>({vertexShader:h?void 0:`
          /*
            This shader is from the THREE's SpriteMaterial.
            We need to turn the backing plane into a Sprite
            (make it always face the camera) if "transfrom"
            is false.
          */
          #include <common>

          void main() {
            vec2 center = vec2(0., 1.);
            float rotation = 0.0;

            // This is somewhat arbitrary, but it seems to work well
            // Need to figure out how to derive this dynamically if it even matters
            float size = 0.03;

            vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
            vec2 scale;
            scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
            scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );

            bool isPerspective = isPerspectiveMatrix( projectionMatrix );
            if ( isPerspective ) scale *= - mvPosition.z;

            vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale * size;
            vec2 rotatedPosition;
            rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
            rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
            mvPosition.xy += rotatedPosition;

            gl_Position = projectionMatrix * mvPosition;
          }
      `,fragmentShader:`
        void main() {
          gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
        }
      `}),[h]);return f.createElement("group",Ce({},x,{ref:U}),p&&!be&&f.createElement("mesh",{castShadow:C,receiveShadow:T,ref:X},R||f.createElement("planeGeometry",null),z||f.createElement("shaderMaterial",{side:tt,vertexShader:Ie.vertexShader,fragmentShader:Ie.fragmentShader})))}),Ot=_t>=125?"uv1":"uv2";var un=Object.defineProperty,fn=(o,t,i)=>t in o?un(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i,hn=(o,t,i)=>(fn(o,t+"",i),i);class pn{constructor(){hn(this,"_listeners")}addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[t]===void 0&&(e[t]=[]),e[t].indexOf(i)===-1&&e[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const e=this._listeners;return e[t]!==void 0&&e[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(i);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const e=this._listeners[t.type];if(e!==void 0){t.target=this;const s=e.slice(0);for(let r=0,y=s.length;r<y;r++)s[r].call(this,t);t.target=null}}}var mn=Object.defineProperty,yn=(o,t,i)=>t in o?mn(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i,m=(o,t,i)=>(yn(o,typeof t!="symbol"?t+"":t,i),i);const He=new Nt,bt=new Bt,gn=Math.cos(70*(Math.PI/180)),xt=(o,t)=>(o%t+t)%t;let bn=class extends pn{constructor(t,i){super(),m(this,"object"),m(this,"domElement"),m(this,"enabled",!0),m(this,"target",new O),m(this,"minDistance",0),m(this,"maxDistance",1/0),m(this,"minZoom",0),m(this,"maxZoom",1/0),m(this,"minPolarAngle",0),m(this,"maxPolarAngle",Math.PI),m(this,"minAzimuthAngle",-1/0),m(this,"maxAzimuthAngle",1/0),m(this,"enableDamping",!1),m(this,"dampingFactor",.05),m(this,"enableZoom",!0),m(this,"zoomSpeed",1),m(this,"enableRotate",!0),m(this,"rotateSpeed",1),m(this,"enablePan",!0),m(this,"panSpeed",1),m(this,"screenSpacePanning",!0),m(this,"keyPanSpeed",7),m(this,"zoomToCursor",!1),m(this,"autoRotate",!1),m(this,"autoRotateSpeed",2),m(this,"reverseOrbit",!1),m(this,"reverseHorizontalOrbit",!1),m(this,"reverseVerticalOrbit",!1),m(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),m(this,"mouseButtons",{LEFT:we.ROTATE,MIDDLE:we.DOLLY,RIGHT:we.PAN}),m(this,"touches",{ONE:Ee.ROTATE,TWO:Ee.DOLLY_PAN}),m(this,"target0"),m(this,"position0"),m(this,"zoom0"),m(this,"_domElementKeyEvents",null),m(this,"getPolarAngle"),m(this,"getAzimuthalAngle"),m(this,"setPolarAngle"),m(this,"setAzimuthalAngle"),m(this,"getDistance"),m(this,"getZoomScale"),m(this,"listenToKeyEvents"),m(this,"stopListenToKeyEvents"),m(this,"saveState"),m(this,"reset"),m(this,"update"),m(this,"connect"),m(this,"dispose"),m(this,"dollyIn"),m(this,"dollyOut"),m(this,"getScale"),m(this,"setScale"),this.object=t,this.domElement=i,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>h.phi,this.getAzimuthalAngle=()=>h.theta,this.setPolarAngle=n=>{let l=xt(n,2*Math.PI),b=h.phi;b<0&&(b+=2*Math.PI),l<0&&(l+=2*Math.PI);let E=Math.abs(l-b);2*Math.PI-E<E&&(l<b?l+=2*Math.PI:b+=2*Math.PI),p.phi=l-b,e.update()},this.setAzimuthalAngle=n=>{let l=xt(n,2*Math.PI),b=h.theta;b<0&&(b+=2*Math.PI),l<0&&(l+=2*Math.PI);let E=Math.abs(l-b);2*Math.PI-E<E&&(l<b?l+=2*Math.PI:b+=2*Math.PI),p.theta=l-b,e.update()},this.getDistance=()=>e.object.position.distanceTo(e.target),this.listenToKeyEvents=n=>{n.addEventListener("keydown",Xe),this._domElementKeyEvents=n},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Xe),this._domElementKeyEvents=null},this.saveState=()=>{e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=()=>{e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(s),e.update(),d=a.NONE},this.update=(()=>{const n=new O,l=new O(0,1,0),b=new ht().setFromUnitVectors(t.up,l),E=b.clone().invert(),B=new O,ce=new ht,he=2*Math.PI;return function(){const ut=e.object.position;b.setFromUnitVectors(t.up,l),E.copy(b).invert(),n.copy(ut).sub(e.target),n.applyQuaternion(b),h.setFromVector3(n),e.autoRotate&&d===a.NONE&&$(D()),e.enableDamping?(h.theta+=p.theta*e.dampingFactor,h.phi+=p.phi*e.dampingFactor):(h.theta+=p.theta,h.phi+=p.phi);let le=e.minAzimuthAngle,de=e.maxAzimuthAngle;isFinite(le)&&isFinite(de)&&(le<-Math.PI?le+=he:le>Math.PI&&(le-=he),de<-Math.PI?de+=he:de>Math.PI&&(de-=he),le<=de?h.theta=Math.max(le,Math.min(de,h.theta)):h.theta=h.theta>(le+de)/2?Math.max(le,h.theta):Math.min(de,h.theta)),h.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,h.phi)),h.makeSafe(),e.enableDamping===!0?e.target.addScaledVector(C,e.dampingFactor):e.target.add(C),e.zoomToCursor&&A||e.object.isOrthographicCamera?h.radius=X(h.radius):h.radius=X(h.radius*S),n.setFromSpherical(h),n.applyQuaternion(E),ut.copy(e.target).add(n),e.object.matrixAutoUpdate||e.object.updateMatrix(),e.object.lookAt(e.target),e.enableDamping===!0?(p.theta*=1-e.dampingFactor,p.phi*=1-e.dampingFactor,C.multiplyScalar(1-e.dampingFactor)):(p.set(0,0,0),C.set(0,0,0));let Le=!1;if(e.zoomToCursor&&A){let Oe=null;if(e.object instanceof ze&&e.object.isPerspectiveCamera){const Te=n.length();Oe=X(Te*S);const Be=Te-Oe;e.object.position.addScaledVector(V,Be),e.object.updateMatrixWorld()}else if(e.object.isOrthographicCamera){const Te=new O(F.x,F.y,0);Te.unproject(e.object),e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/S)),e.object.updateProjectionMatrix(),Le=!0;const Be=new O(F.x,F.y,0);Be.unproject(e.object),e.object.position.sub(Be).add(Te),e.object.updateMatrixWorld(),Oe=n.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),e.zoomToCursor=!1;Oe!==null&&(e.screenSpacePanning?e.target.set(0,0,-1).transformDirection(e.object.matrix).multiplyScalar(Oe).add(e.object.position):(He.origin.copy(e.object.position),He.direction.set(0,0,-1).transformDirection(e.object.matrix),Math.abs(e.object.up.dot(He.direction))<gn?t.lookAt(e.target):(bt.setFromNormalAndCoplanarPoint(e.object.up,e.target),He.intersectPlane(bt,e.target))))}else e.object instanceof De&&e.object.isOrthographicCamera&&(Le=S!==1,Le&&(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/S)),e.object.updateProjectionMatrix()));return S=1,A=!1,Le||B.distanceToSquared(e.object.position)>v||8*(1-ce.dot(e.object.quaternion))>v?(e.dispatchEvent(s),B.copy(e.object.position),ce.copy(e.object.quaternion),Le=!1,!0):!1}})(),this.connect=n=>{e.domElement=n,e.domElement.style.touchAction="none",e.domElement.addEventListener("contextmenu",lt),e.domElement.addEventListener("pointerdown",Ne),e.domElement.addEventListener("pointercancel",ye),e.domElement.addEventListener("wheel",ne)},this.dispose=()=>{var n,l,b,E,B,ce;e.domElement&&(e.domElement.style.touchAction="auto"),(n=e.domElement)==null||n.removeEventListener("contextmenu",lt),(l=e.domElement)==null||l.removeEventListener("pointerdown",Ne),(b=e.domElement)==null||b.removeEventListener("pointercancel",ye),(E=e.domElement)==null||E.removeEventListener("wheel",ne),(B=e.domElement)==null||B.ownerDocument.removeEventListener("pointermove",je),(ce=e.domElement)==null||ce.ownerDocument.removeEventListener("pointerup",ye),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",Xe)};const e=this,s={type:"change"},r={type:"start"},y={type:"end"},a={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let d=a.NONE;const v=1e-6,h=new ft,p=new ft;let S=1;const C=new O,T=new Z,z=new Z,R=new Z,j=new Z,I=new Z,g=new Z,w=new Z,P=new Z,x=new Z,V=new O,F=new Z;let A=!1;const c=[],M={};function D(){return 2*Math.PI/60/60*e.autoRotateSpeed}function N(){return Math.pow(.95,e.zoomSpeed)}function $(n){e.reverseOrbit||e.reverseHorizontalOrbit?p.theta+=n:p.theta-=n}function L(n){e.reverseOrbit||e.reverseVerticalOrbit?p.phi+=n:p.phi-=n}const q=(()=>{const n=new O;return function(b,E){n.setFromMatrixColumn(E,0),n.multiplyScalar(-b),C.add(n)}})(),U=(()=>{const n=new O;return function(b,E){e.screenSpacePanning===!0?n.setFromMatrixColumn(E,1):(n.setFromMatrixColumn(E,0),n.crossVectors(e.object.up,n)),n.multiplyScalar(b),C.add(n)}})(),G=(()=>{const n=new O;return function(b,E){const B=e.domElement;if(B&&e.object instanceof ze&&e.object.isPerspectiveCamera){const ce=e.object.position;n.copy(ce).sub(e.target);let he=n.length();he*=Math.tan(e.object.fov/2*Math.PI/180),q(2*b*he/B.clientHeight,e.object.matrix),U(2*E*he/B.clientHeight,e.object.matrix)}else B&&e.object instanceof De&&e.object.isOrthographicCamera?(q(b*(e.object.right-e.object.left)/e.object.zoom/B.clientWidth,e.object.matrix),U(E*(e.object.top-e.object.bottom)/e.object.zoom/B.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}})();function Q(n){e.object instanceof ze&&e.object.isPerspectiveCamera||e.object instanceof De&&e.object.isOrthographicCamera?S=n:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function J(n){Q(S/n)}function pe(n){Q(S*n)}function ae(n){if(!e.zoomToCursor||!e.domElement)return;A=!0;const l=e.domElement.getBoundingClientRect(),b=n.clientX-l.left,E=n.clientY-l.top,B=l.width,ce=l.height;F.x=b/B*2-1,F.y=-(E/ce)*2+1,V.set(F.x,F.y,1).unproject(e.object).sub(e.object.position).normalize()}function X(n){return Math.max(e.minDistance,Math.min(e.maxDistance,n))}function me(n){T.set(n.clientX,n.clientY)}function be(n){ae(n),w.set(n.clientX,n.clientY)}function Ae(n){j.set(n.clientX,n.clientY)}function Ye(n){z.set(n.clientX,n.clientY),R.subVectors(z,T).multiplyScalar(e.rotateSpeed);const l=e.domElement;l&&($(2*Math.PI*R.x/l.clientHeight),L(2*Math.PI*R.y/l.clientHeight)),T.copy(z),e.update()}function ue(n){P.set(n.clientX,n.clientY),x.subVectors(P,w),x.y>0?J(N()):x.y<0&&pe(N()),w.copy(P),e.update()}function Ie(n){I.set(n.clientX,n.clientY),g.subVectors(I,j).multiplyScalar(e.panSpeed),G(g.x,g.y),j.copy(I),e.update()}function Y(n){ae(n),n.deltaY<0?pe(N()):n.deltaY>0&&J(N()),e.update()}function _(n){let l=!1;switch(n.code){case e.keys.UP:G(0,e.keyPanSpeed),l=!0;break;case e.keys.BOTTOM:G(0,-e.keyPanSpeed),l=!0;break;case e.keys.LEFT:G(e.keyPanSpeed,0),l=!0;break;case e.keys.RIGHT:G(-e.keyPanSpeed,0),l=!0;break}l&&(n.preventDefault(),e.update())}function ee(){if(c.length==1)T.set(c[0].pageX,c[0].pageY);else{const n=.5*(c[0].pageX+c[1].pageX),l=.5*(c[0].pageY+c[1].pageY);T.set(n,l)}}function K(){if(c.length==1)j.set(c[0].pageX,c[0].pageY);else{const n=.5*(c[0].pageX+c[1].pageX),l=.5*(c[0].pageY+c[1].pageY);j.set(n,l)}}function fe(){const n=c[0].pageX-c[1].pageX,l=c[0].pageY-c[1].pageY,b=Math.sqrt(n*n+l*l);w.set(0,b)}function xe(){e.enableZoom&&fe(),e.enablePan&&K()}function Ve(){e.enableZoom&&fe(),e.enableRotate&&ee()}function te(n){if(c.length==1)z.set(n.pageX,n.pageY);else{const b=Ke(n),E=.5*(n.pageX+b.x),B=.5*(n.pageY+b.y);z.set(E,B)}R.subVectors(z,T).multiplyScalar(e.rotateSpeed);const l=e.domElement;l&&($(2*Math.PI*R.x/l.clientHeight),L(2*Math.PI*R.y/l.clientHeight)),T.copy(z)}function _e(n){if(c.length==1)I.set(n.pageX,n.pageY);else{const l=Ke(n),b=.5*(n.pageX+l.x),E=.5*(n.pageY+l.y);I.set(b,E)}g.subVectors(I,j).multiplyScalar(e.panSpeed),G(g.x,g.y),j.copy(I)}function ve(n){const l=Ke(n),b=n.pageX-l.x,E=n.pageY-l.y,B=Math.sqrt(b*b+E*E);P.set(0,B),x.set(0,Math.pow(P.y/w.y,e.zoomSpeed)),J(x.y),w.copy(P)}function Ue(n){e.enableZoom&&ve(n),e.enablePan&&_e(n)}function Ge(n){e.enableZoom&&ve(n),e.enableRotate&&te(n)}function Ne(n){var l,b;e.enabled!==!1&&(c.length===0&&((l=e.domElement)==null||l.ownerDocument.addEventListener("pointermove",je),(b=e.domElement)==null||b.ownerDocument.addEventListener("pointerup",ye)),Rt(n),n.pointerType==="touch"?Dt(n):Ze(n))}function je(n){e.enabled!==!1&&(n.pointerType==="touch"?Ct(n):$e(n))}function ye(n){var l,b,E;It(n),c.length===0&&((l=e.domElement)==null||l.releasePointerCapture(n.pointerId),(b=e.domElement)==null||b.ownerDocument.removeEventListener("pointermove",je),(E=e.domElement)==null||E.ownerDocument.removeEventListener("pointerup",ye)),e.dispatchEvent(y),d=a.NONE}function Ze(n){let l;switch(n.button){case 0:l=e.mouseButtons.LEFT;break;case 1:l=e.mouseButtons.MIDDLE;break;case 2:l=e.mouseButtons.RIGHT;break;default:l=-1}switch(l){case we.DOLLY:if(e.enableZoom===!1)return;be(n),d=a.DOLLY;break;case we.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(e.enablePan===!1)return;Ae(n),d=a.PAN}else{if(e.enableRotate===!1)return;me(n),d=a.ROTATE}break;case we.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(e.enableRotate===!1)return;me(n),d=a.ROTATE}else{if(e.enablePan===!1)return;Ae(n),d=a.PAN}break;default:d=a.NONE}d!==a.NONE&&e.dispatchEvent(r)}function $e(n){if(e.enabled!==!1)switch(d){case a.ROTATE:if(e.enableRotate===!1)return;Ye(n);break;case a.DOLLY:if(e.enableZoom===!1)return;ue(n);break;case a.PAN:if(e.enablePan===!1)return;Ie(n);break}}function ne(n){e.enabled===!1||e.enableZoom===!1||d!==a.NONE&&d!==a.ROTATE||(n.preventDefault(),e.dispatchEvent(r),Y(n),e.dispatchEvent(y))}function Xe(n){e.enabled===!1||e.enablePan===!1||_(n)}function Dt(n){switch(dt(n),c.length){case 1:switch(e.touches.ONE){case Ee.ROTATE:if(e.enableRotate===!1)return;ee(),d=a.TOUCH_ROTATE;break;case Ee.PAN:if(e.enablePan===!1)return;K(),d=a.TOUCH_PAN;break;default:d=a.NONE}break;case 2:switch(e.touches.TWO){case Ee.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;xe(),d=a.TOUCH_DOLLY_PAN;break;case Ee.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ve(),d=a.TOUCH_DOLLY_ROTATE;break;default:d=a.NONE}break;default:d=a.NONE}d!==a.NONE&&e.dispatchEvent(r)}function Ct(n){switch(dt(n),d){case a.TOUCH_ROTATE:if(e.enableRotate===!1)return;te(n),e.update();break;case a.TOUCH_PAN:if(e.enablePan===!1)return;_e(n),e.update();break;case a.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;Ue(n),e.update();break;case a.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ge(n),e.update();break;default:d=a.NONE}}function lt(n){e.enabled!==!1&&n.preventDefault()}function Rt(n){c.push(n)}function It(n){delete M[n.pointerId];for(let l=0;l<c.length;l++)if(c[l].pointerId==n.pointerId){c.splice(l,1);return}}function dt(n){let l=M[n.pointerId];l===void 0&&(l=new Z,M[n.pointerId]=l),l.set(n.pageX,n.pageY)}function Ke(n){const l=n.pointerId===c[0].pointerId?c[1]:c[0];return M[l.pointerId]}this.dollyIn=(n=N())=>{pe(n),e.update()},this.dollyOut=(n=N())=>{J(n),e.update()},this.getScale=()=>S,this.setScale=n=>{Q(n),e.update()},this.getZoomScale=()=>N(),i!==void 0&&this.connect(i),this.update()}};const vt=new st,We=new O;class at extends Ht{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],i=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],e=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(e),this.setAttribute("position",new pt(t,3)),this.setAttribute("uv",new pt(i,2))}applyMatrix4(t){const i=this.attributes.instanceStart,e=this.attributes.instanceEnd;return i!==void 0&&(i.applyMatrix4(t),e.applyMatrix4(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let i;t instanceof Float32Array?i=t:Array.isArray(t)&&(i=new Float32Array(t));const e=new nt(i,6,1);return this.setAttribute("instanceStart",new Me(e,3,0)),this.setAttribute("instanceEnd",new Me(e,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t,i=3){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));const s=new nt(e,i*2,1);return this.setAttribute("instanceColorStart",new Me(s,i,0)),this.setAttribute("instanceColorEnd",new Me(s,i,i)),this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Wt(t.geometry)),this}fromLineSegments(t){const i=t.geometry;return this.setPositions(i.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new st);const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;t!==void 0&&i!==void 0&&(this.boundingBox.setFromBufferAttribute(t),vt.setFromBufferAttribute(i),this.boundingBox.union(vt))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jt),this.boundingBox===null&&this.computeBoundingBox();const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;if(t!==void 0&&i!==void 0){const e=this.boundingSphere.center;this.boundingBox.getCenter(e);let s=0;for(let r=0,y=t.count;r<y;r++)We.fromBufferAttribute(t,r),s=Math.max(s,e.distanceToSquared(We)),We.fromBufferAttribute(i,r),s=Math.max(s,e.distanceToSquared(We));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(t){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(t)}}class Tt extends at{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){const i=t.length-3,e=new Float32Array(2*i);for(let s=0;s<i;s+=3)e[2*s]=t[s],e[2*s+1]=t[s+1],e[2*s+2]=t[s+2],e[2*s+3]=t[s+3],e[2*s+4]=t[s+4],e[2*s+5]=t[s+5];return super.setPositions(e),this}setColors(t,i=3){const e=t.length-i,s=new Float32Array(2*e);if(i===3)for(let r=0;r<e;r+=i)s[2*r]=t[r],s[2*r+1]=t[r+1],s[2*r+2]=t[r+2],s[2*r+3]=t[r+3],s[2*r+4]=t[r+4],s[2*r+5]=t[r+5];else for(let r=0;r<e;r+=i)s[2*r]=t[r],s[2*r+1]=t[r+1],s[2*r+2]=t[r+2],s[2*r+3]=t[r+3],s[2*r+4]=t[r+4],s[2*r+5]=t[r+5],s[2*r+6]=t[r+6],s[2*r+7]=t[r+7];return super.setColors(s,i),this}fromLine(t){const i=t.geometry;return this.setPositions(i.attributes.position.array),this}}class ct extends kt{constructor(t){super({type:"LineMaterial",uniforms:mt.clone(mt.merge([yt.common,yt.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Z(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${_t>=154?"colorspace_fragment":"encodings_fragment"}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA="1":delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(i){this.uniforms.diffuse.value=i}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(i){i===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(i){this.uniforms.linewidth.value=i}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(i){!!i!="USE_DASH"in this.defines&&(this.needsUpdate=!0),i===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(i){this.uniforms.dashScale.value=i}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(i){this.uniforms.dashSize.value=i}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(i){this.uniforms.dashOffset.value=i}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(i){this.uniforms.gapSize.value=i}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(i){this.uniforms.opacity.value=i}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(i){this.uniforms.resolution.value.copy(i)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(i){!!i!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),i===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(t)}}const qe=new Pe,wt=new O,Et=new O,H=new Pe,W=new Pe,ie=new Pe,Qe=new O,Je=new Vt,k=new Yt,St=new O,ke=new st,Fe=new jt,oe=new Pe;let re,ge;function Mt(o,t,i){return oe.set(0,0,-t,1).applyMatrix4(o.projectionMatrix),oe.multiplyScalar(1/oe.w),oe.x=ge/i.width,oe.y=ge/i.height,oe.applyMatrix4(o.projectionMatrixInverse),oe.multiplyScalar(1/oe.w),Math.abs(Math.max(oe.x,oe.y))}function xn(o,t){const i=o.matrixWorld,e=o.geometry,s=e.attributes.instanceStart,r=e.attributes.instanceEnd,y=Math.min(e.instanceCount,s.count);for(let a=0,d=y;a<d;a++){k.start.fromBufferAttribute(s,a),k.end.fromBufferAttribute(r,a),k.applyMatrix4(i);const v=new O,h=new O;re.distanceSqToSegment(k.start,k.end,h,v),h.distanceTo(v)<ge*.5&&t.push({point:h,pointOnLine:v,distance:re.origin.distanceTo(h),object:o,face:null,faceIndex:a,uv:null,[Ot]:null})}}function vn(o,t,i){const e=t.projectionMatrix,r=o.material.resolution,y=o.matrixWorld,a=o.geometry,d=a.attributes.instanceStart,v=a.attributes.instanceEnd,h=Math.min(a.instanceCount,d.count),p=-t.near;re.at(1,ie),ie.w=1,ie.applyMatrix4(t.matrixWorldInverse),ie.applyMatrix4(e),ie.multiplyScalar(1/ie.w),ie.x*=r.x/2,ie.y*=r.y/2,ie.z=0,Qe.copy(ie),Je.multiplyMatrices(t.matrixWorldInverse,y);for(let S=0,C=h;S<C;S++){if(H.fromBufferAttribute(d,S),W.fromBufferAttribute(v,S),H.w=1,W.w=1,H.applyMatrix4(Je),W.applyMatrix4(Je),H.z>p&&W.z>p)continue;if(H.z>p){const g=H.z-W.z,w=(H.z-p)/g;H.lerp(W,w)}else if(W.z>p){const g=W.z-H.z,w=(W.z-p)/g;W.lerp(H,w)}H.applyMatrix4(e),W.applyMatrix4(e),H.multiplyScalar(1/H.w),W.multiplyScalar(1/W.w),H.x*=r.x/2,H.y*=r.y/2,W.x*=r.x/2,W.y*=r.y/2,k.start.copy(H),k.start.z=0,k.end.copy(W),k.end.z=0;const z=k.closestPointToPointParameter(Qe,!0);k.at(z,St);const R=Gt.lerp(H.z,W.z,z),j=R>=-1&&R<=1,I=Qe.distanceTo(St)<ge*.5;if(j&&I){k.start.fromBufferAttribute(d,S),k.end.fromBufferAttribute(v,S),k.start.applyMatrix4(y),k.end.applyMatrix4(y);const g=new O,w=new O;re.distanceSqToSegment(k.start,k.end,w,g),i.push({point:w,pointOnLine:g,distance:re.origin.distanceTo(w),object:o,face:null,faceIndex:S,uv:null,[Ot]:null})}}}class zt extends Ft{constructor(t=new at,i=new ct({color:Math.random()*16777215})){super(t,i),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const t=this.geometry,i=t.attributes.instanceStart,e=t.attributes.instanceEnd,s=new Float32Array(2*i.count);for(let y=0,a=0,d=i.count;y<d;y++,a+=2)wt.fromBufferAttribute(i,y),Et.fromBufferAttribute(e,y),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+wt.distanceTo(Et);const r=new nt(s,2,1);return t.setAttribute("instanceDistanceStart",new Me(r,1,0)),t.setAttribute("instanceDistanceEnd",new Me(r,1,1)),this}raycast(t,i){const e=this.material.worldUnits,s=t.camera;s===null&&!e&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');const r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;re=t.ray;const y=this.matrixWorld,a=this.geometry,d=this.material;ge=d.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Fe.copy(a.boundingSphere).applyMatrix4(y);let v;if(e)v=ge*.5;else{const p=Math.max(s.near,Fe.distanceToPoint(re.origin));v=Mt(s,p,d.resolution)}if(Fe.radius+=v,re.intersectsSphere(Fe)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),ke.copy(a.boundingBox).applyMatrix4(y);let h;if(e)h=ge*.5;else{const p=Math.max(s.near,ke.distanceToPoint(re.origin));h=Mt(s,p,d.resolution)}ke.expandByScalar(h),re.intersectsBox(ke)!==!1&&(e?xn(this,i):vn(this,s,i))}onBeforeRender(t){const i=this.material.uniforms;i&&i.resolution&&(t.getViewport(qe),this.material.uniforms.resolution.value.set(qe.z,qe.w))}}class wn extends zt{constructor(t=new Tt,i=new ct({color:Math.random()*16777215})){super(t,i),this.isLine2=!0,this.type="Line2"}}const En=f.forwardRef(function({points:t,color:i=16777215,vertexColors:e,linewidth:s,lineWidth:r,segments:y,dashed:a,...d},v){var h,p;const S=se(j=>j.size),C=f.useMemo(()=>y?new zt:new wn,[y]),[T]=f.useState(()=>new ct),z=(e==null||(h=e[0])==null?void 0:h.length)===4?4:3,R=f.useMemo(()=>{const j=y?new at:new Tt,I=t.map(g=>{const w=Array.isArray(g);return g instanceof O||g instanceof Pe?[g.x,g.y,g.z]:g instanceof Z?[g.x,g.y,0]:w&&g.length===3?[g[0],g[1],g[2]]:w&&g.length===2?[g[0],g[1],0]:g});if(j.setPositions(I.flat()),e){i=16777215;const g=e.map(w=>w instanceof Zt?w.toArray():w);j.setColors(g.flat(),z)}return j},[t,y,e,z]);return f.useLayoutEffect(()=>{C.computeLineDistances()},[t,C]),f.useLayoutEffect(()=>{a?T.defines.USE_DASH="":delete T.defines.USE_DASH,T.needsUpdate=!0},[a,T]),f.useEffect(()=>()=>{R.dispose(),T.dispose()},[R]),f.createElement("primitive",Ce({object:C,ref:v},d),f.createElement("primitive",{object:R,attach:"geometry"}),f.createElement("primitive",Ce({object:T,attach:"material",color:i,vertexColors:!!e,resolution:[S.width,S.height],linewidth:(p=s??r)!==null&&p!==void 0?p:1,dashed:a,transparent:z===4},d)))}),Sn=f.forwardRef(({threshold:o=15,geometry:t,...i},e)=>{const s=f.useRef(null);f.useImperativeHandle(e,()=>s.current,[]);const r=f.useMemo(()=>[0,0,0,1,0,0],[]),y=f.useRef(null),a=f.useRef(null);return f.useLayoutEffect(()=>{const d=s.current.parent,v=t??(d==null?void 0:d.geometry);if(!v||y.current===v&&a.current===o)return;y.current=v,a.current=o;const p=new $t(v,o).attributes.position.array;s.current.geometry.setPositions(p),s.current.geometry.attributes.instanceStart.needsUpdate=!0,s.current.geometry.attributes.instanceEnd.needsUpdate=!0,s.current.computeLineDistances()}),f.createElement(En,Ce({segments:!0,points:r,ref:s,raycast:()=>null},i))}),Bn=f.forwardRef(({makeDefault:o,camera:t,regress:i,domElement:e,enableDamping:s=!0,keyEvents:r=!1,onChange:y,onStart:a,onEnd:d,...v},h)=>{const p=se(x=>x.invalidate),S=se(x=>x.camera),C=se(x=>x.gl),T=se(x=>x.events),z=se(x=>x.setEvents),R=se(x=>x.set),j=se(x=>x.get),I=se(x=>x.performance),g=t||S,w=e||T.connected||C.domElement,P=f.useMemo(()=>new bn(g),[g]);return ot(()=>{P.enabled&&P.update()},-1),f.useEffect(()=>(r&&P.connect(r===!0?w:r),P.connect(w),()=>void P.dispose()),[r,w,i,P,p]),f.useEffect(()=>{const x=A=>{p(),i&&I.regress(),y&&y(A)},V=A=>{a&&a(A)},F=A=>{d&&d(A)};return P.addEventListener("change",x),P.addEventListener("start",V),P.addEventListener("end",F),()=>{P.removeEventListener("start",V),P.removeEventListener("end",F),P.removeEventListener("change",x)}},[y,a,d,P,p,z]),f.useEffect(()=>{if(o){const x=j().controls;return R({controls:P}),()=>R({controls:x})}},[o,P]),f.createElement("primitive",Ce({ref:h,object:P,enableDamping:s},v))}),Pt={low:1,medium:2,high:3,critical:4},Mn={low:"#eab308",medium:"#f97316",high:"#ef4444",critical:"#dc2626"};function Pn(o){if(!Array.isArray(o)||o.length===0)return null;let t="low";for(const i of o)(Pt[i.severity]||0)>(Pt[t]||0)&&(t=i.severity);return t}function An(o){const t=String((o==null?void 0:o.category)||"").toLowerCase(),i=String((o==null?void 0:o.issue)||"").toLowerCase();return t==="power"||i.includes("electricity")?"power":t.includes("wi-fi")||t==="wifi"||i.includes("wi-fi")||i.includes("signal")?"wifi":t==="cleaning"?"cleaning":t==="wardrobe"?"wardrobe":t==="ac"?"ac":t==="water"?"water":"power"}function _n({kind:o,size:t=16}){const i={width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0};return o==="power"?u.jsxs("svg",{...i,children:[u.jsx("path",{d:"M13 2L4 14h7l-1 8 9-12h-7l1-8z"}),u.jsx("line",{x1:"3",y1:"3",x2:"21",y2:"21",stroke:"#ef4444",strokeWidth:2.4})]}):o==="wifi"?u.jsxs("svg",{...i,children:[u.jsx("path",{d:"M5 12.55a11 11 0 0 1 14.08 0"}),u.jsx("path",{d:"M8.53 16.11a6 6 0 0 1 6.95 0"}),u.jsx("circle",{cx:"12",cy:"20",r:"1",fill:"currentColor"}),u.jsx("line",{x1:"2",y1:"2",x2:"22",y2:"22",stroke:"#ef4444",strokeWidth:2.4})]}):o==="cleaning"?u.jsxs("svg",{...i,children:[u.jsx("path",{d:"M14 4l6 6"}),u.jsx("path",{d:"M17 7L7 17"}),u.jsx("path",{d:"M4 20l3-3 4 4-3 3z"}),u.jsx("path",{d:"M3 16l5 5"})]}):o==="wardrobe"?u.jsxs("svg",{...i,children:[u.jsx("rect",{x:"4",y:"3",width:"16",height:"18",rx:"1.5"}),u.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"21"}),u.jsx("line",{x1:"9.5",y1:"10",x2:"9.5",y2:"13"}),u.jsx("line",{x1:"14.5",y1:"10",x2:"14.5",y2:"13"})]}):o==="ac"?u.jsxs("svg",{...i,children:[u.jsx("line",{x1:"12",y1:"2",x2:"12",y2:"22"}),u.jsx("line",{x1:"2",y1:"12",x2:"22",y2:"12"}),u.jsx("line",{x1:"4.93",y1:"4.93",x2:"19.07",y2:"19.07"}),u.jsx("line",{x1:"19.07",y1:"4.93",x2:"4.93",y2:"19.07"}),u.jsx("line",{x1:"3",y1:"3",x2:"21",y2:"21",stroke:"#ef4444",strokeWidth:2.4})]}):u.jsx("svg",{...i,children:u.jsx("path",{d:"M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z",fill:"#38bdf8",stroke:"#0284c7"})})}const et=.14,At={bed:{shape:"box",size:[1.4,.55,2],y:.275,color:"#6366f1"},AC:{shape:"box",size:[.9,.28,.24],y:2.2,color:"#0ea5e9"},TV:{shape:"box",size:[1.1,.65,.1],y:1.15,color:"#1e293b"},wardrobe:{shape:"box",size:[1,1.9,.6],y:.95,color:"#b45309"},minibar:{shape:"box",size:[.55,.85,.55],y:.425,color:"#0d9488"},"WiFi router":{shape:"cylinder",args:[.16,.16,.12,20],y:.06,color:"#06b6d4"},socket:{shape:"box",size:[.2,.2,.1],y:.45,color:"#eab308"},"washroom unit":{shape:"cylinder",args:[.35,.35,.85,24],y:.425,color:"#8b5cf6"}};function jn(o){return o==="not_working"?"#ef4444":o==="needs_attention"?"#f59e0b":"#10b981"}function Ln(o){if(o.length<3)return null;const t=o.flatMap(a=>[a.x,a.z]),i=qt(t);if(!i||i.length<3)return null;let e=0;for(let a=0;a<o.length;a+=1){const d=o[a],v=o[(a+1)%o.length];e+=d.x*v.z-v.x*d.z}const s=[...i];if(e>0)for(let a=0;a<s.length;a+=3){const d=s[a+1];s[a+1]=s[a+2],s[a+2]=d}const r=new Float32Array(o.length*3);o.forEach((a,d)=>{r[d*3]=a.x,r[d*3+1]=0,r[d*3+2]=a.z});const y=new Xt;return y.setAttribute("position",new Kt(r,3)),y.setIndex(s),y.computeVertexNormals(),y}function Hn({room:o,position:t=[0,0,0],selected:i=!1,openIssues:e=[],ownerColors:s=!1,onToggleSelect:r,onSelectIssue:y}){const a=Number(o.wallHeight)>0?Number(o.wallHeight):3,d=o.kind==="corridor",v=d?.35:a,h=Array.isArray(o.points)?o.points:[],p=Qt(o.status),S=e.length>0,C=S?"#ef4444":d?"#475569":p.color,T=!S&&o.status==="cleaning_requested",z=Pn(e),R=z?Mn[z]:null,j=f.useRef(null),I=f.useRef([]);ot(c=>{T&&c.invalidate();const M=T?.45+.35*Math.sin(c.clock.elapsedTime*3.5):i?.8:.42;j.current&&(j.current.emissiveIntensity=M);const D=T?.35+.3*Math.sin(c.clock.elapsedTime*3.5):i?.6:.3;for(const N of I.current)N&&(N.emissiveIntensity=D)});const{centeredPoints:g,centerX:w,centerZ:P,span:x}=f.useMemo(()=>{if(h.length===0)return{centeredPoints:[],centerX:0,centerZ:0,span:6};const c=Jt(o);return{centeredPoints:h.map(M=>({x:Number(M.x)-c.cx,z:Number(M.y)-c.cz})),centerX:c.cx,centerZ:c.cz,span:Math.max(c.width,c.depth,4)}},[h,o]),V=f.useMemo(()=>Ln(g),[g]);f.useEffect(()=>()=>{V&&V.dispose()},[V]);const F=f.useMemo(()=>{if(g.length<2)return[];const c=Array.isArray(o.walls)?o.walls:[];return(c.length>0?c:g.map((D,N)=>({fromIndex:N,toIndex:(N+1)%g.length,type:"plain"}))).map((D,N)=>{const $=g[D.fromIndex],L=g[D.toIndex];if(!$||!L)return null;const q=L.x-$.x,U=L.z-$.z,G=Math.hypot(q,U);return G<=1e-6?null:{key:`${D.fromIndex}-${D.toIndex}-${N}`,midX:($.x+L.x)/2,midZ:($.z+L.z)/2,length:G,angle:-Math.atan2(U,q),type:D.type||"plain"}}).filter(Boolean)},[g,o.walls]),A=Array.isArray(o.amenities)?o.amenities:[];return I.current=[],u.jsxs("group",{position:t,onClick:c=>{c.stopPropagation(),r==null||r(o)},children:[V&&u.jsx("mesh",{geometry:V,receiveShadow:!0,children:u.jsx("meshStandardMaterial",{ref:j,color:s?i?Se.selectedFloor:Se.cream:"#2a2230",emissive:C,emissiveIntensity:.16,roughness:.78,side:tt})}),F.map((c,M)=>c.type==="door"?u.jsxs("mesh",{position:[c.midX,.02,c.midZ],rotation:[0,c.angle,0],children:[u.jsx("boxGeometry",{args:[c.length,.04,et]}),u.jsx("meshStandardMaterial",{color:"#f59e0b"})]},c.key):c.type==="window"?u.jsxs("mesh",{position:[c.midX,v/2,c.midZ],rotation:[0,c.angle,0],children:[u.jsx("boxGeometry",{args:[c.length,v,et]}),u.jsx("meshStandardMaterial",{color:s?Se.sky:"#7dd3fc",transparent:!0,opacity:.36,roughness:.15,depthWrite:!1})]},c.key):u.jsxs("mesh",{position:[c.midX,v/2,c.midZ],rotation:[0,c.angle,0],children:[u.jsx("boxGeometry",{args:[c.length,v,et]}),u.jsx("meshStandardMaterial",{ref:D=>{I.current[M]=D},color:s&&!S?Se.sky:C,emissive:C,emissiveIntensity:.3,transparent:!0,opacity:.24,roughness:.2,depthWrite:!1,side:tt}),u.jsx(Sn,{color:C})]},c.key)),A.map((c,M)=>{const D=At[c.type]||At.minibar,N=Number(c.x)-w,$=Number(c.y)-P,L=Math.min(D.y,Math.max(.25,v-.2)),q=-(Number(c.rotation||0)*Math.PI/180),U=jn(c.status),G=D.shape==="cylinder"?D.args[2]:D.size[1],Q=L+G/2+.14;return u.jsxs("group",{position:[N,0,$],rotation:[0,q,0],children:[u.jsxs("mesh",{position:[0,L,0],castShadow:!0,receiveShadow:!0,children:[D.shape==="cylinder"?u.jsx("cylinderGeometry",{args:D.args}):u.jsx("boxGeometry",{args:D.size}),u.jsx("meshStandardMaterial",{color:s?["bed","wardrobe","washroom unit"].includes(c.type)?Se.limestone:Se.glass:D.color,roughness:.5})]}),u.jsxs("mesh",{position:[0,Q,0],children:[u.jsx("sphereGeometry",{args:[.07,12,12]}),u.jsx("meshStandardMaterial",{color:U})]})]},`amenity-3d-${M}-${c.type}`)}),u.jsx(dn,{position:[0,v+.85,0],center:!0,distanceFactor:Math.max(12,x*1.6),children:u.jsxs("div",{className:"room-3d-overlay-stack",children:[e.length>0&&u.jsx("div",{className:`issue-warning-ring ${z==="critical"?"is-critical":""}`,style:{borderColor:R},title:`Highest severity: ${z}`,children:e.map(c=>u.jsx("button",{type:"button",className:"issue-symbol-btn",title:`${c.issue} (${c.severity})`,onClick:M=>{M.stopPropagation(),y==null||y(c)},children:u.jsx(_n,{kind:An(c),size:15})},c._id))}),u.jsxs("div",{className:`room-3d-label ${i?"is-selected":""}`,onClick:c=>{c.stopPropagation(),r==null||r(o)},children:[u.jsx("span",{className:"room-3d-status-icon",style:{backgroundColor:p.color},title:p.label,children:u.jsx(p.Icon,{size:11,strokeWidth:2.6,"aria-hidden":"true"})}),u.jsx("span",{children:o.name}),i&&u.jsx("span",{className:"room-3d-selected-tag",children:"Selected"})]})]})})]})}export{Bn as O,Hn as R};
