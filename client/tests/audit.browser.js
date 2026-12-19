// Run via node qa/presentation.mjs audit against a disposable hotel.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const base = "http://127.0.0.1:4460";
const api = "http://127.0.0.1:5460/api";
assert.match((await (await fetch(api + "/rehearsal")).json()).session, /^[a-f0-9]{32}$/);
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
let page, ownerHeaders;
async function start(role) {
  await page?.close();
  page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  page.on("pageerror", (e) => errors.push(e.stack.slice(0, 480)));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.status() + " " + r.url());
  });
  page.on("console", (c) => {
    if (c.type() === "error") errors.push(c.text().slice(0, 230));
  });
  page.setDefaultTimeout(15000);
  const login = await page.request.post(api + "/auth/login", {
    data: { email: role + "@hotel3d.local", password: "password123" },
  });
  assert.ok(login.ok());
  const auth = await login.json();
  if (role === "owner") ownerHeaders = { Authorization: "Bearer " + auth.token };
  await page.addInitScript((value) => sessionStorage.setItem("hotel3d.auth", value), JSON.stringify(auth));
  return async () =>
    (await page.request.get(api + "/rooms", { headers: { Authorization: "Bearer " + auth.token } })).json();
}
async function check() {
  const text = await page.locator("body").innerText();
  assert.ok(
    text.length > 32 && !/\b(?:NaN|undefined|Invalid Date|Something went wrong)\b/.test(text),
    page.url() + " " + text.slice(0, 400),
  );
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  assert.ok(overflow < 3, page.url() + " overflow " + overflow);
  assert.deepEqual(errors, []);
}
async function open(path) {
  await page.goto(base + path);
  await page.waitForFunction(() => document.body.innerText.length > 32);
  await page.waitForTimeout(550);
  await page.waitForFunction(() => document.body.innerText.length > 32, undefined, { timeout: 35000 });
  assert.equal(new URL(page.url()).pathname, path.split("?")[0]);
  await check();
  console.log("OK", path);
}
async function analyze() {
  const response = page.waitForResponse(
    (r) => r.url() === api + "/floorplans/analyze" && r.request().method() === "POST",
    { timeout: 95000 },
  );
  await page.getByRole("button", { name: "Analyze & Detect Layout" }).click();
  const data = await (await response).json();
  assert.ok(data.floors, JSON.stringify(data).slice(0, 200));
  await page.locator(".import-region-row").first().waitFor();
  await check();
  return data.floors;
}
try {
  const rooms = await start("owner");
  if (!process.env.QA_PANELS) {
    const before = await rooms();
    await open("/super-admin/ai-floorplan?building=annex&sample=1");
    const floors = await analyze();
    assert.deepEqual(
      floors.map((f) => f.regions.length),
      [6, 5],
    );
    const uncertain = page.locator(".import-region-row.is-uncertain");
    await uncertain.first().getByLabel("Room Label").fill("Linen store");
    await page.getByRole("button", { name: /^Floor 2 \(/ }).click();
    assert.equal(floors[1].regions.find((r) => r.name.includes("204")).points.length, 6);
    await page.getByLabel("Known wall length in metres").fill("6");
    await page.getByRole("button", { name: "Compare original" }).click();
    assert.equal(await page.locator(".import-preview-svg polygon").count(), 0);
    await page.getByRole("button", { name: "Show detection" }).click();
    assert.equal(await page.locator(".import-preview-svg polygon").count(), 5);
    await page.locator(".toast-item").first().waitFor({ state: "hidden" });
    await page.locator(".import-review-split").scrollIntoViewIfNeeded();
    if (process.env.QA_IMAGES) await page.screenshot({ path: process.env.QA_IMAGES + "/import.png" });
    await page.getByRole("button", { name: "Generate & Open 3D Map" }).click();
    await page.waitForURL("**/super-admin/map?roomId=*");
    await page.locator("canvas").first().waitFor();
    await check();
    const after = await rooms();
    const annex = after.filter((r) => r.buildingId === "annex");
    assert.equal(annex.length, 11);
    assert.equal(annex.find((r) => r.name.includes("204")).points.length, 6);
    assert.ok(annex.some((r) => r.floor === 2 && Math.abs(r.walls[0].length - 6) < 0.01));
    for (const old of before)
      assert.deepEqual(
        after.find((r) => r._id === old._id),
        old,
      );
    console.log("OK 11 structures, owner review, calibration, 3D, original rooms intact");
    const expectedScale = (floors[1].pixelsPerMeter * floors[1].regions[0].walls[0].length) / 6;
    await open("/super-admin/hotel-builder?building=annex");
    await page.getByRole("button", { name: "F2", exact: true }).click();
    await page.getByText("Plan scale · " + expectedScale.toFixed(1) + " px/m").waitFor();
    await page.locator(".map-3d-preview-pane .room-3d-label").first().waitFor();
    await page.getByRole("button", { name: "F1", exact: true }).click();
    await page.getByText("Plan scale · " + floors[0].pixelsPerMeter.toFixed(1) + " px/m").waitFor();
    await check();
    console.log("OK calibrated scale restored per floor and 3D labels survived switching");
    const paper = await browser.newPage();
    await paper.setContent(
      "<style>@page{size:640px 400px;margin:0}div{margin:40px;border:7px solid black;text-align:center;font:32px/260px Arial}</style><div>305</div>",
    );
    const pdf = await paper.pdf({ preferCSSPageSize: true });
    await paper.close();
    await open("/super-admin/ai-floorplan");
    await page
      .locator("input[type=file]")
      .setInputFiles({ name: "room.pdf", mimeType: "application/pdf", buffer: pdf });
    const scanned = await analyze();
    assert.equal(scanned.length, 1);
    assert.match(scanned[0].regions[0].name, /305/);
    console.log("OK local PDF rendering and room detection");
  }
  const shared = ["dashboard", "map", "tickets", "staff", "guests", "rooms", "dining", "catalog", "guest-map"];
  for (const path of [
    ...shared,
    "tools",
    "digital-twin",
    "hotel-builder",
    "floors",
    "room-configuration",
    "ticket-log",
    "analytics",
    "admins",
    "permissions",
    "audit-logs",
    "settings",
  ])
    await open("/super-admin/" + path);
  await start("admin");
  for (const path of shared.filter((path) => path !== "guest-map")) await open("/admin/" + path);
  await page.goto(base + "/admin/guest-map");
  await page.waitForURL(base + "/admin/dashboard");
  assert.deepEqual(errors, []);
  console.log("OK unpublished manager access redirects to dashboard");
  const url = api + "/super-admin/permissions";
  const { roles } = await (await page.request.get(url, { headers: ownerHeaders })).json();
  const grant = await page.request.put(url + "/admin", {
    headers: ownerHeaders,
    data: { permissions: [...roles.find((r) => r.role === "admin").permissions, "ops.tour.publish"] },
  });
  assert.ok(grant.ok());
  await start("admin");
  await open("/admin/guest-map");
  await page.getByText("Reload saved maps").waitFor();
  await check();
  await start("frontdesk");
  for (const path of ["dashboard", "guests"]) await open("/admin/" + path);
  await start("chef");
  await open("/admin/dining");
  await start("it");
  await open("/admin/staff");
  for (const path of ["map", "tickets", "rooms"]) await open("/admin/" + path);
  console.log("Passed panel audit with no runtime, console or HTTP errors.");
} catch (e) {
  console.log(errors, page?.url(), (await page?.locator("body").innerText())?.slice(-840));
  throw e;
} finally {
  await browser.close();
}
