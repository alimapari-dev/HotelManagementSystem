import assert from "node:assert/strict";
import test from "node:test";
import { stat } from "node:fs/promises";
import { Box3, BoxGeometry, Group, InstancedMesh, Matrix4, MeshBasicMaterial, PerspectiveCamera, Texture } from "three";
import { lotus } from "../src/components/guest/arrival/atelier.js";
import { chandelier } from "../src/components/guest/arrival/chandelier.js";
import { interiorView } from "../src/components/guest/arrival/interiorView.js";
import { finishes } from "../src/components/guest/arrival/studio.js";

test("the chandelier clears the aisle and uses a lighter silhouette only in the mirror", () => {
  const kit = { owned: [] };
  const lamp = chandelier(kit), [reflection] = lamp.children;
  const bounds = new Box3().setFromObject(lamp);
  assert.ok(bounds.min.y > 3.65 && bounds.max.y < 5.84);
  assert.ok(lamp.layers.isEnabled(1) && !lamp.layers.isEnabled(0));
  assert.ok(reflection.layers.isEnabled(2) && !reflection.layers.isEnabled(1));
  assert.equal(reflection.geometry.attributes.position, lamp.geometry.attributes.position);
  assert.ok(reflection.geometry.index.count < lamp.geometry.index.count * 0.1);
  for (const mesh of [lamp, reflection]) {
    const { index, attributes } = mesh.geometry;
    assert.ok(index.array.every(i => i < attributes.position.count));
    assert.ok(attributes.normal.array.every(Number.isFinite));
    assert.ok(kit.owned.includes(mesh.geometry) && kit.owned.includes(mesh.material));
  }
});

test("instance culling restores the original fittings on reversal without uploading stationary rows", () => {
  const hall = new Group();
  const row = new InstancedMesh(new BoxGeometry(), new MeshBasicMaterial(), 4);
  hall.add(row);
  const matrix = new Matrix4();
  for (const [i, x] of [0, 28, 56, 84].entries()) row.setMatrixAt(i, matrix.makeTranslation(x, 0, -4));
  const cull = interiorView(hall);
  const camera = new PerspectiveCamera(60, 1, 0.1, 100);
  for (const x of [0, 28, 84, 56, 0]) {
    camera.position.x = x;
    camera.updateMatrixWorld();
    cull(camera);
    assert.equal(row.count, 1);
    row.getMatrixAt(0, matrix);
    assert.equal(matrix.elements[12], x);
    const version = row.instanceMatrix.version;
    cull(camera);
    assert.equal(row.instanceMatrix.version, version);
  }
});

test("the lobby artwork clears the screen, lighting and pedestrian opening", () => {
  const kit = { owned: [], m: { metal: { map: new Texture() } } };
  const mesh = lotus(kit);
  const bounds = new Box3().setFromObject(mesh);
  assert.ok(bounds.min.y >= 4.04 && bounds.min.y <= 4.148, "rooted in the brass socket");
  assert.ok(bounds.max.y < 5.76, "below the upper frame");
  assert.ok(bounds.min.z > -19.24 && bounds.max.z < -18, "inside the niche");
  assert.ok(bounds.min.x > -2.5 && bounds.max.x < 2.5);
  assert.ok(mesh.geometry.index && mesh.geometry.attributes.normal.array.every(Number.isFinite));
  assert.ok(kit.owned.includes(mesh.material) && kit.owned.includes(mesh.geometry));
});

test("interior maps have a smaller mobile variant and replace the previous artwork", async () => {
  const base = new URL("../public/assets/arrival/", import.meta.url);
  for (const id of ["grove", "runner", "calacatta"]) {
    assert.ok(finishes.includes(id));
    const full = await stat(new URL(id + ".webp", base));
    const small = await stat(new URL("compact/" + id + ".webp", base));
    assert.ok(small.size > 0 && small.size < full.size);
  }
  assert.ok(!finishes.includes("art") && !finishes.includes("silk"));
});
