import * as T from "three";
import { painted } from "./studio.js";

// The lobby occupies 30 x 30 m. Bake the light pools and contact shadows
// once in floor coordinates. The same map lights the rugs and marble inlay.
function floorLight(ctx, size) {
  ctx.fillStyle = "#a8a59f";
  ctx.fillRect(0, 0, size, size);
  ctx.scale(size / 30, size / 30);
  ctx.translate(15, 30);
  function pool(x, z, w, d, color, opacity) {
    ctx.save();
    ctx.translate(x, z);
    ctx.scale(w, d);
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    gradient.addColorStop(0, color + "ff");
    gradient.addColorStop(0.43, color + "a6");
    gradient.addColorStop(1, color + "00");
    ctx.fillStyle = gradient;
    ctx.globalAlpha = opacity;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function contact(x, z, w, d) {
    pool(x, z, w * 1.3, d * 1.25, "#231911", 0.74);
    pool(x, z, w * 0.79, d * 0.86, "#160f0c", 0.96);
  }
  pool(0, 0, 11, 9, "#ecf6ff", 0.78);
  for (let i = 0; i < 12; i++) {
    const z = -1.25 - 2.5 * i;
    for (const s of [-1, 1]) pool(s * 1.62, z, 1.79, 2.02, "#fff2dc", 0.55);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const z = -3 - i * 6;
      pool(side * 5.15, z + 1, 3, 3.4, "#ffe6b4", 0.9);
      contact(side * 5.15, z, 1.53, 1.58);
      if (i === 3 || (i === 4 && side < 0)) continue;
      pool(side * 8.5, z, 2.8, 2.5, "#ffe6b4", 0.8);
      contact(side * 8.5, z, 0.78, 0.78);
      for (const sign of [-1, 1]) contact(side * 8.5 + sign * 1.19, z, 1.05, 1.15);
      contact(side * 5.14, z + 1.4, 1, 1);
    }
    for (const [x, z, w, d] of [[3.31, -8.1, 1.46, 1.5], [3.8, -18.75, 2, 2]]) {
      contact(x * side, z, w, d);
    }
    for (let i = 0; i < 5; i++) {
      contact(side * 3.32, -12.88 - i * 1.06, 1.41, 1.4);
      contact(side * 3.15, -23.65 - i * 1.18, 0.92, 1.69);
    }
    pool(side * 14.58, -15, 1.3, 26, "#1b100c", 0.91);
  }
  contact(7, -20.6, 5.6, 1.8);
  contact(-8, -19.1, 5.24, 2.4);
}

// The hall has many repeated fixtures. Use their spacing in metres instead
// of evaluating a separate light and shadow map per fitting, per fragment.
const vertexShader = `
  varying vec3 point, axis;
  varying vec2 surface;
  uniform float repeatSize;
  void main() {
    vec4 p = instanceMatrix * vec4(position, 1.);
    point = p.xyz;
    axis = normalize(mat3(instanceMatrix) * normal);
    vec3 extent = vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
    vec2 span = abs(normal.y) > .5 ? extent.xz : vec2(abs(normal.x) > .5 ? extent.z : extent.x, extent.y);
    surface = uv * max(vec2(1.),span*repeatSize);
    // Offset the cut on each stone pier and walnut facing.
    if (repeatSize > 0.) surface += fract(instanceMatrix[3].zx * vec2(.163,.357));
    gl_Position = projectionMatrix * viewMatrix * p;
  }
`;
const fragmentShader = `
  uniform sampler2D finish, pool;
  uniform vec3 tint;
  uniform float sheen;
  varying vec3 point, axis;
  varying vec2 surface;
  float falloff(vec2 delta) {return exp2(-dot(delta,delta));}
  void main() {
    vec3 diffuse=texture2D(finish,surface).rgb*tint;
    vec3 v=normalize(cameraPosition-point);
    vec3 r=reflect(-v,axis);
    float x=abs(point.x), y=point.y, z=point.z;
    vec3 tungsten=vec3(1.,.716,.435);
    float entry=1.-smoothstep(-1.,10.,-z);
    vec3 light;
    if(y<.045 && axis.y>.9) {
      light=texture2D(pool,vec2(.5+point.x/30.,-z/30.)).rgb*1.45;
    } else {
      float bay=mod(z,6.)-3.;
      float wash=falloff(vec2((x-5.15)*1.32,(bay-.86)*1.32))*
        falloff(vec2((y-2.32)*.69,0.));
      wash+=falloff(vec2((x-3.8)*1.23,(z+17.83)*1.32))*exp2(-.61*(y-2.92)*(y-2.92));
      wash+=falloff(vec2((x-2.04)*1.75,(z+29.5)*1.4))*exp2(-.6*(y-2.34)*(y-2.34));
      float cove=exp2(-1.75*abs(2.96-x)-2.2*abs(y-5.99));
      float recess=exp2(-3.1*abs(y-5.83));
      float spot=falloff(vec2((x-1.62)*3.,(mod(z,2.5)-1.25)*3.))*recess;
      float art=exp2(-.56*abs(3.85-y))*smoothstep(25.,29.7,-z);
      float upLight=exp2(-3.1*abs(y-.12))*smoothstep(1.65,3.3,x);
      float orient=.73+.22*axis.y+.21*axis.z-.075*sign(point.x)*axis.x;
      float contact=(.54+.46*smoothstep(.0,.78,y))*(1.-.35*recess);
      light=vec3(.53,.477,.431)*orient*contact;
      light+=tungsten*(1.42*wash+.81*cove+.31*spot+.53*art+.4*upLight);
      light+=vec3(.26,.29,.35)*entry*(.69+.31*axis.z);
    }
    // Grazing reflections of the long ceiling coves in the cladding.
    float fresnel=1.-max(dot(v,axis),0.);
    float strip=exp2(-9.*abs(abs(r.x)-.52));
    vec3 spec=vec3(.66,.78,1.)*entry*.12+tungsten*(.035+.31*strip);
    gl_FragColor=vec4(diffuse*light+spec*sheen*(.14+fresnel*fresnel),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

// A mirrored pair of 2.7 m stone slabs across the aisle. Filter the 4 mm
// joints at screen resolution so the seams stay quiet near the horizon.
const floorShader = `
  uniform sampler2D finish, pool;
  uniform vec3 tint;
  varying vec3 point;
  void main() {
    vec2 uv = vec2(point.x/2.7, -point.z/3.);
    vec2 span = uv*2.;
    vec2 aa = max(fwidth(span),vec2(.0001));
    vec2 d = abs(fract(span+.5)-.5);
    vec2 seam = (1.-smoothstep(vec2(0.),.002+aa,d))*min(vec2(1.),.004/aa);
    vec3 color = texture2D(finish,uv).rgb*tint*(1.-.46*max(seam.x,seam.y));
    vec3 light = texture2D(pool,vec2(.5+point.x/30.,-point.z/30.)).rgb;
    gl_FragColor = vec4(color*light*1.39,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function lightHall(kit, hall) {
  const pool = painted(768, 768, floorLight);
  pool.anisotropy = 1;
  kit.owned.push(pool);
  const surfaces = new Map();
  for (const [id, repeatSize, sheen] of [
    ["sandstone", 0.45, 0.16], ["stone", 0.38, 0.12], ["mural", 0, 0.04],
    ["oak", 0.23, 0.28], ["teak", 0.23, 0.32], ["onyx", 0.42, 0.22],
    ["polished", 0, 0], ["rug", 0, 0.01], ["marble", 0.45, 0.11],
  ]) {
    const original = kit.m[id];
    const material = new T.ShaderMaterial({
      uniforms: {
        finish: { value: id === "sandstone" ? kit.m.polished.map : original.map }, pool: { value: pool },
        tint: { value: original.color }, sheen: { value: sheen }, repeatSize: { value: repeatSize },
      },
      vertexShader, fragmentShader: id === "polished" ? floorShader : fragmentShader,
    });
    surfaces.set(original, material);
    kit.owned.push(material);
  }
  for (const mesh of hall.children) {
    const material = surfaces.get(mesh.material);
    if (material) mesh.material = material;
  }
}
