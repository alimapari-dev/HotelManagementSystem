import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// At the far end of the drive a ten-centimetre step spans only a pixel.
// Keep the six luminous bands but omit the Blender model's bevels and fins.
function distantLantern(name) {
  const parts = [];
  function sweep(y, bottom, top, height, square = true) {
    const scale = square ? Math.SQRT2 : 1;
    const ring = new T.CylinderGeometry(top * scale, bottom * scale, height,
      square ? 4 : 10, 1, false, square ? Math.PI / 4 : 0);
    parts.push(ring.translate(0, y + height / 2, 0));
  }
  if (name === "Basalt foot") sweep(0, .78, .71, .133);
  if (name === "Patinated bronze") sweep(.72, .18, .58, .32, false);
  for (let i = 0; i < 6; i++) {
    const y = .115 + i * .101, r = .68 - i * .042;
    if (name === "Fluted amber glass") sweep(y, r - .04, r - .071, .082);
    if (name === "Brushed brass") sweep(y + .082, r, r, .021);
  }
  if (!parts.length) return null;
  const geometry = mergeGeometries(parts);
  for (const part of parts) part.dispose();
  return geometry;
}

// The photo references show a fully cantilevered canopy, rectangular stone
// piers and paired braces. The central bay stays open along the guest route.
export function porteCochere(g, lantern, owned) {
  const { box, panel, foot, print, cyl } = g;
  const floor = (x, z, w, h, y = 0.027) => panel("poolLight", x, y, z, w, h, 0, -Math.PI / 2);
  const lanterns = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const x = side * (4.34 + i * 4.48);
      box("limestone", x, 2.99, 1.18, 1.18, 5.98, 1.42);
      box("slate", x, 0.12, 1.18, 1.24, 0.24, 1.48);
      box("metal", x, .257, 1.18, 1.246, .034, 1.49);
      for (let j = 1; j < 7; j++) box("stoneBand", x, 0.86 * j, 1.18, 1.19, 0.026, 1.43);
      // Raking blades rise away from the piers, never down to the paving.
      for (const offset of [-0.27, 0.27]) {
        box("alloy", x + offset, 4.17, 3.12, 0.27, 5.04, 0.52, 0, 0.66);
        box("bronze", x + offset, 4.11, 3.37, 0.18, 4.87, 0.049, 0, 0.66);
        box("lamp", x + offset, 2.86, 2.43, 0.043, 1.63, 0.05, 0, 0.66);
      }
      box("bronze", x, 2.05, 1.92, 0.28, 1.6, 0.15);
      box("lamp", x, 2.05, 2.02, 0.154, 1.47, 0.075);
      for (const d of [-1, 1]) {
        box("metal", x + d * .114, 2.05, 2.04, .03, 1.53, .064);
        box("metal", x, 2.05 + d * .779, 2.02, .307, .083, .172);
      }
      panel("poolLight", x, 2.23, 2.17, 3.2, 5.7);
      foot(x, 1.2, 4, 4);
      floor(x, 2.48, 3.1, 5);
      if (i > 3) continue;
      const front = 5.15;
      lanterns.push(new T.Matrix4().makeTranslation(x, 0, front));
      foot(x, front, 3.44, 3.44);
      floor(x, front, 4.3, 4.4);
      panel("poolLight", x, 0.41, front + 0.79, 2.53, 1.95);
      panel("ficus", x, 2.04, front, 1.41, 2.41, side * 0.16);
    }
    for (let j = 0; j < 9; j++) {
      const x = side * (4.34 + j * 2.28);
      if (j === 2) continue;
      box("alloy", x, 5.63, 5.85, 0.12, 0.25, 10.5);
      box("slate", x, 5.45, 5.85, 0.055, 0.12, 10.56);
      if (j % 2 === 0) {
        box("alloy", x, 6.29, 8.15, 0.058, 5.8, 0.058, 0, -1.34);
        box("pewter", x, 5.89, 9.92, 0.095, 0.93, 0.095, 0, -1.34);
        box("metal", x, 5.53, 10.94, 0.18, 0.28, 0.18);
      }
    }
    for (let j = 0; j < 8; j++) {
      const x = side * (1.25 + 2.48 * j);
      if (j === 3) continue;
      for (const z of [3.6, 7.75, 10.6]) {
        cyl("slate", x, 5.48, z, 0.24, 0.14, 0.24);
        cyl("lamp", x, 5.396, z, 0.161, 0.036, 0.161);
        panel("poolLight", x, 5.35, z, 1.3, 1.3, 0, Math.PI / 2);
      }
    }
    // Full-height entrance glazing and finned bronze jambs.
    panel("foyerGlass", side * 3.07, 1.8, -0.075, 2.12, 3.6);
    box("metal", side * 2.029, 1.79, 0.02, 0.106, 3.59, 0.12);
    for (let i = 0; i < 9; i++) box("bronze", side * (3.22 + i * 0.072), 1.8, 0.025, 0.04, 3.6, 0.24);
    box("lamp", side * 3.177, 1.82, 0.16, 0.032, 3.5, 0.048);
    panel("poolLight", side * 3.17, 1.86, 0.21, 0.75, 4.8);
    floor(side * 3.22, 0.14, 1.2, 3.4);
  }
  // Sort pairs from the entrance outward. Adjust each instanced draw's count
  // without copying vertex data or submitting rows outside the lens.
  lanterns.sort((a, b) => Math.abs(a.elements[12]) - Math.abs(b.elements[12]));
  const batches = [];
  lantern.updateMatrixWorld();
  lantern.traverse((node) => {
    if (!node.isMesh) return;
    const batch = new T.InstancedMesh(node.geometry, node.material, lanterns.length);
    batch.frustumCulled = false; // The per-row bounds below handle culling.
    lanterns.forEach((matrix, i) => batch.setMatrixAt(i, matrix.clone().multiply(node.matrixWorld)));
    batch.castShadow = batch.receiveShadow = true;
    // The fine bronze fins are subpixel in the blurred floor reflection.
    if (node.material.name === "Patinated bronze") batch.layers.set(1);
    const far = distantLantern(node.material.name);
    if (far) owned.push(far);
    batches.push({ batch, far, full: node.geometry });
    g.root.add(batch);
  });
  for (let j = -2; j <= 2; j++) box("alloy", j * 1.43, 5.62, 5.82, 0.082, 0.21, 10.45);
  for (let j = 0; j <= 10; j++) {
    const z = 0.75 + j * 1.03;
    // Central porte-cochère with two separate glazed outriggers.
    for (const x of [-16.64, 0, 16.64]) {
      const span = x === 0 ? 14.05 : 13.61;
      box("alloy", x, 5.63, z, span, 0.14, 0.077);
      if (j < 10) box("awning", x, 5.73, z + 0.514, span, 0.031, 0.966);
      if (!j) {
        box("bronze", x, 5.65, 11.13, span, .33, .25);
        box("pewter", x, 5.66, 11.26, span, .19, .032);
        for (const y of [5.526, 5.793]) box("metal", x, y, 11.265, span, .039, .093);
        box("lamp", x, 5.484, 11.23, span, .024, .072);
        for (const side of [-1, 1]) box("alloy", x + (side * span) / 2, 5.65, 5.87, 0.14, 0.27, 10.68);
      }
    }
  }
  box("darkBronze", 0, 4.55, 0, 8.96, 1.97, 0.36);
  for (const y of [3.62, 5.45]) box("metal", 0, y, 0.206, 8.6, 0.042, 0.05);
  for (const side of [-1,1]) {
    const x = side * 3.2;
    box("metal", x, 4.532, .21, .057, 1.81, .079);
    box("metal", side * 2.92, 4.56, .213, .144, .144, .057, 0, 0, Math.PI / 4);
    // Bronze plates and side rails frame the recessed entry mat.
    box("metal", side * 2.24, .022, 1.52, .043, .014, 2.55);
    box("slate", side * 2.32, .02, 1.52, .11, .012, 2.55);
  }
  box("metal", 0, .021, .182, 6.52, .017, .154);
  box("grille", 0, .02, 1.52, 4.44, .012, 2.52);
  box("metal", 0, .022, 2.8, 4.52, .014, .046);
  print("G R A N D   H Y A T T", 0, 4.56, 0.226, 4.94, 0.72);
  box("lamp", 0, 3.585, 0.18, 4, 0.034, 0.12);
  floor(0, 0.15, 5.45, 2.73);
  const bounds = lanterns.map(matrix => new T.Sphere(
    new T.Vector3(matrix.elements[12], 0.62, matrix.elements[14]), 1.36,
  ));
  return {
    update(camera, pixels, frustum) {
      const count = bounds.findLastIndex(sphere => frustum.intersectsSphere(sphere)) + 1;
      const distance = Math.hypot(camera.position.z - 5.15, camera.position.y - .5);
      const span = .78 * pixels * camera.projectionMatrix.elements[5] / Math.max(.01, distance);
      for (const { batch, far, full } of batches) {
        batch.count = count;
        batch.geometry = far && span < 64 ? far : full;
      }
    },
  };
}

// Stone-edged beds and low lighting flank the vehicle drop-off.
export function approachGarden(g) {
  const { box, panel, foot, cyl } = g;
  function plant(id, x, y, z, w, h, spin) {
    if (["frangipani", "ficus", "rain", "palm"].includes(id)) {
      g.tree(id, x, y, z, w, h);
    } else if (id === "grass" || id === "bloom") {
      panel(id, x, y + h * 0.46, z, w, h, spin);
    } else {
      for (const angle of [spin, spin + Math.PI / 2]) panel(id, x, y + h * 0.455, z, w, h, angle);
    }
    foot(x, z, w * 1.6, w * 1.24, y + 0.005);
  }
  for (const s of [-1, 1]) {
    for (let j = 0; j < 3; j++) {
      // Keep the two vehicle entries (28–38 m from the axis) clear.
      const x = s * [10.3, 21.4, 43.5][j];
      box("slate", x, 0.073, 28, 9.69, 0.24, 23.8);
      box("foliage", x, 0.19, 28, 9.22, 0.095, 23.41);
      for (let i = 0; i < 5; i++) {
        const z = 17.95 + i * 4.77;
        const offset = Math.sin(4.63 * i + 2.9 * j + s);
        const height = 5.6 + offset * 1.31 + 1.62 * Math.cos(7 * i + j + s);
        plant(
          (i + j) % 3 === 0 ? "ficus" : "frangipani",
          x + s * (0.78 + 0.51 * offset),
          0.248,
          z + 0.46 * offset,
          height * 1.19,
          height,
          0.44 * i + j,
        );
        plant("grass", x - s * 2, 0.23, z - 0.54 * offset, 2.1, 1.4, 0.51 * i);
        if (j > 0) {
          const h = 8.4 + 3.3 * Math.sin(7.09 * i + s * 8 + j);
          plant((i + j + s) % 3 === 0 ? "palm" : "rain", x - s * 2.68, 0.25, z + 1, h, h, 0.24 * i);
        }
        for (let k = 0; k < 4; k++) {
          const offset = 1.1 * Math.sin(i + 2.41 * k + j);
          plant(
            (i + j + k) % 5 ? "jasmine" : "bloom",
            x + s * (k * 1.95 - 2.88),
            0.25,
            z + offset,
            2.85,
            1.45 + 0.41 * offset,
            0.74 * k + j,
          );
        }
      }
    }
    // Recessed stone tree boxes and grazing uplights face the drive.
    // Leave a clear 8.4 m between the two rows as the camera lowers.
    for (let j = 0; j < 6; j++) {
      const z = 17.4 + j * 4.49,
        x = s * 5.92;
      box("slate", x, 0.25, z, 3.25, 0.5, 3.78);
      box("pewter", x, 0.51, z, 3.27, 0.066, 3.82);
      box("foliage", x, 0.555, z, 2.82, 0.044, 3.49);
      box("lamp", s * 4.281, 0.32, z, 0.045, 0.073, 2.73);
      panel("poolLight", s * 4.14, 0.024, z, 2.5, 4, 0, -Math.PI / 2);
      const h = 4.25 + 0.48 * Math.cos(j * 3.6 + s * 0.58);
      plant(j % 3 === 2 ? "ficus" : "frangipani", x, 0.57, z, h * 1.17, h, 0.15 + 0.56 * j);
      if (j === 1 || j === 4) plant("palm", s * 8.9, 0.24, z - 1.73, 6.91, 8.13, 0.28);
      for (let k = -1; k <= 1; k++) {
        plant((k + j) % 3 === 0 ? "bloom" : "jasmine", s * 5.32, 0.56, z + k * 1.12, 1.48, 0.72, k * 0.41);
        plant("grass", s * 6.36, 0.54, z + k * 1.02, 1.47, 0.91, k * 0.73);
      }
      cyl("lamp", s * 5.51, 0.62, z + 0.36, 0.22, 0.043, 0.22);
      panel("poolLight", s * 5.68, 1.19, z + 0.52, 1.85, 2.91);
      foot(x, z, 5, 6);
    }
  }
}
