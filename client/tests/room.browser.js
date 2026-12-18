// Run against npm run dev with node client/tests/room.browser.js.
// The orbit sample includes the first resolution change. It measures browser
// frames while a marker moves on screen, not a synthetic math loop.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const button = name => page.getByRole("button", { name, exact: true });
  const markers = page.locator(".mh-pin");
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.setDefaultTimeout(60000);
  const login = await page.request.post((process.env.QA_SERVER || "http://127.0.0.1:5000") + "/api/auth/guest-login", {
    data: { accessCode: process.env.GUEST_DEMO_CODE || "201VIP" },
  });
  assert.ok(login.ok(), "A local guest demo stay is required");
  const origin = process.env.QA_CLIENT || "http://localhost:3000";
  await page.addInitScript(({ auth, origin }) => {
    if (location.origin === origin) localStorage.setItem("hotel3d.auth", JSON.stringify(auth));
  }, { auth: await login.json(), origin });
  await page.goto(origin + "/guest/room");
  await page.locator('canvas[data-progress="1.000000"]').waitFor();
  await markers.first().waitFor();
  await page.waitForTimeout(900);
  const result = await page.evaluate(async () => {
    const canvas = document.querySelector("canvas[data-progress]");
    const pin = document.querySelector(".mh-pin");
    const move = (type, x) => canvas.dispatchEvent(new PointerEvent(type, {
      isPrimary: true, pointerId: 1, bubbles: true, button: 0,
      clientX: x, clientY: 388, pointerType: "mouse",
    }));
    const times = [];
    let changed = 0, last = 0;
    const start = performance.now();
    move("pointerdown", 615);
    for (let i = 1; i <= 300; i++) {
      move("pointermove", 615 + Math.sin(i * .05) * 140);
      const now = await new Promise(resolve => requestAnimationFrame(resolve));
      times.push(now);
      const x = pin.getBoundingClientRect().left;
      if (Math.abs(x - last) > .02) changed++;
      last = x;
      if (now - start > 7000) break;
    }
    move("pointerup", 615);
    return {
      frames: times.length, changed, bufferWidth: canvas.width,
      fps: (times.length - 1) * 1000 / (times.at(-1) - times[0]),
    };
  });
  console.log("Orbit at 1920 × 1080", result);
  assert.ok(result.changed > result.frames / 2, "marker followed the orbit");
  const count = await markers.count();
  for (const view of ["2D", "3D"]) {
    await button(view).click();
    const layer = page.locator(view === "2D" ? ".mh-plan" : ".mh-canvas");
    await layer.locator(".mh-pin").nth(count - 1).waitFor();
    assert.equal(await markers.count(), count);
    for (const pin of await markers.all()) await pin.click({ trial: true });
    await markers.first().click();
    await page.locator("dialog[open]").waitFor();
    await button("Close panel").click();
    assert.equal(await button(view).getAttribute("aria-pressed"), "true");
    await button("Bedroom").click();
    await page.getByRole("heading", { name: "Bedroom", exact: true }).waitFor();
    assert.equal(await markers.count(), 5);
    await button("Washroom").click();
    await page.getByRole("heading", { name: "Washroom", exact: true }).waitFor();
    assert.equal(await markers.count(), 4);
    for (const fixture of ["Bathtub", "Basin", "Shower", "Toilet"]) {
      await button("Report " + fixture + " issue").click();
      const title = page.locator("dialog[open]").getByLabel("Title");
      assert.equal(await title.inputValue(), "Water · " + fixture);
      await button("Close panel").click();
      assert.equal(await button("Washroom").getAttribute("aria-pressed"), "true");
    }
    await button("Full suite").click();
    await layer.locator(".mh-pin").nth(count - 1).waitFor();
    assert.equal(await button(view).getAttribute("aria-pressed"), "true");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
