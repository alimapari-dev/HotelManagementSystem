import { AMENITY_STATUSES, AMENITY_TYPES, ROOM_STATUSES, WALL_TYPES } from "../models/Room.js";

function orientation(p, q, r) {
  const value = (q.y - p.y) * (r.x - q.x) - (q.x - p.x) * (r.y - q.y);
  if (Math.abs(value) < 1e-9) return 0;
  return value > 0 ? 1 : 2;
}

function onSegment(p, q, r) {
  return (
    q.x <= Math.max(p.x, r.x) + 1e-9 &&
    q.x >= Math.min(p.x, r.x) - 1e-9 &&
    q.y <= Math.max(p.y, r.y) + 1e-9 &&
    q.y >= Math.min(p.y, r.y) - 1e-9
  );
}

// Checks whether two line segments (a-b and c-d) cross or overlap each other.
function segmentsIntersect(a, b, c, d) {
  const o1 = orientation(a, b, c);
  const o2 = orientation(a, b, d);
  const o3 = orientation(c, d, a);
  const o4 = orientation(c, d, b);

  if (o1 !== o2 && o3 !== o4) return true;
  if (o1 === 0 && onSegment(a, c, b)) return true;
  if (o2 === 0 && onSegment(a, d, b)) return true;
  if (o3 === 0 && onSegment(c, a, d)) return true;
  if (o4 === 0 && onSegment(c, b, d)) return true;
  return false;
}

function normalizeWallType(rawType) {
  if (typeof rawType === "string") {
    const trimmed = rawType.trim();
    if (WALL_TYPES.includes(trimmed)) {
      return trimmed;
    }
  }
  return "plain";
}

function buildWallsFromInput(points, rawWalls) {
  if (Array.isArray(rawWalls) && rawWalls.length > 0) {
    return rawWalls.map((wall) => ({
      fromIndex: Number(wall.fromIndex),
      toIndex: Number(wall.toIndex),
      length: Number(wall.length),
      type: normalizeWallType(wall.type),
    }));
  }

  const derived = [];
  for (let i = 0; i < points.length; i += 1) {
    const nextIndex = (i + 1) % points.length;
    const dx = points[nextIndex].x - points[i].x;
    const dy = points[nextIndex].y - points[i].y;
    derived.push({
      fromIndex: i,
      toIndex: nextIndex,
      length: Math.hypot(dx, dy),
      type: "plain",
    });
  }
  return derived;
}

function normalizeAmenities(rawAmenities) {
  if (!Array.isArray(rawAmenities)) {
    return { amenities: [] };
  }

  const amenities = [];
  for (const item of rawAmenities) {
    const type = typeof item?.type === "string" ? item.type.trim() : "";
    if (!AMENITY_TYPES.includes(type)) {
      return { error: `Invalid amenity type: ${type || "unknown"}.` };
    }

    const x = Number(item?.x);
    const y = Number(item?.y);
    const rotation = item?.rotation !== undefined ? Number(item.rotation) : 0;
    const status =
      typeof item?.status === "string" && AMENITY_STATUSES.includes(item.status.trim())
        ? item.status.trim()
        : "working";

    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(rotation)) {
      return { error: "Amenities must have valid numeric x, y, and rotation." };
    }

    amenities.push({ type, x, y, rotation, status });
  }

  return { amenities };
}

export function validateRoomPayload(body) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name) {
    return { error: "Room name is required." };
  }

  const floor = Number(body?.floor);
  if (!Number.isFinite(floor)) {
    return { error: "Floor must be a valid number." };
  }

  const rawPoints = body?.points;
  if (!Array.isArray(rawPoints) || rawPoints.length < 3) {
    return { error: "Polygon must have at least 3 points." };
  }

  const points = rawPoints.map((pt) => ({
    x: Number(pt?.x),
    y: Number(pt?.y),
  }));

  if (points.some((pt) => !Number.isFinite(pt.x) || !Number.isFinite(pt.y))) {
    return { error: "All points must have valid numeric x and y coordinates." };
  }

  for (let i = 0; i < points.length; i += 1) {
    for (let j = i + 1; j < points.length; j += 1) {
      if (Math.hypot(points[j].x - points[i].x, points[j].y - points[i].y) <= 1e-6) {
        return { error: "Duplicate points are not allowed." };
      }
    }
  }

  const twiceArea = points.reduce((sum, a, i) => {
    const b = points[(i + 1) % points.length];
    return sum + a.x * b.y - b.x * a.y;
  }, 0);
  if (!Number.isFinite(twiceArea) || Math.abs(twiceArea) < 1e-8) {
    return { error: "Room must enclose a nonzero area." };
  }
  if (body.walls != null && (!Array.isArray(body.walls) || body.walls.some(w => !w))) {
    return { error: "Invalid wall list." };
  }
  const walls = buildWallsFromInput(points, body?.walls);
  if (walls.length !== points.length ||
      walls.some((w, i) => w.fromIndex !== i || w.toIndex !== (i + 1) % points.length)) {
    return { error: "Walls must connect every corner in order and close the polygon." };
  }
  for (const [i, a] of points.entries()) {
    const b = points[(i + 1) % points.length], c = points[(i + 2) % points.length];
    if (!orientation(a, b, c) && !onSegment(a, b, c)) return { error: "Adjacent walls overlap." };
  }
  for (const wall of walls) {
    if (
      !Number.isInteger(wall.fromIndex) ||
      !Number.isInteger(wall.toIndex) ||
      wall.fromIndex < 0 ||
      wall.fromIndex >= points.length ||
      wall.toIndex < 0 ||
      wall.toIndex >= points.length
    ) {
      return { error: "Walls contain invalid point indices." };
    }
    if (!Number.isFinite(wall.length) || wall.length <= 1e-6) {
      return { error: "Walls cannot have zero or negative length." };
    }
  }

  for (let i = 0; i < walls.length; i += 1) {
    for (let j = i + 1; j < walls.length; j += 1) {
      const w1 = walls[i];
      const w2 = walls[j];
      const sharesVertex =
        w1.fromIndex === w2.fromIndex ||
        w1.fromIndex === w2.toIndex ||
        w1.toIndex === w2.fromIndex ||
        w1.toIndex === w2.toIndex;

      if (
        !sharesVertex &&
        segmentsIntersect(
          points[w1.fromIndex],
          points[w1.toIndex],
          points[w2.fromIndex],
          points[w2.toIndex],
        )
      ) {
        return { error: "Walls must not cross each other (self-intersecting shape)." };
      }
    }
  }

  const { error: amenityError, amenities } = normalizeAmenities(body?.amenities);
  if (amenityError) {
    return { error: amenityError };
  }

  for (const [i, fixture] of amenities.entries()) {
    let inside = false;
    for (const { fromIndex, toIndex } of walls) {
      const a = points[fromIndex], b = points[toIndex];
      if (!orientation(a, fixture, b) && onSegment(a, fixture, b)) {
        inside = true;
        break;
      }
      if ((a.y > fixture.y) !== (b.y > fixture.y) &&
          fixture.x < a.x + (fixture.y - a.y) * (b.x - a.x) / (b.y - a.y)) inside = !inside;
    }
    if (!inside) return { error: "Move " + fixture.type + " inside the room." };
    if (amenities.some((other, j) => j < i && Math.hypot(fixture.x - other.x, fixture.y - other.y) < 0.5)) {
      return { error: "Keep amenities at least 0.5 m apart." };
    }
  }
  const data = { name, floor, points, walls, amenities };

  if (body?.wallHeight !== undefined) {
    const wallHeight = Number(body.wallHeight);
    if (!Number.isFinite(wallHeight) || wallHeight <= 0) {
      return { error: "wallHeight must be greater than 0." };
    }
    data.wallHeight = wallHeight;
  }

  if (typeof body?.status === "string" && body.status.trim()) {
    const trimmedStatus = body.status.trim();
    if (!ROOM_STATUSES.includes(trimmedStatus)) {
      return { error: "Invalid room status." };
    }
    data.status = trimmedStatus;
  }

  if (body?.kind === "room" || body?.kind === "corridor") {
    data.kind = body.kind;
  }

  if (body?.uncertain !== undefined) {
    data.uncertain = Boolean(body.uncertain);
  }

  if (typeof body?.uncertaintyReason === "string") {
    data.uncertaintyReason = body.uncertaintyReason.trim();
  }

  return { data };
}

