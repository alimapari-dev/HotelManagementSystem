import * as T from "three";
import { painted } from "./studio.js";
import { guestRoomPalette } from "./roomPalette.js";

// A tufted wool field with inset borders and two intersecting arcs. The nap
// is baked into one small map, so no per-pixel noise is needed on orbit.
export function suiteFinishes(kit) {
  const wool = painted(512, 512, (ctx, w, h) => {
    ctx.fillStyle = guestRoomPalette.rug;
    ctx.fillRect(0, 0, w, h);
    for (const inset of [11, 14, 31]) {
      ctx.strokeStyle = inset === 14 ? "#f5e7d2" : "#9e8466";
      ctx.lineWidth = inset === 11 ? 4 : 1;
      ctx.strokeRect(inset, inset, w - 2*inset, h - 2*inset);
    }
    ctx.beginPath();
    ctx.rect(31, 31, 450, 450);
    ctx.clip();
    for (let i = 0; i < 11; i++) {
      ctx.lineWidth = i === 0 ? 16 : 2;
      ctx.strokeStyle = i % 2 ? "#b9a081" : "#deceb7";
      for (const [x, y] of [[42, -72], [436, 523]]) {
        ctx.beginPath();
        ctx.arc(x, y, 158 + i * 9, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    const pixels = ctx.getImageData(0, 0, w, h);
    let seed = 43;
    for (let i = 0; i < pixels.data.length; i += 4) {
      seed = Math.imul(seed, 1664525) + 1013904223 | 0;
      const thread = (seed >> 26) + (i & 4 ? 6 : -6);
      for (let c = 0; c < 3; c++) pixels.data[i+c] += thread;
    }
    ctx.putImageData(pixels, 0, 0);
  });
  kit.owned.push(wool);
  const woolRelief = wool.clone();
  woolRelief.colorSpace = T.NoColorSpace;
  woolRelief.anisotropy = 8;
  kit.owned.push(woolRelief);
  kit.m.rug.map = wool;
  kit.m.rug.color.set("#ffffff");
  kit.m.rug.roughness = 0.98;
  kit.m.rug.bumpMap = woolRelief;
  kit.m.rug.bumpScale = 0.014;
  kit.m.sand.color.set(guestRoomPalette.sand);
  kit.m.metal.color.set(guestRoomPalette.brass);
  kit.m.glass.color.set(guestRoomPalette.glass);
  kit.m.cream.color.setHex(0xefe7dd);
  const travertine = kit.atlas("travertine");
  const travertineRelief = travertine.clone();
  travertineRelief.colorSpace = T.NoColorSpace;
  travertineRelief.anisotropy = 8;
  kit.owned.push(travertineRelief);
  kit.material("travertine", { map: travertine, color: 0xefe2ce, roughness: .59,
    bumpMap: travertineRelief, bumpScale: .012 });
  kit.material("boucle", { color: guestRoomPalette.linen, roughness: .96, vertexColors: true,
    bumpMap: kit.m.linen.bumpMap, bumpScale: .006 });
  kit.material("brushed", { color: guestRoomPalette.brass, metalness: .71, roughness: .34 });
  kit.material("sconce", { color: 0xffd9a3, emissive: 0xffae57, emissiveIntensity: 1.25, roughness: .43 });
}

function part(kit, parent, geo, material, x, y, z) {
  if (!kit.owned.includes(geo)) kit.owned.push(geo);
  const mesh = new T.Mesh(geo, kit.m[material]);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

// A continuous wraparound back and arms. Sweep an upholstered cross-section
// along an ellipse, taper its ends and let the arms drop towards the seat.
export function crescentChair(kit, g, x, z) {
  const group = new T.Group();
  group.position.set(x, 0, z);
  group.rotation.y = -.31;
  g.root.add(group);
  const signed = (v, k) => Math.sign(v) * Math.abs(v) ** k;
  const back = new T.PlaneGeometry(1, 1, 42, 16);
  const { position, uv } = back.attributes;
  const tones = [];
  for (let i = 0; i < position.count; i++) {
    const t = 2*uv.getX(i)-1, a = t * 2.1, phi = -uv.getY(i) * Math.PI * 2;
    const end = Math.min(1, (1 - Math.abs(t)) * 8);
    const radius = Math.sqrt(end * (2-end));
    const bulge = signed(Math.cos(phi), .67) * radius;
    const height = .282 - .106 * t*t;
    const dy = height * signed(Math.sin(phi), .61) * radius;
    position.setXYZ(i, (.513 + bulge * .094 + dy*.09)*Math.sin(a),
      .29 + height + dy, -(.391 + bulge * .097 + dy*.12)*Math.cos(a));
    const shade = .74 + .24 * dy / height + .04 * bulge;
    tones.push(shade, shade, shade);
  }
  back.setAttribute("color", new T.Float32BufferAttribute(tones,3));
  back.computeVertexNormals();
  part(kit, group, back, "boucle", 0, 0, 0);
  function upholstered(w, h, d, y, dz, pillow) {
    const geo = new T.SphereGeometry(1, 32, 16);
    const p = geo.attributes.position, colors = [];
    for (let i=0; i<p.count; i++) {
      const x = p.getX(i), v = p.getY(i), z = p.getZ(i);
      const radius = Math.sqrt(1 - Math.pow(Math.abs(v), 4)) / Math.max(.001,Math.hypot(x,z));
      p.setXYZ(i, w * x * radius, h * signed(v, .68), d * z * radius);
      // Ambient shade where the pad nestles into the curved backrest.
      const contact = Math.max(0, -z*.81 + Math.abs(x)*.34);
      const shade = (.74 + v*.25) * (pillow ? .66 : 1 - .49*contact**2);
      colors.push(shade,shade,shade);
    }
    geo.setAttribute("color", new T.Float32BufferAttribute(colors,3));
    geo.computeVertexNormals();
    return part(kit, group, geo, "boucle", 0,y,dz);
  }
  upholstered(.522,.113,.398,.22,.048,false);
  upholstered(.493,.104,.386,.39,.049,false);
  const cord = part(kit, group, new T.TorusGeometry(.495,.004,5,48), "sand",0,.39,.049);
  cord.rotation.x = Math.PI / 2;
  cord.scale.y = .782;
  const pillow = upholstered(.29,.157,.086,.616,-.206,true);
  pillow.rotation.x = -.33;
  const plinth = part(kit, group, new T.CylinderGeometry(.405,.383,.135,36), "brushed", 0,.092,.043);
  plinth.scale.z = .82;
  g.foot(x,z,1.68,1.46,.045);
}

// Bronze relief on a luminous stone inset. The rings and discs have real
// depth, so their silhouettes change with the view through the doorway.
export function bedWall(kit, layer, edge, u, side, span) {
  const { x, z, angle } = edge;
  span("oak", u, 2.13, 3.29, 1.41, .07, side*.092);
  span("shade", u, 2.13, 2.245, 1.263, .024, side*.139);
  span("stone", u, 2.13, 2.208, 1.225, .025, side*.164);
  for (const sign of [-1,1]) {
    span("brushed", u+sign*1.128, 2.13, .025, 1.29, .054, side*.148);
    for (let i=0; i<10; i++)
      span("teak", u+sign*(1.182 + .045*i), 2.13,.027,1.35,.048,side*.139);
  }
  const inlay = new T.Group();
  inlay.rotation.y = angle + (side < 0 ? Math.PI : 0);
  inlay.position.set(x+u*Math.cos(angle)+side*.19*Math.sin(angle), 2.13,
    z-u*Math.sin(angle)+side*.19*Math.cos(angle));
  layer.root.add(inlay);
  for (let i=0; i<6; i++) {
    const left = i < 3;
    const ring = new T.TorusGeometry(.438 - .071*(i%3), i%3 === 0 ? .0155 : .007, 6, 56);
    part(kit,inlay,ring,"brushed",left ? -.21 : .21,left ? -.034 : .034,.018 + (left ? 0 : .034));
  }
  const disc = part(kit,inlay,new T.CylinderGeometry(.158,.158,.03,44),"metal",0,0,.091);
  disc.rotation.x = Math.PI / 2;
}

export function pendant(kit,g,x,z) {
  g.cyl("brushed",x,1.977,z,.014,1.23,.014);
  g.box("brushed",x-.156,2.574,z,.329,.036,.037);
  const shape = new T.SphereGeometry(1,24,16);
  for (const [i,y] of [1.092,1.263,1.39].entries()) {
    const globe = part(kit, g.root, shape, "sconce", x,y,z);
    const r = [.111,.08,.055][i];
    globe.scale.set(r,r*.92,r);
    g.cyl("brushed",x,y-r*.86,z,.069,.024,.069);
  }
  g.cyl("brushed",x,.95,z,.032,.106,.032);
  g.panel("light",x+.016,1.18,z,.94,1.32,Math.PI/2);
}
