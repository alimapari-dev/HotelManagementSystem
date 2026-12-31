// Indoor routing over multi-building hotel floor geometry using Dijkstra.
// Scopes each floor graph by buildingId and models inter-building courtyard walkways.

const WALK_SPEED_MPS = 1.25; // realistic staff walking speed in hotel corridors
const FLOOR_TRANSITION_DISTANCE_M = 14; // equivalent walking effort for stairs/elevator
const FLOOR_TRANSITION_SECONDS = 28; // average elevator/stair wait + transit time

const BUILDING_WALKWAY_METERS = {
  "main:north": 28,
  "north:main": 28,
  "north:tower": 30,
  "tower:north": 30,
  "main:tower": 48,
  "tower:main": 48,
};

function buildingWalkDistance(fromBuilding, toBuilding) {
  const a = String(fromBuilding || "main");
  const b = String(toBuilding || "main");
  if (a === b) return 0;
  return BUILDING_WALKWAY_METERS[`${a}:${b}`] ?? 36;
}

function centroid(points) {
  if (!Array.isArray(points) || !points.length) return { x: 0, y: 0 };
  const s = points.reduce((a, p) => ({ x: a.x + Number(p.x || 0), y: a.y + Number(p.y || 0) }), { x: 0, y: 0 });
  return { x: s.x / points.length, y: s.y / points.length };
}

function dist2D(a, b) {
  return Math.hypot(Number(a.x) - Number(b.x), Number(a.y) - Number(b.y));
}

function buildFloorGraph(rooms, floor, buildingId = "main") {
  const nodes = new Map();
  const edges = new Map();
  const bId = String(buildingId || "main");

  function addNode(id, x, y, kind = "waypoint") {
    nodes.set(id, { id, x, y, floor, buildingId: bId, kind });
    if (!edges.has(id)) edges.set(id, []);
  }

  function addEdge(a, b, weight) {
    edges.get(a)?.push({ to: b, weight });
    edges.get(b)?.push({ to: a, weight });
  }

  let floorRooms = rooms.filter(
    (r) => (Number(r.floor) || 1) === Number(floor) && String(r.buildingId || "main") === bId,
  );
  if (!floorRooms.length) {
    floorRooms = rooms.filter((r) => (Number(r.floor) || 1) === Number(floor));
  }
  const corridorNodes = [];
  const liftId = `${bId}:F${floor}:elevator`;

  let minX = Infinity;
  let maxX = -Infinity;
  let sumY = 0;

  for (const room of floorRooms) {
    const c = centroid(room.points);
    minX = Math.min(minX, c.x);
    maxX = Math.max(maxX, c.x);
    sumY += c.y;
    const nodeId = `R:${room._id}`;
    addNode(nodeId, c.x, c.y, room.kind === "corridor" ? "corridor" : "room");
    if (room.kind === "corridor") {
      corridorNodes.push({ id: nodeId, x: c.x, y: c.y });
    }
  }

  const avgY = floorRooms.length ? sumY / floorRooms.length : 0;
  const liftX = Number.isFinite(minX) ? (minX + maxX) / 2 : 0;
  addNode(liftId, liftX, avgY, "elevator");

  const simulatedCorridor = corridorNodes.length === 0;
  if (simulatedCorridor) {
    // Synthesize a central corridor spine connecting rooms and the elevator
    const spineId = `F${floor}:spine`;
    addNode(spineId, liftX, avgY + 2.0, "corridor_simulated");
    addEdge(liftId, spineId, 2.0);
    corridorNodes.push({ id: spineId, x: liftX, y: avgY + 2.0 });
  }

  // Connect corridor nodes together
  for (let i = 0; i < corridorNodes.length; i += 1) {
    if (i > 0) {
      const a = corridorNodes[i - 1];
      const b = corridorNodes[i];
      addEdge(a.id, b.id, dist2D(a, b));
    }
    const cn = corridorNodes[i];
    if (cn.id !== liftId) addEdge(cn.id, liftId, dist2D(cn, { x: liftX, y: avgY }));
  }

  // Connect each room to its nearest corridor node (through door midpoint when present)
  for (const room of floorRooms) {
    if (room.kind === "corridor") continue;
    const rId = `R:${room._id}`;
    const rc = centroid(room.points);
    let nearest = corridorNodes[0];
    let bestD = Infinity;
    for (const cn of corridorNodes) {
      const d = dist2D(rc, cn);
      if (d < bestD) {
        bestD = d;
        nearest = cn;
      }
    }
    if (nearest) {
      addEdge(rId, nearest.id, Math.max(1.5, bestD));
    }
  }

  return { nodes, edges, liftId, simulatedCorridor };
}

export function calculateIndoorRoute(rooms, fromLocation, toLocation) {
  const fromBuilding = String(fromLocation?.buildingId || "main");
  const toBuilding = String(toLocation?.buildingId || "main");
  const fromFloor = Number(fromLocation?.floor ?? 1);
  const toFloor = Number(toLocation?.floor ?? 1);
  const fromCoords = fromLocation?.coordinates || { x: 0, y: 0 };
  const toCoords = toLocation?.coordinates || { x: 0, y: 0 };
  const crossBuilding = fromBuilding !== toBuilding;
  const walkwayMeters = buildingWalkDistance(fromBuilding, toBuilding);

  if (!rooms || rooms.length === 0) {
    const direct = dist2D(fromCoords, toCoords);
    const floorDiff = crossBuilding ? Math.max(0, fromFloor - 1) + Math.max(0, toFloor - 1) : Math.abs(fromFloor - toFloor);
    const distanceMeters = Number((direct + walkwayMeters + floorDiff * FLOOR_TRANSITION_DISTANCE_M).toFixed(1));
    const travelTimeSec = Math.round(distanceMeters / WALK_SPEED_MPS + floorDiff * FLOOR_TRANSITION_SECONDS);
    return {
      distanceMeters,
      estimatedTravelTimeSec: travelTimeSec,
      floorChanges: floorDiff,
      buildingChange: crossBuilding,
      simulated: true,
      waypoints: [
        { buildingId: fromBuilding, floor: fromFloor, x: fromCoords.x, y: fromCoords.y },
        { buildingId: toBuilding, floor: toFloor, x: toCoords.x, y: toCoords.y },
      ],
    };
  }

  const fromGraph = buildFloorGraph(rooms, fromFloor, fromBuilding);
  const toGraph = buildFloorGraph(rooms, toFloor, toBuilding);
  const simulated = fromGraph.simulatedCorridor || toGraph.simulatedCorridor || crossBuilding;

  function nearestNode(graph, coords) {
    let best = null;
    let bestD = Infinity;
    for (const node of graph.nodes.values()) {
      const d = dist2D(node, coords);
      if (d < bestD) {
        bestD = d;
        best = node;
      }
    }
    return best;
  }

  function dijkstra(graph, startId, goalId) {
    const dist = new Map([[startId, 0]]);
    const prev = new Map();
    const unvisited = new Set(graph.nodes.keys());

    while (unvisited.size) {
      let current = null;
      let currentDist = Infinity;
      for (const id of unvisited) {
        const d = dist.get(id) ?? Infinity;
        if (d < currentDist) {
          currentDist = d;
          current = id;
        }
      }
      if (!current || current === goalId || currentDist === Infinity) break;
      unvisited.delete(current);

      for (const edge of graph.edges.get(current) || []) {
        if (!unvisited.has(edge.to)) continue;
        const alt = currentDist + edge.weight;
        if (alt < (dist.get(edge.to) ?? Infinity)) {
          dist.set(edge.to, alt);
          prev.set(edge.to, current);
        }
      }
    }

    const path = [];
    let step = goalId;
    while (step) {
      const node = graph.nodes.get(step);
      if (node) {
        path.unshift({
          buildingId: node.buildingId,
          floor: node.floor,
          x: Number(node.x.toFixed(2)),
          y: Number(node.y.toFixed(2)),
        });
      }
      step = prev.get(step);
    }
    return { distance: dist.get(goalId) ?? dist2D(fromCoords, toCoords), path };
  }

  const startNode = nearestNode(fromGraph, fromCoords);
  const goalNode = nearestNode(toGraph, toCoords);

  if (!crossBuilding && fromFloor === toFloor && startNode && goalNode) {
    const res = dijkstra(fromGraph, startNode.id, goalNode.id);
    const distanceMeters = Number(res.distance.toFixed(1));
    return {
      distanceMeters,
      estimatedTravelTimeSec: Math.max(10, Math.round(distanceMeters / WALK_SPEED_MPS)),
      floorChanges: 0,
      buildingChange: false,
      simulated,
      waypoints: res.path,
    };
  }

  const floorDiff = crossBuilding
    ? Math.max(0, fromFloor - 1) + Math.max(0, toFloor - 1)
    : Math.abs(fromFloor - toFloor);
  const leg1 = startNode ? dijkstra(fromGraph, startNode.id, fromGraph.liftId) : { distance: 4, path: [] };
  const leg2 = goalNode ? dijkstra(toGraph, toGraph.liftId, goalNode.id) : { distance: 4, path: [] };
  const totalDist = leg1.distance + leg2.distance + walkwayMeters + floorDiff * FLOOR_TRANSITION_DISTANCE_M;
  return {
    distanceMeters: Number(totalDist.toFixed(1)),
    estimatedTravelTimeSec: Math.max(
      20,
      Math.round((leg1.distance + leg2.distance + walkwayMeters) / WALK_SPEED_MPS + floorDiff * FLOOR_TRANSITION_SECONDS),
    ),
    floorChanges: floorDiff,
    buildingChange: crossBuilding,
    simulated,
    waypoints: [...leg1.path, ...leg2.path],
  };
}
