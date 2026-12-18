// A pixel budget describes one real frame. Supersample idle views on ordinary
// screens and allow up to native 8K backing buffers on capable large displays.
export function renderBudget(width, height, native, compact, maxSize) {
  const pixels = width * height;
  const limit = Math.min(maxSize / width, maxSize / height);
  const scale = (budget) => Math.min(limit, Math.sqrt(budget / pixels));
  const still = Math.min(
    scale(compact ? 3200000 : 7680 * 4320),
    Math.min(2.25, Math.max(native, Math.min(1.5, scale(3300000)))),
  );
  const moving = Math.min(still, Math.max(native, 1), scale(compact ? 830000 : 1660000));
  return [
    still,
    moving,
    Math.min(moving * 0.85, scale(compact ? 560000 : 1180000)),
    Math.min(moving * 0.68, scale(compact ? 360000 : 720000)),
  ];
}

// The room includes several layers of translucent glass and lit textiles.
// Limit only the moving WebGL buffer. Pins, text and the plan stay native,
// and the existing idle timer restores the full still resolution.
export function roomBudget(width, height, budget) {
  const pixels = width * height;
  const caps = [Infinity, 640000, 430000, 280000];
  return budget.map((scale, level) => Math.min(scale, Math.sqrt(caps[level] / pixels)));
}

// Keep the last sustainable motion quality between gestures. React to a run
// of missed frames, never to a single slow texture upload or the first frame.
export function sampleBudget(state, elapsed, interval) {
  if (elapsed < 1 || elapsed > 250) return;
  const frames = elapsed / Math.max(1, interval || 1000 / 60);
  const missed = frames > 1.45;
  // Isolated long frames should decay, but several multi-frame stalls need
  // a faster response than a series of small, occasional misses.
  const pressure = missed ? Math.min(4, Math.round(frames)) : -0.5;
  state.pressure = Math.min(8, Math.max(0, state.pressure + pressure));
  state.steady = missed ? 0 : state.steady + 1;
  if (state.pressure >= 8 && state.level < 3) {
    state.level++;
    state.pressure = 0;
  } else if (state.pressure >= 8 && state.level === 3) {
    state.constrained = true;
  } else if (state.steady >= 100 && state.steady * (interval || 1000 / 60) >= 800 && state.level > 1) {
    state.constrained = false;
    state.level--;
    state.steady = 0;
  }
}

// Reuse a world-projected reflection for short steps only. A long frame,
// fast flick or pause always refreshes the mirror.
export function refreshReflection(last, now, z, yaw, constrained) {
  if (!constrained || !last || now - last.time >= 48) return true;
  return Math.abs(z - last.z) > 0.42 || Math.abs(yaw - last.yaw) > 0.024;
}
