import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { treeProfile } from "../src/components/guest/arrival/grove.js";
import { streetPoint } from "../src/components/guest/arrival/avenue.js";
import { traffic } from "../src/components/guest/arrival/traffic.js";

test("near trees grow from the ground with solid trunks and crowns in three dimensions", () => {
  for (const species of ["palm", "rain", "ficus", "frangipani"]) {
    const { leaves, bark } = treeProfile(species);
    for (const geometry of [bark, leaves]) {
      geometry.computeBoundingBox();
      const { position, uv, color } = geometry.attributes;
      assert.ok(position.array.every(Number.isFinite));
      assert.equal(color.count, position.count);
      assert.ok(geometry.index.array.every(i => i < position.count));
      assert.ok(uv.array.every(Number.isFinite));
    }
    const { min, max } = leaves.boundingBox;
    assert.ok(max.x - min.x > .6 && max.z - min.z > .6);
    assert.ok(min.y < bark.boundingBox.max.y && max.y > .84);
    assert.ok(bark.boundingBox.min.y < 0);
    assert.ok(leaves.attributes.uv.array.every(v => v >= 0 && v <= 1));
    bark.dispose();
    leaves.dispose();
  }
});

test("the packed avenue preserves ground contact, per-part finishes and the crossing", async () => {
  const bytes = await readFile(new URL("../public/assets/arrival/packed/avenue.glb", import.meta.url));
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length), "");
  assert.equal(scene.children.length, 4);
  const dimensions = {};
  for (const { name, geometry } of scene.children) {
    const { position, color, _finish } = geometry.attributes;
    assert.equal(position.count, color.count);
    assert.equal(position.count, _finish.count);
    assert.ok(_finish.array.every(v => Number.isFinite(v) && v >= 0 && v <= 1));
    geometry.computeBoundingBox();
    const { min, max } = geometry.boundingBox;
    assert.ok(Math.abs(min.y) < .001, name + " floats above road");
    dimensions[name] = { half: Math.max(-min.x,max.x), width: max.z - min.z, height: max.y };
  }
  assert.ok(dimensions.Standard.height > 6 && dimensions.Auto.width < dimensions.Sedan.width);
  assert.ok(dimensions.Utility.height > dimensions.Sedan.height);
  const [x, z] = streetPoint(0, 0);
  assert.equal(x, 0);
  assert.equal(z, 49);
  for (const [i, [kind, lane, along]] of traffic.entries()) {
    const { width, half } = dimensions[kind];
    assert.ok(Math.abs(lane) + width / 2 < 6.4);
    assert.ok(Math.abs(along - 8.2) > half + 1.72);
    for (const [other, u, v] of traffic.slice(i + 1)) {
      const b = dimensions[other];
      assert.ok(Math.abs(u - lane) > (width + b.width) / 2 || Math.abs(v - along) > half + b.half);
    }
  }
});
