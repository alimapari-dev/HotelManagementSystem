import { crescentChair, pendant } from "./suiteFinishes.js";
import { greenery } from "./studio.js";

// The open bay faces into the entry aisle. The drawer fronts, shelf
// edges and hanging rail share the same recess as the clothes hangers.
export function entryWardrobe(layer) {
  const { box, cyl, round } = layer;
  box("teak",-2.656,1.33,-.882,.049,2.592,1.29);
  for (const z of [-1.515,-.882,-.249]) box("oak",-2.438,1.33,z,.482,2.592,.034);
  for (const y of [.091,.682,2.238,2.61]) box("oak",-2.438,y,-.882,.482,.043,1.283);
  box("brushed",-2.232,2.205,-1.196,.042,.013,.583);
  box("shade",-2.24,2.199,-1.196,.015,.011,.571);
  for (const y of [.247,.528]) {
    box("teak",-2.205,y,-1.198,.038,.269,.58);
    box("brushed",-2.174,y+.04,-1.198,.031,.018,.179);
  }
  cyl("brushed",-2.41,1.995,-1.195,.027,.606,.027,0,Math.PI/2);
  for (const z of [-1.378,-1.301,-1.177]) {
    cyl("brushed",-2.41,1.945,z,.01,.127,.01);
    for (const d of [-1,1]) round("oak",-2.41+d*.095,1.844,z,.213,.033,.028,0,0,-d*.383);
    cyl("brushed",-2.41,1.796,z,.012,.375,.012,0,0,Math.PI/2);
  }
  for (const y of [2.296,2.381]) round("linen",-2.422,y,-1.198,.353,.084,.468);
  box("oak",-2.194,1.352,-.566,.043,2.52,.595);
  box("brushed",-2.169,1.352,-.566,.01,2.444,.521);
  box("glass",-2.157,1.352,-.566,.016,2.401,.49);
  cyl("brushed",-2.116,1.26,-.827,.022,.597,.022);
  for (const y of [.99,1.53]) box("brushed",-2.144,y,-.827,.069,.02,.02);
}

// Joinery for the bedroom in the illustrated suite. The window and door
// stay on opposite walls, leaving an open path to the seating area.
export function compactSuite(kit, g, cap, roof, table) {
  const { box, round, cyl, foot, panel } = g;
  const bedZ = -3.21;
  const pair = [-1, 1];

  // Channel-upholstered headboard and bronze-edged nightstands.
  box("rug", -1.22, .019, bedZ, 2.97, .028, 3.06);
  box("oak", -2.63, .787, bedZ, .11, 1.535, 3.26);
  box("shade", -2.569, 1.549, bedZ, .038, .025, 3.23);
  for (let i = -5; i <= 5; i++) {
    round("sand", -2.507, 1.002, bedZ + i * .179, .126, .977, .176);
  }
  for (const s of pair) {
    const z = bedZ + 1.22 * s;
    round("oak", -2.326, .369, z, .47, .347, .49);
    round("travertine", -2.323, .559, z, .49, .053, .505);
    box("metal", -2.324, .527, z, .495, .016, .509);
    for (const y of [.296, .443]) {
      box("teak", -2.086, y, z, .036, .137, .423);
      box("metal", -2.067, y + .024, z, .027, .014, .126);
    }
    foot(-2.32, z, .85, .8, .04);
    pendant(kit, g, -2.32, z);
  }
  // Desk phone with a tilted dial pad and a handset in its cradle.
  round("iron",-2.303,.623,-2.012,.218,.073,.209);
  round("black",-2.3,.661,-2.012,.211,.026,.202,0,0,-.134);
  round("black",-2.3,.705,-1.943,.232,.044,.06,0,0,-.134);
  for (const s of pair) round("iron",-2.3+s*.089,.687-s*.012,-1.943,.067,.065,.064);
  box("sea",-2.361,.686,-2.043,.043,.006,.086,0,0,-.134);
  for (let i=0;i<4;i++) for (let j=-1;j<=1;j++)
    box(i===3 && !j ? "sand" : "ivory",-2.302+i*.024,.68-.0032*i,-2.043+j*.025,.016,.007,.018);
  cyl("brushed", -2.32, .594, -4.41, .142, .013, .142);
  cyl("clear", -2.32, .665, -4.41, .096, .135, .089);
  cyl("brushed", -2.32, .734, -4.41, .097, .004, .097);
  box("bronze", -2.558, .78, -1.99, .032, .111, .213);
  for (const s of pair) box("black", -2.538, .78, -1.99 + .036 * s, .012, .042, .015);

  // A bench at the entrance, curved lounge chair and stone-topped tea table.
  crescentChair(kit, g, .39, -4.64);
  table(g, 1.29, -4.36, .595);
  cyl("brushed", 1.29, .067, -4.36, .45, .037, .45);
  cyl("travertine", 1.29, .24, -4.36, .312, .4, .312);
  for (const s of pair) {
    round("oak", -1.46 + s * .45, .19, -.395, .082, .38, .373);
    round("metal", -1.46 + s * .45, .054, -.395, .09, .042, .383);
  }
  round("oak", -1.46, .313, -.395, 1.38, .084, .54);
  round("sand", -1.46, .405, -.395, 1.409, .153, .547);
  for (let i = -2; i <= 2; i++) round("linen", -1.46 + i * .26, .48, -.395, .249, .062, .505);
  foot(-1.46, -.395, 1.9, .83);
  box("sea", -1.08, .527, -.395, .26, .031, .305, -.19);
  box("ivory", -1.08, .546, -.395, .244, .016, .289, -.19);
  box("sea", -1.08, .558, -.395, .26, .01, .305, -.19);

  // Duct grille in the window pelmet and a pair of recessed reading lights.
  box("sand", .17, 2.643, -5.288, 1.57, .393, .207);
  box("bronze", .17, 2.623, -5.174, 1.398, .253, .032);
  for (let i = 0; i < 6; i++) box("iron", .17, 2.529 + i * .037, -5.152, 1.34, .021, .038);
  box("shade", .17, 2.445, -5.204, 1.53, .015, .055);
  for (const x of [-.63, 1.53]) {
    roof.cyl("metal", x, 2.82, -1.63, .14, .06, .14);
    roof.cyl("glow", x, 2.782, -1.63, .104, .025, .104);
  }

  // Writing desk with brass pulls, splayed trestles and an open folio.
  round("oak",1.68,.747,-.417,1.685,.066,.647);
  round("sand",1.55,.782,-.43,.875,.008,.432);
  box("brushed",1.68,.706,-.418,1.62,.017,.608);
  for (const s of pair) {
    const x = 1.68+s*.692;
    for (const d of pair) round("teak",x,.372,-.417+d*.21,.056,.718,.054,0,d*.116,-s*.093);
    box("brushed",x,.142,-.41,.022,.031,.469);
    round("teak",1.68+s*.379,.651,-.43,.743,.095,.547);
    box("metal",1.68+s*.379,.641,-.716,.176,.017,.033);
    box("ivory",1.53+s*.085,.796,-.435,.167,.011,.238,.048,0,s*.041);
  }
  cyl("brushed",1.024,.807,-.37,.184,.046,.184);
  cyl("brushed",1.024,.998,-.37,.018,.395,.018);
  cyl("shade",1.024,1.183,-.37,.17,.129,.279);
  panel("light",1.024,1.155,-.45,.897,.749,Math.PI);
  cyl("iron",1.763,.792,-.435,.01,.151,.01,-.21,Math.PI/2);
  cyl("brushed",1.751,.792,-.378,.011,.029,.011,-.21,Math.PI/2);
  // A porcelain cup with a coffee surface, handle and stepped saucer.
  cyl("ivory",2.195,.789,-.457,.18,.016,.18);
  cyl("ivory",2.195,.837,-.457,.096,.083,.096);
  cyl("coffee",2.195,.879,-.457,.085,.002,.085);
  for (const y of [.812,.861]) round("ivory",2.255,y,-.457,.046,.011,.015);
  round("ivory",2.277,.837,-.457,.014,.056,.015);
  // A small carafe and cup add a lived-in hospitality detail to the desk.
  round("travertine",1.76,.792,-.58,.40,.02,.23);
  cyl("clear",1.64,.895,-.58,.058,.15,.058);
  cyl("water",1.64,.875,-.58,.048,.06,.048);
  cyl("clear",1.64,.99,-.58,.034,.055,.034);
  cyl("brushed",1.64,1.018,-.58,.038,.012,.038);
  cyl("ivory",1.92,.806,-.58,.09,.018,.09);
  cyl("ivory",1.92,.845,-.58,.045,.06,.045);
  cyl("coffee",1.92,.876,-.58,.041,.003,.041);
  for (const s of pair) for (const d of pair)
    round("coffee",1.521+s*.188,.223,-1.015+d*.171,.037,.44,.038,0,d*.141,-s*.127);
  round("sand",1.521,.45,-1.015,.499,.11,.478);
  for(const s of pair) round("oak",1.521+s*.184,.662,-1.207,.033,.479,.032,0,-.141);
  round("linen",1.521,.807,-1.236,.47,.248,.11,0,-.13);
  foot(1.52,-1.04,.91,.9);
  // A fitted luggage rack and leather case with a double seam and straps.
  round("coffee",-1.699,.647,-.384,.701,.263,.411);
  round("bronze",-1.699,.665,-.384,.705,.014,.415);
  for (const s of pair) {
    round("brushed",-1.699+s*.215,.647,-.384,.033,.268,.417);
    box("bronze",-1.699+s*.215,.652,-.598,.049,.061,.012);
    cyl("brushed",-1.699+s*.097,.822,-.384,.019,.102,.019);
  }
  round("coffee",-1.699,.873,-.384,.237,.042,.049);
  foot(-1.78,-.53,1.34,1.12);

  // Router and joinery sit on the same sideboard as the television.
  round("ivory", 2.292, .516, -2.50, .201, .092, .348);
  for (const s of pair) cyl("bronze", 2.366, .656, -2.50 + .124 * s, .014, .223, .014);
  for (let i = 0; i < 3; i++) box("glow", 2.19, .521, -2.47 - i * .027, .005, .012, .014);
  // The planter keeps a visible silhouette against the glass on the lift.
  cyl("bronze", 2.01, .082, -4.814, .31, .131, .31);
  cyl("sea", 2.01, .288, -4.814, .381, .341, .381);
  cyl("metal", 2.01, .46, -4.814, .389, .021, .389);
  greenery(g, 2.01, .422, -4.814, 1.45, 2);
}
