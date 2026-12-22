import * as T from "three";
import { painted } from "./studio.js";

// One indexed surface for the entire installation. Each petal folds across
// its midrib and curls forward as it emerges from the same bronze socket.
export function lotus(kit) {
  const xyz = [], uv = [], indices = [];
  const rows = 16, cols = 12;
  for (let layer = 0; layer < 3; layer++) {
    const count = [8, 7, 5][layer];
    for (let i = 0; i < count; i++) {
      const start = xyz.length / 3;
      const f = 2 * i / (count - 1) - 1;
      const angle = f * (1.32 - layer * 0.087);
      const a = Math.sin(angle), b = Math.cos(angle);
      const length = (1.72 - 0.36 * layer) * (1 + 0.16 * f * f);
      for (let row = 0; row <= rows; row++) {
        const t = row / rows, belly = Math.sin(Math.PI * t);
        const width = 0.014 + (0.36 - layer * 0.055) * Math.pow(belly, 0.81) * (0.7 + 0.52 * t);
        for (let j = 0; j <= cols; j++) {
          const u = j / cols, s = 2 * u - 1;
          const along = length * t;
          const across = s * width + 0.085 * belly * f;
          const fold = 0.12 * (1 - s * s) + 0.043 * Math.exp(-15 * Math.abs(s));
          // Cup the outer blades upward where they leave the plinth.
          const lift = 0.3 * belly * f ** 4;
          xyz.push(a * along + b * across, b * along - a * across + lift,
            layer * 0.235 + 0.13 * t * t + belly * (fold + 0.11 * s));
          uv.push(u, t);
          if (j && row) {
            const k = start + row * (cols + 1) + j;
            indices.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1);
          }
        }
      }
    }
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: { patina: { value: kit.m.metal.map } },
    vertexShader: `
      varying vec3 p, n;
      varying vec2 st;
      void main() {
        p = (modelMatrix * vec4(position,1.)).xyz;
        n = normal;
        st = uv;
        gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
      }`,
    fragmentShader: `
      uniform sampler2D patina;
      varying vec3 p, n;
      varying vec2 st;
      void main() {
        vec3 N = normalize(n) * (gl_FrontFacing ? 1. : -1.);
        vec3 V = normalize(cameraPosition-p);
        vec3 R = reflect(-V,N);
        float s = abs(st.x - .5);
        float aa = min(.06, fwidth(st.x));
        float gold = 1.-smoothstep(.012,.017+aa,s) + smoothstep(.464-aa,.47+aa,s);
        float grain = texture2D(patina,st*2.).r;
        float ribs = .86 + .14*cos(s*97.-st.y*3.);
        vec3 jade = mix(vec3(.004,.016,.017),vec3(.016,.179,.118),st.y) * ribs;
        vec3 base = mix(jade,vec3(1.,.46,.086),gold);
        float key = max(0.,dot(N,normalize(vec3(-.6, .7, .55))));
        float strip = exp2(-38.*abs(abs(R.x)-.49)) + exp2(-28.*abs(R.y-.52));
        vec3 sheen = mix(vec3(.5,.83,.77),vec3(1.,.7,.26),gold);
        vec3 color = base*(.28+key+grain)*(.37+.9*st.y) + sheen*(.35*strip + .16*pow(1.-abs(dot(N,V)),3.));
        gl_FragColor = vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  kit.owned.push(geometry, material);
  const bloom = new T.Mesh(geometry, material);
  bloom.position.set(0, 4.07, -18.92);
  bloom.scale.set(0.97, 0.86, 1);
  bloom.layers.set(1);
  return bloom;
}

// Draw the light diffusion into a reusable wrap. The metal collars and feet
// stay in the existing brass batches and retain their moving reflections.
export function installLighting(kit) {
  const map = painted(256, 256, (c, w, h) => {
    const fade = c.createLinearGradient(0, 0, 0, h);
    for (const [p, color] of [[0, "#9b551e"], [.12, "#ffc46d"], [.5, "#fff5db"],
      [.88, "#ffc46d"], [1, "#9b551e"]]) fade.addColorStop(p, color);
    c.fillStyle = fade;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < w; i += 8) {
      c.fillStyle = "#9a541c5f";
      c.fillRect(i, 0, 2, h);
      c.fillStyle = "#ffffffad";
      c.fillRect(i + 2, 0, 1, h);
    }
  });
  kit.owned.push(map);
  kit.material("opal", { map, color: new T.Color(1.03, 0.84, 0.69) }, true);
  kit.material("diffuser", { map, color: new T.Color(0.72, 0.51, 0.31) }, true);
}

export function lantern({ cyl }, x, y, z, size = 1) {
  const width = size * 0.225;
  cyl("opal", x, y, z, width, size, width);
  for (const sign of [-1, 1]) {
    cyl("metal", x, y + sign * size * 0.51, z, width * 1.14, size * 0.071, width * 1.14);
    cyl("metal", x, y + sign * size * 0.42, z, width * 1.04, size * 0.018, width * 1.04);
    cyl("bronze", x, y + sign * size * 0.58, z, width * 0.62, size * 0.091, width * 0.62);
    cyl("metal", x, y + sign * size * 0.668, z, width * 0.18, size * 0.1, width * 0.18);
  }
}
