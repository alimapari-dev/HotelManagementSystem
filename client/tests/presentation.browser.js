import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdirSync } from "node:fs";
const url = "http://127.0.0.1:4460/showcase";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--enable-unsafe-swiftshader"],
});
const page = await browser.newPage({
  viewport: { width: 1280, height: 720 },
  deviceScaleFactor: process.env.QA_IMAGES ? 1.5 : 1,
});
const errors = [];
const listen = (p) => {
  p.on("pageerror", (err) => {
    errors.push(err.message);
    console.log(err.stack?.slice(0, 430));
  });
  p.on("response", (res) => {
    if (res.status() >= 400) {
      errors.push(res.url() + " " + res.status());
      console.log(errors.at(-1));
    }
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log("console", m.text().slice(0, 250));
  });
};
listen(page);
page.setDefaultTimeout(60000);
const button = (name, p = page) => p.getByRole("button", { name, exact: true });
const click = async (name) => {
  await button(name).click();
  await page.locator(".sp-content fieldset:enabled").waitFor();
  await check();
};
const next = () => click("Next visual");
const has = (t) => page.getByText(t, { exact: true }).first().waitFor();
async function check() {
  const message = await page.locator(".sp-error").allTextContents();
  assert.equal(message.join(""), "");
  const [x, y] = await page
    .locator(".pitch")
    .evaluate((e) => [e.scrollWidth - e.clientWidth, e.scrollHeight - e.clientHeight]);
  assert.ok(x <= 2, "Horizontal overflow " + x);
  if (page.viewportSize().width > 820) assert.ok(y <= 3, "Vertical overflow " + page.url() + " " + y);
}
async function shot(label) {
  if (!process.env.QA_IMAGES) return;
  mkdirSync(process.env.QA_IMAGES, { recursive: true });
  await page.mouse.move(1, 1);
  await page.screenshot({
    animations: "disabled",
    style: `
    .sp-cover .sp-row,.sp-top .sp-row button,.sp-bottom .sp-row {visibility:hidden}
    .pitch .sp-content {animation:none}
    .pitch .sp-top .sp-live {color:#a2ffd6;text-shadow:0 0 4px #001822}
    .pitch .sp-bottom {justify-content:space-between}
    .pitch .sp-bottom nav {pointer-events:none}
  `,
    path: process.env.QA_IMAGES + "/" + label + ".png",
  });
}
try {
  await page.goto(url);
  await page.locator(".pitch h1").waitFor({ timeout: 35000 });
  await page.evaluate(() => document.fonts.ready);
  await check();
  await click("Edit presenters");
  await page.getByLabel("Team", { exact: true }).fill("Test team");
  await button("Save names").click();
  await click("Edit presenters");
  await page.getByLabel("Team", { exact: true }).fill("");
  await button("Save names").click();
  await shot("welcome");
  await click("Follow the request");
  await click("Reveal the timeline");
  await has("25 minutes before work began.");
  await has("12 min late");
  await shot("timeline");
  await next();
  for (const role of ["Staff", "Chef", "Admin", "Super Admin", "User"]) await click(role);
  await shot("roles");
  await next();
  await click("Check in");
  await shot("checkin");
  await click("Enter room");
  await click("Wi-Fi");
  await click("Submit request");
  await has("Reported · IT");
  await shot("ticket");
  await click("Show dispatch");
  await page.locator(".sp-rooms button").filter({ hasText: "204" }).click();
  await page.locator(".sp-content select").selectOption("it");
  await page.getByLabel("Technician · workload").selectOption({ index: 1 });
  await shot("dispatch");
  await click("Assign");
  await shot("assignment");
  await click("Open alert");
  await click("Accept");
  await has("Reception · Accepted");
  await click("On the way");
  await click("Start work");
  await has("Guest · Work underway");
  await shot("inprogress");
  await click("Resolve");
  await has("occupied · 0 open");
  await click("Contact owner");
  await has("Sent to the owner");
  await shot("resolved");
  console.log("PASS timeline, all roles, check-in, Wi-Fi, IT dispatch, staff and guest dispute");
  await next();
  for (let n = 1; n <= 6; n++) await click("Corner " + n);
  await click("Place router");
  const drag = async (selector, p = page) => {
    const canvas = p.locator(selector);
    await canvas.waitFor();
    const box = await canvas.boundingBox();
    await p.mouse.move(box.x + box.width * 0.35, box.y + box.height * 0.42);
    await p.mouse.down();
    await p.mouse.move(box.x + box.width * 0.66, box.y + box.height * 0.56, { steps: 8 });
    await p.mouse.up();
  };
  await drag(".sp-preview canvas");
  await click("Save to 204");
  await has("Saved to 204");
  await shot("suite");
  await next();
  await shot("breakfast");
  await click("Custom request");
  await page.getByLabel("Custom dish").fill("Plain toast and fruit");
  await click("Vegetable sandwich · alternative");
  await click("Pre-order");
  await shot("menu");
  await click("Confirm");
  await has("25 min");
  await shot("estimate");
  await page.getByLabel("Prep minutes").fill("12");
  await click("Revise estimate");
  await has("27 min");
  await click("Add fruit to queue");
  await has("Fruit · separate batch · confirmed");
  await click("Finish first dish & start this one");
  await click("Mark ready");
  await has("Ready");
  await shot("ready");
  await next();
  await click("Floor 1");
  await has("Dining hall");
  await click("Floor 2");
  await click("Gym");
  await drag(".hotel-map-panorama canvas");
  await click("Report broken treadmill");
  await has("Reported · Gym · Floor 2");
  await shot("gym");
  console.log("PASS polygon, 3D orbit, save, 15+10 quote, revision, extras, ready, gym panorama and location");
  await next();
  await shot("comparison");
  await click("Room 201");
  await has("Private guest feedback");
  await page.getByText(/signal came back/).waitFor();
  await shot("history");
  await click("Comparison");
  await click("Room 204");
  await page.getByText(/signal still drops/).waitFor();
  await next();
  await has("₹200 per hour saved");
  await shot("pilot");
  await page.getByLabel("Admin h/month").fill("5");
  await has("₹300 per hour saved");
  await click("Pilot measures");
  await shot("measures");
  await next();
  await click("Voice preview");
  await has("$4.50");
  await has("Local match · AC · water leaking");
  await click("Rephrase");
  await has("Local match · AC · water leaking");
  await click("Two problems");
  await has("Manager review · no automatic assignment");
  await shot("ambiguity");
  await click("AC leak");
  await has("Local match · AC · water leaking");
  await shot("voice");
  await click("Confirm & test dispatch");
  await page.getByText(/maintenance · assigned/).waitFor();
  await shot("technician");
  await click("Return to the timeline");
  await has("Alert · 5 min");
  await shot("closing");
  console.log("PASS owner records, pilot calculator, roadmap, assisted dispatch, closing");
  assert.deepEqual(errors, []);
  async function popup(name) {
    const [tab] = await Promise.all([page.waitForEvent("popup"), button(name).click()]);
    listen(tab);
    tab.setDefaultTimeout(60000);
    await tab.waitForLoadState("domcontentloaded");
    return tab;
  }
  await click("Check-in & Wi-Fi");
  const visitor = await popup("Guest panel");
  // Simulate both browser speech outcomes. The test never requests microphone access.
  await visitor.addInitScript(() => {
    window.SpeechRecognition = class {
      start() {
        if (sessionStorage.getItem("voice-test"))
          this.onresult({ results: [[{ transcript: "The air conditioner is leaking." }]] });
        else this.onerror({ error: "not-allowed" });
        this.onend();
      }
      abort() {}
    };
  });
  await visitor.goto("http://127.0.0.1:4460/guest/report-issue");
  await visitor.getByText("Dictate a request").click();
  await button("Start microphone", visitor).click();
  await visitor.getByText(/Dictation unavailable/).waitFor();
  await visitor.evaluate(() => sessionStorage.setItem("voice-test", "1"));
  await button("Start microphone", visitor).click();
  assert.equal(
    await visitor.getByRole("textbox", { name: "Description" }).inputValue(),
    "The air conditioner is leaking.",
  );
  await button("Review request", visitor).click();
  await button("Submit request", visitor).waitFor();
  await visitor.getByText("Service category · AC").waitFor();
  await visitor.close();
  console.log("PASS simulated microphone denial and review before submitting");

  const reception = await popup("Reception");
  await reception.getByText("Anya Patel", { exact: false }).first().waitFor();
  await reception.close();
  await click("Owner investigation");
  const log = await popup("East Wing · missed plumbing last month");
  await log.getByText("TKT-EW-16", { exact: true }).first().waitFor();
  for (const day of [4, 16, 23]) assert.ok(await log.getByText("TKT-EW-" + day, { exact: true }).count());
  assert.equal(await log.getByText("TKT-EW-9", { exact: true }).count(), 0);
  await log.close();
  console.log("PASS previous-month plumbing filter includes 3 missed targets and excludes the on-time job");
  await click("Room 201");
  await has("Private guest feedback");
  const owner = await popup("Open 3D history");
  await owner.locator("dialog.room-history[open]").waitFor();
  await owner
    .getByText(/signal came back/)
    .first()
    .waitFor();
  if (process.env.QA_IMAGES) await owner.screenshot({ path: process.env.QA_IMAGES + "/owner.png" });
  await button("Close", owner).first().click();
  await owner.getByLabel("Inspect room").waitFor();
  const month = (await page.locator(".room-record>small").innerText()).slice(9, 16);
  await owner.goto("http://127.0.0.1:4460/super-admin/tickets");
  await owner.getByLabel("Month reported").fill(month);
  await owner.waitForURL((url) => url.searchParams.get("month") === month);
  await owner.getByLabel("Missed target").click();
  await owner.waitForURL((url) => url.searchParams.has("missed"));
  await owner.locator("label").filter({ hasText: "Missed target" }).locator("input:checked").waitFor();
  await owner.getByLabel("Filter by location").fill("201");
  await owner.getByText("TKT-2032", { exact: true }).first().waitFor();
  await owner.getByLabel("Unresolved", { exact: true }).click();
  await owner.locator("label").filter({ hasText: "Unresolved" }).locator("input:checked").waitFor();
  await owner.getByText("No tickets found.").waitFor();
  await owner.close();
  await click("3D suite editor");
  const editor = await popup("Full editor");
  await button("3D preview", editor).click();
  await editor.locator(".room-preview canvas").waitFor();
  if (process.env.QA_IMAGES) await editor.screenshot({ path: process.env.QA_IMAGES + "/editor.png" });
  await button("Close preview", editor).click();
  await editor.close();
  console.log("PASS separate role tabs, owner map and editor");
  for (const [width, height] of [
    [390, 844],
    [1366, 768],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await page.locator(".sp-brand").click();
    for (let i = 1; i <= 12; i++) {
      if (i === 2) await click("Reveal the timeline");
      if (i === 6) {
        await click("Use template");
        await page.locator(".sp-preview canvas").waitFor();
      }
      if (i === 8) {
        await click("Gym");
        await page.locator(".hotel-map-panorama canvas").waitFor();
      }
      if (i === 9) await click("Room 201");
      await check();
      if (width === 390 && [1, 4, 6, 7, 9, 10, 11].includes(i)) await shot("mobile" + i);
      await next();
    }
    console.log("PASS layouts", width, height);
  }
  await click("Check-in & Wi-Fi");
  await click("Check out");
  await click("Confirm checkout");
  assert.ok(await button("Enter room").isDisabled());
  await click("Confirm cleaned & ready");
  await has("Check in");
  console.log("PASS checkout and clean-room reset");
  assert.deepEqual(errors, []);
} catch (error) {
  console.log((await page.locator("body").innerText()).slice(0, 980));
  for (const p of page.context().pages().slice(1))
    console.log(p.url(), (await p.locator("body").innerText()).slice(-900));
  await shot("failure");
  throw error;
} finally {
  await browser.close();
}
