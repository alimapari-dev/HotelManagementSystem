import test from "node:test";
import assert from "node:assert/strict";
import { groupBuildings, propertyAlerts, propertyLayout } from "../src/utils/propertyLayout.js";
import { homeCamera, pickRoom, projectView, roomAnchor } from "../src/utils/mapCamera.js";
import { buildMesh } from "../src/components/glassGPU.js";
import { hotelLayout } from "../src/utils/floorLayout.js";

const buildings = ["main","west","empty"].map(_id=>({_id,name:_id}));
const rooms = [1,1,0,4,-1].map((floor,i)=>({
  _id:String(i), name:"101", floor, buildingId:i ? "west" : undefined,
  points:[{x:0,y:0},{x:4,y:0},{x:4,y:3},{x:0,y:3}],
}));
const groups = groupBuildings(buildings,rooms);
const towers = propertyLayout(groups);
const west = propertyLayout(groups,groups[1]);

test("matching room names and floor numbers stay in their own building, even for legacy data",()=>{
  assert.deepEqual(groups[0].rooms,[rooms[0]]);
  assert.deepEqual(groups[1].floors.map(f=>f.floor),[-1,0,1,4]);
  assert.equal(propertyLayout(groups,groups[2]),null);
  const floor = hotelLayout(groups[1].rooms,[-1,0,1,4],1,true,false);
  assert.deepEqual(floor.rooms.map(r=>r._id),["1"]);
  assert.equal(propertyLayout(groupBuildings(buildings.slice(0,1),[])).rooms.length,1);
});

test("live markers aggregate up the correct floor and tower, and clear after resolution",()=>{
  const alerts = new Map([["1",[{},{}]],["2",[{}]]]);
  const blocks = propertyAlerts(towers,alerts);
  assert.equal(blocks.get("west").length,3);
  assert.equal(blocks.get("main").length,0);
  assert.equal(propertyAlerts(west,alerts).get("floor:1").length,2);
  alerts.delete("1");
  assert.equal(propertyAlerts(west,alerts).get("floor:1").length,0);
  assert.equal(propertyAlerts(towers,alerts).get("west").length,1);
});

test("3D tower and floor roofs can be picked and generate finite geometry",()=>{
  for(const layout of [towers,west]){
    const view = projectView(layout,960,520,homeCamera(layout,false),false);
    for(const block of layout.rooms) {
      const anchor = roomAnchor(block);
      for (const height of [block.displayHeight,block.displayHeight*.32]) {
        const point = view.screen(anchor,block.elevation+height);
        assert.equal(pickRoom(layout.rooms,view,...point,false), block._id);
      }
    }
    const mesh = buildMesh(layout,null,new Map([[layout.rooms[0]._id,[{}]]]));
    assert.ok(mesh.vertices.every(Number.isFinite));
    assert.equal(mesh.vertices.length,(mesh.solidCount+mesh.glassCount)*9);
    assert.ok(mesh.solidCount > 0);
  }
});

test("5-floor Main & Skyline Tower and 3-floor North Garden 3D buildings generate valid finite meshes", () => {
  const demoBuildings = [
    { _id: "main", name: "Main Building (Heritage Wing)" },
    { _id: "north", name: "North Garden Wing" },
    { _id: "tower", name: "Skyline Tower" },
  ];
  const makeRooms = (buildingId, floorCount) =>
    Array.from({ length: floorCount }, (_, i) => ({
      _id: `${buildingId}-${i + 1}`,
      name: `${buildingId}-${i + 1}01`,
      floor: i + 1,
      buildingId,
      points: [{ x: 0, y: 0 }, { x: 5.5, y: 0 }, { x: 5.5, y: 4.4 }, { x: 0, y: 4.4 }],
    }));
  const demoRooms = [...makeRooms("main", 5), ...makeRooms("north", 3), ...makeRooms("tower", 5)];
  const demoGroups = groupBuildings(demoBuildings, demoRooms);
  const overview = propertyLayout(demoGroups);
  assert.deepEqual(
    overview.rooms.map((b) => [b._id, b.stories]),
    [["main", 5], ["north", 3], ["tower", 5]],
  );
  const overviewMesh = buildMesh(overview, null, new Map());
  assert.ok(overviewMesh.vertices.every(Number.isFinite));
  assert.equal(overviewMesh.vertices.length, (overviewMesh.solidCount + overviewMesh.glassCount) * 9);
  for (const g of demoGroups) {
    const stacked = propertyLayout(demoGroups, g);
    assert.equal(stacked.rooms.length, g._id === "north" ? 3 : 5);
    const stackedMesh = buildMesh(stacked, null, new Map());
    assert.ok(stackedMesh.vertices.every(Number.isFinite));
  }
});
