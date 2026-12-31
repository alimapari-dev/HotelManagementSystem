import * as T from "three";
import { lotus } from "./atelier.js";

// A pair of contemporary water monuments frame the hotel arrival axis.
// Material batches keep the detailed fountains light to draw.
export function arrivalMonuments(kit) {
  const root = new T.Group();
  root.name = "Arrival fountain court";
  const cylinder = new T.CylinderGeometry(0.5, 0.5, 1, 56);
  const haloOuter = new T.TorusGeometry(2.55, 0.046, 10, 72);
  const haloInner = new T.TorusGeometry(2.29, 0.022, 8, 72);
  const finialGeometry = new T.OctahedronGeometry(0.13, 1);
  const beaconGeometry = new T.SphereGeometry(0.066, 10, 8);
  kit.owned.push(cylinder, haloOuter, haloInner, finialGeometry, beaconGeometry);

  const transforms = new Map();
  const helper = new T.Object3D();
  function disc(material, x, y, z, diameter, height) {
    helper.position.set(x, y, z);
    helper.scale.set(diameter, height, diameter);
    helper.rotation.set(0, 0, 0);
    helper.updateMatrix();
    if (!transforms.has(material)) transforms.set(material, []);
    transforms.get(material).push(helper.matrix.clone());
  }

  function fountain(x, side) {
    const z = 28;
    // Low, wide dark-granite pool with a satin-bronze overflow rim.
    disc("slate", x, 0.15, z, 6.2, 0.3);
    disc("metal", x, 0.315, z, 6.22, 0.07);
    disc("water", x, 0.36, z, 5.94, 0.04);

    // A raised cascade ring gives the bowl a broad, visible silhouette.
    disc("sandstone", x, 0.55, z, 4.82, 0.34);
    disc("darkBronze", x, 0.73, z, 4.9, 0.07);
    disc("water", x, 0.775, z, 4.54, 0.04);

    // The centre pedestal carries a scaled copy of the lobby's signature
    // jade artwork, tying the exterior sculpture to the interior arrival.
    disc("slate", x, 1.01, z, 2.58, 0.46);
    disc("metal", x, 1.285, z, 2.7, 0.09);
    disc("sandstone", x, 1.67, z, 1.86, 0.68);
    disc("bronze", x, 2.025, z, 2.02, 0.09);

    // Twelve low opal markers trace the outer bowl and pick out its bronze
    // waterline after sunset without putting light fittings in the drive.
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12;
      const px = x + 2.82 * Math.cos(angle);
      const pz = z + 2.82 * Math.sin(angle);
      disc("darkBronze", px, 0.425, pz, 0.2, 0.09);
      disc("lamp", px, 0.482, pz, 0.095, 0.036);
    }

    // Eight clear jets rise around the sculpture from finely machined nozzles.
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      const radius = 1.57;
      const height = i % 2 ? 1.4 : 1.72;
      const px = x + radius * Math.cos(angle);
      const pz = z + radius * Math.sin(angle);
      disc("metal", px, 0.86, pz, 0.22, 0.13);
      disc("clear", px, 0.88 + height / 2, pz, 0.12, height);
      disc("water", px, 0.88 + height / 2, pz, 0.045, height * 0.96);
    }

    const artwork = lotus(kit);
    artwork.name = `Jade and bronze lotus monument - ${side}`;
    artwork.position.set(x, 2.07, z);
    artwork.scale.setScalar(2.05);
    artwork.castShadow = true;
    artwork.receiveShadow = true;
    root.add(artwork);

    // A paired bronze aureole turns each lotus into a deliberate landmark.
    // The jade finial and four small opal pins repeat the lobby's materials.
    for (const [geometry, material, y, depth] of [
      [haloOuter, kit.m.darkBronze, 3.82, -0.34],
      [haloInner, kit.m.metal, 3.82, -0.27],
    ]) {
      const ring = new T.Mesh(geometry, material);
      ring.name = `Bronze aureole - ${side}`;
      ring.scale.y = 1.08;
      ring.position.set(x, y, z + depth);
      ring.castShadow = ring.receiveShadow = true;
      ring.layers.set(1);
      root.add(ring);
    }
    const finial = new T.Mesh(finialGeometry, kit.m.verdigris);
    finial.name = `Jade aureole finial - ${side}`;
    finial.position.set(x, 6.62, z - 0.31);
    finial.scale.set(0.82, 1.12, 0.7);
    finial.castShadow = true;
    finial.layers.set(1);
    root.add(finial);

    const beacons = new T.InstancedMesh(beaconGeometry, kit.m.metal, 4);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      helper.position.set(x + 2.55 * Math.cos(angle), 3.82 + 2.76 * Math.sin(angle), z - 0.39);
      helper.scale.setScalar(1);
      helper.rotation.set(0, 0, 0);
      helper.updateMatrix();
      beacons.setMatrixAt(i, helper.matrix);
    }
    beacons.name = `Aureole brass pins - ${side}`;
    beacons.layers.set(1);
    root.add(beacons);
  }

  fountain(-10.3, "left");
  fountain(10.3, "right");

  for (const [material, matrices] of transforms) {
    const batch = new T.InstancedMesh(cylinder, kit.m[material], matrices.length);
    batch.instanceMatrix.setUsage(T.StaticDrawUsage);
    matrices.forEach((matrix, i) => batch.setMatrixAt(i, matrix));
    batch.castShadow = material !== "clear";
    batch.receiveShadow = material !== "clear";
    batch.layers.set(1);
    root.add(batch);
  }
  return root;
}
