import { roadPaint } from "./avenue.js";

// The worker and the fallback run the same seeded paint routines.
function surface(width, height) {
  const canvas = typeof document === "undefined"
    ? new OffscreenCanvas(width, height)
    : Object.assign(document.createElement("canvas"), { width, height });
  return canvas.getContext("2d", { willReadFrequently: true });
}

// Repeating honed granite slabs with a lighter double border and hairline
// grout. Draw one repeat and let mipmaps filter the distant paving.
function paving() {
  const width = 768;
  const ctx = surface(width, width);
  const n = 8,
    tile = width / n;
  let seed = 53;
  const sample = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  ctx.fillStyle = "#20212b";
  ctx.fillRect(0, 0, width, width);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const level = 66 + 16 * sample();
      ctx.fillStyle = `rgb(${level},${level - 4},${level + 1})`;
      ctx.fillRect(i * tile + 1, j * tile + 1, tile - 2, tile - 2);
    }
  for (const inset of [0.5, 1]) {
    ctx.strokeStyle = inset === 1 ? "#605956" : "#706666";
    ctx.lineWidth = tile * (inset === 1 ? 0.28 : 0.027);
    ctx.strokeRect(inset * tile, inset * tile, width - 2 * inset * tile, width - 2 * inset * tile);
  }
  const pixels = ctx.getImageData(0, 0, width, width);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const noise = (sample() - 0.5) * 20;
    for (let j = 0; j < 3; j++) pixels.data[i + j] += noise;
  }
  return pixels;
}

// Combine paint, weathering and dappled light into one road surface.
function avenue(crowns) {
  const w = 320, h = 4096;
  const ctx = surface(w, h);
  ctx.fillStyle = "#646269";
  ctx.fillRect(0, 0, w, h);
  roadPaint(ctx, w, h);
  const map = ctx.getImageData(0, 0, w, h);
  // Use the tree texture as a light mask along both shoulders.
  for (let i = 0; i < h; i += 612) ctx.drawImage(crowns, -145, i, 635, 612);
  const canopy = ctx.getImageData(0, 0, w, h).data;
  let seed = 184;
  for (let i = 0; i < map.data.length; i += 4) {
    const x = (i / 4) % w,
      y = Math.floor(i / (4 * w));
    const edge = Math.abs((2 * x) / w - 1);
    const cast = Math.sin(y * 0.032 + x * 0.017) + Math.cos(y * 0.0081 - x * 0.021);
    const shade = Math.max(0, Math.min(1, 0.38 * edge + 0.41 * cast + 0.74 - canopy[i + 1] * 0.009));
    const grain = 29 * ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);
    for (let k = 0; k < 3; k++) {
      map.data[i + k] = map.data[i + k] * (1.19 - 0.082 * k - shade * (0.69 - 0.14 * k)) + grain;
    }
  }
  return map;
}

export function paintRoads(crowns) {
  return { paving: paving(), asphalt: avenue(crowns) };
}
