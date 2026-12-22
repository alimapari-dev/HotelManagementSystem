// Regenerate the lightweight textures with node client/tools/guest/compact.mjs.
// Originals stay available for the larger displays and the shared hotel editor.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import { FloatType } from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";

const assets = new URL("../../public/assets/", import.meta.url);
const target = new URL("arrival/compact/", assets);
await mkdir(target, { recursive: true });

// Filter radiance in linear space, preserving the bright highlights for PMREM.
// Encode literal Radiance scanlines, no codec or decoder added to the client.
const input = await readFile(new URL("hotel/sunrise.hdr", assets));
const { data, width, height } = new HDRLoader().setDataType(FloatType).parse(
  input.buffer.slice(input.byteOffset, input.byteOffset + input.byteLength),
);
const w = width / 2, h = height / 2;
const hdr = [Buffer.from(`#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y ${h} +X ${w}\n`)];
for (let y = 0; y < h; y++) {
  const row = Buffer.alloc(w * 4);
  for (let x = 0; x < w; x++) {
    const rgb = [0, 1, 2].map(c => {
      const i = (y * width + x) * 8 + c;
      return (data[i] + data[i + 4] + data[i + 4 * width] + data[i + 4 * width + 4]) / 4;
    });
    const e = Math.floor(Math.log2(Math.max(...rgb, 1e-20))) + 1;
    rgb.forEach((v, c) => row[c * w + x] = Math.min(255, Math.round(v * 2 ** (8 - e))));
    row[3 * w + x] = e + 128;
  }
  hdr.push(Buffer.from([2, 2, w >> 8, w & 255]));
  for (let i = 0; i < row.length; i += 128) {
    const chunk = row.subarray(i, i + 128);
    hdr.push(Buffer.from([chunk.length]), chunk);
  }
}
await writeFile(new URL("sunrise.hdr", target), Buffer.concat(hdr));

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  for (const [id, size] of Object.entries({
    "court-day": 1280, wings: 592, crowns: 512, branches: 680, district: 1240, cloud: 1024, cloudbank: 1240,
    treetops: 704, flats: 512, evening: 960, rain: 480, palm: 420, jasmine: 432,
    orchid: 440, heliconia: 420, interiors: 832, outlook: 1114,
    calacatta: 672, grove: 1024, runner: 432,
  })) {
    const bytes = await readFile(new URL("arrival/" + id + ".webp", assets));
    const result = await page.evaluate(async ([source, size]) => {
      const im = new Image();
      im.src = "data:image/webp;base64," + source;
      await im.decode();
      const c = document.createElement("canvas");
      c.width = size;
      c.height = Math.round(size * im.height / im.width);
      const ctx = c.getContext("2d");
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(im, 0, 0, c.width, c.height);
      return c.toDataURL("image/webp", 0.86).split(",")[1];
    }, [bytes.toString("base64"), size]);
    await writeFile(new URL(id + ".webp", target), Buffer.from(result, "base64"));
  }
} finally {
  await browser.close();
}
