import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { io } from "../../client/node_modules/socket.io-client/build/esm-debug/index.js";
import HotelSetting from "../src/models/HotelSetting.js";
import Issue from "../src/models/Issue.js";
import IssueCatalog from "../src/models/IssueCatalog.js";
import { GuestMap } from "../src/models/GuestMap.js";
import Room from "../src/models/Room.js";
import Stay from "../src/models/Stay.js";
import User from "../src/models/User.js";
import { runDemoHotelSeed } from "../src/seedDemoHotel.js";
import { setupGuestRequestCatalog, inferMessyMultilingualFallback } from "../src/services/guestRequestRouting.js";
import { calculateIndoorRoute } from "../src/services/indoorNavigationService.js";
import {
  ensureStaffLiveLocationOnLogin,
  isLocationFresh,
  simulateStaffPositions,
} from "../src/services/indoorPositioningService.js";
import {
  detectEmergency,
  getEligibleCandidatesForIssue,
  selectBestAssigneeForIssue,
} from "../src/services/intelligentDispatchService.js";

const serverDir = fileURLToPath(new URL("../", import.meta.url));

async function freePort() {
  const server = createServer();
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const port = server.address().port;
  await new Promise((resolve) => server.close(resolve));
  return port;
}

test("AI dispatch, indoor routing, positioning freshness, and demo hotel workflows", { timeout: 30000 }, async (t) => {
  const mongo = new URL(process.env.GUEST_TEST_MONGODB_URI || "mongodb://127.0.0.1:27017");
  const dbName = "ai_dispatch_test_" + randomUUID().replaceAll("-", "");
  mongo.pathname = "/" + dbName;
  await mongoose.connect(mongo.href, { serverSelectionTimeoutMS: 4000 });
  t.after(async () => {
    assert.equal(mongoose.connection.name, dbName);
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  await setupGuestRequestCatalog();
  const passwordHash = await bcrypt.hash("password123", 4);
  const staffSpecs = [
    { name: "Maint Near", email: "m_near@test.local", role: "maintenance", department: "maintenance", skills: ["wardrobe"] },
    { name: "Maint Skill", email: "m_skill@test.local", role: "maintenance", department: "maintenance", skills: ["ac", "hvac"] },
    { name: "Maint Busy", email: "m_busy@test.local", role: "maintenance", department: "maintenance", skills: ["ac"], availability: "busy" },
    { name: "Cleaner Close", email: "c_close@test.local", role: "housekeeping", department: "housekeeping", skills: ["cleaning"] },
    { name: "Plumber One", email: "p_one@test.local", role: "maintenance", department: "plumber", skills: ["leakage", "plumbing"] },
  ];
  await User.create(staffSpecs.map((s) => ({ ...s, passwordHash })));

  const seedSummary = await runDemoHotelSeed();
  assert.equal(seedSummary.buildings, 3);
  assert.ok(seedSummary.roomsCreated >= 24);

  const settings = await HotelSetting.findOne({ key: "default" });
  assert.equal(settings.assistedDispatch, true);
  assert.equal(settings.aiAutoAssignEnabled, true);

  const rooms = await Room.find({ archived: { $ne: true } }).lean();
  const floorsFor = (bId) =>
    Array.from(new Set(rooms.filter((r) => (r.buildingId || "main") === bId).map((r) => r.floor))).sort((a, b) => a - b);
  assert.deepEqual(floorsFor("main"), [1, 2, 3, 4, 5]);
  assert.deepEqual(floorsFor("tower"), [1, 2, 3, 4, 5]);
  assert.deepEqual(floorsFor("north"), [1, 2, 3]);
  const room201 = rooms.find((r) => r.name === "Room 201");
  const room101 = rooms.find((r) => r.name === "Room 101");
  assert.ok(room201 && room101);

  // Indoor routing across same floor, multi-floor, and cross-building
  const sameFloor = calculateIndoorRoute(rooms, { buildingId: "main", floor: 2, coordinates: { x: 12, y: 2 } }, { buildingId: "main", floor: 2, coordinates: { x: 2, y: 2 } });
  const multiFloor = calculateIndoorRoute(rooms, { buildingId: "main", floor: 1, coordinates: { x: 2, y: 2 } }, { buildingId: "main", floor: 2, coordinates: { x: 2, y: 2 } });
  const crossBuilding = calculateIndoorRoute(rooms, { buildingId: "tower", floor: 5, coordinates: { x: 3, y: 2 } }, { buildingId: "main", floor: 5, coordinates: { x: 3, y: 2 } });
  assert.equal(sameFloor.floorChanges, 0);
  assert.equal(multiFloor.floorChanges, 1);
  assert.equal(crossBuilding.buildingChange, true);
  assert.ok(multiFloor.estimatedTravelTimeSec > sameFloor.estimatedTravelTimeSec);
  assert.ok(crossBuilding.estimatedTravelTimeSec > multiFloor.estimatedTravelTimeSec);

  // Freshness & live login location
  const mNear = await User.findOne({ email: "m_near@test.local" });
  const mSkill = await User.findOne({ email: "m_skill@test.local" });
  const mBusy = await User.findOne({ email: "m_busy@test.local" });
  const cClose = await User.findOne({ email: "c_close@test.local" });

  // Place Maint Near right outside Room 201 (no AC skill), Maint Skill on Floor 1 (has AC skill), Cleaner Close inside Room 201 (wrong dept)
  await User.updateOne({ _id: mNear._id }, {
    $set: {
      currentLocation: { buildingId: "main", floor: 2, zone: "Near Room 201", coordinates: { x: 2.5, y: 2.5 }, updatedAt: new Date(), source: "simulated" },
    },
  });
  await User.updateOne({ _id: mSkill._id }, {
    $set: {
      currentLocation: { buildingId: "main", floor: 1, zone: "Near Room 101", coordinates: { x: 2.5, y: 2.5 }, updatedAt: new Date(), source: "simulated" },
    },
  });
  await User.updateOne({ _id: cClose._id }, {
    $set: {
      currentLocation: { buildingId: "main", floor: 2, zone: "Room 201", coordinates: { x: 2.0, y: 2.0 }, updatedAt: new Date(), source: "simulated" },
    },
  });
  await User.updateOne({ _id: mBusy._id }, {
    $set: {
      availability: "busy",
      currentLocation: { buildingId: "main", floor: 2, zone: "Room 201", coordinates: { x: 2.0, y: 2.0 }, updatedAt: new Date(), source: "simulated" },
    },
  });

  const acCatalog = await IssueCatalog.findOne({ category: "AC", issue: "not cooling" });
  const acIssue = await Issue.create({
    ticketCode: "TKT-TEST-AC",
    room: room201._id,
    location: { kind: "room", name: room201.name, floor: room201.floor },
    catalogEntry: acCatalog._id,
    category: "AC",
    issue: "not cooling",
    severity: "high",
    priority: "high",
    reportedBy: "Guest 201",
    assignedTeam: "maintenance",
    requiredSkills: ["ac"],
  });

  // Scenario A, B, C: wrong department & busy staff excluded; skilled staff selected over unskilled closer staff
  const { candidates } = await getEligibleCandidatesForIssue(acIssue, { locationStaleSeconds: 300 });
  const candIds = candidates.map((c) => c.employeeId);
  assert.ok(!candIds.includes(String(cClose._id)), "Wrong department must be excluded");
  assert.ok(!candIds.includes(String(mBusy._id)), "Busy staff must be excluded");

  const { selected, decision } = await selectBestAssigneeForIssue(acIssue, { useAi: false });
  assert.equal(selected.employeeId, String(mSkill._id), "Skilled maintenance staff should be selected");
  assert.ok(decision.reasonCodes.length > 0);

  // Scenario E: Rejection excludes rejecting employee and picks next eligible candidate
  acIssue.rejectedBy.push({ user: mSkill._id, reason: "On break" });
  await acIssue.save();
  const afterReject = await selectBestAssigneeForIssue(acIssue, { useAi: false, reason: "staff_rejected" });
  assert.notEqual(afterReject.selected?.employeeId, String(mSkill._id));
  assert.equal(afterReject.selected?.employeeId, String(mNear._id));

  // Scenario F: Stale location check
  const staleLoc = { floor: 2, coordinates: { x: 2, y: 2 }, updatedAt: new Date(Date.now() - 10 * 60 * 1000) };
  assert.equal(isLocationFresh(staleLoc, 300), false);
  const freshLoc = await ensureStaffLiveLocationOnLogin(mNear);
  assert.equal(isLocationFresh(freshLoc, 300), true);

  // Continuous live position updates
  const sim1 = await simulateStaffPositions({ onlyMissing: false });
  assert.ok(sim1.length >= 4);

  // Emergency guardrail & smart messy/unorganized sentence fallback
  assert.equal(detectEmergency("There is smoke and fire in the room"), true);
  assert.equal(detectEmergency("Need two extra bath towels"), false);
  assert.equal(inferMessyMultilingualFallback("bhaiya room mein bahut garmi lag rahi hai kuch thanda nahi ho raha")?.team, "maintenance");
  assert.equal(inferMessyMultilingualFallback("bathroom me sab geela hai paani beh raha hai")?.team, "plumber");
  assert.equal(inferMessyMultilingualFallback("andhera hai batti nahi chal rahi")?.team, "electrician");
  assert.equal(inferMessyMultilingualFallback("kamra ganda hai chadar aur towel bhejo")?.team, "housekeeping");
  assert.equal(inferMessyMultilingualFallback("mobile ka net nahi chal raha")?.team, "it");

  // Operational stays & guest maps seed cleanly and idempotently across 5F/5F/3F
  const opFirst = await runDemoHotelSeed({ includeOperationalData: true });
  assert.ok(opFirst.staysCreated >= 15);
  const opSecond = await runDemoHotelSeed({ includeOperationalData: true });
  assert.equal(opSecond.staysCreated, 0);
  assert.equal(opSecond.issuesCreated, 0);
});

test("end-to-end staff login location, manual & voice auto-assignment, and rejection reassignment over Express API", { timeout: 30000 }, async (t) => {
  const mongo = new URL(process.env.GUEST_TEST_MONGODB_URI || "mongodb://127.0.0.1:27017");
  const dbName = "ai_api_e2e_" + randomUUID().replaceAll("-", "");
  mongo.pathname = "/" + dbName;
  const port = await freePort();
  const secret = randomUUID();
  const env = {
    ...process.env,
    MONGODB_URI: mongo.href,
    JWT_SECRET: secret,
    PORT: String(port),
    NODE_ENV: "test",
    AI_SERVICE_URL: "http://127.0.0.1:19999",
    ENABLE_LIVE_STAFF_SIMULATION: "false",
  };
  await mongoose.connect(mongo.href, { serverSelectionTimeoutMS: 4000 });
  const sockets = [];
  let proc;
  t.after(async () => {
    sockets.forEach((s) => s.disconnect());
    if (proc && proc.exitCode === null && proc.signalCode === null) {
      const done = once(proc, "exit");
      proc.kill();
      await done;
    }
    assert.equal(mongoose.connection.name, dbName);
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });

  await setupGuestRequestCatalog();
  const passwordHash = await bcrypt.hash("password123", 4);
  const [ownerUser, adminUser, p1, p2, m1] = await User.create([
    { name: "Hotel Owner", email: "owner_e2e@test.local", role: "super_admin", department: "management", passwordHash },
    { name: "Admin Manager", email: "admin_e2e@test.local", role: "admin", department: "management", passwordHash },
    { name: "Plumber Near", email: "plumber1@test.local", role: "maintenance", department: "plumber", skills: ["leakage", "plumbing"], passwordHash },
    { name: "Plumber Far", email: "plumber2@test.local", role: "maintenance", department: "plumber", skills: ["plumbing"], passwordHash },
    { name: "Maint Tech", email: "maint1@test.local", role: "maintenance", department: "maintenance", skills: ["ac"], passwordHash },
  ]);
  assert.ok(ownerUser && adminUser && m1);
  await runDemoHotelSeed();
  const room201 = await Room.findOne({ name: "Room 201" });
  await Room.updateOne({ _id: room201._id }, { $set: { status: "occupied" } });
  const stay = await Stay.create({ guestName: "Test Guest 201", room: room201._id, accessCode: "E2E201", active: true });

  // Place Plumber Near in Room 201 corridor (Floor 2) and Plumber Far in Tower Floor 3
  await User.updateOne({ _id: p1._id }, { $set: { currentLocation: { buildingId: "main", floor: 2, zone: "Heritage Corridor F2", coordinates: { x: 2.5, y: 5.5 }, updatedAt: new Date(), source: "simulated" } } });
  await User.updateOne({ _id: p2._id }, { $set: { currentLocation: { buildingId: "tower", floor: 3, zone: "Tower Corridor F3", coordinates: { x: 10.0, y: 6.0 }, updatedAt: new Date(), source: "simulated" } } });

  proc = spawn(process.execPath, ["src/index.js"], { cwd: serverDir, env, windowsHide: true });
  let out = "";
  proc.stdout.on("data", (d) => { out += d; });
  proc.stderr.on("data", (d) => { out += d; });
  for (let i = 0; i < 200 && !out.includes("API listening"); i += 1) {
    if (proc.exitCode !== null) break;
    await delay(50);
  }
  assert.match(out, /API listening/);

  const reqApi = async (path, { method = "GET", token, data, expect = 200 } = {}) => {
    const res = await fetch(`http://127.0.0.1:${port}/api${path}`, {
      method,
      headers: {
        ...(token && { Authorization: "Bearer " + token }),
        ...(data !== undefined && { "Content-Type": "application/json" }),
      },
      body: data !== undefined ? JSON.stringify(data) : undefined,
    });
    const body = await res.json();
    assert.equal(res.status, expect, `${method} ${path} -> ${res.status}: ${JSON.stringify(body)}`);
    return body;
  };

  // Staff login assigns/refreshes live location immediately
  const adminLogin = await reqApi("/auth/login", { method: "POST", data: { email: "admin_e2e@test.local", password: "password123" } });
  assert.ok(adminLogin.user.currentLocation?.zone);

  const adminSocket = io(`http://127.0.0.1:${port}`, { auth: { token: adminLogin.token }, transports: ["websocket"] });
  sockets.push(adminSocket);
  await once(adminSocket, "session:ready");

  const locPromise = once(adminSocket, "staff:location_changed");
  const p1Login = await reqApi("/auth/login", { method: "POST", data: { email: "plumber1@test.local", password: "password123" } });
  assert.ok(p1Login.user.currentLocation?.coordinates);
  await locPromise;

  // Reset deterministic coordinates for nearest-staff assertion after login
  await reqApi("/ai/positioning/me", {
    method: "POST",
    token: p1Login.token,
    data: { buildingId: "main", floor: 2, zone: "Near Room 201", coordinates: { x: 2.5, y: 5.5 }, source: "simulated" },
  });
  const p2Login = await reqApi("/auth/login", { method: "POST", data: { email: "plumber2@test.local", password: "password123" } });
  await reqApi("/ai/positioning/me", {
    method: "POST",
    token: p2Login.token,
    data: { buildingId: "main", floor: 1, zone: "Near Room 101", coordinates: { x: 15.0, y: 5.5 }, source: "simulated" },
  });

  // Guest logs in & submits a manual complaint -> should auto-assign Plumber Near!
  const guestLogin = await reqApi("/auth/guest-login", { method: "POST", data: { accessCode: stay.accessCode } });
  const manualCreated = await reqApi("/guest/requests", {
    method: "POST",
    token: guestLogin.token,
    data: {
      title: "Bathroom tap is leaking",
      description: "Water dripping continuously from sink tap.",
      source: "text",
      submissionKey: randomUUID(),
    },
    expect: 201,
  });
  assert.equal(manualCreated.status, "assigned");
  assert.equal(manualCreated.assignedToName, "Plumber Near");

  // Manager can manually reassign the ticket to Plumber Far!
  const latestIssues = await reqApi("/issues?view=dispatch", { token: adminLogin.token });
  const manualRow = latestIssues.find((i) => i._id === manualCreated._id);
  assert.ok(manualRow);
  const manuallyReassigned = await reqApi(`/issues/${manualCreated._id}`, {
    method: "PATCH",
    token: adminLogin.token,
    data: { assignedTo: String(p2._id), version: manualRow.__v },
  });
  assert.equal(manuallyReassigned.assignedToName, "Plumber Far");

  // Manager reassigns back to Plumber Near, then Plumber Near rejects -> auto-reassigns to Plumber Far!
  const manuallyBack = await reqApi(`/issues/${manualCreated._id}`, {
    method: "PATCH",
    token: adminLogin.token,
    data: { assignedTo: String(p1._id), version: manuallyReassigned.__v },
  });
  assert.equal(manuallyBack.assignedToName, "Plumber Near");

  // Guest submits a voice-structured request -> should auto-assign too
  const voiceCreated = await reqApi("/guest/requests", {
    method: "POST",
    token: guestLogin.token,
    data: {
      title: "AC is not cooling",
      description: "Air conditioning blows warm air.",
      source: "voice",
      aiDepartment: "maintenance",
      requiredSkills: ["ac"],
      voiceMetadata: { originalTranscript: "AC kaam nahi kar raha hai", detectedLanguage: "hi" },
      submissionKey: randomUUID(),
    },
    expect: 201,
  });
  assert.equal(voiceCreated.status, "assigned");
  assert.equal(voiceCreated.assignedToName, "Maint Tech");

  // Plumber Near rejects manual ticket -> automatically reassigns to Plumber Far!
  const rejResult = await reqApi(`/ai/issues/${manualCreated._id}/reject`, {
    method: "POST",
    token: p1Login.token,
    data: { reason: "Handling urgent valve issue" },
  });
  assert.equal(rejResult.reassignedTo?.employeeId, String(p2._id));
  assert.equal(rejResult.issue.assignedToName, "Plumber Far");

  // Reassigned staff accepts -> guest notification shows "<Staff> accepted — on the way to solve your problem"
  const accepted = await reqApi(`/issues/${manualCreated._id}/status`, {
    method: "PATCH",
    token: p2Login.token,
    data: { status: "accepted", expectedStatus: "assigned" },
  });
  assert.equal(accepted.status, "assigned");
  assert.ok(accepted.assignmentAcceptedAt);
  const guestInbox = await reqApi("/guest/notifications", { token: guestLogin.token });
  assert.ok(
    guestInbox.notifications.some(
      (n) => n.type === "issue" && n.title.includes("Plumber Far") && n.title.includes("on the way to solve your problem"),
    ),
    "Guest should receive on-the-way notification when staff accepts",
  );

  // Live simulation endpoints work
  const startedSim = await reqApi("/ai/positioning/live/start", { method: "POST", token: adminLogin.token });
  assert.equal(startedSim.running, true);
  const stoppedSim = await reqApi("/ai/positioning/live/stop", { method: "POST", token: adminLogin.token });
  assert.equal(stoppedSim.running, false);

  // Owner custom hotel creation via Floorplan Commit + Data Generator (new building + furnished 3D rooms + guest stays + GuestMap)
  const ownerLogin = await reqApi("/auth/login", {
    method: "POST",
    data: { email: "owner_e2e@test.local", password: "password123" },
  });
  const newWing = await reqApi("/rooms/buildings", {
    method: "POST",
    token: ownerLogin.token,
    data: { name: "Sunset Villa Wing" },
    expect: 201,
  });
  const customCommit = await reqApi("/floorplans/commit", {
    method: "POST",
    token: ownerLogin.token,
    data: {
      buildingId: newWing._id,
      replaceAmenities: true,
      hotelSetup: {
        hotelName: "Grand Sunset Resort",
        syncGuestMap: true,
        generateOperationalData: true,
        starterStaysCount: 1,
        floorLabels: { 1: "Sunset Ground Wing" },
      },
      rooms: [
        {
          name: "Villa S101",
          floor: 1,
          kind: "room",
          roomType: "suite",
          points: [{ x: 0, y: 0 }, { x: 6, y: 0 }, { x: 6, y: 5 }, { x: 0, y: 5 }],
          amenities: [
            { type: "bed", x: 2, y: 2, rotation: 0 },
            { type: "AC", x: 4, y: 1, rotation: 0 },
          ],
        },
        {
          name: "Villa Corridor",
          floor: 1,
          kind: "corridor",
          roomType: "corridor",
          points: [{ x: 0, y: 5.5 }, { x: 6, y: 5.5 }, { x: 6, y: 7.5 }, { x: 0, y: 7.5 }],
        },
      ],
    },
    expect: 201,
  });
  assert.equal(customCommit.rooms.length, 2);
  assert.equal(customCommit.rooms[0].roomType, "suite");
  assert.equal(customCommit.setupResult.hotelNameUpdated, true);
  assert.equal(customCommit.setupResult.guestMapsUpdated, 1);
  assert.equal(customCommit.setupResult.stays.length, 1);
  const generatedCode = customCommit.setupResult.stays[0].accessCode;
  const generatedGuestLogin = await reqApi("/auth/guest-login", {
    method: "POST",
    data: { accessCode: generatedCode },
  });
  assert.equal(generatedGuestLogin.user.roomName, "Villa S101");
  const guestFloorMap = await GuestMap.findOne({ floor: 1 }).lean();
  assert.equal(guestFloorMap.publicMap.label, "Sunset Ground Wing");
});
