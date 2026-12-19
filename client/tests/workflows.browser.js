// Run with node qa/browser.mjs workflows on the disposable QA property.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { createRequire } from "node:module";
import { randomBytes } from "node:crypto";
const { QA_CLIENT: client, QA_SERVER: server } = process.env;
assert.equal(client, "http://127.0.0.1:14571");
assert.equal(server, "http://127.0.0.1:15571");
const api = async (actor, path, method = "GET", body) => {
  const res = await fetch(server + "/api" + path, { method, body: JSON.stringify(body),
    headers: { "Content-Type": "application/json", ...(actor && { Authorization: "Bearer " + actor.token }) } });
  const data = await res.json();
  assert.ok(res.ok, path + " " + (data.error || res.status));
  return data;
};
const login = name => api(null, "/auth/login", "POST", { email: name + "@hotel3d.local", password: "password123" });
const [owner, admin, chef, it] = await Promise.all(["owner", "admin", "chef", "it"].map(login));
const guest = await api(null, "/auth/guest-login", "POST", { roomNumber: "201", accessCode: "201VIP" });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
async function pageFor(actor, path, mobile = false) {
  const page = await browser.newPage({ viewport: mobile ? { width: 390, height: 844 } : { width: 1536, height: 960 },
    reducedMotion: "reduce", isMobile: mobile, hasTouch: mobile });
  page.setDefaultTimeout(22000);
  page.on("pageerror", err => errors.push(err.message));
  if (actor) await page.addInitScript(auth => localStorage.setItem("hotel3d.auth", JSON.stringify(auth)), actor);
  await page.goto(client + path);
  return page;
}
const button = (page, name) => page.getByRole("button", { name, exact: true });
async function run(label, test) {
  if (process.env.QA_ONLY && !process.env.QA_ONLY.split(",").includes(label)) return;
  console.log("Testing", label);
  try { await test(); console.log("PASS", label); }
  catch (err) {
    process.exitCode = 1;
    console.error(label, err);
    for (const ctx of browser.contexts()) for (const page of ctx.pages()) {
      console.error(page.url(), (await page.locator("body").innerText()).slice(0, 800));
    }
  } finally { await Promise.all(browser.contexts().map(ctx => ctx.close())); }
}

try {
  await run("owner login and logout", async () => {
    const page = await pageFor(null, "/login");
    await button(page, "Staff sign in").click();
    await page.getByLabel("Email address").fill("owner@hotel3d.local");
    await page.getByLabel("Password", { exact: true }).fill("password123");
    await button(page, "Show password").click();
    await button(page, "Hide password").click();
    await button(page, "Sign in").click();
    await page.waitForURL("**/super-admin/dashboard");
    await button(page,"Account menu").click();
    await page.getByRole("link",{name:"Manager view"}).click();
    await page.waitForURL("**/admin/dashboard");
    assert.equal(await button(page,"Account menu").getAttribute("aria-expanded"),"false");
    await button(page,"Account menu").click();
    await button(page,"Log out").click();
    await page.waitForURL("**/login");
    assert.equal(await page.evaluate(()=>localStorage.getItem("hotel3d.auth")),null);
    await page.goto(client+"/super-admin/map");
    await page.waitForURL("**/login");
  });

  await run("guest review and correction", async () => {
    const page = await pageFor(guest,"/guest/report-issue",true);
    const title=page.getByRole("textbox",{name:"Title",exact:true});
    const note=page.getByRole("textbox",{name:"Description",exact:true});
    await title.fill("Service request");
    await note.fill("The TV and Wi-Fi have stopped working.");
    await button(page,"Review request").click();
    await page.getByText("A manager will review this request.").waitFor();
    await button(page,"Edit").click();
    await title.fill("My cooling unit is dripping water");
    await note.fill("My cooling unit is dripping water");
    await button(page,"Review request").click();
    await page.getByText("Service category · AC").waitFor();
    await button(page,"Submit request").click();
    await page.waitForURL("**/guest/tickets");
    const record=(await api(admin,"/issues")).find(t=>t.note==="My cooling unit is dripping water");
    assert.equal(record.category,"AC");
    assert.equal(record.assignedTeam,"maintenance");
    assert.equal(record.status,"open");
  });

  await run("ticket", async () => {
    const page = await pageFor(null, "/login", true);
    await button(page, "Use a stay code").click();
    await page.getByLabel("Room number (optional)").fill("201");
    await page.getByLabel("Stay access code").fill("201VIP");
    await button(page, "Sign in").click();
    await page.waitForURL("**/guest");
    await page.goto(client + "/guest/report-issue");
    const pick = page.getByLabel("Request type");
    await pick.waitFor();
    const value = await pick.locator("option").filter({ hasText: /no signal/i }).first().getAttribute("value");
    await pick.selectOption(value);
    await page.getByLabel("Note (optional)").fill("Test router at desk");
    await button(page, "Review request").click();
    await button(page, "Submit request").click();
    const card = page.locator("article").filter({ hasText: "Test router at desk" }).first();
    await card.getByText(/20 min target/).waitFor();
    await card.getByText("Escalate privately to the owner").click();
    await card.locator("textarea").fill("Please contact me privately");
    await button(card, "Send to owner").click();
    await card.getByText(/Private complaint.*submitted/).waitFor();
    const inbox = await pageFor(owner, "/super-admin/ticket-log");
    await inbox.getByText("Please contact me privately").waitFor();
    await button(inbox, "Acknowledge").click();
    await card.getByText(/Seen by owner/).waitFor();
    await inbox.getByLabel("Private reply to guest").fill("I will call the room");
    await button(inbox, "Send reply").click();
    await card.getByText(/I will call the room/).waitFor();
    const t = (await api(admin, "/issues")).find(i => i.note === "Test router at desk");
    await api(admin, "/issues/" + t._id, "PATCH", { version: t.__v, assignedTo: it.user.id });
    const work = await pageFor(it, "/admin/staff", true);
    const task = work.locator(".clean-list-item").filter({ hasText: t.ticketCode });
    await task.getByText(/20 min target/).waitFor();
    await task.getByLabel("Internal progress note").fill("Router diagnostic started");
    await task.locator("button").filter({hasText: /Accept/}).click();
    await button(task, "On the way").waitFor();
    await card.locator("li.lr-done").filter({ hasText: "Accepted" }).waitFor();
    assert.doesNotMatch(await card.innerText(), /Router diagnostic/);
    const manager = await pageFor(admin, "/admin/tickets");
    await manager.getByLabel("Employee", { exact: true }).selectOption(it.user.id);
    await manager.getByText(t.ticketCode, { exact: false }).first().waitFor();
    assert.doesNotMatch(await manager.locator("body").innerText(), /contact me privately/);
    await inbox.goto(client + "/super-admin/analytics");
    await inbox.getByText("Dining by service").waitFor();
    await inbox.getByLabel("Through").fill("1999-01-01");
    await button(inbox, "Apply dates").click();
    await inbox.getByText(/Based on 0 resolved/).waitFor();
  });

  await run("tour", async () => {
    const a = randomBytes(12).toString("hex"), b = randomBytes(12).toString("hex");
    const map = "/super-admin/guest-map/4";
    const sharp = createRequire(new URL("../../server/package.json", import.meta.url))("sharp");
    const raster = await sharp(Buffer.from('<svg width="1024" height="512" xmlns="http://www.w3.org/2000/svg"><rect width="1024" height="512" fill="#287582"/><rect x="0" width="512" height="512" fill="#f9b45c"/><path stroke="white" stroke-width="12" d="M0 256H1024"/></svg>')).png().toBuffer();
    const form = new FormData();
    form.append("image", new Blob([raster], { type: "image/png" }), "test.png");
    const upload = await fetch(server + "/api/super-admin/guest-map/media/panorama",
      { method: "POST", headers: { Authorization: "Bearer " + owner.token }, body: form });
    assert.equal(upload.status, 201);
    const panorama = (await upload.json()).id;
    await api(owner, map, "PUT", { label: "Garden level",
      geometry: [[{x:0,y:0},{x:1,y:0},{x:1,y:1},{x:0,y:1}]], places: [
        { _id: a, name: "Test hall", x:.3,y:.35, gallery:[], panorama, yaw:30, pitch:-10, links:[b] },
        { _id: b, name: "Terrace", x:.7,y:.65, gallery:[], links:[a] }] });
    const perms = "/super-admin/permissions";
    const prior = (await api(owner, perms)).roles.find(r => r.role === "admin").permissions;
    await api(owner, perms + "/admin", "PUT", { permissions:[...prior, "ops.tour.publish"] });
    const publisher = await pageFor(await login("admin"), "/admin/guest-map");
    await publisher.getByRole("button", {name:/Garden level/}).click();
    await publisher.locator("button").filter({hasText:/Test hall/i}).last().click();
    assert.equal(await publisher.getByLabel(/Starting direction/).inputValue(), "30");
    await publisher.getByLabel(/Starting direction/).press("ArrowRight");
    await button(publisher, "Save draft").click();
    await publisher.getByText("Draft saved.").waitFor();
    await button(publisher, "Publish saved draft").click();
    await publisher.getByText("Floor published.").waitFor();
    const saved = (await api(guest, "/guest/map")).find(f => f.floor === 4);
    assert.equal(saved.places[0].yaw,31);
    await publisher.close();
    await api(owner, perms + "/admin", "PUT", { permissions: prior });
    const page = await pageFor(guest, "/guest/explore", true);
    await button(page, "3D map").click();
    const viewport = page.locator(".tour-viewport");
    await viewport.locator("canvas").waitFor();
    const pin = button(viewport, "Test hall");
    await pin.waitFor();
    await page.waitForFunction(() => document.querySelector(".tour-pin")?.style.left);
    const start = await pin.boundingBox();
    const rect = await viewport.boundingBox();
    await page.mouse.move(rect.x + 14,rect.y+rect.height/2);
    await page.mouse.down();
    await page.mouse.move(rect.x+116,rect.y+rect.height/2,{steps:10});
    await page.mouse.up();
    await page.waitForFunction(x => Math.abs(document.querySelector(".tour-pin").getBoundingClientRect().x - x) > 3, start.x);
    await pin.click();
    await page.locator(".hotel-map-panorama canvas").waitFor();
    await page.getByLabel("Zoom", {exact:true}).press("ArrowRight");
    await button(page, "Visit Terrace →").click();
    await button(page, "Visit Test hall →").waitFor();
    await page.getByText("Report an issue here").click();
    await page.getByLabel("Title", {exact:true}).fill("Dirty washroom");
    await page.getByLabel("Description").fill("Please clean the terrace washroom");
    await button(page, "Review request").click();
    await button(page, "Submit request").click();
    await page.getByText("Please clean the terrace washroom").first().waitFor();
    const manager = await pageFor(admin, "/admin/map");
    await manager.getByRole("button", { name:/Public facilities/ }).click();
    const alerts = manager.getByLabel("Public facility alerts");
    await alerts.locator("svg circle").waitFor();
    await alerts.getByText(/Terrace/).waitFor();
    await alerts.getByRole("link").first().click();
    await manager.waitForURL("**/admin/tickets?ticket=*");
  });

  await run("dining", async () => {
    const now = new Date();
    const offset = (480 - now.getUTCHours() * 60 - now.getUTCMinutes() + 2160) % 1440 - 720;
    await api(owner, "/super-admin/settings", "PUT", { timezoneOffsetMinutes: offset });
    const date = (await api(guest, "/dining/today")).hotelNow.date;
    await api(chef, "/dining/menus", "PUT", { date, service: "breakfast", published:true,
      availableSlots:["09:00"], preorderCutoffTime:"09:00",serviceStartTime:"09:00",serviceEndTime:"10:00",
      dishes:["QA omelette","QA juice"].map(name => ({ name, dietary:"veg", preparationMinutes:10 })) });
    const page = await pageFor(guest, "/guest/dining", true);
    const order = async name => {
      const dish = page.locator(".lr-dish").filter({hasText:name});
      await dish.getByText("10 min preparation").waitFor();
      await dish.click();
      await button(page,"Review preorder").click();
      await button(page,"Confirm preorder").click();
      await page.waitForURL("**/guest/orders");
    };
    await order("QA omelette");
    const kitchen = await pageFor(chef, "/admin/dining?view=orders");
    const first = kitchen.locator("tr").filter({hasText:"QA omelette"});
    await first.getByText("10 min prep").click();
    await first.getByLabel("Earliest start").fill("08:55");
    await button(first,"Confirm").click();
    await page.getByText(/Estimated ready 09:05/).waitFor();
    await page.getByText("Add to this order").first().click();
    await page.getByText("Add to QA omelette").waitFor();
    await order("QA juice");
    const second = kitchen.locator("tr").filter({hasText:"QA juice"});
    await button(second,"Confirm").click();
    await page.getByText(/All 2 batches.*09:15/).first().waitFor();
    await first.getByLabel("Batch minutes").fill("15");
    await button(first, "Update estimate").click();
    await page.getByText(/All 2 batches.*09:20/).first().waitFor();
  });

  await run("twin", async () => {
    const rooms = Array.from({ length:50 }, (_, index) => ({
      name: "North " + index, floor: 8,
      points: Array.from({ length:30 }, (_,i) => ({
        x: 10 * (index%10) + 4 + 3*Math.cos(i*Math.PI/15),
        y: 7 * Math.floor(index/10) + 3 + 2*Math.sin(i*Math.PI/15),
      })),
    }));
    await api(owner, "/floorplans/commit", "POST", { rooms });
    const page = await pageFor(owner, "/super-admin/digital-twin");
    const warnings = [];
    page.on("console", msg => {
      if (msg.text().includes("synchronously unmount")) warnings.push(msg.text());
    });
    const labels = page.locator(".room-3d-label");
    await labels.first().waitFor({ state:"attached" });
    await button(page, "F8").click();
    await page.waitForFunction(() => document.querySelectorAll(".room-3d-label").length === 50);
    await button(page, "F2").click();
    await page.locator(".room-3d-label").filter({hasText:"Room 201"}).first().waitFor();
    await page.getByRole("button", { name:"All Floors" }).click();
    await page.waitForFunction(() => document.querySelectorAll(".room-3d-label").length >= 56);
    assert.deepEqual(warnings, []);
  });

  await run("editor", async () => {
    const points = Array.from({length:30}, (_,i) => ({
      x: 4 + 3*Math.cos(i*Math.PI/15), y: 3 + 2*Math.sin(i*Math.PI/15) }));
    const oval = await api(owner, "/rooms", "POST", { name: "QA oval", floor: 7, points });
    const page = await pageFor(owner, "/super-admin/hotel-builder?tab=room&roomId=" + oval._id);
    const stage = page.locator(".konvajs-content").first();
    await stage.waitFor();
    const area = page.getByTestId("area-value");
    await area.filter({hasText:/18[.,]7/}).waitFor();
    assert.equal(await page.locator(".wall-label-btn").count(), 0);
    const before = await area.innerText();
    const box = await stage.boundingBox();
    const x = box.x + 350, y = box.y + 150;
    await page.mouse.move(x,y);
    await page.mouse.down();
    await page.mouse.move(x + 35,y,{steps:10});
    await page.mouse.up();
    await page.waitForFunction(before => document.querySelector('[data-testid="area-value"]').innerText !== before, before);
    await page.getByLabel("Wall lengths").check();
    assert.equal(await page.locator(".wall-label-btn").count(), 30);
  });
  assert.deepEqual(errors, []);
} finally { await browser.close(); }
