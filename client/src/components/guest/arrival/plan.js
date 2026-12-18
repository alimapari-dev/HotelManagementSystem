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
    key: room.arrival?.key,
    left,
    right,
    front,
    back,
    hasDoor: doorIndex >= 0,
  };
  // Only restage the original compact fixture arrangement. A room number
  // alone cannot identify a layout, and editor changes must take precedence.
  if (!plan.key && isCompactTemplate(plan)) {
    const styled = items.map(item => {
      const [x, z, degrees, markerHeight] = compactFittings[item.type].display;
      return { ...item, x, z, ry: degrees * Math.PI / 180, markerHeight };
    });
    return illustratedSuite(styled);
  }
  return plan;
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
    left: 2.75, right: 5.7, front: 0, back: -5.4, outline: outline(2.75,5.7),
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
    ...bedroom, bedroom, ensuite, items, width: 8.45, cx: 1.475, right: 5.7,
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
