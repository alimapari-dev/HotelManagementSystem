// Supersample ordinary idle views. Go beyond 8K only for a display with
// enough actual pixels and a GPU that accepts a 12K drawing buffer.
export function renderBudget(width, height, native, compact, maxSize) {
  const pixels = width * height;
  const limit = Math.min(maxSize / width, maxSize / height);
  const scale = (budget) => Math.min(limit, Math.sqrt(budget / pixels));
  const nativePixels = pixels * native * native;
  const large = maxSize >= 11520 && nativePixels > 7680 * 4320;
  const still = Math.min(
    scale(compact ? 3200000 : large ? 11520 * 6480 : 7680 * 4320),
    Math.min(2.25, Math.max(native, Math.min(compact ? 1.5 : 2, scale(compact ? 3200000 : 6600000)))),
  );
  const moving = Math.min(still, Math.max(native, 1), scale(compact ? 830000 : 1660000));
  return [
    still,
    moving,
    Math.min(moving * 0.85, scale(compact ? 560000 : 1180000)),
    Math.min(moving * 0.68, scale(compact ? 360000 : 720000)),
    // Reserve one final step for sustained misses at the lowest regular tier.
    Math.min(moving * 0.56, scale(compact ? 260000 : 480000)),
  ];
}

// At high refresh rates, aim for roughly the same pixel throughput. This
// is only the initial motion tier. Pressure sampling still handles misses.
export function motionScale(budget, state, interval) {
  if (!state.busy) return budget[0];
  const level = state.constrained ? 4 : state.level;
  if (level !== 1 || !interval || interval >= 12) return budget[level];
  return Math.max(budget[2], budget[1] * Math.sqrt(interval / 12));
}

// The room includes several layers of translucent glass and lit textiles.
// Limit only the moving WebGL buffer. Pins, text and the plan stay native,
// and the existing idle timer restores the full still resolution.
export function roomBudget(width, height, budget) {
  const pixels = width * height;
  const caps = [Infinity, 640000, 430000, 280000, 210000];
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
    if (state.constrained) state.constrained = false;
    else state.level--;
    state.steady = 0;
  }
}

// Reuse a world-projected reflection for short steps only. A long frame,
// fast flick or pause always refreshes the mirror.
export function refreshReflection(last, now, z, yaw, constrained) {
  if (!constrained || !last || now - last.time >= 48) return true;
  return Math.abs(z - last.z) > 0.42 || Math.abs(yaw - last.yaw) > 0.024;
}
