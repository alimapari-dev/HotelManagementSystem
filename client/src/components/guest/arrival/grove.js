import * as T from "three";

// Trees use metre-scaled instances of four botanical profiles. Their branches
// are fixed in space, so the tips change depth against one another on descent.
const turn = 2.39996323;
const point = (x, y, z) => new T.Vector3(x, y, z);
function buffer() {
  const positions = [], uvs = [], colors = [], indices = [];
  return {
    vertex(p, u, v, c, gain) {
      positions.push(p.x, p.y, p.z);
      uvs.push(u, v);
      colors.push(c.r * gain, c.g * gain, c.b * gain);
    },
    grid(w, h) {
      let i = positions.length / 3;
      for (let row = 0; row < h; row++, i++) {
        for (let col = 0; col < w; col++, i++) indices.push(i, i+1, i+w+1, i+1, i+w+2, i+w+1);
      }
    },
    geometry() {
      const result = new T.BufferGeometry();
      result.setIndex(indices);
      result.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
      result.setAttribute("uv", new T.Float32BufferAttribute(uvs, 2));
      result.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      return result;
    },
  };
}

export function treeProfile(kind) {
  const palm = kind === "palm", rain = kind === "rain", flower = kind === "frangipani";
  const bark = buffer(), leaves = buffer();
  let seed = 817;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const wood = new T.Color(palm ? 0xb19a7c : 0x826447);
  const green = new T.Color(rain ? 0x9cac9d : palm ? 0xb5ba9d : 0xbec6ae);
  function limb(from, to, base, tip, sides = 5) {
    const axis = to.clone().sub(from).normalize();
    const u = axis.clone().cross(point(0, 0, 1)).normalize();
    const v = axis.clone().cross(u);
    bark.grid(sides, 1);
    for (const end of [0, 1]) {
      for (let j = 0; j <= sides; j++) {
        const t = Math.PI * 2 * j / sides;
        const r = end ? tip : base;
        const p = (end ? to : from).clone().addScaledVector(u, r * Math.cos(t)).addScaledVector(v, r * Math.sin(t));
        bark.vertex(p, j / sides, p.y * 4, wood, .36 + .25 * Math.cos(t) + .18 * rand());
      }
    }
  }

  // Arc each branch out from its fork. The two halves curl down from
  // the midrib, with the tips of older fronds hanging below the crown.
  function spray(start, phase, radius, width, rise, bow, curl, tile, exposure) {
    const steps = palm ? 7 : 2;
    const c = Math.cos(phase), s = Math.sin(phase);
    const twist = (rand() - .5) * width * .36;
    leaves.grid(2, steps);
    for (let j = 0; j <= steps; j++) {
      const t = j / steps, arc = Math.sin(t * Math.PI);
      for (let k = -1; k <= 1; k++) {
        const across = k * width * .5;
        const reach = radius * t + .027 * arc;
        const p = start.clone().add(point(c * reach - s * across,
          rise * t + bow * arc - Math.abs(k) * curl + k * twist * t,
          s * reach + c * across));
        leaves.vertex(p, ((tile % 2) + .5 + k * .496) / 2,
          (1 - Math.floor(tile / 2) + .004 + .992 * t) / 2,
          green, exposure * (.47 + .53 * t) * (k === 0 ? 1 : .87));
      }
    }
  }
  let stem = point(0, -.024, 0);
  const height = palm ? .81 : rain ? .43 : flower ? .31 : .23;
  const segments = palm ? 12 : 4;
  for (let j = 1; j <= segments; j++) {
    const t = j / segments;
    const end = point((palm ? .067 : .035) * Math.sin(t * 2.9), t * height, .02 * t * t);
    const r = (palm ? .017 : .024) * (1.22 - .45 * t);
    limb(stem, end, r * (j === 1 ? 1.55 : 1.12), r, 9);
    stem = end;
  }
  if (palm) {
    for (let i = 0; i < 24; i++) {
      const age = i / 23;
      spray(stem, i * turn + rand() * .17, .11 + .37 * Math.sin(2.42 * age),
        .085 + .085 * Math.sin(age * 2.56), .22 - .51 * age, .042 + .09 * age,
        .02 + .052 * age, 3, (1.6 - .85 * age) * (.8 + rand() * .5));
    }
  } else {
    const count = flower ? 16 : 19;
    for (let i = 0; i < count; i++) {
      const angle = i * turn + rand() * .42;
      const level = i / (count - 1);
      const radius = (.142 + rand() * .164) * (1 - level * level * .91);
      const fork = point(radius * Math.cos(angle), height + (rain ? .067 : .048)
        + level * (.72 - height - .054) + rand() * .105, radius * Math.sin(angle));
      const mid = stem.clone().lerp(fork, .52);
      mid.y += .059;
      limb(stem, mid, .012, .008);
      limb(mid, fork, .0088, .003);
      for (let j = -1; j <= 1; j++) {
        const phase = angle + j * (1.11 + rand() * .4);
        const tip = fork.clone().add(point(.041 * Math.cos(phase), rand() * .052, .041 * Math.sin(phase)));
        limb(fork, tip, .0042, .002, 4);
        const reach = (.21 + .052 * rand()) * (1 - .27 * level);
        const rise = (rain ? .12 : .177) + rand() * .121 - .087 * Math.abs(j);
        spray(tip, phase, reach, .263 + .117 * rand(), rise, .057, .035,
          rain && j ? 0 : flower && rand() > .43 ? 2 : 1, (.43 + level * .81) * (.51 + rand() * .88));
      }
    }
  }
  return { bark: bark.geometry(), leaves: leaves.geometry() };
}

export function nursery(atlas, owned) {
  const shapes = new Map();
  const bark = new T.MeshBasicMaterial({
    vertexColors: true, side: T.DoubleSide, toneMapped: false, map: atlas("walnut", 2),
  });
  bark.onBeforeCompile = shader => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <map_fragment>", `
      float grain = texture2D(map,vMapUv.yx).r;
      diffuseColor.rgb *= .48 + 2.35*grain;
    `);
  };
  const map = atlas("branches");
  map.anisotropy = 2;
  const leaves = new T.MeshBasicMaterial({
    vertexColors: true, side: T.DoubleSide, map, alphaTest: .37, toneMapped: false,
  });
  leaves.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace("#include <color_vertex>", `
      #include <color_vertex>
      // Sunlit outer branch tips and cooler, occluded inner leaves.
      vec3 span = mat3(instanceMatrix) * (position - vec3(0.,.65,0.));
      float sun = dot(normalize(span + vec3(0.,.0001,0.)),normalize(vec3(-1.,.83,.51)));
      float beam = smoothstep(-.16,.95,sun);
      vColor.rgb *= vec3(.21,.26,.36) + beam*vec3(1.29,.92,.54);
    `);
  };
  owned.push(bark, leaves);
  return (root, kind, items) => {
    if (!shapes.has(kind)) {
      const shape = treeProfile(kind);
      owned.push(shape.bark, shape.leaves);
      shapes.set(kind, shape);
    }
    const shape = shapes.get(kind);
    const stems = new T.InstancedMesh(shape.bark, bark, items.length);
    const canopy = new T.InstancedMesh(shape.leaves, leaves, items.length);
    const color = new T.Color(), tree = new T.Object3D();
    items.sort((a, b) => b.elements[14] - a.elements[14]);
    items.forEach(({ elements: e }, i) => {
      const x = e[12], z = e[14], w = Math.hypot(e[0], e[2]);
      const spin = x * 19.71 + z * 3.47;
      tree.rotation.y = spin;
      tree.position.set(x, e[13], z);
      tree.scale.set(w, e[5], w * (.94 + .13 * Math.sin(spin)));
      tree.updateMatrix();
      stems.setMatrixAt(i, tree.matrix);
      canopy.setMatrixAt(i, tree.matrix);
      const light = .97 + .24 * Math.sin(z * 5 - x * 12);
      canopy.setColorAt(i, color.setRGB(light + .24 * Math.cos(spin), light * .9, .97));
    });
    canopy.layers.set(1);
    stems.layers.set(1);
    canopy.renderOrder = 2;
    stems.castShadow = canopy.castShadow = true;
    root.add(stems, canopy);
  };
}
