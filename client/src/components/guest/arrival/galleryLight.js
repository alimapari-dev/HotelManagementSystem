import * as T from "three";
import { weave } from "./studio.js";

// Repeated 4.14 m bays share the same fixed lights. Keep the directional
// glints on the metal fittings, skip the shadow and environment lookups
// across the much larger carpet, woven wall, prints and walnut surfaces.
export function galleryFinishes(kit) {
  const walnut = kit.m.oak.map;
  for (const [id, map, repeat, tint] of [
    ["wallSilk", weave(kit), 6, 0xc6baa6],
    ["carpet", kit.atlas("runner"), 1, 0xffffff],
    ["panelWood", walnut, 1, 0xe7cebb],
    ["wainscot", walnut, 2, 0xd9c5ad],
    ["print", kit.m.mural.map, 1, 0xffffff],
  ]) {
    kit.m[id] = new T.ShaderMaterial({
      uniforms: {
        finish: { value: map }, tint: { value: new T.Color(tint) },
        scale: { value: repeat }, artwork: { value: id === "print" },
      },
      vertexShader: `
        varying vec3 p;
        varying vec2 st;
        uniform float scale;
        uniform bool artwork;
        void main() {
          p = (instanceMatrix*vec4(position,1.)).xyz;
          st = uv * scale;
          if (artwork) {
            // Different vignettes from a single panoramic print. Stable
            // offsets at both ends of the bay, including the reverse trip.
            float i = round((-instanceMatrix[3].z-33.59)/4.14);
            float k = i + (p.x > 0. ? 6. : 0.);
            st = vec2(.201,.84)*uv + vec2(fract(k*.382+.19)*.797,fract(k*.63)*.16);
          }
          if (instanceMatrix[3].y < .05) st = vec2(.5+p.x/2.67,(-p.z-30.05)/4.14);
          gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      fragmentShader: `
        uniform sampler2D finish;
        uniform vec3 tint;
        varying vec3 p;
        varying vec2 st;
        float pool(vec2 d) { return exp2(-dot(d,d)); }
        void main() {
          float h = p.y;
          float z = mod(p.z + 32.12 + 2.07,4.14) - 2.07;
          float lamp = mod(z - 1.46 + 2.07,4.14) - 2.07;
          vec3 warm = vec3(1.,.78,.51);
          vec3 diffuse = texture2D(finish,st).rgb*tint;
          vec3 light;
          if (h < .05) {
            float x = abs(p.x);
            float down = pool(vec2(x*.82,(abs(z)-1.03)*1.3));
            float side = pool(vec2((x-1.48)*1.7,lamp*1.5));
            light = vec3(.48,.5,.56) + warm*(1.28*down+.9*side);
            light *= 1.-.48*smoothstep(1.15,1.43,x);
          } else {
            float shadow = .46+.54*smoothstep(.08,1.53,h);
            shadow *= 1.-.38*exp2(-15.*abs(h-1.21));
            shadow *= 1.-.4*smoothstep(3.16,3.43,h);
            float halo = pool(vec2(lamp*2.1,(h-1.75)*1.42));
            float wash = pool(vec2(z*1.58,(h-2.42)*1.26));
            float printLight = pool(vec2((z+1.47)*2.27,(h-2.52)*1.77));
            float edge = exp2(-4.*abs(3.29-h));
            light = shadow * (vec3(.41,.39,.385)+warm*(1.64*halo+1.27*wash+.92*edge+1.43*printLight));
          }
          gl_FragColor = vec4(diffuse*light,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
  }
}
