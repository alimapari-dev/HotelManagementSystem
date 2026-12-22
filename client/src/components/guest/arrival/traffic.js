import * as T from "three";
import { bearing, streetPoint } from "./avenue.js";

// Positive lanes are on the hotel's side and run east. Leave the zebra
// crossing and the centre of the guest route unobstructed.
export const traffic = [
  ["Utility", 4.72, -83, 0x354854], ["Sedan", 1.66, -62, 0xe5e2db],
  ["Auto", 4.68, -51], ["Sedan", 1.55, -35, 0x993d28],
  ["Utility", 4.64, -23, 0xb2b6bb], ["Auto", 4.77, -13],
  ["Sedan", 1.61, -7, 0xf4f2e8], ["Utility", 4.73, 18, 0x242f3c],
  ["Sedan", 1.69, 35, 0xd5d9d8], ["Auto", 4.61, 44],
  ["Utility", 1.55, 68, 0x585f62], ["Sedan", 4.62, 78, 0xefe6dc],
  ["Sedan", -1.64, 83, 0x706156], ["Auto", -4.55, 59],
  ["Utility", -1.69, 45, 0x983b34], ["Sedan", -4.58, 28, 0x283c4f],
  ["Auto", -1.65, 21], ["Sedan", -4.67, 14.8, 0xe8e5dd],
  ["Utility", -1.6, -16, 0x415365], ["Sedan", -4.73, -31, 0xdbd4c9],
  ["Auto", -4.8, -44], ["Sedan", -1.64, -72, 0x404448],
];

// The GLB records the original paint mask, metalness and roughness per
// vertex. A different body colour must never tint the glass, rims or lamps.
function coachwork(studio) {
  const material = new T.MeshStandardMaterial({ vertexColors: true, envMapIntensity: 1.38 });
  material.userData.localFinish = true;
  material.onBeforeCompile = shader => {
    shader.vertexShader = "attribute vec3 _finish; varying vec2 trim;\n" + shader.vertexShader.replace(
      "#include <color_vertex>",
      "vColor = color.rgb * mix(vec3(1.), instanceColor.rgb, _finish.z); trim = _finish.xy;",
    );
    shader.fragmentShader = "varying vec2 trim;\n" + shader.fragmentShader
      .replace("#include <roughnessmap_fragment>", "float roughnessFactor = trim.y;")
      .replace("#include <metalnessmap_fragment>", "float metalnessFactor = trim.x;");
  };
  studio.owned.push(material);
  return material;
}

export function cityTraffic(studio, g, court, models) {
  const material = coachwork(studio);
  const yaw = bearing - Math.PI / 2;
  function place(group, placements) {
    for (const model of models.children) {
      const items = placements.filter(([name]) => name === model.name);
      if (!items.length) continue;
      const batch = new T.InstancedMesh(model.geometry, material, items.length);
      const matrix = new T.Matrix4(), tint = new T.Color();
      batch.name = model.name;
      items.forEach(([kind, x, y, z, angle, paint = 0xffffff], i) => {
        batch.setMatrixAt(i, matrix.makeRotationY(angle).setPosition(x, y, z));
        batch.setColorAt(i, tint.setHex(paint));
        if (kind === "Standard") return;
        const auto = kind === "Auto";
        group.panel("ao", x, y + .011, z, auto ? 3.95 : 6.36, auto ? 2.27 : 3.13, angle, -Math.PI / 2);
        group.panel("ao", x + .77, y + .009, z - .43, auto ? 4.55 : 7.12, 3.61, angle, -Math.PI / 2);
      });
      batch.castShadow = batch.receiveShadow = true;
      batch.layers.set(1);
      group.root.add(batch);
    }
  }
  const placements = traffic.map(([name, lane, offset, paint]) => {
    const [x, z] = streetPoint(lane, offset);
    return [name, x, .063, z, yaw + (lane < 0 ? Math.PI : 0), paint];
  });
  for (const side of [-1, 1]) {
    for (const v of [-65, -42, -18, 13, 40, 64, 88]) {
      const [x, z] = streetPoint(side * 7.05, v + (side < 0 ? 3 : 0));
      placements.push(["Standard", x, .153, z, bearing - (side > 0 ? Math.PI : 0)]);
    }
  }
  place(g, placements);
  // The guests approach between the two kerbside waiting bays.
  place(court, [
    ["Sedan", -12.83, 0, 11.91, -.094, 0x252931],
    ["Utility", 16.31, 0, 12.41, .06, 0xe8e4d8],
    ["Sedan", 24.71, 0, 11.83, -.058, 0x455664],
  ]);
}
