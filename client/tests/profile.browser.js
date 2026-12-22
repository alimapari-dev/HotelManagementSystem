// Run via node qa/browser.mjs profile. Each case uses a fresh Chrome process.
// Samples changing camera poses, not compositor presentations or GPU timing.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { DOOR } from "../src/components/guest/arrival/path.js";

const base = process.env.QA_CLIENT;
assert.equal(base, "http://127.0.0.1:14307", "Use the disposable QA hotel");

async function measure(page, slow) {
  const cdp = await page.context().newCDPSession(page);
  page.setDefaultTimeout(60000);
  if (slow) {
    await cdp.send("Network.enable");
    await cdp.send("Network.emulateNetworkConditions", {
      offline: false, latency: 80, downloadThroughput: 1000000, uploadThroughput: 300000,
    });
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  }
  await page.addInitScript(() => {
    const stats = window.metrics = { longTasks: [], cls: 0, maxEvent: 0 };
    for (const type of ["largest-contentful-paint", "layout-shift", "longtask", "event"]) {
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) {
          if (type === "largest-contentful-paint") stats.lcp = e.startTime;
          if (type === "layout-shift" && !e.hadRecentInput) stats.cls += e.value;
          if (type === "longtask") stats.longTasks.push(e.duration);
          if (type === "event" && e.interactionId) stats.maxEvent = Math.max(stats.maxEvent, e.duration);
        }
      }).observe({ type, buffered: true, durationThreshold: 16 });
    }
    const observer = new MutationObserver(() => {
      if (!document.querySelector("canvas[data-progress]")) return;
      stats.firstPose = Math.round(performance.now());
      observer.disconnect();
    });
    observer.observe(document, { subtree: true, attributes: true, attributeFilter: ["data-progress"] });
  });
  let requests = 0;
  page.on("request", req => {
    if (req.method() === "GET" && req.url().includes("/api/")) requests++;
  });
  await page.goto(base + "/guest?room=203", { waitUntil: "domcontentloaded" });
  const canvas = page.locator("canvas[data-progress]");
  await canvas.waitFor();
  await page.evaluate(() => document.fonts.ready);
  // Measure the idle callback interval during the existing settling window.
  // A 33 ms frame can be perfectly on time on a 30 Hz browser.
  const interval = await page.evaluate(() => new Promise(resolve => {
    const gaps = [];
    let last, id;
    function sample(t) {
      if (last && t > last) gaps.push(t - last);
      last = t;
      id = requestAnimationFrame(sample);
    }
    id = requestAnimationFrame(sample);
    setTimeout(() => {
      cancelAnimationFrame(id);
      gaps.sort((a, b) => a - b);
      resolve(gaps.length >= 5 ? gaps[Math.floor(gaps.length / 2)] : null);
    }, 800);
  }));
  const startup = await page.evaluate(() => ({
    ...window.metrics,
    bytes: performance.getEntriesByType("resource").reduce((sum, r) => sum + r.encodedBodySize, 0),
  }));
  if (slow) return { startup, interval };

  const distance = await page.evaluate(end => Math.round((document.scrollingElement.scrollHeight - innerHeight) / end), DOOR);
  const cycles = [], memory = [];
  async function travel(target) {
    const sample = await canvas.evaluate(async (el, [to, y, interval]) => {
      let last = el.dataset.progress, firstChange;
      const times = [], start = performance.now();
      scrollTo(0, y);
      await new Promise((resolve, reject) => {
        function tick(t) {
          const pose = el.dataset.progress;
          if (last !== pose) {
            firstChange ??= performance.now() - start;
            times.push(t);
          }
          last = pose;
          if (+pose === to) return resolve();
          if (t - start > 30000) return reject(Error("Camera stalled at " + pose));
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
      const gaps = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
      return { to, poses: times.length, firstChangeMs: Math.round(firstChange),
        elapsed: Math.round(times.at(-1) - times[0]),
        p50: Math.round(gaps[Math.floor(.5 * gaps.length)]), p95: Math.round(gaps[Math.floor(.95 * gaps.length)]),
        late: interval ? gaps.filter(t => t > interval * 1.5).length : null,
        worst: Math.round(gaps.at(-1)), over25: gaps.filter(t => t > 25).length };
    }, [target, Math.round(distance * target), interval]);
    cycles.push(sample);
    await page.waitForTimeout(580);
  }
  await travel(DOOR);
  await page.fill("#ga-id", "user3");
  await page.fill("#ga-pass", "12345678");
  await page.getByRole("button", { name: "Unlock room" }).click();
  await page.locator(".mh-unlocked").waitFor();
  await page.waitForTimeout(1900);
  const loginGets = requests;
  for (let pass = 0; pass < 3; pass++) {
    if (pass) await travel(0);
    await travel(1);
    await cdp.send("HeapProfiler.collectGarbage");
    const heap = await cdp.send("Runtime.getHeapUsage");
    memory.push({ heapKiB: Math.round(heap.usedSize / 1024), ...await cdp.send("Memory.getDOMCounters") });
  }
  return { startup, interval, cycles, memory, loginGets, maxEvent: await page.evaluate(() => window.metrics.maxEvent) };
}

for (const slow of [false, true]) {
  for (const phone of [false, true]) {
    const browser = await chromium.launch({ channel: "chrome", headless: true });
    try {
      const page = await browser.newPage({
        viewport: phone ? { width: 390, height: 844 } : { width: 1366, height: 768 },
        deviceScaleFactor: phone ? 2 : 1, isMobile: phone, hasTouch: phone, reducedMotion: "no-preference",
      });
      console.log(JSON.stringify({ phone, slow, ...await measure(page, slow) }));
    } finally {
      await browser.close();
    }
  }
}
