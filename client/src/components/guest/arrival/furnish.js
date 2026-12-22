import { suiteFinishes, bedWall } from "./suiteFinishes.js";
import { greenery, weave } from "./studio.js";
import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { compactSuite, entryWardrobe } from "./compactSuite.js";

// The folds widen toward the hem. A single shared strip per curtain gives a
// changing silhouette and real facing normals, even from an oblique view.
function drapery(kit, height) {
  const cloth = new T.PlaneGeometry(0.62, height - 0.1, 72, 10);
  const p = cloth.attributes.position;
  const fibers = [];
  for (let i = 0; i < p.count; i++) {
    const u = cloth.attributes.uv.getX(i), v = cloth.attributes.uv.getY(i);
    const t = u * 36 + 0.33 * Math.sin(u * 15 + v * 2);
    p.setX(i, p.getX(i) * (1.13 - 0.17 * v));
    p.setZ(i, (0.054 * Math.cos(t) + 0.009 * Math.cos(t * 2)) * (1.28 - 0.29 * v));
    p.setY(i, p.getY(i) + (1 - v) * 0.018 * Math.cos(t));
    const shade = 0.67 + 0.28 * Math.cos(t);
    fibers.push(shade, shade, shade);
  }
  cloth.setAttribute("color", new T.Float32BufferAttribute(fibers, 3));
  cloth.computeVertexNormals();
  kit.owned.push(cloth);
  const fabric = kit.material("drape", {
    color: 0xbcae9d, emissive: 0x433728, vertexColors: true,
    roughness: 0.94, side: T.DoubleSide, bumpMap: kit.m.sand.bumpMap, bumpScale: 0.004,
  });
  return (layer, edge, side) => {
    const { x, z, angle, length } = edge;
    const u = side * (length / 2 - 0.34);
    const mesh = new T.Mesh(cloth, fabric);
    mesh.position.set(x + u * Math.cos(angle) + 0.258 * Math.sin(angle), height / 2,
      z - u * Math.sin(angle) + 0.258 * Math.cos(angle));
    mesh.rotation.y = angle;
    layer.root.add(mesh);
  };
}

function vanity(kit, g, x, z) {
  const { box, round, cyl } = g;
  box("onyx", x, 0.84, z, 1.1, 0.085, 0.63);
  box("metal", x, 0.796, z, 1.105, 0.018, 0.635);
  round("ivory", x, 0.899, z - 0.015, 0.58, 0.078, 0.39);
  round("fog", x, 0.934, z - 0.015, 0.49, 0.012, 0.32);
  cyl("metal", x, 0.942, z, 0.052, 0.004, 0.052);
  cyl("metal", x, 1.012, z + 0.21, 0.038, 0.27, 0.038);
  round("metal", x, 1.141, z + 0.136, 0.039, 0.036, 0.19);
  for (const sign of [-1, 1]) {
    cyl("metal", x + sign * 0.124, 0.927, z + 0.21, 0.054, 0.09, 0.054);
    round("metal", x + sign * 0.154, 0.964, z + 0.21, 0.093, 0.018, 0.023);
    const offset = x + sign * 0.403;
    cyl("sea", offset, 0.974, z + 0.062, 0.084, 0.182, 0.084);
    cyl("linen", offset, 0.983, z + 0.062, 0.086, 0.074, 0.086);
    cyl("metal", offset, 1.083, z + 0.062, 0.046, 0.042, 0.046);
  }
  box("glow", x, 1.707, z + 0.267, 1.038, 1.099, 0.054);
  box("metal", x, 1.707, z + 0.215, 0.987, 1.044, 0.055);
  // The mirror faces the towel niche. A separate layer prevents mirror
  // recursion and lets us skip the extra view entirely in the cutaway.
  const surface = new T.PlaneGeometry(0.962, 1.02);
  const mirror = new Reflector(surface, {
    textureWidth: 384, textureHeight: 384, multisample: 0, color: 0x909190, clipBias: 0.002,
  });
  mirror.position.set(x, 1.707, z + 0.181);
  mirror.rotation.y = Math.PI;
  mirror.layers.set(1);
  kit.owned.push(surface, mirror);
  g.root.add(mirror);
  return mirror;
}

// Each fixed furnishing scheme belongs to a measured plan. Editor layouts
// share the fabrics, light and window treatment without moving the inventory.
export function furnish(kit, plan, chair) {
  const { left: L, back: B, width: W, depth: D, height: H, key } = plan;
  const g = kit.group(),
    cap = kit.group(),
    roof = kit.group(),
    outdoors = kit.group();
  const { box, round, cyl, panel, foot } = g;
  const mirrors = [];
  kit.m.city.transparent = true;
  kit.m.city.depthWrite = false;
  // As the camera lifts the distant panorama gives way to a view fixed
  // to the glazing. Each pane retracts with its own wall on orbit.
  kit.material("vista", {
    map: kit.m.city.map, color: 0xcbdff4, transparent: true, opacity: 0, depthWrite: false,
    side: T.DoubleSide, forceSinglePass: true, fog: false, toneMapped: false,
  }, true);
  kit.m.clear.opacity = 0.1;
  kit.m.clear.roughness = 0.27;
  kit.m.clear.forceSinglePass = true;
  kit.m.clay.bumpMap = kit.m.sand.bumpMap = weave(kit);
  kit.m.clay.bumpScale = kit.m.sand.bumpScale = 0.008;
  kit.m.cream.map = kit.m.sand.bumpMap;
  kit.m.stone.map = kit.atlas("calacatta");
  kit.m.stone.color.setHex(0xe2d8cb);
  kit.m.linen.bumpMap = kit.m.sand.bumpMap;
  kit.m.linen.bumpScale = 0.006;
  kit.m.ochre.bumpMap = kit.m.linen.bumpMap;
  kit.m.ochre.bumpScale = .004;
  kit.m.sea.roughness = 0.23;
  kit.m.sea.metalness = 0.23;
  kit.m.cream.color.setHex(0xfff6ee);
  kit.m.shade.color.setRGB(2.1, 1.28, 0.58);
  suiteFinishes(kit);
  const compact = key === "compact";
  const suite = key === "suite", twin = key === "twin";
  const twinBeds = key === "twin" || plan.items.filter(item => item.type === "bed").length > 1;
  const curtain = drapery(kit, H);
  const perimeter = [];
  for (const edge of plan.edges) {
    const { x, z, angle, length, type, entry } = edge;
    if (entry && length < 1.3) continue;
    const layer = kit.group();
    function span(id, u, y, w, h, d, v = 0) {
      layer.box(
        id,
        x + u * Math.cos(angle) + v * Math.sin(angle),
        y,
        z - u * Math.sin(angle) + v * Math.cos(angle),
        w,
        h,
        d,
        angle,
      );
    }
    if (type === "partition") {
      // Pocket door opening, visible from the entry and the washroom.
      span("cream", -.97, H/2, 3.46, H, .13);
      span("cream", 2.25, H/2, .90, H, .13);
      span("cream", 1.28, 2.67, 1.04, .66, .13);
      for (const u of [1.80, .76]) span("brushed",u,1.17,.042,2.34,.172);
      span("oak",1.28,2.34,1.13,.067,.165);
      span("oak", -.63, 1.46, 2.51, 2.75, .05, .084);
      for (let i = -9; i <= 9; i++) span("teak", -.63+i*.132, 1.46, .071, 2.73, .036, .12);
    } else if (entry) {
      for (const s of [-1, 1]) span("cream", (s * (length + 1.24)) / 4, H / 2, (length - 1.24) / 2, H, 0.12);
    } else if (type === "window") {
      layer.panel("vista", x - .045 * Math.sin(angle), H / 2, z - .045 * Math.cos(angle),
        length - .03, H - .08, angle);
      span("clear", 0, H * 0.5, length, H, 0.05);
      span("bronze", 0, 0.12, length, 0.24, 0.16);
      span("oak", 0, H - 0.18, length, 0.36, 0.19);
      const panes = Math.ceil(length / 2.3);
      for (let i = 0; i <= panes; i++) span("iron", length * (i / panes - 0.5), H / 2, 0.045, H, 0.09);
      if (length > 1.4) {
        for (const side of [-1, 1]) curtain(layer, edge, side);
        span("metal", 0, H - 0.27, length, 0.026, 0.025, 0.115);
        span("onyx", 0, 0.24, length - 1.24, 0.032, 0.29);
      }
    } else {
      span("cream", 0, H / 2, length + 0.025, H, 0.115);
      span("oak", 0, 0.066, length, 0.132, 0.135);
      span("oak", 0, H - 0.016, length, 0.047, 0.144);
      if (key && length > 3.5 && Math.abs(Math.sin(angle)) > 0.95) {
        const inward = x < plan.cx ? 1 : -1;
        const side = inward * Math.sign(Math.sin(angle));
        span("metal", 0, H - 0.17, length, 0.034, 0.143);
        span("bronze", 0, 0.25, length, 0.012, 0.14);
        const u = (B + (compact ? 2.19 : 2.13) - z) / -Math.sin(angle);
        const byBed = (key === "twin") === (x > plan.cx);
        if (byBed && compact) {
          bedWall(kit, layer, edge, u, side, span);
          entryWardrobe(layer);
        } else if (byBed) {
          span("oak", u, 2.03, 2.52, 0.89, 0.054, side * 0.088);
          span("metal", u, 2.03, 2.44, 0.82, 0.033, side * 0.123);
          span("mural", u, 2.03, 2.39, 0.77, 0.02, side * 0.146);
          for (const offset of [-0.78, 0.78]) {
            span("metal", u + offset, 2.03, 0.014, 0.78, 0.025, side * 0.154);
            span("metal", u + offset, 2.536, 0.59, 0.032, 0.14, side * 0.118);
            span("shade", u + offset, 2.516, 0.56, 0.019, 0.034, side * 0.166);
          }
        } else {
          span("oak", u, 1.46, 2.79, 2.73, 0.05, side * 0.084);
          for (let i = -8; i <= 8; i++)
            span("bronze", u + i * 0.16, 1.46, 0.02, 2.73, 0.046, side * 0.12);
          span("metal", u, 2.81, 2.81, 0.03, 0.09, side * 0.12);
        }
      }
    }
    perimeter.push({ layer: layer.finish(), x: x - plan.cx, z: z - plan.cz, type });
  }
  for (const edge of plan.edges) {
    box("coffee", edge.x, -0.134, edge.z, edge.length + 0.042, 0.26, 0.13, edge.angle);
    box("metal", edge.x, -0.063, edge.z, edge.length + 0.045, 0.018, 0.143, edge.angle);
  }
  foot(plan.cx, plan.cz, W * 1.75, plan.depth * 1.62, -0.28);
  for (const item of plan.items) {
    const { x, z, ry, type } = item;
    if (type === "bed") {
      const w = twinBeds ? 1.15 : 2.06;
      foot(x, z, w * 1.65, 3.66);
      if (!key || compact) continue;
      box("oak", x - Math.sin(ry) * 1.021, 0.75, z - Math.cos(ry) * 1.021, w + 0.55, 1.47, 0.09, ry);
      for (const s of [-1, 1]) {
        const tx = x - Math.sin(ry) * 0.72,
          tz = z + s * (w * 0.5 + 0.17);
        box("oak", tx, 0.48, tz, 0.52, 0.13, 0.42);
        round("metal", tx, 0.561, tz, 0.212, 0.031, 0.212);
        cyl("sea", tx, 0.69, tz, 0.144, 0.226, 0.144);
        for (const y of [0.594, 0.789]) cyl("metal", tx, y, tz, 0.151, 0.012, 0.151);
        cyl("bronze", tx, 0.89, tz, 0.04, 0.54, 0.04);
        cyl("shade", tx, 1.13, tz, 0.31, 0.26, 0.31);
        for (const y of [1, 1.26]) cyl("metal", tx, y, tz, 0.315, 0.012, 0.315);
        foot(tx, tz, 0.78, 0.76);
        panel("light", tx, 1.14, tz, 0.95, 1.17, ry);
      }
    }
    if (type === "washroom unit" && key && !compact) mirrors.push(vanity(kit, g, x, z));
    if (type === "wardrobe" || type === "minibar") foot(x, z, 1.46, 1.71);
    if (key && type === "minibar") {
      box("onyx", x, 0.84, z, 0.5, 0.05, 0.94);
      box("metal", x, 0.877, z, 0.29, 0.028, 0.44);
      for (const s of [-1, 1]) {
        cyl("ivory", x, 0.97, z + 0.096 * s, 0.103, 0.164, 0.103);
        cyl("coffee", x, 1.053, z + 0.096 * s, 0.084, 0.006, 0.084);
      }
    }
    if (key && type === "TV") {
      const direction = Math.sin(ry);
      const front = x + direction * 0.22;
      // Keep the display and the console separate so light can pass
      // behind the bezel. The existing room marker stays on the TV.
      box("oak", x + direction * 0.24, 0.21, z, 0.53, 0.39, 1.96);
      box("onyx", x + direction * 0.25, 0.426, z, 0.56, 0.044, 1.98);
      for (const d of [-0.659, 0, 0.659]) {
        box("teak", x + direction * 0.517, 0.23, z + d, 0.029, 0.335, 0.643);
        box("metal", x + direction * 0.542, 0.324, z + d, 0.023, 0.018, 0.241);
      }
      round("iron", x + direction * 0.14, 1.39, z, 0.13, 0.3, 0.48);
      round("black", front, 1.39, z, 0.068, 0.829, 1.45);
      if (!kit.m.display) kit.material("display", { map: kit.m.city.map, color: 0x53767b }, true);
      panel("display", front + direction * 0.035, 1.39, z, 1.4, 0.787, ry);
      g.print("InnSight", front + direction * 0.04, 1.407, z, 1.04, 0.148, ry);
      g.print("M U M B A I", front + direction * 0.041, 1.305, z, 0.335, 0.04, ry);
      round("iron", x + direction * 0.34, 0.499, z, 0.106, 0.101, 0.77);
      round("black", x + direction * 0.415, 0.462, z - 0.415, 0.071, 0.027, 0.18, 0.24);
      const stack = z + (compact ? -.752 : .7);
      for (let i = 0; i < 3; i++) {
        const spine = x + direction * 0.316, y = 0.47 + i * 0.045;
        box(i === 1 ? "clay" : "sea", spine, y, stack, 0.21, 0.044, 0.31, i * 0.075);
        box("linen", spine + direction * 0.012, y, stack, 0.2, 0.033, 0.302, i * 0.075);
      }
    }
  }
  // A distant city layer through the glazing also serves saved non-demo rooms.
  outdoors.panel("city", plan.cx, 0.48, B - 10, 37, 20.8);
  if (key) {
    roof.box("cream", plan.cx, H + 0.03, plan.cz, W, 0.12, D);
    // A recessed light channel and narrow brass trim around the plaster
    // ceiling. The whole assembly leaves the frame together on the lift.
    roof.box("oak", plan.cx, H - 0.066, plan.cz, W - 0.32, 0.08, D - 0.32);
    roof.box("shade", plan.cx, H - 0.109, plan.cz, W - 0.43, 0.02, D - 0.43);
    roof.box("metal", plan.cx, H - 0.128, plan.cz, W - 0.59, 0.03, D - 0.59);
    roof.box("linen", plan.cx, H - 0.143, plan.cz, W - 0.64, 0.03, D - 0.64);
    for (const x of [L + 0.92, L + W - 0.92]) {
      for (const z of [B + 1.15, B + 3.35, B + D - 1.25]) {
        roof.cyl("metal", x, H - 0.164, z, 0.135, 0.016, 0.135);
        roof.cyl("iron", x, H - 0.173, z, 0.112, 0.012, 0.112);
        roof.cyl("shade", x, H - 0.182, z, 0.085, 0.012, 0.085);
        roof.panel("light", x, H - 0.188, z, 0.82, 0.82, 0, Math.PI / 2);
      }
    }
    // Put the skyline well beyond the glazing and a stand of palms closer
    // to the sill. Their relative motion supplies the view's depth.
    if (suite) outdoors.panel("city", L + 19, 0.48, plan.cz, 34, 19, -Math.PI / 2);
    for (let i = 0; i < 7; i++) {
      const height = 3.4 + Math.sin(i * 2.3) * 0.8;
      outdoors.panel(i % 3 ? "rain" : "palm", plan.cx + (i - 3) * 2.13,
        -1.58 + 0.2 * Math.cos(i), B - 3.7 - Math.sin(i), 4.4, height);
    }
    if (compact) compactSuite(kit, g, cap, roof, table);
  }
  if (key && !compact) {
    const bx = L + (suite ? 1.49 : twin ? 4.07 : 1.23),
      bz = B + (suite ? 5.29 : twin ? 5.23 : 6.17);
    const bw = suite ? 2.96 : twin ? 2.61 : 2.43,
      bd = suite ? 2.16 : twin ? 2.26 : 2.78;
    box("stone", bx, 0.022, bz, bw, 0.04, bd);
    cap.box("stone", bx, 1.21, bz - bd * 0.5, bw, 2.42, 0.1);
    cap.box("metal", bx, 2.42, bz - bd * 0.5, bw, 0.035, 0.11);
    // Recessed towel niche and rail on the wet side of the partition.
    const railZ = bz - bd * 0.5 + 0.085;
    cap.box("oak", bx, 1.47, railZ, 1.45, 0.81, 0.072);
    cap.box("onyx", bx, 1.47, railZ + 0.043, 1.36, 0.72, 0.022);
    cap.box("glow", bx, 1.805, railZ + 0.068, 1.32, 0.018, 0.051);
    cap.box("metal", bx, 1.63, railZ + 0.16, 1.09, 0.022, 0.022);
    for (const sign of [-1, 1]) {
      cap.box("metal", bx + sign * 0.53, 1.63, railZ + 0.105, 0.023, 0.023, 0.135);
      cap.round("linen", bx + sign * 0.22, 1.385, railZ + 0.16, 0.35, 0.53, 0.082);
      for (const y of [1.178, 1.197])
        cap.box("sea", bx + sign * 0.22, y, railZ + 0.203, 0.334, 0.009, 0.006);
    }
    const ac = plan.items.find((item) => item.type === "AC");
    if (ac) {
      roof.box("oak", plan.cx, 2.65, ac.z, W - 0.13, 0.59, 0.38);
      roof.box("metal", plan.cx, 2.35, ac.z, W - 0.13, 0.027, 0.39);
      roof.box("glow", plan.cx, 2.37, ac.z + 0.196, W - 0.2, 0.024, 0.012);
      roof.box("bronze", ac.x, 2.22, ac.z + 0.124, 1.06, 0.31, 0.024);
      for (let i = 0; i < 6; i++)
        roof.box("iron", ac.x, 2.11 + i * 0.041, ac.z + 0.14, 0.99, 0.019, 0.022);
    }
    cap.box("clear", bx + (twin ? -1 : 1) * bw * 0.5, 1.24, bz + 0.49, 0.088, 2.5, bd - 0.99);
    cap.box("bronze", bx + (twin ? -1 : 1) * bw * 0.5, 1.24, bz - bd * 0.5 + 1, 0.06, 2.48, 0.06);
    const tx = bx + (twin ? -0.63 : 0.6);
    round("ivory", tx, 0.33, bz, 0.91, 0.59, 1.65);
    round("fog", tx, 0.611, bz, 0.71, 0.065, 1.41);
    cyl("metal", tx + 0.24, 0.74, bz - 0.69, 0.061, 0.37, 0.061);
    box("metal", tx + 0.18, 0.916, bz - 0.69, 0.17, 0.035, 0.055);
    box("rug", L + (twin ? 3.55 : 1.85), 0.015, B + (suite ? 2.05 : 2.35), 3.2, 0.024, suite ? 3.3 : 3.6);
    const seatX = L + (twin ? 1.12 : suite ? 3.37 : 3.84);
    armchair(g, chair, seatX, B + 0.93, twin ? 0.54 : -0.54);
    table(g, seatX - 0.85, B + 1.08, 0.56);
    // Open pocket guide beside the vase, with a brass bookmark.
    const bookX = seatX - 0.85, bookZ = B + 1.226;
    box("coffee", bookX, 0.553, bookZ, 0.244, 0.014, 0.137, -0.18);
    for (const side of [-1, 1])
      box("ivory", bookX + side * 0.058, 0.568, bookZ + side * 0.011, 0.114, 0.018, 0.13, -0.18, 0, -side * 0.085);
    box("metal", bookX, 0.575, bookZ, 0.007, 0.01, 0.16, -0.18);
    if (suite) {
      box("oak", L + 4.64, 1.34, B + 1.38, 0.13, 2.68, 2.76);
      box("oak", L + 4.64, 1.34, B + 5.28, 0.13, 2.68, 2.48);
      box("mural", L + 4.71, 1.64, B + 1.38, 0.023, 1.58, 2.13);
      box("rug", L + 7.64, 0.012, B + 2.57, 4.12, 0.02, 3.87);
      const x = L + 8.98,
        z = B + 2.46;
      foot(x, z, 2.57, 4.25);
      round("sand", x, 0.28, z, 1, 0.48, 3.06);
      box("oak", x, .089, z, 1.015, .065, 3.06);
      box("metal", x, .126, z, 1.01, .009, 3.055);
      round("cream", x + 0.42, 0.65, z, 0.29, 0.95, 3.16);
      for (let i = -1; i <= 1; i++) {
        round("linen", x - 0.08, 0.56, z + i * 0.91, 0.79, 0.19, 0.87);
        // Tailored welt across the seat edge and individually tilted pillows.
        box("sand", x-.475, .571, z+i*.91, .01, .012, .816);
        round(i ? "clay" : "ochre", x + 0.16, 0.88, z + i * 0.91,
          0.28, 0.57, 0.66, i*.09, i*.085, -.24+i*.046);
      }
      for (let s of [-1, 1]) round("cream", x, 0.55, z + 1.46 * s, 1.07, 0.67, 0.22);
      armchair(g, chair, L + 6.12, B + 1.14, 0.76);
      armchair(g, chair, L + 6.12, B + 3.62, 2.25);
      table(g, L + 7.28, B + 2.43, 1.16);
      // Stacked books and a small tray along the near edge of the table.
      box("sea", L+7.15, .565, B+2.769, .25, .038, .168, -.22);
      box("ivory", L+7.15, .566, B+2.769, .251, .026, .169, -.22);
      box("coffee", L+7.168, .598, B+2.76, .216, .028, .151, -.08);
      box("metal", L+7.164, .613, B+2.76, .132, .002, .018, -.08);
      cyl("metal", L+7.571, .556, B+2.577, .235, .022, .235);
      cyl("ivory", L+7.571, .604, B+2.577, .103, .078, .103);
      cyl("coffee", L+7.571, .644, B+2.577, .087, .003, .087);
      greenery(g, L + 9.31, 0, B + 4.98, 1.51);
      round("oak", L + 8.12, 0.78, B + 6.39, 1.37, 0.1, 2.03);
      cyl("bronze", L + 8.12, 0.39, B + 6.39, 0.49, 0.81, 0.49);
      for (const s of [-1, 1])
        for (let i of [-1, 1]) {
          const dx = L + 8.12 + s * 0.88,
            dz = B + 6.39 + i * 0.53;
          round("clay", dx, 0.43, dz, 0.53, 0.16, 0.53);
          round("velvet", dx + s * 0.21, 0.62, dz, 0.11, 0.72, 0.54);
          for (const k of [-1, 1]) cyl("bronze", dx + k * 0.16, 0.22, dz, 0.05, 0.47, 0.075);
          const px = dx - s * .49;
          cyl("metal", px, .836, dz, .344, .014, .344);
          cyl("ivory", px, .85, dz, .31, .021, .31);
          box("linen", px, .87, dz, .168, .018, .071, s * .08);
          box("metal", px, .881, dz, .029, .008, .078, s * .08);
          for (const side of [-1,1])
            box("metal", px, .838, dz+side*.203, .202, .012, .016);
        }
    }
  }
  return { base: g.finish(), cut: cap.finish(), roof: roof.finish(), outside: outdoors.finish(), perimeter, mirrors };
}
function table(g, x, z, w) {
  g.foot(x, z, w * 1.65, w * 1.65);
  g.cyl("metal", x, 0.24, z, w * 0.48, 0.49, w * 0.48);
  g.cyl("travertine", x, 0.51, z, w, 0.068, w);
  g.cyl("metal", x, 0.555, z, 0.148, 0.018, 0.148);
  g.round("sea", x, 0.646, z, 0.135, 0.18, 0.135);
  g.cyl("metal", x, 0.74, z, 0.084, 0.023, 0.084);
  greenery(g, x, 0.74, z, 0.256);
  g.panel("orchid", x, 0.875, z, 0.32, 0.32, -0.19);
}
function armchair(g, chair, x, z, angle) {
  g.foot(x, z, 1.54, 1.52);
  const seat = chair.clone();
  seat.position.set(x, 0.015, z);
  seat.rotation.y = angle;
  seat.traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
  g.root.add(seat);
}
