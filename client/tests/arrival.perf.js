// Run separately from the browser suite, with npm run dev:arrival active.
// Measure distinct camera updates seen from rAF. This does not read the
// framebuffer or claim to count images presented by the physical display.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { DOOR } from "../src/components/guest/arrival/path.js";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const phone = process.argv.includes("--phone");
  const descent = process.argv.includes("--descent");
  const interior = process.argv.includes("--interior");
  const suite = process.argv.includes("--suite");
  const start = suite ? DOOR : interior ? 0.4 : descent ? 0 : 0.125;
  const end = suite ? 1 : interior ? 0.816 : descent ? 0.36 : 0.756;
  const viewport = phone ? { width: 390, height: 844 } : { width: 1366, height: 768 };
  const x = Math.round(viewport.width * 0.52), y = Math.round(viewport.height * 0.48);
  const page = await browser.newPage({
    viewport,
    isMobile: phone,
    hasTouch: phone,
    deviceScaleFactor: phone ? 2 : 1,
    reducedMotion: "no-preference",
  });
  await page.goto("http://127.0.0.1:4307/guest?room=203");
  const canvas = page.locator("canvas[data-progress]");
  await canvas.waitFor({ timeout: 60000 });
  console.log(await canvas.evaluate(async (el) => {
    const times = [];
    for (let i = 0; i < 25; i++) times.push(await new Promise(requestAnimationFrame));
    const median = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b)[12];
    const assets = performance.getEntriesByType("resource").filter(entry =>
      /\/assets\/(arrival|hotel)\//.test(entry.name));
    return {
      viewport: [innerWidth, innerHeight],
      idleBuffer: [el.width, el.height],
      idleHz: Math.round(1000 / median),
      assetBytes: [...new Map(assets.map(entry => [entry.name, entry.encodedBodySize])).values()]
        .reduce((sum, bytes) => sum + bytes, 0),
    };
  }));
  const travel = await page.evaluate(
    (end) => Math.round((document.scrollingElement.scrollHeight - innerHeight) / end),
    DOOR,
  );
  const at = (p) =>
    page.waitForFunction(
      (target) =>
        Math.abs(Number(document.querySelector("canvas[data-progress]")?.dataset.progress) - target) <
        0.00015,
      p,
    );
  await page.mouse.move(x, y);
  if (start) await page.mouse.wheel(0, Math.round(start * travel));
  await at(start);
  if (suite) {
    await page.locator("#ga-id").fill("user3");
    await page.locator("#ga-pass").fill("12345678");
    await page.getByRole("button", { name: "Unlock room" }).click();
    await page.locator(".mh-unlocked").waitFor();
    await page.mouse.move(x, y);
  }
  await page.waitForTimeout(550);
  const cdp = await page.context().newCDPSession(page);
  await canvas.evaluate((el) => {
    const frames = [];
    let last = el.dataset.progress;
    function sample(now) {
      const p = el.dataset.progress;
      if (p !== last) frames.push({ t: now, p: Number(p), width: el.width });
      last = p;
      next = requestAnimationFrame(sample);
    }
    let next = requestAnimationFrame(sample);
    window.finishMeasurement = () => {
      cancelAnimationFrame(next);
      return frames;
    };
  });
  await cdp.send("Input.synthesizeScrollGesture", {
    x,
    y,
    yDistance: Math.round(start * travel) - Math.round(end * travel),
    speed: 450,
    gestureSourceType: "mouse",
    preventFling: true,
  });
  await at(end);
  await page.waitForTimeout(550);
  const frames = await page.evaluate(() => window.finishMeasurement());
  assert.ok(
    frames.every((f, i) => !i || f.p >= frames[i - 1].p),
    "unexpected reversal",
  );
  function measure(section, from = 0, to = 1) {
    const span = frames.filter((f) => f.p >= from && f.p < to);
    assert.ok(span.length > 1, section + " did not render enough samples");
    const intervals = span
      .slice(1)
      .map((f, i) => f.t - span[i].t)
      .sort((a, b) => a - b);
    const ms = span.at(-1).t - span[0].t;
    const longest = span.find((f, i) => i > 0 && f.t - span[i - 1].t === intervals.at(-1));
    return {
      section,
      changes: span.length,
      ms: Math.round(ms),
      updatesPerSecond: Math.round((1000 * (span.length - 1)) / ms),
      medianMs: Math.round(intervals[Math.floor(intervals.length * 0.5)]),
      p95Ms: Math.round(intervals[Math.floor(intervals.length * 0.95)]),
      maxMs: Math.round(intervals.at(-1)),
      slowestAt: longest.p.toFixed(3),
      widths: [...new Set(span.map((f) => f.width))].join(", "),
    };
  }
  console.table(suite ? [
    measure("Total"),
    measure("Threshold", DOOR, 0.873),
    measure("Inside", 0.873, 0.925),
    measure("Cutaway", 0.925, 1),
  ] : interior ? [
    measure("Total"),
    measure("Doors", 0.4, 0.454),
    measure("Lobby", 0.454, 0.53),
    measure("Gallery", 0.53, 0.61),
    measure("Corridor", 0.61, 0.74),
    measure("Check-in", 0.74, 0.82),
  ] : descent ? [
    measure("Total"),
    measure("Clouds", 0, 0.11),
    measure("Reveal", 0.11, 0.192),
    measure("Canopy", 0.192, 0.26),
    measure("Glass", 0.26, 0.32),
    measure("Approach", 0.32, 0.36),
  ] : [
    measure("Total"),
    measure("Clouds", 0.13, 0.19),
    measure("Hotel", 0.19, 0.31),
    measure("Entrance", 0.31, 0.447),
    measure("Lobby", 0.447, 0.614),
    measure("Corridor", 0.614, 0.73),
  ]);
} finally {
  await browser.close();
}
