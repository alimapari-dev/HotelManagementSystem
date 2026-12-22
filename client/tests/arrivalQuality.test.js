import assert from "node:assert/strict";
import test from "node:test";
import { PerspectiveCamera, Vector3 } from "three";
import { demoPlans } from "../../server/src/utils/arrivalPlans.js";
import { preparePlan } from "../src/components/guest/arrival/plan.js";
import { cameraAt, followScroll, scrollPose } from "../src/components/guest/arrival/path.js";
import { refreshReflection, renderBudget, roomBudget, sampleBudget } from "../src/components/guest/arrival/quality.js";
import { spreadMarkers } from "../src/components/guest/arrival/markerLayout.js";

test("room motion limits fill rate without reducing the final still image", () => {
  for (const [w,h,compact] of [[390,844,true], [1120,690,false], [1920,1080,false], [3840,2160,false]]) {
    const scene = renderBudget(w,h,2,compact,8192);
    const room = roomBudget(w,h,scene);
    assert.equal(room[0], scene[0]);
    assert.ok(room[1] ** 2 * w * h < 640001);
    for (let i=1; i<room.length; i++) {
      assert.ok(room[i] <= scene[i] && room[i] <= room[i-1]);
    }
  }
});

test("plan and orbit keep overlapping targets distinct and clear of the navigation", () => {
  for (const [width, left] of [[390,0],[1280,218]]) {
    const points = [{x:260,y:180}, {x:260,y:180}, {x:260,y:181}, {x:-40,y:610}];
    spreadMarkers(points, width, 560, left);
    for (const [i,p] of points.entries()) {
      assert.ok(p.x >= left + 20 && p.x <= width - 20 && p.y <= 540 && p.y >= 20);
      for (const other of points.slice(i+1)) assert.ok(Math.hypot(other.x-p.x,other.y-p.y) >= 36);
    }
  }
});

test("a wheel step settles consistently from 30 to 540 Hz and a reversal brakes immediately", () => {
  // A small trackpad input should visibly move the camera on its first frame.
  assert.ok(scrollPose(.47, .471, 1000 / 60) - .47 > .00035);
  for (const hz of [30, 60, 90, 120, 144, 240, 500, 540]) {
    const dt = 1000 / hz;
    let p = 0.47;
    for (let i = 0; i < hz * .35; i++) {
      const next = scrollPose(p, .49, dt);
      assert.ok(next >= p && next <= .49);
      p = next;
      if ((i + 1) * dt >= 140) assert.ok(p >= .488);
    }
    assert.equal(p, .49);
    const forward = scrollPose(p, .75, dt);
    const reverse = scrollPose(forward, .42, dt);
    assert.ok(reverse < forward && reverse >= .42);
    assert.equal(scrollPose(reverse, reverse, dt), reverse);
  }
});

test("a high refresh rate can still trigger pressure control below 4 ms per sample", () => {
  const state = { level: 1, pressure: 0, steady: 0 };
  for (let i = 0; i < 120; i++) sampleBudget(state, 2, 2);
  assert.equal(state.level, 1);
  for (let i = 0; i < 8; i++) sampleBudget(state, 4, 2);
  assert.equal(state.level, 3);
});

test("the live follower accelerates smoothly, reverses and comes to rest from 30 to 540 Hz", () => {
  for (const hz of [30, 60, 90, 120, 240, 500, 540]) {
    const motion = { velocity: 0 };
    const dt = 1000 / hz;
    let p = .47;
    for (let i = 0; i < hz / 2; i++) {
      const next = scrollPose(p, .73, dt, motion);
      assert.ok(next > p && next - p <= .4 / hz + 1e-12);
      if (!i) assert.ok(motion.velocity > 0 && motion.velocity < .4);
      p = next;
    }
    // 0.4 progress/s, with a 9 ms time constant on the initial acceleration.
    assert.ok(Math.abs(p - (.47 + .4 * (.5 - .009))) < 1e-6);
    const reverse = scrollPose(p, .51, dt, motion);
    assert.ok(reverse < p && motion.velocity < 0);
    p = reverse;
    for (let i = 0; i < hz; i++) {
      const next = scrollPose(p, .51, dt, motion);
      assert.ok(next <= p && next >= .51);
      p = next;
    }
    assert.equal(p, .51);
    assert.equal(motion.velocity, 0);
    assert.ok(scrollPose(p, .98, 1000, motion) - p < .02);
  }
});

test("uneven frame intervals cannot push the moving camera past a new target", () => {
  const motion = { velocity: 0 };
  let p = .79;
  for (const target of [.82, .864, .91, .91, .898, .899, .965, .9651, 1, .84, .79, .05]) {
    for (const dt of [8, 16, 3, 17, 0, 90, 45, 5, 2]) {
      const next = scrollPose(p, target, dt, motion);
      assert.ok(next >= Math.min(p, target) && next <= Math.max(p, target));
      if (!dt) assert.equal(next, p);
      p = next;
    }
  }
});

test("only sustained frame pressure can reuse a nearby floor reflection", () => {
  const stats = { level: 1, pressure: 0, steady: 0 };
  const last = { time: 200, z: 4, yaw: 0.19 };
  sampleBudget(stats, 100, 16.67);
  assert.equal(refreshReflection(last, 217, 3.9, 0.19, stats.constrained), true);
  for (let i = 0; i < 16; i++) sampleBudget(stats, 33.34, 16.67);
  assert.equal(stats.constrained, true);
  assert.equal(refreshReflection(last, 217, 3.9, 0.19, stats.constrained), false);
  assert.equal(refreshReflection(last, 249, 3.9, 0.19, true), true);
  assert.equal(refreshReflection(last, 217, 3.5, 0.19, true), true);
  assert.equal(refreshReflection(last, 217, 3.9, 0.23, true), true);
  for (let i = 0; i < 105; i++) sampleBudget(stats, 16.67, 16.67);
  assert.equal(stats.constrained, false);
  assert.equal(stats.level, 3, "restore just one step after sustained pressure");
  for (let i = 0; i < 200; i++) sampleBudget(stats, 16.67, 16.67);
  assert.equal(stats.level, 1);
});

test("an on-time 30, 60 or 120 Hz stream keeps full motion resolution", () => {
  for (const ms of [1000 / 30, 1000 / 60, 1000 / 120]) {
    const state = { level: 1, pressure: 0, steady: 0 };
    for (let i = 0; i < 150; i++) sampleBudget(state, i === 30 ? 100 : ms, ms);
    assert.equal(state.level, 1);
    for (let i = 0; i < 8; i++) sampleBudget(state, ms * 2, ms);
    assert.equal(state.level, 3);
    for (let i = 0; i < 200; i++) sampleBudget(state, ms, ms);
    assert.equal(state.level, 1);
  }
});

test("the backing buffer respects pixel and GPU size limits", () => {
  for (const [w, h, dpr, compact, max] of [
    [390, 844, 3, true, 4096],
    [1920, 1080, 1, false, 4096],
    [7680, 4320, 2, false, 8192],
    [5120, 1440, 2, true, 4096],
  ]) {
    const scales = renderBudget(w, h, dpr, compact, max);
    assert.ok(scales.every((s, i) => s > 0 && s * Math.max(w, h) <= max && (!i || s <= scales[i - 1])));
    assert.ok(scales[1] ** 2 * w * h <= (compact ? 880001 : 1920001));
    if (w === 7680) assert.equal(scales[0], 1);
  }
});

test("the door and crane remain reversible with more samples than the open lobby", () => {
  for (const hz of [30, 60, 120, 165, 240, 500]) {
    const dt = 1000 / hz;
    assert.ok(followScroll(.92, 1, dt) - .92 < followScroll(.52, 1, dt) - .52);
    for (let p = .83; p < 1; p += .003) {
      const next = followScroll(p, 1, dt);
      assert.ok(next > p && followScroll(next, .82, dt) < next);
    }
  }
});

test("all room corners stay framed at both ends of a vertical drag", () => {
  for (const { room } of demoPlans) {
    const plan = preparePlan(room);
    for (const aspect of [0.46, 0.95, 1.6, 2.3]) {
      for (const tilt of [-0.32, 0.41]) {
        for (let i = 0; i < 32; i++) {
          const pose = cameraAt(1, aspect, plan, i * Math.PI / 16, tilt);
          const camera = new PerspectiveCamera(pose[6], aspect, 0.035, 860);
          camera.position.fromArray(pose);
          camera.lookAt(...pose.slice(3, 6));
          camera.updateMatrixWorld();
          for (const { x, z } of plan.outline) {
            for (const y of [0, plan.height]) {
              const q = new Vector3(x, y, z - 55).project(camera);
              assert.ok(Math.abs(q.x) < 0.91 && q.y < 0.89 && q.y > -0.74);
            }
          }
        }
      }
    }
  }
});

test("the lift clears the soffit in each furnished demo", () => {
  for (const { room, key } of demoPlans) {
    const plan = preparePlan({ ...room, arrival: { key } });
    const vent = plan.items.find(item => item.type === "AC");
    for (const aspect of [0.46, 1.6, 2.3]) {
      for (let i = 870; i <= 940; i++) {
        const [, y, z] = cameraAt(i / 1000, aspect, plan);
        if (y > 1.97 && y < plan.height - 0.12) {
          assert.ok(z < vent.z - 55 - 0.23, key + " camera intersects vent");
        }
      }
    }
  }
});
