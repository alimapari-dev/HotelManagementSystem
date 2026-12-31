// Shared polygon-aware 3D furniture layout & architectural wall classifier.
// Pure ES module compatible with both Node.js (server) and Vite/browser (client).

export function polygonAreaSqMeters(points = []) {
  if (!Array.isArray(points) || points.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    sum += Number(a.x) * Number(b.y) - Number(b.x) * Number(a.y);
  }
  return Math.abs(sum) / 2;
}

export function polygonBounds(points = []) {
  if (!points.length) return { x: 0, y: 0, width: 0, height: 0, cx: 0, cy: 0 };
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of points) {
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x);
    maxY = Math.max(maxY, p.y);
  }
  return {
    x: minX,
    y: minY,
    width: maxX - minX,
    height: maxY - minY,
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
  };
}

export function pointInPolygon(pt, points) {
  if (!Array.isArray(points) || points.length < 3) return false;
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i, i += 1) {
    const xi = points[i].x;
    const yi = points[i].y;
    const xj = points[j].x;
    const yj = points[j].y;
    const hit = yi > pt.y !== yj > pt.y && pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi) + xi;
    if (hit) inside = !inside;
  }
  return inside;
}

function distToSegment(pt, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 1e-9) return Math.hypot(pt.x - a.x, pt.y - a.y);
  const t = Math.max(0, Math.min(1, ((pt.x - a.x) * dx + (pt.y - a.y) * dy) / lenSq));
  return Math.hypot(pt.x - (a.x + t * dx), pt.y - (a.y + t * dy));
}

function minWallDistance(pt, points) {
  let best = Infinity;
  for (let i = 0; i < points.length; i += 1) {
    const a = points[i];
    const b = points[(i + 1) % points.length];
    best = Math.min(best, distToSegment(pt, a, b));
  }
  return best;
}

function computeWallEdges(points, walls = []) {
  return points.map((a, i) => {
    const j = (i + 1) % points.length;
    const b = points[j];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1e-6;
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    let inNx = -dy / length;
    let inNy = dx / length;
    if (!pointInPolygon({ x: mid.x + inNx * 0.04, y: mid.y + inNy * 0.04 }, points)) {
      inNx = -inNx;
      inNy = -inNy;
    }
    const stored = walls.find((w) => Number(w.fromIndex) === i && Number(w.toIndex) === j);
    return {
      index: i,
      fromIndex: i,
      toIndex: j,
      a,
      b,
      mid,
      length,
      inNx,
      inNy,
      outNx: -inNx,
      outNy: -inNy,
      type: stored?.type || "plain",
    };
  });
}

export function inferRoomType({ name = "", kind = "room", areaSqM = 0, aiRoomType = "" } = {}) {
  const lower = String(name || "").toLowerCase();
  if (kind === "corridor" || /\b(corridor|hallway|passage|aisle|walkway)\b/i.test(lower)) {
    return "corridor";
  }
  if (
    /\b(lobby|reception|foyer|elevator|lift|stair|staircase|dining|kitchen|restaurant|cafe|conference|banquet|gym|spa|pool|lounge|utility|storage|store|housekeeping|service room|linen)\b/i.test(
      lower,
    )
  ) {
    return "common";
  }
  if (["standard", "deluxe", "suite", "common", "corridor"].includes(aiRoomType)) {
    return aiRoomType;
  }
  if (/\b(suite|penthouse|presidential|king suite|executive)\b/i.test(lower) || areaSqM >= 31) {
    return "suite";
  }
  if (/\b(deluxe|premier|club|twin|superior)\b/i.test(lower) || areaSqM >= 22.5) {
    return "deluxe";
  }
  return "standard";
}

// Automatically tags exterior perimeter room walls as window/balcony side and ensures
// corridor-adjacent rooms have a door edge when no gap door was already detected.
export function classifyFloorWalls(regions = []) {
  if (!Array.isArray(regions) || regions.length === 0) return regions;

  const corridorEdges = [];
  for (const reg of regions) {
    if (reg.kind !== "corridor" || !Array.isArray(reg.points) || reg.points.length < 3) continue;
    for (const edge of computeWallEdges(reg.points, reg.walls)) {
      corridorEdges.push({ regionId: reg.tempId || reg._id || reg.name, ...edge });
    }
  }

  return regions.map((reg) => {
    const points = reg.points || [];
    if (points.length < 3) return reg;
    const edges = computeWallEdges(points, reg.walls);
    const hasDoor = edges.some((e) => e.type === "door");
    const isSleepingOrCommon = reg.kind !== "corridor";
    let doorAdded = hasDoor;

    const updatedWalls = edges.map((edge) => {
      if (edge.type === "door") {
        return {
          fromIndex: edge.fromIndex,
          toIndex: edge.toIndex,
          length: Number(edge.length.toFixed(2)),
          type: "door",
        };
      }

      // Check proximity to corridor wall -> add missing door on largest shared/near boundary
      if (isSleepingOrCommon && !doorAdded && corridorEdges.length > 0 && edge.length >= 1.1) {
        const nearCorridor = corridorEdges.some((ce) => {
          const dMid = distToSegment(edge.mid, ce.a, ce.b);
          const sameOrient = Math.abs(edge.inNx * ce.inNx + edge.inNy * ce.inNy) > 0.85;
          return sameOrient && dMid <= 0.7;
        });
        if (nearCorridor) {
          doorAdded = true;
          return {
            fromIndex: edge.fromIndex,
            toIndex: edge.toIndex,
            length: Number(edge.length.toFixed(2)),
            type: "door",
          };
        }
      }

      // Test if outward normal faces clear outside air of the entire floor plan
      const probeNear = { x: edge.mid.x + edge.outNx * 0.55, y: edge.mid.y + edge.outNy * 0.55 };
      const probeFar = { x: edge.mid.x + edge.outNx * 1.4, y: edge.mid.y + edge.outNy * 1.4 };
      const enclosedByOtherRegion = regions.some((other) => {
        if (other === reg || !Array.isArray(other.points) || other.points.length < 3) return false;
        return pointInPolygon(probeNear, other.points) || pointInPolygon(probeFar, other.points);
      });

      const facesOutside =
        !enclosedByOtherRegion &&
        edge.length >= 1.4 &&
        regions.every((other) => {
          if (other === reg || !Array.isArray(other.points)) return true;
          const b = polygonBounds(other.points);
          const px = edge.mid.x + edge.outNx * 2.5;
          const py = edge.mid.y + edge.outNy * 2.5;
          // If an outward ray enters another region's bbox, treat as interior courtyard/lightwell unless separated
          return !pointInPolygon({ x: px, y: py }, other.points) && !(px > b.x + 0.2 && px < b.x + b.width - 0.2 && py > b.y + 0.2 && py < b.y + b.height - 0.2);
        });

      let nextType = edge.type;
      if (isSleepingOrCommon && edge.type === "plain" && facesOutside) {
        nextType = reg.roomType === "suite" && edge.length >= 3.4 ? "balcony side" : "window";
      }

      return {
        fromIndex: edge.fromIndex,
        toIndex: edge.toIndex,
        length: Number(edge.length.toFixed(2)),
        type: nextType,
      };
    });

    return { ...reg, walls: updatedWalls };
  });
}

// Places non-overlapping 3D furniture strictly inside arbitrary concave or convex room polygons.
export function autoFurnishRoomPolygon({
  points = [],
  walls = [],
  kind = "room",
  roomType = "",
  name = "",
} = {}) {
  if (!Array.isArray(points) || points.length < 3) return [];
  const areaSqM = polygonAreaSqMeters(points);
  if (areaSqM < 4.0) return [];

  const resolvedType = inferRoomType({ name, kind, areaSqM, aiRoomType: roomType });
  const b = polygonBounds(points);
  const edges = computeWallEdges(points, walls);

  // Sample dense interior grid with exact clearance from walls
  const stepX = Math.max(0.22, Math.min(0.45, b.width / 12));
  const stepY = Math.max(0.22, Math.min(0.45, b.height / 12));
  const interiorSamples = [];
  for (let x = b.x + 0.25; x <= b.x + b.width - 0.25; x += stepX) {
    for (let y = b.y + 0.25; y <= b.y + b.height - 0.25; y += stepY) {
      const pt = { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
      if (!pointInPolygon(pt, points)) continue;
      const clear = minWallDistance(pt, points);
      interiorSamples.push({ ...pt, clear });
    }
  }
  if (!interiorSamples.length) return [];
  interiorSamples.sort((u, v) => v.clear - u.clear);

  const placed = [];
  function canPlace(x, y, minWall = 0.24, minSpacing = 0.62) {
    const pt = { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) };
    if (!pointInPolygon(pt, points)) return false;
    if (minWallDistance(pt, points) < minWall) return false;
    if (placed.some((p) => Math.hypot(p.x - pt.x, p.y - pt.y) < minSpacing)) return false;
    return true;
  }

  function addItem(type, x, y, rotation = 0, minWall = 0.24, minSpacing = 0.62) {
    const px = Number(x.toFixed(2));
    const py = Number(y.toFixed(2));
    if (!canPlace(px, py, minWall, minSpacing)) return false;
    placed.push({ type, x: px, y: py, rotation: Math.round(rotation), status: "working" });
    return true;
  }

  if (resolvedType === "corridor") {
    const center = interiorSamples[0];
    if (center && center.clear >= 0.65 && areaSqM >= 10) {
      addItem("WiFi router", center.x, center.y, 0, 0.35, 0.7);
    }
    return placed;
  }

  const doorEdge = edges.find((e) => e.type === "door") || edges[0];
  const windowEdge = edges.find((e) => e.type === "window" || e.type === "balcony side");
  const yawDeg = (nx, ny) => Math.round((Math.atan2(nx, ny) * 180) / Math.PI);

  if (resolvedType === "common") {
    // Public/common room (lobby, conference, gym, utility, dining): HVAC, TV, WiFi, outlet
    const desiredCommon = areaSqM >= 18 ? ["AC", "TV", "WiFi router", "socket"] : ["WiFi router", "AC", "socket"];
    const wallSlots = [];
    for (const edge of edges.filter((e) => e.type !== "door" && e.length >= 1.2)) {
      for (const t of [0.3, 0.7]) {
        wallSlots.push({
          x: edge.a.x + (edge.b.x - edge.a.x) * t + edge.inNx * 0.45,
          y: edge.a.y + (edge.b.y - edge.a.y) * t + edge.inNy * 0.45,
          rot: yawDeg(edge.inNx, edge.inNy),
        });
      }
    }
    let slotIdx = 0;
    for (const type of desiredCommon) {
      let ok = false;
      while (slotIdx < wallSlots.length && !ok) {
        const s = wallSlots[slotIdx++];
        ok = addItem(type, s.x, s.y, s.rot, 0.28, 0.7);
      }
      if (!ok) {
        for (const s of interiorSamples) {
          if (addItem(type, s.x, s.y, 0, 0.28, 0.7)) break;
        }
      }
    }
    return placed;
  }

  // Sleeping suite / guest room layout
  // 1. Place Bed on a deep interior point biased away from the doorway
  const bedRanked = [...interiorSamples].sort((u, v) => {
    const score = (s) => s.clear * 2.2 + distToSegment(s, doorEdge.a, doorEdge.b) * 0.45;
    return score(v) - score(u);
  });
  const bestBedAnchor = bedRanked.find((s) => s.clear >= 0.75) || interiorSamples[0];
  let bedRot = 0;
  if (doorEdge) {
    // Back of bed toward opposite wall of door if clear
    bedRot = yawDeg(-doorEdge.inNx, -doorEdge.inNy);
  }
  const bedPlaced =
    addItem("bed", bestBedAnchor.x, bestBedAnchor.y, bedRot, 0.62, 0.75) ||
    interiorSamples.some((s) => addItem("bed", s.x, s.y, 0, 0.45, 0.65));

  // Build candidate perimeter slots along non-door walls
  const perimeterSlots = [];
  for (const edge of edges) {
    if (edge.type === "door" || edge.length < 1.1) continue;
    const isWin = edge.type === "window" || edge.type === "balcony side";
    const wallSpots = edge.length >= 3.2 ? [0.24, 0.5, 0.76] : [0.32, 0.68];
    for (const t of wallSpots) {
      const px = edge.a.x + (edge.b.x - edge.a.x) * t;
      const py = edge.a.y + (edge.b.y - edge.a.y) * t;
      perimeterSlots.push({
        edge,
        isWin,
        distToDoor: distToSegment({ x: px, y: py }, doorEdge.a, doorEdge.b),
        x: px + edge.inNx * 0.48,
        y: py + edge.inNy * 0.48,
        washX: px + edge.inNx * 0.68,
        washY: py + edge.inNy * 0.68,
        rot: yawDeg(edge.inNx, edge.inNy),
      });
    }
  }

  // Sort washroom unit near doorway corner away from windows
  const washCandidates = [...perimeterSlots].sort((a, bSlot) => {
    const aScore = (a.isWin ? 10 : 0) + a.distToDoor;
    const bScore = (bSlot.isWin ? 10 : 0) + bSlot.distToDoor;
    return aScore - bScore;
  });
  let placedWash = false;
  for (const c of washCandidates) {
    if (addItem("washroom unit", c.washX, c.washY, c.rot, 0.38, 0.78)) {
      placedWash = true;
      break;
    }
  }
  if (!placedWash) {
    for (const s of [...interiorSamples].reverse()) {
      if (s.clear >= 0.4 && addItem("washroom unit", s.x, s.y, 0, 0.32, 0.72)) break;
    }
  }

  // Order remaining fixtures appropriately
  const fixturePlan =
    resolvedType === "suite"
      ? ["AC", "TV", "WiFi router", "wardrobe", "minibar", "socket"]
      : resolvedType === "deluxe"
        ? ["AC", "TV", "WiFi router", "wardrobe", "socket"]
        : ["AC", "TV", "WiFi router", "socket"];

  for (const type of fixturePlan) {
    let ok = false;
    const orderedSlots = [...perimeterSlots].sort((u, v) => {
      if (type === "AC" && windowEdge) {
        return Number(v.isWin) - Number(u.isWin);
      }
      if (type === "TV" && bedPlaced) {
        const bu = Math.abs(Math.hypot(u.x - placed[0].x, u.y - placed[0].y) - 2.4);
        const bv = Math.abs(Math.hypot(v.x - placed[0].x, v.y - placed[0].y) - 2.4);
        return bu - bv;
      }
      if (type === "wardrobe" || type === "minibar") {
        return u.distToDoor - v.distToDoor;
      }
      return 0;
    });

    for (const s of orderedSlots) {
      if (addItem(type, s.x, s.y, s.rot, 0.28, 0.68)) {
        ok = true;
        break;
      }
    }
    if (!ok) {
      for (const s of interiorSamples) {
        if (addItem(type, s.x, s.y, 0, 0.28, 0.65)) break;
      }
    }
  }

  return placed;
}
