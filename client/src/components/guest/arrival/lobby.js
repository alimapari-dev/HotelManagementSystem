import * as T from "three";
import { greenery } from "./studio.js";
import { lightHall } from "./hallLight.js";
import { installLighting, lantern, lotus } from "./atelier.js";
import { galleryFinishes } from "./galleryLight.js";

function pierLamp(g, x, y, z) {
  g.box("metal", x, y, z, 0.496, 1.76, 0.058);
  g.box("onyx", x, y, z + 0.032, 0.444, 1.7, 0.049);
  for (const d of [-0.17, 0.17]) g.box("metal", x + d, y, z + 0.064, 0.014, 1.59, 0.018);
  for (const d of [-0.55, 0.55]) g.box("bronze", x, y + d, z + 0.12, 0.078, 0.065, 0.23);
  lantern(g, x, y, z + 0.224, 1.08);
  g.panel("light", x, y, z + 0.36, 2.04, 3.16);
}

// A recessed band at the ceiling catches the cove light. The stepped
// dark plinth and metal corner guards wrap all four faces of each pier.
function stonePier(g, x, z, width, depth, lampHeight) {
  const course = (id, y, h, overhang) => g.box(id, x, y, z, width + overhang, h, depth + overhang);
  course("sandstone", 3, 6, 0);
  course("onyx", .15, .3, .068);
  course("bronze", .044, .088, .135);
  course("metal", .307, .031, .094);
  for (const y of [1.2, 3.92, 5.36]) course("bronze", y, .012, .009);
  course("metal", 5.43, .04, .065);
  course("onyx", 5.54, .18, .052);
  course("metal", 5.65, .046, .119);
  course("oak", 5.79, .236, .18);
  course("shade", 5.68, .023, .19);
  for (const s of [-1, 1]) {
    g.box("metal", x + s * (width / 2 - .053), 2.867, z + depth / 2, .015, 5.07, .016);
    g.box("bronze", x + s * width / 2, 2.867, z + depth / 2 - .052, .015, 5.07, .019);
  }
  pierLamp(g, x, lampHeight, z + depth / 2 + .01);
  g.foot(x, z, 4, 4);
}

// Brass inlay and a stepped base on the pair of onyx entrance planters.
function planter(g, x) {
  const z = -8.1;
  g.box("onyx", x, 0.377, z, 1.12, 0.646, 1.17);
  g.box("bronze", x, 0.041, z, 1.04, 0.082, 1.09);
  g.box("shadow", x, 0.704, z, 1.09, 0.014, 1.14);
  for (const y of [0.089, 0.641, 0.692]) g.box("metal", x, y, z, 1.135, 0.018, 1.185);
  for (const s of [-1, 1]) {
    g.box("metal", x + s * .506, .367, z + .588, .012, .54, .014);
    for (const d of [-1, 1])
      g.box("metal", x + s * .083, .367 + d * .083, z + .59, .015, .242, .012, 0, 0, s * d * Math.PI / 4);
  }
  g.foot(x, z, 2.35, 2.42);
  const side = Math.sign(x);
  greenery(g, x, 0.707, z, 1.94 + side * .09, 2 + side);
  for (const s of [-1, 1]) {
    greenery(g, x + .31 * s, .71, z + .28, .51 + .075 * s * side, s);
    flowers(g, x + .27 * s, .71, z + .19, .83 + .13 * s * side, 1.36 * s + side);
  }
}

// A smaller cluster of fluted pendants above each side lounge. Reuse
// the same light wrap and metal batches as the wall fixtures.
function pendants(g, x, z) {
  g.cyl("metal", x, 5.745, z, 1.16, .068, 1.16);
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3;
    const dx = x + .35 * Math.cos(a), dz = z + .35 * Math.sin(a);
    const h = 1.05 + .29 * i;
    g.box("bronze", dx, 5.715 - h / 2, dz, .018, h, .018);
    g.cyl("opal", dx, 5.34 - h, dz, .31, .75, .31);
    for (const y of [4.969, 5.678, 5.727]) g.cyl("metal", dx, y - h, dz, .332, .031, .332);
  }
}

function flowers(g, x, y, z, scale, spin) {
  // Offset the stems and fan out the sprays for parallax during the approach.
  for (let i = 0; i < 3; i++) {
    const angle = spin + i * 2.4;
    const h = scale * (1 - 0.126 * i);
    g.panel(
      "orchid",
      x + Math.sin(angle) * scale * 0.21,
      y + 0.449 * h,
      z + Math.cos(angle) * scale * 0.21,
      h,
      h,
      angle + 0.43,
      0.13,
    );
  }
}

export function lobby(studio, salon) {
  installLighting(studio);
  const g = studio.group(),
    { box, panel, cyl, foot } = g;
  const chairs = [];
  box("polished", 0, -0.063, -15, 30, 0.12, 30);
  box("oak", 0, 6.35, -15, 30, 0.24, 30);
  // Warm central soffit flanked by two continuous, recessed light coves.
  // Longitudinal lines guide the eye towards the lower lobby gallery.
  box("teak", 0, 5.99, -15, 5.1, 0.22, 30);
  // Coffered panels with recessed perimeter trim between the downlights.
  for (let i = 0; i < 12; i++) {
    const z = -1.25 - i * 2.5;
    box("oak", 0, 5.866, z, 2.51, 0.056, 2.32);
    for (const side of [-1, 1]) {
      box("metal", side * 1.18, 5.836, z, 0.018, 0.014, 2.17);
      box("metal", 0, 5.836, z + side * 1.08, 2.37, 0.014, 0.018);
    }
  }
  for (const side of [-1, 1]) {
    box("glow", side * 3.24, 6.14, -15, 1.49, 0.056, 30);
    box("cream", side * 3.49, 6.04, -15, 1.08, 0.17, 30);
    box("cream", side * 9.16, 5.97, -15, 10.25, 0.22, 30);
    box("oak", side * 8.76, 5.85, -15, 7.62, 0.15, 30);
    for (const x of [2.48, 4.04, 4.88, 12.61]) box("metal", side * x, 5.86, -15, 0.033, 0.062, 30);
    for (let i = 0; i < 12; i++) {
      const z = -1.25 - i * 2.5;
      for (const x of [1.62, 6.22, 10.7]) {
        const y = x < 2 ? 5.87 : 5.77;
        cyl("pewter", side * x, y, z, 0.215, 0.041, 0.215);
        cyl("glow", side * x, y - 0.023, z, 0.14, 0.012, 0.14);
      }
    }
  }
  for (const s of [-1, 1]) {
    box("stone", s * 14.6, 3, -15, 0.55, 6, 30);
    box("marble", s * 3.65, 0.003, -15, 0.29, 0.013, 30);
    box("bronze", s * 3.37, 0.003, -15, 0.045, 0.013, 30);
    box("metal", s * 3.89, 0.003, -15, 0.055, 0.013, 30);
    for (let j = 0; j < 5; j++) {
      const z = -3 - j * 6,
        x = s * 5.15;
      stonePier(g, x, z, 1.28, 1.4, 2.32);
      panel("light", x, 0.017, z + 1.25, 3.8, 4, 0, -Math.PI / 2);
      if (j === 3 || (j === 4 && s < 0)) continue;
      const tx = s * 8.5;
      if (j === 1 || j === 2) pendants(g, tx, z);
      box("rug", tx, 0.013, z, 5, 0.024, 4);
      for (const a of [-1, 1]) {
        const at = new T.Matrix4().makeRotationY(-a * 1.32);
        chairs.push(at.setPosition(tx + 1.19 * a, 0.026, z));
      }
      cyl("marble", tx, 0.36, z, 0.85, 0.08, 0.85);
      cyl("metal", tx, 0.19, z, 0.3, 0.35, 0.3);
      cyl("metal", tx, 0.59, z, 0.05, 0.42, 0.05);
      cyl("opal", tx, 0.93, z, 0.52, 0.44, 0.52);
      for (const y of [0.71, 1.15]) cyl("metal", tx, y, z, 0.53, 0.014, 0.53);
      panel("light", tx, 0.96, z + 0.28, 1.28, 1.28);
      foot(tx, z, 3, 2);
      cyl("onyx", s * 5.14, 0.46, z + 1.4, 0.77, 0.95, 0.77);
      for (const y of [0.13, 0.855, 0.926]) cyl("metal", s * 5.14, y, z + 1.4, .792, .024, .792);
      if (j % 2) {
        greenery(g, x, .91, z + 1.4, .8, j);
        flowers(g, x, .92, z + 1.4, 1.25, j + s);
      } else greenery(g, x, .91, z + 1.4, 1.35 + .24 * Math.sin(j + s), j + s);
    }
    box("stone", s * 8.3, 3, -30, 13.15, 6, 0.4);
    box("oak", s * 8.3, 3, -29.75, 11.6, 5.65, 0.17);
    panel("mural", s * 8.3, 3.2, -29.62, 10.3, 4.44);
    for (const y of [0.96, 5.44]) box("metal", s * 8.3, y, -29.597, 10.4, 0.046, 0.066);
    for (const dx of [-5.17, -2.58, 0, 2.58, 5.17])
      box("metal", s * 8.3 + dx, 3.2, -29.596, 0.038, 4.44, 0.059);
    box("onyx", s * 3.15, 0.65, -26, 0.59, 1.3, 6);
    box("metal", s * 3.15, 1.28, -26, 0.612, 0.07, 6.025);
    box("metal", s * 3.15, .114, -26, .62, .064, 6.03);
    box("shade", s * 2.848, .159, -26, .012, .019, 5.92);
    for (let i = 0; i < 5; i++) {
      box("bronze", s * 2.847, .703, -23.58 - i * 1.21, .029, 1.08, .034);
      flowers(g, s * 3.15, 1.28, -23.58 - i * 1.21, .56 + .11 * Math.cos(i), i + s);
    }
    for (let i = 0; i < 11; i++)
      greenery(g, s * 3.15, 1.24, -23.28 - i * 0.53, 0.54 + 0.1 * Math.sin(4 * i), i);
  }
  // Keep the centre aisle open below the green artwork. The plinth is
  // supported by the pair of stone piers, with a clear 3.2 m below it.
  for (const side of [-1, 1]) {
    const x = side * 3.32;
    box("sandstone", x, 0.47, -15, 1.28, 0.94, 5.28);
    box("onyx", x, 1.023, -15, 1.18, 0.225, 5.14);
    box("shadow", x, 1.139, -15, 1.14, 0.018, 5.12);
    for (const edge of [-1, 1]) {
      box("metal", x + edge * 0.575, 1.161, -15, 0.048, 0.075, 5.16);
      box("metal", x, 1.161, -15 + edge * 2.55, 1.15, 0.075, 0.059);
      for (let i = 0; i < 10; i++) {
        const z = -12.777 - i * 0.49;
        const h = 0.36 + 0.082 * Math.cos(0.67 * i + edge);
        panel("jasmine", x + 0.342 * edge, 1.116 + h * 0.42, z, 0.6, h, edge * 1.15);
      }
    }
    box("metal", x, 0.062, -15, 1.315, 0.12, 5.3);
    // The first pair of planters double as low wayfinding signs.
    box("metal", x, .591, -12.351, 1.117, .318, .036);
    box("onyx", x, .591, -12.326, 1.083, .283, .022);
    g.print(side < 0 ? "‹  L O U N G E" : "R E C E P T I O N  ›", x, .594, -12.31, .94, .143);
    foot(x, -15, 2.75, 7.25);
    for (let i = 0; i < 8; i++)
      flowers(g, x, 1.12, -12.83 - i * 0.62, 0.74 + 0.13 * Math.cos(i * 3 + side), i * 1.35 + side);
    stonePier(g, side * 3.8, -18.75, 1.48, 1.63, 2.92);
    // Fluted walnut flanks catch the concealed uplight facing the path.
    for (let k = 0; k < 24; k++)
      box("oak", side * 2.676, 0.525, -12.53 - 0.214 * k, 0.045, 0.76, 0.162);
    box("metal", side * 2.65, 0.914, -15, 0.028, 0.033, 5.25);
    box("shade", side * 2.654, 0.142, -15, 0.028, 0.019, 5.16);
    panel("light", side * 3.8, 0.023, -17.64, 2.3, 2.83, 0, -Math.PI / 2);
  }
  box("sandstone", 0, 3.545, -18.75, 6.32, 0.69, 1.5);
  box("metal", 0, 3.902, -18.75, 6.32, 0.044, 1.55);
  for (const side of [-1, 1]) {
    panel("light", side * 2.65, 0.025, -15, 2.1, 7.6, 0, -Math.PI / 2);
    box("onyx", side * 2.85, 0.005, -14.93, 0.13, 0.009, 29.83);
    box("metal", side * 2.73, 0.005, -14.93, 0.022, 0.01, 29.83);
  }
  box("glow", 0, 3.183, -18.1, 6.32, 0.029, 0.042);
  // Coffer and pin lights on the underside of the bridge.
  box("oak", 0, 3.187, -18.84, 6.14, .034, 1.17);
  for (const depth of [-18.36, -19.31]) box("metal", 0, 3.164, depth, 6.13, .018, .025);
  for (let i = -2; i <= 2; i++) {
    cyl("bronze", i * 1.19, 3.15, -18.84, .192, .043, .192);
    cyl("glow", i * 1.19, 3.123, -18.84, .112, .017, .112);
  }
  // A warm, fluted light screen recessed behind the sculpture.
  box("oak", 0, 4.92, -19.57, 6.32, 2.13, 0.16);
  panel("diffuser", 0, 4.92, -19.45, 5.86, 1.96);
  for (let i = -18; i <= 18; i++) box("bronze", i * 0.16, 4.92, -19.4, 0.03, 2, 0.078);
  for (const sign of [-1, 1]) {
    box("metal", sign * 2.95, 4.91, -19.35, 0.056, 2.03, 0.09);
    box("oak", sign * 2.72, 4.91, -19.24, 0.39, 2.03, 0.12);
    box("metal", sign * 2.5, 4.91, -19.18, 0.035, 2.03, 0.061);
    box("metal", sign * 2.5, 3.54, -17.986, 0.026, 0.52, 0.04);
  }
  for (const y of [3.99, 5.76]) box("metal", 0, y, -19.28, 5.03, 0.043, 0.042);
  box("onyx", 0, 3.969, -18.67, 2.86, 0.119, 1.14);
  box("metal", 0, 4.044, -18.67, 2.77, 0.038, 1.1);
  cyl("bronze", 0, 4.1, -18.67, 0.9, 0.096, 0.9);
  box("oak", 0, 3.54, -17.982, 4.88, 0.53, 0.06);
  for (const y of [3.27, 3.81]) box("metal", 0, y, -17.94, 4.91, 0.018, 0.024);
  g.print("G R A N D    H Y A T T", 0, 3.55, -17.94, 2.64, 0.365);
  g.root.add(lotus(studio));
  // Side stair and reception remain clear of the through-axis.
  for (let i = 0; i < 17; i++) {
    box("stone", -8, 0.093 * i, -18.1 - i * 0.34, 5, 0.19 * (i + 1), 0.36);
    box("metal", -8, 0.186 * i + 0.09, -17.92 - i * 0.34, 5, 0.022, 0.04);
    if (!(i % 2))
      for (const x of [-10.3, -8, -5.7])
        cyl("bronze", x, 0.61 + 0.186 * i, -18.1 - i * 0.34, 0.043, 1.04, 0.043);
  }
  for (const x of [-10.3, -8, -5.7]) box("metal", x, 2.6, -20.82, 0.09, 0.075, 6.45, 0, 0.5);
  box("stone", -8, 3.08, -25.05, 5, 0.18, 2.85);
  box("oak", -8, 1.5, -25.05, 5, 3, 2.85);
  // Shadowed gallery and bronze balustrade overlooking the stone stair.
  box("oak", -10.61, 3.065, -26.62, 7.32, 0.34, 5.85);
  box("glow", -10.61, 2.86, -23.66, 7.33, 0.066, 0.09);
  for (let i = 0; i < 17; i++) {
    const x = -14 + i * 0.197;
    cyl("metal", x, 3.77, -23.73, 0.035, 1.2, 0.035);
  }
  box("bronze", -12.39, 4.36, -23.73, 3.33, 0.065, 0.085);
  box("onyx", -10.69, 0.44, -18.5, 1.06, 0.88, 3.54);
  for (let i = 0; i < 5; i++)
    flowers(g, -10.69, 0.88, -17.24 - 0.63 * i, 0.62 + 0.14 * Math.sin(i * 4), i * 3.44);
  box("oak", -14.19, 3, -17.8, 0.16, 5.71, 9.7);
  for (let i = 0; i < 42; i++) box("bronze", -14.05, 3, -22.4 + i * 0.226, 0.14, 5.5, 0.043);
  panel("mural", -14.02, 3.2, -19.61, 6.54, 3.68, Math.PI / 2);
  for (const s of [-1, 1]) planter(g, s * 3.31);
  box("marble", 7, 0.59, -20.6, 5.4, 1.17, 1.35);
  box("glow", 7, 1.15, -20.6, 5.45, 0.05, 1.41);
  box("oak", 7, 1.24, -20.6, 5.6, 0.13, 1.5);
  // The desk and opposite stair are visible on a horizontal drag.
  box("onyx", 7, 0.1, -20.6, 5.44, 0.2, 1.38);
  for (let i = 0; i < 35; i++) box("bronze", 4.45 + i * 0.15, 0.65, -19.9, 0.04, 0.91, 0.064);
  for (const x of [5.7, 8.3]) {
    cyl("metal", x, 1.46, -20.67, 0.042, 0.35, 0.042);
    box("iron", x, 1.68, -20.64, 0.61, 0.38, 0.05, 0, -0.15);
    box("metal", x, 1.32, -20.64, 0.39, 0.021, 0.24);
    // Leather writing pad, card reader and brass desk lamp at each station.
    box("onyx", x, 1.312, -20.12, .65, .014, .36);
    box("iron", x + .49, 1.353, -20.18, .155, .078, .216, 0, .18);
    box("glass", x + .49, 1.399, -20.208, .123, .016, .094, 0, .18);
    const lampX = x < 7 ? 4.75 : 9.25;
    cyl("metal", lampX, 1.334, -20.45, .32, .056, .32);
    cyl("metal", lampX, 1.535, -20.45, .033, .38, .033);
    cyl("opal", lampX, 1.76, -20.45, .45, .29, .45);
    for (const y of [1.61, 1.91]) cyl("metal", lampX, y, -20.45, .46, .018, .46);
    panel("light", lampX, 1.78, -20.19, 1.39, 1.22);
  }
  cyl("onyx", 7, 1.46, -20.38, 0.36, 0.35, 0.36);
  flowers(g, 7, 1.59, -20.38, 0.68, 0.37);
  for (const s of [-1, 1]) {
    for (const z of [-5, -11, -25]) {
      box("oak", s * 14.23, 2.85, z, 0.14, 5.7, 5.67);
      panel("mural", s * 14.14, 2.97, z, 4.53, 2.67, -s * Math.PI / 2);
      for (const y of [1.63, 4.31]) box("metal", s * 14.11, y, z, 0.117, 0.025, 4.6);
      box("glow", s * 14.1, 4.53, z, 0.04, 0.046, 4.7);
    }
  }
  box("oak", 0, 4.82, -30, 3.7, 2.43, 0.5);
  box("metal", 0, 3.55, -29.7, 3.65, 0.085, 0.33);
  for (const s of [-1, 1]) {
    box("oak", s * 2.04, 2.92, -29.71, 0.4, 5.84, 0.29);
    box("metal", s * 1.86, 2.92, -29.54, 0.044, 5.84, 0.081);
    box("metal", s * 2.23, 2.92, -29.54, 0.044, 5.84, 0.081);
    lantern(g, s * 2.04, 2.34, -29.425, 1.35);
    panel("light", s * 2.04, 2.34, -29.25, 1.51, 3.65);
  }
  for (const y of [3.86, 4.78]) box("metal", 0, y, -29.712, 3.36, 0.023, 0.09);
  g.print("G U E S T    R O O M S", 0, 4.29, -29.69, 2.76, 0.46);
  const hall = g.finish();
  lightHall(studio, hall);
  // The hall has its own contact and light maps. Keep its geometry out
  // of the directional shadow passes for the garden and the guest room.
  for (const mesh of hall.children) {
    mesh.castShadow = false;
    if (mesh.material === studio.m.bronze || mesh.material === studio.m.shadow) mesh.layers.set(1);
  }
  const seating = new T.Group();
  hall.add(seating);
  // Share the leather lounge chair geometry across the seating bays.
  salon.updateMatrixWorld();
  salon.traverse(node => {
    if (!node.isMesh) return;
    const batch = new T.InstancedMesh(node.geometry, node.material, chairs.length);
    chairs.forEach((at, i) => batch.setMatrixAt(i, at.clone().multiply(node.matrixWorld)));
    batch.layers.set(1);
    seating.add(batch);
  });
  return { hall, seating };
}

export function gallery(studio) {
  galleryFinishes(studio);
  const g = studio.group(),
    { box, panel, cyl } = g;
  box("oak", 0, -0.075, -42.5, 3.68, 0.14, 25);
  box("cream", 0, 3.68, -42.5, 3.68, 0.17, 25);
  box("carpet", 0, 0.001, -42.49, 2.67, 0.009, 24.98);
  for (let i = 0; i < 6; i++) {
    const z = -32.12 - i * 4.14;
    for (const s of [-1, 1]) {
      box("wallSilk", s * 1.88, 1.8, z, 0.15, 3.61, 4.14);
      box("panelWood", s * 1.79, 1.75, z, 0.07, 3.57, 1.87);
      box("shadow", s * 1.73, 1.29, z, 0.08, 2.58, 1.33);
      box("panelWood", s * 1.68, 1.25, z, 0.06, 2.49, 1.21);
      // Recessed doors with brass reveals, lock escutcheons and a fine chair rail.
      for (const jamb of [-1, 1]) {
        box("metal", s * 1.68, 1.29, z + jamb * 0.66, 0.06, 2.58, 0.024);
        box("metal", s * 1.64, 1.25, z + jamb * 0.54, 0.021, 2.28, 0.014);
      }
      for (const y of [0.115, 0.91, 2.385]) box("metal", s * 1.64, y, z, 0.021, 0.014, 1.09);
      box("metal", s * 1.64, 1.18, z + 0.5, 0.05, 0.34, 0.132);
      box("onyx", s * 1.602, 1.18, z + 0.5, 0.041, 0.30, 0.112);
      box("shade", s * 1.58, 1.291, z + 0.5, 0.006, 0.007, 0.065);
      box("metal", s * 1.64, 1.66, z, 0.042, 0.042, 0.042);
      box("wainscot", s * 1.79, 0.71, z, 0.076, 0.97, 4.14);
      for (const j of [-1, 1]) {
        const centre = z + 1.5 * j;
        for (const y of [0.32, 1.1]) box("bronze", 1.742 * s, y, centre, 0.023, 0.018, 0.91);
        for (const offset of [-0.45, 0.45])
          box("bronze", 1.742 * s, 0.71, centre + offset, 0.023, 0.79, 0.018);
      }
      box("metal", s * 1.77, 1.21, z, 0.11, 0.031, 4.14);
      box("metal", s * 1.77, 0.235, z, 0.12, 0.015, 4.14);
      box("onyx", s * 1.78, 3.47, z, 0.16, 0.19, 4.14);
      const artZ = z - 1.47;
      box("oak", s * 1.78, 2.12, artZ, 0.079, 1.26, 0.83);
      box("metal", s * 1.735, 2.12, artZ, 0.027, 1.21, 0.79);
      box("linen", s * 1.712, 2.12, artZ, 0.023, 1.16, 0.74);
      panel("print", s * 1.699, 2.12, artZ, 0.58, 0.97, -s * Math.PI / 2);
      box("metal", s * 1.69, 2.83, artZ, 0.22, 0.044, 0.56);
      box("shade", s * 1.598, 2.802, artZ, 0.033, 0.023, 0.51);
      box("metal", s * 1.565, 1.12, z + 0.44, 0.12, 0.047, 0.31);
      box("bronze", s * 1.77, 0.117, z, 0.2, 0.23, 4.16);
      box("metal", s * 1.78, 1.85, z + 1.46, 0.15, 1.08, 0.284);
      box("onyx", s * 1.7, 1.85, z + 1.46, 0.041, 1.023, 0.222);
      lantern(g, s * 1.61, 1.85, z + 1.46, 0.655);
      panel("light", s * 1.52, 1.86, z + 1.46, 1.33, 2.27, (-s * Math.PI) / 2);
      box("bronze", s * 1.3, 0.012, z, 0.045, 0.009, 4.14);
      box("shade", s * 1.646, 0.08, z, 0.031, 0.015, 4.14);
      box("metal", s * 1.677, 3.36, z, 0.094, 0.026, 4.14);
      box("metal", s * 1.31, 3.43, z, 0.031, 0.03, 4.14);
      box("glow", s * 1.47, 3.41, z, 0.09, 0.09, 4.15);
    }
    box("soffit", 0, 3.54, z, 2.77, 0.2, 4.09);
    for (const j of [-1, 1]) {
      cyl("metal", 0, 3.425, z + j * 1.03, 0.219, 0.039, 0.219);
      cyl("glow", 0, 3.4, z + j * 1.03, 0.143, 0.023, 0.143);
      panel("light", 0, 3.381, z + j * 1.03, 1.4, 1.4, 0, Math.PI / 2);
    }
  }
  for (const s of [-1, 1]) {
    box("oak", s * 1.24, 1.8, -55, 1.22, 3.61, 0.19);
    for (let j = 0; j < 13; j++) box("bronze", s * (0.82 + j * 0.076), 1.8, -54.884, 0.029, 3.58, 0.047);
    box("metal", s * 0.65, 1.35, -54.91, 0.085, 2.7, 0.22);
    box("bronze", s * 1.26, 1.74, -54.76, 0.21, 1.18, 0.2);
    lantern(g, s * 1.26, 1.75, -54.615, 0.929);
    panel("light", s * 1.26, 1.7, -54.47, 1.24, 2.72);
  }
  box("oak", 0, 3.14, -55, 1.45, 0.95, 0.21);
  box("metal", 0, 2.66, -54.87, 1.42, 0.118, 0.21);
  const passage = g.finish();
  const { m } = studio;
  const passageDetails = passage.children.filter(mesh =>
    [m.onyx, m.print, m.linen, m.shade].includes(mesh.material) ||
    (mesh.geometry.type === "CylinderGeometry" && [m.metal, m.bronze].includes(mesh.material)));
  // The lobby mirror ends at the threshold. Only the large surfaces of
  // the corridor are discernible in its distant, grazing reflection.
  for (const mesh of passage.children) {
    if (![studio.m.oak, studio.m.wallSilk, studio.m.glow, studio.m.carpet].includes(mesh.material))
      mesh.layers.set(1);
    else mesh.layers.set(0);
    mesh.castShadow = false;
    if (mesh.material === studio.m.wallSilk) mesh.renderOrder = 1;
  }
  return { passage, passageDetails };
}
export function guestDoor(studio, number) {
  studio.material("enamel", { color: 0x125458, map: studio.m.metal.map, roughness: 0.31, metalness: 0.28 });
  const leaf = studio.group(),
    { box, print, cyl, round } = leaf;
  box("oak", 0.62, 1.3, 0, 1.24, 2.6, 0.095);
  for (let i of [0.075, 1.165]) box("metal", i, 1.3, 0.049, 0.01, 2.6, 0.007);
  for (let i of [0.35, 2.24]) box("metal", 0.62, i, 0.049, 1.1, 0.009, 0.007);
  box("metal", 0.62, 1.76, 0.057, 0.66, 0.35, 0.026);
  box("enamel", 0.62, 1.76, 0.071, 0.63, 0.32, 0.018);
  for (const dx of [-0.29, 0.29]) {
    box("metal", 0.62 + dx, 1.76, 0.081, 0.004, 0.277, 0.003);
    for (const dy of [-0.139, 0.139])
      cyl("metal", 0.62 + dx, 1.76 + dy, 0.083, 0.017, 0.01, 0.017, 0, Math.PI / 2);
  }
  for (const y of [1.621, 1.899]) box("metal", 0.62, y, 0.081, 0.58, 0.004, 0.003);
  print(number || "Suite", 0.62, 1.76, 0.083, number?.length > 4 ? 0.91 : 1.46, 0.236);
  for (const y of [0.19, 1.3, 2.39]) cyl("bronze", 0.006, y, 0.054, 0.032, 0.164, 0.032);
  round("metal", 1.075, 1.18, 0.083, 0.14, 0.39, 0.089);
  round("iron", 1.075, 1.277, 0.121, 0.113, 0.158, 0.036);
  cyl("metal", 1.075, 1.094, 0.165, 0.059, 0.103, 0.059, 0, Math.PI / 2);
  round("metal", 0.995, 1.094, 0.218, 0.232, 0.039, 0.053);
  cyl("bronze", 1.075, 1.255, 0.139, 0.062, 0.004, 0.062, 0, Math.PI / 2);
  cyl("iron", 1.075, 1.255, 0.142, 0.055, 0.004, 0.055, 0, Math.PI / 2);
  box("shade", 1.075, 1.313, 0.142, 0.066, 0.008, 0.018);
  cyl("metal", 0.62, 1.49, 0.065, 0.027, 0.073, 0.027, 0, Math.PI / 2);
  cyl("iron", 0.62, 1.49, 0.102, 0.017, 0.005, 0.017, 0, Math.PI / 2);
  const pivot = leaf.finish();
  pivot.position.set(-0.62, 0, -55);
  return pivot;
}
