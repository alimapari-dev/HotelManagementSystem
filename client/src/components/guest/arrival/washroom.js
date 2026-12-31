import * as T from "three";
import { Reflector } from "three/examples/jsm/objects/Reflector.js";
import { greenery } from "./studio.js";

// Spin successive oval profiles through a full turn. The rim rolls back
// inwards and down into the bowl. No opaque cap across the opening.
function vessel(kit, group, x, y, z, width, depth, profile, power = .78) {
  const pos = [], colors = [], indices = [], segments = 56;
  const bend = n => Math.sign(n) * Math.abs(n) ** power;
  for (const [i, [h, radius, tint = 1]] of profile.entries()) {
    for (let j = 0; j < segments; j++) {
      const a = j * Math.PI * 2 / segments;
      pos.push(bend(Math.sin(a))*width*radius/2, h, bend(Math.cos(a))*depth*radius/2);
      colors.push(tint,tint,tint);
      if (!i) continue;
      const b = i*segments + j, c = i*segments + (j+1)%segments;
      indices.push(b-segments,c-segments,b, b,c-segments,c);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos,3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new T.Mesh(geo,kit.m.porcelain);
  mesh.position.set(x,y,z);
  mesh.castShadow = mesh.receiveShadow = true;
  group.root.add(mesh);
  kit.owned.push(geo);
}

function pipe(kit, g, coords, radius, material = "brushed") {
  const line = new T.CatmullRomCurve3(coords.map(p => new T.Vector3(...p)));
  const geo = new T.TubeGeometry(line, 24, radius, 10, false);
  const mesh = new T.Mesh(geo,kit.m[material]);
  mesh.castShadow = true;
  kit.owned.push(geo);
  g.root.add(mesh);
}

function bottles(g, x, y, z) {
  for (let i=0;i<3;i++) {
    const offset = z + (i-1)*.083, h = [.128,.163,.147][i];
    g.cyl(i === 1 ? "ivory" : "amber", x,y+h/2,offset,.061,h,.061);
    g.cyl("linen", x,y+h*.51,offset,.062,.055,.062);
    g.cyl("brushed", x,y+h+.01,offset,.029,.023,.029);
    g.box("bronze", x-.014,y+h+.028,offset,.059,.012,.015);
  }
}

function vanity(kit, g, wall) {
  const {box,round,cyl} = g;
  // Two drawers per basin with recessed finger pulls and a lit toe kick.
  box("oak",5.34,.498,-2.79,.555,.581,1.87);
  box("shade",5.12,.196,-2.79,.047,.018,1.78);
  for (const z of [-3.26,-2.32]) {
    for (const y of [.355,.639]) {
      round("teak",5.043,y,z,.044,.269,.92);
      box("brushed",5.014,y+.084,z,.027,.017,.30);
    }
    vessel(kit,g,5.26,.827,z,.41,.635,
      [[0,.68,.62],[.018,.8,.76],[.098,.98],[.131,1],[.14,.99],[.143,.954],
       [.136,.921],[.10,.89,.91],[.046,.725,.64],[.029,.54,.58],[.026,0,.57]],.74);
    cyl("brushed",5.26,.857,z,.052,.009,.052);
    pipe(kit,g,[[5.525,.83,z],[5.525,1.073,z],[5.494,1.126,z],[5.421,1.132,z],
      [5.352,1.119,z],[5.344,1.077,z]],.015);
    cyl("brushed",5.526,.858,z,.049,.09,.049);
    box("brushed",5.525,.936,z+.05,.018,.015,.112);
    wall.box("sconce",5.583,1.654,z,.025,1.16,.036);
  }
  round("stone",5.327,.805,-2.79,.677,.055,1.96);
  box("brushed",5.332,.775,-2.79,.666,.011,1.953);
  round("travertine",5.187,.85,-2.79,.187,.035,.294);
  bottles(g,5.199,.868,-2.79);
  wall.box("shade",5.592,1.676,-2.79,.044,1.132,1.865);
  wall.box("brushed",5.556,1.676,-2.79,.04,1.087,1.825);
  wall.box("glass",5.53,1.676,-2.79,.015,1.045,1.789);
  const plane = new T.PlaneGeometry(1.788,1.046);
  const mirror = new Reflector(plane, {textureWidth: 896, textureHeight: 528, color: 0xbfc7ce,
    multisample: 0, clipBias: .003});
  mirror.position.set(5.518,1.676,-2.79);
  mirror.rotation.y = -Math.PI/2;
  mirror.layers.set(1);
  wall.root.add(mirror);
  kit.owned.push(plane,mirror);
  for (const z of [-3.818,-1.762]) {
    wall.cyl("brushed",5.481,1.7,z,.074,.84,.074);
    wall.cyl("sconce",5.467,1.7,z,.088,.747,.088);
    wall.panel("light",5.43,1.7,z,.53,1.47,-Math.PI/2);
  }
  return mirror;
}

function bath(kit, g) {
  const {cyl,box,round,foot} = g;
  vessel(kit,g,4.18,.058,-4.49,1.848,.885,
    [[0,.78,.36],[.019,.816,.58],[.11,.847,.77],[.47,.987],[.548,1],[.576,.997],
     [.587,.978],[.586,.947],[.57,.923],[.515,.905,.91],[.225,.785,.73],
     [.16,.731,.61],[.128,.636,.56],[.112,.46,.56],[.112,0,.54]],.87);
  foot(4.18,-4.49,2.55,1.36,.059);
  cyl("brushed",4.18,.176,-4.49,.071,.009,.071);
  cyl("brushed",3.131,.081,-4.51,.156,.046,.156);
  pipe(kit,g,[[3.13,.089,-4.51],[3.13,.769,-4.51],[3.16,.886,-4.51],
    [3.258,.922,-4.51],[3.404,.912,-4.51],[3.45,.844,-4.51]],.024);
  cyl("brushed",3.13,.685,-4.45,.051,.144,.051,0,Math.PI/2);
  // Slatted oak bath caddy and a pair of rolled hand towels.
  for (let i=-3;i<=3;i++) box("teak",4.642+i*.051,.668,-4.49,.047,.037,.932);
  for (let i=0;i<2;i++) {
    const z = -4.55+i*.155;
    cyl("towel",4.65,.757,z,.136,.284,.136,0,0,Math.PI/2);
    cyl("sand",4.65,.757,z,.138,.044,.138,0,0,Math.PI/2);
    // The visible ends curl into successive layers of rolled terry.
    for (const s of [-1,1]) {
      const x = 4.65+s*.142;
      for (let k=0;k<3;k++) {
        const size = .108-k*.035;
        cyl("sand",x+s*.004*k,.757,z,size,.003,.003+size,0,0,Math.PI/2);
        cyl("towel",x+s*(.002+.004*k),.757,z,size-.009,.004,size-.009,0,0,Math.PI/2);
      }
    }
  }
  round("oak",5.352,.371,-4.398,.395,.075,.484);
  for (const x of [5.207,5.502]) box("teak",x,.212,-4.398,.031,.319,.394);
  bottles(g,5.351,.413,-4.398);
  // A small glazed planter sits in the end of the tub recess.
  cyl("brushed",5.335,.095,-5.023,.251,.074,.251);
  cyl("sea",5.335,.278,-5.023,.318,.306,.318);
  cyl("brushed",5.335,.427,-5.023,.324,.024,.324);
  cyl("coffee",5.335,.44,-5.023,.311,.009,.311);
  greenery(g,5.335,.436,-5.023,1.014);
}

function toilet(kit, g, front) {
  front.box("stone",3.69,.629,-.177,1.186,1.16,.238);
  front.box("brushed",3.75,.921,-.309,.243,.158,.024);
  for (const sign of [-1,1])
    front.cyl("bronze",3.75+sign*.054,.922,-.324,sign < 0 ? .065 : .09,.014,sign < 0 ? .065 : .09,0,Math.PI/2);
  vessel(kit,g,3.75,.115,-.565,.408,.59,
    [[0,.53,.52],[.055,.68,.77],[.148,.929],[.255,1],[.313,.984],[.318,.915],
      [.289,.809],[.171,.675,.61],[.094,.34,.32],[.09,0,.34]]);
  vessel(kit,g,3.75,.446,-.574,.408,.553,
    [[0,.94,.7],[.009,1],[.035,.992],[.039,.943],[.039,.776],[.03,.726],[.005,.74,.77],[0,.94,.7]]);
  g.cyl("water",3.75,.237,-.565,.218,.007,.301);
  g.round("ivory",3.75,.311,-.327,.341,.238,.133);
  g.foot(3.75,-.553,.78,.95,.059);
  front.box("brushed",3.222,.692,-.321,.021,.022,.094);
  front.cyl("brushed",3.312,.692,-.359,.029,.211,.029,0,0,Math.PI/2);
  front.cyl("towel",3.312,.692,-.359,.122,.146,.122,0,0,Math.PI/2);
  front.box("linen",3.312,.608,-.419,.136,.141,.006);
}

function shower(kit,g,screen) {
  const {box,cyl} = g;
  box("travertine",5.026,.073,-.861,1.199,.035,1.548);
  box("iron",5.03,.094,-.197,.774,.006,.063);
  for(let i=-9;i<=9;i++) box("brushed",5.03+i*.039,.099,-.197,.01,.005,.062);
  // Door opening on the left, fixed sidelight and a hinged glass return.
  for (const x of [4.427,5.616]) screen.box("brushed",x,1.18,-1.631,.023,2.22,.026);
  screen.box("clear",5.022,1.182,-1.632,1.181,2.214,.018);
  screen.box("clear",4.427,1.182,-.848,.018,2.214,1.527);
  screen.box("brushed",5.022,2.283,-1.632,1.201,.025,.025);
  screen.box("brushed",4.427,2.283,-.846,.024,.025,1.584);
  screen.box("brushed",4.427,1.183,-.61,.02,2.215,.02);
  for (const y of [.55,1.73]) screen.box("brushed",4.427,y,-.61,.055,.093,.119);
  screen.box("brushed",4.38,1.128,-1.479,.026,.38,.028);
  for (const y of [.976,1.284]) screen.box("brushed",4.405,y,-1.479,.078,.022,.028);
  cyl("brushed",5.48,1.417,-.85,.037,1.513,.037);
  pipe(kit,g,[[5.48,1.849,-.85],[5.48,2.16,-.85],[5.429,2.261,-.85],
    [5.14,2.266,-.85],[5.064,2.218,-.85],[5.063,2.155,-.85]],.019);
  cyl("brushed",5.06,2.146,-.85,.358,.04,.358);
  cyl("iron",5.06,2.124,-.85,.321,.012,.321);
  box("brushed",5.49,1.167,-.85,.119,.084,.411);
  for (const z of [-.976,-.724]) cyl("bronze",5.429,1.17,z,.061,.064,.061,0,0,Math.PI/2);
  pipe(kit,g,[[5.43,1.13,-.94],[5.35,.586,-1.015],[5.42,.509,-1.148],
    [5.49,1.08,-1.24],[5.478,1.482,-1.29]],.01,"bronze");
  cyl("brushed",5.479,1.563,-1.291,.037,.232,.037);
  cyl("brushed",5.456,1.709,-1.291,.103,.052,.103,0,0,Math.PI/2);
  box("travertine",5.464,1.196,-.314,.283,.042,.406);
  bottles(g,5.43,1.22,-.314);
}

export function washroom(kit, { bathtub = true, window = true } = {}) {
  const g=kit.group(), roof=kit.group(), wall=kit.group(), front=kit.group(),
    back=kit.group(), divider=kit.group(), screen=kit.group();
  kit.material("porcelain",{color:0xf5f3ea,roughness:.205,vertexColors:true,side:T.DoubleSide});
  kit.material("amber",{color:0x513224,roughness:.26});
  kit.material("towel",{color:0xece4d7,roughness:.97,bumpMap:kit.m.linen.bumpMap,bumpScale:.009});
  // Limestone tile field with narrow grout joints and a brass threshold.
  g.box("coffee",4.225,-.105,-2.7,2.95,.261,5.4);
  g.box("sand",4.225,.031,-2.7,2.95,.022,5.4);
  for (let x=0;x<5;x++) for (let z=0;z<9;z++)
    g.box("stone",3.045+x*.59,.045,-.3-z*.6,.584,.025,.595,(x+z)%2*Math.PI);
  g.box("brushed",2.75,.046,-1.42,.078,.034,1.04);
  g.round("towel",4.514,.072,-2.79,.641,.028,1.596);
  for (const z of [-3.47,-2.11]) g.box("sand",4.514,.089,z,.59,.004,.022);
  wall.box("travertine",5.7,1.5,-2.7,.13,3,5.4);
  front.box("stone",4.225,1.5,0,2.95,3,.13);
  for(const z of [-.07,-1.668,-3.914,-5.33])
    wall.box("brushed",5.62,1.5,z,.021,3,.024);
  back.box("stone",4.225,.418,-5.4,2.95,.836,.137);
  back.box("oak",4.225,2.841,-5.4,2.95,.318,.144);
  if (window) {
    back.box("clear",4.225,1.757,-5.4,2.95,1.843,.043);
    back.panel("vista",4.225,1.757,-5.425,2.95,1.843);
    for (let i=0;i<4;i++) back.box("bronze",2.77+i*.969,1.757,-5.4,.033,1.843,.106);
    back.box("travertine",4.225,.833,-5.326,2.942,.06,.276);
    // Raised blind with overlapping folds, weighted hem, and pull cord.
    for (let i=0;i<5;i++)
      back.round("towel",4.22,2.695-.063*i,-5.298+i*.011,2.75,.092,.056);
    back.box("brushed",4.22,2.392,-5.252,2.733,.018,.035);
    for (const x of [2.876,2.895]) back.cyl("sand",x,2.121,-5.249,.006,.66,.006);
    back.cyl("brushed",2.886,1.772,-5.249,.029,.068,.029);
  } else {
    // Keep the interior bath wall calm and architectural when it has no view.
    back.box("travertine",4.225,1.5,-5.315,2.68,2.56,.07);
    back.box("oak",4.225,1.5,-5.266,2.49,2.39,.026);
    for (let i=-7;i<=7;i++) {
      const x=4.225+i*.166;
      back.box(i%2 ? "brushed" : "shade",x,1.5,-5.244,.012,2.27,.024);
    }
    back.box("brushed",4.225,2.693,-5.225,2.54,.024,.07);
    back.box("brushed",4.225,.307,-5.225,2.54,.024,.07);
  }
  // The partition is built once in the bedroom wall group. This return
  // adds a recessed towel niche on its bathroom face.
  divider.box("oak",2.857,1.59,-3.12,.103,1.89,1.12);
  divider.box("travertine",2.919,1.59,-3.12,.03,1.78,1.036);
  for (const y of [1.316,1.97]) {
    divider.cyl("brushed",3.043,y,-3.12,.031,.93,.031,0,Math.PI/2);
    for (const s of [-1,1]) divider.box("brushed",2.985,y,-3.12+s*.431,.141,.032,.031);
    divider.cyl("towel",3.043,y,-3.12,.081,.665,.081,0,Math.PI/2);
    divider.round("towel",3.016,y-.198,-3.12,.028,.405,.665);
    divider.round("towel",3.068,y-.245,-3.12,.035,.505,.665);
    for (const h of [.426,.447]) divider.box("sand",3.088,y-h,-3.12,.006,.009,.649);
  }
  roof.box("cream",4.225,2.98,-2.7,2.95,.14,5.4);
  for(const z of [-1.02,-2.7,-4.38]) roof.cyl("sconce",4.22,2.895,z,.127,.047,.127);
  for (const x of [2.91,5.54]) roof.box("shade",x,2.899,-2.7,.039,.023,5.24);
  const mirror = vanity(kit,g,wall);
  if (bathtub) bath(kit,g);
  else {
    // Compact rooms use a built-in linen cabinet in place of a tub.
    g.box("oak",4.225,.747,-4.73,1.72,1.33,.52);
    g.box("travertine",4.225,1.427,-4.73,1.79,.055,.59);
    g.box("metal",4.225,1.382,-4.73,1.78,.018,.59);
    g.box("shade",4.225,.39,-4.455,1.5,.022,.02);
    for (const y of [.45,.92]) {
      g.box("brushed",4.225,y,-4.455,1.48,.018,.02);
      for (const x of [3.91,4.225,4.54])
        g.round("towel",x,y+.119,-4.62,.26,.22,.23);
    }
    g.cyl("brushed",5.335,.095,-5.023,.251,.074,.251);
    g.cyl("sea",5.335,.278,-5.023,.318,.306,.318);
    g.cyl("brushed",5.335,.427,-5.023,.324,.024,.324);
    g.cyl("coffee",5.335,.44,-5.023,.311,.009,.311);
    greenery(g,5.335,.436,-5.023,1.014);
  }
  toilet(kit,g,front);
  shower(kit,g,screen);
  return { base:g.finish(), roof:roof.finish(), screen:screen.finish(), mirror,
    walls: [wall.finish(),front.finish(),back.finish(),divider.finish()] };
}
