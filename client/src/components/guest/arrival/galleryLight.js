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
    ["soffit", walnut, 1, 0xe7cebb],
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
            // The tips of the wool fibres catch the light at low angles.
            vec3 eye=normalize(cameraPosition-p);
            float rim=1.-abs(eye.y);
            diffuse+=vec3(.023,.022,.017)*rim*rim;
          } else if (h > 3.4) {
            float cove = smoothstep(.55,1.41,abs(p.x));
            float spot = pool(vec2(p.x*2.5,(abs(z)-1.03)*2.5));
            light = vec3(.38,.34,.31) + warm*(1.25*cove*cove+.87*spot);
          } else {
            float shadow = .46+.54*smoothstep(.08,1.53,h);
            shadow *= 1.-.38*exp2(-15.*abs(h-1.21));
            shadow *= 1.-.4*smoothstep(3.16,3.43,h);
            float halo = pool(vec2(lamp*2.1,(h-1.75)*1.42));
            float wash = pool(vec2(z*1.58,(h-2.42)*1.26));
            float printLight = pool(vec2((z+1.47)*2.27,(h-2.52)*1.77));
            // Shallow contact shadow just beyond each projecting frame.
            vec2 frame = max(abs(vec2(z+1.47,h-2.09))-vec2(.43,.64),0.);
            shadow *= 1.-.49*pool(frame*14.)*smoothstep(1.7,1.8,abs(p.x));
            float edge = exp2(-4.*abs(3.29-h));
            light = shadow * (vec3(.41,.39,.385)+warm*(1.64*halo+1.27*wash+.92*edge+1.43*printLight));
            // Satin wood picks up the opposing line of sconces. For a flat
            // mirror the reflected lamp is one corridor width beyond the wall.
            vec3 dir=normalize(p-cameraPosition);
            float range=3.34/max(.15,abs(dir.x));
            float lampZ=mod(lamp+dir.z*range+2.07,4.14)-2.07;
            float gloss=pool(vec2(lampZ*1.9,(h+dir.y*range-1.85)*.78));
            float varnish=smoothstep(.15,.65,abs(dir.x))*(1.-smoothstep(1.64,1.81,abs(p.x)));
            diffuse+=warm*.067*gloss*varnish;
          }
          gl_FragColor = vec4(diffuse*light,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
  }
}
