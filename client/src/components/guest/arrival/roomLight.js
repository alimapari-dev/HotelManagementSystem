import * as T from "three";
import { painted } from "./studio.js";

// One low-frequency occlusion map in plan coordinates. It sits on the floor,
// rugs and bath tile alike so the shadows don't disappear under a floor finish.
export function contactMap(kit, plan) {
  const map = painted(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, w, h);
    ctx.scale(w / plan.width, h / plan.depth);
    ctx.translate(-plan.left, -plan.back);
    function shade(x, z, width, depth, opacity, angle = 0) {
      ctx.save();
      ctx.translate(x, z);
      ctx.rotate(-angle);
      ctx.scale(width, depth);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, "rgba(18,12,7," + opacity + ")");
      g.addColorStop(0.54, "rgba(18,12,7," + opacity * 0.75 + ")");
      g.addColorStop(1, "rgba(18,12,7,0)");
      ctx.fillStyle = g;
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
    }
    for (const edge of plan.edges) {
      if (edge.entry) continue;
      shade(edge.x, edge.z, edge.length, 0.48, 0.42, edge.angle);
      shade(edge.x, edge.z, edge.length, 0.14, 0.6, edge.angle);
    }
    for (const { type, x, z, ry } of plan.items) {
      if (type === "AC") continue;
      const bed = type === "bed";
      const width = bed ? (plan.key === "twin" ? 1.05 : 1.62) : type === "TV" ? 1.56 : 0.92;
      shade(x, z, width, bed ? 1.86 : 0.78, 0.92, ry);
    }
    if (plan.key === "compact") {
      shade(.39, -4.64, .92, .78, .95);
      shade(1.29, -4.36, .5, .5, .82);
      shade(2.01, -4.814, .4, .4, .86);
      shade(4.18, -4.49, 1.26, .783, .96);
      shade(3.75, -.565, .52, .677, .94);
      shade(5.32, -2.79, .65, 1.45, .84);
      shade(1.72, -.38, 1.29, .64, .86);
      shade(-1.46, -.395, 1.03, .5, .87);
      shade(-2.42, -.882, .5, .938, .97);
      for (const z of [-4.43, -1.99]) shade(-2.32, z, .54, .52, .91);
    } else if (plan.key) {
      const suite = plan.key === "suite", twin = plan.key === "twin";
      const seat = plan.left + (twin ? 1.12 : suite ? 3.37 : 3.84);
      shade(seat, plan.back + 0.93, 0.77, 0.78, 0.93);
      shade(seat - 0.85, plan.back + 1.08, 0.48, 0.51, 0.85);
      if (suite) {
        for (const z of [1.14, 3.62]) shade(plan.left + 6.12, plan.back + z, 0.78, 0.78, 0.9);
        // The partition and sofa block part of the long window. Anchor
        // their soft shadows to the oak and the rug during the overhead lift.
        for (const z of [1.38, 5.28]) shade(plan.left + 4.64, plan.back + z, .37, 1.98, .92);
        for (const z of [1.48, 2.46, 3.44]) shade(plan.left + 8.81, plan.back + z, .84, 1.05, .63);
        shade(plan.left + 7.28, plan.back + 2.43, 0.91, 0.91, 0.8);
        shade(plan.left + 8.98, plan.back + 2.46, 1.11, 2.35, 0.97);
        shade(plan.left + 8.12, plan.back + 6.39, 1.86, 1.67, 0.91);
      }
    }
  });
  map.colorSpace = T.NoColorSpace;
  map.flipY = false;
  kit.owned.push(map);
  return map;
}

// The window is the key light. Project its actual mullion spacing across
// the furnishings in world space so the pattern stays put while orbiting.
const light = `
  vec3 p = roomPoint - roomOrigin;
  vec2 uvRoom = p.xz / roomSize.xy;
  float floorAO = texture2D(contact, uvRoom).r;
  float low = 1. - smoothstep(.07, .71, p.y);
  float edges = min(min(p.x, roomSize.x - p.x), min(p.z, roomSize.y - p.z));
  float nearWall = smoothstep(0., .55, edges);
  float occlusion = mix(1., floorAO, low * .91);
  occlusion *= .71 + .29 * smoothstep(.0, .3, roomSize.z - p.y + nearWall * .25);
  vec3 n = inverseTransformDirection(normal, viewMatrix);
  float skylight = 1.-smoothstep(.1,5.4,p.z);
  vec3 daylight = mix(vec3(.61,.56,.53), vec3(.91,.944,1.), skylight);
  float windowX = p.x + p.z * .66;
  float windowY = p.y + p.z * .61;
  float bay = roomSize.x;
  float paneCount = ceil(bay / 2.3);
  float leftTrim = .49;
  float sill = 0.;
  #ifdef ENSUITE
    float wet = step(5.5,p.x);
    windowX -= wet * 5.5;
    bay = mix(5.5,2.95,wet);
    paneCount = 3.;
    leftTrim = mix(.43,.055,wet);
    sill = wet * .84;
    edges = min(edges,abs(p.x-5.5));
  #endif
  float penumbra = .021 + max(0.,p.z) * .021;
  float open = min(min(windowX-leftTrim,bay-leftTrim-windowX),min(2.62-windowY,windowY-sill));
  float bar = abs(fract(windowX * paneCount / bay + .5) - .5) * bay / paneCount;
  float beam = smoothstep(-penumbra,penumbra,open) * smoothstep(0.,.32,p.z);
  beam *= mix(.18,1.,smoothstep(.014,penumbra + .04,bar));
  float facing = max(0.,dot(n, normalize(vec3(.66,.61,-1.))));
  vec3 sunlight = vec3(1.86,1.38,.83) * facing * beam;
  #ifdef CORNER_SUITE
    // The second bank of glass lights the sitting area. Clip the shaft at
    // the partition so it cannot shine through the wall into the bedroom.
    float reach = roomSize.x-p.x;
    float glassZ = p.z-.43*reach;
    float drop = p.y+.63*reach;
    float edge = min(min(glassZ-.46,roomSize.y-.46-glassZ),2.6-drop);
    float post = abs(fract(glassZ*ceil(roomSize.y/2.3)/roomSize.y+.5)-.5);
    float side = smoothstep(-.09,.09,edge)*smoothstep(4.74,4.86,p.x);
    float cosine = max(0.,dot(n,normalize(vec3(1.,.63,-.43))));
    sunlight += vec3(.91,.64,.38)*side*cosine*mix(.17,1.,smoothstep(.01,.061,post));
  #endif
  // The warm bedside light and the ceiling cove are fixed to the room,
  // including when the camera leaves the room and the walls retract.
  float across = bedSide > 0. ? p.x : roomSize.x-p.x;
  vec3 delta = vec3(across-.39, (p.y-1.13)*.63, abs(p.z-lamps.x)-lamps.y);
  float bedside = exp2(-4.8*dot(delta,delta));
  float cove = exp2(-5.6*abs(edges-.24)-5.2*abs(roomSize.z-p.y));
  float ceiling = smoothstep(.85,.98,-n.y)*smoothstep(2.55,2.87,p.y);
  float corner = 1.-smoothstep(0.,.39,min(min(p.x,roomSize.x-p.x),p.z));
  vec3 indirect = vec3(1.,.59,.27)*(1.16*bedside+1.88*cove);
  #ifdef ENSUITE
    vec3 lamp = vec3(roomSize.x-p.x-.22, (p.y-1.7)*.64, abs(p.z-2.61)-1.028);
    vec3 desk = p-vec3(3.774,1.18,5.03);
    float kick = abs(p.x-7.88)+2.*abs(p.y-.16)+max(0.,abs(p.z-2.61)-.85);
    indirect += vec3(1.,.62,.31)*(1.12*exp2(-5.7*dot(lamp,lamp))+
      .96*exp2(-4.2*dot(desk,desk))+1.33*exp2(-6.8*kick));
  #endif
  indirect+=vec3(.25,.285,.34)*skylight*(.26+.74*ceiling);
  occlusion*=1.-.17*corner*ceiling;
  outgoingLight = (outgoingLight * daylight + diffuseColor.rgb * (sunlight+indirect)) * occlusion;

  #ifdef BED_LINEN
    // Pale fabrics retain shadow detail in direct light.
    float pressure = (1.-smoothstep(.63,.76,p.y)) * (1.-smoothstep(.82,1.31,across));
    outgoingLight *= .79 - .14 * pressure;
    // Shallow wrinkles beside the draped edge. Fade out the ripples as
    // their wavelength approaches a pixel during the overhead lift.
    float folds = p.z*78. + sin(21.*across)*.61 + sin(33.*p.z)*1.8;
    float detail = 1.-smoothstep(.75,3.1,fwidth(folds));
    outgoingLight *= 1.+.078*sin(folds)*detail*(1.-abs(n.y));
  #endif
`;

export function roomLight(root, plan, contact, kit) {
  const origin = new T.Vector3(plan.left, 0, plan.back - 55);
  const size = new T.Vector3(plan.width, plan.depth, plan.height);
  const beds = plan.items.filter(item => item.type === "bed");
  const lamps = new T.Vector2(
    beds.length ? (beds[0].z + beds.at(-1).z) / 2 - plan.back : -10,
    beds.length > 1 ? Math.abs(beds[0].z - beds.at(-1).z) * 0.5 + 0.745 : 1.2,
  );
  const variants = new Map();
  const bindings = [];
  root.traverse(mesh => {
    const base = mesh.material;
    if (!base?.isMeshStandardMaterial || base.transparent) return;
    // Shared GLB materials are also used by the editor and other rooms.
    if (!variants.has(base)) {
      const mat = base.clone();
      if (plan.ensuite) mat.defines.ENSUITE = 1;

      if (plan.key === "suite") mat.defines.CORNER_SUITE = 1;
      // Use the actual GLB material names. Reuse the woven swatch already
      // resident for the drapes and keep the editor's shared model untouched.
      if (["ivory", "linen", "olive"].includes(base.name)) {
        mat.defines.BED_LINEN = 1;
        mat.bumpMap = kit.m.linen.bumpMap;
        mat.bumpScale = .0025;
        mat.roughness = .89;
        mat.color.setHex(base.name === "olive" ? 0x32635b : 0xfff8ea);
      }
      if (base === kit.m.oak || base === kit.m.teak) mat.defines.WALNUT = 1;
      if (base.name === "oak-floor") {
        mat.color.setHex(0xffffff);
        mat.defines.PALE_OAK = 1;
      }
      if (base.name === "Cinnamon leather") {
        mat.roughness = 0.75;
        mat.color.setHex(0xb16943);
      }
      mat.onBeforeCompile = shader => {
        shader.uniforms.contact = { value: contact };
        if (mat.defines.WALNUT) {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <map_fragment>",
            "#include <map_fragment>\n" +
            "float walnut = dot(diffuseColor.rgb, vec3(.54,.39,.07));\n" +
            "diffuseColor.rgb = vec3(.086,.045,.024) + vec3(1.29,.85,.51)*walnut;",
          );
        }
        if (mat.defines.PALE_OAK) {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <map_fragment>",
            "#include <map_fragment>\n" +
            "float grain = dot(diffuseColor.rgb, vec3(.3,.55,.15));\n" +
            "diffuseColor.rgb = vec3(.21,.125,.062) + vec3(1.24,.97,.72) * grain;",
          );
        }
        shader.uniforms.roomOrigin = { value: origin };
        shader.uniforms.roomSize = { value: size };
        shader.uniforms.bedSide = { value: plan.key === "twin" ? -1 : 1 };
        shader.uniforms.lamps = { value: lamps };
        shader.vertexShader = "varying vec3 roomPoint;\n" + shader.vertexShader.replace(
          "#include <project_vertex>",
          `#include <project_vertex>
           vec4 localPoint = vec4(transformed,1.);
           #ifdef USE_INSTANCING
             localPoint = instanceMatrix * localPoint;
           #endif
           roomPoint = (modelMatrix * localPoint).xyz;`,
        );
        shader.fragmentShader =
          "varying vec3 roomPoint; uniform sampler2D contact; uniform vec3 roomOrigin, roomSize; uniform float bedSide; uniform vec2 lamps;\n" +
          shader.fragmentShader.replace("#include <opaque_fragment>", light + "\n#include <opaque_fragment>");
      };
      variants.set(base, mat);
    }
    bindings.push([mesh, base]);
    mesh.material = variants.get(base);
  });
  return () => {
    for (const [mesh, original] of bindings) mesh.material = original;
    for (const material of variants.values()) material.dispose();
  };
}
