const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Suite-CKqVe8jl.js","assets/index-v7cIog8r.js","assets/index-Du7nEwz4.css","assets/GuestPanel-Dx3DbKHl.js","assets/useRoomSocket-D3oyxeMI.js","assets/menu-DKvh2HkA.js","assets/key-round-5nbz2PtN.js","assets/ownerModelPalette-CiUnQYOV.js","assets/x-wTCZCHE_.js","assets/plus-WUS_R9hm.js","assets/box-eyt0uCnw.js","assets/chevron-right-CHJ8DhUb.js","assets/GuestPanel-D6GDojr3.css","assets/react-three-fiber.esm-C4zgBX4S.js","assets/index-vRlFmZAC.js","assets/roomAssets-ziiEUpc4.js","assets/earcut-DvxMIieZ.js","assets/Environment-CJoM1CmF.js","assets/constants-DdsS-uin.js"])))=>i.map(i=>d[i]);
var Pt=Object.defineProperty;var jt=(a,s,n)=>s in a?Pt(a,s,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[s]=n;var He=(a,s,n)=>jt(a,typeof s!="symbol"?s+"":s,n);import{r as G,j as D,_ as Rt}from"./index-v7cIog8r.js";import{k as be,P as ot,n as ee,e as At,V as N,m as te,l as qe,q as Tt,H as Ct,i as Z,U as _t,r as at,s as Bt,t as It,S as nt,v as Dt,w as Et,G as rt,x as st,y as it,z as we,A as Pe,J as lt,D as ce,K as ct,N as Ft,a as ft,M as Me,o as ze,p as Gt,X as ut,h as Ut,b as Ye,F as ke,B as Lt,Y as Wt,C as Ot,Z as Vt,_ as Ie,u as Nt,$ as De}from"./react-three-fiber.esm-C4zgBX4S.js";import{s as pt,e as I,R as Ht,c as qt,l as Yt,b as Xt,S as Xe}from"./GuestPanel-Dx3DbKHl.js";import{a as le,E as Kt,u as Zt,b as $t}from"./Environment-CJoM1CmF.js";function Jt(a,s,n,t,c){const o=a*s,l=Math.min(c/a,c/s),i=e=>Math.min(l,Math.sqrt(e/o)),f=Math.min(i(t?32e5:7680*4320),Math.min(2.25,Math.max(n,Math.min(1.5,i(33e5))))),r=Math.min(f,Math.max(n,1),i(t?83e4:166e4));return[f,r,Math.min(r*.85,i(t?56e4:118e4)),Math.min(r*.68,i(t?36e4:72e4))]}function Qt(a,s,n){const t=a*s,c=[1/0,64e4,43e4,28e4];return n.map((o,l)=>Math.min(o,Math.sqrt(c[l]/t)))}function eo(a,s,n){if(s<1||s>250)return;const t=s/Math.max(1,n||1e3/60),c=t>1.45,o=c?Math.min(4,Math.round(t)):-.5;a.pressure=Math.min(8,Math.max(0,a.pressure+o)),a.steady=c?0:a.steady+1,a.pressure>=8&&a.level<3?(a.level++,a.pressure=0):a.pressure>=8&&a.level===3?a.constrained=!0:a.steady>=100&&a.steady*(n||1e3/60)>=800&&a.level>1&&(a.constrained=!1,a.level--,a.steady=0)}function to(a,s,n,t,c){return!c||!a||s-a.time>=48?!0:Math.abs(n-a.z)>.42||Math.abs(t-a.yaw)>.024}class je extends be{constructor(s,n={}){super(s),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new ot;const t=this,c=n.color!==void 0?new ee(n.color):new ee(8355711),o=n.textureWidth||512,l=n.textureHeight||512,i=n.clipBias||0,f=n.shader||je.ReflectorShader,r=n.multisample!==void 0?n.multisample:4,e=new At,u=new N,p=new N,h=new N,d=new te,m=new N(0,0,-1),g=new qe,y=new N,x=new N,w=new qe,R=new te,M=this.camera,B=new Tt(o,l,{samples:r,type:Ct}),T=new Z({name:f.name!==void 0?f.name:"unspecified",uniforms:_t.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});T.uniforms.tDiffuse.value=B.texture,T.uniforms.color.value=c,T.uniforms.textureMatrix.value=R,this.material=T,this.onBeforeRender=function(z,A,b){if(p.setFromMatrixPosition(t.matrixWorld),h.setFromMatrixPosition(b.matrixWorld),d.extractRotation(t.matrixWorld),u.set(0,0,1),u.applyMatrix4(d),y.subVectors(p,h),y.dot(u)>0===!0&&this.forceUpdate===!1)return;y.reflect(u).negate(),y.add(p),d.extractRotation(b.matrixWorld),m.set(0,0,-1),m.applyMatrix4(d),m.add(h),x.subVectors(p,m),x.reflect(u).negate(),x.add(p),M.position.copy(y),M.up.set(0,1,0),M.up.applyMatrix4(d),M.up.reflect(u),M.lookAt(x),M.far=b.far,M.updateMatrixWorld(),M.projectionMatrix.copy(b.projectionMatrix),R.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),R.multiply(M.projectionMatrix),R.multiply(M.matrixWorldInverse),R.multiply(t.matrixWorld),e.setFromNormalAndCoplanarPoint(u,p),e.applyMatrix4(M.matrixWorldInverse),g.set(e.normal.x,e.normal.y,e.normal.z,e.constant);const P=M.projectionMatrix;w.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],w.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],w.z=-1,w.w=(1+P.elements[10])/P.elements[14],g.multiplyScalar(2/g.dot(w)),P.elements[2]=g.x,P.elements[6]=g.y,P.elements[10]=g.z+1-i,P.elements[14]=g.w,t.visible=!1;const k=z.getRenderTarget(),v=z.xr.enabled,_=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(B),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(A,M),z.xr.enabled=v,z.shadowMap.autoUpdate=_,z.setRenderTarget(k);const C=b.viewport;C!==void 0&&z.state.viewport(C),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return B},this.dispose=function(){B.dispose(),t.material.dispose()}}}je.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const fe=new N;function Y(a,s,n,t,c,o){const l=2*Math.PI*c/4,i=Math.max(o-2*c,0),f=Math.PI/4;fe.copy(s),fe[t]=0,fe.normalize();const r=.5*l/(l+i),e=1-fe.angleTo(a)/f;return Math.sign(fe[n])===1?e*r:i/(l+i)+r+r*(1-e)}class Ee extends at{constructor(s=1,n=1,t=1,c=2,o=.1){const l=c*2+1;if(o=Math.min(s/2,n/2,t/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:s,height:n,depth:t,segments:c,radius:o},l===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const f=new N,r=new N,e=new N(s,n,t).divideScalar(2).subScalar(o),u=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,d=u.length/6,m=new N,g=.5/l;for(let y=0,x=0;y<u.length;y+=3,x+=2)switch(f.fromArray(u,y),r.copy(f),r.x-=Math.sign(r.x)*g,r.y-=Math.sign(r.y)*g,r.z-=Math.sign(r.z)*g,r.normalize(),u[y+0]=e.x*Math.sign(f.x)+r.x*o,u[y+1]=e.y*Math.sign(f.y)+r.y*o,u[y+2]=e.z*Math.sign(f.z)+r.z*o,p[y+0]=r.x,p[y+1]=r.y,p[y+2]=r.z,Math.floor(y/d)){case 0:m.set(1,0,0),h[x+0]=Y(m,r,"z","y",o,t),h[x+1]=1-Y(m,r,"y","z",o,n);break;case 1:m.set(-1,0,0),h[x+0]=1-Y(m,r,"z","y",o,t),h[x+1]=1-Y(m,r,"y","z",o,n);break;case 2:m.set(0,1,0),h[x+0]=1-Y(m,r,"x","z",o,s),h[x+1]=Y(m,r,"z","x",o,t);break;case 3:m.set(0,-1,0),h[x+0]=1-Y(m,r,"x","z",o,s),h[x+1]=1-Y(m,r,"z","x",o,t);break;case 4:m.set(0,0,1),h[x+0]=1-Y(m,r,"x","y",o,s),h[x+1]=1-Y(m,r,"y","x",o,n);break;case 5:m.set(0,0,-1),h[x+0]=Y(m,r,"x","y",o,s),h[x+1]=1-Y(m,r,"y","x",o,n);break}}static fromJSON(s){return new Ee(s.width,s.height,s.depth,s.segments,s.radius)}}const dt=["palm","rain","heliconia","jasmine","orchid"],oo=["travertine","walnut","brass","nero","rug","grove","calacatta","runner","marble","outlook",...dt];function Q(a,s,n,t){const c=document.createElement("canvas");c.width=a,c.height=s,n(c.getContext("2d",t),a,s);const o=new Et(c);return o.colorSpace=nt,o.anisotropy=4,o}function ao(a){const s=Q(256,256,(n,t,c)=>{n.fillStyle="#ebdfcf",n.fillRect(0,0,t,c);for(let o=0;o<t;o+=2)n.fillStyle="rgba(80,59,43,"+(.16+.11*Math.sin(o*1.76))+")",n.fillRect(o,0,1,c),n.fillRect(0,o,t,1);n.fillStyle="#fff9ed66";for(let o=0;o<c;o+=4)for(let l=o%8/2;l<t;l+=4)n.fillRect(l,o,2,1)});return s.wrapS=s.wrapT=lt,s.repeat.set(4,4),a.owned.push(s),s}function Ke(a,s=!1){const n={},t=[],c={},o=[],l=(d,m,g=!1)=>n[d]=g?new Bt(m):new It(m),i=(d,m=1)=>{const g=a[d].clone();return g.colorSpace=nt,g.wrapS=g.wrapT=Dt,g.repeat.set(m,m),g.anisotropy=4,g.needsUpdate=!0,t.push(g),g},f={cream:15917514,linen:16774889,fog:14803160,black:2039323,bronze:7557940,iron:3291193,ivory:16776173,shadow:2759958,coffee:5056281,clay:9915199,velvet:7749169,sand:12296323,green:3760711,moss:6320440,leaf:2442537,fern:7635772,pewter:4279377,ochre:12883809,sea:1397326,roof:11446171};for(const[d,m]of Object.entries(f))l(d,{color:m,roughness:.74});const r=(d,m,g,y=16777215,x=1,w=0)=>l(d,{color:y,map:i(m,x),roughness:g,metalness:w});r("stone","travertine",.48),r("oak","walnut",.43,16771543),r("teak","walnut",.58,16774377,3),r("metal","brass",.28,16768923,1,.68),r("onyx","nero",.3),r("rug","rug",.98),r("mural","grove",.65),r("marble","marble",.28),l("street",{map:i("travertine",16),roughness:.58,color:7961721}),r("paving","travertine",.36,14604235,8);const e=Q(256,256,(d,m,g)=>{const y=d.createRadialGradient(m/2,g/2,76,m/2,g/2,128);y.addColorStop(0,"#203813"),y.addColorStop(1,"#26391600"),d.fillStyle=y,d.fillRect(0,0,m,g)});t.push(e),l("grounds",{map:e,transparent:!0,depthWrite:!1},!0),s&&r("polished","calacatta",.24,13287858),l("glass",{color:10137014,metalness:.69,roughness:.15,envMapIntensity:1.1}),l("smoke",{color:4413537,metalness:.6,roughness:.23}),l("water",{color:5609102,metalness:.42,roughness:.14}),l("clear",{color:9679549,transparent:!0,opacity:.25,depthWrite:!1,metalness:.5,roughness:.07,side:ce,forceSinglePass:!0}),l("glow",{color:new ee(3.9,2.05,.79)},!0),l("shade",{color:16768932},!0),l("window",{color:14065506},!0),l("city",{map:i(a.city?"city":"outlook"),fog:!1,toneMapped:!1},!0);for(const d of["glass","smoke","water"])n[d].onBeforeCompile=m=>{m.uniforms.uLandscape={value:n.city.map},m.fragmentShader=`uniform sampler2D uLandscape;
`+m.fragmentShader.replace("#include <opaque_fragment>",`vec3 ray = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
         vec2 gardenUV = vec2(0.5 + 0.31 * atan(ray.x, ray.z), 0.54 + 0.68 * ray.y);
         vec3 garden = texture2D(uLandscape, gardenUV).rgb;
         outgoingLight = outgoingLight * vec3(.38, .58, .76) + garden * vec3(.22, .38, .58);
         #include <opaque_fragment>`)};for(const d of dt)l(d,{map:i(d),alphaTest:.42,side:ce,toneMapped:!1},!0);const u=Q(128,128,d=>{let m=d.createRadialGradient(64,64,0,64,64,64);m.addColorStop(0,"#fff"),m.addColorStop(.36,"#ffffff8f"),m.addColorStop(1,"#ffffff00"),d.fillStyle=m,d.fillRect(0,0,128,128)});t.push(u),l("ao",{color:1903879,transparent:!0,map:u,depthWrite:!1,opacity:.78},!0),l("light",{color:16759126,transparent:!0,map:u,depthWrite:!1,opacity:.43,blending:ct},!0);function p({distant:d=!1}={}){const m=new rt,g=new Map,y=new st;o.push(m);function x(b,j,P,k,v,_,C,E,F=0,U=0,H=0){const q=b+":"+j;g.has(q)||g.set(q,{geo:b,id:j,items:[]}),y.position.set(P,k,v),y.rotation.set(U,F,H,"YXZ"),y.scale.set(_,C,E),y.updateMatrix(),g.get(q).items.push(y.matrix.clone())}const w=(...b)=>x("box",...b),R=(...b)=>x("tube",...b),M=(b,j,P,k,v,_,C=0,E=0)=>x("panel",b,j,P,k,v,_,1,C,E),B=(...b)=>x("round",...b),T=(b,j,P,k,v=.012)=>M("ao",b,v,j,P,k,0,-Math.PI/2),z=(b,j,P,k,v,_,C=0)=>{const E="text"+b;if(!n[E]){const F=Q(1024,192,(U,H,q)=>{U.textAlign="center",U.textBaseline="middle",U.font="136px Georgia",U.fillStyle="#ffdf9b",U.fillText(b,H/2,q*.52,H-20)});t.push(F),l(E,{map:F,transparent:!0,depthWrite:!1},!0)}M(E,j,P,k,v,_,C)};function A(){for(const{id:b,geo:j,items:P}of g.values()){c[j]||(c[j]=j==="box"?new at:j==="tube"?new it(.5,.5,1,s?14:28):j==="round"?new Ee(1,1,1,s?1:2,.12):new we);const k=s&&!d&&j==="panel"&&["rain","palm","frangipani","ficus"].includes(b);k&&!c.branches&&(c.branches=new we(1,1,4,4));const v=new Pe(k?c.branches:c[j],n[b],P.length);if(v.material.alphaTest&&(v.renderOrder=2,s&&P.sort((_,C)=>C.elements[14]-_.elements[14])),(b==="drive"||b==="polished")&&(v.renderOrder=-2),(b==="turf"||b==="outfield"||b==="treeCover")&&(v.renderOrder=1),b==="grounds"&&(v.renderOrder=-1),["rain","palm","jasmine","grass","frangipani","bloom","grounds","ao","heliconia","orchid","slate","awning","stoneBand","velvet","clay","metal","pewter","poolLight","drive","polished","light","clear","foyerGlass","iron","carpet","panelWood","wallSilk","wainscot"].includes(b)&&v.layers.set(1),P.forEach((_,C)=>v.setMatrixAt(C,_)),v.matrixAutoUpdate=!1,["rain","palm","jasmine","ficus","grass","frangipani","bloom"].includes(b)){const _=new ee;P.forEach(({elements:C},E)=>{const F=.5+.5*Math.sin(C[12]*3.7+C[14]);["rain","palm"].includes(b)?_.setRGB(.21+.33*F,.32+.26*F,.53+.28*F):_.setRGB(.32+.35*F,.38+.26*F,.55+.33*F),v.setColorAt(E,_)})}v.receiveShadow=!n[b].transparent,v.castShadow=v.receiveShadow&&!n[b].isMeshBasicMaterial,m.add(v)}return g.clear(),m}return{box:w,cyl:R,panel:M,round:B,foot:T,print:z,finish:A,root:m}}function h(){for(const d of o)d.traverse(m=>{m.isInstancedMesh&&m.dispose()});for(const d of[...t,...Object.values(n),...Object.values(c)])d.dispose()}return{group:p,dispose:h,m:n,material:l,atlas:i,owned:t}}function O(a,s,n,t,c,o=0){const l=c<1?"jasmine":c<3?"heliconia":o%3?"rain":"palm",i=c*(l==="rain"?1.27:l==="palm"?.85:1);if(l==="palm"||l==="rain"){const f=1+.17*Math.cos(s*3.61+t);a.panel(l,s,n+c*.485,t,i*f,c);return}a.foot(s,t,i*1.45,i*.98,n+.012);for(const f of[0,Math.PI/2])a.panel(l,s,n+c*.485,t,i,c,f+Math.sin(o*2)*.23)}function no(a,s){const t=s/8;let c=53;const o=()=>(c=c*16807%2147483647)/2147483647;a.fillStyle="#20212b",a.fillRect(0,0,s,s);for(let i=0;i<8;i++)for(let f=0;f<8;f++){const r=66+16*o();a.fillStyle=`rgb(${r},${r-4},${r+1})`,a.fillRect(i*t+1,f*t+1,t-2,t-2)}for(const i of[.5,1])a.strokeStyle=i===1?"#605956":"#706666",a.lineWidth=t*(i===1?.28:.027),a.strokeRect(i*t,i*t,s-2*i*t,s-2*i*t);const l=a.getImageData(0,0,s,s);for(let i=0;i<l.data.length;i+=4){const f=(o()-.5)*20;for(let r=0;r<3;r++)l.data[i+r]+=f}a.putImageData(l,0,0)}function ro(a,s){const{material:n,atlas:t,owned:c,m:o}=a,l={value:0},i=Q(768,768,no);i.wrapS=i.wrapT=lt,i.repeat.set(16,8),c.push(i),n("drive",{map:i,roughness:.36,metalness:.16}),o.foyerGlass=new Z({uniforms:{sky:{value:o.city.map},trees:{value:s}},transparent:!0,depthWrite:!1,vertexShader:`
      varying vec3 eye;
      void main() {
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        eye=cameraPosition-p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 eye;
      uniform sampler2D sky, trees;
      void main() {
        vec3 ray=normalize(eye);
        vec2 uv=vec2(.5+.63*ray.x,.55-.73*ray.y);
        vec3 skyline=texture2D(sky,uv).rgb;
        vec3 park=texture2D(trees,uv+vec2(.06,.18)).rgb;
        float canopy=smoothstep(.0,.23,ray.y);
        vec3 color=mix(skyline,park,canopy)*vec3(.73,.87,.91);
        float edge=1.-clamp(ray.z,0.,1.);
        float ceiling=1.-smoothstep(.22,.51,-ray.y);
        gl_FragColor=vec4(color,.24+.49*edge*edge);
        gl_FragColor.rgb*=.28+.72*ceiling;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),n("foliage",{color:4874804,map:t("travertine",9),roughness:.9}),n("alloy",{color:10920864,metalness:.29,roughness:.49}),n("limestone",{map:t("travertine",2),color:11114919,roughness:.68}),n("stoneBand",{color:6051937,roughness:.6}),n("slate",{color:3421504,roughness:.45,metalness:.4}),n("lamp",{color:new ee(5.4,2.1,.54)},!0),n("poolLight",{color:16750891,transparent:!0,opacity:.76,map:o.ao.map,depthWrite:!1,blending:ct},!0),n("verdigris",{color:5346695,map:t("brass",2),roughness:.36,metalness:.48}),n("sandstone",{color:11573379,map:t("travertine"),roughness:.58});const f=Q(1024,32,(e,u,p)=>{e.fillStyle="#47352b",e.fillRect(0,0,u,p);for(let h=0;h<u;h+=16)e.fillStyle="#271912",e.fillRect(h,0,4,p),e.fillStyle="#735a3d",e.fillRect(h+4,0,2,p)});c.push(f),n("darkBronze",{map:f,roughness:.47,metalness:.4});for(const e of["hotelStone","fascia"])n(e,{color:e==="hotelStone"?10920616:9933718,map:t("travertine",4),roughness:.69});n("grille",{color:5719356,map:f,roughness:.68}),n("parapet",{color:12565685,roughness:.74}),n("rooftop",{map:t("roofscape"),color:13224914,roughness:.85});const r=t("roofscape");r.repeat.set(.59,.94),r.offset.set(.39,.04),n("roofSurface",{map:r,color:13224914,roughness:.87}),n("terrace",{color:7829632,map:t("travertine",4),roughness:.82}),n("roofGlass",{color:4411996,metalness:.54,roughness:.33}),n("awning",{color:5793635,metalness:.38,roughness:.16,transparent:!0,opacity:.49,depthWrite:!1,side:ce});for(const e of["ficus","frangipani","bloom","grass","rain","palm"]){const u=o[e]??n(e,{map:t(e),alphaTest:.42,side:ce},!0);u.map.anisotropy=1,u.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <project_vertex>",`
        vec3 base = instanceMatrix[3].xyz;
        vec2 toEye = normalize(cameraPosition.xz-base.xz+vec2(0.,.0001));
        float flip=sign(sin(1.581*base.x+base.z)+.0001);
        vec3 width = vec3(toEye.y,0.,-toEye.x)*length(instanceMatrix[0].xyz)*flip;
        vec3 world = base+width*position.x+instanceMatrix[1].xyz*position.y;
        // Wrap the lateral branches around the trunk below the fixed crown.
        float leafy=smoothstep(-.31,.04,position.y);
        float spread=length(width)*leafy;
        world.xz+=toEye*spread*(.196-.8*position.x*position.x);
        world.y+=spread*position.x*.13*sin(base.x*2.5+base.z);
        vec4 mvPosition=modelViewMatrix*vec4(world,1.);
        gl_Position=projectionMatrix*mvPosition;
      `)}}return o.guestGlass=new Z({uniforms:{dusk:l,curtains:{value:t("interiors")},canopy:{value:s},day:{value:o.city.map}},vertexShader:`
      varying vec3 pane, reflected, locationOnWall;
      varying float central, distanceToPane, incidence;
      void main(){
        vec4 world=modelMatrix * instanceMatrix * vec4(position,1.);
        vec3 n=normalize(mat3(modelMatrix*instanceMatrix)*normal);
        vec3 view=world.xyz-cameraPosition;
        locationOnWall=world.xyz;
        reflected=reflect(view,n);
        incidence=abs(dot(normalize(view),n));
        vec2 origin=instanceMatrix[3].xy;
        distanceToPane=length(cameraPosition-world.xyz);
        pane=vec3(uv,fract(sin(dot(origin,vec2(13.716,4.17)))*1637.62));
        central=step(2.95,length(instanceMatrix[1].xyz))*step(length(instanceMatrix[1].xyz),3.55);
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      uniform sampler2D canopy,day,curtains;
      uniform float dusk;
      varying vec3 pane, reflected, locationOnWall;
      varying float central, distanceToPane, incidence;
      // Coverage of a narrow line across the pixel footprint, even when
      // the line is much thinner than one pixel at the current resolution.
      float bar(float offset,float width,float pixel){
        float p=max(.0001,pixel);
        return clamp((.5*p+width-offset)/p,0.,min(1.,2.*width/p));
      }
      void main(){
        vec2 pixel=fwidth(pane.xy);
        float index=floor(fract(pane.z*31.47)*8.);
        vec2 cell=vec2(mod(index,4.),floor(index*.25));
        // A fixed interior behind the glass has different parallax from
        // the landscape. Keep UVs inside each room on the curtain atlas.
        vec3 ray=normalize(reflected);
        vec2 aperture=vec2(pane.x,(pane.y-central*.206)/(1.-central*.206));
        vec2 inset=vec2(.84,.9)*(aperture-.5)+vec2(ray.x,-ray.y)*.118;
        if(fract(pane.z*71.3)>.5) inset.x=-inset.x;
        vec2 local=clamp(.5+inset,.034,.966);
        vec3 room=texture2D(curtains,(cell+local)/vec2(4.,2.)).rgb;
        // Adjacent sheets have a small difference in tilt and slight
        // bowing around their gaskets. This is stable in pane coordinates.
        float sheet=fract(pane.z*17.7+step(.5,pane.x)*.347);
        vec2 flex=(fract(pane.xy*vec2(2.,1.))-.5)*.006;
        ray.xy+=flex+(sheet-.5)*vec2(.011,.007);
        // Distant towers stay on the horizon. Below them the reflected
        // ray meets the local canopy so individual crowns track the lens.
        // At the finite distance of the avenue the upper floors see
        // farther over the trees than those just above the portico.
        vec2 uv=vec2(.5-.465*ray.x,.46+ray.y*.79+(locationOnWall.y-16.)*.011);
        vec3 city=texture2D(day,clamp(uv,.002,.998)).rgb;
        float reach=max(2.,locationOnWall.y-5.)/max(.165,-ray.y);
        vec2 garden=locationOnWall.xz+ray.xz*reach;
        vec3 park=texture2D(canopy,garden*vec2(-.012,.012)+vec2(.56,.23)).rgb;
        float drive=(1.-smoothstep(3.,6.,abs(garden.x)))*smoothstep(10.,16.,garden.y)
                   *(1.-smoothstep(37.,45.,garden.y));
        park=mix(park,vec3(.064,.056,.062),drive*.83);
        vec3 sky=mix(park,city,smoothstep(.016,.275,uv.y));
        float grazing=1.-clamp(incidence,0.,1.);
        float fresnel=.43+.57*grazing*grazing;
        float edgeLight=pow(max(0.,1.-abs(ray.x+.83)),10.);
        float occupied=smoothstep(.605,.835,pane.z);
        float lit=(.022+occupied*(.91+.84*fract(pane.z*19.6)))*dusk;
        vec3 tint=mix(vec3(.75,.83,.97),vec3(.59,.72,.93),smoothstep(.53,.77,uv.y));
        float skylight=smoothstep(-.66,-.23,ray.y)*(1.-smoothstep(-.23,-.02,ray.y));
        vec3 glass=sky*tint*fresnel*(.87+sheet*.21)+vec3(.003,.006,.011);
        glass+=skylight*vec3(.005,.016,.026);
        float glow=smoothstep(7.,26.,locationOnWall.y)*smoothstep(.18,.51,-ray.y);
        glass+=glow*vec3(.033,.058,.097);
        float border=min(min(aperture.y,1.-aperture.y),min(pane.x,1.-pane.x));
        // Darken reveals within each bay, leaving the reflection continuous.
        float recess=smoothstep(.0,.102,border)*(1.-.64*smoothstep(.69,1.,aperture.y));
        glass*=1.-occupied*recess*.49;
        glass+=(room+vec3(.043,.009,.001))*lit*recess*(1.-.52*grazing);
        float flare=1.-smoothstep(.0,.33,abs(ray.y-.17));
        glass+=vec3(.42,.19,.046)*edgeLight*(.125+flare);
        glass+=vec3(.39,.22,.069)*edgeLight*edgeLight*flare*flare;
        glass*=.72+.28*smoothstep(.0,.041,border);
        // Satin caps, shadow lines and a narrow highlight on the return.
        vec3 silver=mix(vec3(.145,.132,.124),vec3(.49,.454,.429),smoothstep(.0,.163,pane.y));
        silver+=vec3(.29,.15,.053)*edgeLight;
        silver*=.91+.095*sheet+.11*smoothstep(-.8,.82,ray.x);
        float dx=min(abs(pane.x-.5),min(pane.x,1.-pane.x));
        float mullion=bar(dx,.0075,pixel.x);
        float bead=bar(dx,.0032,pixel.x);
        float joint=bar(abs(pane.y-.196),.016,pixel.y);
        float strip=bar(abs(pane.y-.096),.009,pixel.y);
        silver*=1.-.64*strip;
        silver+=vec3(.23,.24,.25)*bar(abs(pane.y-.14),.014,pixel.y);
        silver*=1.-.4*bar(min(pane.x,1.-pane.x),.006,pixel.x);
        silver*=1.-.42*bar(abs(pane.y-.031),.019,pixel.y);
        vec3 frame=mix(vec3(.031,.032,.034),silver*.8,.77+.22*sheet);
        glass=mix(glass,frame,mullion);
        glass*=1.-.56*bead;
        vec3 color=mix(silver,glass,smoothstep(.206-.5*pixel.y,.206+.5*pixel.y+.00001,pane.y));
        color*=1.-.8*max(joint,bar(min(pane.y,1.-pane.y),.011,pixel.y));
        float haze=smoothstep(42.,584.,distanceToPane)*.36;
        gl_FragColor=vec4(mix(mix(glass,color,central),vec3(.24,.29,.36),haze),1.);
        #include <colorspace_fragment>
      }`,toneMapped:!1}),l}function so(a){const s=new je(new we(66,60),{textureWidth:a?256:512,textureHeight:a?256:320,multisample:0,clipBias:.003,color:8684416});s.position.set(0,.014,0),s.camera.layers.enable(2),s.rotation.x=-Math.PI/2;const n=s.getRenderTarget();n.texture.generateMipmaps=!0,n.texture.minFilter=Ft;const t=s.material,c=s.onBeforeRender;let o=null;return s.onBeforeRender=function(l,i,f,...r){const e=performance.now(),u=f.position.z,p=f.rotation.y;to(o,e,u,p,this.userData.constrained)&&(c.call(this,l,i,f,...r),o={time:e,z:u,yaw:p})},t.transparent=!0,t.depthWrite=!1,t.uniforms.strength={value:0},t.vertexShader=`varying vec2 paving;
`+t.vertexShader.replace("void main() {",`void main() {
 paving=position.xy;`),t.fragmentShader=`varying vec2 paving; uniform float strength;
`+t.fragmentShader.replace("vec4 base = texture2DProj( tDiffuse, vUv );",`
    vec2 projected = vUv.xy/vUv.w;
    float z = -paving.y;
    float outside=smoothstep(-1.,2.,z);
    float distanceToEye=length(vec3(paving.x,0.,z)-cameraPosition);
    float grazing=1.-clamp(cameraPosition.y/max(.01,distanceToEye),0.,1.);
    float lod=.23+.41*outside+smoothstep(2.,18.,distanceToEye)*.83;
    vec2 blur=vec2(.00065,.0018)*(1.+outside);
    vec4 base=textureLod(tDiffuse,projected,lod)*.5;
    base+=.25*(textureLod(tDiffuse,projected+blur,lod)+textureLod(tDiffuse,projected-blur,lod));
    `).replace("#include <colorspace_fragment>",`
    #include <colorspace_fragment>
    float fade=(1.-smoothstep(13.,24.9,z))*smoothstep(-30.,-26.,z);
    gl_FragColor.a=strength * fade * mix(.13,.26,outside) * (1.+1.14*grazing*grazing);
    `),s}const Ze=`
  varying vec2 screen;
  void main() {
    screen = vec2(uv.x, 1.0 - uv.y);
    gl_Position = vec4(position.xy, 0.999999, 1.0);
  }
`,mt=`
  varying vec2 screen;
  uniform float progress, aspect;
  vec2 cover(float ratio) {
    return min(vec2(1.), vec2(aspect / ratio, ratio / aspect));
  }
  vec4 photo(sampler2D t, vec2 uv) {
    return texture2D(t, vec2(uv.x, 1. - uv.y));
  }
`,io=mt+`
  uniform sampler2D city, daybreak;
  uniform float centre, lens, pitch, altitude, yaw;
  void main() {
    // Project the same world-space ray as the Three camera. The horizon
    // falls as the gimbal levels out. There is no change of location or
    // time of day between the first gap in the clouds and the portico.
    vec2 slope = vec2((screen.x-centre)*aspect, .5-screen.y) * lens;
    float c=cos(pitch), s=sin(pitch);
    vec3 dir=normalize(vec3(slope.x, slope.y*c-s, slope.y*s+c));
    float bearing=atan(slope.x,c+.38*slope.y*s)-yaw;
    float elevation=atan(dir.y,dir.z);
    // The first row of actual buildings is several hundred metres closer
    // than this skyline. Only the lower part of the vista shows parallax.
    float height=clamp(altitude/160.,0.,1.);
    float horizon=.31-.218*height;
    float v=horizon-elevation*1.29;
    vec2 uv=vec2(.5+.526*bearing,v);
    uv.x = 1. - abs(1. - abs(uv.x));
    vec3 town=photo(city,clamp(uv,.001,.999)).rgb;
    float sun=exp(-3.8*length(vec2(bearing+.67,elevation-.11)));
    vec3 air=vec3(.84,.88,.97)+vec3(.16,.065,.0)*sun;
    vec3 distant=mix(town,air,.108+.108*exp(-18.*abs(v-.31)));
    vec2 highUV=vec2(.5+.51*bearing,clamp(.245+.42*v,.003,.28));
    vec3 highSky=photo(daybreak,highUV).rgb;
    distant=mix(highSky,distant,smoothstep(-.255,.066,v));
    gl_FragColor=vec4(distant,1.);
  }
`,lo=mt+`
  uniform sampler2D daybreak, cloudbank, cloud;
  uniform float centre;
  vec4 sunlight() {
    vec2 offset=(screen-vec2(centre-.64/aspect,.21))*vec2(aspect,.95);
    float glow=exp(-2.94*length(offset));
    float amount=(.18*glow+.008*(1.-screen.y))*
      smoothstep(.06,.144,progress)*(1.-smoothstep(.164,.309,progress));
    return vec4(1.,.855,.628,1.)*amount;
  }
  // Project each bank from its own distance to the camera. As the lens
  // advances, nearer banks expand and pass the edges first.
  vec4 bank(sampler2D tex, vec2 ray, vec2 origin, vec2 span, float depth) {
    vec2 uv = (ray * depth - origin) / span + .5;
    vec4 vapor = photo(tex, uv);
    vec2 edge = min(uv, 1. - uv);
    vapor.a *= smoothstep(0., .06, min(edge.x, edge.y));
    return vapor;
  }
  vec4 over(vec4 base, vec4 layer, float opacity) {
    float alpha = layer.a * opacity;
    return mix(base, vec4(layer.rgb, 1.), alpha);
  }
  void main() {
    vec4 light=sunlight();
    if(progress >= .154) {
      gl_FragColor=light;
      return;
    }
    float fly = progress / .154;
    vec2 ray = screen - vec2(.5, .595);
    vec2 skyUV = .5 + (screen - .5) * cover(1.777) / (1. + .79 * fly);
    skyUV.y += .17 * fly;
    vec3 sky = photo(daybreak, skyUV).rgb;
    // Before the side banks enter, the opaque cloud photograph fills the frame.
    if (fly <= .045) {
      gl_FragColor = vec4(sky, 1.);
      return;
    }

    // Erode the deck from its low valley. Two scales of rolling cloud
    // detail keep the leading edge irregular and attached to the vapour.
    float slope = dot(sky, vec3(.4, .45, .15)) - .83;
    vec2 detailUV = vec2(.5, .73) + ray * vec2(min(.65, aspect * .36), .51) * (1. - .58 * fly);
    float detail = photo(daybreak, detailUV).r - .8;
    float ridge = length(ray * vec2(.99, 1.16));
    // Avoid projecting foreground vapour texture into clear sky.
    // Limit the erosion to the region drawn behind the opaque cloud deck.
    ridge += max(-.16,(.31 * slope + .26 * detail) * smoothstep(.15, .42, screen.y));
    ridge += .08 * ray.x + .11 * ray.y;
    float hole = smoothstep(.225, .94, fly) * 1.04 - .071;
    float alpha = smoothstep(hole - .14, hole + .15, ridge);
    alpha = mix(1., alpha, smoothstep(.18, .39, fly));
    float mist = 1. - smoothstep(.66, 1., fly);
    vec4 result = vec4(sky * alpha, alpha) * mist;

    // One high veil, two opposing side banks and a low foreground shelf.
    // Their bases drift down as we descend, leaving wisps below the hotel.
    ray.x *= clamp(aspect, .81, 2.25);
    float entry = smoothstep(.045, .34, fly);
    if(fly<.76) {
      vec4 high = bank(cloudbank, ray, vec2(-.08, -.184), vec2(1.1, .22), 1. - .96 * fly);
      result = over(result, high, .48 * entry * (1. - smoothstep(.46, .76, fly)));
    }
    vec4 right = bank(cloud, ray, vec2(.415, .038), vec2(-.91, .56), 1. - .82 * fly);
    result = over(result, right, .94 * entry * (1. - smoothstep(.71, 1., fly)));
    vec4 left = bank(cloudbank, ray, vec2(-.472, .073), vec2(1.12, .43), 1. - .85 * fly);
    result = over(result, left, entry * (1. - smoothstep(.74, 1., fly)));
    if(fly<.85) {
      vec4 nearBank = bank(cloudbank, ray, vec2(.048, .239), vec2(1.84, .52), 1. - 1.15 * fly);
      result = over(result, nearBank, entry * (1. - smoothstep(.54, .85, fly)));
    }
    // Thin condensed vapour between the banks and the roof. Its optical
    // thickness falls as we fly beneath the clouds, well after the title.
    float vapour=(.2+.54*abs(detail))*(1.-smoothstep(.34,.80,fly));
    vec3 haze=mix(vec3(.89,.92,.96),vec3(1.,.924,.788),.75*(1.-screen.x));
    vec4 drift=result+(1.-result.a)*vec4(haze,1.)*vapour;
    gl_FragColor=drift*(1.-light.a)+light;
  }
`;function co(a,s,n){const t=.25+1.04*I(.225,.94,n/.154);if(t>=.6)return;const c=Math.max(0,.5-t/.86)*s.width,o=Math.max(0,.405-t)*s.height;a.setScissor(c,o,s.width-2*c,Math.min(1,.405+t)*s.height-o),a.setScissorTest(!0)}function fo({motion:a,timing:s,maps:n}){const{daybreak:t,cloudbank:c,cloud:o,district:l}=n,i=G.useRef(),f=G.useRef(),r=G.useMemo(()=>({progress:{value:0},aspect:{value:1},centre:{value:.5},city:{value:l},lens:{value:1},pitch:{value:0},yaw:{value:0},altitude:{value:0},daybreak:{value:t},cloudbank:{value:c},cloud:{value:o}}),[t,c,o,l]);return ft(({size:e,camera:u,gl:p})=>{const h=a.p;if(i.current.visible=h>.18*.154&&h<.43,f.current.visible=h<.309,h>=.43)return;h>=.032&&h<.1&&co(p,e,h);for(const m of[i.current,f.current])m.material.uniforms.progress.value=h,m.material.uniforms.aspect.value=e.width/e.height;const d=i.current.material.uniforms;d.centre.value=.5+.5*s.current.rail*pt(h).rail/e.width,f.current.material.uniforms.centre.value=d.centre.value,d.altitude.value=u.position.y,d.lens.value=2/u.projectionMatrix.elements[5],d.pitch.value=-u.rotation.x,d.yaw.value=u.rotation.y}),D.jsxs(D.Fragment,{children:[D.jsxs("mesh",{ref:i,frustumCulled:!1,renderOrder:99,layers:1,children:[D.jsx("planeGeometry",{args:[2,2]}),D.jsx("shaderMaterial",{uniforms:r,vertexShader:Ze,fragmentShader:io,depthWrite:!1,toneMapped:!1})]}),D.jsxs("mesh",{ref:f,frustumCulled:!1,renderOrder:100,layers:1,onBeforeRender:e=>{a.p<.1&&e.setScissorTest(!1)},children:[D.jsx("planeGeometry",{args:[2,2]}),D.jsx("shaderMaterial",{uniforms:r,vertexShader:Ze,fragmentShader:lo,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})]})]})}function uo(a){const s=new Z({uniforms:{walls:{value:a.atlas("flats")},services:{value:a.atlas("roofscape")}},vertexShader:`
      varying vec3 point, n;
      varying vec2 face;
      varying float hue;
      void main() {
        vec4 p=instanceMatrix*vec4(position,1.);
        point=p.xyz;
        n=normalize(mat3(instanceMatrix)*normal);
        vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec2 span=normal.y>.5 ? scale.xz : vec2(abs(normal.x)>.5 ? scale.z : scale.x,scale.y);
        face=uv * span;
        hue=fract(sin(dot(instanceMatrix[3].xz, vec2(1.173,4.47)))*312.4);
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      varying vec3 point, n;
      varying vec2 face;
      varying float hue;
      uniform sampler2D walls, services;
      void main() {
        vec3 tint=mix(vec3(.89,.80,.65),vec3(.72,.93,1.2),hue);
        vec3 wall=texture2D(walls,face/vec2(25.,23.)+vec2(hue,0.)).rgb;
        vec3 top=texture2D(services,face/21.+hue*.34).rgb;
        float sun=max(0.,dot(n,normalize(vec3(-.91,.79,.38))));
        vec3 light=vec3(.21,.235,.31)+sun*vec3(1.06,.86,.64);
        vec3 paint=mix(tint*wall,top*(.69+.66*hue),step(.6,n.y));
        float range=length(cameraPosition-point);
        float air=smoothstep(90.,545.,range);
        paint*=light*(.38+.62*smoothstep(6.,22.,point.y));
        paint=mix(paint,vec3(.45,.5,.59),air*.56);
        gl_FragColor=vec4(paint,1.);
        #include <colorspace_fragment>
      }`,toneMapped:!1});a.m.flats=s}function po(a,s){uo(a);const{box:n,foot:t}=s;let c=781;const o=()=>(c=c*16807%2147483647)/2147483647,l=(i,f,r,e,u,p)=>{const h=Math.cos(p),d=Math.sin(p);function m(g,y,x,w,R,M,B){n(g,i+y*h+x*d,w,f-y*d+x*h,R,B,M,p)}if(m("flats",0,0,u/2,r,e,u),u>12){const g=r*(.24+o()*.42);m("flats",.17*r,e*.5,u*.48,g,4,u*.96),m("parapet",.17*r,e*.5,u*.96,g+.2,4.4,.28),m("street",r*(o()-.5)*.45,0,u+1,r*.28,e*.52,2.1),m("parapet",0,0,u+.02,r*.17,e*.79,.056);for(const y of[-1,1])m("parapet",0,y*e*.5,u,r+.2,.24,.51),m("parapet",y*r*.5,0,u,.24,e,.51);for(let y=0;y<2;y++)m("slate",r*.32,e*(y-.5)*.17,u+.58,1.8,1.52,1.19)}t(i+u*.42,f-u*.2,r*1.85+u,e*1.8,.19)};for(const i of[-1,1]){for(let f=0;f<9;f++){const r=52-f*34;for(let e=0;e<6;e++){if(e===0&&i>0&&r>-48)continue;const u=i*(116+e*38+o()*11),p=(3+Math.floor(o()*(e>1?8:5)))*3.1,h=14+o()*11,d=15+o()*13,m=i*(.23+Math.floor(e/2)*.29)+o()*.36-.18;l(u,r+o()*8,d,h,p,m),o()>.46&&l(u+i*13,r-9,10,12,8+o()*9,m)}}for(let f=0;f<120;f++){const r=i*(81+o()*166),e=46-o()*269;r>0&&r<139&&e>-42||O(s,r,0,e,9+o()*12,f)}}for(let i=0;i<5;i++)for(let f=-4;f<=4;f++){const r=f*22+o()*6,e=-182-i*29+o()*8;l(r,e,14+7*o(),12+7*o(),(i>1?10:6)+o()*(i>1?24:11),.15+Math.sin(f+i)*.55)}for(let i=0;i<135;i++)O(s,(o()-.5)*202,0,-138-o()*40,10+o()*8,i);a.material("treeCover",{map:a.atlas("treetops",4),color:11184830});for(const i of[-1,1])s.panel("treeCover",i*211,6.7,-144,252,204,0,-Math.PI/2),s.panel("treeCover",i*237,6.72,15,200,114,0,-Math.PI/2);s.panel("treeCover",0,6.85,-192,670,108,0,-Math.PI/2),a.material("grove",{map:a.atlas("treetops",8),color:14077127},!0),s.panel("grove",0,.38,183,324,251,-.053,-Math.PI/2);for(let i=0;i<13;i++){const f=59+i*10.8;for(let r=-11;r<=11;r++){const e=9.2*r+o()*8,u=(i===0?5.2:9)+7*o();if(Math.abs(e)<8&&f<100){O(s,e,0,f+.053*e+o()*5,3.5+o()*3.7,r);continue}O(s,e,0,f+.053*e+o()*5,u,r+i)}}l(-62,92,26,13,14,-.08),l(-45,98,11,22,11,-.08),l(-55,122,18,14,21,-.08),l(-41,130,12,25,15,-.08),l(68,118,18,25,19,.46),l(47,139,24,17,12,.46),l(51,156,34,11,16,.46);for(let i=0;i<60;i++){const f=(i%2?1:-1)*(15+40*o());O(s,f,0,82+96*o(),12+9*o(),Math.floor(o()*7))}for(let i=0;i<10;i++)for(let f=-4;f<=4;f++){const r=f*5.8+3.9*(o()-.5),e=59.2+i*5.3+.053*r+o()*2.6,u=4.5+o()*2.2+Math.min(3.4,Math.abs(r)*.22+i*.31);O(s,r,.1,e,u,o()<.14?0:1)}}function mo(a){const s=a.m.grove.map.image,n=Q(192,3072,(t,c,o)=>{t.fillStyle="#646269",t.fillRect(0,0,c,o);for(let r=0;r<4;r++){const e=12+r*44;for(const u of[8,31]){const p=t.createLinearGradient(e+u-6,0,e+u+6,0);p.addColorStop(0,"#48393100"),p.addColorStop(.5,"#312d354d"),p.addColorStop(1,"#48393100"),t.fillStyle=p,t.fillRect(e+u-6,0,12,o)}}t.fillStyle="#cac2b3";for(const r of[5,94,98,186])t.fillRect(r,0,1.65,o);for(const r of[50,141])for(let e=5;e<o;e+=74)t.fillRect(r,e,1.75,32);const l=t.getImageData(0,0,c,o);for(let r=0;r<o;r+=612)t.drawImage(s,-148,r,510,612);const i=t.getImageData(0,0,c,o).data;let f=184;for(let r=0;r<l.data.length;r+=4){const e=r/4%c,u=Math.floor(r/(4*c)),p=Math.abs(2*e/c-1),h=Math.sin(u*.032+e*.017)+Math.cos(u*.0081-e*.021),d=Me.clamp(.52*p+.29*h+.53-i[r+1]*.007,0,1),m=29*((f=f*16807%2147483647)/2147483647-.5);for(let g=0;g<3;g++)l.data[r+g]=l.data[r+g]*(1.18-.072*g-d*(.65-.12*g))+m}t.putImageData(l,0,0)},{willReadFrequently:!0});a.owned.push(n),a.material("asphalt",{map:n,toneMapped:!1},!0)}function Ce(a,s,n,t,c,o,l){a.panel("asphalt",s,o<1?.048:.063,n,t,c,o,-Math.PI/2);const i=Math.cos(o),f=Math.sin(o);for(const[r,e,u]of l){const p=r*(t/2+.2),h=(e+u)/2;a.box("street",s+p*i+h*f,.03,n-p*f+h*i,.43,.19,u-e,o)}}function ho(a,s,n,t,c){const o=Math.cos(t),l=Math.sin(t);function i(f,r,e,u,p,h,d,m=a.box){m(f,s+r*o+e*l,u,n-r*l+e*o,p,d,h,t)}a.foot(s+.32,n,7.8,3.5,.18),i(c,0,0,.64,4.65,1.83,.6,a.round),i("smoke",-.22,0,.94,3.12,1.67,.71,a.round),i(c,-.23,0,1.31,2.09,1.55,.14,a.round),i(c,-.32,0,1.07,.099,1.69,.44);for(const f of[-1,1])for(const r of[-1,1]){const e=1.41*f;for(const[u,p,h,d]of[["black",.69,.83,.23],["pewter",.4,.96,.06]])a.cyl(u,s+e*o+r*h*l,.39,n-e*l+r*h*o,p,d,p,t,Math.PI/2);i(f===1?"shade":"velvet",2.3*f,r*.53,.79,.07,.57,.18)}}function go(a){const s=a.group({distant:!0}),{box:n}=s;a.material("turf",{map:a.atlas("travertine",8),color:6848835,roughness:1}),a.material("outfield",{map:a.atlas("travertine",3),color:9732434,roughness:.94}),n("turf",0,-.56,25,650,.8,522),n("outfield",105,-.14,2,65,.13,91,.17),po(a,s),mo(a),Ce(s,-87,-59,12,204,.093,[[-1,-102,96],[1,-102,96]]);const t=Math.PI/2-.053;Ce(s,0,49,13,208,t,[[-1,-104,104],[1,-104,-84],[1,-71,-38],[1,-28,-4],[1,4,28],[1,38,104]]);for(const o of[-208,208])Ce(s,o*Math.sin(t),49+o*Math.cos(t),13,208,t,[[-1,-104,104],[1,-104,104]]);for(const o of[-1,1]){n("drive",o*33,-.052,32,10,.2,30);for(let i=0;i<3;i++)for(let f=0;f<4;f++){const r=o*(42+7.7*f),e=14+8.7*i,u=6.55+2.73*Math.sin(4.08*f+i*2+o);s.foot(r,e,13,11,.153),O(s,r,0,e,u+1.4,f+i+1)}for(let i=0;i<53;i++){const f=o*(74+5*Math.sin(i*1.144)),r=38-i*3.18;o>0&&r<-23&&r>-59||O(s,f,0,r,10+4.6*Math.sin(i*1.62),i+1)}if(o>0)for(let i=0;i<14;i++){const f=83+i*4.25,r=32+5*Math.cos(i*2.33),e=6.4+2.1*Math.sin(i*2.63);O(s,f,0,r,e,i),s.foot(f+e*.35,r-e*.12,e*1.64,e,.01)}for(let i=0;i<16;i++)O(s,o*(54+9*Math.sin(i*5.35)),0,-66-i*4.38,8+4*Math.sin(i*1.32),i+2);for(let i=0;i<6;i++)O(s,o*(7.6+3.81*i),0,40+Math.sin(i),3.75+.81*Math.sin(i*6.8),1);n("leaf",o*15.8,.51,41,22,1.1,1.3),n("foliage",o*15.8,1.07,41,21.88,.28,1.22);const l=o>0?[11,27,36,57,82]:[14,32,44,69,78,89];for(const[i,f]of l.entries()){const r=o*f;ho(s,r,49+.053*r+o*(i%3===1?1.65:4.68),o<0?-.053:Math.PI-.053,["slate","ivory","pewter","cream","black"][(i+o+1)%5])}}const c=s.finish();return c.traverse(o=>{o.isMesh&&(o.layers.set(1),o.material===a.m.flats&&(o.castShadow=!1))}),c}function $e(a){const s=new we(1,1,a,a),n=s.attributes.position;for(let t=0;t<n.count;t++){const c=n.getX(t),o=-n.getY(t),l=Math.min(1.28,4*(c*c+o*o)),i=Math.sin(13*c+3*o)*Math.sin(11*o-c);n.setXYZ(t,c,1-l+.14*i,o)}return s.computeVertexNormals(),s}function vo(a){return a.anisotropy=1,new Z({uniforms:{crowns:{value:a}},alphaTest:.38,toneMapped:!1,vertexShader:`
      varying vec2 leafUV;
      varying vec3 tint;
      void main() {
        vec4 p=instanceMatrix*vec4(position,1.);
        // The four species share one texture and one instanced draw.
        float tile=instanceColor.r;
        vec2 cell=vec2(mod(tile,2.),1.-floor(tile*.5));
        leafUV=(cell+.016+uv*.968)*.5;
        vec3 sun=normalize(vec3(-1.,.92,.53));
        mat3 basis=mat3(instanceMatrix);
        vec3 facing=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),
          dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
        float direct=max(0.,dot(facing,sun));
        float haze=smoothstep(70.,420.,length(cameraPosition-p.xyz));
        tint=(vec3(.32,.39,.47)+direct*vec3(.65,.56,.44))*instanceColor.g;
        tint+=vec3(.12,.14,.18)*haze;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:`
      uniform sampler2D crowns;
      varying vec2 leafUV;
      varying vec3 tint;
      void main() {
        vec4 leaf=texture2D(crowns,leafUV);
        if(leaf.a<.38) discard;
        gl_FragColor=vec4(leaf.rgb*tint,1.);
        #include <colorspace_fragment>
      }`})}function yo(a,s,n,t){const c=vo(a.atlas("crowns")),o=$e(2),l=$e(5);a.owned.push(c,o,l);const i=new Map(["rain","palm","ficus","frangipani"].map(u=>[a.m[u],u])),f=new te,r=new st,e=new ee;for(const u of[s,n,t]){const p=[];if(u.traverse(d=>{const m=i.get(d.material);if(!(!d.isInstancedMesh||!m))for(let g=0;g<d.count;g++){d.getMatrixAt(g,f);const y=f.elements,x=y[12],w=y[13],R=y[14],M=Math.hypot(y[0],y[2]),B=y[5];if(B<2.5||(R<-130||Math.abs(x)>100||R>104)&&B<15)continue;const T=x*3.42+R*7.81,z=m==="palm",A=m==="rain",b=z?3:m==="ficus"?1:Math.sin(T)>.69?2:A?0:1,j=A?u===s?3:5:z||m==="ficus"?1:3;for(let P=0;P<j;P++){const k=T+(P-1)*Math.PI*2/Math.max(1,j-1),v=Math.sin(T*.71+P*11.31),_=P?(.21+.045*v)*M:0,C=M*(z?.72:P?.43+.069*v:.61),E=z?.19:(A?.27:.29)-(P?.091:0),F=B*(z?.075:.085+.013*v);r.position.set(x+_*Math.cos(k),w+B*(E+.051*v)-F,R+_*Math.sin(k)),r.rotation.set(-.12+.19*v,.87*Math.sin(k*2.53),.21*Math.cos(k)),r.scale.set(C,F,C*(.89+.14*Math.cos(k*4.1))),r.updateMatrix();const U=A&&P&&v>.15?1:b;p.push({matrix:r.matrix.clone(),tile:U,light:.77+.23*v})}}}),!p.length)continue;p.sort((d,m)=>m.matrix.elements[14]-d.matrix.elements[14]);const h=new Pe(u===s?o:l,c,p.length);p.forEach(({matrix:d,tile:m,light:g},y)=>{h.setMatrixAt(y,d),h.setColorAt(y,e.setRGB(m,g,0))}),h.renderOrder=2,h.layers.set(1),u.add(h)}}const X={front:150,bow:72,court:58,wing:18,pool:[63,4.9,-41]};function ve(a,s,n,t,c,o,l=!0){const{box:i,panel:f}=a;i("terrace",s,o-.12,n,t,.24,c);for(const r of[-1,1])i("fascia",s,o+.18,n+r*(c-.24)/2,t,.6,.24),i("fascia",s+r*(t-.24)/2,o+.18,n,.24,.6,c),i("parapet",s,o+.5,n+r*(c-.24)/2,t,.06,.3),i("parapet",s+r*(t-.24)/2,o+.5,n,.3,.06,c);if(l){const r=Math.ceil(c/24),e=(c-1.1)/r;for(let u=0;u<r;u++)f("rooftop",s,o+.025,n+e*(u-(r-1)/2),t-1.1,e,0,-Math.PI/2)}}function Je(a,s,n,t,c,o,l){a.box("hotelStone",s,o+l/2,n,t,l,c);for(const i of[.19,.49,.79])a.box("stoneBand",s,o+i*l,n,t+.1,.16,c+.1);a.box("parapet",s,o+l,n,t+.34,.15,c+.34),a.box("terrace",s,o+l+.1,n,t,.11,c)}function ye(a,s,n,t,c,o,l,i,f){const r=c/o,e=Math.cos(t),u=Math.sin(t),p=(d,m,g,y,x,w,R)=>a.box(d,s+m*e+y*u,g,n-m*u+y*e,x,w,R,t),h=r*.565;for(let d=0;d<l;d++){const m=i+d*3.14;p("hotelStone",0,m+1.57,.14,c,1.02,.35),p("fascia",0,m+1.17,.32,c,.12,.18),p("stoneBand",0,m+1.06,.29,c,.068,.14);for(let g=0;g<o;g++){const y=(g+.5-o/2)*r;p("guestGlass",y,m,.012,h,2.15,.06),p("slate",y,m-1.06,.16,h,.062,.38),p("grille",y-h*.45,m,.157,.09,2.12,.28)}for(let g=0;g<=o;g++){const y=g===0||g===o,x=(r-h)*(y?.5:1),w=(g-o/2)*r+(y?Math.sign(o/2-g)*x/2:0);if(p("hotelStone",w,m,.16,x,2.12,.34),f)for(const R of[-.68,0,.68])p("stoneBand",w,m+R,.329,x,.155,.032)}}}function xo(a,s){const{box:n}=a,t=X.bow/2,c=25,o=X.bow/c;for(let l=0;l<c;l++){let u=function(p,h,d,m,g){n(p,i+d*Math.sin(r),h,f+d*Math.cos(r),e+.018,m,g,r)};const i=(l+.5)*o-t,f=3.44-.0034*i*i,r=Math.atan(.0068*i),e=o/Math.cos(r);for(let p=0;p<6;p++){const h=8.45+3.14*p;u("guestGlass",h,.06,3.14,.17)}u("alloy",26.43,0,1.48,.51),u("pewter",27.2,0,.1,.61),u("alloy",6.48,0,.98,.53),n("fascia",i,26.42,f+.26,.038,1.43,.048,r),n("terrace",i,26.36,(f-6)/2,o+.012,.46,f+6,0),Math.abs(i)>4&&(Math.abs(i)<13?s.panel("foyerGlass",i,3.14,-.07,o,6.28):s.box("guestGlass",i,3.14,-.13,o,6.28,.12),s.box("metal",i,3.14,0,.09,6.28,.12))}n("terrace",0,26.26,-13.6,72,.63,15.23),n("fascia",0,26.66,-21.1,72,.58,.28),n("hotelStone",0,16.15,-20.7,72,20.2,.68);for(const l of[-33.9,-30.9,30.9,33.9])n("hotelStone",l,16.33,-10.76,3,20.14,18.24);for(const l of[-18,18])a.panel("roofSurface",l,26.604,-11,35.9,19.4,0,-Math.PI/2);for(const l of[-17.8,-17.35,-6.3])n("parapet",0,26.72,l,67,.21,.18);for(let l=-8;l<=8;l++)n("fascia",l*3.9,26.71,-12.1,.103,.19,11.6);s.box("slate",0,6.09,-9.8,73,.25,26.74),s.box("alloy",0,6.11,3.61,73,.29,.17),s.box("bronze",0,6,3.703,73,.053,.048)}function bo(a,s,n,t=a,c=a){const o=(X.front-X.bow)/2;xo(a,s);for(const r of[-1,1]){const e=a,{box:u}=e,p=r*(X.bow+o)/2;u("hotelStone",p,13.32,-10,o,26.64,19),ye(e,p,-.5,0,o,8,6,7.95,!0),u("fascia",p,26.14,-.31,o,1.24,.39),u("slate",p,26.84,-.28,o+.07,.14,.43),r<0&&(u("darkBronze",-65.4,26.14,-.05,17.65,1.33,.16),e.print("GRAND HYATT",-65.4,26.14,.061,16.4,1.85)),ve(e,p,-10,o,19,26.38,!1),e.panel("roofSurface",p,26.415,-10,o-1,18,0,-Math.PI/2);for(let h=0;h<8;h++){const d=p+(h-3.5)*o/8;u("grille",d,2.54,-.46,2.87,5.1,.19);for(let m=0;m<5;m++)u("bronze",d,m+.53,-.35,2.87,.095,.097)}for(let h=0;h<3;h++)u("stoneBand",p,5.24+.63*h,-.44,o,.147,.18);Je(e,r*38.3,-14.1,14.8,11.73,26.58,2.98)}const l=c,{box:i}=l;for(const r of[-1,1]){const e=r*(X.court+X.wing)/2;i("hotelStone",e,12.98,-48.2,X.wing,25.96,58),ve(l,e,-48.2,X.wing,58,26.06),ye(l,r*29,-48.38,-r*Math.PI/2,57.5,14,5,10.91,!1),i("hotelStone",e,9.41,-96,18,18.82,38),ye(l,r*29,-96,-r*Math.PI/2,38,9,3,9.71,!1),ve(l,e,-96,18,38,18.88,!1);for(let p=0;p<6;p++)i("foliage",e+r*5.6,19.32,-81-6*p,4.6,.83,5.5),O(n,e+r*5.6,19.63,-81-6*p,4+Math.sin(p),p+1);const u=r>0?26:16;i("hotelStone",e,22.64,-116.7,15.4,7.72,u+.32),Je(l,e,-116.7,14.9,u,26.5,1.55)}const f=X.wing+1;i("hotelStone",0,13.17,-134+f/2,94,26.34,f),ve(l,0,-134+f/2,94,f,26.44,!1),ye(l,0,-134+f,0,94,23,6,7.89,!0);for(let r=-1;r<=1;r++)l.panel("roofSurface",r*30.94,26.47,-124.5,30.93,18.2,0,-Math.PI/2);wo(t,n)}function wo(a,s){const{box:n}=a;n("paving",0,2.2,-68,58.1,4.4,94),n("water",0,4.49,-100.5,25.2,.16,9.5),n("slate",0,4.56,-55,16,.34,64),n("water",0,4.76,-55,14.8,.12,63);for(let t=0;t<8;t++)n("verdigris",0,4.82+t*.126,-79-t*.85,14.88,.14,.79);for(const t of[-1,1]){n("sandstone",t*8.11,4.99,-54,.68,1.3,65);for(let c=0;c<8;c++){const o=-27-c*8.53;n("foliage",t*17.4,4.52,o,11.82,.29,7.7),n("leaf",t*12.1,4.95,o,1.08,1.1,7.5),O(s,t*(19.5+Math.sin(c*6.3+t)),4.66,o,6.5+2.2*Math.sin(c+t),c),n("sandstone",t*8,5.33,o,1.26,1.76,1.58),a.foot(t*19.5,o,10,9,4.71)}for(let c=0;c<4;c++)a.cyl("teak",t*(c*3.55+1.7),5.35,-108,.12,1.9,.12),a.cyl("linen",t*(c*3.55+1.7),6.31,-108,2.65,.16,2.65)}}function Mo(a,s=!1){const n=a[0].index!==null,t=new Set(Object.keys(a[0].attributes)),c=new Set(Object.keys(a[0].morphAttributes)),o={},l={},i=a[0].morphTargetsRelative,f=new ze;let r=0;for(let e=0;e<a.length;++e){const u=a[e];let p=0;if(n!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!t.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.attributes[h]),p++}if(p!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". Make sure all geometries have the same number of attributes."),null;if(i!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!c.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+".  .morphAttributes must be consistent throughout all geometries."),null;l[h]===void 0&&(l[h]=[]),l[h].push(u.morphAttributes[h])}if(s){let h;if(n)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". The geometry must have either an index or a position attribute"),null;f.addGroup(r,h,e),r+=h}}if(n){let e=0;const u=[];for(let p=0;p<a.length;++p){const h=a[p].index;for(let d=0;d<h.count;++d)u.push(h.getX(d)+e);e+=a[p].attributes.position.count}f.setIndex(u)}for(const e in o){const u=Qe(o[e]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" attribute."),null;f.setAttribute(e,u)}for(const e in l){const u=l[e][0].length;if(u===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[e]=[];for(let p=0;p<u;++p){const h=[];for(let m=0;m<l[e].length;++m)h.push(l[e][m][p]);const d=Qe(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" morphAttribute."),null;f.morphAttributes[e].push(d)}}return f}function Qe(a){let s,n,t,c=-1,o=0;for(let r=0;r<a.length;++r){const e=a[r];if(s===void 0&&(s=e.array.constructor),s!==e.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=e.itemSize),n!==e.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=e.normalized),t!==e.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(c===-1&&(c=e.gpuType),c!==e.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=e.count*n}const l=new s(o),i=new Gt(l,n,t);let f=0;for(let r=0;r<a.length;++r){const e=a[r];if(e.isInterleavedBufferAttribute){const u=f/n;for(let p=0,h=e.count;p<h;p++)for(let d=0;d<n;d++){const m=e.getComponent(p,d);i.setComponent(p+u,d,m)}}else l.set(e.array,f);f+=e.count*n}return c!==void 0&&(i.gpuType=c),i}function zo(a){const s=[];function n(c,o,l,i,f=!0){const r=f?Math.SQRT2:1,e=new it(l*r,o*r,i,f?4:10,1,!1,f?Math.PI/4:0);s.push(e.translate(0,c+i/2,0))}a==="Basalt foot"&&n(0,.78,.71,.133),a==="Patinated bronze"&&n(.72,.18,.58,.32,!1);for(let c=0;c<6;c++){const o=.115+c*.101,l=.68-c*.042;a==="Fluted amber glass"&&n(o,l-.04,l-.071,.082),a==="Brushed brass"&&n(o+.082,l,l,.021)}if(!s.length)return null;const t=Mo(s);for(const c of s)c.dispose();return t}function ko(a,s,n){const{box:t,panel:c,foot:o,print:l,cyl:i}=a,f=(d,m,g,y,x=.027)=>c("poolLight",d,x,m,g,y,0,-Math.PI/2),r=[];for(const d of[-1,1]){for(let m=0;m<8;m++){const g=d*(4.34+m*4.48);t("limestone",g,3.12,1.18,1.18,6.24,1.42),t("slate",g,.12,1.18,1.24,.24,1.48);for(let x=1;x<7;x++)t("stoneBand",g,.86*x,1.18,1.19,.026,1.43);for(const x of[-.27,.27])t("alloy",g+x,4.17,3.12,.27,5.04,.52,0,.66),t("bronze",g+x,4.11,3.37,.18,4.87,.049,0,.66),t("lamp",g+x,2.86,2.43,.043,1.63,.05,0,.66);if(t("bronze",g,2.05,1.92,.28,1.6,.15),t("lamp",g,2.05,2.02,.154,1.47,.075),c("poolLight",g,2.23,2.17,3.2,5.7),o(g,1.2,4,4),f(g,2.48,3.1,5),m>3)continue;const y=5.15;r.push(new te().makeTranslation(g,0,y)),o(g,y,3.44,3.44),f(g,y,4.3,4.4),c("poolLight",g,.41,y+.79,2.53,1.95),c("ficus",g,2.04,y,1.41,2.41,d*.16)}for(let m=0;m<9;m++){const g=d*(4.34+m*2.28);m!==2&&(t("alloy",g,5.63,5.85,.12,.25,10.5),t("slate",g,5.45,5.85,.055,.12,10.56),m%2===0&&(t("alloy",g,6.29,8.15,.058,5.8,.058,0,-1.34),t("pewter",g,5.89,9.92,.095,.93,.095,0,-1.34),t("metal",g,5.53,10.94,.18,.28,.18)))}for(let m=0;m<8;m++){const g=d*(1.25+2.48*m);if(m!==3)for(const y of[3.6,7.75,10.6])i("slate",g,5.48,y,.24,.14,.24),i("lamp",g,5.396,y,.161,.036,.161),c("poolLight",g,5.35,y,1.3,1.3,0,Math.PI/2)}c("foyerGlass",d*3.07,1.8,-.075,2.12,3.6),t("metal",d*2.029,1.79,.02,.106,3.59,.12);for(let m=0;m<9;m++)t("bronze",d*(3.22+m*.072),1.8,.025,.04,3.6,.24);t("lamp",d*3.177,1.82,.16,.032,3.5,.048),c("poolLight",d*3.17,1.86,.21,.75,4.8),f(d*3.22,.14,1.2,3.4)}r.sort((d,m)=>Math.abs(d.elements[12])-Math.abs(m.elements[12]));const e=[];s.updateMatrixWorld(),s.traverse(d=>{if(!d.isMesh)return;const m=new Pe(d.geometry,d.material,r.length);m.frustumCulled=!1,r.forEach((y,x)=>m.setMatrixAt(x,y.clone().multiply(d.matrixWorld))),m.castShadow=m.receiveShadow=!0,d.material.name==="Patinated bronze"&&m.layers.set(1);const g=zo(d.material.name);g&&n.push(g),e.push({batch:m,far:g,full:d.geometry}),a.root.add(m)});for(let d=-2;d<=2;d++)t("alloy",d*1.43,5.62,5.82,.082,.21,10.45);for(let d=0;d<=10;d++){const m=.75+d*1.03;for(const g of[-16.64,0,16.64]){const y=g===0?14.05:13.61;if(t("alloy",g,5.63,m,y,.14,.077),d<10&&t("awning",g,5.73,m+.514,y,.031,.966),!d){t("alloy",g,5.65,11.13,y,.33,.25),t("lamp",g,5.496,11.23,y,.022,.04);for(const x of[-1,1])t("alloy",g+x*y/2,5.65,5.87,.14,.27,10.68)}}}t("darkBronze",0,4.55,0,8.96,1.97,.36);for(const d of[3.62,5.45])t("metal",0,d,.206,8.6,.042,.05);l("G R A N D   H Y A T T",0,4.56,.226,4.94,.72),t("lamp",0,3.585,.18,4,.034,.12),f(0,.15,5.45,2.73);const u=new ut,p=new te,h=r.map(d=>new Ut(new N(d.elements[12],.62,d.elements[14]),1.36));return{update(d,m){d.updateMatrixWorld(),u.setFromProjectionMatrix(p.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse));const g=h.findLastIndex(w=>u.intersectsSphere(w))+1,y=Math.hypot(d.position.z-5.15,d.position.y-.5),x=.78*m*d.projectionMatrix.elements[5]/Math.max(.01,y);for(const{batch:w,far:R,full:M}of e)w.count=g,w.geometry=R&&x<28?R:M}}}function So(a){const{box:s,panel:n,foot:t,cyl:c}=a;function o(l,i,f,r,e,u,p){if(["frangipani","ficus","grass","bloom","rain","palm"].includes(l))n(l,i,f+u*.46,r,e,u,p);else for(const h of[p,p+Math.PI/2])n(l,i,f+u*.455,r,e,u,h);t(i,r,e*1.6,e*1.24,f+.005)}for(const l of[-1,1]){for(let i=0;i<3;i++){const f=l*(10.3+i*10.4);s("slate",f,.073,28,9.69,.24,23.8),s("foliage",f,.19,28,9.22,.095,23.41);for(let r=0;r<5;r++){const e=18+r*4.9,u=Math.sin(4.63*r+2.9*i+l),p=5.6+u*1.31+1.62*Math.cos(7*r+i+l);if(o((r+i)%3===0?"ficus":"frangipani",f+l*(.78+.51*u),.248,e+.46*u,p*1.19,p,.44*r+i),o("grass",f-l*2,.23,e-.54*u,2.1,1.4,.51*r),i>0){const h=8.4+3.3*Math.sin(7.09*r+l*8+i);o((r+i+l)%3===0?"palm":"rain",f-l*2.68,.25,e+1,h,h,.24*r)}for(let h=0;h<4;h++){const d=1.1*Math.sin(r+2.41*h+i);o((r+i+h)%5?"jasmine":"bloom",f+l*(h*1.95-2.88),.25,e+d,2.85,1.45+.41*d,.74*h+i)}}}for(let i=0;i<6;i++){const f=17.4+i*5.17,r=l*5.92;s("slate",r,.25,f,3.25,.5,3.78),s("pewter",r,.51,f,3.27,.066,3.82),s("foliage",r,.555,f,2.82,.044,3.49),s("lamp",l*4.281,.32,f,.045,.073,2.73),n("poolLight",l*4.14,.024,f,2.5,4,0,-Math.PI/2);const e=4.25+.48*Math.cos(i*3.6+l*.58);o(i%3===2?"ficus":"frangipani",r,.57,f,e*1.17,e,.15+.56*i),(i===1||i===4)&&o("palm",l*8.9,.24,f-1.73,6.91,8.13,.28);for(let u=-1;u<=1;u++)o((u+i)%3===0?"bloom":"jasmine",l*5.32,.56,f+u*1.12,1.48,.72,u*.41),o("grass",l*6.36,.54,f+u*1.02,1.47,.91,u*.73);c("lamp",l*5.51,.62,f+.36,.22,.043,.22),n("poolLight",l*5.68,1.19,f+.52,1.85,2.91),t(r,f,5,6)}}}function Po(a,s,n){const t=a.atlas("treetops");t.anisotropy=2;const c=ro(a,t),o=a.group(),l=a.group(),i=go(a),f=a.group(),r=a.group(),e=a.group();bo(o,l,f,r,e);const u=e.finish();o.root.add(u);const p=n.clone();p.position.fromArray(X.pool),p.traverse(w=>{w.isMesh&&(w.layers.set(1),w.castShadow=w.receiveShadow=!0,w.material.name==="Lagoon tile"&&(w.material=a.m.water))});const h=r.finish();h.add(p,f.finish()),o.root.add(h),l.box("drive",0,-.104,21,78,.2,46);const d=ko(l,s,a.owned),m=a.group();So(m);const g=m.finish();yo(a,i,g,h);const y=[-1,1].map(w=>{const R=a.group();R.panel("foyerGlass",0,1.79,.1,2,3.58);for(let M of[-1,1])R.box("metal",M*.966,1.79,.08,.065,3.58,.1),R.box("metal",0,1.79+M*1.73,.08,2,.115,.1);return R.cyl("metal",-w*.74,1.34,.19,.06,1.4,.06),R.finish()}),x=o.finish();return x.traverse(w=>{w.isMesh&&w.layers.set(1)}),{woods:i,rear:u,lanterns:d,upper:h,facade:x,portico:l.finish(),garden:g,slides:y,dusk:c}}function jo(a,s,n,t){const c=new ot(n,t,.1,1200);return c.position.fromArray(a),c.lookAt(...s),c.updateMatrixWorld(),new te().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)}const Ro=jo([0,117.67368,155.76463],[0,25.79305,-8.70611],42.39605,1600/820),ht=`
  uniform sampler2D survey, wings;
  uniform mat4 surveyCamera;
  varying vec3 sitePoint;
  vec3 daylight(vec3 base) {
    if(cameraPosition.y<1.75 || sitePoint.z>57.) return base;
    float height=cameraPosition.y;
    float x=abs(sitePoint.x), y=sitePoint.y, z=sitePoint.z;
    if(sitePoint.x<-56. && y>25.46 && z>-.02 && z<.08) return base;
    // Each stone shoulder has two sets of four bays. Match the 4.875 m
    // model pitch to one source bay, including its reveals and lintels.
    if(z>=-.56 && z<-.01 && y>5.08 && x>=36. && x<75.1) {
      float u=(x-36.)/4.875;
      float band=4.-abs(4.-u);
      // The atlas keeps only the outer 400 px of each shoulder.
      float column=sitePoint.x<0. ? 373.-83.*band : 427.+83.*band;
      float row=66.+(23.65-y)*17.04;
      vec3 stone=texture2D(wings,vec2(column/800.,1.-row/400.)).rgb;
      return mix(base,stone*vec3(.89,.957,1.),.88*smoothstep(2.,12.,height));
    }
    // Let the curtain wall shade its own moving reflections. A projected
    // facade photograph here would pin trees and clouds onto the panes.
    if(x<=36.01 && z>=-1.33 && z<3.92 && y>=6. && y<25.69) return base;
    if(height<=8.) return base;
    vec4 q=surveyCamera*vec4(sitePoint,1.);
    vec2 uv=q.xy/q.w*.5+.5;
    vec2 edge=min(uv,1.-uv);
    float bounds=smoothstep(.002,.056,min(edge.x,edge.y));
    float above=smoothstep(8.,44.,height);
    float front=(1.-smoothstep(3.7,6.,z))*smoothstep(-6.,-2.,z);
    uv.y-=front*(1.-smoothstep(0.,26.7,y))*.013;
    uv.x+=front*(uv.x-.5)*mix(.014,-.003,smoothstep(34.,74.,x));
    vec3 sunlit=texture2D(survey,uv,-.26).rgb;
    float street=smoothstep(41.,47.,z-.053*sitePoint.x);
    return mix(base,sunlit,bounds*above*.94*(1.-street));
  }`;function Ao(a,s){const n=a.map;return new Z({uniforms:{...s,finish:{value:n},paint:{value:a.color},repeat:{value:(n==null?void 0:n.repeat)??new Ye(1,1)},offset:{value:(n==null?void 0:n.offset)??new Ye}},defines:n?{SURFACE:1}:{},vertexShader:`
      uniform vec3 paint;
      uniform vec2 repeat, offset;
      varying vec3 sitePoint, diffuse;
      varying vec2 surface;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.);
        sitePoint=p.xyz;
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        float sun=max(0.,dot(n,normalize(vec3(-116.,99.,59.))));
        diffuse=paint*(vec3(.28,.32,.4)+sun*vec3(.77,.62,.47));
        surface=uv*repeat+offset;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,fragmentShader:ht+`
      uniform sampler2D finish;
      varying vec3 diffuse;
      varying vec2 surface;
      void main(){
        vec3 color=diffuse;
        #ifdef SURFACE
          color*=texture2D(finish,surface).rgb;
        #endif
        float fog=smoothstep(115.,870.,distance(cameraPosition,sitePoint));
        gl_FragColor=vec4(mix(color,vec3(.31,.38,.5),fog),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor.rgb=daylight(gl_FragColor.rgb);
      }`})}function To(a,s,n){const t=new Set(Object.values(a.m)),c={wings:{value:s.wings},survey:{value:s["court-day"]},surveyCamera:{value:Ro}},o=new Map,[l,i]=n;for(const f of n)f.traverse(r=>{if(!r.isInstancedMesh)return;const e=r.material;if((f===l||f===i)&&e.isMeshStandardMaterial&&!e.transparent&&e.metalness<.5&&e!==a.m.water){if(!o.has(e)){const h=Ao(e,c);o.set(e,h),a.owned.push(h)}r.material=o.get(e);return}if(!t.has(e)||e.transparent||e.alphaTest||e.isMeshBasicMaterial)return;t.delete(e);const u=e.onBeforeCompile,p=e.customProgramCacheKey();e.customProgramCacheKey=()=>"arrival-daylight:"+p,e.onBeforeCompile=function(h,d){u.call(this,h,d),Object.assign(h.uniforms,c);const m="#include <project_vertex>",g=`
        #ifdef USE_INSTANCING
          sitePoint=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          sitePoint=(modelMatrix*vec4(position,1.)).xyz;
        #endif
      `;h.vertexShader=`varying vec3 sitePoint;
`+(e.isShaderMaterial?h.vertexShader.replace(/void main\(\)\s*\{/,`void main(){
`+g):h.vertexShader.replace(m,m+`
`+g));const y=e.isShaderMaterial?"#include <colorspace_fragment>":"#include <fog_fragment>";h.fragmentShader=ht+`
`+h.fragmentShader.replace(y,y+`
 gl_FragColor.rgb=daylight(gl_FragColor.rgb);`)}})}function Co(a,s){a.fillStyle="#a8a59f",a.fillRect(0,0,s,s),a.scale(s/30,s/30),a.translate(15,30);function n(c,o,l,i,f,r){a.save(),a.translate(c,o),a.scale(l,i);const e=a.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,f+"ff"),e.addColorStop(.43,f+"a6"),e.addColorStop(1,f+"00"),a.fillStyle=e,a.globalAlpha=r,a.fillRect(-1,-1,2,2),a.restore()}function t(c,o,l,i){n(c,o,l*1.3,i*1.25,"#231911",.74),n(c,o,l*.79,i*.86,"#160f0c",.96)}n(0,0,11,9,"#ecf6ff",.78);for(let c=0;c<12;c++){const o=-1.25-2.5*c;for(const l of[-1,1])n(l*1.62,o,1.79,2.02,"#fff2dc",.55)}for(const c of[-1,1]){for(let o=0;o<5;o++){const l=-3-o*6;if(n(c*5.15,l+1,3,3.4,"#ffe6b4",.9),t(c*5.15,l,1.53,1.58),!(o===3||o===4&&c<0)){n(c*8.5,l,2.8,2.5,"#ffe6b4",.8),t(c*8.5,l,.78,.78);for(const i of[-1,1])t(c*8.5+i*1.19,l,1.05,1.15);t(c*5.14,l+1.4,1,1)}}for(const[o,l,i,f]of[[3.31,-8.1,1.46,1.5],[3.8,-18.75,2,2]])t(o*c,l,i,f);for(let o=0;o<5;o++)t(c*3.32,-12.88-o*1.06,1.41,1.4),t(c*3.15,-23.65-o*1.18,.92,1.69);n(c*14.58,-15,1.3,26,"#1b100c",.91)}t(7,-20.6,5.6,1.8),t(-8,-19.1,5.24,2.4)}const _o=`
  varying vec3 point, axis;
  varying vec2 surface;
  uniform float repeatSize;
  void main() {
    vec4 p = instanceMatrix * vec4(position, 1.);
    point = p.xyz;
    axis = normalize(mat3(instanceMatrix) * normal);
    vec3 extent = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec2 span = abs(normal.y) > .5 ? extent.xz : vec2(abs(normal.x) > .5 ? extent.z : extent.x, extent.y);
    surface = uv * max(vec2(1.),span*repeatSize);
    // Offset the cut on each stone pier and walnut facing.
    if (repeatSize > 0.) surface += fract(instanceMatrix[3].zx * vec2(.163,.357));
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`,Bo=`
  uniform sampler2D finish, pool;
  uniform vec3 tint;
  uniform float sheen;
  varying vec3 point, axis;
  varying vec2 surface;
  float falloff(vec2 delta) {return exp2(-dot(delta,delta));}
  void main() {
    vec3 diffuse=texture2D(finish,surface).rgb*tint;
    vec3 v=normalize(cameraPosition-point);
    vec3 r=reflect(-v,axis);
    float x=abs(point.x), y=point.y, z=point.z;
    vec3 tungsten=vec3(1.,.716,.435);
    float entry=1.-smoothstep(-1.,10.,-z);
    vec3 light;
    if(y<.045 && axis.y>.9) {
      light=texture2D(pool,vec2(.5+point.x/30.,-z/30.)).rgb*1.45;
    } else {
      float bay=mod(z,6.)-3.;
      float wash=falloff(vec2((x-5.15)*1.32,(bay-.86)*1.32))*
        falloff(vec2((y-2.32)*.69,0.));
      wash+=falloff(vec2((x-3.8)*1.23,(z+17.83)*1.32))*exp2(-.61*(y-2.92)*(y-2.92));
      wash+=falloff(vec2((x-2.04)*1.75,(z+29.5)*1.4))*exp2(-.6*(y-2.34)*(y-2.34));
      float cove=exp2(-1.75*abs(2.96-x)-2.2*abs(y-5.99));
      float recess=exp2(-3.1*abs(y-5.83));
      float spot=falloff(vec2((x-1.62)*3.,(mod(z,2.5)-1.25)*3.))*recess;
      float art=exp2(-.56*abs(3.85-y))*smoothstep(25.,29.7,-z);
      float upLight=exp2(-3.1*abs(y-.12))*smoothstep(1.65,3.3,x);
      float orient=.73+.22*axis.y+.21*axis.z-.075*sign(point.x)*axis.x;
      float contact=(.54+.46*smoothstep(.0,.78,y))*(1.-.35*recess);
      light=vec3(.53,.477,.431)*orient*contact;
      light+=tungsten*(1.42*wash+.81*cove+.31*spot+.53*art+.4*upLight);
      light+=vec3(.26,.29,.35)*entry*(.69+.31*axis.z);
    }
    // Grazing reflections of the long ceiling coves in the cladding.
    float fresnel=1.-max(dot(v,axis),0.);
    float strip=exp2(-9.*abs(abs(r.x)-.52));
    vec3 spec=vec3(.66,.78,1.)*entry*.12+tungsten*(.035+.31*strip);
    gl_FragColor=vec4(diffuse*light+spec*sheen*(.14+fresnel*fresnel),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`,Io=`
  uniform sampler2D finish, pool;
  uniform vec3 tint;
  varying vec3 point;
  void main() {
    vec2 uv = vec2(point.x/2.7, -point.z/3.);
    vec2 span = uv*2.;
    vec2 aa = max(fwidth(span),vec2(.0001));
    vec2 d = abs(fract(span+.5)-.5);
    vec2 seam = (1.-smoothstep(vec2(0.),.002+aa,d))*min(vec2(1.),.004/aa);
    vec3 color = texture2D(finish,uv).rgb*tint*(1.-.46*max(seam.x,seam.y));
    vec3 light = texture2D(pool,vec2(.5+point.x/30.,-point.z/30.)).rgb;
    gl_FragColor = vec4(color*light*1.39,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;function Do(a,s){const n=Q(768,768,Co);n.anisotropy=1,a.owned.push(n);const t=new Map;for(const[c,o,l]of[["sandstone",.45,.16],["stone",.38,.12],["mural",0,.04],["oak",.23,.28],["teak",.23,.32],["onyx",.42,.22],["polished",0,0],["rug",0,.01],["marble",.45,.11]]){const i=a.m[c],f=new Z({uniforms:{finish:{value:c==="sandstone"?a.m.polished.map:i.map},pool:{value:n},tint:{value:i.color},sheen:{value:l},repeatSize:{value:o}},vertexShader:_o,fragmentShader:c==="polished"?Io:Bo});t.set(i,f),a.owned.push(f)}for(const c of s.children){const o=t.get(c.material);o&&(c.material=o)}}function Eo(a){const s=[],n=[],t=[];for(let r=0;r<3;r++){const e=[8,7,5][r];for(let u=0;u<e;u++){const p=s.length/3,h=2*u/(e-1)-1,d=h*(1.32-r*.087),m=Math.sin(d),g=Math.cos(d),y=(1.72-.36*r)*(1+.16*h*h);for(let x=0;x<=23;x++){const w=x/23,R=Math.sin(Math.PI*w),M=.014+(.36-r*.055)*Math.pow(R,.81)*(.7+.52*w);for(let B=0;B<=16;B++){const T=B/16,z=2*T-1,A=y*w,b=z*M+.085*R*h,j=.12*(1-z*z)+.043*Math.exp(-15*Math.abs(z)),P=.3*R*h**4;if(s.push(m*A+g*b,g*A-m*b+P,r*.235+.13*w*w+R*(j+.11*z)),n.push(T,w),B&&x){const k=p+x*17+B;t.push(k-16-2,k-16-1,k,k-16-2,k,k-1)}}}}}const l=new ze;l.setAttribute("position",new ke(s,3)),l.setAttribute("uv",new ke(n,2)),l.setIndex(t),l.computeVertexNormals();const i=new Z({side:ce,uniforms:{patina:{value:a.m.metal.map}},vertexShader:`
      varying vec3 p, n;
      varying vec2 st;
      void main() {
        p = (modelMatrix * vec4(position,1.)).xyz;
        n = normal;
        st = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }`,fragmentShader:`
      uniform sampler2D patina;
      varying vec3 p, n;
      varying vec2 st;
      void main() {
        vec3 N = normalize(n) * (gl_FrontFacing ? 1. : -1.);
        vec3 V = normalize(cameraPosition-p);
        vec3 R = reflect(-V,N);
        float s = abs(st.x - .5);
        float aa = min(.06, fwidth(st.x));
        float gold = 1.-smoothstep(.012,.017+aa,s) + smoothstep(.464-aa,.47+aa,s);
        float grain = texture2D(patina,st*2.).r;
        float ribs = .86 + .14*cos(s*97.-st.y*3.);
        vec3 jade = mix(vec3(.004,.016,.017),vec3(.016,.179,.118),st.y) * ribs;
        vec3 base = mix(jade,vec3(1.,.46,.086),gold);
        float key = max(0.,dot(N,normalize(vec3(-.6, .7, .55))));
        float strip = exp2(-38.*abs(abs(R.x)-.49)) + exp2(-28.*abs(R.y-.52));
        vec3 sheen = mix(vec3(.5,.83,.77),vec3(1.,.7,.26),gold);
        vec3 color = base*(.28+key+grain)*(.37+.9*st.y) + sheen*(.35*strip + .16*pow(1.-abs(dot(N,V)),3.));
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});a.owned.push(l,i);const f=new be(l,i);return f.position.set(0,4.07,-18.92),f.scale.set(.97,.86,1),f.layers.set(1),f}function Fo(a){const s=Q(256,256,(n,t,c)=>{const o=n.createLinearGradient(0,0,0,c);for(const[l,i]of[[0,"#9b551e"],[.12,"#ffc46d"],[.5,"#fff5db"],[.88,"#ffc46d"],[1,"#9b551e"]])o.addColorStop(l,i);n.fillStyle=o,n.fillRect(0,0,t,c);for(let l=0;l<t;l+=8)n.fillStyle="#9a541c5f",n.fillRect(l,0,2,c),n.fillStyle="#ffffffad",n.fillRect(l+2,0,1,c)});a.owned.push(s),a.material("opal",{map:s,color:new ee(1.03,.84,.69)},!0),a.material("diffuser",{map:s,color:new ee(.72,.51,.31)},!0)}function Se({cyl:a},s,n,t,c=1){const o=c*.225;a("opal",s,n,t,o,c,o);for(const l of[-1,1])a("metal",s,n+l*c*.51,t,o*1.14,c*.071,o*1.14),a("metal",s,n+l*c*.42,t,o*1.04,c*.018,o*1.04),a("bronze",s,n+l*c*.58,t,o*.62,c*.091,o*.62),a("metal",s,n+l*c*.668,t,o*.18,c*.1,o*.18)}function Go(a){const s=a.m.oak.map;for(const[n,t,c,o]of[["wallSilk",ao(a),6,13023910],["carpet",a.atlas("runner"),1,16777215],["panelWood",s,1,15191739],["wainscot",s,2,14271917],["print",a.m.mural.map,1,16777215]])a.m[n]=new Z({uniforms:{finish:{value:t},tint:{value:new ee(o)},scale:{value:c},artwork:{value:n==="print"}},vertexShader:`
        varying vec3 p;
        varying vec2 st;
        uniform float scale;
        uniform bool artwork;
        void main() {
          p = (instanceMatrix*vec4(position,1.)).xyz;
          st = uv * scale;
          if (artwork) {
            // Different vignettes from a single panoramic print. Stable
            // offsets at both ends of the bay, including the reverse trip.
            float i = round((-instanceMatrix[3].z-33.59)/4.14);
            float k = i + (p.x > 0. ? 6. : 0.);
            st = vec2(.201,.84)*uv + vec2(fract(k*.382+.19)*.797,fract(k*.63)*.16);
          }
          if (instanceMatrix[3].y < .05) st = vec2(.5+p.x/2.67,(-p.z-30.05)/4.14);
          gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        uniform sampler2D finish;
        uniform vec3 tint;
        varying vec3 p;
        varying vec2 st;
        float pool(vec2 d) { return exp2(-dot(d,d)); }
        void main() {
          float h = p.y;
          float z = mod(p.z + 32.12 + 2.07,4.14) - 2.07;
          float lamp = mod(z - 1.46 + 2.07,4.14) - 2.07;
          vec3 warm = vec3(1.,.78,.51);
          vec3 diffuse = texture2D(finish,st).rgb*tint;
          vec3 light;
          if (h < .05) {
            float x = abs(p.x);
            float down = pool(vec2(x*.82,(abs(z)-1.03)*1.3));
            float side = pool(vec2((x-1.48)*1.7,lamp*1.5));
            light = vec3(.48,.5,.56) + warm*(1.28*down+.9*side);
            light *= 1.-.48*smoothstep(1.15,1.43,x);
          } else {
            float shadow = .46+.54*smoothstep(.08,1.53,h);
            shadow *= 1.-.38*exp2(-15.*abs(h-1.21));
            shadow *= 1.-.4*smoothstep(3.16,3.43,h);
            float halo = pool(vec2(lamp*2.1,(h-1.75)*1.42));
            float wash = pool(vec2(z*1.58,(h-2.42)*1.26));
            float printLight = pool(vec2((z+1.47)*2.27,(h-2.52)*1.77));
            float edge = exp2(-4.*abs(3.29-h));
            light = shadow * (vec3(.41,.39,.385)+warm*(1.64*halo+1.27*wash+.92*edge+1.43*printLight));
          }
          gl_FragColor = vec4(diffuse*light,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`})}function et(a,s,n,t){a.box("metal",s,n,t,.496,1.76,.058),a.box("onyx",s,n,t+.032,.444,1.7,.049);for(const c of[-.17,.17])a.box("metal",s+c,n,t+.064,.014,1.59,.018);for(const c of[-.55,.55])a.box("bronze",s,n+c,t+.12,.078,.065,.23);Se(a,s,n,t+.224,1.08),a.panel("light",s,n,t+.36,2.04,3.16)}function Uo(a,s){a.box("onyx",s,.377,-8.1,1.12,.646,1.17),a.box("bronze",s,.041,-8.1,1.04,.082,1.09),a.box("shadow",s,.704,-8.1,1.09,.014,1.14);for(const t of[.089,.641,.692])a.box("metal",s,t,-8.1,1.135,.018,1.185);for(const t of[-1,1]){a.box("metal",s+t*.506,.367,-8.1+.588,.012,.54,.014);for(const c of[-1,1])a.box("metal",s+t*.083,.367+c*.083,-8.1+.59,.015,.242,.012,0,0,t*c*Math.PI/4)}a.foot(s,-8.1,2.35,2.42),O(a,s,.707,-8.1,2.1+Math.sign(s)*.11,2+Math.sign(s)),O(a,s,.71,-8.1+.3,.95,1)}function Lo(a,s,n){a.cyl("metal",s,5.745,n,1.16,.068,1.16);for(let t=0;t<3;t++){const c=t*Math.PI*2/3,o=s+.35*Math.cos(c),l=n+.35*Math.sin(c),i=1.05+.29*t;a.box("bronze",o,5.715-i/2,l,.018,i,.018),a.cyl("opal",o,5.34-i,l,.31,.75,.31);for(const f of[4.969,5.678,5.727])a.cyl("metal",o,f-i,l,.332,.031,.332)}}function _e(a,s,n,t,c,o){for(let l=0;l<3;l++){const i=o+l*2.4,f=c*(1-.126*l);a.panel("orchid",s+Math.sin(i)*c*.21,n+.449*f,t+Math.cos(i)*c*.21,f,f,i+.43,.13)}}function Wo(a,s){Fo(a);const n=a.group(),{box:t,panel:c,cyl:o,foot:l}=n,i=[];t("polished",0,-.063,-15,30,.12,30),t("oak",0,6.35,-15,30,.24,30),t("teak",0,5.99,-15,5.1,.22,30);for(let e=0;e<12;e++){const u=-1.25-e*2.5;t("oak",0,5.866,u,2.51,.056,2.32);for(const p of[-1,1])t("metal",p*1.18,5.836,u,.018,.014,2.17),t("metal",0,5.836,u+p*1.08,2.37,.014,.018)}for(const e of[-1,1]){t("glow",e*3.24,6.14,-15,1.49,.056,30),t("cream",e*3.49,6.04,-15,1.08,.17,30),t("cream",e*9.16,5.97,-15,10.25,.22,30),t("oak",e*8.76,5.85,-15,7.62,.15,30);for(const u of[2.48,4.04,4.88,12.61])t("metal",e*u,5.86,-15,.033,.062,30);for(let u=0;u<12;u++){const p=-1.25-u*2.5;for(const h of[1.62,6.22,10.7]){const d=h<2?5.87:5.77;o("pewter",e*h,d,p,.215,.041,.215),o("glow",e*h,d-.023,p,.14,.012,.14)}}}for(const e of[-1,1]){t("stone",e*14.6,3,-15,.55,6,30),t("marble",e*3.65,.003,-15,.29,.013,30),t("bronze",e*3.37,.003,-15,.045,.013,30),t("metal",e*3.89,.003,-15,.055,.013,30);for(let u=0;u<5;u++){const p=-3-u*6,h=e*5.15;t("sandstone",h,3,p,1.28,6,1.4);for(const m of[.32,3.8,5.56])t("bronze",h,m,p,1.3,.014,1.42);if(t("onyx",h,.14,p,1.34,.28,1.46),t("metal",h,.292,p,1.36,.036,1.47),l(h,p,4,4),et(n,h,2.32,p+.71),c("light",h,.017,p+1.25,3.8,4,0,-Math.PI/2),u===3||u===4&&e<0)continue;const d=e*8.5;(u===1||u===2)&&Lo(n,d,p),t("rug",d,.013,p,5,.024,4);for(const m of[-1,1]){const g=new te().makeRotationY(-m*1.32);i.push(g.setPosition(d+1.19*m,.026,p))}o("marble",d,.36,p,.85,.08,.85),o("metal",d,.19,p,.3,.35,.3),o("metal",d,.59,p,.05,.42,.05),o("opal",d,.93,p,.52,.44,.52);for(const m of[.71,1.15])o("metal",d,m,p,.53,.014,.53);if(c("light",d,.96,p+.28,1.28,1.28),l(d,p,3,2),u!==3){o("onyx",e*5.14,.46,p+1.4,.77,.95,.77);for(const m of[.13,.855,.926])o("metal",e*5.14,m,p+1.4,.792,.024,.792);O(n,e*5.14,.87,p+1.4,1.86,u)}}t("stone",e*8.3,3,-30,13.15,6,.4),t("oak",e*8.3,3,-29.75,11.6,5.65,.17),c("mural",e*8.3,3.2,-29.62,10.3,4.44);for(const u of[.96,5.44])t("metal",e*8.3,u,-29.597,10.4,.046,.066);for(const u of[-5.17,-2.58,0,2.58,5.17])t("metal",e*8.3+u,3.2,-29.596,.038,4.44,.059);t("onyx",e*3.15,.65,-26,.59,1.3,6),t("metal",e*3.15,1.28,-26,.612,.07,6.025);for(let u=0;u<11;u++)O(n,e*3.15,1.24,-23.28-u*.53,.54+.1*Math.sin(4*u),u)}for(const e of[-1,1]){const u=e*3.32;t("sandstone",u,.47,-15,1.28,.94,5.28),t("onyx",u,1.023,-15,1.18,.225,5.14),t("shadow",u,1.139,-15,1.14,.018,5.12);for(const p of[-1,1]){t("metal",u+p*.575,1.161,-15,.048,.075,5.16),t("metal",u,1.161,-15+p*2.55,1.15,.075,.059);for(let h=0;h<10;h++){const d=-12.777-h*.49,m=.36+.082*Math.cos(.67*h+p);c("jasmine",u+.342*p,1.116+m*.42,d,.6,m,p*1.15)}}t("metal",u,.062,-15,1.315,.12,5.3),l(u,-15,2.75,7.25);for(let p=0;p<8;p++)_e(n,u,1.12,-12.83-p*.62,.74+.13*Math.cos(p*3+e),p*1.35+e);t("sandstone",e*3.8,3,-18.75,1.48,6,1.63);for(const p of[.32,3.88,5.56])t("bronze",e*3.8,p,-18.75,1.5,.018,1.65);et(n,e*3.8,2.92,-17.92);for(let p=0;p<24;p++)t("oak",e*2.676,.525,-12.53-.214*p,.045,.76,.162);t("metal",e*2.65,.914,-15,.028,.033,5.25),t("shade",e*2.654,.142,-15,.028,.019,5.16),c("light",e*3.8,.023,-17.64,2.3,2.83,0,-Math.PI/2)}t("sandstone",0,3.545,-18.75,6.32,.69,1.5),t("metal",0,3.902,-18.75,6.32,.044,1.55);for(const e of[-1,1])c("light",e*2.65,.025,-15,2.1,7.6,0,-Math.PI/2),t("onyx",e*2.85,.005,-14.93,.13,.009,29.83),t("metal",e*2.73,.005,-14.93,.022,.01,29.83);t("glow",0,3.183,-18.1,6.32,.029,.042),t("oak",0,4.92,-19.57,6.32,2.13,.16),c("diffuser",0,4.92,-19.45,5.86,1.96);for(let e=-18;e<=18;e++)t("bronze",e*.16,4.92,-19.4,.03,2,.078);for(const e of[-1,1])t("metal",e*2.95,4.91,-19.35,.056,2.03,.09),t("oak",e*2.72,4.91,-19.24,.39,2.03,.12),t("metal",e*2.5,4.91,-19.18,.035,2.03,.061),t("metal",e*2.5,3.54,-17.986,.026,.52,.04);for(const e of[3.99,5.76])t("metal",0,e,-19.28,5.03,.043,.042);t("onyx",0,3.969,-18.67,2.86,.119,1.14),t("metal",0,4.044,-18.67,2.77,.038,1.1),o("bronze",0,4.1,-18.67,.9,.096,.9),t("oak",0,3.54,-17.982,4.88,.53,.06);for(const e of[3.27,3.81])t("metal",0,e,-17.94,4.91,.018,.024);n.print("G R A N D    H Y A T T",0,3.55,-17.94,2.64,.365),n.root.add(Eo(a));for(let e=0;e<17;e++)if(t("stone",-8,.093*e,-18.1-e*.34,5,.19*(e+1),.36),t("metal",-8,.186*e+.09,-17.92-e*.34,5,.022,.04),!(e%2))for(const u of[-10.3,-8,-5.7])o("bronze",u,.61+.186*e,-18.1-e*.34,.043,1.04,.043);for(const e of[-10.3,-8,-5.7])t("metal",e,2.6,-20.82,.09,.075,6.45,0,.5);t("stone",-8,3.08,-25.05,5,.18,2.85),t("oak",-8,1.5,-25.05,5,3,2.85),t("oak",-10.61,3.065,-26.62,7.32,.34,5.85),t("glow",-10.61,2.86,-23.66,7.33,.066,.09);for(let e=0;e<17;e++){const u=-14+e*.197;o("metal",u,3.77,-23.73,.035,1.2,.035)}t("bronze",-12.39,4.36,-23.73,3.33,.065,.085),t("onyx",-10.69,.44,-18.5,1.06,.88,3.54);for(let e=0;e<5;e++)_e(n,-10.69,.88,-17.24-.63*e,.62+.14*Math.sin(e*4),e*3.44);t("oak",-14.19,3,-17.8,.16,5.71,9.7);for(let e=0;e<42;e++)t("bronze",-14.05,3,-22.4+e*.226,.14,5.5,.043);c("mural",-14.02,3.2,-19.61,6.54,3.68,Math.PI/2);for(const e of[-1,1])Uo(n,e*3.31);t("marble",7,.59,-20.6,5.4,1.17,1.35),t("glow",7,1.15,-20.6,5.45,.05,1.41),t("oak",7,1.24,-20.6,5.6,.13,1.5),t("onyx",7,.1,-20.6,5.44,.2,1.38);for(let e=0;e<35;e++)t("bronze",4.45+e*.15,.65,-19.9,.04,.91,.064);for(const e of[5.7,8.3])o("metal",e,1.46,-20.67,.042,.35,.042),t("iron",e,1.68,-20.64,.61,.38,.05,0,-.15),t("metal",e,1.32,-20.64,.39,.021,.24);o("onyx",7,1.46,-20.38,.36,.35,.36),_e(n,7,1.59,-20.38,.68,.37);for(const e of[-1,1])for(const u of[-5,-11,-25]){t("oak",e*14.23,2.85,u,.14,5.7,5.67),c("mural",e*14.14,2.97,u,4.53,2.67,-e*Math.PI/2);for(const p of[1.63,4.31])t("metal",e*14.11,p,u,.117,.025,4.6);t("glow",e*14.1,4.53,u,.04,.046,4.7)}t("oak",0,4.82,-30,3.7,2.43,.5),t("metal",0,3.55,-29.7,3.65,.085,.33);for(const e of[-1,1])t("oak",e*2.04,2.92,-29.71,.4,5.84,.29),t("metal",e*1.86,2.92,-29.54,.044,5.84,.081),t("metal",e*2.23,2.92,-29.54,.044,5.84,.081),Se(n,e*2.04,2.34,-29.425,1.35),c("light",e*2.04,2.34,-29.25,1.51,3.65);for(const e of[3.86,4.78])t("metal",0,e,-29.712,3.36,.023,.09);n.print("G U E S T    R O O M S",0,4.29,-29.69,2.76,.46);const f=n.finish();Do(a,f);for(const e of f.children)e.castShadow=!1,(e.material===a.m.bronze||e.material===a.m.shadow)&&e.layers.set(1);const r=new rt;return f.add(r),s.updateMatrixWorld(),s.traverse(e=>{if(!e.isMesh)return;const u=new Pe(e.geometry,e.material,i.length);i.forEach((p,h)=>u.setMatrixAt(h,p.clone().multiply(e.matrixWorld))),u.layers.set(1),r.add(u)}),{hall:f,seating:r}}function Oo(a){Go(a);const s=a.group(),{box:n,panel:t,cyl:c}=s;n("oak",0,-.075,-42.5,3.68,.14,25),n("cream",0,3.68,-42.5,3.68,.17,25),n("carpet",0,.001,-42.49,2.67,.009,24.98);for(let f=0;f<6;f++){const r=-32.12-f*4.14;for(const e of[-1,1]){n("wallSilk",e*1.88,1.8,r,.15,3.61,4.14),n("panelWood",e*1.79,1.75,r,.07,3.57,1.87),n("shadow",e*1.73,1.29,r,.08,2.58,1.33),n("panelWood",e*1.68,1.25,r,.06,2.49,1.21);for(const p of[-1,1])n("metal",e*1.68,1.29,r+p*.66,.06,2.58,.024),n("metal",e*1.64,1.25,r+p*.54,.021,2.28,.014);for(const p of[.115,.91,2.385])n("metal",e*1.64,p,r,.021,.014,1.09);n("metal",e*1.64,1.18,r+.5,.05,.34,.132),n("onyx",e*1.602,1.18,r+.5,.041,.3,.112),n("shade",e*1.58,1.291,r+.5,.006,.007,.065),n("metal",e*1.64,1.66,r,.042,.042,.042),n("wainscot",e*1.79,.71,r,.076,.97,4.14);for(const p of[-1,1]){const h=r+1.5*p;for(const d of[.32,1.1])n("bronze",1.742*e,d,h,.023,.018,.91);for(const d of[-.45,.45])n("bronze",1.742*e,.71,h+d,.023,.79,.018)}n("metal",e*1.77,1.21,r,.11,.031,4.14),n("metal",e*1.77,.235,r,.12,.015,4.14),n("onyx",e*1.78,3.47,r,.16,.19,4.14);const u=r-1.47;n("oak",e*1.78,2.12,u,.079,1.26,.83),n("metal",e*1.735,2.12,u,.027,1.21,.79),n("linen",e*1.712,2.12,u,.023,1.16,.74),t("print",e*1.699,2.12,u,.58,.97,-e*Math.PI/2),n("metal",e*1.69,2.83,u,.22,.044,.56),n("shade",e*1.598,2.802,u,.033,.023,.51),n("metal",e*1.565,1.12,r+.44,.12,.047,.31),n("bronze",e*1.77,.117,r,.2,.23,4.16),n("metal",e*1.78,1.85,r+1.46,.15,1.08,.284),n("onyx",e*1.7,1.85,r+1.46,.041,1.023,.222),Se(s,e*1.61,1.85,r+1.46,.655),t("light",e*1.52,1.86,r+1.46,1.33,2.27,-e*Math.PI/2),n("bronze",e*1.3,.012,r,.045,.009,4.14),n("shade",e*1.646,.08,r,.031,.015,4.14),n("metal",e*1.677,3.36,r,.094,.026,4.14),n("metal",e*1.31,3.43,r,.031,.03,4.14),n("glow",e*1.47,3.41,r,.09,.09,4.15)}n("oak",0,3.54,r,2.77,.2,4.09);for(const e of[-1,1])c("metal",0,3.425,r+e*1.03,.219,.039,.219),c("glow",0,3.4,r+e*1.03,.143,.023,.143),t("light",0,3.381,r+e*1.03,1.4,1.4,0,Math.PI/2)}for(const f of[-1,1]){n("oak",f*1.24,1.8,-55,1.22,3.61,.19);for(let r=0;r<13;r++)n("bronze",f*(.82+r*.076),1.8,-54.884,.029,3.58,.047);n("metal",f*.65,1.35,-54.91,.085,2.7,.22),n("bronze",f*1.26,1.74,-54.76,.21,1.18,.2),Se(s,f*1.26,1.75,-54.615,.929),t("light",f*1.26,1.7,-54.47,1.24,2.72)}n("oak",0,3.14,-55,1.45,.95,.21),n("metal",0,2.66,-54.87,1.42,.118,.21);const o=s.finish(),{m:l}=a,i=o.children.filter(f=>[l.onyx,l.print,l.linen,l.shade].includes(f.material)||f.geometry.type==="CylinderGeometry"&&[l.metal,l.bronze].includes(f.material));for(const f of o.children)[a.m.oak,a.m.wallSilk,a.m.glow,a.m.carpet].includes(f.material)?f.layers.set(0):f.layers.set(1),f.castShadow=!1,f.material===a.m.wallSilk&&(f.renderOrder=1);return{passage:o,passageDetails:i}}function Vo(a,s){a.material("enamel",{color:1201240,map:a.m.metal.map,roughness:.31,metalness:.28});const n=a.group(),{box:t,print:c,cyl:o,round:l}=n;t("oak",.62,1.3,0,1.24,2.6,.095);for(let f of[.075,1.165])t("metal",f,1.3,.049,.01,2.6,.007);for(let f of[.35,2.24])t("metal",.62,f,.049,1.1,.009,.007);t("metal",.62,1.76,.057,.66,.35,.026),t("enamel",.62,1.76,.071,.63,.32,.018);for(const f of[-.29,.29]){t("metal",.62+f,1.76,.081,.004,.277,.003);for(const r of[-.139,.139])o("metal",.62+f,1.76+r,.083,.017,.01,.017,0,Math.PI/2)}for(const f of[1.621,1.899])t("metal",.62,f,.081,.58,.004,.003);c(s||"Suite",.62,1.76,.083,(s==null?void 0:s.length)>4?.91:1.46,.236);for(const f of[.19,1.3,2.39])o("bronze",.006,f,.054,.032,.164,.032);l("metal",1.075,1.18,.083,.14,.39,.089),l("iron",1.075,1.277,.121,.113,.158,.036),o("metal",1.075,1.094,.165,.059,.103,.059,0,Math.PI/2),l("metal",.995,1.094,.218,.232,.039,.053),o("bronze",1.075,1.255,.139,.062,.004,.062,0,Math.PI/2),o("iron",1.075,1.255,.142,.055,.004,.055,0,Math.PI/2),t("shade",1.075,1.313,.142,.066,.008,.018),o("metal",.62,1.49,.065,.027,.073,.027,0,Math.PI/2),o("iron",.62,1.49,.102,.017,.005,.017,0,Math.PI/2);const i=n.finish();return i.position.set(-.62,0,-55),i}function Be(a){const s=[],n=new te;a.traverse(o=>{if(!o.isInstancedMesh||!o.frustumCulled||o.count<4||o.instanceColor)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();const l=o.count,i=[],f=new Lt;for(let r=0;r<l;r++){o.getMatrixAt(r,n);const e=o.geometry.boundingBox.clone().applyMatrix4(n);o.layers.isEnabled(0)&&(e.min.y=Math.min(e.min.y,.028-e.max.y)),i.push(e),f.union(e)}o.frustumCulled=!1,o.instanceMatrix.setUsage(Wt),s.push({mesh:o,objects:i,bounds:f,original:o.instanceMatrix.array.slice(),order:Uint32Array.from(i,(r,e)=>e)})});const t=new ut,c=new te;return o=>{t.setFromProjectionMatrix(c.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(const{mesh:l,objects:i,bounds:f,original:r,order:e}of s){if(!l.visible)continue;const u=l.instanceMatrix;let p=0,h=!1;if(t.intersectsBox(f)){for(let d=0;d<i.length;d++)if(t.intersectsBox(i[d])){if(e[p]!==d){e[p]=d;for(let m=0;m<16;m++)u.array[p*16+m]=r[d*16+m];h=!0}p++}}l.count=p,h&&(u.needsUpdate=!0)}}}function No(a){const s=[],n=[],t=[],c=[],{sin:o,cos:l,PI:i}=Math,f=i*2,r=0,e=1,u=2,p=3,h=4;function d(T,z,A,b,j=0,P=0){s.push(T,z*.82,A),n.push(b,j,P)}function m(T,z,A,b=t){b.push(T,z,T+A,z,z+A,T+A)}function g(T,z,A,b,j){for(let P=0;P<j.length;P++){const[k,v]=j[P],_=s.length/3;for(let C=0;C<b;C++){const E=f*C/b;if(d(T+v*l(E),-k,z+v*o(E),A,C/b,P),P){const F=_-b+C;m(F,_-b+(C+1)%b,b),v>.15&&C%4===0&&m(F,_-b+(C+4)%b,b,c)}}}}function y(T,z,A,b,j){g(T,z,r,4,[[A,.006],[b-.185,.006],[b-.16,j*.58]]),g(T,z,h,6,[[b-.17,.01],[b-.08,j],[b,.004]])}for(const[T,[z,A,b]]of[[19,1.61,.42],[15,1.24,.8],[11,.88,1.17],[8,.55,1.47]].entries()){g(0,0,r,48,[[.008,A+.038],[.075,A+.038],[.092,A+.02],[.092,A-.036],[.008,A-.036]]);for(let j=0;j<z;j++){const P=f*j/z+T*.59,k=[e,p,u,p,r][(j+2*T)%5],v=b+.085*o(3*P),_=A*l(P),C=A*o(P);g(_,C,r,4,[[.08,.006],[v-.043,.006],[v,.04],[v+.039,.022]]);for(let F=0;F<=9;F++){const U=F/9,H=o(i*U),q=P+.46*U;for(let S=0;S<=6;S++){const K=S/3-1,ne=K*(.009+.225*H**.74),re=A-.34*U**1.8+.122*(1-K*K)*H,V=-v-.021-.89*U+.24*U*U+.34*ne,se=s.length/3;d(re*l(q)-ne*o(q),V,re*o(q)+ne*l(q),k,K,U),F&&S&&m(se-8,se-7,7),F&&S&&F%3===0&&S%3===0&&m(se-24,se-21,21,c)}}const E=P+i/z;y(A*l(E),A*o(E),.08,v+.66+.19*l(4*E),.048)}}for(const[T,z,A]of[[32,1.819,.82],[18,.41,2.14]]){g(0,0,r,64,[[0,z+.034],[.104,z+.034],[.104,z-.034],[0,z-.034]]),g(0,0,p,64,[[.041,z+.037],[.07,z+.037]]);for(let b=0;b<T;b++){const j=f*b/T;y(z*l(j),z*o(j),.1,A+.176*l(4*j),.054)}}g(0,0,p,24,[[.05,.23],[1.69,.34],[1.97,.27],[2.22,.07]]);for(let T=0;T<3;T++){const z=.335-T*.073,A=1.871+T*.137;g(0,0,r,24,[[A,z],[A+.039,z],[A+.066,z-.074]])}y(0,0,2.1,2.48,.11);const x=new ze;x.setIndex(t),x.setAttribute("position",new ke(s,3)),x.setAttribute("finish",new ke(n,3)),x.computeVertexNormals();const w=new Z({side:ce,vertexShader:`
      attribute vec3 finish;
      varying vec3 world, facing, detail;
      void main() {
        detail = finish;
        facing = normal;
        world = (modelMatrix*vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 world, facing, detail;
      void main() {
        vec3 V = normalize(cameraPosition - world);
        vec3 N = normalize(facing);
        if (detail.x > 3.5) N = normalize(cross(dFdx(world),dFdy(world)));
        vec3 R = reflect(-V, N);
        float edge = 1.-abs(dot(N,V));
        float strip = exp2(-34.*abs(abs(R.x)-.51)) + exp2(-19.*abs(R.y-.35));
        float shine = pow(max(0.,dot(R,normalize(vec3(.16,-.86,.55)))),21.);
        float light = .4 + .56*abs(dot(N,normalize(vec3(.7,.52,.4))));
        vec3 gold = vec3(1.,.486,.138)*(.074+.57*light*light+1.75*strip+2.*shine);
        float rib = abs(detail.y);
        float aa = min(.24,fwidth(rib));
        float wire = smoothstep(.91-aa,.96+aa,rib)+1.-smoothstep(.017,.034+aa,rib);
        vec3 glass = detail.x < 1.5 ? vec3(.007,.115,.092) : vec3(.048,.268,.19);
        glass *= (.32 + light*.76) * (.8+.2*cos(rib*30.-detail.z*5.));
        glass += vec3(.52,.85,.8)*(.35*strip+.35*shine+.34*edge*edge);
        vec3 color = mix(glass,gold,wire);
        if (detail.x < .5) color = gold;
        if (detail.x > 2.5) {
          vec3 silk = vec3(1.,.74,.41)*(.33+light*light+.4*edge+1.3*strip);
          color = mix(silk,gold,.62*wire);
        }
        if (detail.x > 3.5)
          color = vec3(1.,.81,.55)*(.5 + 3.6*strip + 1.9*edge*edge + 5.*shine);
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`});a.owned.push(x,w);const R=new be(x,w);R.position.set(0,5.83,-7.87),R.layers.set(1);const M=new ze;M.setIndex(c);for(const[T,z]of Object.entries(x.attributes))M.setAttribute(T,z);const B=new be(M,w);return B.layers.set(2),R.add(B),a.owned.push(M),R}const Ho=G.lazy(()=>Rt(()=>import("./Suite-CKqVe8jl.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18]))),gt=["daybreak","district","court-day","wings","crowns","flats","cloudbank","cloud","treetops","roofscape","interiors","ficus","frangipani","bloom","grass",...oo];var tt;const ue=((tt=navigator.connection)==null?void 0:tt.saveData)||(navigator.deviceMemory||8)<=4||matchMedia("(max-width: 820px), (pointer: coarse) and (max-width: 1100px)").matches,qo=new Set(["calacatta","grove","runner","cloud","cloudbank","court-day","district","wings","crowns","flats","heliconia","interiors","jasmine","orchid","outlook","palm","rain","treetops"]),vt=gt.map(a=>"/assets/arrival/"+(ue&&qo.has(a)?"compact/":"")+a+".webp"),yt=ue?"/assets/arrival/compact/sunrise.hdr":"/assets/hotel/sunrise.hdr";Ie.preload(De,vt);$t.preload({files:yt});const xe=["oasis","court-lantern","lounge"].map(a=>"/assets/arrival/packed/"+a+".glb");for(const a of xe)le.preload(a);function Yo(){le.preload("/assets/arrival/packed/salon.glb"),Ie.preload(De,"/assets/arrival/city.webp"),Zt.preload(["diff","nor_gl","arm"].map(a=>"/assets/hotel/oak-"+a+".jpg")),le.preload("/assets/hotel/furniture.glb")}class Xo extends G.Component{constructor(){super(...arguments);He(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(){this.props.onFallback()}render(){return this.state.failed?null:this.props.children}}function Ko({motion:a,plan:s,view:n,number:t,active:c,pins:o,pinLayer:l,onReady:i,setDpr:f}){const r=Ie(De,vt),e=G.useMemo(()=>Object.fromEntries(gt.map((k,v)=>[k,r[v]])),[r]),{scene:u}=le(xe[0]),{scene:p}=le(xe[1]),{scene:h}=le(xe[2]),{invalidate:d,advance:m,gl:g,scene:y,camera:x,size:w}=Nt(),R=G.useRef({}),M=G.useMemo(()=>{const k=Ke(e,!0),v=Po(k,p,u);To(k,e,[v.facade,v.woods,v.portico,v.garden]);const _=Wo(k,h),{passage:C,passageDetails:E}=Oo(k);return{...v,kit:k,..._,passage:C,passageDetails:E,canopy:No(k),viewPortico:Be(v.portico),viewHall:Be(_.hall),viewPassage:Be(C)}},[e,p,u,h]),B=G.useMemo(()=>{const k=Ke(e),v=Vo(k,t),_=v.children.filter(C=>C.material!==k.m.oak);return{kit:k,mesh:v,details:_}},[e,t]);G.useEffect(()=>()=>M.kit.dispose(),[M]),G.useEffect(()=>()=>B.kit.dispose(),[B]);const T=G.useRef(),z=G.useRef(),A=G.useRef(),b=G.useRef(),j=G.useMemo(()=>so(ue),[]);G.useEffect(()=>()=>{j.geometry.dispose(),j.dispose()},[j]),G.useLayoutEffect(()=>{if(a.p>=.032||!g.extensions.has("KHR_parallel_shader_compile"))return;const k=R.current;let v;return k.compiling=!0,v=requestAnimationFrame(()=>{g.compile(y,x);const _=performance.now();function C(){if(performance.now()-_<6e3&&g.info.programs.some(E=>E.isReady&&!E.isReady())){v=requestAnimationFrame(C);return}k.compiling=!1,d()}C()}),()=>{cancelAnimationFrame(v),k.compiling=!1}},[g,y,x,a,d]),G.useLayoutEffect(()=>{a.invalidate=d,a.draw=()=>m(performance.now(),!1),x.rotation.order="YXZ",x.layers.enable(1),T.current.shadow.camera.layers.enable(1),R.current.rail=g.domElement.closest(".mh-stage").offsetLeft;const{width:k,height:v}=w,_=Jt(k,v,window.devicePixelRatio||1,ue,Math.min(g.capabilities.maxTextureSize,g.getContext().getParameter(g.getContext().MAX_RENDERBUFFER_SIZE)));return Object.assign(R.current,{budget:_,roomBudget:Qt(k,v,_),level:1,pressure:0,steady:0,busy:!1,constrained:!1}),f(_[0]),d(),()=>{cancelAnimationFrame(R.current.readyFrame),R.current.readyFrame=0,delete a.draw,delete a.invalidate,clearTimeout(R.current.id)}},[a,m,d,w.width,w.height,f]);const P=n!=null&&n.ensuite?"suite":n==null?void 0:n.key;return G.useLayoutEffect(()=>{a.orbit=a.orbitGoal=a.tilt=a.tiltGoal=0,d()},[a,P,d]),ft(()=>{var Ve,Ne;const k=performance.now(),v=R.current,_=k-v.last;v.last=k;const C=a.look||0,E=v.yaw||0,F=a.reduced?1:-Math.expm1(-Math.min(_||16,45)/(C?48:100)),U=Math.abs(E-C)<5e-4?C:E+(C-E)*F;v.yaw=U;let H=U!==C;const q=a.reduced?1:-Math.expm1(-Math.min(_||16,48)/32);if(a.p===1)for(const L of["orbit","tilt"]){const W=a[L+"Goal"]??a[L],J=W-a[L];Math.abs(J)<35e-5?a[L]=W:(a[L]+=J*q,H=!0)}const S=a.p,K=Math.abs(S-.901)<.001,ne=(c&&S===1||K)&&(s==null?void 0:s.ensuite)&&!a.reduced;!ne||v.plan!==s||v.pose!==S?v.focus=null:v.view!==n&&(!K||v.view.key!==n.key)&&(v.focus={from:v.eye,start:k});const re=qt(S,Yt(w.width,w.height,v.rail),n||void 0,a.orbit,a.tilt),V=v.focus?Xt(v.focus.from,re,k-v.focus.start,K):re;V===re?v.focus=null:H=!0,v.eye=V,v.plan=ne?s:null,v.view=n,a.focusAngle=v.focus&&!K?Math.atan2(V[0]-V[3],V[2]-V[5]):null,v.settling=H,H&&d();const se=v.pose!==void 0&&(v.focus||v.pose!==a.p||U!==E||v.orbit!==a.orbit||v.tilt!==a.tilt);if(v.pose=a.p,v.orbit=a.orbit,v.tilt=a.tilt,se){const L=v.level;v.busy&&eo(v,k-v.lastMove,a.interval),v.lastMove=k;const W=a.p>=.86?v.roomBudget:v.budget;(!v.busy||v.level!==L||W!==v.motionBudget)&&f(W[v.level]),v.motionBudget=W,v.busy||(v.busy=!0,v.id=setTimeout(function J(){const ie=320-(performance.now()-v.lastMove);if(ie>0||a.scrolling||v.settling){v.id=setTimeout(J,Math.max(48,ie));return}v.busy=!1,v.pressure=0,f(v.budget[0]),d()},320))}const oe=I(.395,.48,S),ae=I(.91,.956,S);(Ve=y.background)!=null&&Ve.isColor&&y.background.setRGB(.79-.782*ae,.76-.738*ae,.68-.643*ae),!v.preloaded&&(s||S>=.61&&!((Ne=navigator.connection)!=null&&Ne.saveData))&&(v.preloaded=!0,Yo());const xt=.73+.08*I(.16,.36,S);M.dusk.value=xt;const Fe=v.compiling&&S<.032,$=!Fe&&!v.shadow&&S<.032;j.material.uniforms.strength.value=I(.305,.344,S)*(1-I(.586,.64,S)),j.visible=$||j.material.uniforms.strength.value>0,j.userData.constrained=v.busy&&!$&&(v.constrained||v.level>=2||a.interval<10);const Re=v.rail*(S>=Xe?1:pt(S).rail),pe=Math.max(0,Math.floor(Re)-2);g.setScissorTest(pe>0),pe&&g.setScissor(pe,0,w.width-pe,w.height),x.position.fromArray(V),x.lookAt(V[3],V[4],V[5]);const Ge=(n==null?void 0:n.key)==="washroom",bt=.26+.46*I(.4,.49,S)+(Ge?1.51:.53)*I(.858,.894,S),wt=1-I(.765,.818,S)+I(.844,.885,S),Ue=U*bt*wt*I(.16,Xe,S)*(1-I(.91,.934,S));x.rotation.y+=Ue,Ge&&(x.rotation.x-=.35*I(1.54,2.22,-Ue)),x.fov=V[6],x.near=.035+.78*(1-I(.26,.4,S));const de=w.width-Re,Ae=I(.762,.82,S)*(1-I(.82,.873,S));let Le=0,We=0;if(Ae>0)if(w.width>800){const L=.45*de-Math.min(370,.42*de);Le=Me.clamp(.2*w.height-L,0,de*.21)}else We=w.height*(.17+.11*(1-I(620,820,w.height)));const Oe=(s==null?void 0:s.ensuite)&&w.width<=670&&w.height>580?I(.94,1,S):0,Mt=w.height<710?47:62,zt=s!=null&&s.ensuite&&w.height<=580?I(.94,1,S):0;x.zoom=1-Oe*.16*(1-I(620,812,w.height))-.068*zt,x.setViewOffset(de,w.height,Le*Ae-Re,We*Ae-Oe*Mt,w.width,w.height),y.fog.near=115,y.fog.far=870,y.fog.color.setRGB(.31,.38,.5);const me=!$&&S<.032;if(M.woods.visible=!me&&x.position.z>39,M.facade.visible=!me&&x.position.z>8.5,M.portico.visible=!me&&S<.47,M.garden.visible=!me&&S<.391,M.upper.visible=x.position.y>26,M.rear.visible=x.position.y>25.6,M.portico.visible&&(M.lanterns.update(x,g.domElement.height),$||M.viewPortico(x)),M.slides.forEach((L,W)=>{L.visible=M.portico.visible,L.position.x=(W?1:-1)*(1+2.04*I(.401,.456,S))}),M.hall.visible=$||S>.296&&S<.658,M.canopy.visible=$||S>.305&&S<.521,M.passage.visible=$||S>.296&&S<.922,B.mesh.visible=M.passage.visible,M.seating.visible=$||S>.361,!$&&M.passage.visible){M.portico.visible||x.updateMatrixWorld(),M.hall.visible&&M.viewHall(x);const L=x.position.z;for(const W of M.passageDetails)W.visible=L<-10;for(const W of B.details)W.visible=L<-29;M.viewPassage(x)}const kt=(s==null?void 0:s.key)==="compact"?I(.888,.906,S):0;if(B.mesh.rotation.y=s?1.53*I(.823,.864,S)*(1-kt):0,Fe)return;v.readyFrame||(v.readyFrame=requestAnimationFrame(()=>i(!0)));const he=S<.34?"court":S<.44?"canopy":x.position.y<((s==null?void 0:s.height)||3)-.22?"inside":S<.976?"lift":"cutaway";if(v.shadow!==he||v.shadowPlan!==n){const L=S<.44,W=he==="court"?115:13,J=T.current,ie=J.target;ie.position.set(0,0,he==="court"?-42:L?5:-59),ie.updateMatrixWorld(),J.position.copy(ie.position).add(L?new N(-116,99,59):new N(36,57,-24)),Object.assign(J.shadow.camera,{left:-W,right:W,top:W,bottom:-W}),J.shadow.camera.updateProjectionMatrix(),g.shadowMap.autoUpdate=!1,g.shadowMap.needsUpdate=!0,v.shadow=he,v.shadowPlan=n}const ge=I(.18,.39,S)*(1-oe);z.current.color.setRGB(.77+.23*oe,.92-.12*ge,1-.17*oe),T.current.color.setRGB(1,.83,.72-.069*oe);const Te=I(.83,.89,S);z.current.intensity=.94-.3*ge-oe*.29+ae*.16,z.current.color.b+=.17*Te;const St=1-I(.4,.439,S)+I(.441,.494,S);if(T.current.intensity=St*(2.04-1.19*ge-oe*1.68+ae*.88),S>=.62)s!=null&&s.ensuite&&S>=.89?(b.current.position.set(4.45,2.47,-56.13),b.current.intensity=4.7*I(.89,.901,S)*(1-.65*ae)):(b.current.position.set(0,2.9,-53.8),b.current.intensity=7*(1-Te)),v.focus&&!K?A.current.position.set(V[3],2.62,V[5]):A.current.position.set((n==null?void 0:n.cx)??0,2.62,((n==null?void 0:n.cz)??0)-55),A.current.intensity=5.7*Te;else{const L=1-I(.57,.62,S);A.current.position.set(0,4.9,-14.6),A.current.intensity=33*L,b.current.position.set(0,4.25,-24),b.current.intensity=39*L}y.environmentIntensity=.54-.21*ge-oe*.23+ae*.22,g.toneMappingExposure=.86+oe*.21,g.domElement.dataset.progress=S.toFixed(6)},-1),D.jsxs(D.Fragment,{children:[D.jsx("color",{attach:"background",args:["#e6e2d7"]}),D.jsx("fog",{attach:"fog",args:["#ced4c6",79,344]}),D.jsx(fo,{motion:a,timing:R,maps:e}),D.jsx(Kt,{files:yt}),D.jsx("hemisphereLight",{ref:z,color:"#fff6eb",groundColor:"#af896f"}),D.jsx("directionalLight",{ref:T,position:[40,60,25],color:"#ffebd0",castShadow:!0,"shadow-mapSize":ue?[1024,1024]:[2048,2048],"shadow-camera-far":340,"shadow-normalBias":.026,"shadow-bias":-35e-5}),D.jsx("primitive",{object:j}),D.jsx("primitive",{object:M.canopy}),D.jsx("pointLight",{ref:A,color:"#ffebd1",distance:15}),D.jsx("pointLight",{ref:b,color:"#ffdeac",distance:14}),[M.woods,M.facade,M.portico,M.garden,...M.slides,M.hall,M.passage,B.mesh].map(k=>D.jsx("primitive",{object:k},k.uuid)),s&&D.jsx(G.Suspense,{fallback:null,children:D.jsx(Ho,{maps:e,plan:s,view:n,motion:a,active:c&&o,pinLayer:l})})]})}function Zo(a){const s=G.useRef(null),n=G.useRef(null),[t,c]=G.useState(1);return D.jsx(Xo,{onFallback:a.onFallback,children:D.jsxs("div",{className:a.canLook?"mh-canvas mh-can-look":"mh-canvas",onPointerDown:o=>{!o.isPrimary||o.button!==0||o.target.tagName!=="CANVAS"||(s.current={room:a.active,id:o.pointerId,x:o.clientX,y:o.clientY,orbit:a.motion.orbit,tilt:a.motion.tilt},o.currentTarget.setPointerCapture(o.pointerId))},onPointerMove:o=>{var r,e,u,p;const l=s.current;if(!l||l.id!==o.pointerId||l.room!==a.active)return;if(!a.active){const h=o.clientX-l.x;a.motion.look=Me.clamp(h/Math.min(window.innerWidth*.4,450),-1,1),(e=(r=a.motion).invalidate)==null||e.call(r);return}const i=l.orbit-(o.clientX-l.x)*.009,f=o.pointerType==="touch"?l.tilt:Me.clamp(l.tilt+(o.clientY-l.y)*.003,-.32,.41);a.motion.orbitGoal=i,a.motion.tiltGoal=f,(p=(u=a.motion).invalidate)==null||p.call(u)},onLostPointerCapture:()=>{var o,l;s.current=null,a.motion.look=0,(l=(o=a.motion).invalidate)==null||l.call(o)},children:[D.jsx(Ot,{style:{pointerEvents:a.canLook||a.active?"auto":"none"},shadows:"soft",frameloop:"demand",dpr:t,gl:{antialias:!1,powerPreference:"high-performance",toneMapping:Vt},onCreated:({gl:o})=>o.domElement.addEventListener("webglcontextlost",a.onFallback,{once:!0}),camera:{position:[0,50,110],near:.035,far:860},children:D.jsx(G.Suspense,{fallback:null,children:D.jsx(Ko,{...a,pinLayer:n,setDpr:c})})}),a.active&&a.pins&&a.plan&&D.jsx(Ht,{layer:n,items:a.view.items,report:a.report})]})})}const na=Object.freeze(Object.defineProperty({__proto__:null,default:Zo},Symbol.toStringTag,{value:"Module"}));export{je as R,na as S,O as g,Q as p,Ke as s,ao as w};
