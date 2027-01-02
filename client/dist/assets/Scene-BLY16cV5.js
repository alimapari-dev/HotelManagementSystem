const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Suite-DtHDNLyS.js","assets/react-vendor-B5IvzvHR.js","assets/GuestPanel-CqKnNivq.js","assets/three-vendor-D4TyngPE.js","assets/index-CN8nBStt.js","assets/index-DHYYuz_P.css","assets/useRoomSocket-CEHH5TND.js","assets/api-zQaRF4Rz.js","assets/HotelBrand-B3zMJ123.js","assets/HotelBrand-Dvmrlq4E.css","assets/menu-BEL28GNV.js","assets/DemoPanelsDialog-UNorh_kZ.js","assets/wrench-U8w3yHta.js","assets/DemoPanelsDialog-rmFOnnAi.css","assets/ownerModelPalette-CiUnQYOV.js","assets/plus-Cr6qdYBU.js","assets/box-uKh1MgzZ.js","assets/chevron-right-1vsZN5UU.js","assets/key-round-BeCwCtoz.js","assets/GuestPanel-V8vRU439.css","assets/roomAssets-ClFX9bUq.js","assets/earcut-DvxMIieZ.js"])))=>i.map(i=>d[i]);
var yt=Object.defineProperty;var xt=(a,r,n)=>r in a?yt(a,r,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[r]=n;var Ne=(a,r,n)=>xt(a,typeof r!="symbol"?r+"":r,n);import{j as ee,k as bt,n as wt,S as Qe,o as Mt,p as zt,G as Ie,q as De,r as St,t as Be,v as kt,P as be,I as ne,N as Pt,R as et,D as re,A as tt,w as jt,L as Ct,x as K,c as ot,a as we,y as te,F as at,z as Rt,V as Fe,J as _t,B as _e,K as Me,Q as ce,T as qe,U as It,W as Dt,X as Bt,Y as Xe,Z as Ft,$ as Lt,a0 as Tt,C as At,a1 as Gt,a2 as Le,a3 as Te,a4 as Et,g as ae,u as Ot,E as Wt,b as Ut,_ as Vt}from"./three-vendor-D4TyngPE.js";import{b as A,j as T}from"./react-vendor-B5IvzvHR.js";import{e as L,R as Nt,c as qt,l as Xt,S as Pe}from"./GuestPanel-CqKnNivq.js";function Yt(a,r,n,t,l){const o=a*r,c=Math.min(l/a,l/r),i=e=>Math.min(c,Math.sqrt(e/o)),f=Math.min(i(t?32e5:7680*4320),Math.min(2.25,Math.max(n,Math.min(1.5,i(33e5))))),s=Math.min(f,Math.max(n,1),i(t?75e4:148e4));return[f,s,Math.min(s*.85,i(t?52e4:108e4)),Math.min(s*.68,i(t?34e4:68e4))]}function $t(a,r,n){const t=a*r,l=[1/0,64e4,43e4,28e4];return n.map((o,c)=>Math.min(o,Math.sqrt(l[c]/t)))}function Ht(a,r,n){if(r<1||r>250)return;const t=r/Math.max(1,n||1e3/60),l=t>1.45,o=l?Math.min(4,Math.round(t)):-.5;a.pressure=Math.min(8,Math.max(0,a.pressure+o)),a.steady=l?0:a.steady+1,a.pressure>=8&&a.level<3?(a.level++,a.pressure=0):a.pressure>=8&&a.level===3?a.constrained=!0:a.steady>=75&&a.steady*(n||1e3/60)>=650&&a.level>1&&(a.constrained=!1,a.level--,a.steady=0)}function Zt(a,r,n,t,l){return!l||!a||r-a.time>=48?!0:Math.abs(n-a.z)>.42||Math.abs(t-a.yaw)>.024}const nt=["palm","rain","heliconia","jasmine","orchid"],Kt=["travertine","walnut","brass","nero","rug","grove","calacatta","runner","marble","outlook",...nt];function Z(a,r,n,t){const l=document.createElement("canvas");l.width=a,l.height=r,n(l.getContext("2d",t),a,r);const o=new zt(l);return o.colorSpace=Qe,o.anisotropy=4,o}function Jt(a){const r=Z(256,256,(n,t,l)=>{n.fillStyle="#ebdfcf",n.fillRect(0,0,t,l);for(let o=0;o<t;o+=2)n.fillStyle="rgba(80,59,43,"+(.16+.11*Math.sin(o*1.76))+")",n.fillRect(o,0,1,l),n.fillRect(0,o,t,1);n.fillStyle="#fff9ed66";for(let o=0;o<l;o+=4)for(let c=o%8/2;c<t;c+=4)n.fillRect(c,o,2,1)});return r.colorSpace=Pt,r.wrapS=r.wrapT=et,r.repeat.set(4,4),a.owned.push(r),r}function Ye(a,r=!1){const n={},t=[],l={},o=[],c=(u,h,m=!1)=>n[u]=m?new bt(h):new wt(h),i=(u,h=1)=>{const m=a[u].clone();return m.colorSpace=Qe,m.wrapS=m.wrapT=Mt,m.repeat.set(h,h),m.anisotropy=4,m.needsUpdate=!0,t.push(m),m},f={cream:15917514,linen:16774889,fog:14803160,black:2039323,bronze:7557940,iron:3291193,ivory:16776173,shadow:2759958,coffee:5056281,clay:9915199,velvet:7749169,sand:12296323,green:3760711,moss:6320440,leaf:2442537,fern:7635772,pewter:4279377,ochre:12883809,sea:1397326,roof:11446171};for(const[u,h]of Object.entries(f))c(u,{color:h,roughness:.74});const s=(u,h,m,g=16777215,x=1,b=0)=>c(u,{color:g,map:i(h,x),roughness:m,metalness:b});s("stone","travertine",.48),s("oak","walnut",.43,16771543),s("teak","walnut",.58,16774377,3),s("metal","brass",.28,16768923,1,.68),s("onyx","nero",.3),s("rug","rug",.98),s("mural","grove",.65),s("marble","marble",.28),c("street",{map:i("travertine",16),roughness:.58,color:7961721}),s("paving","travertine",.36,14604235,8);const e=Z(256,256,(u,h,m)=>{const g=u.createRadialGradient(h/2,m/2,76,h/2,m/2,128);g.addColorStop(0,"#203813"),g.addColorStop(1,"#26391600"),u.fillStyle=g,u.fillRect(0,0,h,m)});t.push(e),c("grounds",{map:e,transparent:!0,depthWrite:!1},!0),r&&s("polished","calacatta",.24,13287858),c("glass",{color:10137014,metalness:.69,roughness:.15,envMapIntensity:1.1}),c("smoke",{color:4413537,metalness:.6,roughness:.23}),c("water",{color:5609102,metalness:.42,roughness:.14}),c("clear",{color:9679549,transparent:!0,opacity:.25,depthWrite:!1,metalness:.5,roughness:.07,side:re,forceSinglePass:!0}),c("glow",{color:new ee(3.9,2.05,.79)},!0),c("shade",{color:16768932},!0),c("window",{color:14065506},!0),c("city",{map:i(a.city?"city":"outlook"),fog:!1,toneMapped:!1},!0);for(const u of["glass","smoke","water"])n[u].onBeforeCompile=h=>{h.uniforms.uLandscape={value:n.city.map},h.fragmentShader=`uniform sampler2D uLandscape;
`+h.fragmentShader.replace("#include <opaque_fragment>",`vec3 ray = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
         vec2 gardenUV = vec2(0.5 + 0.31 * atan(ray.x, ray.z), 0.54 + 0.68 * ray.y);
         vec3 garden = texture2D(uLandscape, gardenUV).rgb;
         outgoingLight = outgoingLight * vec3(.38, .58, .76) + garden * vec3(.22, .38, .58);
         #include <opaque_fragment>`)};for(const u of nt)c(u,{map:i(u),alphaTest:.42,side:re,toneMapped:!1},!0);const p=Z(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#fff"),h.addColorStop(.36,"#ffffff8f"),h.addColorStop(1,"#ffffff00"),u.fillStyle=h,u.fillRect(0,0,128,128)});t.push(p),c("ao",{color:1903879,transparent:!0,map:p,depthWrite:!1,opacity:.78},!0),c("light",{color:16759126,transparent:!0,map:p,depthWrite:!1,opacity:.43,blending:tt},!0);function d({distant:u=!1}={}){const h=new Ie,m=new Map,g=new De;o.push(h);function x(M,C,R,B,P,G,z,y,F=0,I=0,U=0){const q=M+":"+C;m.has(q)||m.set(q,{geo:M,id:C,items:[]}),g.position.set(R,B,P),g.rotation.set(I,F,U,"YXZ"),g.scale.set(G,z,y),g.updateMatrix(),m.get(q).items.push(g.matrix.clone())}const b=(...M)=>x("box",...M),k=(...M)=>x("tube",...M),_=(M,C,R,B,P,G,z=0,y=0)=>x("panel",M,C,R,B,P,G,1,z,y),O=(...M)=>x("round",...M),D=(M,C,R,B,P=.012)=>_("ao",M,P,C,R,B,0,-Math.PI/2),j=(M,C,R,B,P,G,z=0)=>{const y="text"+M;if(!n[y]){const F=Z(1024,192,(I,U,q)=>{I.textAlign="center",I.textBaseline="middle",I.font="136px Georgia",I.fillStyle="#ffdf9b",I.fillText(M,U/2,q*.52,U-20)});t.push(F),c(y,{map:F,transparent:!0,depthWrite:!1},!0)}_(y,C,R,B,P,G,z)};function w(){for(const{id:M,geo:C,items:R}of m.values()){l[C]||(l[C]=C==="box"?new St:C==="tube"?new Be(.5,.5,1,r?14:28):C==="round"?new kt(1,1,1,r?1:2,.12):new be);const B=r&&!u&&C==="panel"&&["rain","palm","frangipani","ficus"].includes(M);B&&!l.branches&&(l.branches=new be(1,1,4,4));const P=new ne(B?l.branches:l[C],n[M],R.length);if(P.material.alphaTest&&(P.renderOrder=2,r&&R.sort((z,y)=>y.elements[14]-z.elements[14])),(M==="drive"||M==="polished")&&(P.renderOrder=-2),(M==="turf"||M==="outfield"||M==="treeCover")&&(P.renderOrder=1),M==="grounds"&&(P.renderOrder=-1),["rain","palm","jasmine","grass","frangipani","bloom","grounds","ao","heliconia","orchid","slate","awning","stoneBand","velvet","clay","metal","pewter","poolLight","drive","polished","light","clear","foyerGlass","iron","carpet","panelWood","wallSilk","wainscot"].includes(M)&&P.layers.set(1),R.forEach((z,y)=>P.setMatrixAt(y,z)),P.matrixAutoUpdate=!1,["rain","palm","jasmine","ficus","grass","frangipani","bloom"].includes(M)){const z=new ee;R.forEach(({elements:y},F)=>{const I=.5+.5*Math.sin(y[12]*3.7+y[14]);["rain","palm"].includes(M)?z.setRGB(.21+.33*I,.32+.26*I,.53+.28*I):z.setRGB(.32+.35*I,.38+.26*I,.55+.33*I),P.setColorAt(F,z)})}const G=!n[M].transparent&&!n[M].isMeshBasicMaterial;P.castShadow=G&&!r,P.receiveShadow=G,h.add(P)}return m.clear(),h}return{box:b,cyl:k,panel:_,round:O,foot:D,print:j,finish:w,root:h}}function v(){for(const u of o)u.traverse(h=>{h.isInstancedMesh&&h.dispose()});for(const u of[...t,...Object.values(n),...Object.values(l)])u.dispose()}return{group:d,dispose:v,m:n,material:c,atlas:i,owned:t}}function V(a,r,n,t,l,o=0){const c=l<1?"jasmine":l<3?"heliconia":o%3?"rain":"palm",i=l*(c==="rain"?1.27:c==="palm"?.85:1);if(c==="palm"||c==="rain"){const f=1+.17*Math.cos(r*3.61+t);a.panel(c,r,n+l*.485,t,i*f,l);return}a.foot(r,t,i*1.45,i*.98,n+.012);for(const f of[0,Math.PI/2])a.panel(c,r,n+l*.485,t,i,l,f+Math.sin(o*2)*.23)}function Qt(a,r){const t=r/8;let l=53;const o=()=>(l=l*16807%2147483647)/2147483647;a.fillStyle="#20212b",a.fillRect(0,0,r,r);for(let i=0;i<8;i++)for(let f=0;f<8;f++){const s=66+16*o();a.fillStyle=`rgb(${s},${s-4},${s+1})`,a.fillRect(i*t+1,f*t+1,t-2,t-2)}for(const i of[.5,1])a.strokeStyle=i===1?"#605956":"#706666",a.lineWidth=t*(i===1?.28:.027),a.strokeRect(i*t,i*t,r-2*i*t,r-2*i*t);const c=a.getImageData(0,0,r,r);for(let i=0;i<c.data.length;i+=4){const f=(o()-.5)*20;for(let s=0;s<3;s++)c.data[i+s]+=f}a.putImageData(c,0,0)}function eo(a,r){const{material:n,atlas:t,owned:l,m:o}=a,c={value:0},i=Z(768,768,Qt);i.wrapS=i.wrapT=et,i.repeat.set(16,8),l.push(i),n("drive",{map:i,roughness:.36,metalness:.16}),o.foyerGlass=new K({uniforms:{sky:{value:o.city.map},trees:{value:r}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n("foliage",{color:4874804,map:t("travertine",9),roughness:.9}),n("alloy",{color:10920864,metalness:.29,roughness:.49}),n("limestone",{map:t("travertine",2),color:12628636,roughness:.68}),n("stoneBand",{color:6051937,roughness:.6}),n("slate",{color:3421504,roughness:.45,metalness:.4}),n("lamp",{color:new ee(5.4,2.1,.54)},!0),n("poolLight",{color:16750891,transparent:!0,opacity:.76,map:o.ao.map,depthWrite:!1,blending:tt},!0),n("verdigris",{color:5346695,map:t("brass",2),roughness:.36,metalness:.48}),n("sandstone",{color:11573379,map:t("travertine"),roughness:.58});const f=Z(1024,32,(e,p,d)=>{e.fillStyle="#47352b",e.fillRect(0,0,p,d);for(let v=0;v<p;v+=16)e.fillStyle="#271912",e.fillRect(v,0,4,d),e.fillStyle="#735a3d",e.fillRect(v+4,0,2,d)});l.push(f),n("darkBronze",{map:f,roughness:.47,metalness:.4});for(const e of["hotelStone","fascia"])n(e,{color:e==="hotelStone"?12168083:9734781,map:t("travertine",4),roughness:.69});n("grille",{color:5719356,map:f,roughness:.68}),n("parapet",{color:12565685,roughness:.74}),n("rooftop",{map:t("roofscape"),color:13224914,roughness:.85});const s=t("roofscape");s.repeat.set(.59,.94),s.offset.set(.39,.04),n("roofSurface",{map:s,color:13224914,roughness:.87}),n("terrace",{color:7829632,map:t("travertine",4),roughness:.82}),n("roofGlass",{color:4411996,metalness:.54,roughness:.33}),n("awning",{color:5793635,metalness:.38,roughness:.16,transparent:!0,opacity:.49,depthWrite:!1,side:re});for(const e of["ficus","frangipani","bloom","grass","rain","palm"]){const p=o[e]??n(e,{map:t(e),alphaTest:.42,side:re},!0);p.map.anisotropy=1,p.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <project_vertex>",`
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
      `)}}return o.guestGlass=new K({uniforms:{dusk:c,curtains:{value:t("interiors")},canopy:{value:r},day:{value:o.city.map}},vertexShader:`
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
      }`,toneMapped:!1}),c}function to(a){const r=new jt(new be(66,60),{textureWidth:a?256:512,textureHeight:a?256:320,multisample:0,clipBias:.003,color:8684416});r.position.set(0,.014,0),r.camera.layers.enable(2),r.rotation.x=-Math.PI/2;const n=r.getRenderTarget();n.texture.generateMipmaps=!0,n.texture.minFilter=Ct;const t=r.material,l=r.onBeforeRender;let o=null;return r.onBeforeRender=function(c,i,f,...s){const e=performance.now(),p=f.position.z,d=f.rotation.y;Zt(o,e,p,d,this.userData.constrained)&&(l.call(this,c,i,f,...s),o={time:e,z:p,yaw:d})},t.transparent=!0,t.depthWrite=!1,t.uniforms.strength={value:0},t.vertexShader=`varying vec2 paving;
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
    `),r}const $e=`
  varying vec2 screen;
  void main() {
    screen = vec2(uv.x, 1.0 - uv.y);
    gl_Position = vec4(position.xy, 0.999999, 1.0);
  }
`,rt=`
  varying vec2 screen;
  uniform float progress, aspect;
  vec2 cover(float ratio) {
    return min(vec2(1.), vec2(aspect / ratio, ratio / aspect));
  }
  vec4 photo(sampler2D t, vec2 uv) {
    return texture2D(t, vec2(uv.x, 1. - uv.y));
  }
`,oo=rt+`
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
`,ao=rt+`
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
`;function no(a,r,n){const t=.25+1.04*L(.225,.94,n/.154);if(t>=.6)return;const l=Math.max(0,.5-t/.86)*r.width,o=Math.max(0,.405-t)*r.height;a.setScissor(l,o,r.width-2*l,Math.min(1,.405+t)*r.height-o),a.setScissorTest(!0)}function ro({motion:a,timing:r,maps:n}){const{daybreak:t,cloudbank:l,cloud:o,district:c}=n,i=A.useRef(),f=A.useRef(),s=A.useMemo(()=>({progress:{value:0},aspect:{value:1},centre:{value:.5},city:{value:c},lens:{value:1},pitch:{value:0},yaw:{value:0},altitude:{value:0},daybreak:{value:t},cloudbank:{value:l},cloud:{value:o}}),[t,l,o,c]);return ot(({size:e,camera:p,gl:d})=>{const v=a.p;if(i.current.visible=v>.18*.154&&v<.43,f.current.visible=v<.309,v>=.43)return;v>=.032&&v<.1&&no(d,e,v);for(const h of[i.current,f.current])h.material.uniforms.progress.value=v,h.material.uniforms.aspect.value=e.width/e.height;const u=i.current.material.uniforms;u.centre.value=.5+.5*r.current.railOffset/e.width,f.current.material.uniforms.centre.value=u.centre.value,u.altitude.value=p.position.y,u.lens.value=2/p.projectionMatrix.elements[5],u.pitch.value=-p.rotation.x,u.yaw.value=p.rotation.y}),T.jsxs(T.Fragment,{children:[T.jsxs("mesh",{ref:i,frustumCulled:!1,renderOrder:99,layers:1,children:[T.jsx("planeGeometry",{args:[2,2]}),T.jsx("shaderMaterial",{uniforms:s,vertexShader:$e,fragmentShader:oo,depthWrite:!1,toneMapped:!1})]}),T.jsxs("mesh",{ref:f,frustumCulled:!1,renderOrder:100,layers:1,onBeforeRender:e=>{a.p<.1&&e.setScissorTest(!1)},children:[T.jsx("planeGeometry",{args:[2,2]}),T.jsx("shaderMaterial",{uniforms:s,vertexShader:$e,fragmentShader:ao,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})]})]})}function so(a){const r=new K({uniforms:{walls:{value:a.atlas("flats")},services:{value:a.atlas("roofscape")}},vertexShader:`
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
      }`,toneMapped:!1});a.m.flats=r}function io(a,r){so(a);const{box:n,foot:t}=r;let l=781;const o=()=>(l=l*16807%2147483647)/2147483647,c=(i,f,s,e,p,d)=>{const v=Math.cos(d),u=Math.sin(d);function h(m,g,x,b,k,_,O){n(m,i+g*v+x*u,b,f-g*u+x*v,k,O,_,d)}if(h("flats",0,0,p/2,s,e,p),p>12){const m=s*(.24+o()*.42);h("flats",.17*s,e*.5,p*.48,m,4,p*.96),h("parapet",.17*s,e*.5,p*.96,m+.2,4.4,.28),h("street",s*(o()-.5)*.45,0,p+1,s*.28,e*.52,2.1),h("parapet",0,0,p+.02,s*.17,e*.79,.056);for(const g of[-1,1])h("parapet",0,g*e*.5,p,s+.2,.24,.51),h("parapet",g*s*.5,0,p,.24,e,.51);for(let g=0;g<2;g++)h("slate",s*.32,e*(g-.5)*.17,p+.58,1.8,1.52,1.19)}t(i+p*.42,f-p*.2,s*1.85+p,e*1.8,.19)};for(const i of[-1,1]){for(let f=0;f<9;f++){const s=52-f*34;for(let e=0;e<6;e++){if(e===0&&i>0&&s>-48)continue;const p=i*(116+e*38+o()*11),d=(3+Math.floor(o()*(e>1?8:5)))*3.1,v=14+o()*11,u=15+o()*13,h=i*(.23+Math.floor(e/2)*.29)+o()*.36-.18;c(p,s+o()*8,u,v,d,h),o()>.46&&c(p+i*13,s-9,10,12,8+o()*9,h)}}for(let f=0;f<120;f++){const s=i*(81+o()*166),e=46-o()*269;s>0&&s<139&&e>-42||V(r,s,0,e,9+o()*12,f)}}for(let i=0;i<5;i++)for(let f=-4;f<=4;f++){const s=f*22+o()*6,e=-182-i*29+o()*8;c(s,e,14+7*o(),12+7*o(),(i>1?10:6)+o()*(i>1?24:11),.15+Math.sin(f+i)*.55)}for(let i=0;i<135;i++)V(r,(o()-.5)*202,0,-138-o()*40,10+o()*8,i);a.material("treeCover",{map:a.atlas("treetops",4),color:11184830});for(const i of[-1,1])r.panel("treeCover",i*211,6.7,-144,252,204,0,-Math.PI/2),r.panel("treeCover",i*237,6.72,15,200,114,0,-Math.PI/2);r.panel("treeCover",0,6.85,-192,670,108,0,-Math.PI/2),a.material("grove",{map:a.atlas("treetops",8),color:14077127},!0),r.panel("grove",0,.38,183,324,251,-.053,-Math.PI/2);for(let i=0;i<13;i++){const f=59+i*10.8;for(let s=-11;s<=11;s++){const e=9.2*s+o()*8,p=(i===0?5.2:9)+7*o();if(Math.abs(e)<8&&f<100){V(r,e,0,f+.053*e+o()*5,3.5+o()*3.7,s);continue}V(r,e,0,f+.053*e+o()*5,p,s+i)}}c(-62,92,26,13,14,-.08),c(-45,98,11,22,11,-.08),c(-55,122,18,14,21,-.08),c(-41,130,12,25,15,-.08),c(68,118,18,25,19,.46),c(47,139,24,17,12,.46),c(51,156,34,11,16,.46);for(let i=0;i<60;i++){const f=(i%2?1:-1)*(15+40*o());V(r,f,0,82+96*o(),12+9*o(),Math.floor(o()*7))}for(let i=0;i<10;i++)for(let f=-4;f<=4;f++){const s=f*5.8+3.9*(o()-.5),e=59.2+i*5.3+.053*s+o()*2.6,p=4.5+o()*2.2+Math.min(3.4,Math.abs(s)*.22+i*.31);V(r,s,.1,e,p,o()<.14?0:1)}}function lo(a){const r=a.m.grove.map.image,n=Z(192,3072,(t,l,o)=>{t.fillStyle="#646269",t.fillRect(0,0,l,o);for(let s=0;s<4;s++){const e=12+s*44;for(const p of[8,31]){const d=t.createLinearGradient(e+p-6,0,e+p+6,0);d.addColorStop(0,"#48393100"),d.addColorStop(.5,"#312d354d"),d.addColorStop(1,"#48393100"),t.fillStyle=d,t.fillRect(e+p-6,0,12,o)}}t.fillStyle="#cac2b3";for(const s of[5,94,98,186])t.fillRect(s,0,1.65,o);for(const s of[50,141])for(let e=5;e<o;e+=74)t.fillRect(s,e,1.75,32);const c=t.getImageData(0,0,l,o);for(let s=0;s<o;s+=612)t.drawImage(r,-148,s,510,612);const i=t.getImageData(0,0,l,o).data;let f=184;for(let s=0;s<c.data.length;s+=4){const e=s/4%l,p=Math.floor(s/(4*l)),d=Math.abs(2*e/l-1),v=Math.sin(p*.032+e*.017)+Math.cos(p*.0081-e*.021),u=we.clamp(.52*d+.29*v+.53-i[s+1]*.007,0,1),h=29*((f=f*16807%2147483647)/2147483647-.5);for(let m=0;m<3;m++)c.data[s+m]=c.data[s+m]*(1.18-.072*m-u*(.65-.12*m))+h}t.putImageData(c,0,0)},{willReadFrequently:!0});a.owned.push(n),a.material("asphalt",{map:n,toneMapped:!1},!0)}function je(a,r,n,t,l,o,c){a.panel("asphalt",r,o<1?.048:.063,n,t,l,o,-Math.PI/2);const i=Math.cos(o),f=Math.sin(o);for(const[s,e,p]of c){const d=s*(t/2+.2),v=(e+p)/2;a.box("street",r+d*i+v*f,.03,n-d*f+v*i,.43,.19,p-e,o)}}function co(a,r,n,t,l){const o=Math.cos(t),c=Math.sin(t);function i(f,s,e,p,d,v,u,h=a.box){h(f,r+s*o+e*c,p,n-s*c+e*o,d,u,v,t)}a.foot(r+.32,n,7.8,3.5,.18),i(l,0,0,.64,4.65,1.83,.6,a.round),i("smoke",-.22,0,.94,3.12,1.67,.71,a.round),i(l,-.23,0,1.31,2.09,1.55,.14,a.round),i(l,-.32,0,1.07,.099,1.69,.44);for(const f of[-1,1])for(const s of[-1,1]){const e=1.41*f;for(const[p,d,v,u]of[["black",.69,.83,.23],["pewter",.4,.96,.06]])a.cyl(p,r+e*o+s*v*c,.39,n-e*c+s*v*o,d,u,d,t,Math.PI/2);i(f===1?"shade":"velvet",2.3*f,s*.53,.79,.07,.57,.18)}}function fo(a){const r=a.group({distant:!0}),{box:n}=r;a.material("turf",{map:a.atlas("travertine",8),color:6848835,roughness:1}),a.material("outfield",{map:a.atlas("travertine",3),color:9732434,roughness:.94}),n("turf",0,-.56,25,650,.8,522),n("outfield",105,-.14,2,65,.13,91,.17),io(a,r),lo(a),je(r,-87,-59,12,204,.093,[[-1,-102,96],[1,-102,96]]);const t=Math.PI/2-.053;je(r,0,49,13,208,t,[[-1,-104,104],[1,-104,-84],[1,-71,-38],[1,-28,-4],[1,4,28],[1,38,104]]);for(const o of[-208,208])je(r,o*Math.sin(t),49+o*Math.cos(t),13,208,t,[[-1,-104,104],[1,-104,104]]);for(const o of[-1,1]){n("drive",o*33,-.052,32,10,.2,30);for(let i=0;i<3;i++)for(let f=0;f<4;f++){const s=o*(42+7.7*f),e=14+8.7*i,p=6.55+2.73*Math.sin(4.08*f+i*2+o);r.foot(s,e,13,11,.153),V(r,s,0,e,p+1.4,f+i+1)}for(let i=0;i<53;i++){const f=o*(74+5*Math.sin(i*1.144)),s=38-i*3.18;o>0&&s<-23&&s>-59||V(r,f,0,s,10+4.6*Math.sin(i*1.62),i+1)}if(o>0)for(let i=0;i<14;i++){const f=83+i*4.25,s=32+5*Math.cos(i*2.33),e=6.4+2.1*Math.sin(i*2.63);V(r,f,0,s,e,i),r.foot(f+e*.35,s-e*.12,e*1.64,e,.01)}for(let i=0;i<16;i++)V(r,o*(54+9*Math.sin(i*5.35)),0,-66-i*4.38,8+4*Math.sin(i*1.32),i+2);n("leaf",o*15.8,.51,41,22,1.1,1.3),n("foliage",o*15.8,1.07,41,21.88,.28,1.22);const c=o>0?[11,27,36,57,82]:[14,32,44,69,78,89];for(const[i,f]of c.entries()){const s=o*f;co(r,s,49+.053*s+o*(i%3===1?1.65:4.68),o<0?-.053:Math.PI-.053,["slate","ivory","pewter","cream","black"][(i+o+1)%5])}}const l=r.finish();return l.traverse(o=>{o.isMesh&&(o.layers.set(1),o.material===a.m.flats&&(o.castShadow=!1))}),l}function He(a){const r=new be(1,1,a,a),n=r.attributes.position;for(let t=0;t<n.count;t++){const l=n.getX(t),o=-n.getY(t),c=Math.min(1.28,4*(l*l+o*o)),i=Math.sin(13*l+3*o)*Math.sin(11*o-l);n.setXYZ(t,l,1-c+.14*i,o)}return r.computeVertexNormals(),r}function po(a){return a.anisotropy=1,new K({uniforms:{crowns:{value:a}},alphaTest:.38,toneMapped:!1,vertexShader:`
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
      }`})}function uo(a,r,n,t){const l=po(a.atlas("crowns")),o=He(2),c=He(5);a.owned.push(l,o,c);const i=new Map(["rain","palm","ficus","frangipani"].map(p=>[a.m[p],p])),f=new te,s=new De,e=new ee;for(const p of[r,n,t]){const d=[];if(p.traverse(u=>{const h=i.get(u.material);if(!(!u.isInstancedMesh||!h))for(let m=0;m<u.count;m++){u.getMatrixAt(m,f);const g=f.elements,x=g[12],b=g[13],k=g[14],_=Math.hypot(g[0],g[2]),O=g[5];if(O<2.5||(k<-130||Math.abs(x)>100||k>104)&&O<15)continue;const D=x*3.42+k*7.81,j=h==="palm",w=h==="rain",M=j?3:h==="ficus"?1:Math.sin(D)>.69?2:w?0:1,C=w?p===r?3:5:j||h==="ficus"?1:3;for(let R=0;R<C;R++){const B=D+(R-1)*Math.PI*2/Math.max(1,C-1),P=Math.sin(D*.71+R*11.31),G=R?(.21+.045*P)*_:0,z=_*(j?.72:R?.43+.069*P:.61),y=j?.19:(w?.27:.29)-(R?.091:0),F=O*(j?.075:.085+.013*P);s.position.set(x+G*Math.cos(B),b+O*(y+.051*P)-F,k+G*Math.sin(B)),s.rotation.set(-.12+.19*P,.87*Math.sin(B*2.53),.21*Math.cos(B)),s.scale.set(z,F,z*(.89+.14*Math.cos(B*4.1))),s.updateMatrix();const I=w&&R&&P>.15?1:M;d.push({matrix:s.matrix.clone(),tile:I,light:.77+.23*P})}}}),!d.length)continue;d.sort((u,h)=>h.matrix.elements[14]-u.matrix.elements[14]);const v=new ne(p===r?o:c,l,d.length);d.forEach(({matrix:u,tile:h,light:m},g)=>{v.setMatrixAt(g,u),v.setColorAt(g,e.setRGB(h,m,0))}),v.renderOrder=2,v.layers.set(1),p.add(v)}}const Y={front:150,bow:72,court:58,wing:18,pool:[63,4.9,-41]};function ge(a,r,n,t,l,o,c=!0){const{box:i,panel:f}=a;i("terrace",r,o-.12,n,t,.24,l);for(const s of[-1,1])i("fascia",r,o+.18,n+s*(l-.24)/2,t,.6,.24),i("fascia",r+s*(t-.24)/2,o+.18,n,.24,.6,l),i("parapet",r,o+.5,n+s*(l-.24)/2,t,.06,.3),i("parapet",r+s*(t-.24)/2,o+.5,n,.3,.06,l),i("alloy",r,o+.545,n+s*(l-.24)/2,t,.035,.32),i("alloy",r+s*(t-.24)/2,o+.545,n,.32,.035,l);if(c){const s=Math.ceil(l/24),e=(l-1.1)/s;for(let p=0;p<s;p++)f("rooftop",r,o+.025,n+e*(p-(s-1)/2),t-1.1,e,0,-Math.PI/2)}}function Ze(a,r,n,t,l,o,c){a.box("hotelStone",r,o+c/2,n,t,c,l);for(const i of[.19,.49,.79])a.box("stoneBand",r,o+i*c,n,t+.1,.16,l+.1);a.box("parapet",r,o+c,n,t+.34,.15,l+.34),a.box("terrace",r,o+c+.1,n,t,.11,l)}function ye(a,r,n,t,l,o,c,i,f){const s=l/o,e=Math.cos(t),p=Math.sin(t),d=(u,h,m,g,x,b,k)=>a.box(u,r+h*e+g*p,m,n-h*p+g*e,x,b,k,t),v=s*.565;for(let u=0;u<c;u++){const h=i+u*3.14;d("hotelStone",0,h+1.57,.14,l,1.02,.35),d("fascia",0,h+1.17,.32,l,.12,.18),d("stoneBand",0,h+1.06,.29,l,.068,.14);for(let m=0;m<o;m++){const g=(m+.5-o/2)*s;d("guestGlass",g,h,.012,v,2.15,.06),d("slate",g,h-1.06,.16,v,.062,.38),d("grille",g-v*.45,h,.157,.09,2.12,.28),d("alloy",g,h-1.105,.31,v+.08,.044,.13),d("alloy",g,h+1.105,.31,v+.08,.044,.13),f&&m%2===0?d("bronze",g+v*.38,h,.33,.035,2.05,.08):!f&&m%4===1&&d("bronze",g+v*.38,h,.33,.046,2.05,.11)}for(let m=0;m<=o;m++){const g=m===0||m===o,x=(s-v)*(g?.5:1),b=(m-o/2)*s+(g?Math.sign(o/2-m)*x/2:0);if(d("hotelStone",b,h,.16,x,2.12,.34),f)for(const k of[-.68,0,.68])d("stoneBand",b,h+k,.329,x,.155,.032)}}}function ho(a,r){const{box:n}=a,t=Y.bow/2,l=25,o=Y.bow/l;for(let c=0;c<l;c++){let p=function(d,v,u,h,m){n(d,i+u*Math.sin(s),v,f+u*Math.cos(s),e+.018,h,m,s)};const i=(c+.5)*o-t,f=3.44-.0034*i*i,s=Math.atan(.0068*i),e=o/Math.cos(s);for(let d=0;d<6;d++){const v=8.45+3.14*d;p("guestGlass",v,.06,3.14,.17),p("pewter",v-1.55,.17,.052,.1)}if(c%2===0){const d=c%6===0,v=i+.16*Math.sin(s),u=f+.16*Math.cos(s);n(d?"bronze":"alloy",v,16.31,u,d?.105:.052,18.76,d?.155:.11,s)}p("alloy",26.43,0,1.48,.51),p("pewter",27.2,0,.1,.61),p("bronze",27.31,.27,.1,.18),p("alloy",27.31,.375,.026,.052),p("alloy",6.48,0,.98,.53),n("fascia",i,26.42,f+.26,.038,1.43,.048,s),n("terrace",i,26.36,(f-6)/2,o+.012,.46,f+6,0),Math.abs(i)>4&&(Math.abs(i)<13?r.panel("foyerGlass",i,3.14,-.07,o,6.28):r.box("guestGlass",i,3.14,-.13,o,6.28,.12),r.box("metal",i,3.14,0,.09,6.28,.12))}n("terrace",0,26.26,-13.6,72,.63,15.23),n("fascia",0,26.66,-21.1,72,.58,.28),n("hotelStone",0,16.15,-20.7,72,20.2,.68);for(const c of[-33.9,-30.9,30.9,33.9])n("hotelStone",c,16.33,-10.76,3,20.14,18.24);for(const c of[-18,18])a.panel("roofSurface",c,26.604,-11,35.9,19.4,0,-Math.PI/2);for(const c of[-17.8,-17.35,-6.3])n("parapet",0,26.72,c,67,.21,.18);for(let c=-8;c<=8;c++)n("fascia",c*3.9,26.71,-12.1,.103,.19,11.6);r.box("slate",0,6.09,-9.8,73,.25,26.74),r.box("alloy",0,6.11,3.61,73,.29,.17),r.box("bronze",0,6,3.703,73,.053,.048)}function mo(a,r,n,t=a,l=a){const o=(Y.front-Y.bow)/2;ho(a,r);for(const s of[-1,1]){const e=a,{box:p}=e,d=s*(Y.bow+o)/2;p("hotelStone",d,13.32,-10,o,26.64,19),ye(e,d,-.5,0,o,8,6,7.95,!0),p("fascia",d,26.14,-.31,o,1.24,.39),p("slate",d,26.84,-.28,o+.07,.14,.43),s<0&&(p("darkBronze",-65.4,26.14,-.05,17.65,1.33,.16),e.print("InnSight",-65.4,26.14,.061,16.4,1.85)),ge(e,d,-10,o,19,26.38,!1),e.panel("roofSurface",d,26.415,-10,o-1,18,0,-Math.PI/2);for(let v=0;v<8;v++){const u=d+(v-3.5)*o/8;p("grille",u,2.54,-.46,2.87,5.1,.19);for(let h=0;h<5;h++)p("bronze",u,h+.53,-.35,2.87,.095,.097)}for(let v=0;v<3;v++)p("stoneBand",d,5.24+.63*v,-.44,o,.147,.18);Ze(e,s*38.3,-14.1,14.8,11.73,26.58,2.98)}const c=l,{box:i}=c;for(const s of[-1,1]){const e=s*(Y.court+Y.wing)/2;i("hotelStone",e,12.98,-48.2,Y.wing,25.96,58),ge(c,e,-48.2,Y.wing,58,26.06),ye(c,s*29,-48.38,-s*Math.PI/2,57.5,14,5,10.91,!1),i("hotelStone",e,9.41,-96,18,18.82,38),ye(c,s*29,-96,-s*Math.PI/2,38,9,3,9.71,!1),ge(c,e,-96,18,38,18.88,!1);for(let d=0;d<6;d++)i("foliage",e+s*5.6,19.32,-81-6*d,4.6,.83,5.5),V(n,e+s*5.6,19.63,-81-6*d,4+Math.sin(d),d+1);const p=s>0?26:16;i("hotelStone",e,22.64,-116.7,15.4,7.72,p+.32),Ze(c,e,-116.7,14.9,p,26.5,1.55)}const f=Y.wing+1;i("hotelStone",0,13.17,-134+f/2,94,26.34,f),ge(c,0,-134+f/2,94,f,26.44,!1),ye(c,0,-134+f,0,94,23,6,7.89,!0);for(let s=-1;s<=1;s++)c.panel("roofSurface",s*30.94,26.47,-124.5,30.93,18.2,0,-Math.PI/2);vo(t,n)}function vo(a,r){const{box:n}=a;n("paving",0,2.2,-68,58.1,4.4,94),n("water",0,4.49,-100.5,25.2,.16,9.5),n("slate",0,4.56,-55,16,.34,64),n("water",0,4.76,-55,14.8,.12,63);for(let t=0;t<8;t++)n("verdigris",0,4.82+t*.126,-79-t*.85,14.88,.14,.79);for(const t of[-1,1]){n("sandstone",t*8.11,4.99,-54,.68,1.3,65);for(let l=0;l<8;l++){const o=-27-l*8.53;n("foliage",t*17.4,4.52,o,11.82,.29,7.7),n("leaf",t*12.1,4.95,o,1.08,1.1,7.5),V(r,t*(19.5+Math.sin(l*6.3+t)),4.66,o,6.5+2.2*Math.sin(l+t),l),n("sandstone",t*8,5.33,o,1.26,1.76,1.58),a.foot(t*19.5,o,10,9,4.71)}for(let l=0;l<4;l++)a.cyl("teak",t*(l*3.55+1.7),5.35,-108,.12,1.9,.12),a.cyl("linen",t*(l*3.55+1.7),6.31,-108,2.65,.16,2.65)}}function go(a){const r=[];function n(l,o,c,i,f=!0){const s=f?Math.SQRT2:1,e=new Be(c*s,o*s,i,f?4:10,1,!1,f?Math.PI/4:0);r.push(e.translate(0,l+i/2,0))}a==="Basalt foot"&&n(0,.78,.71,.133),a==="Patinated bronze"&&n(.72,.18,.58,.32,!1);for(let l=0;l<6;l++){const o=.115+l*.101,c=.68-l*.042;a==="Fluted amber glass"&&n(o,c-.04,c-.071,.082),a==="Brushed brass"&&n(o+.082,c,c,.021)}if(!r.length)return null;const t=_t(r);for(const l of r)l.dispose();return t}function yo(a,r,n){const{box:t,panel:l,foot:o,print:c,cyl:i}=a,f=(u,h,m,g,x=.027)=>l("poolLight",u,x,h,m,g,0,-Math.PI/2),s=[];for(const u of[-1,1]){for(let h=0;h<8;h++){const m=u*(4.34+h*4.48);t("limestone",m,3.12,1.18,1.18,6.24,1.42),t("slate",m,.12,1.18,1.24,.24,1.48);for(let x=1;x<7;x++)t("stoneBand",m,.86*x,1.18,1.19,.026,1.43);t("bronze",m,.255,1.18,1.255,.032,1.495),t("bronze",m,6.22,1.18,1.255,.042,1.495);for(const x of[-.27,.27])t("alloy",m+x,4.17,3.12,.27,5.04,.52,0,.66),t("bronze",m+x,4.11,3.37,.18,4.87,.049,0,.66),t("lamp",m+x,2.86,2.43,.043,1.63,.05,0,.66);if(t("bronze",m,2.05,1.92,.28,1.6,.15),t("lamp",m,2.05,2.02,.154,1.47,.075),l("poolLight",m,2.23,2.17,3.2,5.7),o(m,1.2,4,4),f(m,2.48,3.1,5),h>3)continue;const g=5.15;s.push(new te().makeTranslation(m,0,g)),o(m,g,3.44,3.44),f(m,g,4.3,4.4),l("poolLight",m,.41,g+.79,2.53,1.95),l("ficus",m,2.04,g,1.41,2.41,u*.16)}for(let h=0;h<9;h++){const m=u*(4.34+h*2.28);h!==2&&(t("alloy",m,5.63,5.85,.12,.25,10.5),t("slate",m,5.45,5.85,.055,.12,10.56),h%2===0&&(t("alloy",m,6.29,8.15,.058,5.8,.058,0,-1.34),t("pewter",m,5.89,9.92,.095,.93,.095,0,-1.34),t("metal",m,5.53,10.94,.18,.28,.18)))}for(let h=0;h<8;h++){const m=u*(1.25+2.48*h);if(h!==3)for(const g of[3.6,7.75,10.6])i("slate",m,5.48,g,.24,.14,.24),i("lamp",m,5.396,g,.161,.036,.161),l("poolLight",m,5.35,g,1.3,1.3,0,Math.PI/2)}l("foyerGlass",u*3.07,1.8,-.075,2.12,3.6),t("metal",u*2.029,1.79,.02,.106,3.59,.12);for(let h=0;h<9;h++)t("bronze",u*(3.22+h*.072),1.8,.025,.04,3.6,.24);t("lamp",u*3.177,1.82,.16,.032,3.5,.048),l("poolLight",u*3.17,1.86,.21,.75,4.8),f(u*3.22,.14,1.2,3.4)}s.sort((u,h)=>Math.abs(u.elements[12])-Math.abs(h.elements[12]));const e=[];r.updateMatrixWorld(),r.traverse(u=>{if(!u.isMesh)return;const h=new ne(u.geometry,u.material,s.length);h.frustumCulled=!1,s.forEach((g,x)=>h.setMatrixAt(x,g.clone().multiply(u.matrixWorld))),h.castShadow=h.receiveShadow=!0,u.material.name==="Patinated bronze"&&h.layers.set(1);const m=go(u.material.name);m&&n.push(m),e.push({batch:h,far:m,full:u.geometry}),a.root.add(h)});for(let u=-2;u<=2;u++)t("alloy",u*1.43,5.62,5.82,.082,.21,10.45);for(let u=0;u<=10;u++){const h=.75+u*1.03;for(const m of[-16.64,0,16.64]){const g=m===0?14.05:13.61;if(t("alloy",m,5.63,h,g,.14,.077),u<10&&t("awning",m,5.73,h+.514,g,.031,.966),!u){t("alloy",m,5.65,11.13,g,.33,.25),t("lamp",m,5.496,11.23,g,.022,.04);for(const x of[-1,1])t("alloy",m+x*g/2,5.65,5.87,.14,.27,10.68)}}}t("darkBronze",0,4.55,0,8.96,1.97,.36);for(const u of[3.62,5.45])t("metal",0,u,.206,8.6,.042,.05);c("G R A N D   H Y A T T",0,4.56,.226,4.94,.72),t("lamp",0,3.585,.18,4,.034,.12),f(0,.15,5.45,2.73);const p=new at,d=new te,v=s.map(u=>new Rt(new Fe(u.elements[12],.62,u.elements[14]),1.36));return{update(u,h){u.updateMatrixWorld(),p.setFromProjectionMatrix(d.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));const m=v.findLastIndex(b=>p.intersectsSphere(b))+1,g=Math.hypot(u.position.z-5.15,u.position.y-.5),x=.78*h*u.projectionMatrix.elements[5]/Math.max(.01,g);for(const{batch:b,far:k,full:_}of e)b.count=m,b.geometry=k&&x<28?k:_}}}function xo(a){const{box:r,panel:n,foot:t,cyl:l}=a;function o(c,i,f,s,e,p,d){if(["frangipani","ficus","grass","bloom","rain","palm"].includes(c))n(c,i,f+p*.46,s,e,p,d);else for(const v of[d,d+Math.PI/2])n(c,i,f+p*.455,s,e,p,v);t(i,s,e*1.6,e*1.24,f+.005)}for(const c of[-1,1]){for(let i=0;i<3;i++){const f=c*(10.3+i*10.4);r("slate",f,.073,28,9.69,.24,23.8),r("foliage",f,.19,28,9.22,.095,23.41);for(let s=0;s<5;s++){const e=18+s*4.9;if(i===0&&s===2)continue;const p=Math.sin(4.63*s+2.9*i+c),d=5.6+p*1.31+1.62*Math.cos(7*s+i+c);if(i===2&&(s===0||s===4)?o((s+i)%3===0?"ficus":"frangipani",f+c*(.78+.51*p),.248,e+.46*p,d*.92,d*.84,.44*s+i):i===1&&s%2===0&&o("heliconia",f+c*.82,.248,e,2.8,1.55,.44*s+i),i>0&&o("grass",f-c*2,.23,e-.54*p,2.1,1.4,.51*s),i===2&&s===2){const v=4.9+.35*Math.sin(7.09*s+c*8);o("rain",f-c*2.68,.25,e+1,v*.75,v*.7,.24*s)}for(let v=0;v<(i===0?2:4);v++){const u=1.1*Math.sin(s+2.41*v+i);o((s+i+v)%5?"jasmine":"bloom",f+c*(v*1.95-2.88),.25,e+u,2.85,1.45+.41*u,.74*v+i)}}}for(let i=0;i<6;i++){const f=17.4+i*5.17,s=c*5.92;r("slate",s,.25,f,3.25,.5,3.78),r("pewter",s,.51,f,3.27,.066,3.82),r("foliage",s,.555,f,2.82,.044,3.49),r("lamp",c*4.281,.32,f,.045,.073,2.73),n("poolLight",c*4.14,.024,f,2.5,4,0,-Math.PI/2);const e=i<4?1.45+.12*Math.cos(i*3.6+c*.58):2.8;o(i<4?"heliconia":"ficus",s,.57,f,e*1.17,e,.15+.56*i),i===4&&o("palm",c*8.9,.24,f-1.73,4.25,5,.28);for(let p=-1;p<=1;p++)o((p+i)%3===0?"bloom":"jasmine",c*5.32,.56,f+p*1.12,1.48,.72,p*.41),o("grass",c*6.36,.54,f+p*1.02,1.47,.91,p*.73);if(l("lamp",c*5.51,.62,f+.36,.22,.043,.22),n("poolLight",c*5.68,1.19,f+.52,1.85,2.91),i<5){const p=f+2.58;l("darkBronze",c*4.22,.32,p,.075,.64,.075),l("lamp",c*4.22,.6,p,.082,.055,.082),l("bronze",c*4.22,.645,p,.092,.025,.092),n("poolLight",c*4.22,.022,p,1.35,1.35,0,-Math.PI/2)}t(s,f,5,6)}}}function st(a){const r=[],n=[],t=[];for(let s=0;s<3;s++){const e=[8,7,5][s];for(let p=0;p<e;p++){const d=r.length/3,v=2*p/(e-1)-1,u=v*(1.32-s*.087),h=Math.sin(u),m=Math.cos(u),g=(1.72-.36*s)*(1+.16*v*v);for(let x=0;x<=23;x++){const b=x/23,k=Math.sin(Math.PI*b),_=.014+(.36-s*.055)*Math.pow(k,.81)*(.7+.52*b);for(let O=0;O<=16;O++){const D=O/16,j=2*D-1,w=g*b,M=j*_+.085*k*v,C=.12*(1-j*j)+.043*Math.exp(-15*Math.abs(j)),R=.3*k*v**4;if(r.push(h*w+m*M,m*w-h*M+R,s*.235+.13*b*b+k*(C+.11*j)),n.push(D,b),O&&x){const B=d+x*17+O;t.push(B-16-2,B-16-1,B,B-16-2,B,B-1)}}}}}const c=new _e;c.setAttribute("position",new Me(r,3)),c.setAttribute("uv",new Me(n,2)),c.setIndex(t),c.computeVertexNormals();const i=new K({side:re,uniforms:{patina:{value:a.m.metal.map}},vertexShader:`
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
      }`});a.owned.push(c,i);const f=new ce(c,i);return f.position.set(0,4.07,-18.92),f.scale.set(.97,.86,1),f.layers.set(1),f}function bo(a){const r=Z(256,256,(n,t,l)=>{const o=n.createLinearGradient(0,0,0,l);for(const[c,i]of[[0,"#9b551e"],[.12,"#ffc46d"],[.5,"#fff5db"],[.88,"#ffc46d"],[1,"#9b551e"]])o.addColorStop(c,i);n.fillStyle=o,n.fillRect(0,0,t,l);for(let c=0;c<t;c+=8)n.fillStyle="#9a541c5f",n.fillRect(c,0,2,l),n.fillStyle="#ffffffad",n.fillRect(c+2,0,1,l)});a.owned.push(r),a.material("opal",{map:r,color:new ee(1.03,.84,.69)},!0),a.material("diffuser",{map:r,color:new ee(.72,.51,.31)},!0)}function ze({cyl:a},r,n,t,l=1){const o=l*.225;a("opal",r,n,t,o,l,o);for(const c of[-1,1])a("metal",r,n+c*l*.51,t,o*1.14,l*.071,o*1.14),a("metal",r,n+c*l*.42,t,o*1.04,l*.018,o*1.04),a("bronze",r,n+c*l*.58,t,o*.62,l*.091,o*.62),a("metal",r,n+c*l*.668,t,o*.18,l*.1,o*.18)}function wo(a){const r=new Ie;r.name="Arrival fountain court";const n=new Be(.5,.5,1,56),t=new qe(2.55,.046,10,72),l=new qe(2.29,.022,8,72),o=new It(.13,1),c=new Dt(.066,10,8);a.owned.push(n,t,l,o,c);const i=new Map,f=new De;function s(p,d,v,u,h,m){f.position.set(d,v,u),f.scale.set(h,m,h),f.rotation.set(0,0,0),f.updateMatrix(),i.has(p)||i.set(p,[]),i.get(p).push(f.matrix.clone())}function e(p,d){s("slate",p,.15,28,6.2,.3),s("metal",p,.315,28,6.22,.07),s("water",p,.36,28,5.94,.04),s("sandstone",p,.55,28,4.82,.34),s("darkBronze",p,.73,28,4.9,.07),s("water",p,.775,28,4.54,.04),s("slate",p,1.01,28,2.58,.46),s("metal",p,1.285,28,2.7,.09),s("sandstone",p,1.67,28,1.86,.68),s("bronze",p,2.025,28,2.02,.09);for(let g=0;g<12;g++){const x=g*Math.PI*2/12,b=p+2.82*Math.cos(x),k=28+2.82*Math.sin(x);s("darkBronze",b,.425,k,.2,.09),s("lamp",b,.482,k,.095,.036)}for(let g=0;g<8;g++){const x=g*Math.PI*2/8,b=1.57,k=g%2?1.4:1.72,_=p+b*Math.cos(x),O=28+b*Math.sin(x);s("metal",_,.86,O,.22,.13),s("clear",_,.88+k/2,O,.12,k),s("water",_,.88+k/2,O,.045,k*.96)}const u=st(a);u.name=`Jade and bronze lotus monument - ${d}`,u.position.set(p,2.07,28),u.scale.setScalar(2.05),u.castShadow=!0,u.receiveShadow=!0,r.add(u);for(const[g,x,b,k]of[[t,a.m.darkBronze,3.82,-.34],[l,a.m.metal,3.82,-.27]]){const _=new ce(g,x);_.name=`Bronze aureole - ${d}`,_.scale.y=1.08,_.position.set(p,b,28+k),_.castShadow=_.receiveShadow=!0,_.layers.set(1),r.add(_)}const h=new ce(o,a.m.verdigris);h.name=`Jade aureole finial - ${d}`,h.position.set(p,6.62,28-.31),h.scale.set(.82,1.12,.7),h.castShadow=!0,h.layers.set(1),r.add(h);const m=new ne(c,a.m.metal,4);for(let g=0;g<4;g++){const x=g*Math.PI/2;f.position.set(p+2.55*Math.cos(x),3.82+2.76*Math.sin(x),28-.39),f.scale.setScalar(1),f.rotation.set(0,0,0),f.updateMatrix(),m.setMatrixAt(g,f.matrix)}m.name=`Aureole brass pins - ${d}`,m.layers.set(1),r.add(m)}e(-10.3,"left"),e(10.3,"right");for(const[p,d]of i){const v=new ne(n,a.m[p],d.length);v.instanceMatrix.setUsage(Bt),d.forEach((u,h)=>v.setMatrixAt(h,u)),v.castShadow=p!=="clear",v.receiveShadow=p!=="clear",v.layers.set(1),r.add(v)}return r}function Mo(a,r,n){const t=a.atlas("treetops");t.anisotropy=2;const l=eo(a,t),o=a.group(),c=a.group(),i=fo(a),f=a.group(),s=a.group(),e=a.group();mo(o,c,f,s,e);const p=e.finish();o.root.add(p);const d=n.clone();d.position.fromArray(Y.pool),d.traverse(b=>{b.isMesh&&(b.layers.set(1),b.castShadow=b.receiveShadow=!0,b.material.name==="Lagoon tile"&&(b.material=a.m.water))});const v=s.finish();v.add(d,f.finish()),o.root.add(v),c.box("drive",0,-.104,21,78,.2,46);const u=yo(c,r,a.owned),h=a.group();xo(h);const m=h.finish();m.add(wo(a)),uo(a,i,m,v);const g=[-1,1].map(b=>{const k=a.group();k.panel("foyerGlass",0,1.79,.1,2,3.58);for(let _ of[-1,1])k.box("metal",_*.966,1.79,.08,.065,3.58,.1),k.box("metal",0,1.79+_*1.73,.08,2,.115,.1);return k.cyl("metal",-b*.74,1.34,.19,.06,1.4,.06),k.finish()}),x=o.finish();return x.traverse(b=>{b.isMesh&&b.layers.set(1)}),{woods:i,rear:p,lanterns:u,upper:v,facade:x,portico:c.finish(),garden:m,slides:g,dusk:l}}function zo(a,r,n,t){const l=new Ft(n,t,.1,1200);return l.position.fromArray(a),l.lookAt(...r),l.updateMatrixWorld(),new te().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)}const So=zo([0,117.67368,155.76463],[0,25.79305,-8.70611],42.39605,1600/820),it=`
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
  }`;function ko(a,r){const n=a.map;return new K({uniforms:{...r,finish:{value:n},paint:{value:a.color},repeat:{value:(n==null?void 0:n.repeat)??new Xe(1,1)},offset:{value:(n==null?void 0:n.offset)??new Xe}},defines:n?{SURFACE:1}:{},vertexShader:`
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
      }`,fragmentShader:it+`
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
      }`})}function Po(a,r,n){const t=new Set(Object.values(a.m)),l={wings:{value:r.wings},survey:{value:r["court-day"]},surveyCamera:{value:So}},o=new Map,[c,i]=n;for(const f of n)f.traverse(s=>{if(!s.isInstancedMesh)return;const e=s.material;if((f===c||f===i)&&e.isMeshStandardMaterial&&!e.transparent&&e.metalness<.5&&e!==a.m.water){if(!o.has(e)){const v=ko(e,l);o.set(e,v),a.owned.push(v)}s.material=o.get(e);return}if(!t.has(e)||e.transparent||e.alphaTest||e.isMeshBasicMaterial)return;t.delete(e);const p=e.onBeforeCompile,d=e.customProgramCacheKey();e.customProgramCacheKey=()=>"arrival-daylight:"+d,e.onBeforeCompile=function(v,u){p.call(this,v,u),Object.assign(v.uniforms,l);const h="#include <project_vertex>",m=`
        #ifdef USE_INSTANCING
          sitePoint=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          sitePoint=(modelMatrix*vec4(position,1.)).xyz;
        #endif
      `;v.vertexShader=`varying vec3 sitePoint;
`+(e.isShaderMaterial?v.vertexShader.replace(/void main\(\)\s*\{/,`void main(){
`+m):v.vertexShader.replace(h,h+`
`+m));const g=e.isShaderMaterial?"#include <colorspace_fragment>":"#include <fog_fragment>";v.fragmentShader=it+`
`+v.fragmentShader.replace(g,g+`
 gl_FragColor.rgb=daylight(gl_FragColor.rgb);`)}})}function jo(a,r){a.fillStyle="#a8a59f",a.fillRect(0,0,r,r),a.scale(r/30,r/30),a.translate(15,30);function n(l,o,c,i,f,s){a.save(),a.translate(l,o),a.scale(c,i);const e=a.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,f+"ff"),e.addColorStop(.43,f+"a6"),e.addColorStop(1,f+"00"),a.fillStyle=e,a.globalAlpha=s,a.fillRect(-1,-1,2,2),a.restore()}function t(l,o,c,i){n(l,o,c*1.3,i*1.25,"#231911",.74),n(l,o,c*.79,i*.86,"#160f0c",.96)}n(0,0,11,9,"#ecf6ff",.78);for(let l=0;l<12;l++){const o=-1.25-2.5*l;for(const c of[-1,1])n(c*1.62,o,1.79,2.02,"#fff2dc",.55)}for(const l of[-1,1]){for(let o=0;o<5;o++){const c=-3-o*6;if(n(l*5.15,c+1,3,3.4,"#ffe6b4",.9),t(l*5.15,c,1.53,1.58),!(o===3||o===4&&l<0)){n(l*8.5,c,2.8,2.5,"#ffe6b4",.8),t(l*8.5,c,.78,.78);for(const i of[-1,1])t(l*8.5+i*1.19,c,1.05,1.15);t(l*5.14,c+1.4,1,1)}}for(const[o,c,i,f]of[[3.31,-8.1,1.46,1.5],[3.8,-18.75,2,2]])t(o*l,c,i,f);for(let o=0;o<5;o++)t(l*3.32,-12.88-o*1.06,1.41,1.4),t(l*3.15,-23.65-o*1.18,.92,1.69);n(l*14.58,-15,1.3,26,"#1b100c",.91)}t(7,-20.6,5.6,1.8),t(-8,-19.1,5.24,2.4)}const Co=`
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
`,Ro=`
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
`,_o=`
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
`;function Io(a,r){const n=Z(768,768,jo);n.anisotropy=1,a.owned.push(n);const t=new Map;for(const[l,o,c]of[["sandstone",.45,.16],["stone",.38,.12],["mural",0,.04],["oak",.23,.28],["teak",.23,.32],["onyx",.42,.22],["polished",0,0],["rug",0,.01],["marble",.45,.11]]){const i=a.m[l],f=new K({uniforms:{finish:{value:l==="sandstone"?a.m.polished.map:i.map},pool:{value:n},tint:{value:i.color},sheen:{value:c},repeatSize:{value:o}},vertexShader:Co,fragmentShader:l==="polished"?_o:Ro});t.set(i,f),a.owned.push(f)}for(const l of r.children){const o=t.get(l.material);o&&(l.material=o)}}function Do(a){const r=a.m.oak.map;for(const[n,t,l,o]of[["wallSilk",Jt(a),6,13023910],["carpet",a.atlas("runner"),1,16777215],["panelWood",r,1,15191739],["wainscot",r,2,14271917],["print",a.m.mural.map,1,16777215]])a.m[n]=new K({uniforms:{finish:{value:t},tint:{value:new ee(o)},scale:{value:l},artwork:{value:n==="print"}},vertexShader:`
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
        }`})}function Ke(a,r,n,t){a.box("metal",r,n,t,.496,1.76,.058),a.box("onyx",r,n,t+.032,.444,1.7,.049);for(const l of[-.17,.17])a.box("metal",r+l,n,t+.064,.014,1.59,.018);for(const l of[-.55,.55])a.box("bronze",r,n+l,t+.12,.078,.065,.23);ze(a,r,n,t+.224,1.08),a.panel("light",r,n,t+.36,2.04,3.16)}function Bo(a,r){a.box("onyx",r,.377,-8.1,1.12,.646,1.17),a.box("bronze",r,.041,-8.1,1.04,.082,1.09),a.box("shadow",r,.704,-8.1,1.09,.014,1.14);for(const t of[.089,.641,.692])a.box("metal",r,t,-8.1,1.135,.018,1.185);for(const t of[-1,1]){a.box("metal",r+t*.506,.367,-8.1+.588,.012,.54,.014);for(const l of[-1,1])a.box("metal",r+t*.083,.367+l*.083,-8.1+.59,.015,.242,.012,0,0,t*l*Math.PI/4)}a.foot(r,-8.1,2.35,2.42),V(a,r,.707,-8.1,2.1+Math.sign(r)*.11,2+Math.sign(r)),V(a,r,.71,-8.1+.3,.95,1)}function Fo(a,r,n){a.cyl("metal",r,5.745,n,1.16,.068,1.16);for(let t=0;t<3;t++){const l=t*Math.PI*2/3,o=r+.35*Math.cos(l),c=n+.35*Math.sin(l),i=1.05+.29*t;a.box("bronze",o,5.715-i/2,c,.018,i,.018),a.cyl("opal",o,5.34-i,c,.31,.75,.31);for(const f of[4.969,5.678,5.727])a.cyl("metal",o,f-i,c,.332,.031,.332)}}function Ce(a,r,n,t,l,o){for(let c=0;c<3;c++){const i=o+c*2.4,f=l*(1-.126*c);a.panel("orchid",r+Math.sin(i)*l*.21,n+.449*f,t+Math.cos(i)*l*.21,f,f,i+.43,.13)}}function Lo(a,r){bo(a);const n=a.group(),{box:t,panel:l,cyl:o,foot:c}=n,i=[];t("polished",0,-.063,-15,30,.12,30),t("oak",0,6.35,-15,30,.24,30),t("teak",0,5.99,-15,5.1,.22,30);for(let e=0;e<12;e++){const p=-1.25-e*2.5;t("oak",0,5.866,p,2.51,.056,2.32);for(const d of[-1,1])t("metal",d*1.18,5.836,p,.018,.014,2.17),t("metal",0,5.836,p+d*1.08,2.37,.014,.018)}for(const e of[-1,1]){t("glow",e*3.24,6.14,-15,1.49,.056,30),t("cream",e*3.49,6.04,-15,1.08,.17,30),t("cream",e*9.16,5.97,-15,10.25,.22,30),t("oak",e*8.76,5.85,-15,7.62,.15,30);for(const p of[2.48,4.04,4.88,12.61])t("metal",e*p,5.86,-15,.033,.062,30);for(let p=0;p<12;p++){const d=-1.25-p*2.5;for(const v of[1.62,6.22,10.7]){const u=v<2?5.87:5.77;o("pewter",e*v,u,d,.215,.041,.215),o("glow",e*v,u-.023,d,.14,.012,.14)}}}for(const e of[-1,1]){t("stone",e*14.6,3,-15,.55,6,30),t("marble",e*3.65,.003,-15,.29,.013,30),t("bronze",e*3.37,.003,-15,.045,.013,30),t("metal",e*3.89,.003,-15,.055,.013,30);for(let p=0;p<5;p++){const d=-3-p*6,v=e*5.15;t("sandstone",v,3,d,1.28,6,1.4);for(const h of[.32,3.8,5.56])t("bronze",v,h,d,1.3,.014,1.42);if(t("onyx",v,.14,d,1.34,.28,1.46),t("metal",v,.292,d,1.36,.036,1.47),c(v,d,4,4),Ke(n,v,2.32,d+.71),l("light",v,.017,d+1.25,3.8,4,0,-Math.PI/2),p===3||p===4&&e<0)continue;const u=e*8.5;(p===1||p===2)&&Fo(n,u,d),t("rug",u,.013,d,5,.024,4);for(const h of[-1,1]){const m=new te().makeRotationY(-h*1.32);i.push(m.setPosition(u+1.19*h,.026,d))}o("marble",u,.36,d,.85,.08,.85),o("metal",u,.19,d,.3,.35,.3),o("metal",u,.59,d,.05,.42,.05),o("opal",u,.93,d,.52,.44,.52);for(const h of[.71,1.15])o("metal",u,h,d,.53,.014,.53);if(l("light",u,.96,d+.28,1.28,1.28),c(u,d,3,2),p!==3){o("onyx",e*5.14,.46,d+1.4,.77,.95,.77);for(const h of[.13,.855,.926])o("metal",e*5.14,h,d+1.4,.792,.024,.792);V(n,e*5.14,.87,d+1.4,1.86,p)}}t("stone",e*8.3,3,-30,13.15,6,.4),t("oak",e*8.3,3,-29.75,11.6,5.65,.17),l("mural",e*8.3,3.2,-29.62,10.3,4.44);for(const p of[.96,5.44])t("metal",e*8.3,p,-29.597,10.4,.046,.066);for(const p of[-5.17,-2.58,0,2.58,5.17])t("metal",e*8.3+p,3.2,-29.596,.038,4.44,.059);t("onyx",e*3.15,.65,-26,.59,1.3,6),t("metal",e*3.15,1.28,-26,.612,.07,6.025);for(let p=0;p<11;p++)V(n,e*3.15,1.24,-23.28-p*.53,.54+.1*Math.sin(4*p),p)}for(const e of[-1,1]){const p=e*3.32;t("sandstone",p,.47,-15,1.28,.94,5.28),t("onyx",p,1.023,-15,1.18,.225,5.14),t("shadow",p,1.139,-15,1.14,.018,5.12);for(const d of[-1,1]){t("metal",p+d*.575,1.161,-15,.048,.075,5.16),t("metal",p,1.161,-15+d*2.55,1.15,.075,.059);for(let v=0;v<10;v++){const u=-12.777-v*.49,h=.36+.082*Math.cos(.67*v+d);l("jasmine",p+.342*d,1.116+h*.42,u,.6,h,d*1.15)}}t("metal",p,.062,-15,1.315,.12,5.3),c(p,-15,2.75,7.25);for(let d=0;d<8;d++)Ce(n,p,1.12,-12.83-d*.62,.74+.13*Math.cos(d*3+e),d*1.35+e);t("sandstone",e*3.8,3,-18.75,1.48,6,1.63);for(const d of[.32,3.88,5.56])t("bronze",e*3.8,d,-18.75,1.5,.018,1.65);Ke(n,e*3.8,2.92,-17.92);for(let d=0;d<24;d++)t("oak",e*2.676,.525,-12.53-.214*d,.045,.76,.162);t("metal",e*2.65,.914,-15,.028,.033,5.25),t("shade",e*2.654,.142,-15,.028,.019,5.16),l("light",e*3.8,.023,-17.64,2.3,2.83,0,-Math.PI/2)}t("sandstone",0,3.545,-18.75,6.32,.69,1.5),t("metal",0,3.902,-18.75,6.32,.044,1.55);for(const e of[-1,1])l("light",e*2.65,.025,-15,2.1,7.6,0,-Math.PI/2),t("onyx",e*2.85,.005,-14.93,.13,.009,29.83),t("metal",e*2.73,.005,-14.93,.022,.01,29.83);t("glow",0,3.183,-18.1,6.32,.029,.042),t("oak",0,4.92,-19.57,6.32,2.13,.16),l("diffuser",0,4.92,-19.45,5.86,1.96);for(let e=-18;e<=18;e++)t("bronze",e*.16,4.92,-19.4,.03,2,.078);for(const e of[-1,1])t("metal",e*2.95,4.91,-19.35,.056,2.03,.09),t("oak",e*2.72,4.91,-19.24,.39,2.03,.12),t("metal",e*2.5,4.91,-19.18,.035,2.03,.061),t("metal",e*2.5,3.54,-17.986,.026,.52,.04);for(const e of[3.99,5.76])t("metal",0,e,-19.28,5.03,.043,.042);t("onyx",0,3.969,-18.67,2.86,.119,1.14),t("metal",0,4.044,-18.67,2.77,.038,1.1),o("bronze",0,4.1,-18.67,.9,.096,.9),t("oak",0,3.54,-17.982,4.88,.53,.06);for(const e of[3.27,3.81])t("metal",0,e,-17.94,4.91,.018,.024);n.print("G R A N D    H Y A T T",0,3.55,-17.94,2.64,.365),n.root.add(st(a));for(let e=0;e<17;e++)if(t("stone",-8,.093*e,-18.1-e*.34,5,.19*(e+1),.36),t("metal",-8,.186*e+.09,-17.92-e*.34,5,.022,.04),!(e%2))for(const p of[-10.3,-8,-5.7])o("bronze",p,.61+.186*e,-18.1-e*.34,.043,1.04,.043);for(const e of[-10.3,-8,-5.7])t("metal",e,2.6,-20.82,.09,.075,6.45,0,.5);t("stone",-8,3.08,-25.05,5,.18,2.85),t("oak",-8,1.5,-25.05,5,3,2.85),t("oak",-10.61,3.065,-26.62,7.32,.34,5.85),t("glow",-10.61,2.86,-23.66,7.33,.066,.09);for(let e=0;e<17;e++){const p=-14+e*.197;o("metal",p,3.77,-23.73,.035,1.2,.035)}t("bronze",-12.39,4.36,-23.73,3.33,.065,.085),t("onyx",-10.69,.44,-18.5,1.06,.88,3.54);for(let e=0;e<5;e++)Ce(n,-10.69,.88,-17.24-.63*e,.62+.14*Math.sin(e*4),e*3.44);t("oak",-14.19,3,-17.8,.16,5.71,9.7);for(let e=0;e<42;e++)t("bronze",-14.05,3,-22.4+e*.226,.14,5.5,.043);l("mural",-14.02,3.2,-19.61,6.54,3.68,Math.PI/2);for(const e of[-1,1])Bo(n,e*3.31);t("marble",7,.59,-20.6,5.4,1.17,1.35),t("glow",7,1.15,-20.6,5.45,.05,1.41),t("oak",7,1.24,-20.6,5.6,.13,1.5),t("onyx",7,.1,-20.6,5.44,.2,1.38);for(let e=0;e<35;e++)t("bronze",4.45+e*.15,.65,-19.9,.04,.91,.064);for(const e of[5.7,8.3])o("metal",e,1.46,-20.67,.042,.35,.042),t("iron",e,1.68,-20.64,.61,.38,.05,0,-.15),t("metal",e,1.32,-20.64,.39,.021,.24);o("onyx",7,1.46,-20.38,.36,.35,.36),Ce(n,7,1.59,-20.38,.68,.37);for(const e of[-1,1])for(const p of[-5,-11,-25]){t("oak",e*14.23,2.85,p,.14,5.7,5.67),l("mural",e*14.14,2.97,p,4.53,2.67,-e*Math.PI/2);for(const d of[1.63,4.31])t("metal",e*14.11,d,p,.117,.025,4.6);t("glow",e*14.1,4.53,p,.04,.046,4.7)}t("oak",0,4.82,-30,3.7,2.43,.5),t("metal",0,3.55,-29.7,3.65,.085,.33);for(const e of[-1,1])t("oak",e*2.04,2.92,-29.71,.4,5.84,.29),t("metal",e*1.86,2.92,-29.54,.044,5.84,.081),t("metal",e*2.23,2.92,-29.54,.044,5.84,.081),ze(n,e*2.04,2.34,-29.425,1.35),l("light",e*2.04,2.34,-29.25,1.51,3.65);for(const e of[3.86,4.78])t("metal",0,e,-29.712,3.36,.023,.09);n.print("G U E S T    R O O M S",0,4.29,-29.69,2.76,.46);const f=n.finish();Io(a,f);for(const e of f.children)e.castShadow=!1,(e.material===a.m.bronze||e.material===a.m.shadow)&&e.layers.set(1);const s=new Ie;return f.add(s),r.updateMatrixWorld(),r.traverse(e=>{if(!e.isMesh)return;const p=new ne(e.geometry,e.material,i.length);i.forEach((d,v)=>p.setMatrixAt(v,d.clone().multiply(e.matrixWorld))),p.layers.set(1),s.add(p)}),{hall:f,seating:s}}function To(a){Do(a);const r=a.group(),{box:n,panel:t,cyl:l}=r;n("oak",0,-.075,-42.5,3.68,.14,25),n("cream",0,3.68,-42.5,3.68,.17,25),n("carpet",0,.001,-42.49,2.67,.009,24.98);for(let f=0;f<6;f++){const s=-32.12-f*4.14;for(const e of[-1,1]){n("wallSilk",e*1.88,1.8,s,.15,3.61,4.14),n("panelWood",e*1.79,1.75,s,.07,3.57,1.87),n("shadow",e*1.73,1.29,s,.08,2.58,1.33),n("panelWood",e*1.68,1.25,s,.06,2.49,1.21);for(const d of[-1,1])n("metal",e*1.68,1.29,s+d*.66,.06,2.58,.024),n("metal",e*1.64,1.25,s+d*.54,.021,2.28,.014);for(const d of[.115,.91,2.385])n("metal",e*1.64,d,s,.021,.014,1.09);n("metal",e*1.64,1.18,s+.5,.05,.34,.132),n("onyx",e*1.602,1.18,s+.5,.041,.3,.112),n("shade",e*1.58,1.291,s+.5,.006,.007,.065),n("metal",e*1.64,1.66,s,.042,.042,.042),n("wainscot",e*1.79,.71,s,.076,.97,4.14);for(const d of[-1,1]){const v=s+1.5*d;for(const u of[.32,1.1])n("bronze",1.742*e,u,v,.023,.018,.91);for(const u of[-.45,.45])n("bronze",1.742*e,.71,v+u,.023,.79,.018)}n("metal",e*1.77,1.21,s,.11,.031,4.14),n("metal",e*1.77,.235,s,.12,.015,4.14),n("onyx",e*1.78,3.47,s,.16,.19,4.14);const p=s-1.47;n("oak",e*1.78,2.12,p,.079,1.26,.83),n("metal",e*1.735,2.12,p,.027,1.21,.79),n("linen",e*1.712,2.12,p,.023,1.16,.74),t("print",e*1.699,2.12,p,.58,.97,-e*Math.PI/2),n("metal",e*1.69,2.83,p,.22,.044,.56),n("shade",e*1.598,2.802,p,.033,.023,.51),n("metal",e*1.565,1.12,s+.44,.12,.047,.31),n("bronze",e*1.77,.117,s,.2,.23,4.16),n("metal",e*1.78,1.85,s+1.46,.15,1.08,.284),n("onyx",e*1.7,1.85,s+1.46,.041,1.023,.222),ze(r,e*1.61,1.85,s+1.46,.655),t("light",e*1.52,1.86,s+1.46,1.33,2.27,-e*Math.PI/2),n("bronze",e*1.3,.012,s,.045,.009,4.14),n("shade",e*1.646,.08,s,.031,.015,4.14),n("metal",e*1.677,3.36,s,.094,.026,4.14),n("metal",e*1.31,3.43,s,.031,.03,4.14),n("glow",e*1.47,3.41,s,.09,.09,4.15)}n("oak",0,3.54,s,2.77,.2,4.09);for(const e of[-1,1])l("metal",0,3.425,s+e*1.03,.219,.039,.219),l("glow",0,3.4,s+e*1.03,.143,.023,.143),t("light",0,3.381,s+e*1.03,1.4,1.4,0,Math.PI/2)}for(const f of[-1,1]){n("oak",f*1.24,1.8,-55,1.22,3.61,.19);for(let s=0;s<13;s++)n("bronze",f*(.82+s*.076),1.8,-54.884,.029,3.58,.047);n("metal",f*.65,1.35,-54.91,.085,2.7,.22),n("bronze",f*1.26,1.74,-54.76,.21,1.18,.2),ze(r,f*1.26,1.75,-54.615,.929),t("light",f*1.26,1.7,-54.47,1.24,2.72)}n("oak",0,3.14,-55,1.45,.95,.21),n("metal",0,2.66,-54.87,1.42,.118,.21);const o=r.finish(),{m:c}=a,i=o.children.filter(f=>[c.onyx,c.print,c.linen,c.shade].includes(f.material)||f.geometry.type==="CylinderGeometry"&&[c.metal,c.bronze].includes(f.material));for(const f of o.children)[a.m.oak,a.m.wallSilk,a.m.glow,a.m.carpet].includes(f.material)?f.layers.set(0):f.layers.set(1),f.castShadow=!1,f.material===a.m.wallSilk&&(f.renderOrder=1);return{passage:o,passageDetails:i}}function Ao(a,r){a.material("enamel",{color:1201240,map:a.m.metal.map,roughness:.31,metalness:.28});const n=a.group(),{box:t,print:l,cyl:o,round:c}=n;t("oak",.62,1.3,0,1.24,2.6,.095);for(let f of[.075,1.165])t("metal",f,1.3,.049,.01,2.6,.007);for(let f of[.35,2.24])t("metal",.62,f,.049,1.1,.009,.007);t("metal",.62,1.76,.057,.66,.35,.026),t("enamel",.62,1.76,.071,.63,.32,.018);for(const f of[-.29,.29]){t("metal",.62+f,1.76,.081,.004,.277,.003);for(const s of[-.139,.139])o("metal",.62+f,1.76+s,.083,.017,.01,.017,0,Math.PI/2)}for(const f of[1.621,1.899])t("metal",.62,f,.081,.58,.004,.003);l(r||"Suite",.62,1.76,.083,(r==null?void 0:r.length)>4?.91:1.46,.236);for(const f of[.19,1.3,2.39])o("bronze",.006,f,.054,.032,.164,.032);c("metal",1.075,1.18,.083,.14,.39,.089),c("iron",1.075,1.277,.121,.113,.158,.036),o("metal",1.075,1.094,.165,.059,.103,.059,0,Math.PI/2),c("metal",.995,1.094,.218,.232,.039,.053),o("bronze",1.075,1.255,.139,.062,.004,.062,0,Math.PI/2),o("iron",1.075,1.255,.142,.055,.004,.055,0,Math.PI/2),t("shade",1.075,1.313,.142,.066,.008,.018),o("metal",.62,1.49,.065,.027,.073,.027,0,Math.PI/2),o("iron",.62,1.49,.102,.017,.005,.017,0,Math.PI/2);const i=n.finish();return i.position.set(-.62,0,-55),i}function Re(a){const r=[],n=new te;a.traverse(o=>{if(!o.isInstancedMesh||!o.frustumCulled||o.count<4||o.instanceColor)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();const c=o.count,i=[],f=new Lt;for(let s=0;s<c;s++){o.getMatrixAt(s,n);const e=o.geometry.boundingBox.clone().applyMatrix4(n);o.layers.isEnabled(0)&&(e.min.y=Math.min(e.min.y,.028-e.max.y)),i.push(e),f.union(e)}o.frustumCulled=!1,o.instanceMatrix.setUsage(Tt),r.push({mesh:o,objects:i,bounds:f,original:o.instanceMatrix.array.slice(),order:Uint32Array.from(i,(s,e)=>e)})});const t=new at,l=new te;return o=>{t.setFromProjectionMatrix(l.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(const{mesh:c,objects:i,bounds:f,original:s,order:e}of r){if(!c.visible)continue;const p=c.instanceMatrix;let d=0,v=-1,u=-1;if(t.intersectsBox(f)){for(let h=0;h<i.length;h++)if(t.intersectsBox(i[h])){if(e[d]!==h){e[d]=h;for(let m=0;m<16;m++)p.array[d*16+m]=s[h*16+m];v<0&&(v=d),u=d}d++}}c.count=d,v>=0&&(p.addUpdateRange(v*16,(u-v+1)*16),p.needsUpdate=!0)}}}function Go(a){const r=[],n=[],t=[],l=[],{sin:o,cos:c,PI:i}=Math,f=i*2,s=0,e=1,p=2,d=3,v=4;function u(D,j,w,M,C=0,R=0){r.push(D,j*.82,w),n.push(M,C,R)}function h(D,j,w,M=t){M.push(D,j,D+w,j,j+w,D+w)}function m(D,j,w,M,C){for(let R=0;R<C.length;R++){const[B,P]=C[R],G=r.length/3;for(let z=0;z<M;z++){const y=f*z/M;if(u(D+P*c(y),-B,j+P*o(y),w,z/M,R),R){const F=G-M+z;h(F,G-M+(z+1)%M,M),P>.15&&z%4===0&&h(F,G-M+(z+4)%M,M,l)}}}}function g(D,j,w,M,C){m(D,j,s,4,[[w,.006],[M-.185,.006],[M-.16,C*.58]]),m(D,j,v,6,[[M-.17,.01],[M-.08,C],[M,.004]])}for(const[D,[j,w,M]]of[[19,1.61,.42],[15,1.24,.8],[11,.88,1.17],[8,.55,1.47]].entries()){m(0,0,s,48,[[.008,w+.038],[.075,w+.038],[.092,w+.02],[.092,w-.036],[.008,w-.036]]);for(let C=0;C<j;C++){const R=f*C/j+D*.59,B=[e,d,p,d,s][(C+2*D)%5],P=M+.085*o(3*R),G=w*c(R),z=w*o(R);m(G,z,s,4,[[.08,.006],[P-.043,.006],[P,.04],[P+.039,.022]]);for(let F=0;F<=9;F++){const I=F/9,U=o(i*I),q=R+.46*I;for(let X=0;X<=6;X++){const J=X/3-1,se=J*(.009+.225*U**.74),fe=w-.34*I**1.8+.122*(1-J*J)*U,S=-P-.021-.89*I+.24*I*I+.34*se,N=r.length/3;u(fe*c(q)-se*o(q),S,fe*o(q)+se*c(q),B,J,I),F&&X&&h(N-8,N-7,7),F&&X&&F%3===0&&X%3===0&&h(N-24,N-21,21,l)}}const y=R+i/j;g(w*c(y),w*o(y),.08,P+.66+.19*c(4*y),.048)}}for(const[D,j,w]of[[32,1.819,.82],[18,.41,2.14]]){m(0,0,s,64,[[0,j+.034],[.104,j+.034],[.104,j-.034],[0,j-.034]]),m(0,0,d,64,[[.041,j+.037],[.07,j+.037]]);for(let M=0;M<D;M++){const C=f*M/D;g(j*c(C),j*o(C),.1,w+.176*c(4*C),.054)}}m(0,0,d,24,[[.05,.23],[1.69,.34],[1.97,.27],[2.22,.07]]);for(let D=0;D<3;D++){const j=.335-D*.073,w=1.871+D*.137;m(0,0,s,24,[[w,j],[w+.039,j],[w+.066,j-.074]])}g(0,0,2.1,2.48,.11);const x=new _e;x.setIndex(t),x.setAttribute("position",new Me(r,3)),x.setAttribute("finish",new Me(n,3)),x.computeVertexNormals();const b=new K({side:re,vertexShader:`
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
      }`});a.owned.push(x,b);const k=new ce(x,b);k.position.set(0,5.83,-7.87),k.layers.set(1);const _=new _e;_.setIndex(l);for(const[D,j]of Object.entries(x.attributes))_.setAttribute(D,j);const O=new ce(_,b);return O.layers.set(2),k.add(O),a.owned.push(_),k}const Eo=A.lazy(()=>(ae.preload("/assets/arrival/packed/salon.glb"),Le.preload(Te,"/assets/arrival/city.webp"),Ut.preload(["diff","nor_gl","arm"].map(a=>"/assets/hotel/oak-"+a+".jpg")),ae.preload("/assets/hotel/furniture.glb"),Vt(()=>import("./Suite-DtHDNLyS.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21])))),lt=["daybreak","district","court-day","wings","crowns","flats","cloudbank","cloud","treetops","roofscape","interiors","ficus","frangipani","bloom","grass",...Kt];var Je;const le=((Je=navigator.connection)==null?void 0:Je.saveData)||(navigator.deviceMemory||8)<=4||matchMedia("(max-width: 820px), (pointer: coarse) and (max-width: 1100px)").matches,Oo=new Set(["calacatta","grove","runner","cloud","cloudbank","court-day","district","wings","crowns","flats","heliconia","interiors","jasmine","orchid","outlook","palm","rain","treetops"]),ct=lt.map(a=>"/assets/arrival/"+(le&&Oo.has(a)?"compact/":"")+a+".webp"),ft=le?"/assets/arrival/compact/sunrise.hdr":"/assets/hotel/sunrise.hdr",xe=["oasis","court-lantern","lounge"].map(a=>"/assets/arrival/packed/"+a+".glb");class Wo extends A.Component{constructor(){super(...arguments);Ne(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(){this.props.onFallback()}render(){return this.state.failed?null:this.props.children}}const Uo=new Fe(-116,99,59),Vo=new Fe(36,57,-24);function No({motion:a,plan:r,view:n,number:t,active:l,pins:o,pinLayer:c,onReady:i,onSuiteReady:f}){const s=Le(Te,ct),e=A.useMemo(()=>Object.fromEntries(lt.map((z,y)=>[z,s[y]])),[s]),{scene:p}=ae(xe[0]),{scene:d}=ae(xe[1]),{scene:v}=ae(xe[2]),{invalidate:u,advance:h,gl:m,scene:g,camera:x,size:b,setDpr:k}=Ot(),_=A.useRef({}),[O,D]=A.useState(()=>!!r&&a.p>=.61),j=A.useMemo(()=>()=>{u(),f==null||f()},[u,f]);A.useLayoutEffect(()=>{const z=m.domElement.closest(".mh-stage").offsetLeft,y=_.current;y.rail=z,y.cameraPath=qt(Xt(b.width,b.height,z),n||void 0),y.cameraPose=[],u()},[m,b.width,b.height,n,u]);const w=A.useMemo(()=>{const z=Ye(e,!0),y=Mo(z,d,p);Po(z,e,[y.facade,y.woods,y.portico,y.garden]);const F=Lo(z,v),{passage:I,passageDetails:U}=To(z);return{...y,kit:z,...F,passage:I,passageDetails:U,canopy:Go(z),viewPortico:Re(y.portico),viewHall:Re(F.hall),viewPassage:Re(I)}},[e,d,p,v]),M=A.useMemo(()=>{const z=Ye(e),y=Ao(z,t),F=y.children.filter(I=>I.material!==z.m.oak);return{kit:z,mesh:y,details:F}},[e,t]);A.useEffect(()=>()=>w.kit.dispose(),[w]),A.useEffect(()=>()=>M.kit.dispose(),[M]);const C=A.useRef(),R=A.useRef(),B=A.useRef(),P=A.useRef(),G=A.useMemo(()=>to(le),[]);return A.useEffect(()=>()=>{G.geometry.dispose(),G.dispose()},[G]),A.useLayoutEffect(()=>{if(a.p>=.032||!m.extensions.has("KHR_parallel_shader_compile"))return;const z=_.current;let y;return z.compiling=!0,y=requestAnimationFrame(()=>{m.compile(g,x);const F=performance.now();function I(){if(performance.now()-F<6e3&&m.info.programs.some(U=>U.isReady&&!U.isReady())){y=requestAnimationFrame(I);return}z.compiling=!1,u()}I()}),()=>{cancelAnimationFrame(y),z.compiling=!1}},[m,g,x,a,u]),A.useLayoutEffect(()=>{a.invalidate=u,a.draw=()=>h(performance.now(),!1),x.rotation.order="YXZ",x.layers.enable(1),C.current.shadow.camera.layers.enable(1);const{width:z,height:y}=b,F=Yt(z,y,window.devicePixelRatio||1,le,Math.min(m.capabilities.maxTextureSize,m.getContext().getParameter(m.getContext().MAX_RENDERBUFFER_SIZE)));return Object.assign(_.current,{budget:F,roomBudget:$t(z,y,F),level:1,pressure:0,steady:0,busy:!1,constrained:!1}),k(F[0]),u(),()=>{cancelAnimationFrame(_.current.readyFrame),_.current.readyFrame=0,delete a.draw,delete a.invalidate,clearTimeout(_.current.id)}},[a,h,u,b.width,b.height,k]),ot(()=>{var Ve;const z=performance.now(),y=_.current,F=z-y.last;y.last=z;const I=a.look||0,U=y.yaw||0,q=a.reduced?1:-Math.expm1(-Math.min(F||16,45)/(I?48:100)),X=Math.abs(U-I)<5e-4?I:U+(I-U)*q;y.yaw=X;let J=X!==I;const se=a.reduced?1:-Math.expm1(-Math.min(F||16,48)/32);if(a.p===1)for(const E of["orbit","tilt"]){const W=a[E+"Goal"]??a[E],H=W-a[E];Math.abs(H)<35e-5?a[E]=W:(a[E]+=H*se,J=!0)}y.settling=J,J&&u();const fe=y.pose!==void 0&&(y.pose!==a.p||X!==U||y.orbit!==a.orbit||y.tilt!==a.tilt);if(y.pose=a.p,y.orbit=a.orbit,y.tilt=a.tilt,fe){const E=y.level;y.busy&&Ht(y,z-y.lastMove,a.interval),y.lastMove=z;const W=a.p>=.86?y.roomBudget:y.budget;(!y.busy||y.level!==E||W!==y.motionBudget)&&k(W[y.level]),y.motionBudget=W,y.busy||(y.busy=!0,y.id=setTimeout(function H(){const oe=320-(performance.now()-y.lastMove);if(oe>0||a.scrolling||y.settling){y.id=setTimeout(H,Math.max(48,oe));return}y.busy=!1,y.pressure=0,k(y.budget[0]),u()},320))}const S=a.p,N=L(.395,.48,S),Q=L(.91,.956,S);(Ve=g.background)!=null&&Ve.isColor&&g.background.setRGB(.79-.782*Q,.76-.738*Q,.68-.643*Q),r&&!O&&S>=.12&&D(!0);const pt=.73+.08*L(.16,.36,S);w.dusk.value=pt;const Ae=y.compiling&&S<.032,$=!Ae&&!y.shadow&&S<.032;G.material.uniforms.strength.value=L(.305,.344,S)*(1-L(.586,.64,S)),G.visible=$||G.material.uniforms.strength.value>0,G.userData.constrained=y.busy&&!$&&(y.constrained||y.level>=2||a.interval<10);const pe=y.rail*(S>=Pe?1:L(.146,Pe,S));y.railOffset=pe;const de=Math.max(0,Math.floor(pe)-2);m.setScissorTest(de>0),de&&m.setScissor(de,0,b.width-de,b.height);const ie=y.cameraPath(S,a.orbit,a.tilt,y.cameraPose);x.position.fromArray(ie),x.lookAt(ie[3],ie[4],ie[5]);const Ge=(n==null?void 0:n.key)==="washroom",dt=.26+.46*L(.4,.49,S)+(Ge?1.51:.53)*L(.858,.894,S),ut=1-L(.765,.818,S)+L(.844,.885,S),Ee=X*dt*ut*L(.16,Pe,S)*(1-L(.91,.934,S));x.rotation.y+=Ee,Ge&&(x.rotation.x-=.35*L(1.54,2.22,-Ee)),x.fov=ie[6],x.near=.035+.78*(1-L(.26,.4,S));const ue=b.width-pe,Se=L(.762,.82,S)*(1-L(.82,.873,S));let Oe=0,We=0;if(Se>0)if(b.width>800){const E=.45*ue-Math.min(370,.42*ue);Oe=we.clamp(.2*b.height-E,0,ue*.21)}else We=b.height*(.17+.11*(1-L(620,820,b.height)));const Ue=(r==null?void 0:r.ensuite)&&b.width<=670&&b.height>580?L(.94,1,S):0,ht=b.height<710?47:62,mt=r!=null&&r.ensuite&&b.height<=580?L(.94,1,S):0;x.zoom=1-Ue*.16*(1-L(620,812,b.height))-.068*mt,x.setViewOffset(ue,b.height,Oe*Se-pe,We*Se-Ue*ht,b.width,b.height),g.fog.near=115,g.fog.far=870,g.fog.color.setRGB(.31,.38,.5);const he=!$&&S<.032;if(w.woods.visible=!he&&x.position.z>39,w.facade.visible=!he&&x.position.z>8.5,w.portico.visible=!he&&S<.47,w.garden.visible=!he&&S<.391,w.upper.visible=x.position.y>26,w.rear.visible=x.position.y>25.6,w.portico.visible&&(w.lanterns.update(x,m.domElement.height),$||w.viewPortico(x)),w.slides.forEach((E,W)=>{E.visible=w.portico.visible,E.position.x=(W?1:-1)*(1+2.04*L(.401,.456,S))}),w.hall.visible=$||S>.296&&S<.658,w.canopy.visible=$||S>.305&&S<.521,w.passage.visible=$||S>.296&&S<.922,M.mesh.visible=w.passage.visible,w.seating.visible=$||S>.361,!$&&w.passage.visible){w.portico.visible||x.updateMatrixWorld(),w.hall.visible&&w.viewHall(x);const E=x.position.z;for(const W of w.passageDetails)W.visible=E<-10;for(const W of M.details)W.visible=E<-29;w.viewPassage(x)}const vt=(r==null?void 0:r.key)==="compact"?L(.888,.906,S):0;if(M.mesh.rotation.y=r?1.53*L(.823,.864,S)*(1-vt):0,Ae)return;y.readyFrame||(y.readyFrame=requestAnimationFrame(()=>i(!0)));const me=S<.34?"court":S<.44?"canopy":x.position.y<((r==null?void 0:r.height)||3)-.22?"inside":S<.976?"lift":"cutaway";if(y.shadow!==me||y.shadowPlan!==n){const E=S<.44,W=me==="court"?115:13,H=C.current,oe=H.target;oe.position.set(0,0,me==="court"?-42:E?5:-59),oe.updateMatrixWorld(),H.position.copy(oe.position).add(E?Uo:Vo),Object.assign(H.shadow.camera,{left:-W,right:W,top:W,bottom:-W}),H.shadow.camera.updateProjectionMatrix(),m.shadowMap.autoUpdate=!1,m.shadowMap.needsUpdate=!0,y.shadow=me,y.shadowPlan=n}const ve=L(.18,.39,S)*(1-N);R.current.color.setRGB(.77+.23*N,.92-.12*ve,1-.17*N),C.current.color.setRGB(1,.83,.72-.069*N);const ke=L(.83,.89,S);R.current.intensity=.94-.3*ve-N*.29+Q*.16,R.current.color.b+=.17*ke;const gt=1-L(.4,.439,S)+L(.441,.494,S);if(C.current.intensity=gt*(2.04-1.19*ve-N*1.68+Q*.88),S>=.62){if(r!=null&&r.ensuite&&S>=.89){const E=r.ensuite,W=Math.sign(E.cx-E.partitionX)||1;P.current.position.set(E.cx+W*.225,2.47,-55+E.front-1.13),P.current.intensity=4.7*L(.89,.901,S)*(1-.65*Q)}else P.current.position.set(0,2.9,-53.8),P.current.intensity=7*(1-ke);B.current.position.set((n==null?void 0:n.cx)??0,2.62,((n==null?void 0:n.cz)??0)-55),B.current.intensity=5.7*ke}else{const E=1-L(.57,.62,S);B.current.position.set(0,4.9,-14.6),B.current.intensity=33*E,P.current.position.set(0,4.25,-24),P.current.intensity=39*E}g.environmentIntensity=.54-.21*ve-N*.23+Q*.22,m.toneMappingExposure=.86+N*.21,m.domElement.dataset.progress=S.toFixed(6)},-1),T.jsxs(T.Fragment,{children:[T.jsx("color",{attach:"background",args:["#e6e2d7"]}),T.jsx("fog",{attach:"fog",args:["#ced4c6",79,344]}),T.jsx(ro,{motion:a,timing:_,maps:e}),T.jsx(Wt,{files:ft}),T.jsx("hemisphereLight",{ref:R,color:"#fff6eb",groundColor:"#af896f"}),T.jsx("directionalLight",{ref:C,position:[40,60,25],color:"#ffebd0",castShadow:!0,"shadow-mapSize":le?[1024,1024]:[2048,2048],"shadow-camera-far":340,"shadow-normalBias":.026,"shadow-bias":-35e-5}),T.jsx("primitive",{object:G}),T.jsx("primitive",{object:w.canopy}),T.jsx("pointLight",{ref:B,color:"#ffebd1",distance:15}),T.jsx("pointLight",{ref:P,color:"#ffdeac",distance:14}),[w.woods,w.facade,w.portico,w.garden,...w.slides,w.hall,w.passage,M.mesh].map(z=>T.jsx("primitive",{object:z},z.uuid)),r&&O&&T.jsx(A.Suspense,{fallback:null,children:T.jsx(Eo,{maps:e,plan:r,view:n,motion:a,active:l&&o,pinLayer:c,onReady:j})})]})}const qo=A.memo(function(r){const n=A.useRef(null),t=A.useRef(null);return T.jsx(Wo,{onFallback:r.onFallback,children:T.jsxs("div",{className:r.canLook?"mh-canvas mh-can-look":"mh-canvas",onPointerDown:l=>{!l.isPrimary||l.button!==0||l.target.tagName!=="CANVAS"||(n.current={room:r.active,id:l.pointerId,x:l.clientX,y:l.clientY,orbit:r.motion.orbit,tilt:r.motion.tilt},l.currentTarget.setPointerCapture(l.pointerId))},onPointerMove:l=>{var f,s,e,p;const o=n.current;if(!o||o.id!==l.pointerId||o.room!==r.active)return;if(!r.active){const d=l.clientX-o.x;r.motion.look=we.clamp(d/Math.min(window.innerWidth*.4,450),-1,1),(s=(f=r.motion).invalidate)==null||s.call(f);return}const c=o.orbit-(l.clientX-o.x)*.009,i=l.pointerType==="touch"?o.tilt:we.clamp(o.tilt+(l.clientY-o.y)*.003,-.32,.41);r.motion.orbitGoal=c,r.motion.tiltGoal=i,(p=(e=r.motion).invalidate)==null||p.call(e)},onLostPointerCapture:()=>{var l,o;n.current=null,r.motion.look=0,(o=(l=r.motion).invalidate)==null||o.call(l)},children:[T.jsx(At,{style:{pointerEvents:r.canLook||r.active?"auto":"none"},shadows:"soft",frameloop:"demand",resize:{scroll:!1},dpr:[1,2],gl:{antialias:!1,powerPreference:"high-performance",toneMapping:Gt},onCreated:({gl:l})=>{l.domElement.addEventListener("webglcontextlost",r.onFallback,{once:!0}),Le.preload(Te,ct),Et.preload({files:ft});for(const o of xe)ae.preload(o)},camera:{position:[0,50,110],near:.035,far:860},children:T.jsx(A.Suspense,{fallback:null,children:T.jsx(No,{...r,pinLayer:t})})}),r.active&&r.pins&&r.plan&&T.jsx(Nt,{layer:t,items:r.view.items,report:r.report})]})})}),Jo=Object.freeze(Object.defineProperty({__proto__:null,default:qo},Symbol.toStringTag,{value:"Module"}));export{Jo as S,V as g,Z as p,Ye as s,Jt as w};
