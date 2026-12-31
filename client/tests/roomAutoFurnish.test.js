import test from "node:test";
import assert from "node:assert/strict";
import {
  autoFurnishRoomPolygon,
  classifyFloorWalls,
  inferRoomType,
  pointInPolygon,
} from "../../shared/roomAutoFurnish.js";

test("autoFurnishRoomPolygon places non-overlapping 3D furniture strictly inside L-shaped suites", () => {
  const lSuite = [
    { x: 0, y: 0 },
    { x: 8, y: 0 },
    { x: 8, y: 3.6 },
    { x: 4.4, y: 3.6 },
    { x: 4.4, y: 7.2 },
    { x: 0, y: 7.2 },
  ];
  const walls = lSuite.map((_, i) => ({
    fromIndex: i,
    toIndex: (i + 1) % lSuite.length,
    type: i === 0 ? "balcony side" : i === 2 ? "door" : "plain",
  }));

  const amenities = autoFurnishRoomPolygon({
    points: lSuite,
    walls,
    kind: "room",
    name: "Executive Suite 401",
  });

  assert.ok(amenities.length >= 6);
  assert.ok(amenities.some((a) => a.type === "bed"));
  assert.ok(amenities.some((a) => a.type === "washroom unit"));
  for (let i = 0; i < amenities.length; i += 1) {
    assert.equal(pointInPolygon(amenities[i], lSuite), true, `${amenities[i].type} must remain inside concave L-shape`);
    for (let j = i + 1; j < amenities.length; j += 1) {
      assert.ok(
        Math.hypot(amenities[i].x - amenities[j].x, amenities[i].y - amenities[j].y) >= 0.5,
        `${amenities[i].type} and ${amenities[j].type} must stay >= 0.5m apart`,
      );
    }
  }
});

test("classifyFloorWalls detects exterior windows/balconies and corridor-adjacent doors", () => {
  const floorRegions = classifyFloorWalls([
    {
      tempId: "r1",
      name: "Suite 201",
      kind: "room",
      roomType: "suite",
      points: [{ x: 0, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 4.5 }, { x: 0, y: 4.5 }],
      walls: [],
    },
    {
      tempId: "c1",
      name: "Corridor",
      kind: "corridor",
      roomType: "corridor",
      points: [{ x: 0, y: 4.8 }, { x: 6, y: 4.8 }, { x: 6, y: 6.8 }, { x: 0, y: 6.8 }],
      walls: [],
    },
  ]);

  const suite = floorRegions.find((r) => r.tempId === "r1");
  assert.equal(suite.walls[2].type, "door", "Wall touching corridor receives a door");
  assert.equal(suite.walls[0].type, "balcony side", "Exterior top wall on wide suite gets balcony side");
  assert.equal(inferRoomType({ name: "Reception", kind: "room", areaSqM: 35 }), "common");
});
