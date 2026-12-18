import assert from "node:assert/strict";
import { stat } from "node:fs/promises";
import test from "node:test";
import { Group, InstancedMesh, Matrix4, MeshBasicMaterial, PlaneGeometry, Texture } from "three";
import { plantCrowns } from "../src/components/guest/arrival/canopy.js";

test("crown clusters are anchored to the trees and batched once per garden", () => {
  const woods = new Group(), garden = new Group(), court = new Group();
  const m = Object.fromEntries(["palm", "rain", "ficus", "frangipani"].map(id => [id, new MeshBasicMaterial()]));
  const kit = { m, owned: [], atlas: () => new Texture() };
  const trunk = new Matrix4().makeScale(6, 7, 1).setPosition(9, 3.5, 12);
  for (const root of [woods, garden]) {
    const trees = new InstancedMesh(new PlaneGeometry(), m.rain, 1);
    trees.setMatrixAt(0, trunk);
    root.add(trees);
  }
  plantCrowns(kit, woods, garden, court);
  assert.equal(court.children.length, 0);
  for (const root of [woods, garden]) {
    assert.equal(root.children.length, 2);
    const crowns = root.children[1];
    assert.ok(crowns.isInstancedMesh && crowns.count > 1);
    const cluster = new Matrix4();
    for (let i = 0; i < crowns.count; i++) {
      crowns.getMatrixAt(i, cluster);
      const [x, y, z] = cluster.elements.slice(12);
      assert.ok(Math.hypot(x - 9, z - 12) < 3 && y > 3.5 && y < 7);
      assert.ok(cluster.determinant() > 0);
    }
  }
  const distant = woods.children[1], close = garden.children[1];
  assert.equal(distant.material, close.material);
  assert.ok(distant.geometry.index.count < close.geometry.index.count);
});

test("both exterior texture sets stay within the previous transfer size", async () => {
  const base = new URL("../public/assets/arrival/", import.meta.url);
  const bytes = async name => (await stat(new URL(name + ".webp", base))).size;
  const shared = await bytes("windows") + await bytes("city");
  for (const dir of ["", "compact/"]) {
    const before = shared + await bytes(dir + "elevation");
    const sizes = await Promise.all(["crowns", "wings", "interiors", "outlook"].map(id => bytes(dir + id)));
    assert.ok(sizes.every(n => n > 0));
    assert.ok(sizes.reduce((a, b) => a + b) < before);
  }
});
