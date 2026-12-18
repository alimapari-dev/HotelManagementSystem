import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import AuditLog from "../src/models/AuditLog.js";
import BuffetMenu, { DINING_SERVICES } from "../src/models/BuffetMenu.js";
import HotelSetting from "../src/models/HotelSetting.js";
import Issue, { ISSUE_STATUSES } from "../src/models/Issue.js";
import { RESPONSIBLE_TEAMS } from "../src/models/IssueCatalog.js";
import Room from "../src/models/Room.js";
import Stay from "../src/models/Stay.js";
import User, { STAFF_DEPARTMENTS } from "../src/models/User.js";
import { servesTeam } from "../src/utils/issueOperations.js";

test("demo setup creates usable staff, published services and routed tickets without resetting work", async t => {
  const mongo = new URL(process.env.GUEST_TEST_MONGODB_URI || "mongodb://127.0.0.1:27017");
  const dbName = "seed_integration_" + randomUUID().replaceAll("-", "");
  mongo.pathname = "/" + dbName;
  const run = (mode = "test") => promisify(execFile)(process.execPath, ["src/seed.js"], {
    cwd: fileURLToPath(new URL("../", import.meta.url)),
    env: { ...process.env, NODE_ENV: mode, MONGODB_URI: mongo.href, JWT_SECRET: randomUUID() },
  });
  await mongoose.connect(mongo.href, { serverSelectionTimeoutMS: 4000 });
  t.after(async () => {
    assert.equal(mongoose.connection.name, dbName);
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  await assert.rejects(run("production"), /outside production/);
  await run();
  const staff = await User.find({ role: { $nin: ["guest", "super_admin"] }, active: true });
  for (const department of STAFF_DEPARTMENTS) {
    const members = staff.filter(user => user.department === department);
    assert.equal(members.length, 3, department);
    if (RESPONSIBLE_TEAMS.includes(department)) assert.ok(members.every(user => servesTeam(user, department)));
  }
  assert.ok(await bcrypt.compare("password123", staff.find(user => user.email === "chef3@hotel3d.local").passwordHash));
  const stay = await Stay.findOne({ active: true, accessCode: "201VIP" });
  assert.equal((await Room.findById(stay.room)).status, "occupied");
  const menus = await BuffetMenu.find();
  assert.deepEqual(new Set(menus.map(menu => menu.service)), new Set(DINING_SERVICES));
  for (const menu of menus) {
    assert.equal(menu.published, true);
    assert.ok(menu.publishedAt);
    assert.deepEqual(menu.publications.map(event => event.kind), ["published"]);
    assert.equal(menu.updatedBy, "Chef 1");
    assert.equal(menu.dishes.length, 4);
    assert.deepEqual(new Set(menu.dishes.map(dish => dish.dietary)), new Set(["veg", "non_veg"]));
    assert.ok(menu.availableSlots.at(-1) >= menu.preorderCutoffTime);
  }

  const issues = await Issue.find().populate("assignedTo");
  assert.equal(issues.length, 7);
  assert.deepEqual(new Set(issues.map(issue => issue.assignedTeam)), new Set(RESPONSIBLE_TEAMS));
  assert.deepEqual(new Set(issues.map(issue => issue.status)), new Set(ISSUE_STATUSES));
  assert.equal(issues.filter(issue => issue.stay?.equals(stay._id)).length, 3);
  for (const issue of issues) {
    assert.ok(issue.ticketCode && issue.slaTargetMinutes);
    assert.equal(issue.history.at(-1).status, issue.status);
    if (issue.assignedTo) assert.ok(servesTeam(issue.assignedTo, issue.assignedTeam));
    if (issue.status === "resolved") assert.ok(issue.guestResolution && issue.resolvedAt);
  }

  const desk = staff.find(user => user.email === "frontdesk2@hotel3d.local");
  const housekeeper = staff.find(user => user.email === "housekeeping2@hotel3d.local");
  const previousDeskName = "Previous front desk demo name";
  const previousHousekeeperName = "Previous housekeeping demo name";
  await User.collection.updateOne({ _id: desk._id }, {
    $set: { name: previousDeskName },
    $unset: { availability: "", demoGuest: "" },
  });
  await User.updateOne({ _id: housekeeper._id }, { name: previousHousekeeperName });
  await User.updateOne({ email: "chef@hotel3d.local" }, { name: "Previous chef demo name" });
  await BuffetMenu.updateMany({}, { updatedBy: "Previous chef demo name" });
  await Issue.updateMany({ reportedBy: desk.name }, {
    $set: { reportedBy: previousDeskName, "history.0.actorName": previousDeskName },
  });
  await Issue.updateOne({ assignedTo: housekeeper._id }, { assignedToName: previousHousekeeperName });
  await AuditLog.updateMany({ actor: desk._id }, { actorName: previousDeskName });
  await run();

  assert.equal((await User.findById(desk._id)).name, "Front Desk 2");
  const migratedDesk = await User.collection.findOne({ _id: desk._id });
  assert.ok(!Object.hasOwn(migratedDesk, "availability") && !Object.hasOwn(migratedDesk, "demoGuest"));
  assert.equal((await User.findById(housekeeper._id)).name, "Housekeeping 2");
  assert.equal((await Issue.findOne({ assignedTo: housekeeper._id })).assignedToName, "Housekeeping 2");
  assert.ok(await Issue.exists({ reportedBy: "Front Desk 2", "history.0.actorName": "Front Desk 2" }));
  assert.ok(await AuditLog.exists({ actor: desk._id, actorName: "Front Desk 2" }));
  assert.equal(await BuffetMenu.countDocuments({ updatedBy: "Chef 1" }), menus.length);

  await Room.updateOne({ name: "Room 101" }, { wallHeight: 4.25 });
  await HotelSetting.updateOne({}, { hotelName: "Edited hotel" });
  await User.updateOne({ email: "chef@hotel3d.local" }, { active: false });
  await BuffetMenu.updateOne({ service: "dinner" }, { published: false, "dishes.0.name": "Chef's special" });
  await Issue.updateOne({ status: "in_progress" }, { internalNotes: "Waiting for a part" });
  const snapshot = () => Promise.all([User, HotelSetting, Room, Stay, BuffetMenu, Issue].map(
    model => model.find().sort({ _id: 1 }).lean()));
  const before = await snapshot();
  await run();
  assert.deepEqual(await snapshot(), before);
});
