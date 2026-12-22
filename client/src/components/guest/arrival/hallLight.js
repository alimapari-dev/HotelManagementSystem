import * as T from "three";
import { painted } from "./studio.js";

// Stone and brass marquetry below the chandelier. Keep the spaces between
// petals transparent so the veining runs through from the surrounding slabs.
function lotusInlay(ctx, size) {
  const brass = "#c09556", jade = "#28514d", onyx = "#302b2a", ivory = "#e0d3b8";
  ctx.translate(size / 2, size / 2);
  ctx.scale(size / 1024, size / 1024);
  function ring(r, width, color) {
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 2 * Math.PI);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function course(count, root, tip, breadth, color) {
    for (let i = 0; i < count; i++) {
      ctx.rotate(2 * Math.PI / count);
      const middle = root + (tip - root) * .58;
      ctx.beginPath();
      ctx.moveTo(root, 0);
      ctx.bezierCurveTo(root + 44, -breadth, middle, -breadth, tip, 0);
      ctx.bezierCurveTo(middle, breadth, root + 44, breadth, root, 0);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = brass;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(root, 0);
      ctx.quadraticCurveTo(middle, -breadth * .22, tip, 0);
      ctx.lineWidth = 3;
      ctx.stroke();
    }
  }
  ring(494, 4, brass);
  ring(464, 34, onyx);
  ring(480, 5, brass);
  ring(448, 5, brass);
  ring(430, 3, jade);
  for (let i = 0; i < 64; i++) {
    ctx.rotate(Math.PI / 32);
    ctx.fillStyle = i % 4 ? brass : ivory;
    ctx.beginPath();
    ctx.moveTo(453, 0);
    ctx.lineTo(464, -7);
    ctx.lineTo(475, 0);
    ctx.lineTo(464, 7);
    ctx.fill();
  }
  course(16, 104, 428, 58, jade);
  ctx.rotate(Math.PI / 16);
  course(16, 78, 351, 47, ivory);
  course(8, 10, 190, 46, onyx);
  ring(50, 12, brass);
  ring(23, 46, jade);
}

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
  pool(0, -7.87, 4.1, 4.1, "#ffe4ad", .83);
  pool(0, -18.75, 5.5, 1.5, "#4a3326", .52);
  pool(0, -17.56, 4.8, 1.1, "#ffe9c1", .64);
  for (let i = 0; i < 12; i++) {
    const z = -1.25 - 2.5 * i;
    for (const s of [-1, 1]) pool(s * 1.62, z, 1.79, 2.02, "#fff2dc", 0.55);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const z = -3 - i * 6;
      pool(side * 5.15, z + 1, 3, 3.4, "#ffe6b4", 0.9);
      contact(side * 5.15, z, 1.53, 1.58);
      // A diffuse shadow falls away from the nearby side light.
      pool(side * 4.74, z - .62, 1.96, 2.33, "#432c20", .45);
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
    for (const z of [-12.38, -17.62]) contact(side * 3.32, z, 1.21, .48);
    pool(side * 14.58, -15, 1.3, 26, "#1b100c", 0.91);
  }
  contact(7, -20.6, 5.6, 1.8);
  contact(-8, -19.1, 5.24, 2.4);
  // Sky light falls through the entrance panes at a shallow angle.
  // Bake the feathered mullion shadows once with the other floor lights.
  ctx.save();
  ctx.transform(1, 0, -.68, 1, 0, 0);
  const sky = ctx.createLinearGradient(0, 0, 0, -6.4);
  sky.addColorStop(0, "#fff5ddcc");
  sky.addColorStop(.55, "#ffe7b553");
  sky.addColorStop(1, "#ffdfa600");
  ctx.fillStyle = sky;
  for (let i = -2; i < 2; i++) ctx.fillRect(i * 2 + .06, -6.4, 1.88, 6.4);
  ctx.restore();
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
      float cove=exp2(-1.4*abs(2.96-x)-2.2*abs(y-5.99));
      float recess=exp2(-3.1*abs(y-5.83));
      float spot=falloff(vec2((x-1.62)*3.,(mod(z,2.5)-1.25)*3.))*recess;
      float art=exp2(-.56*abs(3.85-y))*smoothstep(25.,29.7,-z);
      float upLight=exp2(-3.1*abs(y-.12))*smoothstep(1.65,3.3,x);
      float orient=.73+.22*axis.y+.21*axis.z-.075*sign(point.x)*axis.x;
      float contact=(.49+.51*smoothstep(.0,.78,y))*(1.-.46*recess);
      // Light from the suspended glass washes the coffer and the sides
      // of the first pair of piers. Occlude the stone behind each sconce.
      float chandelier=falloff(vec2(x*.33,(z+7.87)*.35))*smoothstep(2.,5.75,y);
      float backing=falloff(vec2((x-5.15)*2.95,(y-2.32)*.96))*exp2(-4.*abs(bay-.71));
      backing+=falloff(vec2((x-3.8)*2.95,(y-2.92)*.96))*exp2(-4.*abs(z+17.93));
      light=vec3(.53,.477,.431)*orient*contact;
      light+=tungsten*(1.38*wash+1.04*cove+.46*spot+.53*art+.4*upLight+.89*chandelier);
      light+=vec3(.26,.29,.35)*entry*(.69+.31*axis.z);
      light*=1.-.52*backing;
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
  uniform sampler2D finish, pool, inlay;
  uniform vec3 tint;
  varying vec3 point;
  void main() {
    vec2 uv = vec2(point.x/2.7, -point.z/3.);
    vec2 span = uv*2.;
    vec2 aa = max(fwidth(span),vec2(.0001));
    vec2 d = abs(fract(span+.5)-.5);
    vec2 seam = (1.-smoothstep(vec2(0.),.002+aa,d))*min(vec2(1.),.004/aa);
    // Bookmatch adjacent slabs but choose a different cut every three
    // metres. Explicit gradients avoid a blurry line along a saw cut.
    vec2 cut = uv + floor(uv.y)*vec2(.367,.53);
    vec3 marble = textureGrad(finish,cut,dFdx(uv),dFdy(uv)).rgb;
    vec3 color = marble*tint*(1.-.46*max(seam.x,seam.y));
    vec2 disk = point.xz + vec2(0.,7.87);
    vec4 stone = texture2D(inlay,.5+disk/4.7);
    color = mix(color,stone.rgb*(.5+.62*marble),stone.a);
    // Fine paired brass fillets border the walking strip between planters.
    float dist = abs(abs(point.x)-2.41);
    float line = 1.-smoothstep(.009,.01+aa.x*1.35,abs(dist-.038));
    color = mix(color,vec3(.51,.308,.103),.88*line);
    vec3 light = texture2D(pool,vec2(.5+point.x/30.,-point.z/30.)).rgb;
    // Stone catches the low morning light in the door opening. Project the
    // edges of the panes and long bronze handles onto the marble, widening
    // the penumbra as the beam travels toward the chandelier.
    float reach = max(0.,-point.z);
    float soft = .025 + .037*reach;
    float across = abs(point.x - .68*reach);
    float poolWidth = 1.-smoothstep(3.94-soft,3.94+soft,across);
    float mullion = abs(mod(across+1.,2.)-1.);
    float shaft = poolWidth * (1.-smoothstep(.1,7.3,reach));
    shaft *= .16+.84*smoothstep(.026,.061+soft,mullion);
    float bevel = max(seam.x,seam.y);
    vec3 radiance = color*(light*1.33 + vec3(.69,.47,.25)*shaft);
    radiance += vec3(.075,.052,.032)*bevel*shaft*(1.-stone.a);
    gl_FragColor = vec4(radiance,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function lightHall(kit, hall) {
  const pool = painted(768, 768, floorLight);
  const inlay = painted(1024, 1024, lotusInlay);
  pool.anisotropy = 1;
  kit.owned.push(pool, inlay);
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
    if (id === "polished") material.uniforms.inlay = { value: inlay };
    surfaces.set(original, material);
    kit.owned.push(material);
  }
  for (const mesh of hall.children) {
    const material = surfaces.get(mesh.material);
    if (material) mesh.material = material;
  }
}
