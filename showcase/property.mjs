import { readFile } from "node:fs/promises";
import Building from "../server/src/models/Building.js";
import Room from "../server/src/models/Room.js";
import User from "../server/src/models/User.js";
import Issue from "../server/src/models/Issue.js";
import IssueCatalog from "../server/src/models/IssueCatalog.js";
import HotelSetting from "../server/src/models/HotelSetting.js";
import Stay from "../server/src/models/Stay.js";
import BuffetMenu from "../server/src/models/BuffetMenu.js";
import OwnerComplaint from "../server/src/models/OwnerComplaint.js";
import { GuestMap, GuestMedia } from "../server/src/models/GuestMap.js";
import { getHotelNow } from "../server/src/utils/hotelTime.js";
import { normalizeRaster } from "../server/src/utils/rasterImage.js";
import { validateRoomPayload } from "../server/src/utils/validateRoom.js";

export async function prepare(id) {
  if (!/^[a-f0-9]{32}$/.test(id) || Room.db.name !== "hotel_stage_" + id)
    throw Error("Rehearsal database required.");
  await Building.create([
    { _id: "annex", name: "Garden Annex" },
    { _id: "east", name: "East Wing" },
  ]);
  const now = new Date();
  const offset = ((480 - now.getUTCHours() * 60 - now.getUTCMinutes() + 2160) % 1440) - 720;
  const { date } = getHotelNow(now, offset);
  await HotelSetting.updateOne(
    { key: "default" },
    { hotelName: "Grand Horizon", timezoneOffsetMinutes: offset },
  );
  for (const [account, name] of [
    ["it", "Aarav Shah"],
    ["it2", "Kavya Rao"],
    ["it3", "Neil Roy"],
    ["chef", "Chef Tara"],
    ["maintenance", "Diya Menon"],
    ["plumber", "Rohan Iyer"],
    ["admin", "Mira Desai"],
  ]) {
    await User.updateOne({ email: account + "@hotel3d.local" }, { name });
  }
  const outlines = [
    [0, 0],
    [7, 0],
    [7, 3],
    [5, 3],
    [5, 5],
    [0, 5],
  ];
  for (const n of [204, 205, 206]) {
    const { data, error } = validateRoomPayload({
      name: "Room " + n,
      floor: 2,
      wallHeight: 3.2,
      points: (n === 204
        ? outlines
        : [
            [0, 0],
            [6, 0],
            [6, 5],
            [0, 5],
          ]
      ).map(([x, y]) => ({ x, y })),
      amenities: [
        { type: "WiFi router", x: 4, y: 1, rotation: 45 },
        { type: "bed", x: 1.7, y: 2.4 },
        { type: "AC", x: 1, y: 0.45 },
        { type: "washroom unit", x: 3.9, y: 4.3 },
        { type: "TV", x: 4.6, y: 2, rotation: 90 },
      ],
    });
    if (error) throw Error(error);
    data.walls[0].type = "window";
    data.walls.at(-2).type = "door";
    await Room.create(data);
  }
  // Prior-month history includes a repeat visit and a repair within target.
  const plumbing = await IssueCatalog.findOne({ category: "Water", issue: "leakage" });
  const plumber = await User.findOne({ email: "plumber@hotel3d.local" });
  const [year, month] = date.split("-").map(Number);
  for (const [n, day, wait, duration, description] of [
    [301, 4, 18, 42, "Basin trap dripping"],
    [302, 9, 4, 17, "Shower hose leaking"],
    [301, 16, 20, 48, "Basin trap leaking again"],
    [303, 23, 14, 36, "Leaking tap"],
  ]) {
    const name = "Room " + n;
    let room = await Room.findOne({ buildingId: "east", name });
    if (!room) {
      const x = (n - 301) * 7;
      const { data, error } = validateRoomPayload({
        name,
        floor: 3,
        wallHeight: 3,
        points: [
          { x, y: 0 },
          { x: x + 6, y: 0 },
          { x: x + 6, y: 5 },
          { x, y: 5 },
        ],
        amenities: [{ type: "washroom unit", x: x + 4, y: 4 }],
      });
      if (error) throw Error(error);
      room = await Room.create({ ...data, buildingId: "east" });
    }
    const at = (minutes) => new Date(Date.UTC(year, month - 2, day, 10, minutes - offset));
    await Issue.create({
      room: room._id,
      ticketCode: "TKT-EW-" + day,
      category: "Water",
      issue: description,
      location: { kind: "room", name, floor: 3 },
      status: "resolved",
      catalogEntry: plumbing._id,
      reportedBy: "Reception",
      assignedTeam: "plumber",
      assignedTo: plumber._id,
      assignedToName: plumber.name,
      slaTargetMinutes: 30,
      createdAt: at(0),
      startedAt: at(0),
      assignedAt: at(wait),
      acceptedAt: at(wait + 1),
      assignmentAcceptedAt: at(wait + 1),
      resolvedAt: at(duration),
      resolutionDurationMs: duration * 60000,
      guestResolution:
        day === 16 ? "Replaced the basin trap and tested the seal." : "Repaired and checked for further drips.",
      history: [
        ["open", "reported", 0, "Reception"],
        ["assigned", "assigned", wait, "Mira Desai"],
        ["assigned", "accepted", wait + 1, plumber.name],
        ["in_progress", "progress", wait + 2, plumber.name],
        ["resolved", "resolved", duration, plumber.name],
      ].map(([status, action, minute, actorName]) => ({
        status,
        action,
        actorName,
        timestamp: at(minute),
        team: "plumber",
        assignee: minute ? plumber.name : undefined,
      })),
    });
  }
  const stay = await Stay.findOne({ accessCode: "201VIP" });
  const wifi = await IssueCatalog.findOne({ category: "Wi-Fi", issue: "no signal" });
  const tech = await User.findOne({ email: "it@hotel3d.local" });
  const backup = await User.findOne({ email: "it2@hotel3d.local" });
  const third = await User.findOne({ email: "it3@hotel3d.local" });
  // Nearby calls create a real, uneven workload on the manager's assignment list.
  for (const [n, worker] of [
    [205, backup],
    [206, third],
  ]) {
    const neighbor = await Room.findOne({ name: "Room " + n });
    const start = new Date(now.getTime() - 120000);
    await Issue.create({
      room: neighbor._id,
      ticketCode: "TKT-IT-" + n,
      issue: "Wi-Fi · no signal",
      category: "Wi-Fi",
      location: { kind: "room", name: neighbor.name, floor: 2 },
      status: "assigned",
      catalogEntry: wifi._id,
      reportedBy: "Reception",
      assignedTeam: "it",
      assignedTo: worker._id,
      assignedToName: worker.name,
      createdAt: start,
      startedAt: start,
      assignedAt: now,
      slaTargetMinutes: 20,
      history: [
        { status: "open", action: "reported", actorName: "Reception", timestamp: start },
        {
          status: "assigned",
          action: "assigned",
          actorName: "Mira Desai",
          assignee: worker.name,
          timestamp: now,
          team: "it",
        },
      ],
    });
  }
  const at = (minutes) => new Date(now.getTime() - (40 - minutes) * 60000);
  await Stay.updateOne({ _id: stay._id }, { checkIn: at(-20) });
  const issue = await Issue.create({
    room: stay.room,
    stay: stay._id,
    ticketCode: "TKT-2032",
    issue: "Wi-Fi · no signal",
    category: "Wi-Fi",
    location: { kind: "room", name: "Room 201", floor: 2 },
    status: "resolved",
    catalogEntry: wifi._id,
    reportedBy: stay.guestName,
    assignedTeam: "it",
    assignedTo: tech._id,
    assignedToName: tech.name,
    slaTargetMinutes: 20,
    createdAt: at(0),
    startedAt: at(0),
    assignedAt: at(24.5),
    acceptedAt: at(25),
    assignmentAcceptedAt: at(25),
    resolvedAt: at(32),
    resolutionDurationMs: 32 * 60000,
    guestResolution: "Reset access point and checked the signal.",
    history: [
      ["open", "reported", 0, "Guest"],
      ["assigned", "assigned", 24, "Mira Desai"],
      ["assigned", "reassigned", 24.5, "Mira Desai"],
      ["assigned", "accepted", 25, tech.name],
      ["in_progress", "progress", 25, tech.name],
      ["resolved", "resolved", 32, tech.name],
    ].map(([status, action, minute, actorName]) => ({
      status,
      action,
      timestamp: at(minute),
      actorName,
      assignee: minute === 24 ? backup.name : minute > 24 ? tech.name : undefined,
      team: "it",
    })),
  });
  await OwnerComplaint.create({
    stay: stay._id,
    issue: issue._id,
    submissionKey: "sample-dispute",
    createdAt: at(34),
    message: "The signal came back near the door, but I still cannot connect at the desk.",
  });
  for (const [service, items] of [
    ["breakfast", ["Masala dosa", "Vegetable sandwich", "Seasonal fruit"]],
    ["outside", ["Paneer wrap", "Garden salad"]],
  ]) {
    await BuffetMenu.findOneAndUpdate(
      { service, date },
      {
        $set: {
          orderingStartTime: "06:00",
          orderingWindows: [],
          serviceStartTime: "08:00",
          serviceEndTime: "15:00",
          preorderCutoffTime: "14:30",
          published: true,
          publishedAt: now,
          allowCustom: true,
          availableSlots: ["08:30", "09:00", "09:30", "10:00", "11:00", "12:00", "13:00", "14:30"],
          dishes: items.map((name, i) => ({
            name,
            dietary: "veg",
            preparationMinutes: [15, 10, 5][i],
            available: true,
            description:
              service === "outside" ? "Restaurant menu" : i === 0 ? "Breakfast buffet" : "Made to order",
          })),
        },
        $unset: { draft: 1 },
      },
      { upsert: true, runValidators: true },
    );
  }
  const image = await GuestMedia.create({
    kind: "panorama",
    aspectRatio: 2,
    data: await normalizeRaster(await readFile(new URL("./gym.png", import.meta.url)), { panorama: true }),
  });
  for (const floor of [1, 2]) {
    const places =
      floor === 1
        ? [{ name: "Dining hall", location: "By reception", x: 0.38, y: 0.45, gallery: [] }]
        : [
            {
              name: "Gym",
              panorama: image._id,
              x: 0.73,
              y: 0.39,
              gallery: [],
              hours: "06:00–22:00",
              description: "Illustrative panorama · AI-generated sample",
              location: "East wing · beside the lifts",
            },
            { name: "Sun terrace", x: 0.2, y: 0.68, gallery: [], location: "Above the courtyard" },
          ];
    const geometry = [
      [0.05, 0.08, 0.44, 0.42],
      [0.56, 0.08, 0.95, 0.6],
      [0.05, 0.54, 0.44, 0.92],
      [0.56, 0.72, 0.95, 0.92],
    ].map(([x, y, a, b]) => [
      { x, y },
      { x: a, y },
      { x: a, y: b },
      { x, y: b },
    ]);
    const map = new GuestMap({
      floor,
      draft: { label: floor === 1 ? "Lobby & dining" : "Wellness floor", geometry, places },
    });
    if (floor === 2) map.draft.places.forEach((p, i) => p.links.push(map.draft.places[1 - i]._id));
    map.publicMap = map.draft.toObject();
    map.publishedAt = now;
    await map.save();
  }
}
