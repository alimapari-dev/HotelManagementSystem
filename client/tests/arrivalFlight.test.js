import assert from "node:assert/strict";
import test from "node:test";
import { PerspectiveCamera, Vector3 } from "three";
import { advanceFlight, chapters, createFlightPath, DOOR } from "../src/components/guest/arrival/path.js";
import { motionScale, renderBudget } from "../src/components/guest/arrival/quality.js";

test("the flight stays straight and level across the approach and both doorways", () => {
  for (const aspect of [.4, .46, .88, 1.22, 1.48, 2.3]) {
    const path = createFlightPath(aspect);
    const camera = new PerspectiveCamera(50, aspect, .035, 860);
    camera.rotation.order = "YXZ";
    let last;
    const sample = [];
    for (let i = 0; i <= 870; i++) {
      const pose = path(i / 1000, 0, 0, sample);
      const [x,y,z,tx,ty,tz,fov] = pose;
      assert.equal(sample, pose);
      assert.ok(pose.every(Number.isFinite));
      assert.equal(x, 0);
      assert.equal(tx, 0);
      if (i >= 454 && i <= 720) assert.equal(y, 1.63);
      if (last) assert.ok(z < last.z, "forward travel must never back up");
      camera.position.set(x,y,z);
      camera.lookAt(tx,ty,tz);
      assert.equal(Math.abs(camera.rotation.z), 0);
      camera.updateMatrixWorld();
      if (last) assert.ok(camera.quaternion.angleTo(last.rotation) < .012);
      last = { z, rotation: camera.quaternion.clone() };
      if (i === 125 || i === 192) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
        for (const side of [-1,1]) {
          for (const [w,h,d] of [[75,27,0],[47,28,-134],[13,4.5,-100]]) {
            const point = new Vector3(side*w,h,d).project(camera);
            assert.ok(Math.max(Math.abs(point.x),Math.abs(point.y)) < .99);
          }
        }
      }
      if (Math.abs(z) < 1 || z < -52) assert.ok(y < 2.4);
    }
    const there = path(.129);
    path(1, 1.3, .4);
    assert.deepEqual(path(.129), there, "orbiting cannot change the return flight");
  }
});

test("the Grand lobby shortcut frames the hanging glass, lotus and marble inlay", () => {
  const [stop] = chapters.find(([, name]) => name === "Grand lobby");
  for (const aspect of [.46, 1, 1.48, 2.3]) {
    const pose = createFlightPath(aspect)(stop);
    const camera = new PerspectiveCamera(pose[6], aspect, .035, 860);
    camera.position.fromArray(pose);
    camera.lookAt(...pose.slice(3, 6));
    camera.updateMatrixWorld();
    for (const [x,y,z] of [[0,5.83,-6.01], [1.85,5.83,-7.87], [0,4.8,-18.67], [0,0,-5.52], [2.31,0,-7.87]]) {
      const point = new Vector3(x,y,z).project(camera);
      assert.ok(Math.abs(point.x) < .95 && point.y < .95 && point.y > -.78);
    }
  }
});

test("wheel inputs have uniform speed through the exterior, lobby and corridor", () => {
  for (const sign of [-1, 1]) {
    for (const p of [.1, .25, .39, .49, .59, .72, .78]) {
      const step = advanceFlight(p, p + sign * .04, 1000 / 60, { velocity: sign * .24 }) - p;
      assert.ok(Math.abs(step - sign * .004) < 1e-10);
    }
  }
});

test("wheel, fling and reverse settle at the same stops at 24 through 540 Hz", () => {
  for (const hz of [24,30,60,90,120,165,240,500,540]) {
    const motion = {};
    const dt = 1000/hz;
    let p = 0;
    for (const goal of [.012, .45, .36, DOOR, .901, 1, 0]) {
      for (let i = 0; i < hz*9 && p !== goal; i++) {
        const next = advanceFlight(p,goal,dt,motion);
        assert.ok(next >= Math.min(p,goal) && next <= Math.max(p,goal));
        assert.ok(Math.abs(next-p) <= .36/hz);
        p = next;
      }
      assert.equal(p,goal);
      assert.equal(motion.velocity,0);
    }
    const ahead = advanceFlight(.4, .62, dt, motion);
    assert.ok(ahead > .4 && advanceFlight(ahead, .25, dt, motion) < ahead);
  }
});

test("12K stills require native pixels and hardware support, motion stays within budget", () => {
  const w = 5760, h = 3240;
  const budget = renderBudget(w,h,2,false,16384);
  assert.deepEqual([w*budget[0],h*budget[0]], [11520,6480]);
  assert.equal(motionScale(budget,{busy:false},2), 2);
  assert.ok(renderBudget(w,h,2,false,8192)[0]*w <= 8192);
  assert.ok(renderBudget(w,h,2,true,16384)[0]**2*w*h <= 3200001);
  assert.ok(renderBudget(1920,1080,1,false,16384)[0]*1920 < 3840);
  for (const interval of [1000/30,1000/60,1000/144,2]) {
    let prev = Infinity;
    for (const level of [1,2,3,4]) {
      const scale = motionScale(budget,{busy:true,level},interval);
      assert.ok(scale <= prev && w*h*scale*scale <= 1660001);
      prev = scale;
    }
  }
});
