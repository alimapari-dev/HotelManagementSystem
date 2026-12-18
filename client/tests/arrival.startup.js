// Run with the isolated arrival demo. Hold one required mesh so that the
// pre-WebGL experience is exercised even with a fast local server.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { DOOR } from "../src/components/guest/arrival/path.js";

const url = "http://127.0.0.1:4307/guest?room=201";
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
    await page.waitForFunction(() => Number(document.querySelector(".mh").style.getPropertyValue("--flight")) > 0.14);
    assert.equal(await page.locator("canvas[data-progress]").count(), 0);
  } finally {
    resolve();
  }
  await page.waitForFunction(() => Number(document.querySelector("canvas")?.dataset.progress) > 0.099);
  console.log("PASS scroll feedback during loading and camera catch-up");
  await page.close();

  const phone = await browser.newPage({
    reducedMotion: "reduce", viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true,
  });
  phone.setDefaultTimeout(60000);
  await phone.goto(url, { waitUntil: "domcontentloaded" });
  await phone.locator("#ga-id").waitFor();
  await phone.waitForFunction((door) => Number(document.querySelector("canvas")?.dataset.progress) === door, DOOR);
  console.log("PASS reduced motion starts at the door");
} finally {
  await browser.close();
}
