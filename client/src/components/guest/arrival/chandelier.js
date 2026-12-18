import * as T from "three";

// Rebuild the four descending leaf courses from arrival-details.py as
// curved, double-sided glass. The brass mounts, suspension wires and
// faceted pendants share the same indexed draw and lighting program.
export function chandelier(kit) {
  const position = [], surface = [], index = [], reflection = [];
  const { sin, cos, PI } = Math;
  const turn = PI * 2;
  const brass = 0, jade = 1, celadon = 2, opal = 3, crystal = 4;
  function vertex(x, y, z, finish, u = 0, v = 0) {
    // Keep the finial above the sightline to the lotus at the doors.
    position.push(x, y * 0.82, z);
    surface.push(finish, u, v);
  }
  function quad(a, b, stride, target = index) {
    target.push(a, b, a + stride, b, b + stride, a + stride);
  }
  // Profile heights are measured down from the coffer.
  function lathe(x, z, finish, sides, profile) {
    for (let i = 0; i < profile.length; i++) {
      const [drop, radius] = profile[i], row = position.length / 3;
      for (let j = 0; j < sides; j++) {
        const a = turn * j / sides;
        vertex(x + radius * cos(a), -drop, z + radius * sin(a), finish, j / sides, i);
        if (i) {
          const start = row - sides + j;
          quad(start, row - sides + (j + 1) % sides, sides);
          if (radius > .15 && j % 4 === 0) quad(start, row - sides + (j + 4) % sides, sides, reflection);
        }
      }
    }
  }
  function pendant(x, z, top, bottom, width) {
    lathe(x, z, brass, 4, [[top, .006], [bottom - .185, .006], [bottom - .16, width * .58]]);
    lathe(x, z, crystal, 6, [[bottom - .17, .01], [bottom - .08, width], [bottom, .004]]);
  }
  for (const [layer, [count, radius, drop]] of [[19, 1.61, .42], [15, 1.24, .8],
    [11, .88, 1.17], [8, .55, 1.47]].entries()) {
    lathe(0, 0, brass, 48, [[.008, radius + .038], [.075, radius + .038],
      [.092, radius + .02], [.092, radius - .036], [.008, radius - .036]]);
    for (let i = 0; i < count; i++) {
      const a = turn * i / count + layer * .59;
      const finish = [jade, opal, celadon, opal, brass][(i + 2 * layer) % 5];
      const h = drop + .085 * sin(3 * a);
      const x = radius * cos(a), z = radius * sin(a);
      lathe(x, z, brass, 4, [[.08, .006], [h - .043, .006], [h, .04], [h + .039, .022]]);
      // Twist each leaf about its suspension point and cup both edges.
      for (let j = 0; j <= 9; j++) {
        const t = j / 9, belly = sin(PI * t);
        const b = a + .46 * t;
        for (let k = 0; k <= 6; k++) {
          const s = k / 3 - 1;
          const w = s * (.009 + .225 * belly ** .74);
          const r = radius - .34 * t ** 1.8 + .122 * (1 - s * s) * belly;
          const y = -h - .021 - .89 * t + .24 * t * t + .34 * w;
          const next = position.length / 3;
          vertex(r * cos(b) - w * sin(b), y, r * sin(b) + w * cos(b), finish, s, t);
          if (j && k) quad(next - 8, next - 7, 7);
          if (j && k && j % 3 === 0 && k % 3 === 0) quad(next - 24, next - 21, 21, reflection);
        }
      }
      const phi = a + PI / count;
      pendant(radius * cos(phi), radius * sin(phi), .08, h + .66 + .19 * cos(4 * phi), .048);
    }
  }
  // Two rings of cut drops and a tiered finial below the luminous core.
  for (const [n, r, h] of [[32, 1.819, .82], [18, .41, 2.14]]) {
    lathe(0, 0, brass, 64, [[0, r + .034], [.104, r + .034], [.104, r - .034], [0, r - .034]]);
    lathe(0, 0, opal, 64, [[.041, r + .037], [.07, r + .037]]);
    for (let j = 0; j < n; j++) {
      const a = turn * j / n;
      pendant(r * cos(a), r * sin(a), .1, h + .176 * cos(4 * a), .054);
    }
  }
  lathe(0, 0, opal, 24, [[.05, .23], [1.69, .34], [1.97, .27], [2.22, .07]]);
  for (let i = 0; i < 3; i++) {
    const r = .335 - i * .073, h = 1.871 + i * .137;
    lathe(0, 0, brass, 24, [[h, r], [h + .039, r], [h + .066, r - .074]]);
  }
  pendant(0, 0, 2.1, 2.48, .11);

  const geometry = new T.BufferGeometry();
  geometry.setIndex(index);
  geometry.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geometry.setAttribute("finish", new T.Float32BufferAttribute(surface, 3));
  geometry.computeVertexNormals();
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader: `
      attribute vec3 finish;
      varying vec3 world, facing, detail;
      void main() {
        detail = finish;
        facing = normal;
        world = (modelMatrix*vec4(position, 1.)).xyz;
        gl_Position = projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader: `
      varying vec3 world, facing, detail;
      void main() {
        vec3 V = normalize(cameraPosition - world);
        vec3 N = normalize(facing);
        if (detail.x > 3.5) N = normalize(cross(dFdx(world),dFdy(world)));
        vec3 R = reflect(-V, N);
        float edge = 1.-abs(dot(N,V));
        float strip = exp2(-34.*abs(abs(R.x)-.51)) + exp2(-19.*abs(R.y-.35));
        float shine = pow(max(0.,dot(R,normalize(vec3(.16,-.86,.55)))),21.);
        float light = .4 + .56*abs(dot(N,normalize(vec3(.7,.52,.4))));
        vec3 gold = vec3(1.,.486,.138)*(.074+.57*light*light+1.75*strip+2.*shine);
        float rib = abs(detail.y);
        float aa = min(.24,fwidth(rib));
        float wire = smoothstep(.91-aa,.96+aa,rib)+1.-smoothstep(.017,.034+aa,rib);
        vec3 glass = detail.x < 1.5 ? vec3(.007,.115,.092) : vec3(.048,.268,.19);
        glass *= (.32 + light*.76) * (.8+.2*cos(rib*30.-detail.z*5.));
        glass += vec3(.52,.85,.8)*(.35*strip+.35*shine+.34*edge*edge);
        vec3 color = mix(glass,gold,wire);
        if (detail.x < .5) color = gold;
        if (detail.x > 2.5) {
          vec3 silk = vec3(1.,.74,.41)*(.33+light*light+.4*edge+1.3*strip);
          color = mix(silk,gold,.62*wire);
        }
        if (detail.x > 3.5)
          color = vec3(1.,.81,.55)*(.5 + 3.6*strip + 1.9*edge*edge + 5.*shine);
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  kit.owned.push(geometry, material);
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(0, 5.83, -7.87);
  mesh.layers.set(1);
  // The blurred floor reflection needs only the silhouette. Share the
  // full vertex buffers, sampling every third point on each curved leaf.
  const outline = new T.BufferGeometry();
  outline.setIndex(reflection);
  for (const [name, attr] of Object.entries(geometry.attributes)) outline.setAttribute(name, attr);
  const reflected = new T.Mesh(outline, material);
  reflected.layers.set(2);
  mesh.add(reflected);
  kit.owned.push(outline);
  return mesh;
}
