const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Suite-DC9AGQXg.js","assets/index-L746punS.js","assets/index-CWonjJva.css","assets/GuestPanel-C9bIpixz.js","assets/useRoomSocket-DPN71V5j.js","assets/api-CS5k6e8E.js","assets/HotelBrand-SWF3AvJA.js","assets/HotelBrand-Dvmrlq4E.css","assets/menu-DhNMiqZs.js","assets/ownerModelPalette-CiUnQYOV.js","assets/plus-BBJmgOc-.js","assets/box-7-Izp1ta.js","assets/chevron-right-BSLCiOHe.js","assets/key-round-BKO_wmhw.js","assets/GuestPanel-vPn0mAAR.css","assets/react-three-fiber.esm-FVLMveQm.js","assets/index-DX27k9kb.js","assets/roomAssets-BV39FptR.js","assets/earcut-DvxMIieZ.js","assets/Texture-CgJtdpsM.js","assets/constants-BK2oRaek.js","assets/Environment-Cp_4etEH.js"])))=>i.map(i=>d[i]);
var St=Object.defineProperty;var kt=(a,s,r)=>s in a?St(a,s,{enumerable:!0,configurable:!0,writable:!0,value:r}):a[s]=r;var Xe=(a,s,r)=>kt(a,typeof s!="symbol"?s+"":s,r);import{r as U,j as E,_ as Pt}from"./index-L746punS.js";import{b as ie,P as nt,c as ee,d as jt,V as N,e as te,f as Ye,W as Rt,H as Ct,g as $,U as At,B as rt,h as Tt,i as _t,S as st,j as It,k as Bt,G as Be,O as De,l as Ee,m as Me,I as le,R as it,D as ce,A as lt,L as Dt,a as ct,M as ze,n as Se,o as Et,F as ft,p as Gt,q as ke,T as $e,r as Ft,s as Ut,t as Lt,v as Ze,w as Wt,x as Ot,C as Vt,y as Nt,z as Ge,E as Fe,u as Ht}from"./react-three-fiber.esm-FVLMveQm.js";import{e as D,R as qt,c as Xt,l as Yt,S as Ae}from"./GuestPanel-C9bIpixz.js";import{u as $t,a as se,E as Zt}from"./Environment-Cp_4etEH.js";import{u as Kt}from"./Texture-CgJtdpsM.js";function Jt(a,s,r,t,u){const o=a*s,l=Math.min(u/a,u/s),i=e=>Math.min(l,Math.sqrt(e/o)),f=Math.min(i(t?32e5:7680*4320),Math.min(2.25,Math.max(r,Math.min(1.5,i(33e5))))),n=Math.min(f,Math.max(r,1),i(t?83e4:166e4));return[f,n,Math.min(n*.85,i(t?56e4:118e4)),Math.min(n*.68,i(t?36e4:72e4))]}function Qt(a,s,r){const t=a*s,u=[1/0,64e4,43e4,28e4];return r.map((o,l)=>Math.min(o,Math.sqrt(u[l]/t)))}function eo(a,s,r){if(s<1||s>250)return;const t=s/Math.max(1,r||1e3/60),u=t>1.45,o=u?Math.min(4,Math.round(t)):-.5;a.pressure=Math.min(8,Math.max(0,a.pressure+o)),a.steady=u?0:a.steady+1,a.pressure>=8&&a.level<3?(a.level++,a.pressure=0):a.pressure>=8&&a.level===3?a.constrained=!0:a.steady>=100&&a.steady*(r||1e3/60)>=800&&a.level>1&&(a.constrained=!1,a.level--,a.steady=0)}function to(a,s,r,t,u){return!u||!a||s-a.time>=48?!0:Math.abs(r-a.z)>.42||Math.abs(t-a.yaw)>.024}class je extends ie{constructor(s,r={}){super(s),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new nt;const t=this,u=r.color!==void 0?new ee(r.color):new ee(8355711),o=r.textureWidth||512,l=r.textureHeight||512,i=r.clipBias||0,f=r.shader||je.ReflectorShader,n=r.multisample!==void 0?r.multisample:4,e=new jt,c=new N,p=new N,h=new N,m=new te,d=new N(0,0,-1),g=new Ye,v=new N,y=new N,b=new Ye,k=new te,R=this.camera,G=new Rt(o,l,{samples:n,type:Ct}),z=new $({name:f.name!==void 0?f.name:"unspecified",uniforms:At.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});z.uniforms.tDiffuse.value=G.texture,z.uniforms.color.value=u,z.uniforms.textureMatrix.value=k,this.material=z,this.onBeforeRender=function(S,A,w){if(p.setFromMatrixPosition(t.matrixWorld),h.setFromMatrixPosition(w.matrixWorld),m.extractRotation(t.matrixWorld),c.set(0,0,1),c.applyMatrix4(m),v.subVectors(p,h),v.dot(c)>0===!0&&this.forceUpdate===!1)return;v.reflect(c).negate(),v.add(p),m.extractRotation(w.matrixWorld),d.set(0,0,-1),d.applyMatrix4(m),d.add(h),y.subVectors(p,d),y.reflect(c).negate(),y.add(p),R.position.copy(v),R.up.set(0,1,0),R.up.applyMatrix4(m),R.up.reflect(c),R.lookAt(y),R.far=w.far,R.updateMatrixWorld(),R.projectionMatrix.copy(w.projectionMatrix),k.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),k.multiply(R.projectionMatrix),k.multiply(R.matrixWorldInverse),k.multiply(t.matrixWorld),e.setFromNormalAndCoplanarPoint(c,p),e.applyMatrix4(R.matrixWorldInverse),g.set(e.normal.x,e.normal.y,e.normal.z,e.constant);const P=R.projectionMatrix;b.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],b.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],b.z=-1,b.w=(1+P.elements[10])/P.elements[14],g.multiplyScalar(2/g.dot(b)),P.elements[2]=g.x,P.elements[6]=g.y,P.elements[10]=g.z+1-i,P.elements[14]=g.w,t.visible=!1;const _=S.getRenderTarget(),M=S.xr.enabled,x=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(G),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(A,R),S.xr.enabled=M,S.shadowMap.autoUpdate=x,S.setRenderTarget(_);const T=w.viewport;T!==void 0&&S.state.viewport(T),t.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return G},this.dispose=function(){G.dispose(),t.material.dispose()}}}je.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const ue=new N;function q(a,s,r,t,u,o){const l=2*Math.PI*u/4,i=Math.max(o-2*u,0),f=Math.PI/4;ue.copy(s),ue[t]=0,ue.normalize();const n=.5*l/(l+i),e=1-ue.angleTo(a)/f;return Math.sign(ue[r])===1?e*n:i/(l+i)+n+n*(1-e)}class Ue extends rt{constructor(s=1,r=1,t=1,u=2,o=.1){const l=u*2+1;if(o=Math.min(s/2,r/2,t/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:s,height:r,depth:t,segments:u,radius:o},l===1)return;const i=this.toNonIndexed();this.index=null,this.attributes.position=i.attributes.position,this.attributes.normal=i.attributes.normal,this.attributes.uv=i.attributes.uv;const f=new N,n=new N,e=new N(s,r,t).divideScalar(2).subScalar(o),c=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,m=c.length/6,d=new N,g=.5/l;for(let v=0,y=0;v<c.length;v+=3,y+=2)switch(f.fromArray(c,v),n.copy(f),n.x-=Math.sign(n.x)*g,n.y-=Math.sign(n.y)*g,n.z-=Math.sign(n.z)*g,n.normalize(),c[v+0]=e.x*Math.sign(f.x)+n.x*o,c[v+1]=e.y*Math.sign(f.y)+n.y*o,c[v+2]=e.z*Math.sign(f.z)+n.z*o,p[v+0]=n.x,p[v+1]=n.y,p[v+2]=n.z,Math.floor(v/m)){case 0:d.set(1,0,0),h[y+0]=q(d,n,"z","y",o,t),h[y+1]=1-q(d,n,"y","z",o,r);break;case 1:d.set(-1,0,0),h[y+0]=1-q(d,n,"z","y",o,t),h[y+1]=1-q(d,n,"y","z",o,r);break;case 2:d.set(0,1,0),h[y+0]=1-q(d,n,"x","z",o,s),h[y+1]=q(d,n,"z","x",o,t);break;case 3:d.set(0,-1,0),h[y+0]=1-q(d,n,"x","z",o,s),h[y+1]=1-q(d,n,"z","x",o,t);break;case 4:d.set(0,0,1),h[y+0]=1-q(d,n,"x","y",o,s),h[y+1]=1-q(d,n,"y","x",o,r);break;case 5:d.set(0,0,-1),h[y+0]=q(d,n,"x","y",o,s),h[y+1]=1-q(d,n,"y","x",o,r);break}}static fromJSON(s){return new Ue(s.width,s.height,s.depth,s.segments,s.radius)}}const ut=["palm","rain","heliconia","jasmine","orchid"],oo=["travertine","walnut","brass","nero","rug","grove","calacatta","runner","marble","outlook",...ut];function Q(a,s,r,t){const u=document.createElement("canvas");u.width=a,u.height=s,r(u.getContext("2d",t),a,s);const o=new Bt(u);return o.colorSpace=st,o.anisotropy=4,o}function ao(a){const s=Q(256,256,(r,t,u)=>{r.fillStyle="#ebdfcf",r.fillRect(0,0,t,u);for(let o=0;o<t;o+=2)r.fillStyle="rgba(80,59,43,"+(.16+.11*Math.sin(o*1.76))+")",r.fillRect(o,0,1,u),r.fillRect(0,o,t,1);r.fillStyle="#fff9ed66";for(let o=0;o<u;o+=4)for(let l=o%8/2;l<t;l+=4)r.fillRect(l,o,2,1)});return s.wrapS=s.wrapT=it,s.repeat.set(4,4),a.owned.push(s),s}function Ke(a,s=!1){const r={},t=[],u={},o=[],l=(m,d,g=!1)=>r[m]=g?new Tt(d):new _t(d),i=(m,d=1)=>{const g=a[m].clone();return g.colorSpace=st,g.wrapS=g.wrapT=It,g.repeat.set(d,d),g.anisotropy=4,g.needsUpdate=!0,t.push(g),g},f={cream:15917514,linen:16774889,fog:14803160,black:2039323,bronze:7557940,iron:3291193,ivory:16776173,shadow:2759958,coffee:5056281,clay:9915199,velvet:7749169,sand:12296323,green:3760711,moss:6320440,leaf:2442537,fern:7635772,pewter:4279377,ochre:12883809,sea:1397326,roof:11446171};for(const[m,d]of Object.entries(f))l(m,{color:d,roughness:.74});const n=(m,d,g,v=16777215,y=1,b=0)=>l(m,{color:v,map:i(d,y),roughness:g,metalness:b});n("stone","travertine",.48),n("oak","walnut",.43,16771543),n("teak","walnut",.58,16774377,3),n("metal","brass",.28,16768923,1,.68),n("onyx","nero",.3),n("rug","rug",.98),n("mural","grove",.65),n("marble","marble",.28),l("street",{map:i("travertine",16),roughness:.58,color:7961721}),n("paving","travertine",.36,14604235,8);const e=Q(256,256,(m,d,g)=>{const v=m.createRadialGradient(d/2,g/2,76,d/2,g/2,128);v.addColorStop(0,"#203813"),v.addColorStop(1,"#26391600"),m.fillStyle=v,m.fillRect(0,0,d,g)});t.push(e),l("grounds",{map:e,transparent:!0,depthWrite:!1},!0),s&&n("polished","calacatta",.24,13287858),l("glass",{color:10137014,metalness:.69,roughness:.15,envMapIntensity:1.1}),l("smoke",{color:4413537,metalness:.6,roughness:.23}),l("water",{color:5609102,metalness:.42,roughness:.14}),l("clear",{color:9679549,transparent:!0,opacity:.25,depthWrite:!1,metalness:.5,roughness:.07,side:ce,forceSinglePass:!0}),l("glow",{color:new ee(3.9,2.05,.79)},!0),l("shade",{color:16768932},!0),l("window",{color:14065506},!0),l("city",{map:i(a.city?"city":"outlook"),fog:!1,toneMapped:!1},!0);for(const m of["glass","smoke","water"])r[m].onBeforeCompile=d=>{d.uniforms.uLandscape={value:r.city.map},d.fragmentShader=`uniform sampler2D uLandscape;
`+d.fragmentShader.replace("#include <opaque_fragment>",`vec3 ray = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
         vec2 gardenUV = vec2(0.5 + 0.31 * atan(ray.x, ray.z), 0.54 + 0.68 * ray.y);
         vec3 garden = texture2D(uLandscape, gardenUV).rgb;
         outgoingLight = outgoingLight * vec3(.38, .58, .76) + garden * vec3(.22, .38, .58);
         #include <opaque_fragment>`)};for(const m of ut)l(m,{map:i(m),alphaTest:.42,side:ce,toneMapped:!1},!0);const c=Q(128,128,m=>{let d=m.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,"#fff"),d.addColorStop(.36,"#ffffff8f"),d.addColorStop(1,"#ffffff00"),m.fillStyle=d,m.fillRect(0,0,128,128)});t.push(c),l("ao",{color:1903879,transparent:!0,map:c,depthWrite:!1,opacity:.78},!0),l("light",{color:16759126,transparent:!0,map:c,depthWrite:!1,opacity:.43,blending:lt},!0);function p({distant:m=!1}={}){const d=new Be,g=new Map,v=new De;o.push(d);function y(w,C,P,_,M,x,T,B,I=0,L=0,H=0){const V=w+":"+C;g.has(V)||g.set(V,{geo:w,id:C,items:[]}),v.position.set(P,_,M),v.rotation.set(L,I,H,"YXZ"),v.scale.set(x,T,B),v.updateMatrix(),g.get(V).items.push(v.matrix.clone())}const b=(...w)=>y("box",...w),k=(...w)=>y("tube",...w),R=(w,C,P,_,M,x,T=0,B=0)=>y("panel",w,C,P,_,M,x,1,T,B),G=(...w)=>y("round",...w),z=(w,C,P,_,M=.012)=>R("ao",w,M,C,P,_,0,-Math.PI/2),S=(w,C,P,_,M,x,T=0)=>{const B="text"+w;if(!r[B]){const I=Q(1024,192,(L,H,V)=>{L.textAlign="center",L.textBaseline="middle",L.font="136px Georgia",L.fillStyle="#ffdf9b",L.fillText(w,H/2,V*.52,H-20)});t.push(I),l(B,{map:I,transparent:!0,depthWrite:!1},!0)}R(B,C,P,_,M,x,T)};function A(){for(const{id:w,geo:C,items:P}of g.values()){u[C]||(u[C]=C==="box"?new rt:C==="tube"?new Ee(.5,.5,1,s?14:28):C==="round"?new Ue(1,1,1,s?1:2,.12):new Me);const _=s&&!m&&C==="panel"&&["rain","palm","frangipani","ficus"].includes(w);_&&!u.branches&&(u.branches=new Me(1,1,4,4));const M=new le(_?u.branches:u[C],r[w],P.length);if(M.material.alphaTest&&(M.renderOrder=2,s&&P.sort((x,T)=>T.elements[14]-x.elements[14])),(w==="drive"||w==="polished")&&(M.renderOrder=-2),(w==="turf"||w==="outfield"||w==="treeCover")&&(M.renderOrder=1),w==="grounds"&&(M.renderOrder=-1),["rain","palm","jasmine","grass","frangipani","bloom","grounds","ao","heliconia","orchid","slate","awning","stoneBand","velvet","clay","metal","pewter","poolLight","drive","polished","light","clear","foyerGlass","iron","carpet","panelWood","wallSilk","wainscot"].includes(w)&&M.layers.set(1),P.forEach((x,T)=>M.setMatrixAt(T,x)),M.matrixAutoUpdate=!1,["rain","palm","jasmine","ficus","grass","frangipani","bloom"].includes(w)){const x=new ee;P.forEach(({elements:T},B)=>{const I=.5+.5*Math.sin(T[12]*3.7+T[14]);["rain","palm"].includes(w)?x.setRGB(.21+.33*I,.32+.26*I,.53+.28*I):x.setRGB(.32+.35*I,.38+.26*I,.55+.33*I),M.setColorAt(B,x)})}M.receiveShadow=!r[w].transparent,M.castShadow=M.receiveShadow&&!r[w].isMeshBasicMaterial,d.add(M)}return g.clear(),d}return{box:b,cyl:k,panel:R,round:G,foot:z,print:S,finish:A,root:d}}function h(){for(const m of o)m.traverse(d=>{d.isInstancedMesh&&d.dispose()});for(const m of[...t,...Object.values(r),...Object.values(u)])m.dispose()}return{group:p,dispose:h,m:r,material:l,atlas:i,owned:t}}function O(a,s,r,t,u,o=0){const l=u<1?"jasmine":u<3?"heliconia":o%3?"rain":"palm",i=u*(l==="rain"?1.27:l==="palm"?.85:1);if(l==="palm"||l==="rain"){const f=1+.17*Math.cos(s*3.61+t);a.panel(l,s,r+u*.485,t,i*f,u);return}a.foot(s,t,i*1.45,i*.98,r+.012);for(const f of[0,Math.PI/2])a.panel(l,s,r+u*.485,t,i,u,f+Math.sin(o*2)*.23)}function no(a,s){const t=s/8;let u=53;const o=()=>(u=u*16807%2147483647)/2147483647;a.fillStyle="#20212b",a.fillRect(0,0,s,s);for(let i=0;i<8;i++)for(let f=0;f<8;f++){const n=66+16*o();a.fillStyle=`rgb(${n},${n-4},${n+1})`,a.fillRect(i*t+1,f*t+1,t-2,t-2)}for(const i of[.5,1])a.strokeStyle=i===1?"#605956":"#706666",a.lineWidth=t*(i===1?.28:.027),a.strokeRect(i*t,i*t,s-2*i*t,s-2*i*t);const l=a.getImageData(0,0,s,s);for(let i=0;i<l.data.length;i+=4){const f=(o()-.5)*20;for(let n=0;n<3;n++)l.data[i+n]+=f}a.putImageData(l,0,0)}function ro(a,s){const{material:r,atlas:t,owned:u,m:o}=a,l={value:0},i=Q(768,768,no);i.wrapS=i.wrapT=it,i.repeat.set(16,8),u.push(i),r("drive",{map:i,roughness:.36,metalness:.16}),o.foyerGlass=new $({uniforms:{sky:{value:o.city.map},trees:{value:s}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),r("foliage",{color:4874804,map:t("travertine",9),roughness:.9}),r("alloy",{color:10920864,metalness:.29,roughness:.49}),r("limestone",{map:t("travertine",2),color:12628636,roughness:.68}),r("stoneBand",{color:6051937,roughness:.6}),r("slate",{color:3421504,roughness:.45,metalness:.4}),r("lamp",{color:new ee(5.4,2.1,.54)},!0),r("poolLight",{color:16750891,transparent:!0,opacity:.76,map:o.ao.map,depthWrite:!1,blending:lt},!0),r("verdigris",{color:5346695,map:t("brass",2),roughness:.36,metalness:.48}),r("sandstone",{color:11573379,map:t("travertine"),roughness:.58});const f=Q(1024,32,(e,c,p)=>{e.fillStyle="#47352b",e.fillRect(0,0,c,p);for(let h=0;h<c;h+=16)e.fillStyle="#271912",e.fillRect(h,0,4,p),e.fillStyle="#735a3d",e.fillRect(h+4,0,2,p)});u.push(f),r("darkBronze",{map:f,roughness:.47,metalness:.4});for(const e of["hotelStone","fascia"])r(e,{color:e==="hotelStone"?12168083:9734781,map:t("travertine",4),roughness:.69});r("grille",{color:5719356,map:f,roughness:.68}),r("parapet",{color:12565685,roughness:.74}),r("rooftop",{map:t("roofscape"),color:13224914,roughness:.85});const n=t("roofscape");n.repeat.set(.59,.94),n.offset.set(.39,.04),r("roofSurface",{map:n,color:13224914,roughness:.87}),r("terrace",{color:7829632,map:t("travertine",4),roughness:.82}),r("roofGlass",{color:4411996,metalness:.54,roughness:.33}),r("awning",{color:5793635,metalness:.38,roughness:.16,transparent:!0,opacity:.49,depthWrite:!1,side:ce});for(const e of["ficus","frangipani","bloom","grass","rain","palm"]){const c=o[e]??r(e,{map:t(e),alphaTest:.42,side:ce},!0);c.map.anisotropy=1,c.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <project_vertex>",`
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
      `)}}return o.guestGlass=new $({uniforms:{dusk:l,curtains:{value:t("interiors")},canopy:{value:s},day:{value:o.city.map}},vertexShader:`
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
      }`,toneMapped:!1}),l}function so(a){const s=new je(new Me(66,60),{textureWidth:a?256:512,textureHeight:a?256:320,multisample:0,clipBias:.003,color:8684416});s.position.set(0,.014,0),s.camera.layers.enable(2),s.rotation.x=-Math.PI/2;const r=s.getRenderTarget();r.texture.generateMipmaps=!0,r.texture.minFilter=Dt;const t=s.material,u=s.onBeforeRender;let o=null;return s.onBeforeRender=function(l,i,f,...n){const e=performance.now(),c=f.position.z,p=f.rotation.y;to(o,e,c,p,this.userData.constrained)&&(u.call(this,l,i,f,...n),o={time:e,z:c,yaw:p})},t.transparent=!0,t.depthWrite=!1,t.uniforms.strength={value:0},t.vertexShader=`varying vec2 paving;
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
    `),s}const Je=`
  varying vec2 screen;
  void main() {
    screen = vec2(uv.x, 1.0 - uv.y);
    gl_Position = vec4(position.xy, 0.999999, 1.0);
  }
`,pt=`
  varying vec2 screen;
  uniform float progress, aspect;
  vec2 cover(float ratio) {
    return min(vec2(1.), vec2(aspect / ratio, ratio / aspect));
  }
  vec4 photo(sampler2D t, vec2 uv) {
    return texture2D(t, vec2(uv.x, 1. - uv.y));
  }
`,io=pt+`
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
`,lo=pt+`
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
`;function co(a,s,r){const t=.25+1.04*D(.225,.94,r/.154);if(t>=.6)return;const u=Math.max(0,.5-t/.86)*s.width,o=Math.max(0,.405-t)*s.height;a.setScissor(u,o,s.width-2*u,Math.min(1,.405+t)*s.height-o),a.setScissorTest(!0)}function fo({motion:a,timing:s,maps:r}){const{daybreak:t,cloudbank:u,cloud:o,district:l}=r,i=U.useRef(),f=U.useRef(),n=U.useMemo(()=>({progress:{value:0},aspect:{value:1},centre:{value:.5},city:{value:l},lens:{value:1},pitch:{value:0},yaw:{value:0},altitude:{value:0},daybreak:{value:t},cloudbank:{value:u},cloud:{value:o}}),[t,u,o,l]);return ct(({size:e,camera:c,gl:p})=>{const h=a.p;if(i.current.visible=h>.18*.154&&h<.43,f.current.visible=h<.309,h>=.43)return;h>=.032&&h<.1&&co(p,e,h);for(const d of[i.current,f.current])d.material.uniforms.progress.value=h,d.material.uniforms.aspect.value=e.width/e.height;const m=i.current.material.uniforms;m.centre.value=.5+.5*s.current.railOffset/e.width,f.current.material.uniforms.centre.value=m.centre.value,m.altitude.value=c.position.y,m.lens.value=2/c.projectionMatrix.elements[5],m.pitch.value=-c.rotation.x,m.yaw.value=c.rotation.y}),E.jsxs(E.Fragment,{children:[E.jsxs("mesh",{ref:i,frustumCulled:!1,renderOrder:99,layers:1,children:[E.jsx("planeGeometry",{args:[2,2]}),E.jsx("shaderMaterial",{uniforms:n,vertexShader:Je,fragmentShader:io,depthWrite:!1,toneMapped:!1})]}),E.jsxs("mesh",{ref:f,frustumCulled:!1,renderOrder:100,layers:1,onBeforeRender:e=>{a.p<.1&&e.setScissorTest(!1)},children:[E.jsx("planeGeometry",{args:[2,2]}),E.jsx("shaderMaterial",{uniforms:n,vertexShader:Je,fragmentShader:lo,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})]})]})}function uo(a){const s=new $({uniforms:{walls:{value:a.atlas("flats")},services:{value:a.atlas("roofscape")}},vertexShader:`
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
      }`,toneMapped:!1});a.m.flats=s}function po(a,s){uo(a);const{box:r,foot:t}=s;let u=781;const o=()=>(u=u*16807%2147483647)/2147483647,l=(i,f,n,e,c,p)=>{const h=Math.cos(p),m=Math.sin(p);function d(g,v,y,b,k,R,G){r(g,i+v*h+y*m,b,f-v*m+y*h,k,G,R,p)}if(d("flats",0,0,c/2,n,e,c),c>12){const g=n*(.24+o()*.42);d("flats",.17*n,e*.5,c*.48,g,4,c*.96),d("parapet",.17*n,e*.5,c*.96,g+.2,4.4,.28),d("street",n*(o()-.5)*.45,0,c+1,n*.28,e*.52,2.1),d("parapet",0,0,c+.02,n*.17,e*.79,.056);for(const v of[-1,1])d("parapet",0,v*e*.5,c,n+.2,.24,.51),d("parapet",v*n*.5,0,c,.24,e,.51);for(let v=0;v<2;v++)d("slate",n*.32,e*(v-.5)*.17,c+.58,1.8,1.52,1.19)}t(i+c*.42,f-c*.2,n*1.85+c,e*1.8,.19)};for(const i of[-1,1]){for(let f=0;f<9;f++){const n=52-f*34;for(let e=0;e<6;e++){if(e===0&&i>0&&n>-48)continue;const c=i*(116+e*38+o()*11),p=(3+Math.floor(o()*(e>1?8:5)))*3.1,h=14+o()*11,m=15+o()*13,d=i*(.23+Math.floor(e/2)*.29)+o()*.36-.18;l(c,n+o()*8,m,h,p,d),o()>.46&&l(c+i*13,n-9,10,12,8+o()*9,d)}}for(let f=0;f<120;f++){const n=i*(81+o()*166),e=46-o()*269;n>0&&n<139&&e>-42||O(s,n,0,e,9+o()*12,f)}}for(let i=0;i<5;i++)for(let f=-4;f<=4;f++){const n=f*22+o()*6,e=-182-i*29+o()*8;l(n,e,14+7*o(),12+7*o(),(i>1?10:6)+o()*(i>1?24:11),.15+Math.sin(f+i)*.55)}for(let i=0;i<135;i++)O(s,(o()-.5)*202,0,-138-o()*40,10+o()*8,i);a.material("treeCover",{map:a.atlas("treetops",4),color:11184830});for(const i of[-1,1])s.panel("treeCover",i*211,6.7,-144,252,204,0,-Math.PI/2),s.panel("treeCover",i*237,6.72,15,200,114,0,-Math.PI/2);s.panel("treeCover",0,6.85,-192,670,108,0,-Math.PI/2),a.material("grove",{map:a.atlas("treetops",8),color:14077127},!0),s.panel("grove",0,.38,183,324,251,-.053,-Math.PI/2);for(let i=0;i<13;i++){const f=59+i*10.8;for(let n=-11;n<=11;n++){const e=9.2*n+o()*8,c=(i===0?5.2:9)+7*o();if(Math.abs(e)<8&&f<100){O(s,e,0,f+.053*e+o()*5,3.5+o()*3.7,n);continue}O(s,e,0,f+.053*e+o()*5,c,n+i)}}l(-62,92,26,13,14,-.08),l(-45,98,11,22,11,-.08),l(-55,122,18,14,21,-.08),l(-41,130,12,25,15,-.08),l(68,118,18,25,19,.46),l(47,139,24,17,12,.46),l(51,156,34,11,16,.46);for(let i=0;i<60;i++){const f=(i%2?1:-1)*(15+40*o());O(s,f,0,82+96*o(),12+9*o(),Math.floor(o()*7))}for(let i=0;i<10;i++)for(let f=-4;f<=4;f++){const n=f*5.8+3.9*(o()-.5),e=59.2+i*5.3+.053*n+o()*2.6,c=4.5+o()*2.2+Math.min(3.4,Math.abs(n)*.22+i*.31);O(s,n,.1,e,c,o()<.14?0:1)}}function mo(a){const s=a.m.grove.map.image,r=Q(192,3072,(t,u,o)=>{t.fillStyle="#646269",t.fillRect(0,0,u,o);for(let n=0;n<4;n++){const e=12+n*44;for(const c of[8,31]){const p=t.createLinearGradient(e+c-6,0,e+c+6,0);p.addColorStop(0,"#48393100"),p.addColorStop(.5,"#312d354d"),p.addColorStop(1,"#48393100"),t.fillStyle=p,t.fillRect(e+c-6,0,12,o)}}t.fillStyle="#cac2b3";for(const n of[5,94,98,186])t.fillRect(n,0,1.65,o);for(const n of[50,141])for(let e=5;e<o;e+=74)t.fillRect(n,e,1.75,32);const l=t.getImageData(0,0,u,o);for(let n=0;n<o;n+=612)t.drawImage(s,-148,n,510,612);const i=t.getImageData(0,0,u,o).data;let f=184;for(let n=0;n<l.data.length;n+=4){const e=n/4%u,c=Math.floor(n/(4*u)),p=Math.abs(2*e/u-1),h=Math.sin(c*.032+e*.017)+Math.cos(c*.0081-e*.021),m=ze.clamp(.52*p+.29*h+.53-i[n+1]*.007,0,1),d=29*((f=f*16807%2147483647)/2147483647-.5);for(let g=0;g<3;g++)l.data[n+g]=l.data[n+g]*(1.18-.072*g-m*(.65-.12*g))+d}t.putImageData(l,0,0)},{willReadFrequently:!0});a.owned.push(r),a.material("asphalt",{map:r,toneMapped:!1},!0)}function Te(a,s,r,t,u,o,l){a.panel("asphalt",s,o<1?.048:.063,r,t,u,o,-Math.PI/2);const i=Math.cos(o),f=Math.sin(o);for(const[n,e,c]of l){const p=n*(t/2+.2),h=(e+c)/2;a.box("street",s+p*i+h*f,.03,r-p*f+h*i,.43,.19,c-e,o)}}function ho(a,s,r,t,u){const o=Math.cos(t),l=Math.sin(t);function i(f,n,e,c,p,h,m,d=a.box){d(f,s+n*o+e*l,c,r-n*l+e*o,p,m,h,t)}a.foot(s+.32,r,7.8,3.5,.18),i(u,0,0,.64,4.65,1.83,.6,a.round),i("smoke",-.22,0,.94,3.12,1.67,.71,a.round),i(u,-.23,0,1.31,2.09,1.55,.14,a.round),i(u,-.32,0,1.07,.099,1.69,.44);for(const f of[-1,1])for(const n of[-1,1]){const e=1.41*f;for(const[c,p,h,m]of[["black",.69,.83,.23],["pewter",.4,.96,.06]])a.cyl(c,s+e*o+n*h*l,.39,r-e*l+n*h*o,p,m,p,t,Math.PI/2);i(f===1?"shade":"velvet",2.3*f,n*.53,.79,.07,.57,.18)}}function go(a){const s=a.group({distant:!0}),{box:r}=s;a.material("turf",{map:a.atlas("travertine",8),color:6848835,roughness:1}),a.material("outfield",{map:a.atlas("travertine",3),color:9732434,roughness:.94}),r("turf",0,-.56,25,650,.8,522),r("outfield",105,-.14,2,65,.13,91,.17),po(a,s),mo(a),Te(s,-87,-59,12,204,.093,[[-1,-102,96],[1,-102,96]]);const t=Math.PI/2-.053;Te(s,0,49,13,208,t,[[-1,-104,104],[1,-104,-84],[1,-71,-38],[1,-28,-4],[1,4,28],[1,38,104]]);for(const o of[-208,208])Te(s,o*Math.sin(t),49+o*Math.cos(t),13,208,t,[[-1,-104,104],[1,-104,104]]);for(const o of[-1,1]){r("drive",o*33,-.052,32,10,.2,30);for(let i=0;i<3;i++)for(let f=0;f<4;f++){const n=o*(42+7.7*f),e=14+8.7*i,c=6.55+2.73*Math.sin(4.08*f+i*2+o);s.foot(n,e,13,11,.153),O(s,n,0,e,c+1.4,f+i+1)}for(let i=0;i<53;i++){const f=o*(74+5*Math.sin(i*1.144)),n=38-i*3.18;o>0&&n<-23&&n>-59||O(s,f,0,n,10+4.6*Math.sin(i*1.62),i+1)}if(o>0)for(let i=0;i<14;i++){const f=83+i*4.25,n=32+5*Math.cos(i*2.33),e=6.4+2.1*Math.sin(i*2.63);O(s,f,0,n,e,i),s.foot(f+e*.35,n-e*.12,e*1.64,e,.01)}for(let i=0;i<16;i++)O(s,o*(54+9*Math.sin(i*5.35)),0,-66-i*4.38,8+4*Math.sin(i*1.32),i+2);r("leaf",o*15.8,.51,41,22,1.1,1.3),r("foliage",o*15.8,1.07,41,21.88,.28,1.22);const l=o>0?[11,27,36,57,82]:[14,32,44,69,78,89];for(const[i,f]of l.entries()){const n=o*f;ho(s,n,49+.053*n+o*(i%3===1?1.65:4.68),o<0?-.053:Math.PI-.053,["slate","ivory","pewter","cream","black"][(i+o+1)%5])}}const u=s.finish();return u.traverse(o=>{o.isMesh&&(o.layers.set(1),o.material===a.m.flats&&(o.castShadow=!1))}),u}function Qe(a){const s=new Me(1,1,a,a),r=s.attributes.position;for(let t=0;t<r.count;t++){const u=r.getX(t),o=-r.getY(t),l=Math.min(1.28,4*(u*u+o*o)),i=Math.sin(13*u+3*o)*Math.sin(11*o-u);r.setXYZ(t,u,1-l+.14*i,o)}return s.computeVertexNormals(),s}function vo(a){return a.anisotropy=1,new $({uniforms:{crowns:{value:a}},alphaTest:.38,toneMapped:!1,vertexShader:`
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
      }`})}function yo(a,s,r,t){const u=vo(a.atlas("crowns")),o=Qe(2),l=Qe(5);a.owned.push(u,o,l);const i=new Map(["rain","palm","ficus","frangipani"].map(c=>[a.m[c],c])),f=new te,n=new De,e=new ee;for(const c of[s,r,t]){const p=[];if(c.traverse(m=>{const d=i.get(m.material);if(!(!m.isInstancedMesh||!d))for(let g=0;g<m.count;g++){m.getMatrixAt(g,f);const v=f.elements,y=v[12],b=v[13],k=v[14],R=Math.hypot(v[0],v[2]),G=v[5];if(G<2.5||(k<-130||Math.abs(y)>100||k>104)&&G<15)continue;const z=y*3.42+k*7.81,S=d==="palm",A=d==="rain",w=S?3:d==="ficus"?1:Math.sin(z)>.69?2:A?0:1,C=A?c===s?3:5:S||d==="ficus"?1:3;for(let P=0;P<C;P++){const _=z+(P-1)*Math.PI*2/Math.max(1,C-1),M=Math.sin(z*.71+P*11.31),x=P?(.21+.045*M)*R:0,T=R*(S?.72:P?.43+.069*M:.61),B=S?.19:(A?.27:.29)-(P?.091:0),I=G*(S?.075:.085+.013*M);n.position.set(y+x*Math.cos(_),b+G*(B+.051*M)-I,k+x*Math.sin(_)),n.rotation.set(-.12+.19*M,.87*Math.sin(_*2.53),.21*Math.cos(_)),n.scale.set(T,I,T*(.89+.14*Math.cos(_*4.1))),n.updateMatrix();const L=A&&P&&M>.15?1:w;p.push({matrix:n.matrix.clone(),tile:L,light:.77+.23*M})}}}),!p.length)continue;p.sort((m,d)=>d.matrix.elements[14]-m.matrix.elements[14]);const h=new le(c===s?o:l,u,p.length);p.forEach(({matrix:m,tile:d,light:g},v)=>{h.setMatrixAt(v,m),h.setColorAt(v,e.setRGB(d,g,0))}),h.renderOrder=2,h.layers.set(1),c.add(h)}}const Y={front:150,bow:72,court:58,wing:18,pool:[63,4.9,-41]};function xe(a,s,r,t,u,o,l=!0){const{box:i,panel:f}=a;i("terrace",s,o-.12,r,t,.24,u);for(const n of[-1,1])i("fascia",s,o+.18,r+n*(u-.24)/2,t,.6,.24),i("fascia",s+n*(t-.24)/2,o+.18,r,.24,.6,u),i("parapet",s,o+.5,r+n*(u-.24)/2,t,.06,.3),i("parapet",s+n*(t-.24)/2,o+.5,r,.3,.06,u),i("alloy",s,o+.545,r+n*(u-.24)/2,t,.035,.32),i("alloy",s+n*(t-.24)/2,o+.545,r,.32,.035,u);if(l){const n=Math.ceil(u/24),e=(u-1.1)/n;for(let c=0;c<n;c++)f("rooftop",s,o+.025,r+e*(c-(n-1)/2),t-1.1,e,0,-Math.PI/2)}}function et(a,s,r,t,u,o,l){a.box("hotelStone",s,o+l/2,r,t,l,u);for(const i of[.19,.49,.79])a.box("stoneBand",s,o+i*l,r,t+.1,.16,u+.1);a.box("parapet",s,o+l,r,t+.34,.15,u+.34),a.box("terrace",s,o+l+.1,r,t,.11,u)}function be(a,s,r,t,u,o,l,i,f){const n=u/o,e=Math.cos(t),c=Math.sin(t),p=(m,d,g,v,y,b,k)=>a.box(m,s+d*e+v*c,g,r-d*c+v*e,y,b,k,t),h=n*.565;for(let m=0;m<l;m++){const d=i+m*3.14;p("hotelStone",0,d+1.57,.14,u,1.02,.35),p("fascia",0,d+1.17,.32,u,.12,.18),p("stoneBand",0,d+1.06,.29,u,.068,.14);for(let g=0;g<o;g++){const v=(g+.5-o/2)*n;p("guestGlass",v,d,.012,h,2.15,.06),p("slate",v,d-1.06,.16,h,.062,.38),p("grille",v-h*.45,d,.157,.09,2.12,.28),p("alloy",v,d-1.105,.31,h+.08,.044,.13),p("alloy",v,d+1.105,.31,h+.08,.044,.13),f&&g%2===0?p("bronze",v+h*.38,d,.33,.035,2.05,.08):!f&&g%4===1&&p("bronze",v+h*.38,d,.33,.046,2.05,.11)}for(let g=0;g<=o;g++){const v=g===0||g===o,y=(n-h)*(v?.5:1),b=(g-o/2)*n+(v?Math.sign(o/2-g)*y/2:0);if(p("hotelStone",b,d,.16,y,2.12,.34),f)for(const k of[-.68,0,.68])p("stoneBand",b,d+k,.329,y,.155,.032)}}}function xo(a,s){const{box:r}=a,t=Y.bow/2,u=25,o=Y.bow/u;for(let l=0;l<u;l++){let c=function(p,h,m,d,g){r(p,i+m*Math.sin(n),h,f+m*Math.cos(n),e+.018,d,g,n)};const i=(l+.5)*o-t,f=3.44-.0034*i*i,n=Math.atan(.0068*i),e=o/Math.cos(n);for(let p=0;p<6;p++){const h=8.45+3.14*p;c("guestGlass",h,.06,3.14,.17),c("pewter",h-1.55,.17,.052,.1)}if(l%2===0){const p=l%6===0,h=i+.16*Math.sin(n),m=f+.16*Math.cos(n);r(p?"bronze":"alloy",h,16.31,m,p?.105:.052,18.76,p?.155:.11,n)}c("alloy",26.43,0,1.48,.51),c("pewter",27.2,0,.1,.61),c("bronze",27.31,.27,.1,.18),c("alloy",27.31,.375,.026,.052),c("alloy",6.48,0,.98,.53),r("fascia",i,26.42,f+.26,.038,1.43,.048,n),r("terrace",i,26.36,(f-6)/2,o+.012,.46,f+6,0),Math.abs(i)>4&&(Math.abs(i)<13?s.panel("foyerGlass",i,3.14,-.07,o,6.28):s.box("guestGlass",i,3.14,-.13,o,6.28,.12),s.box("metal",i,3.14,0,.09,6.28,.12))}r("terrace",0,26.26,-13.6,72,.63,15.23),r("fascia",0,26.66,-21.1,72,.58,.28),r("hotelStone",0,16.15,-20.7,72,20.2,.68);for(const l of[-33.9,-30.9,30.9,33.9])r("hotelStone",l,16.33,-10.76,3,20.14,18.24);for(const l of[-18,18])a.panel("roofSurface",l,26.604,-11,35.9,19.4,0,-Math.PI/2);for(const l of[-17.8,-17.35,-6.3])r("parapet",0,26.72,l,67,.21,.18);for(let l=-8;l<=8;l++)r("fascia",l*3.9,26.71,-12.1,.103,.19,11.6);s.box("slate",0,6.09,-9.8,73,.25,26.74),s.box("alloy",0,6.11,3.61,73,.29,.17),s.box("bronze",0,6,3.703,73,.053,.048)}function bo(a,s,r,t=a,u=a){const o=(Y.front-Y.bow)/2;xo(a,s);for(const n of[-1,1]){const e=a,{box:c}=e,p=n*(Y.bow+o)/2;c("hotelStone",p,13.32,-10,o,26.64,19),be(e,p,-.5,0,o,8,6,7.95,!0),c("fascia",p,26.14,-.31,o,1.24,.39),c("slate",p,26.84,-.28,o+.07,.14,.43),n<0&&(c("darkBronze",-65.4,26.14,-.05,17.65,1.33,.16),e.print("InnSight",-65.4,26.14,.061,16.4,1.85)),xe(e,p,-10,o,19,26.38,!1),e.panel("roofSurface",p,26.415,-10,o-1,18,0,-Math.PI/2);for(let h=0;h<8;h++){const m=p+(h-3.5)*o/8;c("grille",m,2.54,-.46,2.87,5.1,.19);for(let d=0;d<5;d++)c("bronze",m,d+.53,-.35,2.87,.095,.097)}for(let h=0;h<3;h++)c("stoneBand",p,5.24+.63*h,-.44,o,.147,.18);et(e,n*38.3,-14.1,14.8,11.73,26.58,2.98)}const l=u,{box:i}=l;for(const n of[-1,1]){const e=n*(Y.court+Y.wing)/2;i("hotelStone",e,12.98,-48.2,Y.wing,25.96,58),xe(l,e,-48.2,Y.wing,58,26.06),be(l,n*29,-48.38,-n*Math.PI/2,57.5,14,5,10.91,!1),i("hotelStone",e,9.41,-96,18,18.82,38),be(l,n*29,-96,-n*Math.PI/2,38,9,3,9.71,!1),xe(l,e,-96,18,38,18.88,!1);for(let p=0;p<6;p++)i("foliage",e+n*5.6,19.32,-81-6*p,4.6,.83,5.5),O(r,e+n*5.6,19.63,-81-6*p,4+Math.sin(p),p+1);const c=n>0?26:16;i("hotelStone",e,22.64,-116.7,15.4,7.72,c+.32),et(l,e,-116.7,14.9,c,26.5,1.55)}const f=Y.wing+1;i("hotelStone",0,13.17,-134+f/2,94,26.34,f),xe(l,0,-134+f/2,94,f,26.44,!1),be(l,0,-134+f,0,94,23,6,7.89,!0);for(let n=-1;n<=1;n++)l.panel("roofSurface",n*30.94,26.47,-124.5,30.93,18.2,0,-Math.PI/2);wo(t,r)}function wo(a,s){const{box:r}=a;r("paving",0,2.2,-68,58.1,4.4,94),r("water",0,4.49,-100.5,25.2,.16,9.5),r("slate",0,4.56,-55,16,.34,64),r("water",0,4.76,-55,14.8,.12,63);for(let t=0;t<8;t++)r("verdigris",0,4.82+t*.126,-79-t*.85,14.88,.14,.79);for(const t of[-1,1]){r("sandstone",t*8.11,4.99,-54,.68,1.3,65);for(let u=0;u<8;u++){const o=-27-u*8.53;r("foliage",t*17.4,4.52,o,11.82,.29,7.7),r("leaf",t*12.1,4.95,o,1.08,1.1,7.5),O(s,t*(19.5+Math.sin(u*6.3+t)),4.66,o,6.5+2.2*Math.sin(u+t),u),r("sandstone",t*8,5.33,o,1.26,1.76,1.58),a.foot(t*19.5,o,10,9,4.71)}for(let u=0;u<4;u++)a.cyl("teak",t*(u*3.55+1.7),5.35,-108,.12,1.9,.12),a.cyl("linen",t*(u*3.55+1.7),6.31,-108,2.65,.16,2.65)}}function Mo(a,s=!1){const r=a[0].index!==null,t=new Set(Object.keys(a[0].attributes)),u=new Set(Object.keys(a[0].morphAttributes)),o={},l={},i=a[0].morphTargetsRelative,f=new Se;let n=0;for(let e=0;e<a.length;++e){const c=a[e];let p=0;if(r!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in c.attributes){if(!t.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(c.attributes[h]),p++}if(p!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". Make sure all geometries have the same number of attributes."),null;if(i!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in c.morphAttributes){if(!u.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+".  .morphAttributes must be consistent throughout all geometries."),null;l[h]===void 0&&(l[h]=[]),l[h].push(c.morphAttributes[h])}if(s){let h;if(r)h=c.index.count;else if(c.attributes.position!==void 0)h=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+e+". The geometry must have either an index or a position attribute"),null;f.addGroup(n,h,e),n+=h}}if(r){let e=0;const c=[];for(let p=0;p<a.length;++p){const h=a[p].index;for(let m=0;m<h.count;++m)c.push(h.getX(m)+e);e+=a[p].attributes.position.count}f.setIndex(c)}for(const e in o){const c=tt(o[e]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" attribute."),null;f.setAttribute(e,c)}for(const e in l){const c=l[e][0].length;if(c===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[e]=[];for(let p=0;p<c;++p){const h=[];for(let d=0;d<l[e].length;++d)h.push(l[e][d][p]);const m=tt(h);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+e+" morphAttribute."),null;f.morphAttributes[e].push(m)}}return f}function tt(a){let s,r,t,u=-1,o=0;for(let n=0;n<a.length;++n){const e=a[n];if(s===void 0&&(s=e.array.constructor),s!==e.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(r===void 0&&(r=e.itemSize),r!==e.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=e.normalized),t!==e.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(u===-1&&(u=e.gpuType),u!==e.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=e.count*r}const l=new s(o),i=new Et(l,r,t);let f=0;for(let n=0;n<a.length;++n){const e=a[n];if(e.isInterleavedBufferAttribute){const c=f/r;for(let p=0,h=e.count;p<h;p++)for(let m=0;m<r;m++){const d=e.getComponent(p,m);i.setComponent(p+c,m,d)}}else l.set(e.array,f);f+=e.count*r}return u!==void 0&&(i.gpuType=u),i}function zo(a){const s=[];function r(u,o,l,i,f=!0){const n=f?Math.SQRT2:1,e=new Ee(l*n,o*n,i,f?4:10,1,!1,f?Math.PI/4:0);s.push(e.translate(0,u+i/2,0))}a==="Basalt foot"&&r(0,.78,.71,.133),a==="Patinated bronze"&&r(.72,.18,.58,.32,!1);for(let u=0;u<6;u++){const o=.115+u*.101,l=.68-u*.042;a==="Fluted amber glass"&&r(o,l-.04,l-.071,.082),a==="Brushed brass"&&r(o+.082,l,l,.021)}if(!s.length)return null;const t=Mo(s);for(const u of s)u.dispose();return t}function So(a,s,r){const{box:t,panel:u,foot:o,print:l,cyl:i}=a,f=(m,d,g,v,y=.027)=>u("poolLight",m,y,d,g,v,0,-Math.PI/2),n=[];for(const m of[-1,1]){for(let d=0;d<8;d++){const g=m*(4.34+d*4.48);t("limestone",g,3.12,1.18,1.18,6.24,1.42),t("slate",g,.12,1.18,1.24,.24,1.48);for(let y=1;y<7;y++)t("stoneBand",g,.86*y,1.18,1.19,.026,1.43);for(const y of[-.27,.27])t("alloy",g+y,4.17,3.12,.27,5.04,.52,0,.66),t("bronze",g+y,4.11,3.37,.18,4.87,.049,0,.66),t("lamp",g+y,2.86,2.43,.043,1.63,.05,0,.66);if(t("bronze",g,2.05,1.92,.28,1.6,.15),t("lamp",g,2.05,2.02,.154,1.47,.075),u("poolLight",g,2.23,2.17,3.2,5.7),o(g,1.2,4,4),f(g,2.48,3.1,5),d>3)continue;const v=5.15;n.push(new te().makeTranslation(g,0,v)),o(g,v,3.44,3.44),f(g,v,4.3,4.4),u("poolLight",g,.41,v+.79,2.53,1.95),u("ficus",g,2.04,v,1.41,2.41,m*.16)}for(let d=0;d<9;d++){const g=m*(4.34+d*2.28);d!==2&&(t("alloy",g,5.63,5.85,.12,.25,10.5),t("slate",g,5.45,5.85,.055,.12,10.56),d%2===0&&(t("alloy",g,6.29,8.15,.058,5.8,.058,0,-1.34),t("pewter",g,5.89,9.92,.095,.93,.095,0,-1.34),t("metal",g,5.53,10.94,.18,.28,.18)))}for(let d=0;d<8;d++){const g=m*(1.25+2.48*d);if(d!==3)for(const v of[3.6,7.75,10.6])i("slate",g,5.48,v,.24,.14,.24),i("lamp",g,5.396,v,.161,.036,.161),u("poolLight",g,5.35,v,1.3,1.3,0,Math.PI/2)}u("foyerGlass",m*3.07,1.8,-.075,2.12,3.6),t("metal",m*2.029,1.79,.02,.106,3.59,.12);for(let d=0;d<9;d++)t("bronze",m*(3.22+d*.072),1.8,.025,.04,3.6,.24);t("lamp",m*3.177,1.82,.16,.032,3.5,.048),u("poolLight",m*3.17,1.86,.21,.75,4.8),f(m*3.22,.14,1.2,3.4)}n.sort((m,d)=>Math.abs(m.elements[12])-Math.abs(d.elements[12]));const e=[];s.updateMatrixWorld(),s.traverse(m=>{if(!m.isMesh)return;const d=new le(m.geometry,m.material,n.length);d.frustumCulled=!1,n.forEach((v,y)=>d.setMatrixAt(y,v.clone().multiply(m.matrixWorld))),d.castShadow=d.receiveShadow=!0,m.material.name==="Patinated bronze"&&d.layers.set(1);const g=zo(m.material.name);g&&r.push(g),e.push({batch:d,far:g,full:m.geometry}),a.root.add(d)});for(let m=-2;m<=2;m++)t("alloy",m*1.43,5.62,5.82,.082,.21,10.45);for(let m=0;m<=10;m++){const d=.75+m*1.03;for(const g of[-16.64,0,16.64]){const v=g===0?14.05:13.61;if(t("alloy",g,5.63,d,v,.14,.077),m<10&&t("awning",g,5.73,d+.514,v,.031,.966),!m){t("alloy",g,5.65,11.13,v,.33,.25),t("lamp",g,5.496,11.23,v,.022,.04);for(const y of[-1,1])t("alloy",g+y*v/2,5.65,5.87,.14,.27,10.68)}}}t("darkBronze",0,4.55,0,8.96,1.97,.36);for(const m of[3.62,5.45])t("metal",0,m,.206,8.6,.042,.05);l("G R A N D   H Y A T T",0,4.56,.226,4.94,.72),t("lamp",0,3.585,.18,4,.034,.12),f(0,.15,5.45,2.73);const c=new ft,p=new te,h=n.map(m=>new Gt(new N(m.elements[12],.62,m.elements[14]),1.36));return{update(m,d){m.updateMatrixWorld(),c.setFromProjectionMatrix(p.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse));const g=h.findLastIndex(b=>c.intersectsSphere(b))+1,v=Math.hypot(m.position.z-5.15,m.position.y-.5),y=.78*d*m.projectionMatrix.elements[5]/Math.max(.01,v);for(const{batch:b,far:k,full:R}of e)b.count=g,b.geometry=k&&y<28?k:R}}}function ko(a){const{box:s,panel:r,foot:t,cyl:u}=a;function o(l,i,f,n,e,c,p){if(["frangipani","ficus","grass","bloom","rain","palm"].includes(l))r(l,i,f+c*.46,n,e,c,p);else for(const h of[p,p+Math.PI/2])r(l,i,f+c*.455,n,e,c,h);t(i,n,e*1.6,e*1.24,f+.005)}for(const l of[-1,1]){for(let i=0;i<3;i++){const f=l*(10.3+i*10.4);s("slate",f,.073,28,9.69,.24,23.8),s("foliage",f,.19,28,9.22,.095,23.41);for(let n=0;n<5;n++){const e=18+n*4.9;if(i===0&&n===2)continue;const c=Math.sin(4.63*n+2.9*i+l),p=5.6+c*1.31+1.62*Math.cos(7*n+i+l);if(i===2&&(n===0||n===4)?o((n+i)%3===0?"ficus":"frangipani",f+l*(.78+.51*c),.248,e+.46*c,p*.92,p*.84,.44*n+i):i===1&&n%2===0&&o("heliconia",f+l*.82,.248,e,2.8,1.55,.44*n+i),i>0&&o("grass",f-l*2,.23,e-.54*c,2.1,1.4,.51*n),i===2&&n===2){const h=4.9+.35*Math.sin(7.09*n+l*8);o("rain",f-l*2.68,.25,e+1,h*.75,h*.7,.24*n)}for(let h=0;h<(i===0?2:4);h++){const m=1.1*Math.sin(n+2.41*h+i);o((n+i+h)%5?"jasmine":"bloom",f+l*(h*1.95-2.88),.25,e+m,2.85,1.45+.41*m,.74*h+i)}}}for(let i=0;i<6;i++){const f=17.4+i*5.17,n=l*5.92;s("slate",n,.25,f,3.25,.5,3.78),s("pewter",n,.51,f,3.27,.066,3.82),s("foliage",n,.555,f,2.82,.044,3.49),s("lamp",l*4.281,.32,f,.045,.073,2.73),r("poolLight",l*4.14,.024,f,2.5,4,0,-Math.PI/2);const e=i<4?1.45+.12*Math.cos(i*3.6+l*.58):2.8;o(i<4?"heliconia":"ficus",n,.57,f,e*1.17,e,.15+.56*i),i===4&&o("palm",l*8.9,.24,f-1.73,4.25,5,.28);for(let c=-1;c<=1;c++)o((c+i)%3===0?"bloom":"jasmine",l*5.32,.56,f+c*1.12,1.48,.72,c*.41),o("grass",l*6.36,.54,f+c*1.02,1.47,.91,c*.73);u("lamp",l*5.51,.62,f+.36,.22,.043,.22),r("poolLight",l*5.68,1.19,f+.52,1.85,2.91),t(n,f,5,6)}}}function dt(a){const s=[],r=[],t=[];for(let n=0;n<3;n++){const e=[8,7,5][n];for(let c=0;c<e;c++){const p=s.length/3,h=2*c/(e-1)-1,m=h*(1.32-n*.087),d=Math.sin(m),g=Math.cos(m),v=(1.72-.36*n)*(1+.16*h*h);for(let y=0;y<=23;y++){const b=y/23,k=Math.sin(Math.PI*b),R=.014+(.36-n*.055)*Math.pow(k,.81)*(.7+.52*b);for(let G=0;G<=16;G++){const z=G/16,S=2*z-1,A=v*b,w=S*R+.085*k*h,C=.12*(1-S*S)+.043*Math.exp(-15*Math.abs(S)),P=.3*k*h**4;if(s.push(d*A+g*w,g*A-d*w+P,n*.235+.13*b*b+k*(C+.11*S)),r.push(z,b),G&&y){const _=p+y*17+G;t.push(_-16-2,_-16-1,_,_-16-2,_,_-1)}}}}}const l=new Se;l.setAttribute("position",new ke(s,3)),l.setAttribute("uv",new ke(r,2)),l.setIndex(t),l.computeVertexNormals();const i=new $({side:ce,uniforms:{patina:{value:a.m.metal.map}},vertexShader:`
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
      }`});a.owned.push(l,i);const f=new ie(l,i);return f.position.set(0,4.07,-18.92),f.scale.set(.97,.86,1),f.layers.set(1),f}function Po(a){const s=Q(256,256,(r,t,u)=>{const o=r.createLinearGradient(0,0,0,u);for(const[l,i]of[[0,"#9b551e"],[.12,"#ffc46d"],[.5,"#fff5db"],[.88,"#ffc46d"],[1,"#9b551e"]])o.addColorStop(l,i);r.fillStyle=o,r.fillRect(0,0,t,u);for(let l=0;l<t;l+=8)r.fillStyle="#9a541c5f",r.fillRect(l,0,2,u),r.fillStyle="#ffffffad",r.fillRect(l+2,0,1,u)});a.owned.push(s),a.material("opal",{map:s,color:new ee(1.03,.84,.69)},!0),a.material("diffuser",{map:s,color:new ee(.72,.51,.31)},!0)}function Pe({cyl:a},s,r,t,u=1){const o=u*.225;a("opal",s,r,t,o,u,o);for(const l of[-1,1])a("metal",s,r+l*u*.51,t,o*1.14,u*.071,o*1.14),a("metal",s,r+l*u*.42,t,o*1.04,u*.018,o*1.04),a("bronze",s,r+l*u*.58,t,o*.62,u*.091,o*.62),a("metal",s,r+l*u*.668,t,o*.18,u*.1,o*.18)}function jo(a){const s=new Be;s.name="Arrival fountain court";const r=new Ee(.5,.5,1,56),t=new $e(2.55,.046,10,72),u=new $e(2.29,.022,8,72),o=new Ft(.13,1),l=new Ut(.066,10,8);a.owned.push(r,t,u,o,l);const i=new Map,f=new De;function n(c,p,h,m,d,g){f.position.set(p,h,m),f.scale.set(d,g,d),f.rotation.set(0,0,0),f.updateMatrix(),i.has(c)||i.set(c,[]),i.get(c).push(f.matrix.clone())}function e(c,p){n("slate",c,.15,28,6.2,.3),n("metal",c,.315,28,6.22,.07),n("water",c,.36,28,5.94,.04),n("sandstone",c,.55,28,4.82,.34),n("darkBronze",c,.73,28,4.9,.07),n("water",c,.775,28,4.54,.04),n("slate",c,1.01,28,2.58,.46),n("metal",c,1.285,28,2.7,.09),n("sandstone",c,1.67,28,1.86,.68),n("bronze",c,2.025,28,2.02,.09);for(let v=0;v<12;v++){const y=v*Math.PI*2/12,b=c+2.82*Math.cos(y),k=28+2.82*Math.sin(y);n("darkBronze",b,.425,k,.2,.09),n("lamp",b,.482,k,.095,.036)}for(let v=0;v<8;v++){const y=v*Math.PI*2/8,b=1.57,k=v%2?1.4:1.72,R=c+b*Math.cos(y),G=28+b*Math.sin(y);n("metal",R,.86,G,.22,.13),n("clear",R,.88+k/2,G,.12,k),n("water",R,.88+k/2,G,.045,k*.96)}const m=dt(a);m.name=`Jade and bronze lotus monument - ${p}`,m.position.set(c,2.07,28),m.scale.setScalar(2.05),m.castShadow=!0,m.receiveShadow=!0,s.add(m);for(const[v,y,b,k]of[[t,a.m.darkBronze,3.82,-.34],[u,a.m.metal,3.82,-.27]]){const R=new ie(v,y);R.name=`Bronze aureole - ${p}`,R.scale.y=1.08,R.position.set(c,b,28+k),R.castShadow=R.receiveShadow=!0,R.layers.set(1),s.add(R)}const d=new ie(o,a.m.verdigris);d.name=`Jade aureole finial - ${p}`,d.position.set(c,6.62,28-.31),d.scale.set(.82,1.12,.7),d.castShadow=!0,d.layers.set(1),s.add(d);const g=new le(l,a.m.metal,4);for(let v=0;v<4;v++){const y=v*Math.PI/2;f.position.set(c+2.55*Math.cos(y),3.82+2.76*Math.sin(y),28-.39),f.scale.setScalar(1),f.rotation.set(0,0,0),f.updateMatrix(),g.setMatrixAt(v,f.matrix)}g.name=`Aureole brass pins - ${p}`,g.layers.set(1),s.add(g)}e(-10.3,"left"),e(10.3,"right");for(const[c,p]of i){const h=new le(r,a.m[c],p.length);h.instanceMatrix.setUsage(Lt),p.forEach((m,d)=>h.setMatrixAt(d,m)),h.castShadow=c!=="clear",h.receiveShadow=c!=="clear",h.layers.set(1),s.add(h)}return s}function Ro(a,s,r){const t=a.atlas("treetops");t.anisotropy=2;const u=ro(a,t),o=a.group(),l=a.group(),i=go(a),f=a.group(),n=a.group(),e=a.group();bo(o,l,f,n,e);const c=e.finish();o.root.add(c);const p=r.clone();p.position.fromArray(Y.pool),p.traverse(b=>{b.isMesh&&(b.layers.set(1),b.castShadow=b.receiveShadow=!0,b.material.name==="Lagoon tile"&&(b.material=a.m.water))});const h=n.finish();h.add(p,f.finish()),o.root.add(h),l.box("drive",0,-.104,21,78,.2,46);const m=So(l,s,a.owned),d=a.group();ko(d);const g=d.finish();g.add(jo(a)),yo(a,i,g,h);const v=[-1,1].map(b=>{const k=a.group();k.panel("foyerGlass",0,1.79,.1,2,3.58);for(let R of[-1,1])k.box("metal",R*.966,1.79,.08,.065,3.58,.1),k.box("metal",0,1.79+R*1.73,.08,2,.115,.1);return k.cyl("metal",-b*.74,1.34,.19,.06,1.4,.06),k.finish()}),y=o.finish();return y.traverse(b=>{b.isMesh&&b.layers.set(1)}),{woods:i,rear:c,lanterns:m,upper:h,facade:y,portico:l.finish(),garden:g,slides:v,dusk:u}}function Co(a,s,r,t){const u=new nt(r,t,.1,1200);return u.position.fromArray(a),u.lookAt(...s),u.updateMatrixWorld(),new te().multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)}const Ao=Co([0,117.67368,155.76463],[0,25.79305,-8.70611],42.39605,1600/820),mt=`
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
  }`;function To(a,s){const r=a.map;return new $({uniforms:{...s,finish:{value:r},paint:{value:a.color},repeat:{value:(r==null?void 0:r.repeat)??new Ze(1,1)},offset:{value:(r==null?void 0:r.offset)??new Ze}},defines:r?{SURFACE:1}:{},vertexShader:`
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
      }`,fragmentShader:mt+`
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
      }`})}function _o(a,s,r){const t=new Set(Object.values(a.m)),u={wings:{value:s.wings},survey:{value:s["court-day"]},surveyCamera:{value:Ao}},o=new Map,[l,i]=r;for(const f of r)f.traverse(n=>{if(!n.isInstancedMesh)return;const e=n.material;if((f===l||f===i)&&e.isMeshStandardMaterial&&!e.transparent&&e.metalness<.5&&e!==a.m.water){if(!o.has(e)){const h=To(e,u);o.set(e,h),a.owned.push(h)}n.material=o.get(e);return}if(!t.has(e)||e.transparent||e.alphaTest||e.isMeshBasicMaterial)return;t.delete(e);const c=e.onBeforeCompile,p=e.customProgramCacheKey();e.customProgramCacheKey=()=>"arrival-daylight:"+p,e.onBeforeCompile=function(h,m){c.call(this,h,m),Object.assign(h.uniforms,u);const d="#include <project_vertex>",g=`
        #ifdef USE_INSTANCING
          sitePoint=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          sitePoint=(modelMatrix*vec4(position,1.)).xyz;
        #endif
      `;h.vertexShader=`varying vec3 sitePoint;
`+(e.isShaderMaterial?h.vertexShader.replace(/void main\(\)\s*\{/,`void main(){
`+g):h.vertexShader.replace(d,d+`
`+g));const v=e.isShaderMaterial?"#include <colorspace_fragment>":"#include <fog_fragment>";h.fragmentShader=mt+`
`+h.fragmentShader.replace(v,v+`
 gl_FragColor.rgb=daylight(gl_FragColor.rgb);`)}})}function Io(a,s){a.fillStyle="#a8a59f",a.fillRect(0,0,s,s),a.scale(s/30,s/30),a.translate(15,30);function r(u,o,l,i,f,n){a.save(),a.translate(u,o),a.scale(l,i);const e=a.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,f+"ff"),e.addColorStop(.43,f+"a6"),e.addColorStop(1,f+"00"),a.fillStyle=e,a.globalAlpha=n,a.fillRect(-1,-1,2,2),a.restore()}function t(u,o,l,i){r(u,o,l*1.3,i*1.25,"#231911",.74),r(u,o,l*.79,i*.86,"#160f0c",.96)}r(0,0,11,9,"#ecf6ff",.78);for(let u=0;u<12;u++){const o=-1.25-2.5*u;for(const l of[-1,1])r(l*1.62,o,1.79,2.02,"#fff2dc",.55)}for(const u of[-1,1]){for(let o=0;o<5;o++){const l=-3-o*6;if(r(u*5.15,l+1,3,3.4,"#ffe6b4",.9),t(u*5.15,l,1.53,1.58),!(o===3||o===4&&u<0)){r(u*8.5,l,2.8,2.5,"#ffe6b4",.8),t(u*8.5,l,.78,.78);for(const i of[-1,1])t(u*8.5+i*1.19,l,1.05,1.15);t(u*5.14,l+1.4,1,1)}}for(const[o,l,i,f]of[[3.31,-8.1,1.46,1.5],[3.8,-18.75,2,2]])t(o*u,l,i,f);for(let o=0;o<5;o++)t(u*3.32,-12.88-o*1.06,1.41,1.4),t(u*3.15,-23.65-o*1.18,.92,1.69);r(u*14.58,-15,1.3,26,"#1b100c",.91)}t(7,-20.6,5.6,1.8),t(-8,-19.1,5.24,2.4)}const Bo=`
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
`,Do=`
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
`,Eo=`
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
`;function Go(a,s){const r=Q(768,768,Io);r.anisotropy=1,a.owned.push(r);const t=new Map;for(const[u,o,l]of[["sandstone",.45,.16],["stone",.38,.12],["mural",0,.04],["oak",.23,.28],["teak",.23,.32],["onyx",.42,.22],["polished",0,0],["rug",0,.01],["marble",.45,.11]]){const i=a.m[u],f=new $({uniforms:{finish:{value:u==="sandstone"?a.m.polished.map:i.map},pool:{value:r},tint:{value:i.color},sheen:{value:l},repeatSize:{value:o}},vertexShader:Bo,fragmentShader:u==="polished"?Eo:Do});t.set(i,f),a.owned.push(f)}for(const u of s.children){const o=t.get(u.material);o&&(u.material=o)}}function Fo(a){const s=a.m.oak.map;for(const[r,t,u,o]of[["wallSilk",ao(a),6,13023910],["carpet",a.atlas("runner"),1,16777215],["panelWood",s,1,15191739],["wainscot",s,2,14271917],["print",a.m.mural.map,1,16777215]])a.m[r]=new $({uniforms:{finish:{value:t},tint:{value:new ee(o)},scale:{value:u},artwork:{value:r==="print"}},vertexShader:`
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
        }`})}function ot(a,s,r,t){a.box("metal",s,r,t,.496,1.76,.058),a.box("onyx",s,r,t+.032,.444,1.7,.049);for(const u of[-.17,.17])a.box("metal",s+u,r,t+.064,.014,1.59,.018);for(const u of[-.55,.55])a.box("bronze",s,r+u,t+.12,.078,.065,.23);Pe(a,s,r,t+.224,1.08),a.panel("light",s,r,t+.36,2.04,3.16)}function Uo(a,s){a.box("onyx",s,.377,-8.1,1.12,.646,1.17),a.box("bronze",s,.041,-8.1,1.04,.082,1.09),a.box("shadow",s,.704,-8.1,1.09,.014,1.14);for(const t of[.089,.641,.692])a.box("metal",s,t,-8.1,1.135,.018,1.185);for(const t of[-1,1]){a.box("metal",s+t*.506,.367,-8.1+.588,.012,.54,.014);for(const u of[-1,1])a.box("metal",s+t*.083,.367+u*.083,-8.1+.59,.015,.242,.012,0,0,t*u*Math.PI/4)}a.foot(s,-8.1,2.35,2.42),O(a,s,.707,-8.1,2.1+Math.sign(s)*.11,2+Math.sign(s)),O(a,s,.71,-8.1+.3,.95,1)}function Lo(a,s,r){a.cyl("metal",s,5.745,r,1.16,.068,1.16);for(let t=0;t<3;t++){const u=t*Math.PI*2/3,o=s+.35*Math.cos(u),l=r+.35*Math.sin(u),i=1.05+.29*t;a.box("bronze",o,5.715-i/2,l,.018,i,.018),a.cyl("opal",o,5.34-i,l,.31,.75,.31);for(const f of[4.969,5.678,5.727])a.cyl("metal",o,f-i,l,.332,.031,.332)}}function _e(a,s,r,t,u,o){for(let l=0;l<3;l++){const i=o+l*2.4,f=u*(1-.126*l);a.panel("orchid",s+Math.sin(i)*u*.21,r+.449*f,t+Math.cos(i)*u*.21,f,f,i+.43,.13)}}function Wo(a,s){Po(a);const r=a.group(),{box:t,panel:u,cyl:o,foot:l}=r,i=[];t("polished",0,-.063,-15,30,.12,30),t("oak",0,6.35,-15,30,.24,30),t("teak",0,5.99,-15,5.1,.22,30);for(let e=0;e<12;e++){const c=-1.25-e*2.5;t("oak",0,5.866,c,2.51,.056,2.32);for(const p of[-1,1])t("metal",p*1.18,5.836,c,.018,.014,2.17),t("metal",0,5.836,c+p*1.08,2.37,.014,.018)}for(const e of[-1,1]){t("glow",e*3.24,6.14,-15,1.49,.056,30),t("cream",e*3.49,6.04,-15,1.08,.17,30),t("cream",e*9.16,5.97,-15,10.25,.22,30),t("oak",e*8.76,5.85,-15,7.62,.15,30);for(const c of[2.48,4.04,4.88,12.61])t("metal",e*c,5.86,-15,.033,.062,30);for(let c=0;c<12;c++){const p=-1.25-c*2.5;for(const h of[1.62,6.22,10.7]){const m=h<2?5.87:5.77;o("pewter",e*h,m,p,.215,.041,.215),o("glow",e*h,m-.023,p,.14,.012,.14)}}}for(const e of[-1,1]){t("stone",e*14.6,3,-15,.55,6,30),t("marble",e*3.65,.003,-15,.29,.013,30),t("bronze",e*3.37,.003,-15,.045,.013,30),t("metal",e*3.89,.003,-15,.055,.013,30);for(let c=0;c<5;c++){const p=-3-c*6,h=e*5.15;t("sandstone",h,3,p,1.28,6,1.4);for(const d of[.32,3.8,5.56])t("bronze",h,d,p,1.3,.014,1.42);if(t("onyx",h,.14,p,1.34,.28,1.46),t("metal",h,.292,p,1.36,.036,1.47),l(h,p,4,4),ot(r,h,2.32,p+.71),u("light",h,.017,p+1.25,3.8,4,0,-Math.PI/2),c===3||c===4&&e<0)continue;const m=e*8.5;(c===1||c===2)&&Lo(r,m,p),t("rug",m,.013,p,5,.024,4);for(const d of[-1,1]){const g=new te().makeRotationY(-d*1.32);i.push(g.setPosition(m+1.19*d,.026,p))}o("marble",m,.36,p,.85,.08,.85),o("metal",m,.19,p,.3,.35,.3),o("metal",m,.59,p,.05,.42,.05),o("opal",m,.93,p,.52,.44,.52);for(const d of[.71,1.15])o("metal",m,d,p,.53,.014,.53);if(u("light",m,.96,p+.28,1.28,1.28),l(m,p,3,2),c!==3){o("onyx",e*5.14,.46,p+1.4,.77,.95,.77);for(const d of[.13,.855,.926])o("metal",e*5.14,d,p+1.4,.792,.024,.792);O(r,e*5.14,.87,p+1.4,1.86,c)}}t("stone",e*8.3,3,-30,13.15,6,.4),t("oak",e*8.3,3,-29.75,11.6,5.65,.17),u("mural",e*8.3,3.2,-29.62,10.3,4.44);for(const c of[.96,5.44])t("metal",e*8.3,c,-29.597,10.4,.046,.066);for(const c of[-5.17,-2.58,0,2.58,5.17])t("metal",e*8.3+c,3.2,-29.596,.038,4.44,.059);t("onyx",e*3.15,.65,-26,.59,1.3,6),t("metal",e*3.15,1.28,-26,.612,.07,6.025);for(let c=0;c<11;c++)O(r,e*3.15,1.24,-23.28-c*.53,.54+.1*Math.sin(4*c),c)}for(const e of[-1,1]){const c=e*3.32;t("sandstone",c,.47,-15,1.28,.94,5.28),t("onyx",c,1.023,-15,1.18,.225,5.14),t("shadow",c,1.139,-15,1.14,.018,5.12);for(const p of[-1,1]){t("metal",c+p*.575,1.161,-15,.048,.075,5.16),t("metal",c,1.161,-15+p*2.55,1.15,.075,.059);for(let h=0;h<10;h++){const m=-12.777-h*.49,d=.36+.082*Math.cos(.67*h+p);u("jasmine",c+.342*p,1.116+d*.42,m,.6,d,p*1.15)}}t("metal",c,.062,-15,1.315,.12,5.3),l(c,-15,2.75,7.25);for(let p=0;p<8;p++)_e(r,c,1.12,-12.83-p*.62,.74+.13*Math.cos(p*3+e),p*1.35+e);t("sandstone",e*3.8,3,-18.75,1.48,6,1.63);for(const p of[.32,3.88,5.56])t("bronze",e*3.8,p,-18.75,1.5,.018,1.65);ot(r,e*3.8,2.92,-17.92);for(let p=0;p<24;p++)t("oak",e*2.676,.525,-12.53-.214*p,.045,.76,.162);t("metal",e*2.65,.914,-15,.028,.033,5.25),t("shade",e*2.654,.142,-15,.028,.019,5.16),u("light",e*3.8,.023,-17.64,2.3,2.83,0,-Math.PI/2)}t("sandstone",0,3.545,-18.75,6.32,.69,1.5),t("metal",0,3.902,-18.75,6.32,.044,1.55);for(const e of[-1,1])u("light",e*2.65,.025,-15,2.1,7.6,0,-Math.PI/2),t("onyx",e*2.85,.005,-14.93,.13,.009,29.83),t("metal",e*2.73,.005,-14.93,.022,.01,29.83);t("glow",0,3.183,-18.1,6.32,.029,.042),t("oak",0,4.92,-19.57,6.32,2.13,.16),u("diffuser",0,4.92,-19.45,5.86,1.96);for(let e=-18;e<=18;e++)t("bronze",e*.16,4.92,-19.4,.03,2,.078);for(const e of[-1,1])t("metal",e*2.95,4.91,-19.35,.056,2.03,.09),t("oak",e*2.72,4.91,-19.24,.39,2.03,.12),t("metal",e*2.5,4.91,-19.18,.035,2.03,.061),t("metal",e*2.5,3.54,-17.986,.026,.52,.04);for(const e of[3.99,5.76])t("metal",0,e,-19.28,5.03,.043,.042);t("onyx",0,3.969,-18.67,2.86,.119,1.14),t("metal",0,4.044,-18.67,2.77,.038,1.1),o("bronze",0,4.1,-18.67,.9,.096,.9),t("oak",0,3.54,-17.982,4.88,.53,.06);for(const e of[3.27,3.81])t("metal",0,e,-17.94,4.91,.018,.024);r.print("G R A N D    H Y A T T",0,3.55,-17.94,2.64,.365),r.root.add(dt(a));for(let e=0;e<17;e++)if(t("stone",-8,.093*e,-18.1-e*.34,5,.19*(e+1),.36),t("metal",-8,.186*e+.09,-17.92-e*.34,5,.022,.04),!(e%2))for(const c of[-10.3,-8,-5.7])o("bronze",c,.61+.186*e,-18.1-e*.34,.043,1.04,.043);for(const e of[-10.3,-8,-5.7])t("metal",e,2.6,-20.82,.09,.075,6.45,0,.5);t("stone",-8,3.08,-25.05,5,.18,2.85),t("oak",-8,1.5,-25.05,5,3,2.85),t("oak",-10.61,3.065,-26.62,7.32,.34,5.85),t("glow",-10.61,2.86,-23.66,7.33,.066,.09);for(let e=0;e<17;e++){const c=-14+e*.197;o("metal",c,3.77,-23.73,.035,1.2,.035)}t("bronze",-12.39,4.36,-23.73,3.33,.065,.085),t("onyx",-10.69,.44,-18.5,1.06,.88,3.54);for(let e=0;e<5;e++)_e(r,-10.69,.88,-17.24-.63*e,.62+.14*Math.sin(e*4),e*3.44);t("oak",-14.19,3,-17.8,.16,5.71,9.7);for(let e=0;e<42;e++)t("bronze",-14.05,3,-22.4+e*.226,.14,5.5,.043);u("mural",-14.02,3.2,-19.61,6.54,3.68,Math.PI/2);for(const e of[-1,1])Uo(r,e*3.31);t("marble",7,.59,-20.6,5.4,1.17,1.35),t("glow",7,1.15,-20.6,5.45,.05,1.41),t("oak",7,1.24,-20.6,5.6,.13,1.5),t("onyx",7,.1,-20.6,5.44,.2,1.38);for(let e=0;e<35;e++)t("bronze",4.45+e*.15,.65,-19.9,.04,.91,.064);for(const e of[5.7,8.3])o("metal",e,1.46,-20.67,.042,.35,.042),t("iron",e,1.68,-20.64,.61,.38,.05,0,-.15),t("metal",e,1.32,-20.64,.39,.021,.24);o("onyx",7,1.46,-20.38,.36,.35,.36),_e(r,7,1.59,-20.38,.68,.37);for(const e of[-1,1])for(const c of[-5,-11,-25]){t("oak",e*14.23,2.85,c,.14,5.7,5.67),u("mural",e*14.14,2.97,c,4.53,2.67,-e*Math.PI/2);for(const p of[1.63,4.31])t("metal",e*14.11,p,c,.117,.025,4.6);t("glow",e*14.1,4.53,c,.04,.046,4.7)}t("oak",0,4.82,-30,3.7,2.43,.5),t("metal",0,3.55,-29.7,3.65,.085,.33);for(const e of[-1,1])t("oak",e*2.04,2.92,-29.71,.4,5.84,.29),t("metal",e*1.86,2.92,-29.54,.044,5.84,.081),t("metal",e*2.23,2.92,-29.54,.044,5.84,.081),Pe(r,e*2.04,2.34,-29.425,1.35),u("light",e*2.04,2.34,-29.25,1.51,3.65);for(const e of[3.86,4.78])t("metal",0,e,-29.712,3.36,.023,.09);r.print("G U E S T    R O O M S",0,4.29,-29.69,2.76,.46);const f=r.finish();Go(a,f);for(const e of f.children)e.castShadow=!1,(e.material===a.m.bronze||e.material===a.m.shadow)&&e.layers.set(1);const n=new Be;return f.add(n),s.updateMatrixWorld(),s.traverse(e=>{if(!e.isMesh)return;const c=new le(e.geometry,e.material,i.length);i.forEach((p,h)=>c.setMatrixAt(h,p.clone().multiply(e.matrixWorld))),c.layers.set(1),n.add(c)}),{hall:f,seating:n}}function Oo(a){Fo(a);const s=a.group(),{box:r,panel:t,cyl:u}=s;r("oak",0,-.075,-42.5,3.68,.14,25),r("cream",0,3.68,-42.5,3.68,.17,25),r("carpet",0,.001,-42.49,2.67,.009,24.98);for(let f=0;f<6;f++){const n=-32.12-f*4.14;for(const e of[-1,1]){r("wallSilk",e*1.88,1.8,n,.15,3.61,4.14),r("panelWood",e*1.79,1.75,n,.07,3.57,1.87),r("shadow",e*1.73,1.29,n,.08,2.58,1.33),r("panelWood",e*1.68,1.25,n,.06,2.49,1.21);for(const p of[-1,1])r("metal",e*1.68,1.29,n+p*.66,.06,2.58,.024),r("metal",e*1.64,1.25,n+p*.54,.021,2.28,.014);for(const p of[.115,.91,2.385])r("metal",e*1.64,p,n,.021,.014,1.09);r("metal",e*1.64,1.18,n+.5,.05,.34,.132),r("onyx",e*1.602,1.18,n+.5,.041,.3,.112),r("shade",e*1.58,1.291,n+.5,.006,.007,.065),r("metal",e*1.64,1.66,n,.042,.042,.042),r("wainscot",e*1.79,.71,n,.076,.97,4.14);for(const p of[-1,1]){const h=n+1.5*p;for(const m of[.32,1.1])r("bronze",1.742*e,m,h,.023,.018,.91);for(const m of[-.45,.45])r("bronze",1.742*e,.71,h+m,.023,.79,.018)}r("metal",e*1.77,1.21,n,.11,.031,4.14),r("metal",e*1.77,.235,n,.12,.015,4.14),r("onyx",e*1.78,3.47,n,.16,.19,4.14);const c=n-1.47;r("oak",e*1.78,2.12,c,.079,1.26,.83),r("metal",e*1.735,2.12,c,.027,1.21,.79),r("linen",e*1.712,2.12,c,.023,1.16,.74),t("print",e*1.699,2.12,c,.58,.97,-e*Math.PI/2),r("metal",e*1.69,2.83,c,.22,.044,.56),r("shade",e*1.598,2.802,c,.033,.023,.51),r("metal",e*1.565,1.12,n+.44,.12,.047,.31),r("bronze",e*1.77,.117,n,.2,.23,4.16),r("metal",e*1.78,1.85,n+1.46,.15,1.08,.284),r("onyx",e*1.7,1.85,n+1.46,.041,1.023,.222),Pe(s,e*1.61,1.85,n+1.46,.655),t("light",e*1.52,1.86,n+1.46,1.33,2.27,-e*Math.PI/2),r("bronze",e*1.3,.012,n,.045,.009,4.14),r("shade",e*1.646,.08,n,.031,.015,4.14),r("metal",e*1.677,3.36,n,.094,.026,4.14),r("metal",e*1.31,3.43,n,.031,.03,4.14),r("glow",e*1.47,3.41,n,.09,.09,4.15)}r("oak",0,3.54,n,2.77,.2,4.09);for(const e of[-1,1])u("metal",0,3.425,n+e*1.03,.219,.039,.219),u("glow",0,3.4,n+e*1.03,.143,.023,.143),t("light",0,3.381,n+e*1.03,1.4,1.4,0,Math.PI/2)}for(const f of[-1,1]){r("oak",f*1.24,1.8,-55,1.22,3.61,.19);for(let n=0;n<13;n++)r("bronze",f*(.82+n*.076),1.8,-54.884,.029,3.58,.047);r("metal",f*.65,1.35,-54.91,.085,2.7,.22),r("bronze",f*1.26,1.74,-54.76,.21,1.18,.2),Pe(s,f*1.26,1.75,-54.615,.929),t("light",f*1.26,1.7,-54.47,1.24,2.72)}r("oak",0,3.14,-55,1.45,.95,.21),r("metal",0,2.66,-54.87,1.42,.118,.21);const o=s.finish(),{m:l}=a,i=o.children.filter(f=>[l.onyx,l.print,l.linen,l.shade].includes(f.material)||f.geometry.type==="CylinderGeometry"&&[l.metal,l.bronze].includes(f.material));for(const f of o.children)[a.m.oak,a.m.wallSilk,a.m.glow,a.m.carpet].includes(f.material)?f.layers.set(0):f.layers.set(1),f.castShadow=!1,f.material===a.m.wallSilk&&(f.renderOrder=1);return{passage:o,passageDetails:i}}function Vo(a,s){a.material("enamel",{color:1201240,map:a.m.metal.map,roughness:.31,metalness:.28});const r=a.group(),{box:t,print:u,cyl:o,round:l}=r;t("oak",.62,1.3,0,1.24,2.6,.095);for(let f of[.075,1.165])t("metal",f,1.3,.049,.01,2.6,.007);for(let f of[.35,2.24])t("metal",.62,f,.049,1.1,.009,.007);t("metal",.62,1.76,.057,.66,.35,.026),t("enamel",.62,1.76,.071,.63,.32,.018);for(const f of[-.29,.29]){t("metal",.62+f,1.76,.081,.004,.277,.003);for(const n of[-.139,.139])o("metal",.62+f,1.76+n,.083,.017,.01,.017,0,Math.PI/2)}for(const f of[1.621,1.899])t("metal",.62,f,.081,.58,.004,.003);u(s||"Suite",.62,1.76,.083,(s==null?void 0:s.length)>4?.91:1.46,.236);for(const f of[.19,1.3,2.39])o("bronze",.006,f,.054,.032,.164,.032);l("metal",1.075,1.18,.083,.14,.39,.089),l("iron",1.075,1.277,.121,.113,.158,.036),o("metal",1.075,1.094,.165,.059,.103,.059,0,Math.PI/2),l("metal",.995,1.094,.218,.232,.039,.053),o("bronze",1.075,1.255,.139,.062,.004,.062,0,Math.PI/2),o("iron",1.075,1.255,.142,.055,.004,.055,0,Math.PI/2),t("shade",1.075,1.313,.142,.066,.008,.018),o("metal",.62,1.49,.065,.027,.073,.027,0,Math.PI/2),o("iron",.62,1.49,.102,.017,.005,.017,0,Math.PI/2);const i=r.finish();return i.position.set(-.62,0,-55),i}function Ie(a){const s=[],r=new te;a.traverse(o=>{if(!o.isInstancedMesh||!o.frustumCulled||o.count<4||o.instanceColor)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();const l=o.count,i=[],f=new Wt;for(let n=0;n<l;n++){o.getMatrixAt(n,r);const e=o.geometry.boundingBox.clone().applyMatrix4(r);o.layers.isEnabled(0)&&(e.min.y=Math.min(e.min.y,.028-e.max.y)),i.push(e),f.union(e)}o.frustumCulled=!1,o.instanceMatrix.setUsage(Ot),s.push({mesh:o,objects:i,bounds:f,original:o.instanceMatrix.array.slice(),order:Uint32Array.from(i,(n,e)=>e)})});const t=new ft,u=new te;return o=>{t.setFromProjectionMatrix(u.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(const{mesh:l,objects:i,bounds:f,original:n,order:e}of s){if(!l.visible)continue;const c=l.instanceMatrix;let p=0,h=-1,m=-1;if(t.intersectsBox(f)){for(let d=0;d<i.length;d++)if(t.intersectsBox(i[d])){if(e[p]!==d){e[p]=d;for(let g=0;g<16;g++)c.array[p*16+g]=n[d*16+g];h<0&&(h=p),m=p}p++}}l.count=p,h>=0&&(c.addUpdateRange(h*16,(m-h+1)*16),c.needsUpdate=!0)}}}function No(a){const s=[],r=[],t=[],u=[],{sin:o,cos:l,PI:i}=Math,f=i*2,n=0,e=1,c=2,p=3,h=4;function m(z,S,A,w,C=0,P=0){s.push(z,S*.82,A),r.push(w,C,P)}function d(z,S,A,w=t){w.push(z,S,z+A,S,S+A,z+A)}function g(z,S,A,w,C){for(let P=0;P<C.length;P++){const[_,M]=C[P],x=s.length/3;for(let T=0;T<w;T++){const B=f*T/w;if(m(z+M*l(B),-_,S+M*o(B),A,T/w,P),P){const I=x-w+T;d(I,x-w+(T+1)%w,w),M>.15&&T%4===0&&d(I,x-w+(T+4)%w,w,u)}}}}function v(z,S,A,w,C){g(z,S,n,4,[[A,.006],[w-.185,.006],[w-.16,C*.58]]),g(z,S,h,6,[[w-.17,.01],[w-.08,C],[w,.004]])}for(const[z,[S,A,w]]of[[19,1.61,.42],[15,1.24,.8],[11,.88,1.17],[8,.55,1.47]].entries()){g(0,0,n,48,[[.008,A+.038],[.075,A+.038],[.092,A+.02],[.092,A-.036],[.008,A-.036]]);for(let C=0;C<S;C++){const P=f*C/S+z*.59,_=[e,p,c,p,n][(C+2*z)%5],M=w+.085*o(3*P),x=A*l(P),T=A*o(P);g(x,T,n,4,[[.08,.006],[M-.043,.006],[M,.04],[M+.039,.022]]);for(let I=0;I<=9;I++){const L=I/9,H=o(i*L),V=P+.46*L;for(let oe=0;oe<=6;oe++){const ae=oe/3-1,j=ae*(.009+.225*H**.74),X=A-.34*L**1.8+.122*(1-ae*ae)*H,Z=-M-.021-.89*L+.24*L*L+.34*j,ne=s.length/3;m(X*l(V)-j*o(V),Z,X*o(V)+j*l(V),_,ae,L),I&&oe&&d(ne-8,ne-7,7),I&&oe&&I%3===0&&oe%3===0&&d(ne-24,ne-21,21,u)}}const B=P+i/S;v(A*l(B),A*o(B),.08,M+.66+.19*l(4*B),.048)}}for(const[z,S,A]of[[32,1.819,.82],[18,.41,2.14]]){g(0,0,n,64,[[0,S+.034],[.104,S+.034],[.104,S-.034],[0,S-.034]]),g(0,0,p,64,[[.041,S+.037],[.07,S+.037]]);for(let w=0;w<z;w++){const C=f*w/z;v(S*l(C),S*o(C),.1,A+.176*l(4*C),.054)}}g(0,0,p,24,[[.05,.23],[1.69,.34],[1.97,.27],[2.22,.07]]);for(let z=0;z<3;z++){const S=.335-z*.073,A=1.871+z*.137;g(0,0,n,24,[[A,S],[A+.039,S],[A+.066,S-.074]])}v(0,0,2.1,2.48,.11);const y=new Se;y.setIndex(t),y.setAttribute("position",new ke(s,3)),y.setAttribute("finish",new ke(r,3)),y.computeVertexNormals();const b=new $({side:ce,vertexShader:`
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
      }`});a.owned.push(y,b);const k=new ie(y,b);k.position.set(0,5.83,-7.87),k.layers.set(1);const R=new Se;R.setIndex(u);for(const[z,S]of Object.entries(y.attributes))R.setAttribute(z,S);const G=new ie(R,b);return G.layers.set(2),k.add(G),a.owned.push(R),k}const Ho=U.lazy(()=>(se.preload("/assets/arrival/packed/salon.glb"),Ge.preload(Fe,"/assets/arrival/city.webp"),Kt.preload(["diff","nor_gl","arm"].map(a=>"/assets/hotel/oak-"+a+".jpg")),se.preload("/assets/hotel/furniture.glb"),Pt(()=>import("./Suite-DC9AGQXg.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])))),ht=["daybreak","district","court-day","wings","crowns","flats","cloudbank","cloud","treetops","roofscape","interiors","ficus","frangipani","bloom","grass",...oo];var at;const pe=((at=navigator.connection)==null?void 0:at.saveData)||(navigator.deviceMemory||8)<=4||matchMedia("(max-width: 820px), (pointer: coarse) and (max-width: 1100px)").matches,qo=new Set(["calacatta","grove","runner","cloud","cloudbank","court-day","district","wings","crowns","flats","heliconia","interiors","jasmine","orchid","outlook","palm","rain","treetops"]),gt=ht.map(a=>"/assets/arrival/"+(pe&&qo.has(a)?"compact/":"")+a+".webp"),vt=pe?"/assets/arrival/compact/sunrise.hdr":"/assets/hotel/sunrise.hdr",we=["oasis","court-lantern","lounge"].map(a=>"/assets/arrival/packed/"+a+".glb");class Xo extends U.Component{constructor(){super(...arguments);Xe(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(){this.props.onFallback()}render(){return this.state.failed?null:this.props.children}}function Yo({motion:a,plan:s,view:r,number:t,active:u,pins:o,pinLayer:l,onReady:i,setDpr:f}){const n=Ge(Fe,gt),e=U.useMemo(()=>Object.fromEntries(ht.map((M,x)=>[M,n[x]])),[n]),{scene:c}=se(we[0]),{scene:p}=se(we[1]),{scene:h}=se(we[2]),{invalidate:m,advance:d,gl:g,scene:v,camera:y,size:b}=Ht(),k=U.useRef({}),[R,G]=U.useState(()=>!!s&&a.p>=.61);U.useLayoutEffect(()=>{const M=g.domElement.closest(".mh-stage").offsetLeft,x=k.current;x.rail=M,x.cameraPath=Xt(Yt(b.width,b.height,M),r||void 0),x.cameraPose=[],m()},[g,b.width,b.height,r,m]);const z=U.useMemo(()=>{const M=Ke(e,!0),x=Ro(M,p,c);_o(M,e,[x.facade,x.woods,x.portico,x.garden]);const T=Wo(M,h),{passage:B,passageDetails:I}=Oo(M);return{...x,kit:M,...T,passage:B,passageDetails:I,canopy:No(M),viewPortico:Ie(x.portico),viewHall:Ie(T.hall),viewPassage:Ie(B)}},[e,p,c,h]),S=U.useMemo(()=>{const M=Ke(e),x=Vo(M,t),T=x.children.filter(B=>B.material!==M.m.oak);return{kit:M,mesh:x,details:T}},[e,t]);U.useEffect(()=>()=>z.kit.dispose(),[z]),U.useEffect(()=>()=>S.kit.dispose(),[S]);const A=U.useRef(),w=U.useRef(),C=U.useRef(),P=U.useRef(),_=U.useMemo(()=>so(pe),[]);return U.useEffect(()=>()=>{_.geometry.dispose(),_.dispose()},[_]),U.useLayoutEffect(()=>{if(a.p>=.032||!g.extensions.has("KHR_parallel_shader_compile"))return;const M=k.current;let x;return M.compiling=!0,x=requestAnimationFrame(()=>{g.compile(v,y);const T=performance.now();function B(){if(performance.now()-T<6e3&&g.info.programs.some(I=>I.isReady&&!I.isReady())){x=requestAnimationFrame(B);return}M.compiling=!1,m()}B()}),()=>{cancelAnimationFrame(x),M.compiling=!1}},[g,v,y,a,m]),U.useLayoutEffect(()=>{a.invalidate=m,a.draw=()=>d(performance.now(),!1),y.rotation.order="YXZ",y.layers.enable(1),A.current.shadow.camera.layers.enable(1);const{width:M,height:x}=b,T=Jt(M,x,window.devicePixelRatio||1,pe,Math.min(g.capabilities.maxTextureSize,g.getContext().getParameter(g.getContext().MAX_RENDERBUFFER_SIZE)));return Object.assign(k.current,{budget:T,roomBudget:Qt(M,x,T),level:1,pressure:0,steady:0,busy:!1,constrained:!1}),f(T[0]),m(),()=>{cancelAnimationFrame(k.current.readyFrame),k.current.readyFrame=0,delete a.draw,delete a.invalidate,clearTimeout(k.current.id)}},[a,d,m,b.width,b.height,f]),ct(()=>{var qe;const M=performance.now(),x=k.current,T=M-x.last;x.last=M;const B=a.look||0,I=x.yaw||0,L=a.reduced?1:-Math.expm1(-Math.min(T||16,45)/(B?48:100)),H=Math.abs(I-B)<5e-4?B:I+(B-I)*L;x.yaw=H;let V=H!==B;const oe=a.reduced?1:-Math.expm1(-Math.min(T||16,48)/32);if(a.p===1)for(const F of["orbit","tilt"]){const W=a[F+"Goal"]??a[F],J=W-a[F];Math.abs(J)<35e-5?a[F]=W:(a[F]+=J*oe,V=!0)}x.settling=V,V&&m();const ae=x.pose!==void 0&&(x.pose!==a.p||H!==I||x.orbit!==a.orbit||x.tilt!==a.tilt);if(x.pose=a.p,x.orbit=a.orbit,x.tilt=a.tilt,ae){const F=x.level;x.busy&&eo(x,M-x.lastMove,a.interval),x.lastMove=M;const W=a.p>=.86?x.roomBudget:x.budget;(!x.busy||x.level!==F||W!==x.motionBudget)&&f(W[x.level]),x.motionBudget=W,x.busy||(x.busy=!0,x.id=setTimeout(function J(){const re=320-(performance.now()-x.lastMove);if(re>0||a.scrolling||x.settling){x.id=setTimeout(J,Math.max(48,re));return}x.busy=!1,x.pressure=0,f(x.budget[0]),m()},320))}const j=a.p,X=D(.395,.48,j),Z=D(.91,.956,j);(qe=v.background)!=null&&qe.isColor&&v.background.setRGB(.79-.782*Z,.76-.738*Z,.68-.643*Z),s&&!R&&j>=.61&&G(!0);const ne=.73+.08*D(.16,.36,j);z.dusk.value=ne;const Le=x.compiling&&j<.032,K=!Le&&!x.shadow&&j<.032;_.material.uniforms.strength.value=D(.305,.344,j)*(1-D(.586,.64,j)),_.visible=K||_.material.uniforms.strength.value>0,_.userData.constrained=x.busy&&!K&&(x.constrained||x.level>=2||a.interval<10);const de=x.rail*(j>=Ae?1:D(.146,Ae,j));x.railOffset=de;const me=Math.max(0,Math.floor(de)-2);g.setScissorTest(me>0),me&&g.setScissor(me,0,b.width-me,b.height);const fe=x.cameraPath(j,a.orbit,a.tilt,x.cameraPose);y.position.fromArray(fe),y.lookAt(fe[3],fe[4],fe[5]);const We=(r==null?void 0:r.key)==="washroom",yt=.26+.46*D(.4,.49,j)+(We?1.51:.53)*D(.858,.894,j),xt=1-D(.765,.818,j)+D(.844,.885,j),Oe=H*yt*xt*D(.16,Ae,j)*(1-D(.91,.934,j));y.rotation.y+=Oe,We&&(y.rotation.x-=.35*D(1.54,2.22,-Oe)),y.fov=fe[6],y.near=.035+.78*(1-D(.26,.4,j));const he=b.width-de,Re=D(.762,.82,j)*(1-D(.82,.873,j));let Ve=0,Ne=0;if(Re>0)if(b.width>800){const F=.45*he-Math.min(370,.42*he);Ve=ze.clamp(.2*b.height-F,0,he*.21)}else Ne=b.height*(.17+.11*(1-D(620,820,b.height)));const He=(s==null?void 0:s.ensuite)&&b.width<=670&&b.height>580?D(.94,1,j):0,bt=b.height<710?47:62,wt=s!=null&&s.ensuite&&b.height<=580?D(.94,1,j):0;y.zoom=1-He*.16*(1-D(620,812,b.height))-.068*wt,y.setViewOffset(he,b.height,Ve*Re-de,Ne*Re-He*bt,b.width,b.height),v.fog.near=115,v.fog.far=870,v.fog.color.setRGB(.31,.38,.5);const ge=!K&&j<.032;if(z.woods.visible=!ge&&y.position.z>39,z.facade.visible=!ge&&y.position.z>8.5,z.portico.visible=!ge&&j<.47,z.garden.visible=!ge&&j<.391,z.upper.visible=y.position.y>26,z.rear.visible=y.position.y>25.6,z.portico.visible&&(z.lanterns.update(y,g.domElement.height),K||z.viewPortico(y)),z.slides.forEach((F,W)=>{F.visible=z.portico.visible,F.position.x=(W?1:-1)*(1+2.04*D(.401,.456,j))}),z.hall.visible=K||j>.296&&j<.658,z.canopy.visible=K||j>.305&&j<.521,z.passage.visible=K||j>.296&&j<.922,S.mesh.visible=z.passage.visible,z.seating.visible=K||j>.361,!K&&z.passage.visible){z.portico.visible||y.updateMatrixWorld(),z.hall.visible&&z.viewHall(y);const F=y.position.z;for(const W of z.passageDetails)W.visible=F<-10;for(const W of S.details)W.visible=F<-29;z.viewPassage(y)}const Mt=(s==null?void 0:s.key)==="compact"?D(.888,.906,j):0;if(S.mesh.rotation.y=s?1.53*D(.823,.864,j)*(1-Mt):0,Le)return;x.readyFrame||(x.readyFrame=requestAnimationFrame(()=>i(!0)));const ve=j<.34?"court":j<.44?"canopy":y.position.y<((s==null?void 0:s.height)||3)-.22?"inside":j<.976?"lift":"cutaway";if(x.shadow!==ve||x.shadowPlan!==r){const F=j<.44,W=ve==="court"?115:13,J=A.current,re=J.target;re.position.set(0,0,ve==="court"?-42:F?5:-59),re.updateMatrixWorld(),J.position.copy(re.position).add(F?new N(-116,99,59):new N(36,57,-24)),Object.assign(J.shadow.camera,{left:-W,right:W,top:W,bottom:-W}),J.shadow.camera.updateProjectionMatrix(),g.shadowMap.autoUpdate=!1,g.shadowMap.needsUpdate=!0,x.shadow=ve,x.shadowPlan=r}const ye=D(.18,.39,j)*(1-X);w.current.color.setRGB(.77+.23*X,.92-.12*ye,1-.17*X),A.current.color.setRGB(1,.83,.72-.069*X);const Ce=D(.83,.89,j);w.current.intensity=.94-.3*ye-X*.29+Z*.16,w.current.color.b+=.17*Ce;const zt=1-D(.4,.439,j)+D(.441,.494,j);if(A.current.intensity=zt*(2.04-1.19*ye-X*1.68+Z*.88),j>=.62){if(s!=null&&s.ensuite&&j>=.89){const F=s.ensuite,W=Math.sign(F.cx-F.partitionX)||1;P.current.position.set(F.cx+W*.225,2.47,-55+F.front-1.13),P.current.intensity=4.7*D(.89,.901,j)*(1-.65*Z)}else P.current.position.set(0,2.9,-53.8),P.current.intensity=7*(1-Ce);C.current.position.set((r==null?void 0:r.cx)??0,2.62,((r==null?void 0:r.cz)??0)-55),C.current.intensity=5.7*Ce}else{const F=1-D(.57,.62,j);C.current.position.set(0,4.9,-14.6),C.current.intensity=33*F,P.current.position.set(0,4.25,-24),P.current.intensity=39*F}v.environmentIntensity=.54-.21*ye-X*.23+Z*.22,g.toneMappingExposure=.86+X*.21,g.domElement.dataset.progress=j.toFixed(6)},-1),E.jsxs(E.Fragment,{children:[E.jsx("color",{attach:"background",args:["#e6e2d7"]}),E.jsx("fog",{attach:"fog",args:["#ced4c6",79,344]}),E.jsx(fo,{motion:a,timing:k,maps:e}),E.jsx(Zt,{files:vt}),E.jsx("hemisphereLight",{ref:w,color:"#fff6eb",groundColor:"#af896f"}),E.jsx("directionalLight",{ref:A,position:[40,60,25],color:"#ffebd0",castShadow:!0,"shadow-mapSize":pe?[1024,1024]:[2048,2048],"shadow-camera-far":340,"shadow-normalBias":.026,"shadow-bias":-35e-5}),E.jsx("primitive",{object:_}),E.jsx("primitive",{object:z.canopy}),E.jsx("pointLight",{ref:C,color:"#ffebd1",distance:15}),E.jsx("pointLight",{ref:P,color:"#ffdeac",distance:14}),[z.woods,z.facade,z.portico,z.garden,...z.slides,z.hall,z.passage,S.mesh].map(M=>E.jsx("primitive",{object:M},M.uuid)),s&&R&&E.jsx(U.Suspense,{fallback:null,children:E.jsx(Ho,{maps:e,plan:s,view:r,motion:a,active:u&&o,pinLayer:l})})]})}function $o(a){const s=U.useRef(null),r=U.useRef(null),[t,u]=U.useState(1);return E.jsx(Xo,{onFallback:a.onFallback,children:E.jsxs("div",{className:a.canLook?"mh-canvas mh-can-look":"mh-canvas",onPointerDown:o=>{!o.isPrimary||o.button!==0||o.target.tagName!=="CANVAS"||(s.current={room:a.active,id:o.pointerId,x:o.clientX,y:o.clientY,orbit:a.motion.orbit,tilt:a.motion.tilt},o.currentTarget.setPointerCapture(o.pointerId))},onPointerMove:o=>{var n,e,c,p;const l=s.current;if(!l||l.id!==o.pointerId||l.room!==a.active)return;if(!a.active){const h=o.clientX-l.x;a.motion.look=ze.clamp(h/Math.min(window.innerWidth*.4,450),-1,1),(e=(n=a.motion).invalidate)==null||e.call(n);return}const i=l.orbit-(o.clientX-l.x)*.009,f=o.pointerType==="touch"?l.tilt:ze.clamp(l.tilt+(o.clientY-l.y)*.003,-.32,.41);a.motion.orbitGoal=i,a.motion.tiltGoal=f,(p=(c=a.motion).invalidate)==null||p.call(c)},onLostPointerCapture:()=>{var o,l;s.current=null,a.motion.look=0,(l=(o=a.motion).invalidate)==null||l.call(o)},children:[E.jsx(Vt,{style:{pointerEvents:a.canLook||a.active?"auto":"none"},shadows:"soft",frameloop:"demand",resize:{scroll:!1},dpr:t,gl:{antialias:!1,powerPreference:"high-performance",toneMapping:Nt},onCreated:({gl:o})=>{o.domElement.addEventListener("webglcontextlost",a.onFallback,{once:!0}),Ge.preload(Fe,gt),$t.preload({files:vt});for(const l of we)se.preload(l)},camera:{position:[0,50,110],near:.035,far:860},children:E.jsx(U.Suspense,{fallback:null,children:E.jsx(Yo,{...a,pinLayer:r,setDpr:u})})}),a.active&&a.pins&&a.plan&&E.jsx(qt,{layer:r,items:a.view.items,report:a.report})]})})}const na=Object.freeze(Object.defineProperty({__proto__:null,default:$o},Symbol.toStringTag,{value:"Module"}));export{je as R,na as S,O as g,Q as p,Ke as s,ao as w};
