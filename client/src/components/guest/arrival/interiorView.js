import { Box3, Matrix4, DynamicDrawUsage } from "three";

// Return -1 for excluded, 0 for intersecting and 1 for fully enclosed.
// Entire rows often fit inside the lens during the aerial approach.
function coverage(view, { min, max }) {
  let full = 1;
  for (const { normal: { x, y, z }, constant } of view.planes) {
    if (x * (x > 0 ? max.x : min.x) + y * (y > 0 ? max.y : min.y) +
        z * (z > 0 ? max.z : min.z) + constant < 0) return -1;
    if (full && x * (x > 0 ? min.x : max.x) + y * (y > 0 ? min.y : max.y) +
        z * (z > 0 ? min.z : max.z) + constant < 0) full = 0;
  }
  return full;
}

// The buildings, portico and corridor use fixed world coordinates. A whole row can
// intersect the camera even when every single fitting in it is out of view.
// Keep the source transforms intact for the walk back and copy only rows
// whose visible membership changed. All bounding boxes are built just once.
export function interiorView(root, minCount = 4, controlled = []) {
  const batches = [];
  const transform = new Matrix4();
  root.traverse(mesh => {
    if (!mesh.isInstancedMesh || !mesh.frustumCulled) return;
    // Even a small row of detailed trees can submit thousands of triangles.
    // Restrict the extra cull to fixed, unreflected geometry at the root.
    const small = mesh.count < minCount;
    if (small && (mesh.parent !== root || mesh.layers.isEnabled(0) ||
        mesh.count < 2 || !(mesh.geometry.index?.count >= 1000))) return;
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const count = mesh.count;
    const objects = [];
    const bounds = new Box3();
    for (let i = 0; i < count; i++) {
      mesh.getMatrixAt(i, transform);
      const box = mesh.geometry.boundingBox.clone().applyMatrix4(transform);
      if (mesh.material.userData.facesCamera) {
        // The vertex shader pivots the card around its centre, then bends
        // its tips by up to 0.196 widths in depth and 0.065 vertically.
        const m = transform.elements;
        const width = Math.hypot(m[0], m[1], m[2]);
        const extent = .54 * width;
        box.min.x = m[12] - extent - Math.abs(m[4]) * .5;
        box.max.x = m[12] + extent + Math.abs(m[4]) * .5;
        box.min.z = m[14] - extent - Math.abs(m[6]) * .5;
        box.max.z = m[14] + extent + Math.abs(m[6]) * .5;
        box.min.y -= .065 * width;
        box.max.y += .065 * width;
      }
      // The planar reflection sees inverted geometry below the paving.
      // Keep objects visible in either camera without a second cull pass.
      if (mesh.layers.isEnabled(0)) box.min.y = Math.min(box.min.y, 0.028 - box.max.y);
      objects.push(box);
      bounds.union(box);
    }
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    const colors = mesh.instanceColor;
    if (colors) colors.setUsage(DynamicDrawUsage);
    batches.push({ mesh, objects, bounds, small, managed: controlled.includes(mesh), original: mesh.instanceMatrix.array.slice(),
      colors, tints: colors?.array.slice(),
      order: Uint32Array.from(objects, (_, i) => i) });
  });
  return (view, shadowUpdate = false) => {
    for (const { mesh, objects, bounds, original, order, colors, tints, small, managed } of batches) {
      if (!mesh.parent.visible || (managed && !mesh.visible)) continue;
      // Preserve off-camera shadow casters in batches that used to draw
      // in full. Other batches keep their existing shadow membership.
      const state = small && shadowUpdate ? 1 : coverage(view, bounds);
      if (state === 1 && mesh.count === objects.length) continue;
      const buffer = mesh.instanceMatrix;
      let n = 0, firstChanged = -1, lastChanged = -1;
      if (state >= 0) {
        for (let i = 0; i < objects.length; i++) {
          if (!state && !view.intersectsBox(objects[i])) continue;
          if (order[n] !== i) {
            order[n] = i;
            for (let k = 0; k < 16; k++) buffer.array[n * 16 + k] = original[i * 16 + k];
            // Foliage stores its species and lighting in the color buffer.
            // Compact it in exactly the same order as the transforms.
            if (colors) {
              for (let k = 0; k < 3; k++) colors.array[n * 3 + k] = tints[i * 3 + k];
            }
            if (firstChanged < 0) firstChanged = n;
            lastChanged = n;
          }
          n++;
        }
      }
      mesh.count = n;
      // A zero instance count alone still visits the material, uniforms
      // and GPU state. Leave externally animated visibility under its owner.
      if (!managed) mesh.visible = n > 0;
      if (firstChanged >= 0) {
        const changed = lastChanged - firstChanged + 1;
        buffer.addUpdateRange(firstChanged * 16, changed * 16);
        if (colors) {
          colors.addUpdateRange(firstChanged * 3, changed * 3);
          colors.needsUpdate = true;
        }
        buffer.needsUpdate = true;
      }
    }
  };
}
