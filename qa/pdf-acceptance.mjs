// Run from the repository root with node --test qa/pdf-acceptance.mjs.
// These acceptance tests describe the December report and pitch, including known gaps.
// They run on loopback and generate their own temporary database and signing secret.
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import { setTimeout as sleep } from "node:timers/promises";

const serverDir = new URL("../server/", import.meta.url);
const mongoose = createRequire(new URL("package.json", serverDir))("mongoose");
const db = "hotel_acceptance_" + randomUUID().replaceAll("-", "");
const env = {
  ...process.env, NODE_ENV: "test", JWT_SECRET: randomUUID(), GEMINI_API_KEY: "",
  MONGODB_URI: "mongodb://127.0.0.1:27017/" + db,
};
let server, base, owner, manager, chef, it, guest, desk;
const run = (path) => spawn(process.execPath, [path], {
  cwd: serverDir, env, windowsHide: true, stdio: ["ignore", "ignore", "inherit"],
});

async function request(user, path, method = "GET", body) {
  const response = await fetch(base + path, {
    method, signal: AbortSignal.timeout(10000), body: JSON.stringify(body),
    headers: { "Content-Type": "application/json", ...(user && { Authorization: "Bearer " + user.token }) },
  });
  const data = response.status === 204 ? null : await response.json();
  return { code: response.status, data };
}
async function api(user, path, method, body) {
  const { code, data } = await request(user, path, method, body);
  assert.ok(code >= 200 && code < 300, (method || "GET") + " " + path + " returned " + code + " " + (data?.error || ""));
  return data;
}
const staff = name => api(null, "/auth/login", "POST", { email: name + "@hotel3d.local", password: "password123" });
const stay = accessCode => api(null, "/auth/guest-login", "POST", { accessCode });
const findIssue = async (id, who = owner) => (await api(who, "/issues")).find(i => i._id === id);
const report = (who, title, submissionKey = randomUUID()) =>
  api(who, "/guest/requests", "POST", { title, description: "Please help", submissionKey });
const vertices = pairs => pairs.map(([x, y]) => ({ x, y }));
const suite = () => ({
  name: "QA " + randomUUID().slice(0, 8), floor: 7, roomType: "suite",
  points: vertices([[0, 0], [4, 0], [4, 2], [2, 2], [2, 4], [0, 4]]),
  amenities: [{ type: "WiFi router", x: 1, y: 1, rotation: 45 }],
});
const cross = vertices([[0, 0], [4, 4], [0, 4], [4, 0]]);
const room = () => api(owner, "/rooms", "POST", suite());
const target = async (actor, path, method, body) => (await request(actor, path, method, body)).code;

before(async () => {
  const listener = createServer();
  listener.listen(0, "127.0.0.1");
  await once(listener, "listening");
  env.PORT = String(listener.address().port);
  await new Promise(resolve => listener.close(resolve));
  base = "http://127.0.0.1:" + env.PORT + "/api";
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
  const [status] = await once(run("src/seed.js"), "exit");
  assert.equal(status, 0, "Test seed failed");
  server = run("src/index.js");
  for (let i = 0; i < 150; i++) {
    if (server.exitCode !== null) throw Error("Isolated API exited");
    if (await fetch(base + "/health").then(r => r.ok).catch(() => false)) break;
    await sleep(100);
  }
  [owner, manager, chef, it, desk, guest] = await Promise.all([
    ...["owner", "admin", "chef", "it", "frontdesk"].map(staff), stay("201VIP"),
  ]);
}, { timeout: 90000 });

after(async () => {
  if (server && server.exitCode === null && server.signalCode === null) {
    const exit = once(server, "exit");
    server.kill();
    await exit;
  }
  try {
    if (mongoose.connection.readyState === 1) {
      assert.equal(mongoose.connection.name, db);
      assert.match(db, /^hotel_acceptance_[a-f0-9]{32}$/);
      await mongoose.connection.dropDatabase();
    }
  } finally { await mongoose.disconnect(); }
});

test("p4 · One simultaneous check-in wins and checkout ends the session", async () => {
  const r = await room();
  const arrive = () => request(desk, "/stays/checkin", "POST", { roomId: r._id, guestName: "QA" });
  const results = await Promise.all([arrive(), arrive()]);
  assert.equal(results.filter(x => x.code === 201).length, 1);
  assert.ok(results.some(x => [400, 409].includes(x.code)));
  const active = results.find(x => x.code === 201).data.stay;
  const visitor = await stay(active.accessCode);
  assert.equal(await target(visitor, "/rooms/" + guest.user.roomId), 403);
  await api(desk, "/stays/" + active._id + "/checkout", "POST");
  assert.equal(await target(visitor, "/guest/my-room"), 401);
  assert.equal((await api(owner, "/rooms/" + r._id)).status, "cleaning_requested");
});

test("p4 · Room number alone is insufficient", async () => {
  assert.ok([400, 401].includes(await target(null, "/auth/guest-login", "POST", { roomNumber: "201" })));
});

test("pitch p3 · Matching room and stay code work together", async () => {
  const session = await api(null, "/auth/guest-login", "POST", { roomNumber: "201", accessCode: "201VIP" });
  assert.equal(session.user.roomId, guest.user.roomId);
  assert.ok([400, 401, 403].includes(await target(null, "/auth/guest-login", "POST", { roomNumber: "202", accessCode: "201VIP" })));
});

test("pp4,6 · Report examples reach the intended teams from the guest text form", async () => {
  const expected = {
    "Wi-Fi not working": "it", "Dirty washroom": "housekeeping", "No electricity": "electrician",
    "Water leakage": "plumber", "Wardrobe broken": "maintenance", "Socket not working": "electrician",
    "AC not cooling": "maintenance", "No hot water": "plumber",
  };
  const actual = {};
  for (const title of Object.keys(expected)) {
    const ticket = await report(guest, title);
    actual[title] = (await findIssue(ticket._id)).assignedTeam;
  }
  assert.deepEqual(actual, expected);
});

test("p10 · Concurrent retries of the same submission keep a single timer", async () => {
  const key = randomUUID();
  const send = () => report(guest, "Internet disconnected", key);
  const [a, b] = await Promise.all([send(), send()]);
  assert.equal(a._id, b._id);
  assert.equal(a.startedAt, b.startedAt);
});

test("pp4,11 · Guest sees the original service target or due time", async () => {
  const item = await report(guest, "Wi-Fi not working");
  const [record, view] = await Promise.all([findIssue(item._id), findIssue(item._id, guest)]);
  assert.equal(record.slaTargetMinutes, 20);
  assert.ok(view.slaDueAt === record.slaDueAt || view.slaTargetMinutes === 20, "The guest ticket lacks the target and deadline");
});

test("pp6,10 · The guest timeline does not say accepted before the technician acts", async () => {
  const t = await report(guest, "Wi-Fi problem");
  const assigned = await api(manager, "/issues/" + t._id, "PATCH", { assignedTo: it.user.id, version: (await findIssue(t._id)).__v });
  assert.ok(!assigned.assignmentAcceptedAt);
  const visible = await findIssue(t._id, guest);
  assert.ok(!visible.acceptedAt && !visible.history.some(h => h.status === "accepted"), "The manager's dispatch is shown as acceptance");
});

test("p10 · Last open warning clears, base occupancy persists and simultaneous resolutions save once", async () => {
  const r = await room();
  const { stay: active } = await api(desk, "/stays/checkin", "POST", { roomId: r._id, guestName: "QA" });
  const visitor = await stay(active.accessCode);
  const first = await report(visitor, "Internet unavailable");
  const second = await report(visitor, "Wi-Fi too slow");
  const markers = async () => (await api(manager, "/issues?view=map&room=" + r._id)).length;
  assert.equal(await markers(), 2);
  for (const t of [first, second]) {
    const path = "/issues/" + t._id;
    await api(manager, path, "PATCH", { assignedTo: it.user.id, version: (await findIssue(t._id)).__v });
    for (const status of ["accepted", "on_the_way", "in_progress"]) await api(it, path + "/status", "PATCH", { status });
    const close = () => target(it, path + "/status", "PATCH", {
      status: "resolved", expectedStatus: "in_progress", guestResolution: "Restored",
    });
    assert.deepEqual((await Promise.all([close(), close()])).sort(), [200, 409]);
    const closed = await findIssue(t._id);
    assert.equal(await close(), 409);
    assert.equal((await findIssue(t._id)).resolvedAt, closed.resolvedAt);
    assert.equal(closed.resolutionDurationMs, Date.parse(closed.resolvedAt) - Date.parse(t.startedAt));
    assert.equal(await markers(), t === first ? 1 : 0);
  }
  assert.equal((await api(manager, "/rooms/" + r._id)).status, "occupied");
});

test("p8 · A room with an active stay cannot be marked ready for another guest", async () => {
  const r = await room();
  await api(desk, "/stays/checkin", "POST", { roomId: r._id, guestName: "QA" });
  assert.ok([400, 409, 422].includes(await target(manager, "/rooms/" + r._id + "/status", "PATCH", { status: "ready" })));
});

test("pp9,12 · Only the owner writes geometry and the six-corner suite persists", async () => {
  const r = await room();
  assert.equal(r.points.length, 6);
  assert.equal((await api(manager, "/rooms/" + r._id)).amenities[0].rotation, 45);
  for (const actor of [manager, desk, it, guest, chef]) {
    assert.equal(await target(actor, "/rooms", "POST", suite()), 403);
    assert.equal(await target(actor, "/rooms/" + r._id, "PUT", suite()), 403);
    assert.equal(await target(actor, "/rooms/" + r._id, "DELETE"), 403);
    assert.equal(await target(actor, "/floorplans/commit", "POST", { rooms: [suite()] }), 403);
  }
});

for (const [name, change] of [
  ["self-intersection", { points: cross, amenities: [] }],
  ["zero area", { points: vertices([[0, 0], [1, 1], [2, 2]]), amenities: [] }],
  ["outside router", { amenities: [{ type: "WiFi router", x: 3, y: 3 }] }],
  ["overlapping fixtures", { amenities: [{ type: "bed", x: 1, y: 1 }, { type: "TV", x: 1, y: 1 }] }],
]) {
  test("p12 · Room editor API rejects " + name, async () => {
    const code = await target(owner, "/rooms", "POST", { ...suite(), ...change });
    assert.ok([400, 422].includes(code), "Save returned HTTP " + code);
  });
}

test("pp12,19 · Floor publication rejects a self-intersecting room", async () => {
  const code = await target(owner, "/floorplans/commit", "POST", { rooms: [{ ...suite(), points: cross, amenities: [] }] });
  assert.ok([400, 422].includes(code), "Publish returned HTTP " + code);
});

test("pp12,19 · Failed floor publication leaves no partial edits", async () => {
  const good = suite();
  const code = await target(owner, "/floorplans/commit", "POST", { rooms: [good, { ...suite(), points: [] }] });
  assert.ok([400, 422].includes(code));
  assert.equal((await api(owner, "/rooms")).some(r => r.name === good.name), false, "The first room persisted despite the error");
});

test("pp7,14 · Chef has no access to hotel-wide room geometry", async () => {
  const response = await request(chef, "/rooms");
  assert.ok(response.code === 403 || (response.code === 200 && response.data.every(r => !r.points && !r.walls)), "The kitchen account received room geometry");
});

test("pp8,14,15 · Revoking operations permissions blocks the corresponding changes", async () => {
  const path = "/super-admin/permissions";
  const saved = (await api(owner, path)).roles.find(x => x.role === "admin").permissions;
  const remove = ["ops.catalog.manage", "ops.guests.checkin_out", "ops.rooms.status", "ops.dashboard.read"];
  const r = await room();
  const entry = (await api(manager, "/catalog"))[0];
  try {
    await api(owner, path + "/admin", "PUT", { permissions: saved.filter(p => !remove.includes(p)) });
    const user = await staff("admin");
    const results = {
      dashboard: await target(user, "/dashboard/summary"),
      stays: await target(user, "/stays"),
      catalog: await target(user, "/catalog/" + entry._id, "PUT", { timeLimitMinutes: 12 }),
      status: await target(user, "/rooms/" + r._id + "/status", "PATCH", { status: "maintenance" }),
      checkIn: await target(user, "/stays/checkin", "POST", { roomId: (await room())._id, guestName: "QA" }),
    };
    assert.deepEqual(results, { dashboard: 403, stays: 403, catalog: 403, status: 403, checkIn: 403 });
  } finally {
    await api(owner, path + "/admin", "PUT", { permissions: saved });
  }
});

async function breakfast() {
  // Change only the test property's local offset. Breakfast is open for preorders.
  const now = new Date();
  const offset = (480 - now.getUTCHours() * 60 - now.getUTCMinutes() + 2160) % 1440 - 720;
  await api(owner, "/super-admin/settings", "PUT", { timezoneOffsetMinutes: offset });
  const date = (await api(guest, "/dining/today")).hotelNow.date;
  const service = "breakfast";
  return api(chef, "/dining/menus", "PUT", {
    date, service, serviceStartTime: "09:00", serviceEndTime: "11:00", published: true,
    preorderCutoffTime: "10:00", availableSlots: ["09:00", "09:30", "10:00"],
    dishes: ["Sandwich", "Fruit", "Juice"].map(name => ({
      name, dietary: "veg", available: true, preparationMinutes: 10, description: "Breakfast item",
    })),
  });
}

test("p7 · Accepted dish snapshots survive a menu change and new orders reject sold-out items", async () => {
  const menu = await breakfast();
  const dish = menu.dishes[0];
  const order = { date: menu.date, service: menu.service, dishId: dish._id, requestedTime: "09:00", servings: 2 };
  const current = await api(guest, "/dining/preorders", "POST", order);
  const path = "/dining/preorders/" + current._id;
  await api(chef, path, "PATCH", { action: "confirm" });
  await api(chef, "/dining/menus", "PUT", {
    ...menu, dishes: [{ ...dish, name: "Replacement", available: false }],
  });
  assert.equal((await api(guest, path)).dishName, "Sandwich");
  assert.equal(await target(guest, "/dining/preorders", "POST", order), 400);
});

test("pp17–18 · A guest can see the preparation estimate the chef published", async () => {
  const published = await breakfast();
  const { menus } = await api(guest, "/dining/today");
  const breakfastMenu = menus.find(menu => menu.date === published.date && menu.service === "breakfast");
  assert.equal(breakfastMenu.dishes[0].preparationMinutes, 10);
});

async function queue(slots) {
  const r = (await api(owner, "/rooms")).find(item => item.name === "Room 202");
  await api(manager, "/rooms/" + r._id + "/status", "PATCH", { status: "ready" });
  const { stay: second } = await api(desk, "/stays/checkin", "POST", { guestName: "QA", roomId: r._id });
  const other = await stay(second.accessCode);
  const menu = await breakfast();
  const { date, service } = menu;
  const ids = [];
  for (const [i, user] of [guest, other, guest].entries()) {
    const body = { date, service, dishId: menu.dishes[i]._id, servings: [5, 2, 1][i],
      requestedTime: slots[i], submissionKey: randomUUID() };
    const order = await api(user, "/dining/preorders", "POST", body);
    assert.equal((await api(user, "/dining/preorders", "POST", body))._id, order._id);
    await api(chef, "/dining/preorders/" + order._id, "PATCH", { action: "confirm" });
    ids.push(order._id);
  }
  const items = (await api(chef, "/dining/preorders?date=" + date)).preorders;
  await api(desk, "/stays/" + second._id + "/checkout", "POST");
  return items.filter(o => ids.includes(o._id)).map(o => o.dishName);
}

test("p18 · Three separate orders from 201, 202, 201 retain order at the same slot", async () => {
  assert.deepEqual(await queue(["09:00", "09:00", "09:00"]), ["Sandwich", "Fruit", "Juice"]);
});

test("pp17–18 · Accepted orders preserve submission order across dining slots", async () => {
  assert.deepEqual(await queue(["10:00", "09:30", "09:00"]), ["Sandwich", "Fruit", "Juice"]);
});


test("Private complaints keep the original ticket and stay private through owner acknowledgement and reply", async () => {
  const visitorRoom = await room();
  const { stay: visit } = await api(desk, "/stays/checkin", "POST", { guestName: "Visitor", roomId: visitorRoom._id });
  const visitor = await stay(visit.accessCode);
  const t = await report(guest, "No electricity");
  const path = "/issues/" + t._id + "/complaints";
  const inbox = "/super-admin/complaints";
  const body = { submissionKey: randomUUID(), message: "private " + randomUUID() };
  assert.equal(await target(visitor, path, "POST", body), 404);
  const receipt = await api(guest, path, "POST", body);
  assert.equal((await api(guest, path, "POST", body))._id, receipt._id);
  assert.equal(await target(guest, path, "POST", { ...body, message: "Other" }), 409);
  for (const actor of [manager, it, chef, desk, guest]) {
    assert.equal(await target(actor, inbox), 403);
    assert.equal(await target(actor, inbox + "/" + receipt._id, "PATCH", { status: "acknowledged" }), 403);
  }
  const items = await api(owner, inbox);
  assert.equal(items.length, 1);
  const item = items[0];
  assert.equal(item.issue._id, t._id);
  assert.equal(item.message, body.message);
  const reply = inbox + "/" + item._id;
  await api(owner, reply, "PATCH", { status: "acknowledged", version: item.__v });
  const acknowledged = (await api(guest, "/guest/my-room")).complaints[0];
  assert.equal(acknowledged.status, "acknowledged");
  assert.ok(acknowledged.acknowledgedAt);
  const answer = { status: "answered", response: "Private answer", version: item.__v };
  assert.equal(await target(owner, reply, "PATCH", answer), 409);
  await api(owner, reply, "PATCH", { ...answer, version: item.__v + 1 });
  assert.equal((await api(guest, "/guest/my-room")).complaints[0].response, answer.response);
  const notifications = (await api(guest, "/guest/notifications")).notifications;
  const notice = notifications.find(n => n.id === "reply:" + item._id);
  assert.ok(notice);
  assert.equal(await target(visitor, "/guest/notifications/" + notice.id + "/read", "PATCH"), 404);
  assert.deepEqual((await api(visitor, "/guest/my-room")).complaints, []);
  const operational = await findIssue(t._id, manager);
  assert.equal(operational.startedAt, t.startedAt);
  assert.equal(operational.history.length, 1);
  assert.equal(JSON.stringify(operational).includes(body.message), false);
  assert.equal(JSON.stringify(await api(owner, "/super-admin/audit-logs")).includes(body.message), false);
  await api(desk, "/stays/" + visit._id + "/checkout", "POST");
});

test("Staff acknowledgement reaches the guest but the internal progress note stays private", async () => {
  const t = await report(guest, "Wi-Fi no signal");
  const path = "/issues/" + t._id;
  const assigned = await api(manager, path, "PATCH", { assignedTo: it.user.id, version: (await findIssue(t._id)).__v });
  const note = "staff-only-" + randomUUID();
  await api(it, path + "/status", "PATCH", { status: "accepted", note, version: assigned.__v });
  const own = await findIssue(t._id, guest);
  assert.ok(own.acceptedAt && Date.parse(own.acceptedAt) >= Date.parse(own.assignedAt));
  assert.equal(own.history.at(-1).status, "accepted");
  assert.equal(JSON.stringify(own).includes(note), false);
  assert.equal((await findIssue(t._id)).history.at(-1).note, note);
});

test("Floor publication preflights linked rooms, versions and incomplete walls before writing", async () => {
  const a = await room();
  const b = await room();
  const submit = rooms => target(owner, "/floorplans/commit", "POST", { rooms, updateAmenityPositions: true });
  assert.equal(await submit([{ ...a, name: "Must not save" }, { ...b, amenities: [] }]), 409);
  assert.equal((await api(owner, "/rooms/" + a._id)).name, a.name);
  assert.equal(await submit([a, a]), 409);
  assert.equal(await submit([{ ...a, walls: a.walls.slice(0, 2) }]), 400);
  assert.equal(await submit([a, { ...b, name: "Revised" }, suite()]), 201);
  assert.equal((await api(owner, "/rooms/" + b._id)).name, "Revised");
});

test("Linked batches preserve FIFO, adjust after a chef revision, and reject cross-stay additions", async () => {
  const menu = await breakfast();
  const { date, service } = menu;
  const path = "/dining/preorders";
  const previous = (await api(chef, path + "?date=" + date)).preorders;
  for (const order of previous.filter(o => o.service === service && o.status === "confirmed")) {
    await api(chef, path + "/" + order._id, "PATCH", { action: "decline", reason: "Reset isolated queue" });
  }
  const body = { date, service, dishId: menu.dishes[0]._id, requestedTime: "09:00", servings: 5 };
  const original = await api(guest, path, "POST", body);
  const orderPath = path + "/" + original._id;
  const accepted = await api(chef, orderPath, "PATCH", { action: "confirm", earliestStart: "08:55" });
  const offset = (await api(guest, "/dining/today")).hotelNow.timezoneOffsetMinutes;
  const local = value => new Date(Date.parse(value) + offset * 60000).toISOString().slice(11,16);
  assert.equal(local(accepted.estimatedReadyAt), "09:05");
  assert.equal(accepted.readyAt, null);
  const extra = { ...body, servings: 1, parentOrder: original._id, dishId: menu.dishes[1]._id, submissionKey: randomUUID() };
  const visitorRoom = await room();
  const { stay: visit } = await api(desk, "/stays/checkin", "POST", { guestName: "Visitor", roomId: visitorRoom._id });
  const visitor = await stay(visit.accessCode);
  assert.equal(await target(visitor, path, "POST", extra), 400);
  const addition = await api(guest, path, "POST", extra);
  assert.equal(addition.parentOrder, original._id);
  assert.equal((await api(guest, path, "POST", extra))._id, addition._id);
  const addedPath = path + "/" + addition._id;
  const second = await api(chef, addedPath, "PATCH", { action: "confirm" });
  assert.equal(second.estimatedStartAt, accepted.estimatedReadyAt);
  assert.equal(local(second.estimatedReadyAt), "09:15");
  assert.equal(await target(manager, orderPath, "PATCH", { action: "estimate", preparationMinutes: 5 }), 403);
  assert.equal(await target(chef, orderPath, "PATCH", { action: "estimate", preparationMinutes: 0 }), 400);
  await api(chef, orderPath, "PATCH", { action: "estimate", preparationMinutes: 15 });
  assert.equal(local((await api(guest, addedPath)).estimatedReadyAt), "09:20");
  assert.equal((await api(guest, orderPath)).servings, 5);
  await api(desk, "/stays/" + visit._id + "/checkout", "POST");
});

test("Owner reports respect hotel dates, meal periods, and recorded work intervals", async () => {
  const route = "/super-admin/analytics";
  assert.equal(await target(manager, route), 403);
  assert.equal(await target(owner, route + "?from=2026-02-29"), 400);
  assert.equal(await target(owner, route + "?from=2026-03-01&to=2026-02-01"), 400);
  const empty = await api(owner, route + "?to=1999-01-01");
  assert.equal(empty.totalTickets, 0);
  assert.equal(empty.diningStats.total, 0);
  const stats = await api(owner, route);
  assert.ok(stats.measured >= 2 && stats.avgWaitingMs >= 0 && stats.avgWorkMs > 0);
  assert.equal(stats.diningStats.byService.reduce((n,r) => n + r.orders, 0), stats.diningStats.total);
  assert.ok(stats.diningStats.byService.find(r => r.service === "breakfast").orders > 0);
});

test("Delegated tours publish approved floors only, validate links, and place facility alerts separately", async () => {
  const map = "/super-admin/guest-map";
  const floor = map + "/7";
  const permissions = "/super-admin/permissions";
  const saved = (await api(owner, permissions)).roles.find(x => x.role === "admin").permissions;
  const a = new mongoose.Types.ObjectId().toString(), b = new mongoose.Types.ObjectId().toString();
  const draft = { label: "Seventh", geometry: [vertices([[0,0],[1,0],[1,1],[0,1]])], places: [
    { _id: a, name: "Hall", x: .2, y: .6, gallery: [], yaw: 60, pitch: -15, links: [b] },
    { _id: b, name: "Pool", x: .6, y: .3, gallery: [], links: [a] },
  ] };
  assert.equal(await target(manager, map), 403);
  assert.equal(await target(owner, floor, "PUT", { ...draft, places: draft.places.slice(0,1) }), 400);
  assert.equal(await target(owner, floor, "PUT", { ...draft, places: [{ ...draft.places[0], pitch: 90 }, draft.places[1]] }), 400);
  const created = await api(owner, floor, "PUT", draft);
  try {
    await api(owner, permissions + "/admin", "PUT", { permissions: [...saved, "ops.tour.publish"] });
    assert.equal((await api(manager, "/auth/me")).user.canPublishTour, true);
    assert.equal(await target(manager, floor + "/builder"), 403);
    assert.equal(await target(manager, floor, "PUT", { ...draft, geometry: [], version: created.__v }), 403);
    assert.equal(await target(manager, map + "/8", "PUT", draft), 403);
    const updated = await api(manager, floor, "PUT", { ...created.draft, version: created.__v, places: [
      { ...draft.places[0], description: "Welcome" }, draft.places[1],
    ] });
    await api(manager, floor + "/publish", "PATCH", { version: updated.__v, published: true });
    const hall = (await api(guest, "/guest/map")).find(f => f.floor === 7).places[0];
    assert.equal(hall.yaw, 60);
    assert.equal(hall.pitch, -15);
    assert.deepEqual(hall.links, [b]);
    const ticket = await api(guest, "/guest/requests", "POST",
      { title: "Dirty washroom", description: "Please clean", facilityId: a, facilityFloor: 7, submissionKey: randomUUID() });
    const markers = (await api(manager, "/issues?view=facilities")).find(f => f.floor === 7).markers;
    assert.equal(markers.find(t => t._id === ticket._id).x, .2);
    assert.equal((await api(manager, "/issues?view=map")).some(t => t._id === ticket._id), false);
    assert.equal(JSON.stringify(await api(it, "/issues?view=facilities")).includes(ticket._id), false);
    assert.equal(await target(chef, "/issues?view=facilities"), 403);
  } finally {
    await api(owner, permissions + "/admin", "PUT", { permissions: saved });
  }
  assert.equal(await target(manager, map), 403);
});

test("Live service clocks send a single advance reminder and a single escalation across repeated scans", async () => {
  const { escalateOverdueIssues } = await import("../server/src/controllers/issueController.js");
  const { default: Issue } = await import("../server/src/models/Issue.js");
  await import("../server/src/models/Room.js");
  await import("../server/src/models/User.js");
  const ticket = await report(guest, "Wi-Fi no signal");
  const info = await findIssue(ticket._id);
  await api(manager, "/issues/" + ticket._id, "PATCH", { assignedTo: it.user.id, version: info.__v });
  const sent = [];
  function to(room, rooms = []) {
    return { to: target => to(target, [...rooms, room]), emit: (event, data) => sent.push({ event, data, rooms: [...rooms, room] }) };
  }
  const scan = () => escalateOverdueIssues({ to });
  const age = async minutes => Issue.updateOne({ _id: ticket._id }, { $set: {
    startedAt: new Date(Date.now() - minutes * 60000), slaTargetMinutes: 20,
  } });
  await age(17);
  await Promise.all([scan(), scan()]);
  const reminders = sent.filter(e => e.event === "issue:due_soon" && String(e.data._id) === ticket._id);
  assert.equal(reminders.length, 1);
  assert.deepEqual(reminders[0].rooms, ["ticket-managers", "ticket-user:" + it.user.id + ":it"]);
  assert.equal((await findIssue(ticket._id, guest)).overdue, false);
  await age(21);
  await scan();
  await scan();
  const alerts = sent.filter(e => e.event === "issue:escalated" && String(e.data.issue._id) === ticket._id);
  assert.equal(alerts.length, 1);
  assert.deepEqual(alerts[0].rooms, ["ticket-managers"]);
  assert.equal((await findIssue(ticket._id, guest)).overdue, true);
});

test("Fifty 30-corner rooms publish and reload together", async () => {
  const rooms = Array.from({ length: 50 }, (_, i) => ({
    name: "Scale room " + i, floor: 18, points: Array.from({length:30}, (_, j) => ({
      x: (i%10) * 12 + 5 + 4 * Math.cos(j*Math.PI/15),
      y: Math.floor(i/10) * 9 + 4 + 3 * Math.sin(j*Math.PI/15),
    })),
  }));
  const result = await api(owner, "/floorplans/commit", "POST", { rooms });
  assert.equal(result.rooms.length, 50);
  const ids = new Set(result.rooms.map(r => r._id));
  const stored = (await api(manager, "/rooms")).filter(r => ids.has(r._id));
  assert.equal(stored.length, 50);
  assert.ok(stored.every(r => r.points.length === 30 && r.walls.length === 30));
});

test("A database error on a later room restores the first edit and removes new rooms", async () => {
  // The temporary unique index deliberately causes a write-time failure after successful preflight.
  assert.equal(mongoose.connection.name, db);
  const rooms = mongoose.connection.collection("rooms");
  const index = await rooms.createIndex({ floor: 1, name: 1 }, { unique: true, partialFilterExpression: { floor: 37 } });
  const original = await room();
  const extra = { ...suite(), floor: 37 };
  try {
    const code = await target(owner, "/floorplans/commit", "POST", {
      rooms: [{ ...original, name: "Temporary change" }, extra, extra],
    });
    assert.ok([400,409].includes(code));
    assert.equal((await api(owner, "/rooms/" + original._id)).name, original.name);
    assert.equal(await rooms.countDocuments({ floor: 37 }), 0);
  } finally { await rooms.dropIndex(index); }
});

test("Pitch · confirmed dispatch uses available specialists and sends unaccepted offers back exactly once", async () => {
  const { escalateOverdueIssues } = await import("../server/src/controllers/issueController.js");
  const { default: Issue } = await import("../server/src/models/Issue.js");
  const { default: User } = await import("../server/src/models/User.js");
  await import("../server/src/models/Room.js");
  const staffIds = await User.find({department:"it"}).lean();
  const available = staffIds.find(x=>x.email==="it2@hotel3d.local");
  assert.ok(available);
  const settings="/super-admin/settings";
  const previous=(await api(owner,settings)).assistedDispatch;
  const events=[];
  const io = {to(){return this;},emit(event,data){events.push({event,data});}};
  try {
    assert.equal(await target(manager,settings,"PUT",{assistedDispatch:true}),403);
    await api(owner,settings,"PUT",{assistedDispatch:true});
    await User.updateMany({department:"it"},{$set:{availability:"off_duty"}});
    const waiting=await report(guest,"Wi-Fi no signal");
    assert.equal(waiting.status,"open");
    await User.updateOne({_id:available._id},{$set:{availability:"available"}});
    const t=await report(guest,"Wi-Fi no signal");
    const info=await findIssue(t._id);
    assert.equal(info.assignedTo._id,String(available._id));
    assert.ok(info.autoOfferedAt);
    const employee=await staff("it2");
    const accepted=await report(guest,"Wi-Fi no signal");
    await api(employee,"/issues/"+accepted._id+"/status","PATCH",{status:"accepted"});
    const unclear=await report(guest,"Treadmill and Wi-Fi both broken");
    assert.equal(unclear.status,"open");
    for(const message of ["AC not leaking","AC and leaking sink","Wi-Fi and the TV are both broken"]){
      const ticket=await report(guest,message);
      assert.equal(ticket.status,"open");
      assert.equal((await findIssue(ticket._id)).assignedTeam,"frontdesk");
    }
    const ac=await report(guest,"The air conditioner is leaking.");
    assert.equal((await findIssue(ac._id)).assignedTeam,"maintenance");
    assert.equal((await findIssue((await report(guest,"Broken treadmill"))._id)).assignedTeam,"maintenance");
    const age=new Date(Date.now()-301000);
    await Issue.updateMany({_id:{$in:[t._id,accepted._id]}},{$set:{autoOfferedAt:age,startedAt:age}});
    await Issue.updateOne({_id:waiting._id},{$set:{startedAt:age}});
    await Promise.all([escalateOverdueIssues(io),escalateOverdueIssues(io)]);
    await escalateOverdueIssues(io);
    for(const id of [t._id,waiting._id]){
      assert.equal(events.filter(e=>e.event==="issue:unassigned" && e.data.id===id).length,1);
      const expired=await findIssue(id);
      assert.equal(expired.assignedTo,null);
      assert.equal(expired.startedAt,age.toISOString());
      assert.equal(expired.overdue,false);
    }
    assert.equal((await findIssue(accepted._id)).assignedTo._id,employee.user.id);
    assert.equal((await findIssue(t._id,guest)).status,"open");
  } finally {
    await api(owner,settings,"PUT",{assistedDispatch:!!previous});
    for (const s of staffIds) await User.updateOne({_id:s._id},{$set:{availability:s.availability||"available"}});
  }
});

test("Pitch · room history retains both technicians, preserves the original clock and isolates disputes", async () => {
  const r=await room();
  const {stay:visit}=await api(desk,"/stays/checkin","POST",{roomId:r._id,guestName:"History test"});
  const visitor=await stay(visit.accessCode);
  const t=await report(visitor,"Wi-Fi no signal");
  const path="/issues/"+t._id;
  const another=await staff("it2");
  for(const tech of [it,another]){
    const before=await findIssue(t._id);
    await api(manager,path,"PATCH",{version:before.__v,assignedTo:tech.user.id});
    await api(tech,path+"/status","PATCH",{status:"accepted"});
  }
  for(const status of ["on_the_way","in_progress","resolved"]) await api(another,path+"/status","PATCH",{status,guestResolution:"Checked"});
  const dispute=await api(visitor,path+"/complaints","POST",{message:"The router still drops out",submissionKey:randomUUID()});
  const [ticket]=await api(owner,"/issues?room="+r._id);
  assert.equal(ticket.startedAt,t.startedAt);
  assert.equal(ticket.slaDueAt,t.slaDueAt);
  assert.match(ticket.reportDay,/^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(ticket.history.filter(e=>e.action==="assigned").map(e=>e.assignee),[it.user.name,another.user.name]);
  assert.equal(ticket.waitingMs+ticket.workMs,ticket.resolutionDurationMs);
  const inbox="/super-admin/complaints?room=";
  const [linked]=await api(owner,inbox+r._id);
  assert.equal(linked._id,dispute._id);
  assert.equal(linked.issue._id,t._id);
  assert.deepEqual(await api(owner,inbox+(await room())._id),[]);
  assert.equal(await target(manager,inbox+r._id),403);
  assert.equal(await target(owner,inbox+"invalid"),400);
  assert.ok(!JSON.stringify(await api(manager,"/issues?room="+r._id)).includes(linked.message));
  assert.equal(await target(null,"/rehearsal"),404);
});

test("Owner floor analysis rejects invalid uploads and respects offline mode", async () => {
  const path="/floorplans/analyze";
  const send=async (who,floors,cloud=false)=>{
    const body=new FormData();
    for(const floor of floors)body.append("files",new Blob(["not a PNG"],{type:"image/png"}),"floor-"+floor+".png");
    body.append("floors",JSON.stringify(floors));
    body.append("useCloud",String(cloud));
    const response=await fetch(base+path,{method:"POST",body,headers:{Authorization:"Bearer "+who.token}});
    assert.ok((await response.json()).error);
    return response.status;
  };
  assert.equal(await send(manager,[1]),403);
  assert.equal(await send(owner,[1,1]),400);
  assert.equal(await send(owner,[1.5]),400);
  assert.equal(await send(owner,[1],true),400);
  assert.equal(await send(owner,[1]),422);
  assert.equal((await api(owner,"/super-admin/settings")).cloudLabelsAvailable,false);
});

test("Repeated invalid guest logins are throttled", async () => {
  const attempt = () => target(null, "/auth/guest-login", "POST", { roomNumber: "QA", accessCode: "TESTFAIL" });
  assert.equal(await attempt(), 401);
  let code;
  for (let n = 0; n < 20 && code !== 429; n++) code = await attempt();
  assert.equal(code, 429);
});
