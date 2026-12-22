// Keep the same decoded canopy for the tree material and road shadows.
// Transfer the finished pixels once. Each WebGL context owns its own textures.
async function prepare(crowns) {
  if (typeof OffscreenCanvas !== "undefined" && typeof createImageBitmap === "function") {
    let worker, bitmap;
    try {
      bitmap = await createImageBitmap(crowns);
      worker = new Worker(new URL("./roads.worker.js", import.meta.url), { type: "module" });
      return await new Promise((resolve, reject) => {
        worker.onmessage = event => resolve(event.data);
        worker.onerror = worker.onmessageerror = reject;
        worker.postMessage(bitmap, [bitmap]);
      });
    } catch {
      // Restricted workers and browsers without a worker 2D context use
      // the same routines on a regular canvas.
    } finally {
      worker?.terminate();
      bitmap?.close();
    }
  }
  const { paintRoads } = await import("./roadPaint.js");
  return paintRoads(crowns);
}

function canvas(pixels) {
  const el = document.createElement("canvas");
  el.width = pixels.width;
  el.height = pixels.height;
  el.getContext("2d", { willReadFrequently: true }).putImageData(pixels, 0, 0);
  return el;
}

export async function prepareRoads(image) {
  const { paving, asphalt } = await prepare(image);
  return { paving: canvas(paving), asphalt: canvas(asphalt) };
}
