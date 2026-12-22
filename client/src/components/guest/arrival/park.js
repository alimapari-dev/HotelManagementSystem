import * as T from "three";
import { bearing, streetPoint } from "./avenue.js";
import { cityTraffic } from "./traffic.js";
import { greenery } from "./studio.js";

// Only the distant horizon is photographic. Nearby flats use a facade atlas
// sized by floor count, so balconies and roof parapets move in perspective.
function masonry(studio) {
  const material = new T.ShaderMaterial({
    uniforms: {
      walls: { value: studio.atlas("flats") },
      services: { value: studio.atlas("roofscape") },
    },
    vertexShader: `
      varying vec3 point, n;
      varying vec2 face;
      varying float hue, haze;
      void main() {
        vec4 p=instanceMatrix*vec4(position,1.);
        point=p.xyz;
        n=normalize(mat3(instanceMatrix)*normal);
        vec3 scale=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
        vec2 span=normal.y>.5 ? scale.xz : vec2(abs(normal.x)>.5 ? scale.z : scale.x,scale.y);
        face=uv * span;
        hue=fract(sin(dot(instanceMatrix[3].xz, vec2(1.173,4.47)))*312.4);
        haze=smoothstep(80.,490.,length(cameraPosition-p.xyz));
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      varying vec3 point, n;
      varying vec2 face;
      varying float hue, haze;
      uniform sampler2D walls, services;
      void main() {
        vec3 tint=mix(vec3(.89,.80,.65),vec3(.72,.93,1.2),hue);
        vec3 paint;
        if(n.y>.6) paint=texture2D(services,face/21.+hue*.34).rgb*(.69+.66*hue);
        else {
          // Match the seven storeys of the atlas to the projecting balconies.
          vec2 bay=face/vec2(25.,21.7)+vec2(hue,0.);
          paint=tint*texture2D(walls,bay,-.35).rgb;
          float shade=1.-smoothstep(.0,.23,1.-fract(face.y/3.1));
          float flank=step(.52,abs(n.x));
          paint*=1.-shade*.39-flank*.09;
        }
        float sun=max(0.,dot(n,normalize(vec3(-.91,.79,.38))));
        vec3 light=vec3(.26,.294,.38)+sun*vec3(1.19,.96,.69);
        paint*=light*(.38+.62*smoothstep(6.,22.,point.y));
        // Warm haze toward the sun, cooler in the shadow of the city.
        vec3 air=mix(vec3(.43,.51,.63),vec3(.79,.63,.47),smoothstep(0.,204.,-point.x));
        paint=mix(paint,air,haze*.21);
        gl_FragColor=vec4(paint,1.);
        #include <colorspace_fragment>
      }`,
    toneMapped: false,
  });
  studio.m.flats = material;
  material.uniforms.walls.value.anisotropy = 4;
  material.uniforms.services.value.anisotropy = 2;
}

function neighbourhood(studio, trees) {
  masonry(studio);
  const { box, foot } = trees;
  let seed = 781;
  const roll = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const block = (x, z, w, d, h, a) => {
    const c = Math.cos(a),
      s = Math.sin(a);
    function part(id, u, v, y, width, depth, height) {
      box(id, x + u * c + v * s, y, z - u * s + v * c, width, height, depth, a);
    }
    part("flats", 0, 0, h / 2, w, d, h);
    if (h > 12) {
      const span = w * (0.24 + roll() * 0.42);
      part("flats", 0.17 * w, d * 0.5, h * 0.48, span, 4, h * 0.96);
      part("parapet", 0.17 * w, d * 0.5, h * 0.96, span + 0.2, 4.4, 0.28);
      part("street", w * (roll() - 0.5) * 0.45, 0, h + 1, w * 0.28, d * 0.52, 2.1);
      part("parapet", 0, 0, h + 0.02, w * 0.17, d * 0.79, 0.056);
      for (const sign of [-1, 1]) {
        part("parapet", 0, sign * d * 0.5, h, w + 0.2, 0.24, 0.51);
        part("parapet", sign * w * 0.5, 0, h, 0.24, d, 0.51);
      }
      for (let i = 0; i < 2; i++) part("slate", w * 0.32, d * (i - 0.5) * 0.17, h + 0.58, 1.8, 1.52, 1.19);
      if (Math.abs(x) < 185 && z > -225) {
        // Offset the stair tower, working balconies, service risers and
        // rooftop storage on each block. Keep the distant skyline cheaper.
        const hand = Math.sin(x * 3 + z) < 0 ? -1 : 1;
        const balcony = span * .85;
        for (let y = 6.2; y < h * .96 - 1.9; y += 3.1) {
          part("parapet", .17 * w, d * .5 + 2.52, y, balcony, 1.24, .185);
          part("street", .17 * w, d * .5 + 3.05, y + .53, balcony, .15, .91);
          part("parapet", .17 * w, d * .5 + 3.05, y + 1.03, balcony, .21, .096);
          if (Math.cos(x+y) < -.2)
            part("parapet", -w * .315, d * .5 + .37, y + .62, 1.25, .8, .78);
        }
        part("street", hand * (w / 2 + .083), d * .28, h * .49, .19, .49, h * .98);
        const u = -.32 * w, v = .21 * hand * d;
        const tx = x + u*c + v*s, tz = z - u*s + v*c;
        part("street", u, v, h + .23, 2.48, 2.48, .49);
        trees.cyl("slate", tx, h + 1.29, tz, 1.92, 1.67, 1.92);
        trees.cyl("street", tx, h + 2.16, tz, 1.99, .13, 1.99);
        if (Math.cos(z) < .2) {
          part("slate", u + 1.3, v, h + 2.44, .095, .095, 4.89);
          part("slate", u + 1.3, v, h + 4.22, 1.54, .079, .11);
        }
      }
    }
    foot(x + h * 0.42, z - h * 0.2, w * 1.85 + h, d * 1.8, 0.19);
  };
  // Near the field, small residential compounds on the east and more
  // widely separated mid-rises on the other side of Pipeline Road.
  for (const s of [-1, 1]) {
    for (let j = 0; j < 9; j++) {
      const z = 52 - j * 34;
      for (let k = 0; k < 6; k++) {
        if (k === 0 && s > 0 && z > -48) continue;
        const x = s * (116 + k * 38 + roll() * 11);
        const h = (3 + Math.floor(roll() * (k > 1 ? 8 : 5))) * 3.1;
        const depth = 14 + roll() * 11,
          width = 15 + roll() * 13;
        const angle = s * (0.23 + Math.floor(k / 2) * 0.29) + roll() * 0.36 - 0.18;
        block(x, z + roll() * 8, width, depth, h, angle);
        if (roll() > 0.46) block(x + s * 13, z - 9, 10, 12, 8 + roll() * 9, angle);
      }
    }
    for (let i = 0; i < 120; i++) {
      const x = s * (81 + roll() * 166),
        z = 46 - roll() * 269;
      if (x > 0 && x < 139 && z > -42) continue;
      greenery(trees, x, 0, z, 9 + roll() * 12, i);
    }
  }
  // Lower and denser roofscape behind the north garden, interrupted by
  // larger blocks. Keep a leafy setback immediately behind the residences.
  for (let j = 0; j < 5; j++) {
    for (let i = -4; i <= 4; i++) {
      const x = i * 22 + roll() * 6;
      const z = -182 - j * 29 + roll() * 8;
      block(
        x,
        z,
        14 + 7 * roll(),
        12 + 7 * roll(),
        (j > 1 ? 10 : 6) + roll() * (j > 1 ? 24 : 11),
        0.15 + Math.sin(i + j) * 0.55,
      );
    }
  }
  for (let i = 0; i < 135; i++)
    greenery(trees, (roll() - 0.5) * 202, 0, -138 - roll() * 40, 10 + roll() * 8, i);
  // A high-frequency canopy beneath the taller trees, restricted to the
  // outer blocks so it never covers the courtyard, drive or swimming pool.
  studio.material("treeCover", { map: studio.atlas("treetops", 4), color: 0xaaaabe });
  for (const s of [-1, 1]) {
    trees.panel("treeCover", s * 211, 6.7, -144, 252, 204, 0, -Math.PI / 2);
    trees.panel("treeCover", s * 237, 6.72, 15, 200, 114, 0, -Math.PI / 2);
  }
  trees.panel("treeCover", 0, 6.85, -192, 670, 108, 0, -Math.PI / 2);

  // Portrait lenses look down beyond the near kerb during the descent.
  // Layer the crowns at different heights and keep the middle of the
  // flight path clear as the camera skims over the avenue.
  studio.material("grove", { map: studio.atlas("treetops", 8), color: 0xd6ccc7 }, true);
  trees.panel("grove", 0, .38, 183, 324, 251, -0.053, -Math.PI / 2);
  for (let j = 0; j < 13; j++) {
    const z = 59 + j * 10.8;
    for (let i = -11; i <= 11; i++) {
      const x = 9.2 * i + roll() * 8;
      const h = (j === 0 ? 5.2 : 9) + 7 * roll();
      if (Math.abs(x) < 8 && z < 100) {
        greenery(trees, x, 0, z + 0.053 * x + roll() * 5, 3.5 + roll() * 3.7, i);
        continue;
      }
      greenery(trees, x, 0, z + 0.053 * x + roll() * 5, h, i + j);
    }
  }
  // Stagger the nearer compounds. They pass either side of the phone
  // frame and have a lower, tree-lined edge on the hotel's side.
  block(-62, 92, 26, 13, 14, -0.08);
  block(-45, 98, 11, 22, 11, -0.08);
  block(-55, 122, 18, 14, 21, -0.08);
  block(-41, 130, 12, 25, 15, -0.08);
  block(68, 118, 18, 25, 19, 0.46);
  block(47, 139, 24, 17, 12, 0.46);
  block(51, 156, 34, 11, 16, 0.46);
  for (let i = 0; i < 60; i++) {
    const x = (i % 2 ? 1 : -1) * (15 + 40 * roll());
    greenery(trees, x, 0, 82 + 96 * roll(), 12 + 9 * roll(), Math.floor(roll() * 7));
  }
  // On a portrait screen the camera looks down into the trees across
  // the road. Fill the space below the palms while keeping a low centre.
  for (let row = 0; row < 10; row++) {
    for (let i = -4; i <= 4; i++) {
      const x = i * 5.8 + 3.9 * (roll() - .5);
      const z = 59.2 + row * 5.3 + .053 * x + roll() * 2.6;
      const h = 4.5 + roll() * 2.2 + Math.min(3.4, Math.abs(x) * .22 + row * .31);
      greenery(trees, x, .1, z, h, roll() < .14 ? 0 : 1);
    }
  }
}

function road(g, x, z, width, length, angle, kerbs) {
  g.panel("asphalt", x, angle < 1 ? 0.048 : 0.063, z, width, length, angle, -Math.PI / 2);
  const c = Math.cos(angle),
    s = Math.sin(angle);
  for (const [side, start, end] of kerbs) {
    const u = side * (width / 2 + 0.2),
      v = (start + end) / 2;
    g.box("street", x + u * c + v * s, 0.03, z - u * s + v * c, 0.43, 0.19, end - start, angle);
    if (angle !== bearing || x !== 0) continue;
    const path = side * 7.41;
    g.box("sidewalk", path * c + v * s, .036, z - path * s + v * c, 1.57, .234, end - start, angle);
    // Individually painted kerbstones only along the main frontage.
    const count = Math.ceil((end-start) / 1.15);
    const pitch = (end-start) / count;
    for (let i = 0; i < count; i++) {
      const [cx, cz] = streetPoint(side * 6.53, start + (i+.5) * pitch);
      g.box(i % 2 ? "kerbBlack" : "kerbGold", cx, .107, cz, .293, .18, pitch-.012, angle);
    }
  }
}

export function parkland(studio, asphalt, court, models) {
  const g = studio.group({ distant: true });
  const { box } = g;
  const turf = studio.material("turf", { map: studio.atlas("travertine", 44), color: 0x657349, roughness: 1 });
  turf.userData.localFinish = true;
  studio.material("outfield", { map: studio.atlas("travertine", 3), color: 0x948152, roughness: 0.94 });
  box("turf", 0, -0.56, 25, 650, 0.8, 522);
  box("outfield", 105, -0.14, 2, 65, 0.13, 91, 0.17);
  neighbourhood(studio, g);
  // The strip between the west access road and the apartment compound
  // sits right at the edge of a widescreen frame.
  for (let i = 0; i < 23; i++) {
    const z = 32.5 - i * 3.7;
    const x = -101 + .093 * (z + 59) - 5.63 * Math.abs(Math.sin(i * 1.75));
    greenery(g, x, 0, z, 8.9 + 4.65 * Math.sin(i * 2.12), i + 2);
    g.foot(x + 2, z, 13, 9);
  }
  studio.material("kerbGold", { color: 0xc3994f, toneMapped: false }, true);
  studio.material("kerbBlack", { color: 0x29272a, toneMapped: false }, true);
  studio.material("sidewalk", { map: studio.atlas("travertine", 11), color: 0x8a8074, toneMapped: false }, true);
  studio.owned.push(asphalt);
  studio.material("asphalt", { map: asphalt, toneMapped: false }, true);
  // The painted asphalt is unlit. Catch the actual silhouettes of tyres,
  // trees and lamp standards on a separate, transparent receiving surface.
  studio.m.roadShade = new T.ShadowMaterial({ color: 0x18162a, opacity: .54, depthWrite: false });
  g.panel("roadShade", 0, .067, 49, 13, 208, bearing, -Math.PI / 2);
  road(g, -87, -59, 12, 204, 0.093, [
    [-1, -102, 96],
    [1, -102, 96],
  ]);
  road(g, 0, 49, 13, 208, bearing, [
    [-1, -104, 104],
    [1, -104, -84],
    [1, -71, -38],
    [1, -28, -4],
    [1, 4, 28],
    [1, 38, 104],
  ]);
  // Carry the avenue through the outer blocks on the wider tablet lens.
  // Repeat at the same scale to preserve the lane spacing.
  for (const offset of [-208, 208]) {
    road(g, offset * Math.sin(bearing), 49 + offset * Math.cos(bearing), 13, 208, bearing, [
      [-1, -104, 104],
      [1, -104, 104],
    ]);
  }
  // Separate entrance and exit around the planted strip. Centre stays
  // clear for the straight flight line over the forecourt.
  for (const s of [-1, 1]) {
    box("drive", s * 33, -0.052, 28, 10, 0.2, 34 + s * 3.5);
    // A paved apron and a low planted border join the limestone wings
    // to the drive. Stagger shrubs so the outer lawn is visible behind.
    box("sidewalk", s * 56.4, -.07, 1.83, 36.8, .235, 4.96);
    for (let i = 0; i < 21; i++) {
      const x = s * (39 + 1.74 * i);
      g.panel(i % 4 ? "jasmine" : "bloom", x, .85, 4.47, 2.97, 1.86, .22 * Math.sin(i));
      const [tx,tz] = streetPoint(9.21 + .71 * Math.sin(i * 3.7), s * (39.32 + i * 1.95));
      g.panel(i % 3 ? "jasmine" : "bloom", tx, .81, tz, 3.53, 2.32, -.053);
      g.foot(tx,tz,4,4);
    }
    for (let j = 0; j < 3; j++) {
      for (let i = 0; i < 4; i++) {
        const x = s * (49 + 6.4 * i),
          z = 14 + 8.7 * j;
        const h = 6.55 + 2.73 * Math.sin(4.08 * i + j * 2 + s);
        g.foot(x, z, 13, 11, 0.153);
        greenery(g, x, 0, z, h + 1.4, i + j + 1);
      }
    }
    for (let i = 0; i < 53; i++) {
      const x = s * (74 + 5 * Math.sin(i * 1.144)),
        z = 38 - i * 3.18;
      if (s > 0 && z < -23 && z > -59) continue;
      greenery(g, x, 0, z, 10 + 4.6 * Math.sin(i * 1.62), i + 1);
    }
    // Carry the tree line around the open eastern lawn. Vary the spacing
    // and heights so the perimeter still reads as a garden when looking right.
    if (s > 0) {
      for (let i = 0; i < 14; i++) {
        const x = 83 + i * 4.25, z = 32 + 5 * Math.cos(i * 2.33);
        const h = 6.4 + 2.1 * Math.sin(i * 2.63);
        greenery(g, x, 0, z, h, i);
        g.foot(x + h * 0.35, z - h * 0.12, h * 1.64, h, 0.01);
      }
    }
    for (let j = 0; j < 16; j++) {
      greenery(g, s * (54 + 9 * Math.sin(j * 5.35)), 0, -66 - j * 4.38, 8 + 4 * Math.sin(j * 1.32), j + 2);
    }
    for (let k = 0; k < 5; k++) {
      const [tx,tz] = streetPoint(10.56 + .63 * Math.sin(k), s * (7.6 + 3.03 * k));
      greenery(g, tx, 0, tz, 3.75 + 0.81 * Math.sin(k * 6.8), 1);
    }
    const [hx, hz] = streetPoint(8.82, s * 16.1);
    box("leaf", hx, .51, hz, 22, 1.1, 1.3, -.053);
    box("foliage", hx, 1.07, hz, 21.88, .28, 1.22, -.053);
    const [px, pz] = streetPoint(8.63, s * 22.24);
    box("slate", px, 1.09, pz, 7.15, 2.18, 1.27, -.053);
    box("metal", px, 2.2, pz, 7.22, .091, 1.31, -.053);
    g.print(s < 0 ? "←   E N T R Y" : "E X I T   →", px - .035, 1.55, pz + .66, 5.26, 1.04, -.053);
    for (let i = 0; i < 12; i++) {
      const [bx, bz] = streetPoint(8.54, s * (5.34 + i * 1.18));
      g.panel(i % 3 ? "jasmine" : "bloom", bx, 1.21, bz, 1.91, .955, -.053);
    }
    for (const offset of [-4.53,4.53]) {
      for (let i = 0; i < 5; i++) {
        const x = s * 33 + offset, z = 16.7 + i * 5.2;
        g.cyl("slate", x, .48, z, .236, .9, .236);
        g.cyl("shade", x, .825, z, .246, .073, .246);
        g.foot(x, z, 1.07, .98, .069);
      }
    }
  }
  cityTraffic(studio, g, court, models);
  const root = g.finish();
  root.traverse((mesh) => {
    if (mesh.isMesh) {
      mesh.layers.set(1);
      // No dynamic shadows from beyond the hotel boundary.
      if (mesh.material === studio.m.flats || mesh.material === studio.m.roadShade) mesh.castShadow = false;
      if (mesh.material === studio.m.roadShade) mesh.receiveShadow = true;
    }
  });
  return root;
}
