// Pack the Blender exports losslessly, plus one simplified lobby chair for
// the distant seating bays. The close-up suite retains the original mesh.
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { MeshoptEncoder, MeshoptDecoder, MeshoptSimplifier } from "meshoptimizer";
import { avenue } from "./avenue.mjs";

const folder = new URL("../../public/assets/arrival/", import.meta.url);
const sources = new URL("./models/", import.meta.url);
const extension = "EXT_meshopt_compression";
const pad = length => (4 - length % 4) % 4;
function word(n) {
  const data = Buffer.alloc(4);
  data.writeUInt32LE(n);
  return data;
}

// Reuse the original buffer ranges. The reduced attributes and indices
// fit in the old views, and only their used bytes enter the packed file.
function simplifySeating(gltf, binary) {
  function buffer(id) {
    const a = gltf.accessors[id], view = gltf.bufferViews[a.bufferView];
    const offset = binary.byteOffset + (view.byteOffset || 0) + (a.byteOffset || 0);
    return a.type === "SCALAR" ? new Uint16Array(binary.buffer, offset, a.count)
      : new Float32Array(binary.buffer, offset, 3 * a.count);
  }
  function replace(id, data, count) {
    const a = gltf.accessors[id], view = gltf.bufferViews[a.bufferView];
    assert.ok(data.byteLength <= view.byteLength);
    buffer(id).set(data);
    a.count = count;
    view.byteLength = data.byteLength;
    if (a.min || a.max) {
      const stride = data.length / count;
      const columns = Array.from({ length: stride }, (_, c) => data.filter((_, i) => i % stride === c));
      a.min = columns.map(values => Math.min(...values));
      a.max = columns.map(values => Math.max(...values));
    }
  }
  for (const mesh of gltf.meshes) {
    for (const { attributes, indices } of mesh.primitives) {
      const original = buffer(indices);
      const [reduced] = MeshoptSimplifier.simplify(new Uint32Array(original),
        buffer(attributes.POSITION), 3, Math.floor(original.length * 0.085) * 3, 0.008);
      const [remap, count] = MeshoptSimplifier.compactMesh(reduced);
      for (const id of Object.values(attributes)) {
        const src = buffer(id), dst = new Float32Array(count * 3);
        for (let i = 0; i < remap.length; i++) {
          if (remap[i] < count) dst.set(src.subarray(i * 3, i * 3 + 3), remap[i] * 3);
        }
        replace(id, dst, count);
      }
      replace(indices, new Uint16Array(reduced), reduced.length);
    }
  }
}

await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready, MeshoptSimplifier.ready]);
await mkdir(new URL("packed/", folder), { recursive: true });
for (const name of ["court-lantern", "oasis", "salon", "lounge", "avenue"]) {
  if (process.argv.length > 2 && !process.argv.slice(2).includes(name)) continue;
  const file = await readFile(new URL((name === "lounge" ? "salon" : name) + ".glb", sources));
  const end = 20 + file.readUInt32LE(12);
  const { gltf, binary } = name === "avenue" ? await avenue(file) :
    { gltf: JSON.parse(file.toString("utf8", 20, end)), binary: file.subarray(end + 8) };
  assert.equal(gltf.buffers.length, 1);
  if (name === "lounge") simplifySeating(gltf, binary);
  const parts = [];
  let offset = 0;
  for (const [index, view] of gltf.bufferViews.entries()) {
    // The source exports have one tightly packed accessor per buffer view.
    const accessors = gltf.accessors.filter(a => a.bufferView === index);
    assert.equal(accessors.length, 1);
    const { count, type, componentType } = accessors[0];
    const byteStride = view.byteLength / count;
    const mode = type === "SCALAR" ? "INDICES" : "ATTRIBUTES";
    assert.ok(mode === "INDICES" ? componentType === 5123 : type === "VEC3" && componentType === 5126);
    const start = view.byteOffset || 0;
    const raw = binary.subarray(start, start + view.byteLength);
    const data = MeshoptEncoder.encodeGltfBuffer(raw, count, byteStride, mode, 0);
    const check = Buffer.alloc(raw.length);
    MeshoptDecoder.decodeGltfBuffer(check, count, byteStride, data, mode);
    assert.ok(check.equals(raw), name + " did not round-trip");
    view.buffer = 1;
    view.extensions = {
      [extension]: { buffer: 0, byteOffset: offset, byteLength: data.length, count, byteStride, mode },
    };
    parts.push(data, Buffer.alloc(pad(data.length)));
    offset += data.length + pad(data.length);
  }
  gltf.buffers[0].extensions = { [extension]: { fallback: true } };
  gltf.buffers.unshift({ byteLength: offset });
  for (const key of ["extensionsUsed", "extensionsRequired"]) (gltf[key] ??= []).push(extension);
  const json = Buffer.from(JSON.stringify(gltf));
  const length = json.length + pad(json.length);
  const packed = Buffer.concat([
    Buffer.from("glTF"), word(2), word(28 + length + offset),
    word(length), Buffer.from("JSON"), json, Buffer.alloc(pad(json.length), 32),
    word(offset), Buffer.from("BIN\0"), ...parts,
  ]);
  await writeFile(new URL("packed/" + name + ".glb", folder), packed);
  console.log(name, file.length, "->", packed.length);
}
