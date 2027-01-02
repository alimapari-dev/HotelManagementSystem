// Metres along and across the avenue, in the same frame as the road mesh.
// Local +u faces the hotel. Left-hand traffic in those lanes travels toward +v.
export const bearing = Math.PI / 2 - .053;
export const streetPoint = (u, v) => [
  u * Math.cos(bearing) + v * Math.sin(bearing),
  49 - u * Math.sin(bearing) + v * Math.cos(bearing),
];

export function roadPaint(ctx, w, h) {
  ctx.save();
  ctx.scale(w / 13, h / 208);
  ctx.translate(6.5, 104);
  let seed = 375;
  const roll = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  // Saw cuts, utility reinstatements, and the two wheel paths in each lane.
  for (let i = 0; i < 58; i++) {
    const u = roll() * 12 - 6, v = roll() * 208 - 104;
    ctx.fillStyle = i % 2 ? "#c2ae9b22" : "#2c293532";
    ctx.fillRect(u - .5, v, .75 + 1.6 * roll(), .4 + roll() * 5);
    ctx.beginPath();
    ctx.moveTo(u, v);
    for (let k = 0; k < 15; k++) ctx.lineTo(u + k * .09 + roll() * .24, v + k * .2 + roll() * .4);
    ctx.strokeStyle = "#1c162277";
    ctx.lineWidth = .021 + roll() * .032;
    ctx.stroke();
  }
  for (const s of [-1, 1]) {
    for (const offset of [.72, 2.58, 3.78, 5.61]) {
      const u = s * offset;
      const wear = ctx.createLinearGradient(u - .49, 0, u + .49, 0);
      wear.addColorStop(0, "#48393100");
      wear.addColorStop(.5, "#261f2a53");
      wear.addColorStop(1, "#48393100");
      ctx.fillStyle = wear;
      ctx.fillRect(u - .49, -104, .98, 208);
    }
    ctx.save();
    ctx.scale(s, s);
    ctx.translate(0, s * 8.2);
    ctx.fillStyle = "#e5dfcc";
    // Set the stop bars back from the crossing on each approach.
    ctx.fillRect(.15, -3.23, 5.87, .32);
    for (let i = 0; i < 8; i++) ctx.fillRect(.28 + i * .75, -1.72, .4, 3.44);
    for (let v = -116; v < 116; v += 6.1) {
      if (v < -6 || v > 2) ctx.fillRect(3.1, v, .139, 2.68);
    }
    for (const u of [1.62, 4.7]) {
      for (const v of [-78, -46, -10.2, 38, 76]) {
        ctx.fillRect(u - .095, v, .19, 2.25);
        ctx.beginPath();
        ctx.moveTo(u - .58, v + 2.18);
        ctx.lineTo(u, v + 3.61);
        ctx.lineTo(u + .58, v + 2.18);
        ctx.lineTo(u, v + 2.49);
        ctx.fill();
      }
    }
    ctx.fillStyle = "#d7b471";
    for (const [a,b] of [[-116,-2.1],[2.1,116]]) ctx.fillRect(.067, a, .112, b-a);
    for (let v = -116; v < 116; v += 4.1) {
      ctx.fillStyle = "#ecbd54";
      ctx.fillRect(.19, v, .135, .156);
    }
    ctx.restore();
    ctx.fillStyle = "#dfd8c399";
    ctx.fillRect(s * 6 - .054, -104, .108, 208);
    // Subtle curbstone edge bevel and joint ticks for sharper foreground framing.
    ctx.fillStyle = "#cfc6b444";
    ctx.fillRect(s * 6.46 - .06, -104, .12, 208);
    ctx.fillStyle = "#1f1a2438";
    for (let v = -102; v < 104; v += 3.2) {
      ctx.fillRect(s * 6.32 - .12, v, .24, .035);
    }
    for (let v = -103; v < 103; v += 9.5) {
      const u = 6.3 * s - .175;
      ctx.fillStyle = "#262324";
      ctx.fillRect(u, v, .35, .87);
      ctx.fillStyle = "#747370";
      for (let k = 0; k < 8; k++) ctx.fillRect(u, v + k * .105, .35, .037);
    }
  }
  ctx.restore();
}
