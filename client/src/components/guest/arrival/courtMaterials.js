import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { painted } from "./studio.js";
import { refreshReflection } from "./quality.js";

export function courtFinishes(studio, treetops, slabs) {
  const { material, atlas, owned, m } = studio;
  const dusk = { value: 0 };
  slabs.wrapS = slabs.wrapT = T.RepeatWrapping;
  slabs.repeat.set(16, 8);
  owned.push(slabs);
  // Break up the repeating pavers with mineral grain, inlaid approach
  // strips and the soft shadows of the trees along the sunward kerb.
  material("drive", { map: slabs, roughness: 0.43, metalness: 0.11 });
  m.drive.userData.localFinish = true;
  m.drive.onBeforeCompile = (shader) => {
    shader.uniforms.granite = { value: m.onyx.map };
    shader.uniforms.leaves = { value: treetops };
    shader.vertexShader = "varying vec2 drivePoint;\n" + shader.vertexShader.replace(
      "#include <project_vertex>",
      "#include <project_vertex>\n drivePoint=(instanceMatrix*vec4(position,1.)).xz;",
    );
    shader.fragmentShader = "uniform sampler2D granite, leaves; varying vec2 drivePoint;\n" +
      shader.fragmentShader.replace("#include <map_fragment>", `
        #include <map_fragment>
        vec2 p = drivePoint;
        float mineral = texture2D(granite,p*vec2(.18,.24)).r;
        float breakup = texture2D(leaves,p*vec2(.049,.064),1.).g;
        float side = abs(p.x);
        float aa = max(.001,fwidth(p.x));
        float frame = abs(side-3.18);
        float edge = 1.-smoothstep(.147-aa,.147+aa,frame);
        float gold = 1.-smoothstep(.012,.012+aa,abs(frame-.203));
        float walk = 1.-smoothstep(39.,42.,p.y);
        float filtered = smoothstep(11.,18.,p.y)*(1.-smoothstep(37.,44.,p.y));
        filtered *= 1.-smoothstep(-1.,5.,p.x);
        float dapple = smoothstep(.021,.125,breakup);
        vec3 stone = diffuseColor.rgb*vec3(1.25,1.23,1.09) + vec3(.085,.077,.066)*min(mineral,.48);
        stone *= 1.-walk*edge*.64;
        stone = mix(stone,vec3(.34,.22,.109),walk*gold*.78);
        diffuseColor.rgb = stone*mix(vec3(1.),vec3(.69,.74,.82)+dapple*vec3(1.35,1.04,.68),filtered);
      `).replace("#include <roughnessmap_fragment>", `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor+.12*mineral-.15*edge,.24,.56);
      `);
  };
  // A single sheet instead of two blended faces. Reflect the same distant
  // skyline and near trees as the upper glazing, with a stronger edge sheen.
  m.foyerGlass = new T.ShaderMaterial({
    uniforms: { sky: { value: m.city.map }, trees: { value: treetops } },
    transparent: true, depthWrite: false,
    vertexShader: `
      varying vec3 eye;
      varying vec2 pane;
      void main() {
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        eye=cameraPosition-p.xyz;
        pane=uv;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      varying vec3 eye;
      varying vec2 pane;
      uniform sampler2D sky, trees;
      void main() {
        vec3 ray=normalize(eye);
        vec2 uv=vec2(.5+.63*ray.x,.55-.73*ray.y);
        vec3 skyline=texture2D(sky,uv).rgb;
        vec3 park=texture2D(trees,uv+vec2(.06,.18)).rgb;
        float canopy=smoothstep(.0,.23,ray.y);
        vec3 color=mix(skyline,park,canopy)*vec3(.69,.83,.92);
        float edge=1.-clamp(ray.z,0.,1.);
        float ceiling=1.-smoothstep(.22,.51,-ray.y);
        vec2 border=min(pane,1.-pane);
        float bevel=1.-smoothstep(.0,.012+fwidth(pane.x),border.x);
        float farGlass=smoothstep(20.,36.,cameraPosition.z);
        float sheen=.13+.55*edge*edge+.24*bevel;
        // Recessed glass picks up the warm soffit and a slim polished edge.
        color*=.32+.68*ceiling;
        color+=vec3(.54,.32,.13)*(.48*bevel+.16*smoothstep(.68,1.,pane.y));
        color=mix(color,color*.31+vec3(.049,.032,.022),farGlass);
        // Frosted safety markings move with each sliding leaf. Integrate the
        // hairlines over a pixel to keep them steady during the approach.
        vec2 metres = pane * vec2(2.,3.58);
        vec2 aa=max(fwidth(metres),vec2(.0001));
        float band=abs(metres.y-1.38);
        float trim=1.-smoothstep(.0,.003+aa.y,abs(band-.068));
        float diamond=abs(fract(metres.x*8.)-.5)*.125+band;
        float etch=1.-smoothstep(.0,.007+aa.x+aa.y,abs(diamond-.035));
        float frost=(trim*.36+etch*.58)*(1.-smoothstep(.004,.045,aa.y))
          *smoothstep(.02,.06,border.x);
        color=mix(color,vec3(.94,.829,.634),frost);
        gl_FragColor=vec4(color,mix(sheen+frost*.54,1.,farGlass));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  material("foliage", { color: 0x4a6234, map: atlas("travertine", 9), roughness: 0.9 });
  material("alloy", { color: 0xbfbcb6, metalness: 0.43, roughness: 0.35 });
  material("roofTrim", { color: 0x3d4042, metalness: .27, roughness: .59 });
  material("duct", { color: 0x9d9b97, metalness: .36, roughness: .54 });
  m.roofTrim.userData.localFinish = m.duct.userData.localFinish = true;
  material("limestone", { map: atlas("travertine", 2), color: 0xa999a7, roughness: 0.68 });
  material("stoneBand", { color: 0x5c5861, roughness: 0.6 });
  material("slate", { color: 0x343540, roughness: 0.45, metalness: 0.4 });
  material("lamp", { color: new T.Color(5.4, 2.1, 0.54) }, true);
  material(
    "poolLight",
    {
      color: 0xff992b,
      transparent: true,
      opacity: 0.76,
      map: m.ao.map,
      depthWrite: false,
      blending: T.AdditiveBlending,
    },
    true,
  );
  material("verdigris", { color: 0x519587, map: atlas("brass", 2), roughness: 0.36, metalness: 0.48 });
  material("sandstone", { color: 0xb09883, map: atlas("travertine"), roughness: 0.58 });
  const flutes = painted(1024, 32, (ctx, w, h) => {
    ctx.fillStyle = "#47352b";
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) {
      ctx.fillStyle = "#271912";
      ctx.fillRect(x, 0, 4, h);
      ctx.fillStyle = "#735a3d";
      ctx.fillRect(x + 4, 0, 2, h);
    }
  });
  owned.push(flutes);
  material("darkBronze", { map: flutes, roughness: 0.47, metalness: 0.4 });
  for (const id of ["hotelStone", "fascia"]) {
    material(id, {
      color: id === "hotelStone" ? 0xa6a2a8 : 0x979396,
      map: atlas("travertine", 4),
      roughness: 0.69,
    });
  }
  material("grille", { color: 0x57453c, map: flutes, roughness: 0.68 });
  material("parapet", { color: 0xbfbcb5, roughness: 0.74 });
  material("rooftop", { map: atlas("roofscape"), color: 0xc9cbd2, roughness: 0.85 });
  const roof = atlas("roofscape");
  roof.repeat.set(0.59, 0.94);
  roof.offset.set(0.39, 0.04);
  material("roofSurface", { map: roof, color: 0xc9cbd2, roughness: 0.87 });
  material("terrace", { color: 0x777880, map: atlas("travertine", 4), roughness: 0.82 });
  material("roofGlass", { color: 0x43525c, metalness: 0.54, roughness: 0.33 });
  material("awning", {
    color: 0x6f969b,
    metalness: 0.47,
    roughness: 0.21,
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
  });
  m.awning.onBeforeCompile = (shader) => {
    shader.uniforms.outlook = { value: m.city.map };
    shader.vertexShader = "varying vec3 roofPoint;\n" + shader.vertexShader.replace(
      "#include <project_vertex>", "#include <project_vertex>\n roofPoint=(instanceMatrix*vec4(position,1.)).xyz;",
    );
    shader.fragmentShader = "uniform sampler2D outlook; varying vec3 roofPoint;\n" + shader.fragmentShader.replace(
      "#include <opaque_fragment>", `
        vec3 reflected = inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float grazing = 1.-abs(reflected.y);
        vec3 environment = texture2D(outlook, vec2(.5-.46*reflected.x,.51+.47*reflected.y)).rgb;
        // From below, the near glass sees the dark drive and warm lights.
        // Only the far rim reflects the distant trees.
        float underside = smoothstep(.0,.48,-reflected.y);
        environment = mix(environment,vec3(.095,.071,.054),underside);
        vec2 grid = vec2(roofPoint.x/2.27,(roofPoint.z-.75)/1.03);
        vec2 edge = abs(fract(grid+.5)-.5);
        float panel = fract(sin(dot(floor(grid),vec2(14.3,6.13)))*336.32);
        float seam = 1.-smoothstep(.003,.018+fwidth(grid.x),min(edge.x,edge.y));
        float above = smoothstep(.01,.2,reflected.y);
        outgoingLight = outgoingLight*.46 + environment*vec3(.32,.42,.44);
        outgoingLight *= mix(1.,(.51+.28*panel)*(1.-seam*.67),above);
        outgoingLight += above*vec3(.084,.056,.023)*smoothstep(.16,.47,-reflected.x);
        diffuseColor.a += .26*grazing*grazing;
        #include <opaque_fragment>
      `,
    );
  };
  for (const name of ["ficus", "bloom", "grass", "rain", "palm"]) {
    const crown = m[name] ?? material(name, { map: atlas(name), alphaTest: 0.42, side: T.DoubleSide }, true);
    // These cards rotate toward the camera, so grazing-angle filtering
    // adds little detail but costs a texture fetch for every overlapping leaf.
    crown.map.anisotropy = 1;
    crown.userData.facesCamera = true;
    crown.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <project_vertex>",
        `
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
      `,
      );
    };
  }
  // The thin silver bars are filtered in screen space. Modelling each one
  // separately caused them to blink in and out during the long descent.
  m.guestGlass = new T.ShaderMaterial({
    uniforms: {
      dusk,
      curtains: { value: atlas("interiors") },
      canopy: { value: treetops },
      day: { value: m.city.map },
    },
    vertexShader: `
      varying vec3 pane, reflected, locationOnWall, localView;
      varying float central, distanceToPane, incidence;
      void main(){
        vec4 world=modelMatrix * instanceMatrix * vec4(position,1.);
        vec3 n=normalize(mat3(modelMatrix*instanceMatrix)*normal);
        vec3 view=world.xyz-cameraPosition;
        locationOnWall=world.xyz;
        reflected=reflect(view,n);
        incidence=abs(dot(normalize(view),n));
        vec2 origin=instanceMatrix[3].xy+instanceMatrix[3].z*vec2(.173,.051);
        localView=vec3(dot(view,normalize(instanceMatrix[0].xyz)),view.y,-dot(view,n));
        distanceToPane=length(cameraPosition-world.xyz);
        pane=vec3(uv,fract(sin(dot(origin,vec2(13.716,4.17)))*1637.62));
        central=step(2.95,length(instanceMatrix[1].xyz))*step(length(instanceMatrix[1].xyz),3.55);
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader: `
      uniform sampler2D canopy,day,curtains;
      uniform float dusk;
      varying vec3 pane, reflected, locationOnWall, localView;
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
        // Recess the curtain plane behind the mullions. Clip the view at
        // the side reveals, so a lamp disappears behind the jamb on approach.
        vec2 slope=clamp(localView.xy/max(.01,localView.z),vec2(-2.),vec2(2.));
        vec2 inset=vec2(.84,.9)*(aperture-.5)+slope*mix(.08,.29,fract(pane.z*5.3));
        float jamb=1.-smoothstep(.441,.523,max(abs(inset.x),abs(inset.y)));
        if(fract(pane.z*71.3)>.5) inset.x=-inset.x;
        vec2 local=clamp(.5+inset,.034,.966);
        vec3 room=texture2D(curtains,(cell+local)/vec2(4.,2.)).rgb;
        // Adjacent sheets have a small difference in tilt and slight
        // bowing around their gaskets. This is stable in pane coordinates.
        float sheet=fract(pane.z*17.7+step(.5,pane.x)*.347);
        vec2 sheetUV=fract(pane.xy*vec2(2.,1.))-.5;
        vec2 flex=sheetUV*(.004+sheetUV*sheetUV*.023);
        ray.xy+=flex+(sheet-.5)*vec2(.013,.009);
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
        float fresnel=.39+.59*grazing*grazing;
        float edgeLight=pow(max(0.,1.-abs(ray.x+.83)),10.);
        float occupied=smoothstep(.605,.835,pane.z);
        float lit=(.022+occupied*(.91+.84*fract(pane.z*19.6)))*dusk;
        vec3 tint=mix(vec3(.64,.85,.98),vec3(.56,.79,1.),smoothstep(.53,.77,uv.y));
        float skylight=smoothstep(-.66,-.23,ray.y)*(1.-smoothstep(-.23,-.02,ray.y));
        vec3 glass=sky*tint*fresnel*(.87+sheet*.21)+vec3(.003,.006,.011);
        glass+=skylight*vec3(.005,.016,.026);
        float glow=smoothstep(7.,26.,locationOnWall.y)*smoothstep(.18,.51,-ray.y);
        glass+=glow*vec3(.017,.046,.069);
        // Subtle roller shades sit behind the glass on individual bays.
        float blind=(.1+.48*fract(pane.z*13.4))*step(.69,fract(pane.z*22.3));
        float lowered=smoothstep(1.-blind-pixel.y,1.-blind+pixel.y+.001,aperture.y);
        glass+=vec3(.045,.038,.029)*lowered*step(.01,blind);
        float border=min(min(aperture.y,1.-aperture.y),min(pane.x,1.-pane.x));
        // Darken reveals within each bay, leaving the reflection continuous.
        float recess=smoothstep(.0,.102,border)*(1.-.64*smoothstep(.69,1.,aperture.y));
        glass*=1.-occupied*recess*.49;
        glass+=(room+vec3(.027,.007,.001))*lit*recess*jamb*(1.-.52*grazing);
        // The ribbon above each pane shelters the head of the window.
        float shade=1.-smoothstep(0.,.16+.1*sheet,1.-aperture.y);
        glass*=1.-.42*shade;
        float flare=1.-smoothstep(.0,.33,abs(ray.y-.17));
        glass+=vec3(.42,.19,.046)*edgeLight*(.125+flare);
        glass+=vec3(.39,.22,.069)*edgeLight*edgeLight*flare*flare;
        // A thin secondary glint in the laminated pane travels with the
        // reflected sun. Dampen it before the two sheets become subpixel.
        float glint=exp2(-96.*abs(ray.x+.81)-38.*abs(ray.y-.17));
        glass+=vec3(.9,.57,.21)*glint*(1.-smoothstep(.02,.18,pixel.x));
        glass*=.72+.28*smoothstep(.0,.041,border);
        // Satin caps, shadow lines and a narrow highlight on the return.
        vec3 silver=mix(vec3(.081,.079,.078),vec3(.38,.366,.359),smoothstep(.0,.163,pane.y));
        silver+=vec3(.29,.15,.053)*edgeLight;
        silver*=.91+.095*sheet+.11*smoothstep(-.8,.82,ray.x);
        float dx=min(abs(pane.x-.5),min(pane.x,1.-pane.x));
        float mullion=bar(dx,.0105,pixel.x);
        float bead=bar(dx,.0045,pixel.x);
        float joint=bar(abs(pane.y-.196),.016,pixel.y);
        float strip=bar(abs(pane.y-.096),.009,pixel.y);
        silver*=1.-.64*strip;
        silver+=vec3(.23,.24,.25)*bar(abs(pane.y-.14),.014,pixel.y);
        silver*=1.-.4*bar(min(pane.x,1.-pane.x),.006,pixel.x);
        silver*=1.-.42*bar(abs(pane.y-.031),.019,pixel.y);
        vec3 frame=mix(vec3(.031,.032,.034),silver*.72,.42+.33*sheet);
        glass=mix(glass,frame,mullion);
        glass*=1.-.68*bead;
        glass+=vec3(.16,.141,.099)*bar(abs(sheetUV.x+.484)*.5,.0025,pixel.x);
        vec3 color=mix(silver,glass,smoothstep(.206-.5*pixel.y,.206+.5*pixel.y+.00001,pane.y));
        color*=1.-.8*max(joint,bar(min(pane.y,1.-pane.y),.011,pixel.y));
        float haze=smoothstep(42.,584.,distanceToPane)*.36;
        gl_FragColor=vec4(mix(mix(glass,color,central),vec3(.24,.29,.36),haze),1.);
        #include <colorspace_fragment>
      }`,
    toneMapped: false,
  });
  return dusk;
}

// One planar reflection spans both the drive and the lobby. Using a single
// plane avoids recursive renders and a reflection seam at the moving doors.
export function polishedStone(compact, grain) {
  const sheet = new Reflector(new T.PlaneGeometry(66, 60), {
    textureWidth: compact ? 256 : 512,
    textureHeight: compact ? 256 : 320,
    multisample: 0,
    clipBias: 0.003,
    color: 0x848380,
  });
  sheet.position.set(0, 0.014, 0);
  sheet.camera.layers.enable(2);
  sheet.rotation.x = -Math.PI / 2;
  // Filter the reflection in linear light. Mips avoid shimmering highlights
  // on the far slabs without blurring the contact edge of each column.
  const target = sheet.getRenderTarget();
  target.texture.generateMipmaps = true;
  target.texture.minFilter = T.LinearMipmapLinearFilter;
  const mat = sheet.material;
  const render = sheet.onBeforeRender;
  const last = { time: -Infinity };
  sheet.onBeforeRender = function (renderer, scene, camera, geometry, material, group) {
    const time = performance.now(), z = camera.position.z, yaw = camera.rotation.y;
    if (!refreshReflection(last, time, z, yaw, this.userData.constrained)) return;
    render.call(this, renderer, scene, camera, geometry, material, group);
    last.time = time;
    last.z = z;
    last.yaw = yaw;
  };
  mat.transparent = true;
  mat.depthWrite = false;
  mat.uniforms.strength = { value: 0 };
  mat.uniforms.stone = { value: grain };
  mat.vertexShader =
    "varying vec2 paving;\n" +
    mat.vertexShader.replace("void main() {", "void main() {\n paving=position.xy;");
  mat.fragmentShader =
    "varying vec2 paving; uniform float strength; uniform sampler2D stone;\n" +
    mat.fragmentShader
      .replace(
        "vec4 base = texture2DProj( tDiffuse, vUv );",
        `
    vec2 projected = vUv.xy/vUv.w;
    float z = -paving.y;
    float outside=smoothstep(-1.,2.,z);
    float distanceToEye=length(vec3(paving.x,0.,z)-cameraPosition);
    float grazing=1.-clamp(cameraPosition.y/max(.01,distanceToEye),0.,1.);
    // The stone stays fixed in world space while the reflected scene moves.
    // Filter once at its local roughness, retaining crisp contact highlights.
    float mineral=texture2D(stone,paving*vec2(.39,.48)).g;
    float roughness=clamp(.84-mineral,0.,1.);
    vec2 slabs = z > 0. ? (paving+vec2(0.,-2.))/vec2(.609375,.71875)
                       : paving/vec2(1.35,1.5);
    vec2 width=max(fwidth(slabs),vec2(.0001));
    vec2 joints=abs(fract(slabs+.5)-.5);
    vec2 lines=(1.-smoothstep(vec2(0.),width+.004,joints))*min(vec2(1.),.006/width);
    float grout=max(lines.x,lines.y);
    float lod=.14+.31*outside+smoothstep(2.,18.,distanceToEye)*.91+roughness*.77;
    projected.y+=(mineral-.49)*(.002+.004*outside);
    vec4 base=textureLod(tDiffuse,projected,lod);
    `,
      )
      .replace(
        "#include <colorspace_fragment>",
        `
    #include <colorspace_fragment>
    float fade=(1.-smoothstep(13.,24.9,z))*smoothstep(-30.,-26.,z);
    gl_FragColor.a=strength * fade * mix(.17,.245,outside) * (1.-.48*roughness)
      * (1.+1.38*grazing*grazing) * (1.-.83*grout);
    `,
      );
  return sheet;
}
