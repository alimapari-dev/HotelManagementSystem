// All distances are in metres. The entrance is z=0, the room threshold is z=-55.
export const DOOR = 0.82;
export const clamp = (t) => Math.max(0, Math.min(1, t));
// Integrate a critically damped camera in closed form. Carry velocity between
// wheel events, but discard it on reversal so we never coast past a doorway.
export function scrollPose(position, target, elapsedMs, motion, cruise, response) {
  const dt = Math.min(48, Math.max(0, elapsedMs)) * .001;
  if (!dt) return position;
  const distance = Math.abs(target - position);
  const sign = Math.sign(target - position);
  const limit = cruise ?? (.24 + .16 * ease(.25, .39, position) - .245 * ease(.8, .913, position));
  const tau = response ?? (.028 - .01 * ease(.25, .39, position) + .006 * ease(.8, .913, position));
  // Without a previous sample, start at the local terminal velocity.
  const speed = Math.min(limit, distance / tau,
    motion ? Math.max(0, sign * (motion.velocity || 0)) : distance / (2 * tau));
  let step, nextSpeed;
  if (distance > 2 * tau * limit) {
    // Saturate the driving force during a fling, retaining smooth acceleration.
    const approach = -Math.expm1(-2 * dt / tau);
    nextSpeed = speed + (limit - speed) * approach;
    step = limit * dt - (nextSpeed - speed) * tau * .5;
  } else {
    const decay = Math.exp(-dt / tau);
    const slope = distance / tau - speed;
    step = distance - (distance + slope * dt) * decay;
    nextSpeed = (speed + slope * dt / tau) * decay;
  }
  if (distance - step < .000018) {
    if (motion) motion.velocity = 0;
    return target;
  }
  if (motion) motion.velocity = sign * nextSpeed;
  return position + sign * step;
}
export { scrollPose as followScroll };
export function ease(a, b, t) {
  const k = clamp((t - a) / (b - a));
  return k * k * (3 - 2 * k);
}

// Equal scroll inputs have the same response throughout the approach.
// Allow more frames only for crossing the room threshold and lifting out.
export function advanceFlight(p, target, dt, motion) {
  return scrollPose(p, target, dt, motion, .24 - .14 * ease(DOOR, .86, p), .036);
}

export const chapters = [
  [0, "Above Mumbai"],
  [0.192, "The hotel"],
  [0.396, "Arrival"],
  [0.45, "Grand lobby"],
  [0.667, "Guest floor"],
  [DOOR, "Your door"],
  [0.901, "Inside"],
  [1, "Your room"],
];

export const TITLE_END = 0.072;
export const SKY_END = 0.192;
export function lensAspect(width, height, rail) {
  return (width - rail) / height;
}

export function skyAt(p, out = {}) {
  out.title = 1 - ease(0.024, TITLE_END, p);
  out.drift = ease(0, TITLE_END, p);
  out.rail = ease(0.146, SKY_END, p);
  return out;
}

// Interpolate time as well as space so neighbouring spans share velocity.
function track(keys, p, pose) {
  const i = keys.findIndex((k) => k[0] >= p);
  if (i <= 0) {
    const key = i < 0 ? keys.at(-1) : keys[0];
    for (let j = 1; j < key.length; j++) pose[j - 1] = key[j];
    return;
  }
  const a = keys[Math.max(0, i - 2)],
    b = keys[i - 1],
    c = keys[i],
    d = keys[Math.min(keys.length - 1, i + 1)];
  const span = c[0] - b[0],
    u = (p - b[0]) / span;
  for (let j = 1; j < b.length; j++) {
    const v = b[j];
    // Keep a level or centred span exactly still. In particular the
    // turn inside a compact suite must not pull the eye across the jamb.
    if (v === c[j]) {
      pose[j - 1] = v;
      continue;
    }
    const start = a !== b && a[j] === v ? 0 : (c[j] - a[j]) / (c[0] - a[0]),
      end = c !== d && c[j] === d[j] ? 0 : (d[j] - b[j]) / (d[0] - b[0]);
    pose[j - 1] = v + (c[j] - v) * u * u * (3 - 2 * u) + span * u * (1 - u) * ((1 - u) * start - u * end);
  }
}

// Project all eight bounds into the camera basis. Reserve room above the model
// for the title, below it for assistance and on the sides for touch targets.
function fit(plan, aspect, fov, angle, rise, run) {
  const tan = Math.tan((fov * Math.PI) / 360),
    c = Math.cos(angle),
    s = Math.sin(angle);
  let reach = 0;
  for (let corner = 0; corner < 8; corner++) {
    // Each bit selects one side of the room on an axis.
    const x = (corner & 4 ? .5 : -.5) * plan.width;
    const z = (corner & 2 ? .5 : -.5) * plan.depth;
    const y = (corner & 1 ? plan.height || 3 : 0) - 1.1;
    const axis = x * s + z * c;
    const forward = run * axis + rise * y;
    const vertical = run * y - rise * axis;
    const horizontal = x * c - z * s;
    reach = Math.max(
      reach,
      forward + Math.abs(horizontal) / (0.88 * aspect * tan),
      forward + Math.abs(vertical) / ((vertical > 0 ? 0.86 : 0.71) * tan),
    );
  }
  return reach;
}
export function createCameraPath(aspect, room = { width: 5, depth: 7.6, cx: 0 }) {
  const portrait = clamp((1.22 - aspect) * 1.55);
  const wide = 1 + portrait * 0.65;
  const f = 51 + portrait * 18;
  const center = room.cx;
  const bath = room.key === "washroom";
  const endFov = 33 + portrait * 9;
  const z = -55 + (room.cz ?? -room.depth * 0.5);
  // Walk clear of the overhead vent before lifting. The twin room has a
  // longer vestibule. Outside the authored demos, retain the entrance axis.
  const landing = room.key === "twin" ? -58.88 : room.key ? -58.12 : -57.28;
  const compact = room.key === "compact";
  // t, eye xyz, target xyz, vertical field of view
  const scope = ease(1.68, 2.35, aspect);
  // Frame the entire 150 m frontage with a margin at the Hotel stop,
  // including intermediate tablet widths with the menu already open.
  const range = 108 + 74 * portrait;
  const facadeLens = 360 / Math.PI * Math.atan2(81, aspect * range);
  const baseLens = Math.max(44 + 35 * portrait - 7 * scope, Math.min(96, facadeLens) - 1);
  const descentLens = Math.max((baseLens + f) * .5, f - 3 + 8 * portrait - 4.3 * scope);
  const driveLens = Math.max(.2 * baseLens + .8 * f, f + 1 + 4 * portrait - 2.9 * scope);
  const lensShift = 3.9 * ease(1.4, 1.94, aspect);
  const keys = [
    // A stabilised descent. Hold a nearly fixed lens through the clouds,
    // then gradually open it as the camera comes down to walking height.
    [0, 0, 243, 256 + 105 * portrait, 0, 65, -10, baseLens + 5 + 5 * portrait],
    [0.05, 0, 190 + 26 * portrait, 211 + 104 * portrait, 0, 52, -10, baseLens + 2 + 5 * portrait],
    [0.1, 0, 138 + 35 * portrait, 170 + 85 * portrait, 0, 36, -9, baseLens + 3 * portrait],
    [0.15, 0, 89 + 25 * portrait, 136 + 79 * portrait, 0, 23, -8, baseLens],
    [0.195, 0, 55 + 9 * portrait, range, 0, 13.8, -5, baseLens + 1],
    [0.225, 0, 35 + 2 * portrait, 87 + 62 * portrait, 0, 10.4, -4, descentLens],
    [0.253, 0, 21.3 + 5.4 * portrait, 66 * wide, 0, 8.1, -2, driveLens],
    [0.28, 0, 12.6 + 6 * portrait, 49 * wide, 0, 6.45, 0, f + 3 - scope],
    [0.307, 0, 6.82 + 5 * portrait, 37.6 * wide, 0, 4.73, 0, f + 4],
    [0.336, 0, 3.22 + 3.8 * portrait, 27.5 * wide, 0, 3.59, 0, f + 5],
    [0.366, 0, 1.86 + 1.56 * portrait, 18.3 * wide, 0, 2.93, 0, f + 6],
    [0.397, 0, 1.63 + 0.38 * portrait, 10.52 + 5.86 * portrait, 0, 2.33, -1, f + 7],
    [0.429, 0, 1.63 + 0.055 * portrait, 4.24 + 1.73 * portrait, 0, 2.38, -6, f + 8],
    [0.454, 0, 1.63, 0, 0, 2.49, -11, f + 9],
    [0.49, 0, 1.63, -5.4, 0, 2.46, -16, f + 10],
    [0.53, 0, 1.63, -11.4, 0, 2.4, -22, f + 10],
    [0.56, 0, 1.63, -15.9, 0, 2.04, -26, f + 10],
    [0.595, 0, 1.63, -21.1, 0, 1.7, -31, f + 9],
    [0.655, 0, 1.63, -30, 0, 1.59, -40, f + 6],
    [0.72, 0, 1.63, -41, 0, 1.5, -50, f + 4],
    [0.79, 0, 1.53, -50.6, 0, 1.39, -55, f + 3],
    [DOOR, 0, 1.46, -52.15, 0, 1.32, -55, f + 2],
    [0.842, 0, 1.46, -52.77, 0, 1.32, -55.75, f + 2],
    [0.87, 0, 1.5, -54.67, 0, 1.4, -58, f + 10],
    // Both routes first pass the door jamb. Walk behind the desk chair
    // and through the opening in the partition on the washroom route.
    ...(bath || compact ? [[.879, .296, 1.496, -55.784, -.038, 1.322, -58.412, f + 11]] : []),
    ...(bath ? [[.889, 1.317, 1.51, -56.615, 3.36, 1.33, -56.524, f + 14],
      [.897, 2.688, 1.51, -56.509, 4.24, 1.108, -57.783, 69 + 16 * portrait]] : []),
    bath ? [0.901, 3.16, 1.51, -56.48, 4.49, 1.05, -58.42, 70 + 16 * portrait]
      : compact ? [0.901, 1.48, 1.37, -57.15, -1.12, 1.02, -59.02, 63 + 16 * portrait]
      : [0.9, 0, 1.56, landing + 0.42, 0, 1.24, -60.75, f + 11],
    bath ? [0.925, 3.47, 2.06, -57.04, 4.66, .88, -58.73, f + 12]
      : compact ? [0.925, 0.46, 1.94, -57.9, -0.52, 0.93, -58.6, f + 12]
      : [0.925, 0, 2.03, landing, center * 0.7, 1.03, z - 1.66, f + 11],
    [0.936, bath ? 4 : 0, 3.78, landing + 0.46, bath ? 4.38 : center * 0.88, 0.78, z - 0.72, f + 8],
    [.968, center, 0, z, center, .86, z, endFov + 13],
    [1, center, 0, z, center, 1.1, z, endFov],
  ];
  const cloudLenses = keys.slice(0, 5).map(key => key[7]);
  const crane = keys.at(-2), overhead = keys.at(-1);
  return (p, orbit = 0, tilt = 0, pose = []) => {
    if (p <= .253) {
      const shift = lensShift * (1 - ease(.12, .193, p));
      for (let i = 0; i < cloudLenses.length; i++) keys[i][7] = cloudLenses[i] - shift;
    }
    if (p > .925) {
      const angle = roomAngle(p, orbit, room.key, room.ensuite ? aspect : undefined);
      const elevation = Math.atan2(4, 3) + (tilt - (room.ensuite ? .145 : 0)) * ease(.936, .997, p);
      const rise = Math.sin(elevation), run = Math.cos(elevation);
      const distance = fit(room, aspect, endFov, angle, rise, run);
      const dx = Math.sin(angle) * distance * run, dz = Math.cos(angle) * distance * run;
      const y = 1.1 + distance * rise;
      crane[1] = center + dx * .55;
      crane[2] = y * .63;
      crane[3] = z + dz * .58333;
      overhead[1] = center + dx;
      overhead[2] = y;
      overhead[3] = z + dz;
    }
    track(keys, p, pose);
    if (p < 0.225) {
      // Aim the gimbal by projection. The same roofline remains centred as
      // the tablet/phone lens and the available width behind the rail change.
      const [, y, range, , , targetZ, fov] = pose;
      const pitch = Math.atan2(y - 12, range + 7);
      const offset = 0.34 * (1 - ease(0.031, 0.21, p));
      const aim = pitch - Math.atan(offset * Math.tan((fov * Math.PI) / 360));
      const target = y - (range - targetZ) * Math.tan(aim);
      pose[4] = target + (pose[4] - target) * ease(0.192, 0.225, p);
    }
    return pose;
  };
}

export function cameraAt(p, aspect, room, orbit, tilt) {
  return createCameraPath(aspect, room)(p, orbit, tilt);
}

export { createCameraPath as createFlightPath };

export function roomAngle(p, orbit, key, suiteAspect = 1) {
  // Retrace the short arc to the threshold even after several full drag turns.
  const start = key === "compact" ? .245 : key === "washroom" ? -.61 : .53;
  // On phones, put the long side of the suite along the long screen axis.
  const portrait = 1.21 * (1 - ease(.62, .91, suiteAspect));
  return start + (portrait + Math.atan2(Math.sin(orbit), Math.cos(orbit))) * ease(0.936, 0.997, p);
}
