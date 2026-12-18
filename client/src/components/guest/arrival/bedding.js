import * as T from "three";

// Coordinates follow the bed, with the head at -Z. Each cloth layer uses the
// same fold field so the throw sits on the duvet as it falls over the edges.
function spread(half, start, end, lift, drop, trim = false) {
  const cloth = new T.PlaneGeometry(1, 1, 88, 52);
  const { position, uv } = cloth.attributes;
  const tones = [];
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i) * 2 - 1;
    const v = 1 - uv.getY(i);
    const z = start + v * (end - start);
    const edge = Math.max(0, (Math.abs(u) - .76) / .24);
    const x = Math.sign(u) * ((half - .065) * Math.min(1, Math.abs(u) / .76) +
      (.096 + lift) * Math.sin(edge * 1.57));
    const foot = Math.max(0, (z - .87) / .36);
    const crease = Math.sin(18 * x + 8 * z + Math.sin(17 * z)) + .46 * Math.sin(29 * x - 19 * z);
    const wrinkle = .007 * crease + .005 * Math.sin(23 * z + x * 7) + .002 * Math.sin(56 * z + x * 21);
    const hem = .005 * Math.cos(6.28 * v) + .002 * Math.cos(50 * x);
    const shaded = Math.exp(-(((z + .3) / .22) ** 2)) + .65 * Math.exp(-(((z - .61) / .272) ** 8));
    // Cloth gathers where the two drops meet. The corners fold diagonally
    // instead of falling the full length of both sides at once.
    const pleat = Math.sin(31*z + edge * 4 + u) + .39 * Math.sin(z * 51 - edge * 5);
    const tuck = .5 + .5*Math.cos(26*x - foot*2.8);
    const shade = (1 - .25*edge - .13*foot + .08*edge*pleat - .13*foot*tuck + .057*crease) *
      (lift ? 1 : 1 - .62 * shaded);
    position.setXYZ(i,
      x + edge * (.023 * pleat + u * (.018 + foot*.041)),
      .659 + lift - drop * edge ** 1.65 - (.364 - .21*edge) * foot ** 1.8 + wrinkle + hem,
      Math.min(.87, z) + .19 * Math.sin(foot * 1.57) + .018 * Math.sin(x * 12) * (1 - v)
        + foot * (.024 * tuck + .016 * Math.sin(7*x)));
    if (trim) {
      const seam = Math.min(v, 1 - v);
      const band = seam < .025 || (seam > .085 && seam < .102);
      const color = band ? [.61, .39, .152] : [.189, .112, .061];
      tones.push(...color.map(c => c * shade));
    } else tones.push(shade, shade, shade);
  }
  cloth.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  cloth.computeVertexNormals();
  return cloth;
}

// Two curved faces meet at the stitched edge, with pressure creases near
// the side seams and a slight dip across the top of each cushion.
function cushionPoint(a, b, c) {
  const power = (v, n) => Math.sign(v) * Math.abs(v) ** n;
  const x = power(a, .46), y = power(b, .5);
  const edge = x**6 + y**6;
  const pleats = .093 * Math.sin(19*y + 2*x) * x**6 + .063 * Math.sin(17*x - 4*y) * y**6;
  const pinch = Math.exp(-27*(x-.12*y)**2);
  const depth = 1.08 - .075*Math.cos(x*7+y*2) - .21*edge - .12*pinch*y*y;
  return new T.Vector3(
    x * (.949 + .133*y*y) + pleats*.082,
    y * (.903 + .168*x*x) - .095*pinch + pleats*.12,
    power(c, .9)*depth + pleats,
  );
}

function cushion() {
  const geo = new T.SphereGeometry(1, 48, 32);
  const p = geo.attributes.position;
  const tones = [];
  for (let i = 0; i < p.count; i++) {
    const { x, y, z } = cushionPoint(p.getX(i), p.getY(i), p.getZ(i));
    const shade = (.72 + .28 * y) * (1 - .33 * (x**6 + y**6)) * (.82 + .18*Math.abs(z));
    tones.push(shade, shade, shade);
    geo.attributes.uv.setXY(i, x * .48 + .5, y * .25 + .51);
    p.setXYZ(i,x,y,z);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(tones, 3));
  geo.computeVertexNormals();
  return geo;
}

export function makeBedding(kit) {
  const pillow = cushion();
  // Follow the actual deformed shell around each edge. Reuse one welt
  // across the different sizes of sham and bolster.
  const points = Array.from({ length: 88 }, (_,i) => {
    const angle = i * Math.PI / 44;
    const point = cushionPoint(.96*Math.cos(angle), .96*Math.sin(angle), .28);
    return point.multiplyScalar(1.005);
  });
  const welt = new T.TubeGeometry(new T.CatmullRomCurve3(points, true), 108, .014, 6, true);
  kit.owned.push(pillow, welt);
  const weave = kit.m.linen.bumpMap;
  const fabric = (name, color, options = {}) => kit.material(name, {
    color, vertexColors: true, bumpMap: weave, bumpScale: .0025, roughness: .91, ...options,
  });
  const white = fabric("percale", 0xfff9ed, { side: T.DoubleSide });
  const throwCloth = fabric("throw", 0xffffff, { side: T.DoubleSide });
  const sham = fabric("sham", 0xfff8ed), velvet = fabric("piping", 0x957051);
  const accent = fabric("jacquard", 0xe1c5a1, { map: kit.atlas("runner") });
  const sheets = new Map();
  return (g, { x, z, ry }, twin) => {
    const w = twin ? .98 : 1.84;
    const frame = new T.Group();
    frame.position.set(x, 0, z);
    frame.rotation.y = ry;
    g.root.add(frame);
    function mesh(geo, mat, u, y, v) {
      const part = new T.Mesh(geo, mat);
      part.position.set(u, y, v);
      part.receiveShadow = part.castShadow = true;
      if (geo === pillow) part.add(new T.Mesh(welt, mat === sham ? kit.m.sand : kit.m.ochre));
      frame.add(part);
      return part;
    }
    function pad(id, y, v, width, h, depth) {
      g.round(id, x + Math.sin(ry) * v, y, z + Math.cos(ry) * v, width, h, depth, ry);
    }
    pad("coffee", .096, 0, w - .24, .18, 1.74);
    pad("metal", .181, 0, w + .022, .033, 2.01);
    pad("sand", .244, 0, w + .046, .149, 2.035);
    pad("linen", .439, -.025, w, .292, 1.96);
    pad("sand", .77, -1.03, w + .12, 1.32, .117);
    if (!sheets.has(w)) {
      const layers = [spread(w / 2, -.68, 1.23, 0, .342),
        spread(w / 2, .38, .86, .024, .373, true), spread(w / 2, -.52, -.365, .025, .26)];
      sheets.set(w, layers);
      kit.owned.push(...layers);
    }
    const [duvet, runner, fold] = sheets.get(w);
    mesh(duvet, white, 0, 0, 0);
    mesh(runner, throwCloth, 0, 0, 0);
    mesh(fold, white, 0, 0, 0);
    for (const s of twin ? [0] : [-1, 1]) {
      const u = s * w * .236;
      const back = mesh(pillow, sham, u, .922, -.786);
      back.scale.set(.437, .325, .132);
      back.rotation.set(-.25, s * .078, s * .048 + .019);
      const front = mesh(pillow, sham, u, .807, -.568);
      front.scale.set(.415, .233, .142);
      front.rotation.set(-.45 + .035*s, -s * .07, -.046 * s);
      const cushion = mesh(pillow, velvet, u * .82, .861, -.326);
      cushion.scale.set(.234, .223, .104);
      cushion.rotation.set(-.31, -.15 * s, -.117 * s);
    }
    if (!twin) {
      const lumbar = mesh(pillow, accent, 0, .784, -.185);
      lumbar.scale.set(.349, .136, .089);
      lumbar.rotation.x = -.21;
    }
  };
}
