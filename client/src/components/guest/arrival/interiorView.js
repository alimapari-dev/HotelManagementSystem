import { Box3, Frustum, Matrix4, DynamicDrawUsage } from "three";

// The portico, hall and corridor use fixed world coordinates. A whole row can
// intersect the camera even when every single fitting in it is out of view.
// Keep the source transforms intact for the walk back and copy only rows
// whose visible membership changed. All bounding boxes are built just once.
export function interiorView(root) {
  const batches = [];
  const transform = new Matrix4();
  root.traverse(mesh => {
    if (!mesh.isInstancedMesh || !mesh.frustumCulled || mesh.count < 4 || mesh.instanceColor) return;
    if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    const count = mesh.count;
    const objects = [];
    for (let i = 0; i < count; i++) {
      mesh.getMatrixAt(i, transform);
      const box = mesh.geometry.boundingBox.clone().applyMatrix4(transform);
      // The planar reflection sees inverted geometry below the paving.
      // Keep objects visible in either camera without a second cull pass.
      if (mesh.layers.isEnabled(0)) box.min.y = Math.min(box.min.y, 0.028 - box.max.y);
      objects.push(box);
    }
    mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    batches.push({ mesh, objects, original: mesh.instanceMatrix.array.slice(),
      order: Uint32Array.from(objects, (_, i) => i) });
  });
  const view = new Frustum(), matrix = new Matrix4();
  const bounds = new Box3();
  for (const { objects } of batches)
    for (const box of objects) bounds.union(box);

  return camera => {
    view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const visible = view.intersectsBox(bounds);
    for (const { mesh, objects, original, order } of batches) {
      if (!mesh.visible) continue;
      const buffer = mesh.instanceMatrix;
      let n = 0, dirty = false;
      if (visible) {
        for (let i = 0; i < objects.length; i++) {
          if (!view.intersectsBox(objects[i])) continue;
          if (order[n] !== i) {
            order[n] = i;
            for (let k = 0; k < 16; k++) buffer.array[n * 16 + k] = original[i * 16 + k];
            dirty = true;
          }
          n++;
        }
      }
      mesh.count = n;
      if (dirty) buffer.needsUpdate = true;
    }
  };
}
