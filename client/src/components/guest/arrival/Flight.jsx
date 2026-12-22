import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { ease } from "./path.js";

// The two photographic layers straddle the geometry. Both sample untagged
// display-referred WebPs so the first frame matches the CSS loading image.
const vertexShader = `
  varying vec2 screen;
  void main() {
    screen = vec2(uv.x, 1.0 - uv.y);
    gl_Position = vec4(position.xy, 0.999999, 1.0);
  }
`;
const common = `
  varying vec2 screen;
  uniform float progress, aspect;
  vec2 cover(float ratio) {
    return min(vec2(1.), vec2(aspect / ratio, ratio / aspect));
  }
  vec4 photo(sampler2D t, vec2 uv) {
    return texture2D(t, vec2(uv.x, 1. - uv.y));
  }
`;

const skylineShader =
  common +
  `
  uniform sampler2D city, daybreak;
  uniform float centre, lens;
  uniform mat4 eyeToWorld;
  void main() {
    // Project the same world-space ray as the Three camera. The horizon
    // falls as the gimbal levels out. There is no change of location or
    // time of day between the first gap in the clouds and the portico.
    vec2 slope = vec2((screen.x-centre)*aspect, .5-screen.y) * lens;
    vec3 direction=mat3(eyeToWorld)*vec3(slope,-1.);
    float bearing=atan(direction.x,-direction.z);
    float elevation=atan(direction.y,length(direction.xz));
    // The first row of actual buildings is several hundred metres closer
    // than this skyline. Only the lower part of the vista shows parallax.
    float height=clamp(cameraPosition.y/160.,0.,1.);
    float horizon=.31-.218*height;
    float v=horizon-elevation*1.29;
    vec2 uv=vec2(.5+.526*bearing,v);
    uv.x = 1. - abs(1. - abs(uv.x));
    vec3 town=photo(city,clamp(uv,.001,.999)).rgb;
    float sun=exp(-3.8*length(vec2(bearing+.67,elevation-.11)));
    vec3 air=vec3(.84,.88,.97)+vec3(.16,.065,.0)*sun;
    vec3 distant=mix(town,air,.076+.19*exp(-12.*abs(v-.31)));
    distant+=vec3(.108,.052,.013)*sun;
    vec2 highUV=vec2(.5+.51*bearing,clamp(.245+.42*v,.003,.28));
    vec3 highSky=photo(daybreak,highUV).rgb;
    distant=mix(highSky,distant,smoothstep(-.255,.066,v));
    gl_FragColor=vec4(distant,1.);
  }
`;

const cloudShader =
  common +
  `
  uniform sampler2D daybreak, cloudbank, cloud;
  uniform float centre;
  vec4 sunlight() {
    vec2 offset=(screen-vec2(centre-.64/aspect,.21))*vec2(aspect,.95);
    float glow=exp(-2.94*length(offset));
    float amount=(.2*glow+.015*(1.-screen.y))*
      smoothstep(.06,.144,progress)*(1.-smoothstep(.164,.309,progress));
    return vec4(1.,.855,.628,1.)*amount;
  }
  // Nearby vapour expands faster than the high veil as we descend.
  vec4 bank(sampler2D tex, vec2 ray, vec2 origin, vec2 span, float depth) {
    vec2 offset = ray * depth - origin;
    vec2 uv = offset / span + .5;
    vec4 vapor = photo(tex, uv);
    vec2 edge = min(uv, 1. - uv);
    vapor.a *= smoothstep(0., .06, min(edge.x, edge.y));
    // Cool cores and sunlit, translucent edges, strongest to the west.
    float silver = (1. - vapor.a) * (.26 + .74 * (1. - screen.x));
    vapor.rgb = mix(vapor.rgb * vec3(.974,.992,1.024), vec3(1.,.947,.842), silver*.58);
    return vapor;
  }
  vec4 over(vec4 base, vec4 layer, float opacity) {
    float alpha = layer.a * opacity;
    return mix(base, vec4(layer.rgb, 1.), alpha);
  }
  void main() {
    vec4 light=sunlight();
    if(progress >= .154) {
      gl_FragColor=light;
      return;
    }
    float fly = progress / .154;
    vec2 ray = screen - vec2(centre, .595);
    vec2 skyUV = .5 + (screen - .5) * cover(1.777) / (1. + .79 * fly);
    skyUV.y += .17 * fly;
    vec3 sky = photo(daybreak, skyUV).rgb;
    // Before the side banks enter, the opaque cloud photograph fills the frame.
    if (fly <= .045) {
      gl_FragColor = vec4(sky, 1.);
      return;
    }

    // Erode the deck from its low valley. Two scales of rolling cloud
    // detail keep the leading edge irregular and attached to the vapour.
    float slope = dot(sky, vec3(.4, .45, .15)) - .83;
    vec2 detailUV = vec2(.5, .73) + ray * vec2(min(.65, aspect * .36), .51) * (1. - .58 * fly);
    float detail = photo(daybreak, detailUV).r - .8;
    float ridge = length(ray * vec2(.99, 1.16));
    // Avoid projecting foreground vapour texture into clear sky.
    // Limit the erosion to the region drawn behind the opaque cloud deck.
    ridge += max(-.16,(.31 * slope + .26 * detail) * smoothstep(.15, .42, screen.y));
    ridge += .08 * ray.x + .11 * ray.y;
    float hole = smoothstep(.225, .94, fly) * 1.04 - .071;
    float alpha = smoothstep(hole - .14, hole + .15, ridge);
    alpha = mix(1., alpha, smoothstep(.18, .39, fly));
    float mist = 1. - smoothstep(.66, 1., fly);
    // Light bleeds through the breaking edge just before the hotel resolves.
    sky += vec3(.13,.076,.022) * (1.-alpha) * (1.-screen.x);
    vec4 result = vec4(sky * alpha, alpha) * mist;

    // One high veil, two opposing side banks and a low foreground shelf.
    // Their bases drift down as we descend, leaving wisps below the hotel.
    ray.x *= clamp(aspect, .81, 2.25);
    float entry = smoothstep(.045, .34, fly);
    // A thin sheet passing close below the lens breaks the centre of the
    // opening before separating into the slower side banks.
    if(fly<.73) {
      float veil = smoothstep(.11,.33,fly)*(1.-smoothstep(.36,.73,fly));
      vec4 wisp = bank(cloud,ray,vec2(-.09,.16-.19*fly),vec2(1.21,.32),1.-1.31*fly);
      result = over(result,wisp,.65*veil);
    }
    if(fly<.76) {
      vec4 high = bank(cloudbank, ray, vec2(-.08, -.184), vec2(1.1, .22), 1. - .96 * fly);
      result = over(result, high, .48 * entry * (1. - smoothstep(.46, .76, fly)));
    }
    vec4 right = bank(cloud, ray, vec2(.415, .038), vec2(-.91, .56), 1. - .82 * fly);
    result = over(result, right, .94 * entry * (1. - smoothstep(.71, 1., fly)));
    vec4 left = bank(cloudbank, ray, vec2(-.472, .073), vec2(1.12, .43), 1. - .85 * fly);
    result = over(result, left, entry * (1. - smoothstep(.74, 1., fly)));
    if(fly<.85) {
      vec4 nearBank = bank(cloudbank, ray, vec2(.048, .239), vec2(1.84, .52), 1. - 1.15 * fly);
      result = over(result, nearBank, entry * (1. - smoothstep(.54, .85, fly)));
    }
    // Thin condensed vapour between the banks and the roof. Its optical
    // thickness falls as we fly beneath the clouds, well after the title.
    float vapour=(.25+.54*abs(detail))*(1.-smoothstep(.35,.95,fly));
    vec3 haze=mix(vec3(.89,.92,.96),vec3(1.,.924,.788),.75*(1.-screen.x));
    vec4 drift=result+(1.-result.a)*vec4(haze,1.)*vapour;
    gl_FragColor=drift*(1.-light.a)+light;
  }
`;

// While the deck is opaque, draw the city only inside the widening gap.
// The shader's sloped ridge is bounded below by .86*abs(x) and abs(y)
// before erosion. Pad the opening by the erosion limit and blend width.
function clipOpening(gl, size, p, centre) {
  const r = .25 + 1.04 * ease(.225, .94, p / .154);
  if (r >= .6) return;
  const x = Math.max(0, centre - r / .86) * size.width;
  const right = Math.min(1, centre + r / .86) * size.width;
  const y = Math.max(0, .405 - r) * size.height;
  gl.setScissor(x, y, right - x, Math.min(1, .405 + r) * size.height - y);
  gl.setScissorTest(true);
}

export default function Flight({ motion, timing, maps }) {
  const { daybreak, cloudbank, cloud, district: city } = maps;
  const skyline = useRef();
  const clouds = useRef();
  const uniforms = useMemo(
    () => ({
      progress: { value: 0 },
      aspect: { value: 1 },
      centre: { value: 0.5 },
      city: { value: city },
      lens: { value: 1 },
      eyeToWorld: { value: null },
      daybreak: { value: daybreak },
      cloudbank: { value: cloudbank },
      cloud: { value: cloud },
    }),
    [daybreak, cloudbank, cloud, city],
  );

  useFrame(({ size, camera, gl }) => {
    const p = motion.p;
    // The cloud pass has unit alpha until erosion starts at fly = .18.
    skyline.current.visible = timing.current.warmup || (p > .18 * .154 && p < 0.43);
    // The opaque CSS poster owns startup until the warm draw. Avoid
    // synchronously linking the cloud shader on the first empty frame.
    clouds.current.visible = p < 0.309 && !(timing.current.compiling && p < .032);
    if (p >= 0.43) return;
    const centre = .5 + .5 * timing.current.rail / size.width;
    if (p >= .032 && p < .1) clipOpening(gl, size, p, centre);
    // Fiber reconciles uniform objects onto each material at mount.
    const sky = skyline.current.material.uniforms;
    const cloud = clouds.current.material.uniforms;
    sky.progress.value = cloud.progress.value = p;
    sky.aspect.value = cloud.aspect.value = size.width / size.height;
    sky.centre.value = cloud.centre.value = centre;
    sky.eyeToWorld.value = camera.matrixWorld;
    sky.lens.value = 2 / camera.projectionMatrix.elements[5];
  });

  return (
    <>
      {/* Opaque buildings write depth first, so only exposed sky fragments run. */}
      <mesh ref={skyline} frustumCulled={false} renderOrder={99} layers={1}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={skylineShader}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
      <mesh ref={clouds} frustumCulled={false} renderOrder={100} layers={1}
        onBeforeRender={gl => { if (motion.p < .1) gl.setScissorTest(false); }}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={cloudShader}
          transparent
          premultipliedAlpha
          depthTest={false}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </>
  );
}
