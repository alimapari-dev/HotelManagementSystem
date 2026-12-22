import test from "node:test";
import assert from "node:assert/strict";
import { Group, Mesh, PerspectiveCamera } from "three";
import { warmScene } from "../src/components/guest/arrival/warmup.js";

test("warmup yields, preserves reflection layers and cancels pending work", t => {
  const queue = new Set();
  const schedule = job => { queue.add(job); return job; };
  const cancel = job => queue.delete(job);
  function step() {
    const [job] = queue;
    assert.ok(job);
    queue.delete(job);
    job();
  }
  Object.assign(globalThis, { document: { hidden: true }, requestAnimationFrame: schedule, cancelAnimationFrame: cancel });
  t.after(() => {
    delete globalThis.document;
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });
  t.mock.method(globalThis, "setTimeout", schedule);
  t.mock.method(globalThis, "clearTimeout", cancel);
  let clock = 0;
  t.mock.method(performance, "now", () => clock);

  const root = new Group(), camera = new PerspectiveCamera(), mirror = new Mesh();
  mirror.camera = new PerspectiveCamera();
  mirror.getRenderTarget = () => "reflection";
  const shared = {};
  for (let i = 0; i < 50; i++) {
    const mesh = new Mesh();
    mesh.material.map = shared;
    mesh.layers.set(i % 2);
    root.add(mesh);
  }
  root.add(mirror);
  const rendered = { main: [], reflection: [] }, uploads = [];
  let target = "main", ready = 0;
  const gl = {
    info: { programs: [] },
    getContext: () => ({ isContextLost: () => false }),
    getRenderTarget: () => target,
    setRenderTarget: next => { target = next; },
    compile(group, view) {
      assert.equal(view, target === "main" ? camera : mirror.camera);
      rendered[target].push(...group.children);
      clock += 5;
    },
    initTexture: texture => uploads.push(texture),
  };
  const start = () => warmScene(gl, camera, root, root, mirror, () => ready++);
  const stop = start();
  step();
  assert.equal(rendered.main.length, 0);
  document.hidden = false;
  step();
  assert.ok(rendered.main.length > 0 && rendered.main.length < root.children.length);
  stop();
  assert.equal(queue.size, 0);
  assert.equal(ready, 0);
  rendered.main.length = 0;
  start();
  for (let i = 0; i < 100 && queue.size; i++) {
    step();
    assert.equal(target, "main");
  }
  assert.equal(ready, 1);
  assert.deepEqual(uploads, [shared]);
  assert.deepEqual(rendered.main, root.children);
  assert.ok(root.children.every(child => child.parent === root));
  assert.deepEqual(rendered.reflection, root.children.filter(child => child !== mirror && child.layers.isEnabled(0)));
});
