import { greenery } from "./studio.js";

// Metres in the entrance frame. The front runs across X, with the long
// courtyard behind it (-Z). Spans are estimated from the aerial scale bar.
export const site = {
  front: 150,
  bow: 72,
  depth: 134,
  court: 58,
  wing: 18,
  pool: [63, 4.9, -41],
};

function flatRoof(g, x, z, w, d, y, service = true) {
  const { box, panel } = g;
  box("terrace", x, y - 0.12, z, w, 0.24, d);
  for (const s of [-1, 1]) {
    box("fascia", x, y + 0.18, z + (s * (d - 0.24)) / 2, w, 0.6, 0.24);
    box("fascia", x + (s * (w - 0.24)) / 2, y + 0.18, z, 0.24, 0.6, d);
    box("parapet", x, y + 0.5, z + (s * (d - 0.24)) / 2, w, 0.06, 0.3);
    box("parapet", x + (s * (w - 0.24)) / 2, y + 0.5, z, 0.3, 0.06, d);
  }
  // Lay services in narrow strips. Most of the actual roof is flat.
  if (service) {
    const n = Math.ceil(d / 24);
    const length = (d - 1.1) / n;
    for (let j = 0; j < n; j++)
      panel("rooftop", x, y + 0.025, z + length * (j - (n - 1) / 2), w - 1.1, length, 0, -Math.PI / 2);
  }
}

function penthouse(g, x, z, w, d, y, h) {
  g.box("hotelStone", x, y + h / 2, z, w, h, d);
  for (const k of [0.19, 0.49, 0.79]) g.box("stoneBand", x, y + k * h, z, w + 0.1, 0.16, d + 0.1);
  g.box("parapet", x, y + h, z, w + 0.34, 0.15, d + 0.34);
  g.box("terrace", x, y + h + 0.1, z, w, 0.11, d);
}

// Paired condenser fans, curbs and pipe runs sit on the roof deck, so the
// vents obscure one another as the camera drops below the parapet.
function condensers(g, x, z, level, count) {
  for (let i = 0; i < count; i++) {
    const u = x + 3.3 * (i - (count - 1) / 2);
    g.box("roofTrim", u, level + .12, z, 3.14, .24, 1.94);
    g.box("duct", u, level + .68, z, 2.92, .94, 1.67);
    g.box("roofTrim", u, level + .7, z + .842, 2.72, .64, .046);
    for (const dx of [-.68, .68]) {
      g.cyl("roofTrim", u + dx, level + 1.183, z, 1.12, .114, 1.12);
      g.cyl("duct", u + dx, level + 1.264, z, .318, .088, .318);
      for (let j = 0; j < 3; j++)
        g.box("duct", u + dx, level + 1.25, z, 1.09, .028, .052, j * Math.PI / 3);
    }
    g.box("duct", u, level + .277, z - 1.21, .305, .284, .818);
  }
  for (const dz of [-1.54, -1.81]) g.box("duct", x, level + .28, z+dz, 3.3 * count, .165, .185);
}

// Six storeys of punched stone. Recess the windows behind real jambs and
// lintels, letting the depth read at the oblique sides of the court.
function elevation(g, x, z, angle, span, bays, floors, base, stripes) {
  const pitch = span / bays,
    c = Math.cos(angle),
    s = Math.sin(angle);
  const bay = (id, u, y, v, w, h, d) => g.box(id, x + u * c + v * s, y, z - u * s + v * c, w, h, d, angle);
  const opening = pitch * 0.565;
  for (let row = 0; row < floors; row++) {
    const y = base + row * 3.14;
    bay("hotelStone", 0, y + 1.57, 0.14, span, 1.02, 0.35);
    bay("fascia", 0, y + 1.17, 0.32, span, 0.12, 0.18);
    bay("stoneBand", 0, y + 1.06, 0.29, span, 0.068, 0.14);
    for (let b = 0; b < bays; b++) {
      const u = (b + 0.5 - bays / 2) * pitch;
      bay("guestGlass", u, y, 0.012, opening, 2.15, 0.06);
      bay("slate", u, y - 1.06, 0.16, opening, 0.062, 0.38);
      bay("grille", u - opening * 0.45, y, 0.157, 0.09, 2.12, 0.28);
      if (stripes) {
        bay("roofTrim", u + opening * .19, y, .093, .069, 2.12, .101);
        bay("roofTrim", u, y + .74, .094, opening, .056, .104);
        bay("duct", u, y - 1.022, .377, opening + .14, .085, .243);
      }
    }
    for (let b = 0; b <= bays; b++) {
      const end = b === 0 || b === bays;
      const width = (pitch - opening) * (end ? 0.5 : 1);
      const u = (b - bays / 2) * pitch + (end ? (Math.sign(bays / 2 - b) * width) / 2 : 0);
      bay("hotelStone", u, y, 0.16, width, 2.12, 0.34);
      if (stripes) {
        for (const band of [-0.68, 0, 0.68]) bay("stoneBand", u, y + band, 0.329, width, 0.155, 0.032);
      }
    }
  }
}

function curvedFront(g, portico) {
  const { box } = g;
  const half = site.bow / 2,
    count = 25,
    pitch = site.bow / count;
  // The arc projects in front of the shoulder joints. Each cap and ribbon
  // shares the tangent of the window beneath it.
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5) * pitch - half;
    const z = 3.44 - 0.0034 * x * x;
    const angle = Math.atan(0.0068 * x),
      width = pitch / Math.cos(angle);
    function bay(id, y, v, h, d) {
      box(id, x + v * Math.sin(angle), y, z + v * Math.cos(angle), width + 0.018, h, d, angle);
    }
    for (let row = 0; row < 6; row++) {
      const y = 8.45 + 3.14 * row;
      bay("guestGlass", y, 0.06, 3.14, 0.17);
      // Project the sill beyond the glass. The lower return is visible
      // from the drive and the cap catches the sun from above.
      bay("pewter", y - 1.04, .244, .128, .246);
      bay("alloy", y - .965, .258, .064, .305);
    }
    const mullion = width * .5 - .036;
    box("roofTrim", x + mullion * Math.cos(angle) + .168 * Math.sin(angle), 16.31,
      z - mullion * Math.sin(angle) + .168 * Math.cos(angle), .079, 18.73, .112, angle);
    bay("alloy", 26.43, 0, 1.48, 0.51);
    bay("pewter", 27.2, 0, 0.1, 0.61);
    bay("alloy", 6.48, 0, 0.98, 0.53);
    // Shadow joints at the ends of the panels, aligned with the mullions.
    const end = (width - .038) / 2;
    box("pewter", x + end * Math.cos(angle) + .26 * Math.sin(angle), 26.42,
      z - end * Math.sin(angle) + .26 * Math.cos(angle), .038, 1.43, .048, angle);
    bay("pewter", 25.79, .26, .09, .15);
    bay("alloy", 25.88, .3, .08, .28);
    // Taper the roof fill to the straight back edge of the curtain wall.
    box("terrace", x, 26.36, (z - 6) / 2, pitch + 0.012, 0.46, z + 6, 0);
    if (Math.abs(x) > 4) {
      if (Math.abs(x) < 13) portico.panel("foyerGlass", x, 3.14, -0.07, pitch, 6.28);
      else portico.box("guestGlass", x, 3.14, -0.13, pitch, 6.28, 0.12);
      portico.box("metal", x, 3.14, 0, 0.09, 6.28, 0.12);
    }
  }
  box("terrace", 0, 26.26, -13.6, 72, 0.63, 15.23);
  box("fascia", 0, 26.66, -21.1, 72, 0.58, 0.28);
  box("hotelStone", 0, 16.15, -20.7, 72, 20.2, 0.68);
  for (const x of [-33.9, -30.9, 30.9, 33.9]) box("hotelStone", x, 16.33, -10.76, 3, 20.14, 18.24);
  // Recessed central roof, paired plant rooms at the shoulders and service walk.
  for (const x of [-18, 18]) g.panel("roofSurface", x, 26.604, -11, 35.9, 19.4, 0, -Math.PI / 2);
  for (const z of [-17.8, -17.35, -6.3]) box("parapet", 0, 26.72, z, 67, 0.21, 0.18);
  for (let i = -8; i <= 8; i++) box("fascia", i * 3.9, 26.71, -12.1, 0.103, 0.19, 11.6);
  // Stop at the door. Extending this slab into the lobby hides its cove
  // lights until the outside geometry is culled behind the camera.
  portico.box("roofTrim", 0, 6.09, 1.785, 73, 0.25, 3.57);
  for (let i = -15; i <= 15; i++)
    portico.box("alloy", i * 2.32, 6.232, 1.785, .081, .072, 3.57);
  // Cap the full length of the straight canopy, including the gap where
  // the curved glazing recedes behind it at the shoulders.
  portico.box("alloy", 0, 6.11, 3.61, 73, 0.29, 0.17);
  portico.box("bronze", 0, 6.0, 3.703, 73, 0.053, 0.048);
}

export function hotel(front, portico, trees, court = front, rearWings = front) {
  const wingWidth = (site.front - site.bow) / 2;
  curvedFront(front, portico);
  for (const s of [-1, 1]) {
    const g = front;
    const { box } = g;
    const x = (s * (site.bow + wingWidth)) / 2;
    box("hotelStone", x, 13.32, -10, wingWidth, 26.64, 19);
    elevation(g, x, -0.5, 0, wingWidth, 8, 6, 7.95, true);
    box("fascia", x, 26.14, -0.31, wingWidth, 1.24, 0.39);
    box("slate", x, 26.84, -0.28, wingWidth + 0.07, 0.14, 0.43);
    if (s < 0) {
      box("darkBronze", -65.4, 26.14, -0.05, 17.65, 1.33, 0.16);
      g.print("G R A N D   H Y A T T", -65.4, 26.14, 0.061, 16.4, 1.47);
    }
    flatRoof(g, x, -10, wingWidth, 19, 26.38, false);
    g.panel("roofSurface", x, 26.415, -10, wingWidth - 1, 18, 0, -Math.PI / 2);
    condensers(g, s * 62.1, -14.9, 26.64, 4);
    for (const z of [-6.9, -7.32]) box("duct", x, 26.82, z, 35.83, .19, .18);
    for (let i = 0; i < 8; i++) {
      const u = x + ((i - 3.5) * wingWidth) / 8;
      box("guestGlass", u, 2.54, -.364, 2.87, 5.1, .18);
      box("roofTrim", u, 5.16, -.064, 3.46, .21, .88);
      for (const dx of [-1.49, 0, 1.49])
        box("bronze", u + dx, 2.54, -.147, .124, 5.1, .38);
      for (const y of [.33, 3.67, 4.78]) box("bronze", u, y, -.221, 2.89, .082, .181);
      box("metal", u, .193, -.128, 3.17, .34, .72);
    }
    for (let i = 0; i < 3; i++) box("stoneBand", x, 5.24 + 0.63 * i, -0.44, wingWidth, 0.147, 0.18);
    penthouse(g, s * 38.3, -14.1, 14.8, 11.73, 26.58, 2.98);
    for (let j = 0; j < 8; j++)
      box("roofTrim", s * 38.3, 29.78, -18.96 + j * 1.38, 13.81, .13, 1.033, 0, -.176);
    for (let i = -2; i <= 2; i++) {
      const vent = s * 38.3 + i * 2.68;
      box("grille", vent, 28.03, -8.15, 2.38, 1.84, .16);
      box("parapet", vent, 29.02, -8.09, 2.54, .12, .48);
    }
  }
  const g = rearWings, { box } = g;
  for (const s of [-1, 1]) {
    // The long arms drop to garden terraces before joining the residence block.
    const arm = (s * (site.court + site.wing)) / 2;
    box("hotelStone", arm, 12.98, -48.2, site.wing, 25.96, 58);
    flatRoof(g, arm, -48.2, site.wing, 58, 26.06);
    for (const z of [-29.8, -48.7, -67.6]) condensers(g, arm, z, 26.106, 3);
    elevation(g, s * 29, -48.38, (-s * Math.PI) / 2, 57.5, 14, 5, 10.91, false);
    box("hotelStone", arm, 9.41, -96, 18, 18.82, 38);
    elevation(g, s * 29, -96, (-s * Math.PI) / 2, 38, 9, 3, 9.71, false);
    flatRoof(g, arm, -96, 18, 38, 18.88, false);
    for (let n = 0; n < 6; n++) {
      box("foliage", arm + s * 5.6, 19.32, -81 - 6 * n, 4.6, 0.83, 5.5);
      greenery(trees, arm + s * 5.6, 19.63, -81 - 6 * n, 4 + Math.sin(n), n + 1);
    }
    const plantDepth = s > 0 ? 26 : 16;
    box("hotelStone", arm, 22.64, -116.7, 15.4, 7.72, plantDepth + 0.32);
    penthouse(g, arm, -116.7, 14.9, plantDepth, 26.5, 1.55);
  }
  const rear = site.wing + 1;
  box("hotelStone", 0, 13.17, -site.depth + rear / 2, 94, 26.34, rear);
  flatRoof(g, 0, -site.depth + rear / 2, 94, rear, 26.44, false);
  elevation(g, 0, -site.depth + rear, 0, 94, 23, 6, 7.89, true);
  for (let i = -1; i <= 1; i++)
    g.panel("roofSurface", i * 30.94, 26.47, -124.5, 30.93, 18.2, 0, -Math.PI / 2);
  waterGarden(court, trees);
}

function waterGarden(g, trees) {
  const { box } = g;
  box("paving", 0, 2.2, -68, 58.1, 4.4, 94);
  box("water", 0, 4.49, -100.5, 25.2, 0.16, 9.5);
  box("slate", 0, 4.56, -55, 16, 0.34, 64);
  box("water", 0, 4.76, -55, 14.8, 0.12, 63);
  for (let j = 0; j < 8; j++) box("verdigris", 0, 4.82 + j * 0.126, -79 - j * 0.85, 14.88, 0.14, 0.79);
  for (const s of [-1, 1]) {
    box("sandstone", s * 8.11, 4.99, -54, 0.68, 1.3, 65);
    for (let i = 0; i < 8; i++) {
      const z = -27 - i * 8.53;
      box("foliage", s * 17.4, 4.52, z, 11.82, 0.29, 7.7);
      box("leaf", s * 12.1, 4.95, z, 1.08, 1.1, 7.5);
      greenery(trees, s * (19.5 + Math.sin(i * 6.3 + s)), 4.66, z, 6.5 + 2.2 * Math.sin(i + s), i);
      box("sandstone", s * 8, 5.33, z, 1.26, 1.76, 1.58);
      g.foot(s * 19.5, z, 10, 9, 4.71);
    }
    for (let i = 0; i < 4; i++) {
      g.cyl("teak", s * (i * 3.55 + 1.7), 5.35, -108, 0.12, 1.9, 0.12);
      g.cyl("linen", s * (i * 3.55 + 1.7), 6.31, -108, 2.65, 0.16, 2.65);
    }
  }
}
