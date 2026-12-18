// Offline geometry pass for bake-suite.py. Run the same furniture builders
// as the guest view without requiring a browser, real textures, or a GPU.
import { writeFileSync } from "node:fs";
import * as T from "three";
import { studio } from "../../src/components/guest/arrival/studio.js";
import { furnish } from "../../src/components/guest/arrival/furnish.js";
import { washroom } from "../../src/components/guest/arrival/washroom.js";
import { preparePlan } from "../../src/components/guest/arrival/plan.js";

const context = new Proxy({}, {
  get(_, name) {
    if (name === "getImageData") return () => ({ data: [] });
    return () => context;
  },
});
globalThis.document = { createElement: () => ({ getContext: () => context }) };
const textures = new Proxy({}, { get: () => new T.Texture() });
const kit = studio(textures);
const room = preparePlan({
  points: [{ x: 1, y: 1 }, { x: 6.5, y: 1 }, { x: 6.5, y: 5 }, { x: 1, y: 5 }],
  walls: ["window", "balcony side", "door", "washroom side"].map((type, i) =>
    ({ type, fromIndex: i, toIndex: (i + 1) % 4 })),
  amenities: [
    ["bed", 2.7, 2.5], ["AC", 3.8, 1.4], ["TV", 5.4, 2.5, 90],
    ["WiFi router", 4.6, 4.2], ["socket", 1.8, 4.2], ["washroom unit", 1.8, 1.8],
  ].map(([type, x, y, rotation = 0]) => ({ type, x, y, rotation })),
});
if (!room.ensuite) throw new Error("The suite template changed. Update the baking input.");
const suite = furnish(kit, room.bedroom);
const bath = washroom(kit);
const floor = new T.Mesh(new T.BoxGeometry(5.5, .14, 5.4));
floor.position.set(0, -.07, -2.7);
const door = new T.Mesh(new T.BoxGeometry(1.24, 2.4, .08));
door.position.set(0, 1.2, 0);
const vertices = [], point = new T.Vector3(), matrix = new T.Matrix4();
for (const group of [floor, door, suite.base, suite.cut, suite.roof, ...suite.perimeter.map(e => e.layer),
  bath.base, bath.roof, bath.screen, ...bath.walls]) {
  group.updateMatrixWorld(true);
  group.traverse(mesh => {
    if (!mesh.isMesh || mesh.material.transparent || mesh.material.alphaTest || mesh.isReflector) return;
    const { index, attributes: { position } } = mesh.geometry;
    for (let i = 0; i < (mesh.isInstancedMesh ? mesh.count : 1); i++) {
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(i, matrix);
        matrix.premultiply(mesh.matrixWorld);
      } else matrix.copy(mesh.matrixWorld);
      for (let j = 0; j < (index ? index.count : position.count); j++) {
        point.fromBufferAttribute(position, index ? index.getX(j) : j).applyMatrix4(matrix);
        vertices.push(point.x, point.y, point.z);
      }
    }
  });
}
writeFileSync(process.argv[2], new Float32Array(vertices));
console.log(vertices.length / 9, "suite triangles");
kit.dispose();
