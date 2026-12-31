import { parkland } from "./park.js";
import { plantCrowns } from "./canopy.js";
import { hotel, site } from "./hotel.js";
import { courtFinishes } from "./courtMaterials.js";
import { porteCochere, approachGarden } from "./forecourt.js";
import { arrivalMonuments } from "./monuments.js";

export function arrivalCourt(studio, lantern, oasis) {
  const treetops = studio.atlas("treetops");
  treetops.anisotropy = 2;
  const dusk = courtFinishes(studio, treetops);
  const g = studio.group();
  const portico = studio.group();
  const woods = parkland(studio);
  const trees = studio.group();
  const court = studio.group();
  const wings = studio.group();
  hotel(g, portico, trees, court, wings);
  const rear = wings.finish();
  g.root.add(rear);
  const deck = oasis.clone();
  deck.position.fromArray(site.pool);
  deck.traverse((mesh) => {
    if (!mesh.isMesh) return;
    mesh.layers.set(1);
    mesh.castShadow = mesh.receiveShadow = true;
    if (mesh.material.name === "Lagoon tile") mesh.material = studio.m.water;
  });
  // The raised water garden occupies the same depth as the ground-floor
  // lobby. Cull it as a unit once the front wing hides it from the lens.
  const upper = court.finish();
  upper.add(deck, trees.finish());
  g.root.add(upper);
  portico.box("drive", 0, -0.104, 21, 78, 0.2, 46);
  const lanterns = porteCochere(portico, lantern, studio.owned);
  const garden = studio.group();
  approachGarden(garden);
  const planting = garden.finish();
  planting.add(arrivalMonuments(studio));
  plantCrowns(studio, woods, planting, upper);
  const slides = [-1, 1].map((side) => {
    const leaf = studio.group();
    leaf.panel("foyerGlass", 0, 1.79, 0.1, 2, 3.58);
    for (let i of [-1, 1]) {
      leaf.box("metal", i * 0.966, 1.79, 0.08, 0.065, 3.58, 0.1);
      leaf.box("metal", 0, 1.79 + i * 1.73, 0.08, 2, 0.115, 0.1);
    }
    leaf.cyl("metal", -side * 0.74, 1.34, 0.19, 0.06, 1.4, 0.06);
    return leaf.finish();
  });
  // The polished drive can only see the portico and the lowest tiers.
  // Skip the upper wings and the distant grounds in its reflected camera.
  const facade = g.finish();
  facade.traverse((obj) => {
    if (obj.isMesh) obj.layers.set(1);
  });
  return {
    woods,
    rear,
    lanterns,
    upper,
    facade,
    portico: portico.finish(),
    garden: planting,
    slides,
    dusk,
  };
}
