// Rotate the saved plan around its entrance so the camera, doorway and furniture
// share one coordinate system. Positive z points out into the guest corridor.
export function preparePlan(room) {
  const { points, walls = [], amenities = [] } = room;
  const pairs = points.map((p, i) => [p, points[(i + 1) % points.length]]);
  const area = pairs.reduce((s, [a, b]) => s + a.x * b.y - a.y * b.x, 0) / 2;
  const edge = walls.find((w) => w.type === "door" && points[w.fromIndex] && points[w.toIndex]);
  const doorIndex = edge
    ? pairs.findIndex((_, i) =>
        [i, (i + 1) % points.length].every((n) => n === edge.fromIndex || n === edge.toIndex),
      )
    : -1;
  const [a, b] = pairs[doorIndex >= 0 ? doorIndex : 0];
  const origin = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  const ang = Math.atan2(a.y - b.y, a.x - b.x) + (area < 0 ? Math.PI : 0);
  const cos = Math.cos(ang),
    sin = Math.sin(ang);
  const map = (p) => ({
    x: (p.x - origin.x) * cos + (p.y - origin.y) * sin,
    z: (p.y - origin.y) * cos - (p.x - origin.x) * sin,
  });
  const outline = points.map(map);
  const x = outline.map((p) => p.x),
    z = outline.map((p) => p.z);
  const left = Math.min(...x),
    right = Math.max(...x),
    front = Math.max(...z),
    back = Math.min(...z);
  const width = right - left,
    depth = front - back;
  const edges = outline.map((p, i) => {
    const q = outline[(i + 1) % outline.length];
    const tag = walls.find((w) =>
      [i, (i + 1) % outline.length].every((n) => n === w.fromIndex || n === w.toIndex),
    );
    return {
      x: (p.x + q.x) / 2,
      z: (p.z + q.z) / 2,
      length: Math.hypot(q.x - p.x, q.z - p.z),
      angle: -Math.atan2(q.z - p.z, q.x - p.x),
      type: tag?.type || "plain",
      entry: i === doorIndex,
    };
  });
  const items = amenities.map((item) => ({
    ...item,
    ...map(item),
    ry: ang + ((item.rotation || 0) * Math.PI) / 180,
  }));
  const plan = {
    outline,
    edges,
    items,
    width,
    depth,
    cx: (left + right) / 2,
    cz: (front + back) / 2,
    height: room.wallHeight || 3,
    roomType: room.roomType || "",
    key: room.arrival?.key,
    left,
    right,
    front,
    back,
    hasDoor: doorIndex >= 0,
  };
  // Only restage the original compact fixture arrangement. A room number
  // alone cannot identify a layout, and editor changes must take precedence.
  if (!plan.key && (isCompactTemplate(plan) || isGuestSuiteTemplate(plan))) {
    const styled = items.map(item => {
      const display = compactFittings[item.type]?.display;
      if (!display) return item;
      const [x, z, degrees, markerHeight] = display;
      return { ...item, x, z, ry: degrees * Math.PI / 180, markerHeight };
    });
    return illustratedSuite(styled);
  }
  if (!plan.key && isKingTemplate(plan)) {
    return withEnsuite({ ...plan, key: "king" }, {
      left: plan.left,
      right: plan.left + 2.76,
      front: plan.front,
      back: plan.front - 4,
      mirror: true,
      bathtub: true,
    });
  }
  if (plan.key === "king") {
    return withEnsuite(plan, {
      left: plan.left,
      right: plan.left + 2.76,
      front: plan.front,
      back: plan.front - 4,
      mirror: true,
      bathtub: true,
    });
  }
  if (plan.key === "twin") {
    return withEnsuite(plan, {
      left: plan.right - 1.96,
      right: plan.right,
      front: plan.front - 1,
      back: plan.front - 3.7,
      bathtub: false,
    });
  }
  if (plan.key === "suite") {
    return withEnsuite(plan, {
      left: plan.left,
      right: plan.left + 3,
      front: plan.front - 2,
      back: plan.front - 5.45,
      mirror: true,
      bathtub: true,
    });
  }
  return withMarkedEnsuite(plan);
}

// The king-suite illustration places two planters at the glazing. Keep their
// positions tied to the measured window so the 2D and 3D room views agree.
export function roomPlanters(plan) {
  if (plan.key !== "king" || !plan.hasEnsuite) return [];
  const window = plan.edges
    .filter(edge => edge.type === "window")
    .sort((a, b) => b.length - a.length)[0];
  if (!window || window.length < 2.2) return [];

  const dx = plan.cx - window.x;
  const dz = plan.cz - window.z;
  const span = Math.hypot(dx, dz) || 1;
  const inwardX = dx / span;
  const inwardZ = dz / span;
  const along = Math.max(0, window.length / 2 - 0.72);
  const tangentX = Math.cos(window.angle);
  const tangentZ = -Math.sin(window.angle);
  return [-1, 1].map(side => ({
    x: window.x + side * along * tangentX + inwardX * 0.62,
    z: window.z + side * along * tangentZ + inwardZ * 0.62,
  })).filter(point => plan.items.every(item => {
    const clearance = item.type === "bed" ? 1.26 : 0.68;
    return Math.hypot(point.x - item.x, point.z - item.z) > clearance;
  }));
}

function withEnsuite(plan, region) {
  const { left, right, front, back, mirror = false, bathtub = true } = region;
  const width = right - left;
  const depth = front - back;
  const scaleX = (mirror ? -1 : 1) * width / 2.95;
  const scaleZ = depth / 5.4;
  const x = mirror ? right - scaleX * 2.75 : left - scaleX * 2.75;
  const transform = { position: [x, 0, front], scale: [scaleX, 1, scaleZ] };
  const partitionX = mirror ? right : left;
  const opening = Math.min(1.04, depth * 0.38);
  const doorOffset = Math.max(0, depth / 2 - Math.min(1.1, depth * 0.3));
  const partition = {
    type: "partition", x: partitionX, z: (front + back) / 2,
    angle: Math.PI / 2, length: depth, opening, doorOffset,
  };
  const edges = [...plan.edges, partition];
  const bedroomItems = plan.items.filter(item => item.type !== "washroom unit");
  const bedroom = { ...plan, items: bedroomItems, edges, hasEnsuite: true };
  const fixtures = [
    ["Bathtub", 4.18, -4.49, .64],
    ["Basin", 5.32, -2.79, 1.04],
    ["Shower", 5.05, -.98, 1.62],
    ["Toilet", 3.75, -.47, .5],
  ];
  const items = fixtures.map(([fixture, sourceX, sourceZ, markerHeight]) => ({
    ...plan.items.find(item => item.type === "washroom unit"),
    _id: "washroom-" + fixture.toLowerCase(),
    type: "washroom unit",
    fixture,
    x: x + scaleX * sourceX,
    z: front + scaleZ * sourceZ,
    ry: 0,
    markerHeight,
  }));
  const ensuite = {
    key: "washroom", width, depth, height: plan.height,
    cx: (left + right) / 2, cz: (front + back) / 2,
    left, right, front, back,
    partitionX,
    outline: [
      { x: left, z: back }, { x: right, z: back },
      { x: right, z: front }, { x: left, z: front },
    ],
    edges: [
      { type: "plain", x: (left + right) / 2, z: back, angle: 0, length: width },
      { type: "plain", x: right, z: (front + back) / 2, angle: -Math.PI / 2, length: depth },
      { type: "plain", x: (left + right) / 2, z: front, angle: Math.PI, length: width },
      { type: "plain", x: left, z: (front + back) / 2, angle: Math.PI / 2, length: depth },
    ],
    items,
    hasDoor: true,
    ensuite: true,
    bathtub,
    bathTransform: transform,
  };
  return {
    ...plan,
    edges,
    hasEnsuite: true,
    bedroom,
    ensuite,
    bathTransform: transform,
  };
}

// Preserve each saved bedroom layout. Add a bath only when the room marks its
// washroom side, or when a suite footprint needs that side inferred.
function withMarkedEnsuite(plan) {
  const item = plan.items.find(entry => entry.type === "washroom unit");
  const vertical = plan.edges.filter(edge => Math.abs(Math.sin(edge.angle)) > .88 && edge.length >= 2.75);
  const tagged = vertical.find(edge => edge.type === "washroom side");
  const nearest = item && vertical.reduce((best, edge) => {
    const span = Math.abs(Math.sin(edge.angle) * edge.length);
    const z = Math.max(edge.z - span / 2, Math.min(edge.z + span / 2, item.z));
    const distance = Math.hypot(edge.x - item.x, z - item.z);
    return !best || distance < best.distance ? { edge, distance } : best;
  }, null)?.edge;
  const isSuite = String(plan.roomType).toLowerCase().includes("suite");
  const side = tagged || (isSuite ? nearest : null);
  if (!side || plan.width < 4.2) return plan;

  const wallDepth = Math.abs(Math.sin(side.angle) * side.length);
  const width = Math.min(2.95, plan.width * .4);
  const depth = Math.min(3.7, wallDepth * .82);
  if (width < 2.1 || depth < 2.3) return plan;

  const sourceZ = item?.z ?? side.z;
  const low = side.z - wallDepth / 2 + depth / 2;
  const high = side.z + wallDepth / 2 - depth / 2;
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const centers = [...new Set([sourceZ, side.z, low, high, (low + high) / 2]
    .map(value => Number(clamp(value, low, high).toFixed(4))))];
  const contains = (x, z) => {
    let inside = false;
    for (let i = 0, j = plan.outline.length - 1; i < plan.outline.length; j = i++) {
      const a = plan.outline[i], b = plan.outline[j];
      if ((a.z > z) !== (b.z > z) &&
          x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) inside = !inside;
    }
    return inside;
  };

  const candidates = [];
  for (const direction of [-1, 1]) {
    const left = direction < 0 ? side.x - width : side.x;
    const right = direction < 0 ? side.x : side.x + width;
    for (const center of centers) {
      const front = center + depth / 2, back = center - depth / 2;
      let covered = 0;
      for (const u of [.08, .28, .5, .72, .92])
        for (const v of [.08, .28, .5, .72, .92])
          if (contains(left + (right - left) * u, back + (front - back) * v)) covered++;
      if (covered < 23) continue;

      let collisions = 0;
      for (const fixture of plan.items) {
        if (fixture.type === "washroom unit") continue;
        const rx = fixture.type === "bed" ? 1.05 : .58;
        const rz = fixture.type === "bed" ? 1.5 : .58;
        if (fixture.x > left - rx && fixture.x < right + rx &&
            fixture.z > back - rz && fixture.z < front + rz) collisions++;
      }
      candidates.push({
        left, right, front, back, direction,
        score: covered - collisions * 12 - Math.abs(center - sourceZ) * .08,
      });
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  const best = candidates[0];
  if (!best) return plan;
  return withEnsuite(plan, {
    left: best.left,
    right: best.right,
    front: best.front,
    back: best.back,
    mirror: best.direction < 0,
    bathtub: plan.width >= 5.2 && depth >= 3.15,
  });
}

// Restore the Room 201 king-suite presentation from its saved footprint and
// fixture inventory when the API response does not include arrival metadata.
function isKingTemplate({ width, depth, edges, items }) {
  const close = (a, b) => Math.abs(a - b) < .025;
  const expected = [1, 1.24, 2.76, 5, 7.6, 7.6];
  const lengths = edges.map(edge => edge.length).sort((a, b) => a - b);
  const required = ["bed", "TV", "wardrobe", "washroom unit", "minibar", "AC", "WiFi router"];
  return close(width, 5) && close(depth, 7.6) && lengths.length === expected.length &&
    expected.every((length, i) => close(lengths[i], length)) &&
    required.every(type => items.filter(item => item.type === type).length === 1) && items.length === required.length;
}

// Metres relative to the entrance. Keep the working inventory and status
// on each item so both the 3D view and the plan open the same request.
const compactFittings = {
  bed:             { original: [-1.05, -2.5, 0], display: [-1.49, -3.21, 90, .84] },
  AC:              { original: [.05, -3.6, 0], display: [.17, -5.22, 0, 2.62] },
  TV:              { original: [1.65, -2.5, 90], display: [2.64, -3.24, -90, 1.36] },
  "WiFi router":   { original: [.85, -.8, 0], display: [2.29, -2.5, -90, .65] },
  socket:          { original: [-1.95, -.8, 0], display: [-2.55, -1.99, 90, .79] },
  "washroom unit": { original: [-1.95, -3.2, 0], display: [5.32, -2.79, -90, 1.04] },
};

// This guest illustration has two connected spaces. The stored geometry
// remains the source of truth in the editor and for every custom layout.
function illustratedSuite(items) {
  const outline = (left,right) => [
    { x:left, z:-5.4 }, { x:right, z:-5.4 }, { x:right, z:0 }, { x:left, z:0 },
  ];
  const bedroom = {
    key: "compact", width: 5.5, depth: 5.4, height: 3, cx: 0, cz: -2.7,
    left: -2.75, right: 2.75, front: 0, back: -5.4, hasDoor: true,
    items: items.filter(item => item.type !== "washroom unit"),
    outline: outline(-2.75,2.75),
    edges: [
      { type:"window", x:0, z:-5.4, angle:0, length:5.5 },
      { type:"partition", x:2.75, z:-2.7, angle:-Math.PI/2, length:5.4 },
      { type:"door", entry:true, x:0, z:0, angle:-Math.PI, length:5.5 },
      { type:"plain", x:-2.75, z:-2.7, angle:Math.PI/2, length:5.4 },
    ],
  };
  const washroom = items.find(item => item.type === "washroom unit");
  const ensuite = {
    key: "washroom", width: 2.95, depth: 5.4, height: 3, cx: 4.225, cz: -2.7,
    left: 2.75, right: 5.7, front: 0, back: -5.4, partitionX: 2.75, outline: outline(2.75,5.7),
    ensuite: true,
    bathtub: true,
    bathTransform: { position: [0, 0, 0], scale: [1, 1, 1] },
    edges: [
      { type:"window", x:4.225, z:-5.4, angle:0, length:2.95 },
      { type:"plain", x:5.7, z:-2.7, angle:-Math.PI/2, length:5.4 },
      { type:"plain", x:4.225, z:0, angle:-Math.PI, length:2.95 },
      bedroom.edges[1],
    ],
    // The hotel has one washroom inventory record. Identify the fixture
    // in the request title without inventing new amenities in the API.
    items: [
      ["Bathtub",4.18,-4.49,.64], ["Basin",5.32,-2.79,1.04],
      ["Shower",5.05,-.98,1.62], ["Toilet",3.75,-.47,.5],
    ].map(([fixture,x,z,markerHeight]) => ({ ...washroom, fixture, x, z, markerHeight })),
  };
  return {
    ...bedroom, bedroom: { ...bedroom, hasEnsuite: true }, hasEnsuite: true,
    ensuite, bathTransform: ensuite.bathTransform, items, width: 8.45, cx: 1.475, right: 5.7,
    outline: outline(-2.75,5.7), edges: [...bedroom.edges,...ensuite.edges.slice(0,3)],
  };
}

function isCompactTemplate({ height, items, edges }) {
  const close = (a, b) => Math.abs(a - b) < .001;
  return close(height, 3) && edges.length === 4 &&
    edges.some(e => e.entry && close(e.length, 5.5)) &&
    edges.some(e => e.type === "balcony side" && close(e.x, 2.75) && close(e.length, 4)) &&
    edges.some(e => e.type === "washroom side" && close(e.x, -2.75) && close(e.length, 4)) &&
    edges.some(e => e.type === "window" && close(e.length, 5.5) && close(e.z, -4) && close(e.x, 0) && close(e.angle, 0)) &&
    items.length === Object.keys(compactFittings).length &&
    Object.entries(compactFittings).every(([type, { original: [x, z, degrees] }]) =>
      items.some(item => item.type === type && close(item.x, x) && close(item.z, z) && close(item.ry, degrees * Math.PI / 180)));
}

// Newer seeded rooms keep the compact guest layout with a deeper footprint.
// Optional wardrobe and minibar records should not force a plain-room fallback.
function isGuestSuiteTemplate({ height, width, depth, items, edges }) {
  const close = (a, b, tolerance = .001) => Math.abs(a - b) < tolerance;
  const types = items.map(item => item.type);
  const required = ["bed", "AC", "TV", "WiFi router", "washroom unit"];
  const optional = ["socket", "wardrobe", "minibar"];
  const allowed = new Set([...required, ...optional]);
  return close(height, 3) && close(width, 5.5, .03) &&
    (close(depth, 4, .03) || close(depth, 4.4, .03)) &&
    edges.length === 4 &&
    edges.some(edge => edge.entry && close(edge.length, 5.5, .03)) &&
    edges.some(edge => edge.type === "window" && close(edge.length, 5.5, .03)) &&
    edges.some(edge => edge.type === "washroom side" && close(edge.length, depth, .03)) &&
    required.every(type => types.filter(item => item === type).length === 1) &&
    optional.every(type => types.filter(item => item === type).length <= 1) &&
    types.every(type => allowed.has(type));
}
