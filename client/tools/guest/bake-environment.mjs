// Run after updating compact/sunrise.hdr or Three.js. Bake the exact linear
// half-float CubeUV texture that WebGLCubeUVMaps would create on each visit.
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { deflateSync } from "node:zlib";
import { chromium } from "playwright-core";
import { sunriseTexture } from "../../src/components/guest/arrival/environment.js";

const root = new URL("../../", import.meta.url);
const sources = {
  "/three.module.js": "node_modules/three/build/three.module.js",
  "/three.core.js": "node_modules/three/build/three.core.js",
  "/RGBELoader.js": "node_modules/three-stdlib/loaders/RGBELoader.js",
  "/sunrise.hdr": "public/assets/arrival/compact/sunrise.hdr",
};
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage();
  await page.route("**/*", async route => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/") return route.fulfill({
      contentType: "text/html",
      body: '<script type="importmap">{"imports":{"three":"/three.module.js"}}</script>',
    });
    if (!Object.hasOwn(sources, path)) return route.abort();
    await route.fulfill({
      contentType: path.endsWith(".js") ? "text/javascript" : "application/octet-stream",
      body: await readFile(new URL(sources[path], root)),
    });
  });
  await page.goto("http://127.0.0.1/");
  const encoded = await page.evaluate(async () => {
    const T = await import("three");
    const { RGBELoader } = await import("/RGBELoader.js");
    const gl = new T.WebGLRenderer();
    const source = await new RGBELoader().loadAsync("/sunrise.hdr");
    const generator = new T.PMREMGenerator(gl);
    const target = generator.fromEquirectangular(source);
    const { width, height } = target;
    if (width !== 384 || height !== 512 || target.texture.type !== T.HalfFloatType)
      throw Error("Check dimensions and format in the runtime loader");
    const pixels = new Uint16Array(width * height * 4);
    gl.readRenderTargetPixels(target, 0, 0, width, height, pixels);
    if (!pixels.some((value, i) => i % 4 !== 3 && value > 0)) throw Error("Empty lighting map");
    target.dispose();
    generator.dispose();
    source.dispose();
    gl.dispose();
    const bytes = new Uint8Array(pixels.buffer);
    let binary = "";
    for (let i = 0; i < bytes.length; i += 16384)
      binary += String.fromCharCode(...bytes.subarray(i, i + 16384));
    return btoa(binary);
  });
  const bytes = Buffer.from(encoded, "base64");
  assert.equal(bytes.length, 384 * 512 * 8);
  // Store horizontal differences in separate byte planes so DEFLATE can
  // compress the slowly changing radiance without quantizing any channel.
  const values = new Uint16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2);
  const pixels = values.length / 4;
  const planes = Buffer.alloc(bytes.length);
  for (let c = 0; c < 4; c++) {
    let previous = 0;
    for (let i = 0; i < pixels; i++) {
      // Encode red and blue relative to green. Zigzag coding keeps
      // small changes of either sign in the low byte.
      const value = values[4 * i + c] - (c === 0 || c === 2 ? values[4 * i + 1] : 0);
      const delta = value - previous;
      const code = (delta << 1) ^ (delta >> 31);
      assert.ok(code <= 65535);
      planes[2 * c * pixels + i] = code;
      planes[(2 * c + 1) * pixels + i] = code >> 8;
      previous = value;
    }
  }
  const compressed = deflateSync(planes, { level: 9 });
  assert.deepEqual(sunriseTexture(compressed).image.data, values);
  await writeFile(new URL("src/components/guest/arrival/sunrise.bin", root), compressed);
  console.log("Baked sunrise lighting in", compressed.length, "bytes");
} finally {
  await browser.close();
}
