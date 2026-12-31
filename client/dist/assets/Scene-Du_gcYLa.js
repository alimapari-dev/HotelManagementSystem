const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Suite-CpibKGYi.js","assets/react-vendor-B5IvzvHR.js","assets/GuestPanel-CqzkAR-X.js","assets/three-vendor-DrdpehBK.js","assets/index-CWa3Ouj1.js","assets/index-CWonjJva.css","assets/useRoomSocket-D6SypUgi.js","assets/api-oEtXVuKs.js","assets/HotelBrand-DHVD_rcI.js","assets/HotelBrand-Dvmrlq4E.css","assets/menu-DVSr24T9.js","assets/ownerModelPalette-CiUnQYOV.js","assets/plus-Bxrq_dZx.js","assets/box-B-TuuATe.js","assets/chevron-right-bZhD_b1M.js","assets/key-round-V8blS1jG.js","assets/GuestPanel-BHvR27ot.css","assets/roomAssets-DKIBTzyH.js","assets/earcut-DvxMIieZ.js"])))=>i.map(i=>d[i]);
var vt=Object.defineProperty;var gt=(a,s,n)=>s in a?vt(a,s,{enumerable:!0,configurable:!0,writable:!0,value:n}):a[s]=n;var Ve=(a,s,n)=>gt(a,typeof s!="symbol"?s+"":s,n);import{j as Q,k as yt,n as xt,S as Je,o as bt,p as wt,G as _e,q as Ie,r as Mt,t as De,v as zt,P as xe,I as re,R as Qe,D as se,A as et,w as St,L as kt,x as K,c as tt,a as be,y as ee,F as ot,z as Pt,V as Be,J as jt,B as Re,K as we,N as ce,T as Ne,Q as Ct,U as Rt,W as _t,X as qe,Y as It,Z as Dt,$ as Bt,C as Ft,a0 as Lt,a1 as Fe,a2 as Le,a3 as Tt,g as ne,u as At,E as Gt,b as Et,_ as Ot}from"./three-vendor-DrdpehBK.js";import{b as G,j as T}from"./react-vendor-B5IvzvHR.js";import{e as L,R as Wt,c as Ut,l as Vt,S as ke}from"./GuestPanel-CqzkAR-X.js";function Nt(a,s,n,t,l){const o=a*s,c=Math.min(l/a,l/s),i=e=>Math.min(c,Math.sqrt(e/o)),f=Math.min(i(t?32e5:7680*4320),Math.min(2.25,Math.max(n,Math.min(1.5,i(33e5))))),r=Math.min(f,Math.max(n,1),i(t?83e4:166e4));return[f,r,Math.min(r*.85,i(t?56e4:118e4)),Math.min(r*.68,i(t?36e4:72e4))]}function qt(a,s,n){const t=a*s,l=[1/0,64e4,43e4,28e4];return n.map((o,c)=>Math.min(o,Math.sqrt(l[c]/t)))}function Xt(a,s,n){if(s<1||s>250)return;const t=s/Math.max(1,n||1e3/60),l=t>1.45,o=l?Math.min(4,Math.round(t)):-.5;a.pressure=Math.min(8,Math.max(0,a.pressure+o)),a.steady=l?0:a.steady+1,a.pressure>=8&&a.level<3?(a.level++,a.pressure=0):a.pressure>=8&&a.level===3?a.constrained=!0:a.steady>=100&&a.steady*(n||1e3/60)>=800&&a.level>1&&(a.constrained=!1,a.level--,a.steady=0)}function Yt(a,s,n,t,l){return!l||!a||s-a.time>=48?!0:Math.abs(n-a.z)>.42||Math.abs(t-a.yaw)>.024}const at=["palm","rain","heliconia","jasmine","orchid"],$t=["travertine","walnut","brass","nero","rug","grove","calacatta","runner","marble","outlook",...at];function Z(a,s,n,t){const l=document.createElement("canvas");l.width=a,l.height=s,n(l.getContext("2d",t),a,s);const o=new wt(l);return o.colorSpace=Je,o.anisotropy=4,o}function Ht(a){const s=Z(256,256,(n,t,l)=>{n.fillStyle="#ebdfcf",n.fillRect(0,0,t,l);for(let o=0;o<t;o+=2)n.fillStyle="rgba(80,59,43,"+(.16+.11*Math.sin(o*1.76))+")",n.fillRect(o,0,1,l),n.fillRect(0,o,t,1);n.fillStyle="#fff9ed66";for(let o=0;o<l;o+=4)for(let c=o%8/2;c<t;c+=4)n.fillRect(c,o,2,1)});return s.wrapS=s.wrapT=Qe,s.repeat.set(4,4),a.owned.push(s),s}function Xe(a,s=!1){const n={},t=[],l={},o=[],c=(h,u,v=!1)=>n[h]=v?new yt(u):new xt(u),i=(h,u=1)=>{const v=a[h].clone();return v.colorSpace=Je,v.wrapS=v.wrapT=bt,v.repeat.set(u,u),v.anisotropy=4,v.needsUpdate=!0,t.push(v),v},f={cream:15917514,linen:16774889,fog:14803160,black:2039323,bronze:7557940,iron:3291193,ivory:16776173,shadow:2759958,coffee:5056281,clay:9915199,velvet:7749169,sand:12296323,green:3760711,moss:6320440,leaf:2442537,fern:7635772,pewter:4279377,ochre:12883809,sea:1397326,roof:11446171};for(const[h,u]of Object.entries(f))c(h,{color:u,roughness:.74});const r=(h,u,v,g=16777215,x=1,z=0)=>c(h,{color:g,map:i(u,x),roughness:v,metalness:z});r("stone","travertine",.48),r("oak","walnut",.43,16771543),r("teak","walnut",.58,16774377,3),r("metal","brass",.28,16768923,1,.68),r("onyx","nero",.3),r("rug","rug",.98),r("mural","grove",.65),r("marble","marble",.28),c("street",{map:i("travertine",16),roughness:.58,color:7961721}),r("paving","travertine",.36,14604235,8);const e=Z(256,256,(h,u,v)=>{const g=h.createRadialGradient(u/2,v/2,76,u/2,v/2,128);g.addColorStop(0,"#203813"),g.addColorStop(1,"#26391600"),h.fillStyle=g,h.fillRect(0,0,u,v)});t.push(e),c("grounds",{map:e,transparent:!0,depthWrite:!1},!0),s&&r("polished","calacatta",.24,13287858),c("glass",{color:10137014,metalness:.69,roughness:.15,envMapIntensity:1.1}),c("smoke",{color:4413537,metalness:.6,roughness:.23}),c("water",{color:5609102,metalness:.42,roughness:.14}),c("clear",{color:9679549,transparent:!0,opacity:.25,depthWrite:!1,metalness:.5,roughness:.07,side:se,forceSinglePass:!0}),c("glow",{color:new Q(3.9,2.05,.79)},!0),c("shade",{color:16768932},!0),c("window",{color:14065506},!0),c("city",{map:i(a.city?"city":"outlook"),fog:!1,toneMapped:!1},!0);for(const h of["glass","smoke","water"])n[h].onBeforeCompile=u=>{u.uniforms.uLandscape={value:n.city.map},u.fragmentShader=`uniform sampler2D uLandscape;
`+u.fragmentShader.replace("#include <opaque_fragment>",`vec3 ray = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
         vec2 gardenUV = vec2(0.5 + 0.31 * atan(ray.x, ray.z), 0.54 + 0.68 * ray.y);
         vec3 garden = texture2D(uLandscape, gardenUV).rgb;
         outgoingLight = outgoingLight * vec3(.38, .58, .76) + garden * vec3(.22, .38, .58);
         #include <opaque_fragment>`)};for(const h of at)c(h,{map:i(h),alphaTest:.42,side:se,toneMapped:!1},!0);const p=Z(128,128,h=>{let u=h.createRadialGradient(64,64,0,64,64,64);u.addColorStop(0,"#fff"),u.addColorStop(.36,"#ffffff8f"),u.addColorStop(1,"#ffffff00"),h.fillStyle=u,h.fillRect(0,0,128,128)});t.push(p),c("ao",{color:1903879,transparent:!0,map:p,depthWrite:!1,opacity:.78},!0),c("light",{color:16759126,transparent:!0,map:p,depthWrite:!1,opacity:.43,blending:et},!0);function d({distant:h=!1}={}){const u=new _e,v=new Map,g=new Ie;o.push(u);function x(M,C,j,I,b,y,_,F,B=0,O=0,N=0){const V=M+":"+C;v.has(V)||v.set(V,{geo:M,id:C,items:[]}),g.position.set(j,I,b),g.rotation.set(O,B,N,"YXZ"),g.scale.set(y,_,F),g.updateMatrix(),v.get(V).items.push(g.matrix.clone())}const z=(...M)=>x("box",...M),k=(...M)=>x("tube",...M),D=(M,C,j,I,b,y,_=0,F=0)=>x("panel",M,C,j,I,b,y,1,_,F),E=(...M)=>x("round",...M),w=(M,C,j,I,b=.012)=>D("ao",M,b,C,j,I,0,-Math.PI/2),P=(M,C,j,I,b,y,_=0)=>{const F="text"+M;if(!n[F]){const B=Z(1024,192,(O,N,V)=>{O.textAlign="center",O.textBaseline="middle",O.font="136px Georgia",O.fillStyle="#ffdf9b",O.fillText(M,N/2,V*.52,N-20)});t.push(B),c(F,{map:B,transparent:!0,depthWrite:!1},!0)}D(F,C,j,I,b,y,_)};function R(){for(const{id:M,geo:C,items:j}of v.values()){l[C]||(l[C]=C==="box"?new Mt:C==="tube"?new De(.5,.5,1,s?14:28):C==="round"?new zt(1,1,1,s?1:2,.12):new xe);const I=s&&!h&&C==="panel"&&["rain","palm","frangipani","ficus"].includes(M);I&&!l.branches&&(l.branches=new xe(1,1,4,4));const b=new re(I?l.branches:l[C],n[M],j.length);if(b.material.alphaTest&&(b.renderOrder=2,s&&j.sort((y,_)=>_.elements[14]-y.elements[14])),(M==="drive"||M==="polished")&&(b.renderOrder=-2),(M==="turf"||M==="outfield"||M==="treeCover")&&(b.renderOrder=1),M==="grounds"&&(b.renderOrder=-1),["rain","palm","jasmine","grass","frangipani","bloom","grounds","ao","heliconia","orchid","slate","awning","stoneBand","velvet","clay","metal","pewter","poolLight","drive","polished","light","clear","foyerGlass","iron","carpet","panelWood","wallSilk","wainscot"].includes(M)&&b.layers.set(1),j.forEach((y,_)=>b.setMatrixAt(_,y)),b.matrixAutoUpdate=!1,["rain","palm","jasmine","ficus","grass","frangipani","bloom"].includes(M)){const y=new Q;j.forEach(({elements:_},F)=>{const B=.5+.5*Math.sin(_[12]*3.7+_[14]);["rain","palm"].includes(M)?y.setRGB(.21+.33*B,.32+.26*B,.53+.28*B):y.setRGB(.32+.35*B,.38+.26*B,.55+.33*B),b.setColorAt(F,y)})}b.receiveShadow=!n[M].transparent,b.castShadow=b.receiveShadow&&!n[M].isMeshBasicMaterial,u.add(b)}return v.clear(),u}return{box:z,cyl:k,panel:D,round:E,foot:w,print:P,finish:R,root:u}}function m(){for(const h of o)h.traverse(u=>{u.isInstancedMesh&&u.dispose()});for(const h of[...t,...Object.values(n),...Object.values(l)])h.dispose()}return{group:d,dispose:m,m:n,material:c,atlas:i,owned:t}}function U(a,s,n,t,l,o=0){const c=l<1?"jasmine":l<3?"heliconia":o%3?"rain":"palm",i=l*(c==="rain"?1.27:c==="palm"?.85:1);if(c==="palm"||c==="rain"){const f=1+.17*Math.cos(s*3.61+t);a.panel(c,s,n+l*.485,t,i*f,l);return}a.foot(s,t,i*1.45,i*.98,n+.012);for(const f of[0,Math.PI/2])a.panel(c,s,n+l*.485,t,i,l,f+Math.sin(o*2)*.23)}function Zt(a,s){const t=s/8;let l=53;const o=()=>(l=l*16807%2147483647)/2147483647;a.fillStyle="#20212b",a.fillRect(0,0,s,s);for(let i=0;i<8;i++)for(let f=0;f<8;f++){const r=66+16*o();a.fillStyle=`rgb(${r},${r-4},${r+1})`,a.fillRect(i*t+1,f*t+1,t-2,t-2)}for(const i of[.5,1])a.strokeStyle=i===1?"#605956":"#706666",a.lineWidth=t*(i===1?.28:.027),a.strokeRect(i*t,i*t,s-2*i*t,s-2*i*t);const c=a.getImageData(0,0,s,s);for(let i=0;i<c.data.length;i+=4){const f=(o()-.5)*20;for(let r=0;r<3;r++)c.data[i+r]+=f}a.putImageData(c,0,0)}function Kt(a,s){const{material:n,atlas:t,owned:l,m:o}=a,c={value:0},i=Z(768,768,Zt);i.wrapS=i.wrapT=Qe,i.repeat.set(16,8),l.push(i),n("drive",{map:i,roughness:.36,metalness:.16}),o.foyerGlass=new K({uniforms:{sky:{value:o.city.map},trees:{value:s}},transparent:!0,depthWrite:!1,vertexShader:`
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
      }`}),n("foliage",{color:4874804,map:t("travertine",9),roughness:.9}),n("alloy",{color:10920864,metalness:.29,roughness:.49}),n("limestone",{map:t("travertine",2),color:12628636,roughness:.68}),n("stoneBand",{color:6051937,roughness:.6}),n("slate",{color:3421504,roughness:.45,metalness:.4}),n("lamp",{color:new Q(5.4,2.1,.54)},!0),n("poolLight",{color:16750891,transparent:!0,opacity:.76,map:o.ao.map,depthWrite:!1,blending:et},!0),n("verdigris",{color:5346695,map:t("brass",2),roughness:.36,metalness:.48}),n("sandstone",{color:11573379,map:t("travertine"),roughness:.58});const f=Z(1024,32,(e,p,d)=>{e.fillStyle="#47352b",e.fillRect(0,0,p,d);for(let m=0;m<p;m+=16)e.fillStyle="#271912",e.fillRect(m,0,4,d),e.fillStyle="#735a3d",e.fillRect(m+4,0,2,d)});l.push(f),n("darkBronze",{map:f,roughness:.47,metalness:.4});for(const e of["hotelStone","fascia"])n(e,{color:e==="hotelStone"?12168083:9734781,map:t("travertine",4),roughness:.69});n("grille",{color:5719356,map:f,roughness:.68}),n("parapet",{color:12565685,roughness:.74}),n("rooftop",{map:t("roofscape"),color:13224914,roughness:.85});const r=t("roofscape");r.repeat.set(.59,.94),r.offset.set(.39,.04),n("roofSurface",{map:r,color:13224914,roughness:.87}),n("terrace",{color:7829632,map:t("travertine",4),roughness:.82}),n("roofGlass",{color:4411996,metalness:.54,roughness:.33}),n("awning",{color:5793635,metalness:.38,roughness:.16,transparent:!0,opacity:.49,depthWrite:!1,side:se});for(const e of["ficus","frangipani","bloom","grass","rain","palm"]){const p=o[e]??n(e,{map:t(e),alphaTest:.42,side:se},!0);p.map.anisotropy=1,p.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <project_vertex>",`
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
      `)}}return o.guestGlass=new K({uniforms:{dusk:c,curtains:{value:t("interiors")},canopy:{value:s},day:{value:o.city.map}},vertexShader:`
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
      }`,toneMapped:!1}),c}function Jt(a){const s=new St(new xe(66,60),{textureWidth:a?256:512,textureHeight:a?256:320,multisample:0,clipBias:.003,color:8684416});s.position.set(0,.014,0),s.camera.layers.enable(2),s.rotation.x=-Math.PI/2;const n=s.getRenderTarget();n.texture.generateMipmaps=!0,n.texture.minFilter=kt;const t=s.material,l=s.onBeforeRender;let o=null;return s.onBeforeRender=function(c,i,f,...r){const e=performance.now(),p=f.position.z,d=f.rotation.y;Yt(o,e,p,d,this.userData.constrained)&&(l.call(this,c,i,f,...r),o={time:e,z:p,yaw:d})},t.transparent=!0,t.depthWrite=!1,t.uniforms.strength={value:0},t.vertexShader=`varying vec2 paving;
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
    `),s}const Ye=`
  varying vec2 screen;
  void main() {
    screen = vec2(uv.x, 1.0 - uv.y);
    gl_Position = vec4(position.xy, 0.999999, 1.0);
  }
`,nt=`
  varying vec2 screen;
  uniform float progress, aspect;
  vec2 cover(float ratio) {
    return min(vec2(1.), vec2(aspect / ratio, ratio / aspect));
  }
  vec4 photo(sampler2D t, vec2 uv) {
    return texture2D(t, vec2(uv.x, 1. - uv.y));
  }
`,Qt=nt+`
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
`,eo=nt+`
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
`;function to(a,s,n){const t=.25+1.04*L(.225,.94,n/.154);if(t>=.6)return;const l=Math.max(0,.5-t/.86)*s.width,o=Math.max(0,.405-t)*s.height;a.setScissor(l,o,s.width-2*l,Math.min(1,.405+t)*s.height-o),a.setScissorTest(!0)}function oo({motion:a,timing:s,maps:n}){const{daybreak:t,cloudbank:l,cloud:o,district:c}=n,i=G.useRef(),f=G.useRef(),r=G.useMemo(()=>({progress:{value:0},aspect:{value:1},centre:{value:.5},city:{value:c},lens:{value:1},pitch:{value:0},yaw:{value:0},altitude:{value:0},daybreak:{value:t},cloudbank:{value:l},cloud:{value:o}}),[t,l,o,c]);return tt(({size:e,camera:p,gl:d})=>{const m=a.p;if(i.current.visible=m>.18*.154&&m<.43,f.current.visible=m<.309,m>=.43)return;m>=.032&&m<.1&&to(d,e,m);for(const u of[i.current,f.current])u.material.uniforms.progress.value=m,u.material.uniforms.aspect.value=e.width/e.height;const h=i.current.material.uniforms;h.centre.value=.5+.5*s.current.railOffset/e.width,f.current.material.uniforms.centre.value=h.centre.value,h.altitude.value=p.position.y,h.lens.value=2/p.projectionMatrix.elements[5],h.pitch.value=-p.rotation.x,h.yaw.value=p.rotation.y}),T.jsxs(T.Fragment,{children:[T.jsxs("mesh",{ref:i,frustumCulled:!1,renderOrder:99,layers:1,children:[T.jsx("planeGeometry",{args:[2,2]}),T.jsx("shaderMaterial",{uniforms:r,vertexShader:Ye,fragmentShader:Qt,depthWrite:!1,toneMapped:!1})]}),T.jsxs("mesh",{ref:f,frustumCulled:!1,renderOrder:100,layers:1,onBeforeRender:e=>{a.p<.1&&e.setScissorTest(!1)},children:[T.jsx("planeGeometry",{args:[2,2]}),T.jsx("shaderMaterial",{uniforms:r,vertexShader:Ye,fragmentShader:eo,transparent:!0,premultipliedAlpha:!0,depthTest:!1,depthWrite:!1,toneMapped:!1})]})]})}function ao(a){const s=new K({uniforms:{walls:{value:a.atlas("flats")},services:{value:a.atlas("roofscape")}},vertexShader:`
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
      }`,toneMapped:!1});a.m.flats=s}function no(a,s){ao(a);const{box:n,foot:t}=s;let l=781;const o=()=>(l=l*16807%2147483647)/2147483647,c=(i,f,r,e,p,d)=>{const m=Math.cos(d),h=Math.sin(d);function u(v,g,x,z,k,D,E){n(v,i+g*m+x*h,z,f-g*h+x*m,k,E,D,d)}if(u("flats",0,0,p/2,r,e,p),p>12){const v=r*(.24+o()*.42);u("flats",.17*r,e*.5,p*.48,v,4,p*.96),u("parapet",.17*r,e*.5,p*.96,v+.2,4.4,.28),u("street",r*(o()-.5)*.45,0,p+1,r*.28,e*.52,2.1),u("parapet",0,0,p+.02,r*.17,e*.79,.056);for(const g of[-1,1])u("parapet",0,g*e*.5,p,r+.2,.24,.51),u("parapet",g*r*.5,0,p,.24,e,.51);for(let g=0;g<2;g++)u("slate",r*.32,e*(g-.5)*.17,p+.58,1.8,1.52,1.19)}t(i+p*.42,f-p*.2,r*1.85+p,e*1.8,.19)};for(const i of[-1,1]){for(let f=0;f<9;f++){const r=52-f*34;for(let e=0;e<6;e++){if(e===0&&i>0&&r>-48)continue;const p=i*(116+e*38+o()*11),d=(3+Math.floor(o()*(e>1?8:5)))*3.1,m=14+o()*11,h=15+o()*13,u=i*(.23+Math.floor(e/2)*.29)+o()*.36-.18;c(p,r+o()*8,h,m,d,u),o()>.46&&c(p+i*13,r-9,10,12,8+o()*9,u)}}for(let f=0;f<120;f++){const r=i*(81+o()*166),e=46-o()*269;r>0&&r<139&&e>-42||U(s,r,0,e,9+o()*12,f)}}for(let i=0;i<5;i++)for(let f=-4;f<=4;f++){const r=f*22+o()*6,e=-182-i*29+o()*8;c(r,e,14+7*o(),12+7*o(),(i>1?10:6)+o()*(i>1?24:11),.15+Math.sin(f+i)*.55)}for(let i=0;i<135;i++)U(s,(o()-.5)*202,0,-138-o()*40,10+o()*8,i);a.material("treeCover",{map:a.atlas("treetops",4),color:11184830});for(const i of[-1,1])s.panel("treeCover",i*211,6.7,-144,252,204,0,-Math.PI/2),s.panel("treeCover",i*237,6.72,15,200,114,0,-Math.PI/2);s.panel("treeCover",0,6.85,-192,670,108,0,-Math.PI/2),a.material("grove",{map:a.atlas("treetops",8),color:14077127},!0),s.panel("grove",0,.38,183,324,251,-.053,-Math.PI/2);for(let i=0;i<13;i++){const f=59+i*10.8;for(let r=-11;r<=11;r++){const e=9.2*r+o()*8,p=(i===0?5.2:9)+7*o();if(Math.abs(e)<8&&f<100){U(s,e,0,f+.053*e+o()*5,3.5+o()*3.7,r);continue}U(s,e,0,f+.053*e+o()*5,p,r+i)}}c(-62,92,26,13,14,-.08),c(-45,98,11,22,11,-.08),c(-55,122,18,14,21,-.08),c(-41,130,12,25,15,-.08),c(68,118,18,25,19,.46),c(47,139,24,17,12,.46),c(51,156,34,11,16,.46);for(let i=0;i<60;i++){const f=(i%2?1:-1)*(15+40*o());U(s,f,0,82+96*o(),12+9*o(),Math.floor(o()*7))}for(let i=0;i<10;i++)for(let f=-4;f<=4;f++){const r=f*5.8+3.9*(o()-.5),e=59.2+i*5.3+.053*r+o()*2.6,p=4.5+o()*2.2+Math.min(3.4,Math.abs(r)*.22+i*.31);U(s,r,.1,e,p,o()<.14?0:1)}}function ro(a){const s=a.m.grove.map.image,n=Z(192,3072,(t,l,o)=>{t.fillStyle="#646269",t.fillRect(0,0,l,o);for(let r=0;r<4;r++){const e=12+r*44;for(const p of[8,31]){const d=t.createLinearGradient(e+p-6,0,e+p+6,0);d.addColorStop(0,"#48393100"),d.addColorStop(.5,"#312d354d"),d.addColorStop(1,"#48393100"),t.fillStyle=d,t.fillRect(e+p-6,0,12,o)}}t.fillStyle="#cac2b3";for(const r of[5,94,98,186])t.fillRect(r,0,1.65,o);for(const r of[50,141])for(let e=5;e<o;e+=74)t.fillRect(r,e,1.75,32);const c=t.getImageData(0,0,l,o);for(let r=0;r<o;r+=612)t.drawImage(s,-148,r,510,612);const i=t.getImageData(0,0,l,o).data;let f=184;for(let r=0;r<c.data.length;r+=4){const e=r/4%l,p=Math.floor(r/(4*l)),d=Math.abs(2*e/l-1),m=Math.sin(p*.032+e*.017)+Math.cos(p*.0081-e*.021),h=be.clamp(.52*d+.29*m+.53-i[r+1]*.007,0,1),u=29*((f=f*16807%2147483647)/2147483647-.5);for(let v=0;v<3;v++)c.data[r+v]=c.data[r+v]*(1.18-.072*v-h*(.65-.12*v))+u}t.putImageData(c,0,0)},{willReadFrequently:!0});a.owned.push(n),a.material("asphalt",{map:n,toneMapped:!1},!0)}function Pe(a,s,n,t,l,o,c){a.panel("asphalt",s,o<1?.048:.063,n,t,l,o,-Math.PI/2);const i=Math.cos(o),f=Math.sin(o);for(const[r,e,p]of c){const d=r*(t/2+.2),m=(e+p)/2;a.box("street",s+d*i+m*f,.03,n-d*f+m*i,.43,.19,p-e,o)}}function so(a,s,n,t,l){const o=Math.cos(t),c=Math.sin(t);function i(f,r,e,p,d,m,h,u=a.box){u(f,s+r*o+e*c,p,n-r*c+e*o,d,h,m,t)}a.foot(s+.32,n,7.8,3.5,.18),i(l,0,0,.64,4.65,1.83,.6,a.round),i("smoke",-.22,0,.94,3.12,1.67,.71,a.round),i(l,-.23,0,1.31,2.09,1.55,.14,a.round),i(l,-.32,0,1.07,.099,1.69,.44);for(const f of[-1,1])for(const r of[-1,1]){const e=1.41*f;for(const[p,d,m,h]of[["black",.69,.83,.23],["pewter",.4,.96,.06]])a.cyl(p,s+e*o+r*m*c,.39,n-e*c+r*m*o,d,h,d,t,Math.PI/2);i(f===1?"shade":"velvet",2.3*f,r*.53,.79,.07,.57,.18)}}function io(a){const s=a.group({distant:!0}),{box:n}=s;a.material("turf",{map:a.atlas("travertine",8),color:6848835,roughness:1}),a.material("outfield",{map:a.atlas("travertine",3),color:9732434,roughness:.94}),n("turf",0,-.56,25,650,.8,522),n("outfield",105,-.14,2,65,.13,91,.17),no(a,s),ro(a),Pe(s,-87,-59,12,204,.093,[[-1,-102,96],[1,-102,96]]);const t=Math.PI/2-.053;Pe(s,0,49,13,208,t,[[-1,-104,104],[1,-104,-84],[1,-71,-38],[1,-28,-4],[1,4,28],[1,38,104]]);for(const o of[-208,208])Pe(s,o*Math.sin(t),49+o*Math.cos(t),13,208,t,[[-1,-104,104],[1,-104,104]]);for(const o of[-1,1]){n("drive",o*33,-.052,32,10,.2,30);for(let i=0;i<3;i++)for(let f=0;f<4;f++){const r=o*(42+7.7*f),e=14+8.7*i,p=6.55+2.73*Math.sin(4.08*f+i*2+o);s.foot(r,e,13,11,.153),U(s,r,0,e,p+1.4,f+i+1)}for(let i=0;i<53;i++){const f=o*(74+5*Math.sin(i*1.144)),r=38-i*3.18;o>0&&r<-23&&r>-59||U(s,f,0,r,10+4.6*Math.sin(i*1.62),i+1)}if(o>0)for(let i=0;i<14;i++){const f=83+i*4.25,r=32+5*Math.cos(i*2.33),e=6.4+2.1*Math.sin(i*2.63);U(s,f,0,r,e,i),s.foot(f+e*.35,r-e*.12,e*1.64,e,.01)}for(let i=0;i<16;i++)U(s,o*(54+9*Math.sin(i*5.35)),0,-66-i*4.38,8+4*Math.sin(i*1.32),i+2);n("leaf",o*15.8,.51,41,22,1.1,1.3),n("foliage",o*15.8,1.07,41,21.88,.28,1.22);const c=o>0?[11,27,36,57,82]:[14,32,44,69,78,89];for(const[i,f]of c.entries()){const r=o*f;so(s,r,49+.053*r+o*(i%3===1?1.65:4.68),o<0?-.053:Math.PI-.053,["slate","ivory","pewter","cream","black"][(i+o+1)%5])}}const l=s.finish();return l.traverse(o=>{o.isMesh&&(o.layers.set(1),o.material===a.m.flats&&(o.castShadow=!1))}),l}function $e(a){const s=new xe(1,1,a,a),n=s.attributes.position;for(let t=0;t<n.count;t++){const l=n.getX(t),o=-n.getY(t),c=Math.min(1.28,4*(l*l+o*o)),i=Math.sin(13*l+3*o)*Math.sin(11*o-l);n.setXYZ(t,l,1-c+.14*i,o)}return s.computeVertexNormals(),s}function lo(a){return a.anisotropy=1,new K({uniforms:{crowns:{value:a}},alphaTest:.38,toneMapped:!1,vertexShader:`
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
      }`})}function co(a,s,n,t){const l=lo(a.atlas("crowns")),o=$e(2),c=$e(5);a.owned.push(l,o,c);const i=new Map(["rain","palm","ficus","frangipani"].map(p=>[a.m[p],p])),f=new ee,r=new Ie,e=new Q;for(const p of[s,n,t]){const d=[];if(p.traverse(h=>{const u=i.get(h.material);if(!(!h.isInstancedMesh||!u))for(let v=0;v<h.count;v++){h.getMatrixAt(v,f);const g=f.elements,x=g[12],z=g[13],k=g[14],D=Math.hypot(g[0],g[2]),E=g[5];if(E<2.5||(k<-130||Math.abs(x)>100||k>104)&&E<15)continue;const w=x*3.42+k*7.81,P=u==="palm",R=u==="rain",M=P?3:u==="ficus"?1:Math.sin(w)>.69?2:R?0:1,C=R?p===s?3:5:P||u==="ficus"?1:3;for(let j=0;j<C;j++){const I=w+(j-1)*Math.PI*2/Math.max(1,C-1),b=Math.sin(w*.71+j*11.31),y=j?(.21+.045*b)*D:0,_=D*(P?.72:j?.43+.069*b:.61),F=P?.19:(R?.27:.29)-(j?.091:0),B=E*(P?.075:.085+.013*b);r.position.set(x+y*Math.cos(I),z+E*(F+.051*b)-B,k+y*Math.sin(I)),r.rotation.set(-.12+.19*b,.87*Math.sin(I*2.53),.21*Math.cos(I)),r.scale.set(_,B,_*(.89+.14*Math.cos(I*4.1))),r.updateMatrix();const O=R&&j&&b>.15?1:M;d.push({matrix:r.matrix.clone(),tile:O,light:.77+.23*b})}}}),!d.length)continue;d.sort((h,u)=>u.matrix.elements[14]-h.matrix.elements[14]);const m=new re(p===s?o:c,l,d.length);d.forEach(({matrix:h,tile:u,light:v},g)=>{m.setMatrixAt(g,h),m.setColorAt(g,e.setRGB(u,v,0))}),m.renderOrder=2,m.layers.set(1),p.add(m)}}const X={front:150,bow:72,court:58,wing:18,pool:[63,4.9,-41]};function ve(a,s,n,t,l,o,c=!0){const{box:i,panel:f}=a;i("terrace",s,o-.12,n,t,.24,l);for(const r of[-1,1])i("fascia",s,o+.18,n+r*(l-.24)/2,t,.6,.24),i("fascia",s+r*(t-.24)/2,o+.18,n,.24,.6,l),i("parapet",s,o+.5,n+r*(l-.24)/2,t,.06,.3),i("parapet",s+r*(t-.24)/2,o+.5,n,.3,.06,l),i("alloy",s,o+.545,n+r*(l-.24)/2,t,.035,.32),i("alloy",s+r*(t-.24)/2,o+.545,n,.32,.035,l);if(c){const r=Math.ceil(l/24),e=(l-1.1)/r;for(let p=0;p<r;p++)f("rooftop",s,o+.025,n+e*(p-(r-1)/2),t-1.1,e,0,-Math.PI/2)}}function He(a,s,n,t,l,o,c){a.box("hotelStone",s,o+c/2,n,t,c,l);for(const i of[.19,.49,.79])a.box("stoneBand",s,o+i*c,n,t+.1,.16,l+.1);a.box("parapet",s,o+c,n,t+.34,.15,l+.34),a.box("terrace",s,o+c+.1,n,t,.11,l)}function ge(a,s,n,t,l,o,c,i,f){const r=l/o,e=Math.cos(t),p=Math.sin(t),d=(h,u,v,g,x,z,k)=>a.box(h,s+u*e+g*p,v,n-u*p+g*e,x,z,k,t),m=r*.565;for(let h=0;h<c;h++){const u=i+h*3.14;d("hotelStone",0,u+1.57,.14,l,1.02,.35),d("fascia",0,u+1.17,.32,l,.12,.18),d("stoneBand",0,u+1.06,.29,l,.068,.14);for(let v=0;v<o;v++){const g=(v+.5-o/2)*r;d("guestGlass",g,u,.012,m,2.15,.06),d("slate",g,u-1.06,.16,m,.062,.38),d("grille",g-m*.45,u,.157,.09,2.12,.28),d("alloy",g,u-1.105,.31,m+.08,.044,.13),d("alloy",g,u+1.105,.31,m+.08,.044,.13),f&&v%2===0?d("bronze",g+m*.38,u,.33,.035,2.05,.08):!f&&v%4===1&&d("bronze",g+m*.38,u,.33,.046,2.05,.11)}for(let v=0;v<=o;v++){const g=v===0||v===o,x=(r-m)*(g?.5:1),z=(v-o/2)*r+(g?Math.sign(o/2-v)*x/2:0);if(d("hotelStone",z,u,.16,x,2.12,.34),f)for(const k of[-.68,0,.68])d("stoneBand",z,u+k,.329,x,.155,.032)}}}function fo(a,s){const{box:n}=a,t=X.bow/2,l=25,o=X.bow/l;for(let c=0;c<l;c++){let p=function(d,m,h,u,v){n(d,i+h*Math.sin(r),m,f+h*Math.cos(r),e+.018,u,v,r)};const i=(c+.5)*o-t,f=3.44-.0034*i*i,r=Math.atan(.0068*i),e=o/Math.cos(r);for(let d=0;d<6;d++){const m=8.45+3.14*d;p("guestGlass",m,.06,3.14,.17),p("pewter",m-1.55,.17,.052,.1)}if(c%2===0){const d=c%6===0,m=i+.16*Math.sin(r),h=f+.16*Math.cos(r);n(d?"bronze":"alloy",m,16.31,h,d?.105:.052,18.76,d?.155:.11,r)}p("alloy",26.43,0,1.48,.51),p("pewter",27.2,0,.1,.61),p("bronze",27.31,.27,.1,.18),p("alloy",27.31,.375,.026,.052),p("alloy",6.48,0,.98,.53),n("fascia",i,26.42,f+.26,.038,1.43,.048,r),n("terrace",i,26.36,(f-6)/2,o+.012,.46,f+6,0),Math.abs(i)>4&&(Math.abs(i)<13?s.panel("foyerGlass",i,3.14,-.07,o,6.28):s.box("guestGlass",i,3.14,-.13,o,6.28,.12),s.box("metal",i,3.14,0,.09,6.28,.12))}n("terrace",0,26.26,-13.6,72,.63,15.23),n("fascia",0,26.66,-21.1,72,.58,.28),n("hotelStone",0,16.15,-20.7,72,20.2,.68);for(const c of[-33.9,-30.9,30.9,33.9])n("hotelStone",c,16.33,-10.76,3,20.14,18.24);for(const c of[-18,18])a.panel("roofSurface",c,26.604,-11,35.9,19.4,0,-Math.PI/2);for(const c of[-17.8,-17.35,-6.3])n("parapet",0,26.72,c,67,.21,.18);for(let c=-8;c<=8;c++)n("fascia",c*3.9,26.71,-12.1,.103,.19,11.6);s.box("slate",0,6.09,-9.8,73,.25,26.74),s.box("alloy",0,6.11,3.61,73,.29,.17),s.box("bronze",0,6,3.703,73,.053,.048)}function po(a,s,n,t=a,l=a){const o=(X.front-X.bow)/2;fo(a,s);for(const r of[-1,1]){const e=a,{box:p}=e,d=r*(X.bow+o)/2;p("hotelStone",d,13.32,-10,o,26.64,19),ge(e,d,-.5,0,o,8,6,7.95,!0),p("fascia",d,26.14,-.31,o,1.24,.39),p("slate",d,26.84,-.28,o+.07,.14,.43),r<0&&(p("darkBronze",-65.4,26.14,-.05,17.65,1.33,.16),e.print("InnSight",-65.4,26.14,.061,16.4,1.85)),ve(e,d,-10,o,19,26.38,!1),e.panel("roofSurface",d,26.415,-10,o-1,18,0,-Math.PI/2);for(let m=0;m<8;m++){const h=d+(m-3.5)*o/8;p("grille",h,2.54,-.46,2.87,5.1,.19);for(let u=0;u<5;u++)p("bronze",h,u+.53,-.35,2.87,.095,.097)}for(let m=0;m<3;m++)p("stoneBand",d,5.24+.63*m,-.44,o,.147,.18);He(e,r*38.3,-14.1,14.8,11.73,26.58,2.98)}const c=l,{box:i}=c;for(const r of[-1,1]){const e=r*(X.court+X.wing)/2;i("hotelStone",e,12.98,-48.2,X.wing,25.96,58),ve(c,e,-48.2,X.wing,58,26.06),ge(c,r*29,-48.38,-r*Math.PI/2,57.5,14,5,10.91,!1),i("hotelStone",e,9.41,-96,18,18.82,38),ge(c,r*29,-96,-r*Math.PI/2,38,9,3,9.71,!1),ve(c,e,-96,18,38,18.88,!1);for(let d=0;d<6;d++)i("foliage",e+r*5.6,19.32,-81-6*d,4.6,.83,5.5),U(n,e+r*5.6,19.63,-81-6*d,4+Math.sin(d),d+1);const p=r>0?26:16;i("hotelStone",e,22.64,-116.7,15.4,7.72,p+.32),He(c,e,-116.7,14.9,p,26.5,1.55)}const f=X.wing+1;i("hotelStone",0,13.17,-134+f/2,94,26.34,f),ve(c,0,-134+f/2,94,f,26.44,!1),ge(c,0,-134+f,0,94,23,6,7.89,!0);for(let r=-1;r<=1;r++)c.panel("roofSurface",r*30.94,26.47,-124.5,30.93,18.2,0,-Math.PI/2);uo(t,n)}function uo(a,s){const{box:n}=a;n("paving",0,2.2,-68,58.1,4.4,94),n("water",0,4.49,-100.5,25.2,.16,9.5),n("slate",0,4.56,-55,16,.34,64),n("water",0,4.76,-55,14.8,.12,63);for(let t=0;t<8;t++)n("verdigris",0,4.82+t*.126,-79-t*.85,14.88,.14,.79);for(const t of[-1,1]){n("sandstone",t*8.11,4.99,-54,.68,1.3,65);for(let l=0;l<8;l++){const o=-27-l*8.53;n("foliage",t*17.4,4.52,o,11.82,.29,7.7),n("leaf",t*12.1,4.95,o,1.08,1.1,7.5),U(s,t*(19.5+Math.sin(l*6.3+t)),4.66,o,6.5+2.2*Math.sin(l+t),l),n("sandstone",t*8,5.33,o,1.26,1.76,1.58),a.foot(t*19.5,o,10,9,4.71)}for(let l=0;l<4;l++)a.cyl("teak",t*(l*3.55+1.7),5.35,-108,.12,1.9,.12),a.cyl("linen",t*(l*3.55+1.7),6.31,-108,2.65,.16,2.65)}}function ho(a){const s=[];function n(l,o,c,i,f=!0){const r=f?Math.SQRT2:1,e=new De(c*r,o*r,i,f?4:10,1,!1,f?Math.PI/4:0);s.push(e.translate(0,l+i/2,0))}a==="Basalt foot"&&n(0,.78,.71,.133),a==="Patinated bronze"&&n(.72,.18,.58,.32,!1);for(let l=0;l<6;l++){const o=.115+l*.101,c=.68-l*.042;a==="Fluted amber glass"&&n(o,c-.04,c-.071,.082),a==="Brushed brass"&&n(o+.082,c,c,.021)}if(!s.length)return null;const t=jt(s);for(const l of s)l.dispose();return t}function mo(a,s,n){const{box:t,panel:l,foot:o,print:c,cyl:i}=a,f=(h,u,v,g,x=.027)=>l("poolLight",h,x,u,v,g,0,-Math.PI/2),r=[];for(const h of[-1,1]){for(let u=0;u<8;u++){const v=h*(4.34+u*4.48);t("limestone",v,3.12,1.18,1.18,6.24,1.42),t("slate",v,.12,1.18,1.24,.24,1.48);for(let x=1;x<7;x++)t("stoneBand",v,.86*x,1.18,1.19,.026,1.43);for(const x of[-.27,.27])t("alloy",v+x,4.17,3.12,.27,5.04,.52,0,.66),t("bronze",v+x,4.11,3.37,.18,4.87,.049,0,.66),t("lamp",v+x,2.86,2.43,.043,1.63,.05,0,.66);if(t("bronze",v,2.05,1.92,.28,1.6,.15),t("lamp",v,2.05,2.02,.154,1.47,.075),l("poolLight",v,2.23,2.17,3.2,5.7),o(v,1.2,4,4),f(v,2.48,3.1,5),u>3)continue;const g=5.15;r.push(new ee().makeTranslation(v,0,g)),o(v,g,3.44,3.44),f(v,g,4.3,4.4),l("poolLight",v,.41,g+.79,2.53,1.95),l("ficus",v,2.04,g,1.41,2.41,h*.16)}for(let u=0;u<9;u++){const v=h*(4.34+u*2.28);u!==2&&(t("alloy",v,5.63,5.85,.12,.25,10.5),t("slate",v,5.45,5.85,.055,.12,10.56),u%2===0&&(t("alloy",v,6.29,8.15,.058,5.8,.058,0,-1.34),t("pewter",v,5.89,9.92,.095,.93,.095,0,-1.34),t("metal",v,5.53,10.94,.18,.28,.18)))}for(let u=0;u<8;u++){const v=h*(1.25+2.48*u);if(u!==3)for(const g of[3.6,7.75,10.6])i("slate",v,5.48,g,.24,.14,.24),i("lamp",v,5.396,g,.161,.036,.161),l("poolLight",v,5.35,g,1.3,1.3,0,Math.PI/2)}l("foyerGlass",h*3.07,1.8,-.075,2.12,3.6),t("metal",h*2.029,1.79,.02,.106,3.59,.12);for(let u=0;u<9;u++)t("bronze",h*(3.22+u*.072),1.8,.025,.04,3.6,.24);t("lamp",h*3.177,1.82,.16,.032,3.5,.048),l("poolLight",h*3.17,1.86,.21,.75,4.8),f(h*3.22,.14,1.2,3.4)}r.sort((h,u)=>Math.abs(h.elements[12])-Math.abs(u.elements[12]));const e=[];s.updateMatrixWorld(),s.traverse(h=>{if(!h.isMesh)return;const u=new re(h.geometry,h.material,r.length);u.frustumCulled=!1,r.forEach((g,x)=>u.setMatrixAt(x,g.clone().multiply(h.matrixWorld))),u.castShadow=u.receiveShadow=!0,h.material.name==="Patinated bronze"&&u.layers.set(1);const v=ho(h.material.name);v&&n.push(v),e.push({batch:u,far:v,full:h.geometry}),a.root.add(u)});for(let h=-2;h<=2;h++)t("alloy",h*1.43,5.62,5.82,.082,.21,10.45);for(let h=0;h<=10;h++){const u=.75+h*1.03;for(const v of[-16.64,0,16.64]){const g=v===0?14.05:13.61;if(t("alloy",v,5.63,u,g,.14,.077),h<10&&t("awning",v,5.73,u+.514,g,.031,.966),!h){t("alloy",v,5.65,11.13,g,.33,.25),t("lamp",v,5.496,11.23,g,.022,.04);for(const x of[-1,1])t("alloy",v+x*g/2,5.65,5.87,.14,.27,10.68)}}}t("darkBronze",0,4.55,0,8.96,1.97,.36);for(const h of[3.62,5.45])t("metal",0,h,.206,8.6,.042,.05);c("G R A N D   H Y A T T",0,4.56,.226,4.94,.72),t("lamp",0,3.585,.18,4,.034,.12),f(0,.15,5.45,2.73);const p=new ot,d=new ee,m=r.map(h=>new Pt(new Be(h.elements[12],.62,h.elements[14]),1.36));return{update(h,u){h.updateMatrixWorld(),p.setFromProjectionMatrix(d.multiplyMatrices(h.projectionMatrix,h.matrixWorldInverse));const v=m.findLastIndex(z=>p.intersectsSphere(z))+1,g=Math.hypot(h.position.z-5.15,h.position.y-.5),x=.78*u*h.projectionMatrix.elements[5]/Math.max(.01,g);for(const{batch:z,far:k,full:D}of e)z.count=v,z.geometry=k&&x<28?k:D}}}function vo(a){const{box:s,panel:n,foot:t,cyl:l}=a;function o(c,i,f,r,e,p,d){if(["frangipani","ficus","grass","bloom","rain","palm"].includes(c))n(c,i,f+p*.46,r,e,p,d);else for(const m of[d,d+Math.PI/2])n(c,i,f+p*.455,r,e,p,m);t(i,r,e*1.6,e*1.24,f+.005)}for(const c of[-1,1]){for(let i=0;i<3;i++){const f=c*(10.3+i*10.4);s("slate",f,.073,28,9.69,.24,23.8),s("foliage",f,.19,28,9.22,.095,23.41);for(let r=0;r<5;r++){const e=18+r*4.9;if(i===0&&r===2)continue;const p=Math.sin(4.63*r+2.9*i+c),d=5.6+p*1.31+1.62*Math.cos(7*r+i+c);if(i===2&&(r===0||r===4)?o((r+i)%3===0?"ficus":"frangipani",f+c*(.78+.51*p),.248,e+.46*p,d*.92,d*.84,.44*r+i):i===1&&r%2===0&&o("heliconia",f+c*.82,.248,e,2.8,1.55,.44*r+i),i>0&&o("grass",f-c*2,.23,e-.54*p,2.1,1.4,.51*r),i===2&&r===2){const m=4.9+.35*Math.sin(7.09*r+c*8);o("rain",f-c*2.68,.25,e+1,m*.75,m*.7,.24*r)}for(let m=0;m<(i===0?2:4);m++){const h=1.1*Math.sin(r+2.41*m+i);o((r+i+m)%5?"jasmine":"bloom",f+c*(m*1.95-2.88),.25,e+h,2.85,1.45+.41*h,.74*m+i)}}}for(let i=0;i<6;i++){const f=17.4+i*5.17,r=c*5.92;s("slate",r,.25,f,3.25,.5,3.78),s("pewter",r,.51,f,3.27,.066,3.82),s("foliage",r,.555,f,2.82,.044,3.49),s("lamp",c*4.281,.32,f,.045,.073,2.73),n("poolLight",c*4.14,.024,f,2.5,4,0,-Math.PI/2);const e=i<4?1.45+.12*Math.cos(i*3.6+c*.58):2.8;o(i<4?"heliconia":"ficus",r,.57,f,e*1.17,e,.15+.56*i),i===4&&o("palm",c*8.9,.24,f-1.73,4.25,5,.28);for(let p=-1;p<=1;p++)o((p+i)%3===0?"bloom":"jasmine",c*5.32,.56,f+p*1.12,1.48,.72,p*.41),o("grass",c*6.36,.54,f+p*1.02,1.47,.91,p*.73);l("lamp",c*5.51,.62,f+.36,.22,.043,.22),n("poolLight",c*5.68,1.19,f+.52,1.85,2.91),t(r,f,5,6)}}}function rt(a){const s=[],n=[],t=[];for(let r=0;r<3;r++){const e=[8,7,5][r];for(let p=0;p<e;p++){const d=s.length/3,m=2*p/(e-1)-1,h=m*(1.32-r*.087),u=Math.sin(h),v=Math.cos(h),g=(1.72-.36*r)*(1+.16*m*m);for(let x=0;x<=23;x++){const z=x/23,k=Math.sin(Math.PI*z),D=.014+(.36-r*.055)*Math.pow(k,.81)*(.7+.52*z);for(let E=0;E<=16;E++){const w=E/16,P=2*w-1,R=g*z,M=P*D+.085*k*m,C=.12*(1-P*P)+.043*Math.exp(-15*Math.abs(P)),j=.3*k*m**4;if(s.push(u*R+v*M,v*R-u*M+j,r*.235+.13*z*z+k*(C+.11*P)),n.push(w,z),E&&x){const I=d+x*17+E;t.push(I-16-2,I-16-1,I,I-16-2,I,I-1)}}}}}const c=new Re;c.setAttribute("position",new we(s,3)),c.setAttribute("uv",new we(n,2)),c.setIndex(t),c.computeVertexNormals();const i=new K({side:se,uniforms:{patina:{value:a.m.metal.map}},vertexShader:`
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
      }`});a.owned.push(c,i);const f=new ce(c,i);return f.position.set(0,4.07,-18.92),f.scale.set(.97,.86,1),f.layers.set(1),f}function go(a){const s=Z(256,256,(n,t,l)=>{const o=n.createLinearGradient(0,0,0,l);for(const[c,i]of[[0,"#9b551e"],[.12,"#ffc46d"],[.5,"#fff5db"],[.88,"#ffc46d"],[1,"#9b551e"]])o.addColorStop(c,i);n.fillStyle=o,n.fillRect(0,0,t,l);for(let c=0;c<t;c+=8)n.fillStyle="#9a541c5f",n.fillRect(c,0,2,l),n.fillStyle="#ffffffad",n.fillRect(c+2,0,1,l)});a.owned.push(s),a.material("opal",{map:s,color:new Q(1.03,.84,.69)},!0),a.material("diffuser",{map:s,color:new Q(.72,.51,.31)},!0)}function Me({cyl:a},s,n,t,l=1){const o=l*.225;a("opal",s,n,t,o,l,o);for(const c of[-1,1])a("metal",s,n+c*l*.51,t,o*1.14,l*.071,o*1.14),a("metal",s,n+c*l*.42,t,o*1.04,l*.018,o*1.04),a("bronze",s,n+c*l*.58,t,o*.62,l*.091,o*.62),a("metal",s,n+c*l*.668,t,o*.18,l*.1,o*.18)}function yo(a){const s=new _e;s.name="Arrival fountain court";const n=new De(.5,.5,1,56),t=new Ne(2.55,.046,10,72),l=new Ne(2.29,.022,8,72),o=new Ct(.13,1),c=new Rt(.066,10,8);a.owned.push(n,t,l,o,c);const i=new Map,f=new Ie;function r(p,d,m,h,u,v){f.position.set(d,m,h),f.scale.set(u,v,u),f.rotation.set(0,0,0),f.updateMatrix(),i.has(p)||i.set(p,[]),i.get(p).push(f.matrix.clone())}function e(p,d){r("slate",p,.15,28,6.2,.3),r("metal",p,.315,28,6.22,.07),r("water",p,.36,28,5.94,.04),r("sandstone",p,.55,28,4.82,.34),r("darkBronze",p,.73,28,4.9,.07),r("water",p,.775,28,4.54,.04),r("slate",p,1.01,28,2.58,.46),r("metal",p,1.285,28,2.7,.09),r("sandstone",p,1.67,28,1.86,.68),r("bronze",p,2.025,28,2.02,.09);for(let g=0;g<12;g++){const x=g*Math.PI*2/12,z=p+2.82*Math.cos(x),k=28+2.82*Math.sin(x);r("darkBronze",z,.425,k,.2,.09),r("lamp",z,.482,k,.095,.036)}for(let g=0;g<8;g++){const x=g*Math.PI*2/8,z=1.57,k=g%2?1.4:1.72,D=p+z*Math.cos(x),E=28+z*Math.sin(x);r("metal",D,.86,E,.22,.13),r("clear",D,.88+k/2,E,.12,k),r("water",D,.88+k/2,E,.045,k*.96)}const h=rt(a);h.name=`Jade and bronze lotus monument - ${d}`,h.position.set(p,2.07,28),h.scale.setScalar(2.05),h.castShadow=!0,h.receiveShadow=!0,s.add(h);for(const[g,x,z,k]of[[t,a.m.darkBronze,3.82,-.34],[l,a.m.metal,3.82,-.27]]){const D=new ce(g,x);D.name=`Bronze aureole - ${d}`,D.scale.y=1.08,D.position.set(p,z,28+k),D.castShadow=D.receiveShadow=!0,D.layers.set(1),s.add(D)}const u=new ce(o,a.m.verdigris);u.name=`Jade aureole finial - ${d}`,u.position.set(p,6.62,28-.31),u.scale.set(.82,1.12,.7),u.castShadow=!0,u.layers.set(1),s.add(u);const v=new re(c,a.m.metal,4);for(let g=0;g<4;g++){const x=g*Math.PI/2;f.position.set(p+2.55*Math.cos(x),3.82+2.76*Math.sin(x),28-.39),f.scale.setScalar(1),f.rotation.set(0,0,0),f.updateMatrix(),v.setMatrixAt(g,f.matrix)}v.name=`Aureole brass pins - ${d}`,v.layers.set(1),s.add(v)}e(-10.3,"left"),e(10.3,"right");for(const[p,d]of i){const m=new re(n,a.m[p],d.length);m.instanceMatrix.setUsage(_t),d.forEach((h,u)=>m.setMatrixAt(u,h)),m.castShadow=p!=="clear",m.receiveShadow=p!=="clear",m.layers.set(1),s.add(m)}return s}function xo(a,s,n){const t=a.atlas("treetops");t.anisotropy=2;const l=Kt(a,t),o=a.group(),c=a.group(),i=io(a),f=a.group(),r=a.group(),e=a.group();po(o,c,f,r,e);const p=e.finish();o.root.add(p);const d=n.clone();d.position.fromArray(X.pool),d.traverse(z=>{z.isMesh&&(z.layers.set(1),z.castShadow=z.receiveShadow=!0,z.material.name==="Lagoon tile"&&(z.material=a.m.water))});const m=r.finish();m.add(d,f.finish()),o.root.add(m),c.box("drive",0,-.104,21,78,.2,46);const h=mo(c,s,a.owned),u=a.group();vo(u);const v=u.finish();v.add(yo(a)),co(a,i,v,m);const g=[-1,1].map(z=>{const k=a.group();k.panel("foyerGlass",0,1.79,.1,2,3.58);for(let D of[-1,1])k.box("metal",D*.966,1.79,.08,.065,3.58,.1),k.box("metal",0,1.79+D*1.73,.08,2,.115,.1);return k.cyl("metal",-z*.74,1.34,.19,.06,1.4,.06),k.finish()}),x=o.finish();return x.traverse(z=>{z.isMesh&&z.layers.set(1)}),{woods:i,rear:p,lanterns:h,upper:m,facade:x,portico:c.finish(),garden:v,slides:g,dusk:l}}function bo(a,s,n,t){const l=new It(n,t,.1,1200);return l.position.fromArray(a),l.lookAt(...s),l.updateMatrixWorld(),new ee().multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)}const wo=bo([0,117.67368,155.76463],[0,25.79305,-8.70611],42.39605,1600/820),st=`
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
  }`;function Mo(a,s){const n=a.map;return new K({uniforms:{...s,finish:{value:n},paint:{value:a.color},repeat:{value:(n==null?void 0:n.repeat)??new qe(1,1)},offset:{value:(n==null?void 0:n.offset)??new qe}},defines:n?{SURFACE:1}:{},vertexShader:`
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
      }`,fragmentShader:st+`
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
      }`})}function zo(a,s,n){const t=new Set(Object.values(a.m)),l={wings:{value:s.wings},survey:{value:s["court-day"]},surveyCamera:{value:wo}},o=new Map,[c,i]=n;for(const f of n)f.traverse(r=>{if(!r.isInstancedMesh)return;const e=r.material;if((f===c||f===i)&&e.isMeshStandardMaterial&&!e.transparent&&e.metalness<.5&&e!==a.m.water){if(!o.has(e)){const m=Mo(e,l);o.set(e,m),a.owned.push(m)}r.material=o.get(e);return}if(!t.has(e)||e.transparent||e.alphaTest||e.isMeshBasicMaterial)return;t.delete(e);const p=e.onBeforeCompile,d=e.customProgramCacheKey();e.customProgramCacheKey=()=>"arrival-daylight:"+d,e.onBeforeCompile=function(m,h){p.call(this,m,h),Object.assign(m.uniforms,l);const u="#include <project_vertex>",v=`
        #ifdef USE_INSTANCING
          sitePoint=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;
        #else
          sitePoint=(modelMatrix*vec4(position,1.)).xyz;
        #endif
      `;m.vertexShader=`varying vec3 sitePoint;
`+(e.isShaderMaterial?m.vertexShader.replace(/void main\(\)\s*\{/,`void main(){
`+v):m.vertexShader.replace(u,u+`
`+v));const g=e.isShaderMaterial?"#include <colorspace_fragment>":"#include <fog_fragment>";m.fragmentShader=st+`
`+m.fragmentShader.replace(g,g+`
 gl_FragColor.rgb=daylight(gl_FragColor.rgb);`)}})}function So(a,s){a.fillStyle="#a8a59f",a.fillRect(0,0,s,s),a.scale(s/30,s/30),a.translate(15,30);function n(l,o,c,i,f,r){a.save(),a.translate(l,o),a.scale(c,i);const e=a.createRadialGradient(0,0,0,0,0,1);e.addColorStop(0,f+"ff"),e.addColorStop(.43,f+"a6"),e.addColorStop(1,f+"00"),a.fillStyle=e,a.globalAlpha=r,a.fillRect(-1,-1,2,2),a.restore()}function t(l,o,c,i){n(l,o,c*1.3,i*1.25,"#231911",.74),n(l,o,c*.79,i*.86,"#160f0c",.96)}n(0,0,11,9,"#ecf6ff",.78);for(let l=0;l<12;l++){const o=-1.25-2.5*l;for(const c of[-1,1])n(c*1.62,o,1.79,2.02,"#fff2dc",.55)}for(const l of[-1,1]){for(let o=0;o<5;o++){const c=-3-o*6;if(n(l*5.15,c+1,3,3.4,"#ffe6b4",.9),t(l*5.15,c,1.53,1.58),!(o===3||o===4&&l<0)){n(l*8.5,c,2.8,2.5,"#ffe6b4",.8),t(l*8.5,c,.78,.78);for(const i of[-1,1])t(l*8.5+i*1.19,c,1.05,1.15);t(l*5.14,c+1.4,1,1)}}for(const[o,c,i,f]of[[3.31,-8.1,1.46,1.5],[3.8,-18.75,2,2]])t(o*l,c,i,f);for(let o=0;o<5;o++)t(l*3.32,-12.88-o*1.06,1.41,1.4),t(l*3.15,-23.65-o*1.18,.92,1.69);n(l*14.58,-15,1.3,26,"#1b100c",.91)}t(7,-20.6,5.6,1.8),t(-8,-19.1,5.24,2.4)}const ko=`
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
`,Po=`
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
`,jo=`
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
`;function Co(a,s){const n=Z(768,768,So);n.anisotropy=1,a.owned.push(n);const t=new Map;for(const[l,o,c]of[["sandstone",.45,.16],["stone",.38,.12],["mural",0,.04],["oak",.23,.28],["teak",.23,.32],["onyx",.42,.22],["polished",0,0],["rug",0,.01],["marble",.45,.11]]){const i=a.m[l],f=new K({uniforms:{finish:{value:l==="sandstone"?a.m.polished.map:i.map},pool:{value:n},tint:{value:i.color},sheen:{value:c},repeatSize:{value:o}},vertexShader:ko,fragmentShader:l==="polished"?jo:Po});t.set(i,f),a.owned.push(f)}for(const l of s.children){const o=t.get(l.material);o&&(l.material=o)}}function Ro(a){const s=a.m.oak.map;for(const[n,t,l,o]of[["wallSilk",Ht(a),6,13023910],["carpet",a.atlas("runner"),1,16777215],["panelWood",s,1,15191739],["wainscot",s,2,14271917],["print",a.m.mural.map,1,16777215]])a.m[n]=new K({uniforms:{finish:{value:t},tint:{value:new Q(o)},scale:{value:l},artwork:{value:n==="print"}},vertexShader:`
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
        }`})}function Ze(a,s,n,t){a.box("metal",s,n,t,.496,1.76,.058),a.box("onyx",s,n,t+.032,.444,1.7,.049);for(const l of[-.17,.17])a.box("metal",s+l,n,t+.064,.014,1.59,.018);for(const l of[-.55,.55])a.box("bronze",s,n+l,t+.12,.078,.065,.23);Me(a,s,n,t+.224,1.08),a.panel("light",s,n,t+.36,2.04,3.16)}function _o(a,s){a.box("onyx",s,.377,-8.1,1.12,.646,1.17),a.box("bronze",s,.041,-8.1,1.04,.082,1.09),a.box("shadow",s,.704,-8.1,1.09,.014,1.14);for(const t of[.089,.641,.692])a.box("metal",s,t,-8.1,1.135,.018,1.185);for(const t of[-1,1]){a.box("metal",s+t*.506,.367,-8.1+.588,.012,.54,.014);for(const l of[-1,1])a.box("metal",s+t*.083,.367+l*.083,-8.1+.59,.015,.242,.012,0,0,t*l*Math.PI/4)}a.foot(s,-8.1,2.35,2.42),U(a,s,.707,-8.1,2.1+Math.sign(s)*.11,2+Math.sign(s)),U(a,s,.71,-8.1+.3,.95,1)}function Io(a,s,n){a.cyl("metal",s,5.745,n,1.16,.068,1.16);for(let t=0;t<3;t++){const l=t*Math.PI*2/3,o=s+.35*Math.cos(l),c=n+.35*Math.sin(l),i=1.05+.29*t;a.box("bronze",o,5.715-i/2,c,.018,i,.018),a.cyl("opal",o,5.34-i,c,.31,.75,.31);for(const f of[4.969,5.678,5.727])a.cyl("metal",o,f-i,c,.332,.031,.332)}}function je(a,s,n,t,l,o){for(let c=0;c<3;c++){const i=o+c*2.4,f=l*(1-.126*c);a.panel("orchid",s+Math.sin(i)*l*.21,n+.449*f,t+Math.cos(i)*l*.21,f,f,i+.43,.13)}}function Do(a,s){go(a);const n=a.group(),{box:t,panel:l,cyl:o,foot:c}=n,i=[];t("polished",0,-.063,-15,30,.12,30),t("oak",0,6.35,-15,30,.24,30),t("teak",0,5.99,-15,5.1,.22,30);for(let e=0;e<12;e++){const p=-1.25-e*2.5;t("oak",0,5.866,p,2.51,.056,2.32);for(const d of[-1,1])t("metal",d*1.18,5.836,p,.018,.014,2.17),t("metal",0,5.836,p+d*1.08,2.37,.014,.018)}for(const e of[-1,1]){t("glow",e*3.24,6.14,-15,1.49,.056,30),t("cream",e*3.49,6.04,-15,1.08,.17,30),t("cream",e*9.16,5.97,-15,10.25,.22,30),t("oak",e*8.76,5.85,-15,7.62,.15,30);for(const p of[2.48,4.04,4.88,12.61])t("metal",e*p,5.86,-15,.033,.062,30);for(let p=0;p<12;p++){const d=-1.25-p*2.5;for(const m of[1.62,6.22,10.7]){const h=m<2?5.87:5.77;o("pewter",e*m,h,d,.215,.041,.215),o("glow",e*m,h-.023,d,.14,.012,.14)}}}for(const e of[-1,1]){t("stone",e*14.6,3,-15,.55,6,30),t("marble",e*3.65,.003,-15,.29,.013,30),t("bronze",e*3.37,.003,-15,.045,.013,30),t("metal",e*3.89,.003,-15,.055,.013,30);for(let p=0;p<5;p++){const d=-3-p*6,m=e*5.15;t("sandstone",m,3,d,1.28,6,1.4);for(const u of[.32,3.8,5.56])t("bronze",m,u,d,1.3,.014,1.42);if(t("onyx",m,.14,d,1.34,.28,1.46),t("metal",m,.292,d,1.36,.036,1.47),c(m,d,4,4),Ze(n,m,2.32,d+.71),l("light",m,.017,d+1.25,3.8,4,0,-Math.PI/2),p===3||p===4&&e<0)continue;const h=e*8.5;(p===1||p===2)&&Io(n,h,d),t("rug",h,.013,d,5,.024,4);for(const u of[-1,1]){const v=new ee().makeRotationY(-u*1.32);i.push(v.setPosition(h+1.19*u,.026,d))}o("marble",h,.36,d,.85,.08,.85),o("metal",h,.19,d,.3,.35,.3),o("metal",h,.59,d,.05,.42,.05),o("opal",h,.93,d,.52,.44,.52);for(const u of[.71,1.15])o("metal",h,u,d,.53,.014,.53);if(l("light",h,.96,d+.28,1.28,1.28),c(h,d,3,2),p!==3){o("onyx",e*5.14,.46,d+1.4,.77,.95,.77);for(const u of[.13,.855,.926])o("metal",e*5.14,u,d+1.4,.792,.024,.792);U(n,e*5.14,.87,d+1.4,1.86,p)}}t("stone",e*8.3,3,-30,13.15,6,.4),t("oak",e*8.3,3,-29.75,11.6,5.65,.17),l("mural",e*8.3,3.2,-29.62,10.3,4.44);for(const p of[.96,5.44])t("metal",e*8.3,p,-29.597,10.4,.046,.066);for(const p of[-5.17,-2.58,0,2.58,5.17])t("metal",e*8.3+p,3.2,-29.596,.038,4.44,.059);t("onyx",e*3.15,.65,-26,.59,1.3,6),t("metal",e*3.15,1.28,-26,.612,.07,6.025);for(let p=0;p<11;p++)U(n,e*3.15,1.24,-23.28-p*.53,.54+.1*Math.sin(4*p),p)}for(const e of[-1,1]){const p=e*3.32;t("sandstone",p,.47,-15,1.28,.94,5.28),t("onyx",p,1.023,-15,1.18,.225,5.14),t("shadow",p,1.139,-15,1.14,.018,5.12);for(const d of[-1,1]){t("metal",p+d*.575,1.161,-15,.048,.075,5.16),t("metal",p,1.161,-15+d*2.55,1.15,.075,.059);for(let m=0;m<10;m++){const h=-12.777-m*.49,u=.36+.082*Math.cos(.67*m+d);l("jasmine",p+.342*d,1.116+u*.42,h,.6,u,d*1.15)}}t("metal",p,.062,-15,1.315,.12,5.3),c(p,-15,2.75,7.25);for(let d=0;d<8;d++)je(n,p,1.12,-12.83-d*.62,.74+.13*Math.cos(d*3+e),d*1.35+e);t("sandstone",e*3.8,3,-18.75,1.48,6,1.63);for(const d of[.32,3.88,5.56])t("bronze",e*3.8,d,-18.75,1.5,.018,1.65);Ze(n,e*3.8,2.92,-17.92);for(let d=0;d<24;d++)t("oak",e*2.676,.525,-12.53-.214*d,.045,.76,.162);t("metal",e*2.65,.914,-15,.028,.033,5.25),t("shade",e*2.654,.142,-15,.028,.019,5.16),l("light",e*3.8,.023,-17.64,2.3,2.83,0,-Math.PI/2)}t("sandstone",0,3.545,-18.75,6.32,.69,1.5),t("metal",0,3.902,-18.75,6.32,.044,1.55);for(const e of[-1,1])l("light",e*2.65,.025,-15,2.1,7.6,0,-Math.PI/2),t("onyx",e*2.85,.005,-14.93,.13,.009,29.83),t("metal",e*2.73,.005,-14.93,.022,.01,29.83);t("glow",0,3.183,-18.1,6.32,.029,.042),t("oak",0,4.92,-19.57,6.32,2.13,.16),l("diffuser",0,4.92,-19.45,5.86,1.96);for(let e=-18;e<=18;e++)t("bronze",e*.16,4.92,-19.4,.03,2,.078);for(const e of[-1,1])t("metal",e*2.95,4.91,-19.35,.056,2.03,.09),t("oak",e*2.72,4.91,-19.24,.39,2.03,.12),t("metal",e*2.5,4.91,-19.18,.035,2.03,.061),t("metal",e*2.5,3.54,-17.986,.026,.52,.04);for(const e of[3.99,5.76])t("metal",0,e,-19.28,5.03,.043,.042);t("onyx",0,3.969,-18.67,2.86,.119,1.14),t("metal",0,4.044,-18.67,2.77,.038,1.1),o("bronze",0,4.1,-18.67,.9,.096,.9),t("oak",0,3.54,-17.982,4.88,.53,.06);for(const e of[3.27,3.81])t("metal",0,e,-17.94,4.91,.018,.024);n.print("G R A N D    H Y A T T",0,3.55,-17.94,2.64,.365),n.root.add(rt(a));for(let e=0;e<17;e++)if(t("stone",-8,.093*e,-18.1-e*.34,5,.19*(e+1),.36),t("metal",-8,.186*e+.09,-17.92-e*.34,5,.022,.04),!(e%2))for(const p of[-10.3,-8,-5.7])o("bronze",p,.61+.186*e,-18.1-e*.34,.043,1.04,.043);for(const e of[-10.3,-8,-5.7])t("metal",e,2.6,-20.82,.09,.075,6.45,0,.5);t("stone",-8,3.08,-25.05,5,.18,2.85),t("oak",-8,1.5,-25.05,5,3,2.85),t("oak",-10.61,3.065,-26.62,7.32,.34,5.85),t("glow",-10.61,2.86,-23.66,7.33,.066,.09);for(let e=0;e<17;e++){const p=-14+e*.197;o("metal",p,3.77,-23.73,.035,1.2,.035)}t("bronze",-12.39,4.36,-23.73,3.33,.065,.085),t("onyx",-10.69,.44,-18.5,1.06,.88,3.54);for(let e=0;e<5;e++)je(n,-10.69,.88,-17.24-.63*e,.62+.14*Math.sin(e*4),e*3.44);t("oak",-14.19,3,-17.8,.16,5.71,9.7);for(let e=0;e<42;e++)t("bronze",-14.05,3,-22.4+e*.226,.14,5.5,.043);l("mural",-14.02,3.2,-19.61,6.54,3.68,Math.PI/2);for(const e of[-1,1])_o(n,e*3.31);t("marble",7,.59,-20.6,5.4,1.17,1.35),t("glow",7,1.15,-20.6,5.45,.05,1.41),t("oak",7,1.24,-20.6,5.6,.13,1.5),t("onyx",7,.1,-20.6,5.44,.2,1.38);for(let e=0;e<35;e++)t("bronze",4.45+e*.15,.65,-19.9,.04,.91,.064);for(const e of[5.7,8.3])o("metal",e,1.46,-20.67,.042,.35,.042),t("iron",e,1.68,-20.64,.61,.38,.05,0,-.15),t("metal",e,1.32,-20.64,.39,.021,.24);o("onyx",7,1.46,-20.38,.36,.35,.36),je(n,7,1.59,-20.38,.68,.37);for(const e of[-1,1])for(const p of[-5,-11,-25]){t("oak",e*14.23,2.85,p,.14,5.7,5.67),l("mural",e*14.14,2.97,p,4.53,2.67,-e*Math.PI/2);for(const d of[1.63,4.31])t("metal",e*14.11,d,p,.117,.025,4.6);t("glow",e*14.1,4.53,p,.04,.046,4.7)}t("oak",0,4.82,-30,3.7,2.43,.5),t("metal",0,3.55,-29.7,3.65,.085,.33);for(const e of[-1,1])t("oak",e*2.04,2.92,-29.71,.4,5.84,.29),t("metal",e*1.86,2.92,-29.54,.044,5.84,.081),t("metal",e*2.23,2.92,-29.54,.044,5.84,.081),Me(n,e*2.04,2.34,-29.425,1.35),l("light",e*2.04,2.34,-29.25,1.51,3.65);for(const e of[3.86,4.78])t("metal",0,e,-29.712,3.36,.023,.09);n.print("G U E S T    R O O M S",0,4.29,-29.69,2.76,.46);const f=n.finish();Co(a,f);for(const e of f.children)e.castShadow=!1,(e.material===a.m.bronze||e.material===a.m.shadow)&&e.layers.set(1);const r=new _e;return f.add(r),s.updateMatrixWorld(),s.traverse(e=>{if(!e.isMesh)return;const p=new re(e.geometry,e.material,i.length);i.forEach((d,m)=>p.setMatrixAt(m,d.clone().multiply(e.matrixWorld))),p.layers.set(1),r.add(p)}),{hall:f,seating:r}}function Bo(a){Ro(a);const s=a.group(),{box:n,panel:t,cyl:l}=s;n("oak",0,-.075,-42.5,3.68,.14,25),n("cream",0,3.68,-42.5,3.68,.17,25),n("carpet",0,.001,-42.49,2.67,.009,24.98);for(let f=0;f<6;f++){const r=-32.12-f*4.14;for(const e of[-1,1]){n("wallSilk",e*1.88,1.8,r,.15,3.61,4.14),n("panelWood",e*1.79,1.75,r,.07,3.57,1.87),n("shadow",e*1.73,1.29,r,.08,2.58,1.33),n("panelWood",e*1.68,1.25,r,.06,2.49,1.21);for(const d of[-1,1])n("metal",e*1.68,1.29,r+d*.66,.06,2.58,.024),n("metal",e*1.64,1.25,r+d*.54,.021,2.28,.014);for(const d of[.115,.91,2.385])n("metal",e*1.64,d,r,.021,.014,1.09);n("metal",e*1.64,1.18,r+.5,.05,.34,.132),n("onyx",e*1.602,1.18,r+.5,.041,.3,.112),n("shade",e*1.58,1.291,r+.5,.006,.007,.065),n("metal",e*1.64,1.66,r,.042,.042,.042),n("wainscot",e*1.79,.71,r,.076,.97,4.14);for(const d of[-1,1]){const m=r+1.5*d;for(const h of[.32,1.1])n("bronze",1.742*e,h,m,.023,.018,.91);for(const h of[-.45,.45])n("bronze",1.742*e,.71,m+h,.023,.79,.018)}n("metal",e*1.77,1.21,r,.11,.031,4.14),n("metal",e*1.77,.235,r,.12,.015,4.14),n("onyx",e*1.78,3.47,r,.16,.19,4.14);const p=r-1.47;n("oak",e*1.78,2.12,p,.079,1.26,.83),n("metal",e*1.735,2.12,p,.027,1.21,.79),n("linen",e*1.712,2.12,p,.023,1.16,.74),t("print",e*1.699,2.12,p,.58,.97,-e*Math.PI/2),n("metal",e*1.69,2.83,p,.22,.044,.56),n("shade",e*1.598,2.802,p,.033,.023,.51),n("metal",e*1.565,1.12,r+.44,.12,.047,.31),n("bronze",e*1.77,.117,r,.2,.23,4.16),n("metal",e*1.78,1.85,r+1.46,.15,1.08,.284),n("onyx",e*1.7,1.85,r+1.46,.041,1.023,.222),Me(s,e*1.61,1.85,r+1.46,.655),t("light",e*1.52,1.86,r+1.46,1.33,2.27,-e*Math.PI/2),n("bronze",e*1.3,.012,r,.045,.009,4.14),n("shade",e*1.646,.08,r,.031,.015,4.14),n("metal",e*1.677,3.36,r,.094,.026,4.14),n("metal",e*1.31,3.43,r,.031,.03,4.14),n("glow",e*1.47,3.41,r,.09,.09,4.15)}n("oak",0,3.54,r,2.77,.2,4.09);for(const e of[-1,1])l("metal",0,3.425,r+e*1.03,.219,.039,.219),l("glow",0,3.4,r+e*1.03,.143,.023,.143),t("light",0,3.381,r+e*1.03,1.4,1.4,0,Math.PI/2)}for(const f of[-1,1]){n("oak",f*1.24,1.8,-55,1.22,3.61,.19);for(let r=0;r<13;r++)n("bronze",f*(.82+r*.076),1.8,-54.884,.029,3.58,.047);n("metal",f*.65,1.35,-54.91,.085,2.7,.22),n("bronze",f*1.26,1.74,-54.76,.21,1.18,.2),Me(s,f*1.26,1.75,-54.615,.929),t("light",f*1.26,1.7,-54.47,1.24,2.72)}n("oak",0,3.14,-55,1.45,.95,.21),n("metal",0,2.66,-54.87,1.42,.118,.21);const o=s.finish(),{m:c}=a,i=o.children.filter(f=>[c.onyx,c.print,c.linen,c.shade].includes(f.material)||f.geometry.type==="CylinderGeometry"&&[c.metal,c.bronze].includes(f.material));for(const f of o.children)[a.m.oak,a.m.wallSilk,a.m.glow,a.m.carpet].includes(f.material)?f.layers.set(0):f.layers.set(1),f.castShadow=!1,f.material===a.m.wallSilk&&(f.renderOrder=1);return{passage:o,passageDetails:i}}function Fo(a,s){a.material("enamel",{color:1201240,map:a.m.metal.map,roughness:.31,metalness:.28});const n=a.group(),{box:t,print:l,cyl:o,round:c}=n;t("oak",.62,1.3,0,1.24,2.6,.095);for(let f of[.075,1.165])t("metal",f,1.3,.049,.01,2.6,.007);for(let f of[.35,2.24])t("metal",.62,f,.049,1.1,.009,.007);t("metal",.62,1.76,.057,.66,.35,.026),t("enamel",.62,1.76,.071,.63,.32,.018);for(const f of[-.29,.29]){t("metal",.62+f,1.76,.081,.004,.277,.003);for(const r of[-.139,.139])o("metal",.62+f,1.76+r,.083,.017,.01,.017,0,Math.PI/2)}for(const f of[1.621,1.899])t("metal",.62,f,.081,.58,.004,.003);l(s||"Suite",.62,1.76,.083,(s==null?void 0:s.length)>4?.91:1.46,.236);for(const f of[.19,1.3,2.39])o("bronze",.006,f,.054,.032,.164,.032);c("metal",1.075,1.18,.083,.14,.39,.089),c("iron",1.075,1.277,.121,.113,.158,.036),o("metal",1.075,1.094,.165,.059,.103,.059,0,Math.PI/2),c("metal",.995,1.094,.218,.232,.039,.053),o("bronze",1.075,1.255,.139,.062,.004,.062,0,Math.PI/2),o("iron",1.075,1.255,.142,.055,.004,.055,0,Math.PI/2),t("shade",1.075,1.313,.142,.066,.008,.018),o("metal",.62,1.49,.065,.027,.073,.027,0,Math.PI/2),o("iron",.62,1.49,.102,.017,.005,.017,0,Math.PI/2);const i=n.finish();return i.position.set(-.62,0,-55),i}function Ce(a){const s=[],n=new ee;a.traverse(o=>{if(!o.isInstancedMesh||!o.frustumCulled||o.count<4||o.instanceColor)return;o.geometry.boundingBox||o.geometry.computeBoundingBox();const c=o.count,i=[],f=new Dt;for(let r=0;r<c;r++){o.getMatrixAt(r,n);const e=o.geometry.boundingBox.clone().applyMatrix4(n);o.layers.isEnabled(0)&&(e.min.y=Math.min(e.min.y,.028-e.max.y)),i.push(e),f.union(e)}o.frustumCulled=!1,o.instanceMatrix.setUsage(Bt),s.push({mesh:o,objects:i,bounds:f,original:o.instanceMatrix.array.slice(),order:Uint32Array.from(i,(r,e)=>e)})});const t=new ot,l=new ee;return o=>{t.setFromProjectionMatrix(l.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(const{mesh:c,objects:i,bounds:f,original:r,order:e}of s){if(!c.visible)continue;const p=c.instanceMatrix;let d=0,m=-1,h=-1;if(t.intersectsBox(f)){for(let u=0;u<i.length;u++)if(t.intersectsBox(i[u])){if(e[d]!==u){e[d]=u;for(let v=0;v<16;v++)p.array[d*16+v]=r[u*16+v];m<0&&(m=d),h=d}d++}}c.count=d,m>=0&&(p.addUpdateRange(m*16,(h-m+1)*16),p.needsUpdate=!0)}}}function Lo(a){const s=[],n=[],t=[],l=[],{sin:o,cos:c,PI:i}=Math,f=i*2,r=0,e=1,p=2,d=3,m=4;function h(w,P,R,M,C=0,j=0){s.push(w,P*.82,R),n.push(M,C,j)}function u(w,P,R,M=t){M.push(w,P,w+R,P,P+R,w+R)}function v(w,P,R,M,C){for(let j=0;j<C.length;j++){const[I,b]=C[j],y=s.length/3;for(let _=0;_<M;_++){const F=f*_/M;if(h(w+b*c(F),-I,P+b*o(F),R,_/M,j),j){const B=y-M+_;u(B,y-M+(_+1)%M,M),b>.15&&_%4===0&&u(B,y-M+(_+4)%M,M,l)}}}}function g(w,P,R,M,C){v(w,P,r,4,[[R,.006],[M-.185,.006],[M-.16,C*.58]]),v(w,P,m,6,[[M-.17,.01],[M-.08,C],[M,.004]])}for(const[w,[P,R,M]]of[[19,1.61,.42],[15,1.24,.8],[11,.88,1.17],[8,.55,1.47]].entries()){v(0,0,r,48,[[.008,R+.038],[.075,R+.038],[.092,R+.02],[.092,R-.036],[.008,R-.036]]);for(let C=0;C<P;C++){const j=f*C/P+w*.59,I=[e,d,p,d,r][(C+2*w)%5],b=M+.085*o(3*j),y=R*c(j),_=R*o(j);v(y,_,r,4,[[.08,.006],[b-.043,.006],[b,.04],[b+.039,.022]]);for(let B=0;B<=9;B++){const O=B/9,N=o(i*O),V=j+.46*O;for(let J=0;J<=6;J++){const te=J/3-1,S=te*(.009+.225*N**.74),q=R-.34*O**1.8+.122*(1-te*te)*N,Y=-b-.021-.89*O+.24*O*O+.34*S,oe=s.length/3;h(q*c(V)-S*o(V),Y,q*o(V)+S*c(V),I,te,O),B&&J&&u(oe-8,oe-7,7),B&&J&&B%3===0&&J%3===0&&u(oe-24,oe-21,21,l)}}const F=j+i/P;g(R*c(F),R*o(F),.08,b+.66+.19*c(4*F),.048)}}for(const[w,P,R]of[[32,1.819,.82],[18,.41,2.14]]){v(0,0,r,64,[[0,P+.034],[.104,P+.034],[.104,P-.034],[0,P-.034]]),v(0,0,d,64,[[.041,P+.037],[.07,P+.037]]);for(let M=0;M<w;M++){const C=f*M/w;g(P*c(C),P*o(C),.1,R+.176*c(4*C),.054)}}v(0,0,d,24,[[.05,.23],[1.69,.34],[1.97,.27],[2.22,.07]]);for(let w=0;w<3;w++){const P=.335-w*.073,R=1.871+w*.137;v(0,0,r,24,[[R,P],[R+.039,P],[R+.066,P-.074]])}g(0,0,2.1,2.48,.11);const x=new Re;x.setIndex(t),x.setAttribute("position",new we(s,3)),x.setAttribute("finish",new we(n,3)),x.computeVertexNormals();const z=new K({side:se,vertexShader:`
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
      }`});a.owned.push(x,z);const k=new ce(x,z);k.position.set(0,5.83,-7.87),k.layers.set(1);const D=new Re;D.setIndex(l);for(const[w,P]of Object.entries(x.attributes))D.setAttribute(w,P);const E=new ce(D,z);return E.layers.set(2),k.add(E),a.owned.push(D),k}const To=G.lazy(()=>(ne.preload("/assets/arrival/packed/salon.glb"),Fe.preload(Le,"/assets/arrival/city.webp"),Et.preload(["diff","nor_gl","arm"].map(a=>"/assets/hotel/oak-"+a+".jpg")),ne.preload("/assets/hotel/furniture.glb"),Ot(()=>import("./Suite-CpibKGYi.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18])))),it=["daybreak","district","court-day","wings","crowns","flats","cloudbank","cloud","treetops","roofscape","interiors","ficus","frangipani","bloom","grass",...$t];var Ke;const le=((Ke=navigator.connection)==null?void 0:Ke.saveData)||(navigator.deviceMemory||8)<=4||matchMedia("(max-width: 820px), (pointer: coarse) and (max-width: 1100px)").matches,Ao=new Set(["calacatta","grove","runner","cloud","cloudbank","court-day","district","wings","crowns","flats","heliconia","interiors","jasmine","orchid","outlook","palm","rain","treetops"]),lt=it.map(a=>"/assets/arrival/"+(le&&Ao.has(a)?"compact/":"")+a+".webp"),ct=le?"/assets/arrival/compact/sunrise.hdr":"/assets/hotel/sunrise.hdr",ye=["oasis","court-lantern","lounge"].map(a=>"/assets/arrival/packed/"+a+".glb");class Go extends G.Component{constructor(){super(...arguments);Ve(this,"state",{failed:!1})}static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(){this.props.onFallback()}render(){return this.state.failed?null:this.props.children}}const Eo=new Be(-116,99,59),Oo=new Be(36,57,-24);function Wo({motion:a,plan:s,view:n,number:t,active:l,pins:o,pinLayer:c,onReady:i}){const f=Fe(Le,lt),r=G.useMemo(()=>Object.fromEntries(it.map((b,y)=>[b,f[y]])),[f]),{scene:e}=ne(ye[0]),{scene:p}=ne(ye[1]),{scene:d}=ne(ye[2]),{invalidate:m,advance:h,gl:u,scene:v,camera:g,size:x,setDpr:z}=At(),k=G.useRef({}),[D,E]=G.useState(()=>!!s&&a.p>=.61);G.useLayoutEffect(()=>{const b=u.domElement.closest(".mh-stage").offsetLeft,y=k.current;y.rail=b,y.cameraPath=Ut(Vt(x.width,x.height,b),n||void 0),y.cameraPose=[],m()},[u,x.width,x.height,n,m]);const w=G.useMemo(()=>{const b=Xe(r,!0),y=xo(b,p,e);zo(b,r,[y.facade,y.woods,y.portico,y.garden]);const _=Do(b,d),{passage:F,passageDetails:B}=Bo(b);return{...y,kit:b,..._,passage:F,passageDetails:B,canopy:Lo(b),viewPortico:Ce(y.portico),viewHall:Ce(_.hall),viewPassage:Ce(F)}},[r,p,e,d]),P=G.useMemo(()=>{const b=Xe(r),y=Fo(b,t),_=y.children.filter(F=>F.material!==b.m.oak);return{kit:b,mesh:y,details:_}},[r,t]);G.useEffect(()=>()=>w.kit.dispose(),[w]),G.useEffect(()=>()=>P.kit.dispose(),[P]);const R=G.useRef(),M=G.useRef(),C=G.useRef(),j=G.useRef(),I=G.useMemo(()=>Jt(le),[]);return G.useEffect(()=>()=>{I.geometry.dispose(),I.dispose()},[I]),G.useLayoutEffect(()=>{if(a.p>=.032||!u.extensions.has("KHR_parallel_shader_compile"))return;const b=k.current;let y;return b.compiling=!0,y=requestAnimationFrame(()=>{u.compile(v,g);const _=performance.now();function F(){if(performance.now()-_<6e3&&u.info.programs.some(B=>B.isReady&&!B.isReady())){y=requestAnimationFrame(F);return}b.compiling=!1,m()}F()}),()=>{cancelAnimationFrame(y),b.compiling=!1}},[u,v,g,a,m]),G.useLayoutEffect(()=>{a.invalidate=m,a.draw=()=>h(performance.now(),!1),g.rotation.order="YXZ",g.layers.enable(1),R.current.shadow.camera.layers.enable(1);const{width:b,height:y}=x,_=Nt(b,y,window.devicePixelRatio||1,le,Math.min(u.capabilities.maxTextureSize,u.getContext().getParameter(u.getContext().MAX_RENDERBUFFER_SIZE)));return Object.assign(k.current,{budget:_,roomBudget:qt(b,y,_),level:1,pressure:0,steady:0,busy:!1,constrained:!1}),z(_[0]),m(),()=>{cancelAnimationFrame(k.current.readyFrame),k.current.readyFrame=0,delete a.draw,delete a.invalidate,clearTimeout(k.current.id)}},[a,h,m,x.width,x.height,z]),tt(()=>{var Ue;const b=performance.now(),y=k.current,_=b-y.last;y.last=b;const F=a.look||0,B=y.yaw||0,O=a.reduced?1:-Math.expm1(-Math.min(_||16,45)/(F?48:100)),N=Math.abs(B-F)<5e-4?F:B+(F-B)*O;y.yaw=N;let V=N!==F;const J=a.reduced?1:-Math.expm1(-Math.min(_||16,48)/32);if(a.p===1)for(const A of["orbit","tilt"]){const W=a[A+"Goal"]??a[A],H=W-a[A];Math.abs(H)<35e-5?a[A]=W:(a[A]+=H*J,V=!0)}y.settling=V,V&&m();const te=y.pose!==void 0&&(y.pose!==a.p||N!==B||y.orbit!==a.orbit||y.tilt!==a.tilt);if(y.pose=a.p,y.orbit=a.orbit,y.tilt=a.tilt,te){const A=y.level;y.busy&&Xt(y,b-y.lastMove,a.interval),y.lastMove=b;const W=a.p>=.86?y.roomBudget:y.budget;(!y.busy||y.level!==A||W!==y.motionBudget)&&z(W[y.level]),y.motionBudget=W,y.busy||(y.busy=!0,y.id=setTimeout(function H(){const ae=320-(performance.now()-y.lastMove);if(ae>0||a.scrolling||y.settling){y.id=setTimeout(H,Math.max(48,ae));return}y.busy=!1,y.pressure=0,z(y.budget[0]),m()},320))}const S=a.p,q=L(.395,.48,S),Y=L(.91,.956,S);(Ue=v.background)!=null&&Ue.isColor&&v.background.setRGB(.79-.782*Y,.76-.738*Y,.68-.643*Y),s&&!D&&S>=.61&&E(!0);const oe=.73+.08*L(.16,.36,S);w.dusk.value=oe;const Te=y.compiling&&S<.032,$=!Te&&!y.shadow&&S<.032;I.material.uniforms.strength.value=L(.305,.344,S)*(1-L(.586,.64,S)),I.visible=$||I.material.uniforms.strength.value>0,I.userData.constrained=y.busy&&!$&&(y.constrained||y.level>=2||a.interval<10);const fe=y.rail*(S>=ke?1:L(.146,ke,S));y.railOffset=fe;const pe=Math.max(0,Math.floor(fe)-2);u.setScissorTest(pe>0),pe&&u.setScissor(pe,0,x.width-pe,x.height);const ie=y.cameraPath(S,a.orbit,a.tilt,y.cameraPose);g.position.fromArray(ie),g.lookAt(ie[3],ie[4],ie[5]);const Ae=(n==null?void 0:n.key)==="washroom",ft=.26+.46*L(.4,.49,S)+(Ae?1.51:.53)*L(.858,.894,S),pt=1-L(.765,.818,S)+L(.844,.885,S),Ge=N*ft*pt*L(.16,ke,S)*(1-L(.91,.934,S));g.rotation.y+=Ge,Ae&&(g.rotation.x-=.35*L(1.54,2.22,-Ge)),g.fov=ie[6],g.near=.035+.78*(1-L(.26,.4,S));const de=x.width-fe,ze=L(.762,.82,S)*(1-L(.82,.873,S));let Ee=0,Oe=0;if(ze>0)if(x.width>800){const A=.45*de-Math.min(370,.42*de);Ee=be.clamp(.2*x.height-A,0,de*.21)}else Oe=x.height*(.17+.11*(1-L(620,820,x.height)));const We=(s==null?void 0:s.ensuite)&&x.width<=670&&x.height>580?L(.94,1,S):0,dt=x.height<710?47:62,ut=s!=null&&s.ensuite&&x.height<=580?L(.94,1,S):0;g.zoom=1-We*.16*(1-L(620,812,x.height))-.068*ut,g.setViewOffset(de,x.height,Ee*ze-fe,Oe*ze-We*dt,x.width,x.height),v.fog.near=115,v.fog.far=870,v.fog.color.setRGB(.31,.38,.5);const ue=!$&&S<.032;if(w.woods.visible=!ue&&g.position.z>39,w.facade.visible=!ue&&g.position.z>8.5,w.portico.visible=!ue&&S<.47,w.garden.visible=!ue&&S<.391,w.upper.visible=g.position.y>26,w.rear.visible=g.position.y>25.6,w.portico.visible&&(w.lanterns.update(g,u.domElement.height),$||w.viewPortico(g)),w.slides.forEach((A,W)=>{A.visible=w.portico.visible,A.position.x=(W?1:-1)*(1+2.04*L(.401,.456,S))}),w.hall.visible=$||S>.296&&S<.658,w.canopy.visible=$||S>.305&&S<.521,w.passage.visible=$||S>.296&&S<.922,P.mesh.visible=w.passage.visible,w.seating.visible=$||S>.361,!$&&w.passage.visible){w.portico.visible||g.updateMatrixWorld(),w.hall.visible&&w.viewHall(g);const A=g.position.z;for(const W of w.passageDetails)W.visible=A<-10;for(const W of P.details)W.visible=A<-29;w.viewPassage(g)}const ht=(s==null?void 0:s.key)==="compact"?L(.888,.906,S):0;if(P.mesh.rotation.y=s?1.53*L(.823,.864,S)*(1-ht):0,Te)return;y.readyFrame||(y.readyFrame=requestAnimationFrame(()=>i(!0)));const he=S<.34?"court":S<.44?"canopy":g.position.y<((s==null?void 0:s.height)||3)-.22?"inside":S<.976?"lift":"cutaway";if(y.shadow!==he||y.shadowPlan!==n){const A=S<.44,W=he==="court"?115:13,H=R.current,ae=H.target;ae.position.set(0,0,he==="court"?-42:A?5:-59),ae.updateMatrixWorld(),H.position.copy(ae.position).add(A?Eo:Oo),Object.assign(H.shadow.camera,{left:-W,right:W,top:W,bottom:-W}),H.shadow.camera.updateProjectionMatrix(),u.shadowMap.autoUpdate=!1,u.shadowMap.needsUpdate=!0,y.shadow=he,y.shadowPlan=n}const me=L(.18,.39,S)*(1-q);M.current.color.setRGB(.77+.23*q,.92-.12*me,1-.17*q),R.current.color.setRGB(1,.83,.72-.069*q);const Se=L(.83,.89,S);M.current.intensity=.94-.3*me-q*.29+Y*.16,M.current.color.b+=.17*Se;const mt=1-L(.4,.439,S)+L(.441,.494,S);if(R.current.intensity=mt*(2.04-1.19*me-q*1.68+Y*.88),S>=.62){if(s!=null&&s.ensuite&&S>=.89){const A=s.ensuite,W=Math.sign(A.cx-A.partitionX)||1;j.current.position.set(A.cx+W*.225,2.47,-55+A.front-1.13),j.current.intensity=4.7*L(.89,.901,S)*(1-.65*Y)}else j.current.position.set(0,2.9,-53.8),j.current.intensity=7*(1-Se);C.current.position.set((n==null?void 0:n.cx)??0,2.62,((n==null?void 0:n.cz)??0)-55),C.current.intensity=5.7*Se}else{const A=1-L(.57,.62,S);C.current.position.set(0,4.9,-14.6),C.current.intensity=33*A,j.current.position.set(0,4.25,-24),j.current.intensity=39*A}v.environmentIntensity=.54-.21*me-q*.23+Y*.22,u.toneMappingExposure=.86+q*.21,u.domElement.dataset.progress=S.toFixed(6)},-1),T.jsxs(T.Fragment,{children:[T.jsx("color",{attach:"background",args:["#e6e2d7"]}),T.jsx("fog",{attach:"fog",args:["#ced4c6",79,344]}),T.jsx(oo,{motion:a,timing:k,maps:r}),T.jsx(Gt,{files:ct}),T.jsx("hemisphereLight",{ref:M,color:"#fff6eb",groundColor:"#af896f"}),T.jsx("directionalLight",{ref:R,position:[40,60,25],color:"#ffebd0",castShadow:!0,"shadow-mapSize":le?[1024,1024]:[2048,2048],"shadow-camera-far":340,"shadow-normalBias":.026,"shadow-bias":-35e-5}),T.jsx("primitive",{object:I}),T.jsx("primitive",{object:w.canopy}),T.jsx("pointLight",{ref:C,color:"#ffebd1",distance:15}),T.jsx("pointLight",{ref:j,color:"#ffdeac",distance:14}),[w.woods,w.facade,w.portico,w.garden,...w.slides,w.hall,w.passage,P.mesh].map(b=>T.jsx("primitive",{object:b},b.uuid)),s&&D&&T.jsx(G.Suspense,{fallback:null,children:T.jsx(To,{maps:r,plan:s,view:n,motion:a,active:l&&o,pinLayer:c})})]})}const Uo=G.memo(function(s){const n=G.useRef(null),t=G.useRef(null);return T.jsx(Go,{onFallback:s.onFallback,children:T.jsxs("div",{className:s.canLook?"mh-canvas mh-can-look":"mh-canvas",onPointerDown:l=>{!l.isPrimary||l.button!==0||l.target.tagName!=="CANVAS"||(n.current={room:s.active,id:l.pointerId,x:l.clientX,y:l.clientY,orbit:s.motion.orbit,tilt:s.motion.tilt},l.currentTarget.setPointerCapture(l.pointerId))},onPointerMove:l=>{var f,r,e,p;const o=n.current;if(!o||o.id!==l.pointerId||o.room!==s.active)return;if(!s.active){const d=l.clientX-o.x;s.motion.look=be.clamp(d/Math.min(window.innerWidth*.4,450),-1,1),(r=(f=s.motion).invalidate)==null||r.call(f);return}const c=o.orbit-(l.clientX-o.x)*.009,i=l.pointerType==="touch"?o.tilt:be.clamp(o.tilt+(l.clientY-o.y)*.003,-.32,.41);s.motion.orbitGoal=c,s.motion.tiltGoal=i,(p=(e=s.motion).invalidate)==null||p.call(e)},onLostPointerCapture:()=>{var l,o;n.current=null,s.motion.look=0,(o=(l=s.motion).invalidate)==null||o.call(l)},children:[T.jsx(Ft,{style:{pointerEvents:s.canLook||s.active?"auto":"none"},shadows:"soft",frameloop:"demand",resize:{scroll:!1},dpr:[1,2],gl:{antialias:!1,powerPreference:"high-performance",toneMapping:Lt},onCreated:({gl:l})=>{l.domElement.addEventListener("webglcontextlost",s.onFallback,{once:!0}),Fe.preload(Le,lt),Tt.preload({files:ct});for(const o of ye)ne.preload(o)},camera:{position:[0,50,110],near:.035,far:860},children:T.jsx(G.Suspense,{fallback:null,children:T.jsx(Wo,{...s,pinLayer:t})})}),s.active&&s.pins&&s.plan&&T.jsx(Wt,{layer:t,items:s.view.items,report:s.report})]})})}),Ho=Object.freeze(Object.defineProperty({__proto__:null,default:Uo},Symbol.toStringTag,{value:"Module"}));export{Ho as S,U as g,Z as p,Xe as s,Ht as w};
