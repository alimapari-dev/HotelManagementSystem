import * as T from "three";

// Model the top of a tree separately from the trunk and lower branches.
// These surfaces stay anchored in the garden as the drone passes overhead.
function crownGeometry(segments) {
  const mesh = new T.PlaneGeometry(1, 1, segments, segments);
  const points = mesh.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const x = points.getX(i), z = -points.getY(i);
    const radius = Math.min(1.28, 4 * (x * x + z * z));
    const lobes = Math.sin(13 * x + 3 * z) * Math.sin(11 * z - x);
    points.setXYZ(i, x, 1 - radius + 0.14 * lobes, z);
  }
  mesh.computeVertexNormals();
  return mesh;
}

function foliageMaterial(texture) {
  texture.anisotropy = 1;
  return new T.ShaderMaterial({
    uniforms: { crowns: { value: texture } },
    alphaTest: 0.38,
    toneMapped: false,
    vertexShader: `
      varying vec2 leafUV;
      varying vec3 tint;
      void main() {
        vec4 p=instanceMatrix*vec4(position,1.);
        // The four species share one texture and one instanced draw.
        float tile=instanceColor.r;
        vec2 cell=vec2(mod(tile,2.),1.-floor(tile*.5));
        leafUV=(cell+.016+uv*.968)*.5;
        vec3 sun=normalize(vec3(-1.,.92,.53));
        mat3 basis=mat3(instanceMatrix);
        vec3 facing=normalize(basis*(normal/vec3(dot(basis[0],basis[0]),
          dot(basis[1],basis[1]),dot(basis[2],basis[2]))));
        float direct=max(0.,dot(facing,sun));
        float haze=smoothstep(70.,420.,length(cameraPosition-p.xyz));
        tint=(vec3(.32,.39,.47)+direct*vec3(.65,.56,.44))*instanceColor.g;
        tint+=vec3(.12,.14,.18)*haze;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      uniform sampler2D crowns;
      varying vec2 leafUV;
      varying vec3 tint;
      void main() {
        vec4 leaf=texture2D(crowns,leafUV);
        if(leaf.a<.38) discard;
        gl_FragColor=vec4(leaf.rgb*tint,1.);
        #include <colorspace_fragment>
      }`,
  });
}

export function plantCrowns(kit, woods, garden, courtyard) {
  const material = foliageMaterial(kit.atlas("crowns"));
  const far = crownGeometry(2), near = crownGeometry(5);
  kit.owned.push(material, far, near);
  const species = new Map(["rain", "palm", "ficus", "frangipani"].map(id => [kit.m[id], id]));
  const source = new T.Matrix4(), tree = new T.Object3D(), tone = new T.Color();
  for (const root of [woods, garden, courtyard]) {
    const instances = [];
    root.traverse(mesh => {
      const id = species.get(mesh.material);
      if (!mesh.isInstancedMesh || !id) return;
      for (let i = 0; i < mesh.count; i++) {
        mesh.getMatrixAt(i, source);
        const e = source.elements;
        const x = e[12], y = e[13], z = e[14];
        const w = Math.hypot(e[0], e[2]), h = e[5];
        // Small distant trees have a textured understorey visible from above.
        if (h < 2.5 || ((z < -130 || Math.abs(x) > 100 || z > 104) && h < 15)) continue;
        const seed = x * 3.42 + z * 7.81;
        const palm = id === "palm", broad = id === "rain";
        const tile = palm ? 3 : id === "ficus" ? 1 : Math.sin(seed) > .69 ? 2 : broad ? 0 : 1;
        // Rain trees spread in fans, while a palm has a single rosette.
        // Leave the tallest branch tips visible above the crown silhouette.
        const count = broad ? (root === woods ? 3 : 5) : palm || id === "ficus" ? 1 : 3;
        for (let j = 0; j < count; j++) {
          const phase = seed + (j - 1) * Math.PI * 2 / Math.max(1, count - 1);
          const u = Math.sin(seed * .71 + j * 11.31);
          const radius = j ? (.21 + .045 * u) * w : 0;
          const width = w * (palm ? .72 : j ? .43 + .069 * u : .61);
          const peak = palm ? .19 : (broad ? .27 : .29) - (j ? .091 : 0);
          const depth = h * (palm ? .075 : .085 + .013 * u);
          tree.position.set(x + radius * Math.cos(phase), y + h * (peak + .051 * u) - depth,
            z + radius * Math.sin(phase));
          tree.rotation.set(-.12 + .19 * u, .87 * Math.sin(phase * 2.53), .21 * Math.cos(phase));
          tree.scale.set(width, depth, width * (.89 + .14 * Math.cos(phase * 4.1)));
          tree.updateMatrix();
          const speciesTile = broad && j && u > .15 ? 1 : tile;
          instances.push({ matrix: tree.matrix.clone(), tile: speciesTile, light: .77 + .23 * u });
        }
      }
    });
    if (!instances.length) continue;
    instances.sort((a, b) => b.matrix.elements[14] - a.matrix.elements[14]);
    const canopy = new T.InstancedMesh(root === woods ? far : near, material, instances.length);
    instances.forEach(({ matrix, tile, light }, i) => {
      canopy.setMatrixAt(i, matrix);
      canopy.setColorAt(i, tone.setRGB(tile, light, 0));
    });
    canopy.renderOrder = 2;
    canopy.layers.set(1);
    root.add(canopy);
  }
}
