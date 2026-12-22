// Run with the isolated arrival demo. Hold one required mesh so that the
// pre-WebGL experience is exercised even with a fast local server.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { DOOR } from "../src/components/guest/arrival/path.js";

const url = (process.env.QA_CLIENT || "http://127.0.0.1:4307") + "/guest?room=201";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({
    viewport: { width: 1366, height: 768 },
    reducedMotion: "no-preference",
  });
  page.setDefaultTimeout(60000);
  const { promise, resolve } = Promise.withResolvers();
  await page.route("**/packed/lounge.glb", async (route) => {
    await promise;
    await route.continue();
  });
  try {
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.locator(".mh-heaven").waitFor();
    await page.mouse.move(770, 470);
    await page.mouse.wheel(0, 920);
    await page.waitForFunction(() => Number(document.querySelector(".mh-heaven").style.getPropertyValue("--flight")) > 0.14);
    assert.equal(await page.locator("canvas[data-progress]").count(), 0);
  } finally {
    resolve();
  }
  await page.waitForFunction(() => Number(document.querySelector("canvas")?.dataset.progress) > 0.099);
  console.log("PASS scroll feedback during loading and camera catch-up");
  // Interrupt a live scroll before reaching the door. The pending frame
  // must transfer to the DOM even when the WebGL context is gone.
  await page.mouse.wheel(0, 20000);
  await page.waitForFunction(() => Number(document.querySelector("canvas")?.dataset.progress) > .24);
  await page.locator("canvas").evaluate(el => {
    el.getContext("webgl2").getExtension("WEBGL_lose_context").loseContext();
  });
  await page.locator(".mh-fallback").waitFor();
  await page.locator("#ga-id").waitFor({ timeout: 10000 });
  console.log("PASS context loss mid-scroll preserves access to guest login");
  await page.close();

  const phone = await browser.newPage({
    reducedMotion: "reduce", viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
  });
  phone.setDefaultTimeout(60000);
  // A policy blocking module workers must still produce a working 3D scene.
  let blockedWorker = false;
  await phone.route("**/roads.worker*.js*", route => {
    blockedWorker = true;
    return route.abort();
  });
  await phone.goto(url, { waitUntil: "domcontentloaded" });
  await phone.locator("#ga-id").waitFor();
  await phone.waitForFunction((door) => Number(document.querySelector("canvas")?.dataset.progress) === door, DOOR);
  assert.ok(blockedWorker, "Expected to exercise the road texture fallback");
  console.log("PASS reduced motion starts at the door with the texture worker blocked");
  await phone.emulateMedia({ reducedMotion: "no-preference" });
  const home = Promise.withResolvers();
  // Shared furniture should load in parallel with the authenticated plan.
  await phone.route("**/api/guest/my-room", async route => {
    await home.promise;
    await route.continue();
  });
  const room = Promise.withResolvers();
  const requested = phone.waitForRequest("**/packed/salon.glb");
  await phone.route("**/packed/salon.glb", async route => {
    await room.promise;
    await route.continue();
  });
  try {
    await phone.fill("#ga-id", "user1");
    await phone.fill("#ga-pass", "12345678");
    await phone.getByRole("button", { name: "Unlock room" }).click();
    await requested;
    home.resolve();
    await phone.locator(".mh-unlocked").waitFor();
    await phone.evaluate(() => scrollTo(0, document.scrollingElement.scrollHeight));
    await phone.waitForTimeout(350);
    assert.equal(await phone.locator("canvas[data-progress]").evaluate(el => +el.dataset.progress), DOOR);
  } finally {
    home.resolve();
    room.resolve();
  }
  await phone.locator(".mh-pin").first().waitFor();
  console.log("PASS a delayed suite holds at the door and resumes the pending scroll");
  await phone.evaluate(() => scrollTo(0, 0));
  await phone.waitForFunction(() => +document.querySelector("canvas").dataset.progress < .94);
  await phone.setViewportSize({ width: 844, height: 390 });
  await phone.evaluate(() => scrollTo(0, document.scrollingElement.scrollHeight));
  await phone.locator(".mh-pin").first().waitFor();
  await phone.setViewportSize({ width: 390, height: 844 });
  await phone.emulateMedia({ reducedMotion: "reduce" });
  await phone.evaluate(() => scrollTo(0, 0));
  await phone.waitForFunction(() => +document.querySelector("canvas").dataset.progress === 0);
  console.log("PASS resize, scroll reversal and live reduced motion");
} finally {
  await browser.close();
}
