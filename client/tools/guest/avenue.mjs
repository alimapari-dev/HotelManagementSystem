import assert from "node:assert/strict";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { Float32BufferAttribute } from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Collapse the editable Higgsfield parts into one instanceable mesh per
// prop. The presentation layout is stored in node translations, with the
// parts already modelled relative to each footprint and tyres at y=0.
export async function avenue(file) {
  const { scene } = await new GLTFLoader().parseAsync(file.buffer.slice(file.byteOffset, file.byteOffset + file.length), "");
  const nodes = [], meshes = [], accessors = [], bufferViews = [], chunks = [];
  let size = 0;
  function attribute(attr, bounds = {}) {
    const bytes = Buffer.from(attr.array.buffer, attr.array.byteOffset, attr.array.byteLength);
    const bufferView = bufferViews.length;
    bufferViews.push({ buffer: 0, byteOffset: size, byteLength: bytes.length });
    const padding = (4 - bytes.length % 4) % 4;
    chunks.push(bytes, Buffer.alloc(padding));
    size += bytes.length + padding;
    return accessors.push({ bufferView, count: attr.count, type: attr.itemSize === 1 ? "SCALAR" : "VEC3",
      componentType: attr.itemSize === 1 ? 5123 : 5126, ...bounds }) - 1;
  }
  for (const name of ["Sedan", "Utility", "Auto", "Standard"]) {
    const parts = [];
    scene.traverse(node => {
      if (!node.isMesh || !node.name.startsWith(name + "_")) return;
      assert.ok(!node.quaternion.x && !node.quaternion.y && !node.quaternion.z);
      const { geometry, material } = node;
      const paint = ["Porcelain", "Atlantic"].includes(material.name);
      const color = paint ? [1, 1, 1] : material.color.toArray();
      const finish = [material.metalness, material.roughness, Number(paint)];
      for (const [key, values] of [["color", color], ["finish", finish]]) {
        const array = new Float32Array(geometry.attributes.position.count * 3);
        for (let i = 0; i < array.length; i += 3) array.set(values, i);
        geometry.setAttribute(key, new Float32BufferAttribute(array, 3));
      }
      parts.push(geometry);
    });
    const model = mergeGeometries(parts);
    assert.ok(model.index.array instanceof Uint16Array);
    model.computeBoundingBox();
    const { min, max } = model.boundingBox;
    const { position, normal, color, finish } = model.attributes;
    const attributes = {
      POSITION: attribute(position, { min: min.toArray(), max: max.toArray() }),
      NORMAL: attribute(normal), COLOR_0: attribute(color), _FINISH: attribute(finish),
    };
    nodes.push({ name, mesh: meshes.length });
    meshes.push({ name, primitives: [{ attributes, indices: attribute(model.index) }] });
  }
  const gltf = { asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: nodes.map((_, i) => i) }],
    nodes, meshes, accessors, bufferViews, buffers: [{ byteLength: size }] };
  return { gltf, binary: Buffer.concat(chunks) };
}
