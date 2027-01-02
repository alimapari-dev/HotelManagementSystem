import bcrypt from "bcrypt";
import mongoose from "mongoose";
import BuffetMenu from "./models/BuffetMenu.js";
import HotelSetting from "./models/HotelSetting.js";
import IssueCatalog from "./models/IssueCatalog.js";
import RolePermission from "./models/RolePermission.js";
import Room from "./models/Room.js";
import Stay from "./models/Stay.js";
import User from "./models/User.js";
import Issue from "./models/Issue.js";
import { demoTeams } from "../../shared/demoStaff.js";
import { renameDemoStaff } from "./demoStaffNames.js";
import { createRoomStay } from "./utils/roomStay.js";
import { setupGuestRequestCatalog } from "./services/guestRequestRouting.js";
import { seedOperations } from "./seedOperations.js";
import { DEFAULT_ROLE_PERMISSIONS } from "./utils/permissions.js";

export const SEED_USERS = [
  { name: "Hotel Owner (Super Admin)", email: "owner@hotel3d.local", role: "super_admin", department: "management" },
  ...demoTeams.flatMap(team => team.members),
  { name: "Hotel Guest", email: "guest@hotel3d.local", role: "guest", department: "management" },
];

export const SEED_CATALOG = [
  // Power
  {
    category: "Power",
    issue: "no electricity",
    severity: "critical",
    responsibleTeam: "electrician",
    timeLimitMinutes: 15,
  },
  {
    category: "Power",
    issue: "socket not working",
    severity: "medium",
    responsibleTeam: "electrician",
    timeLimitMinutes: 45,
  },
  {
    category: "Power",
    issue: "light fused",
    severity: "low",
    responsibleTeam: "electrician",
    timeLimitMinutes: 60,
  },
  // Wi-Fi
  {
    category: "Wi-Fi",
    issue: "no signal",
    severity: "high",
    responsibleTeam: "it",
    timeLimitMinutes: 20,
  },
  {
    category: "Wi-Fi",
    issue: "slow",
    severity: "medium",
    responsibleTeam: "it",
    timeLimitMinutes: 45,
  },
  {
    category: "Wi-Fi",
    issue: "wrong password",
    severity: "low",
    responsibleTeam: "it",
    timeLimitMinutes: 15,
  },
  // Cleaning
  {
    category: "Cleaning",
    issue: "bed not made",
    severity: "low",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 30,
  },
  {
    category: "Cleaning",
    issue: "washroom dirty",
    severity: "high",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 20,
  },
  {
    category: "Cleaning",
    issue: "dust",
    severity: "low",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 45,
  },
  {
    category: "Cleaning",
    issue: "trash not removed",
    severity: "medium",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 25,
  },
  {
    category: "Cleaning",
    issue: "towels needed",
    severity: "low",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 20,
  },
  // Wardrobe
  {
    category: "Wardrobe",
    issue: "door stuck",
    severity: "medium",
    responsibleTeam: "maintenance",
    timeLimitMinutes: 60,
  },
  {
    category: "Wardrobe",
    issue: "no hangers",
    severity: "low",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 20,
  },
  {
    category: "Wardrobe",
    issue: "damaged",
    severity: "high",
    responsibleTeam: "maintenance",
    timeLimitMinutes: 90,
  },
  // AC
  {
    category: "AC",
    issue: "not cooling",
    severity: "high",
    responsibleTeam: "maintenance",
    timeLimitMinutes: 30,
  },
  {
    category: "AC",
    issue: "noisy",
    severity: "medium",
    responsibleTeam: "maintenance",
    timeLimitMinutes: 45,
  },
  {
    category: "AC",
    issue: "remote missing",
    severity: "low",
    responsibleTeam: "housekeeping",
    timeLimitMinutes: 20,
  },
  // Water
  {
    category: "Water",
    issue: "no hot water",
    severity: "high",
    responsibleTeam: "plumber",
    timeLimitMinutes: 30,
  },
  {
    category: "Water",
    issue: "leakage",
    severity: "critical",
    responsibleTeam: "plumber",
    timeLimitMinutes: 15,
  },
  {
    category: "Water",
    issue: "low pressure",
    severity: "medium",
    responsibleTeam: "plumber",
    timeLimitMinutes: 45,
  },
];

function buildTaggedWalls(points, types) {
  return points.map((pt, i) => {
    const nextIdx = (i + 1) % points.length;
    const next = points[nextIdx];
    return {
      fromIndex: i,
      toIndex: nextIdx,
      length: Number(Math.hypot(next.x - pt.x, next.y - pt.y).toFixed(4)),
      type: types[i] || "plain",
    };
  });
}

export const SEED_ROOMS = [
  {
    name: "Room 101",
    floor: 1,
    wallHeight: 3,
    status: "ready",
    points: [
      { x: 1, y: 1 },
      { x: 6, y: 1 },
      { x: 6, y: 5 },
      { x: 1, y: 5 },
    ],
    wallTypes: ["window", "washroom side", "door", "back side"],
    amenities: [
      { type: "bed", x: 2.5, y: 2.4, rotation: 0, status: "working" },
      { type: "TV", x: 4.8, y: 2.4, rotation: 90, status: "working" },
      { type: "AC", x: 3.5, y: 1.4, rotation: 0, status: "working" },
      { type: "WiFi router", x: 1.7, y: 4.3, rotation: 0, status: "working" },
      { type: "washroom unit", x: 5.2, y: 4.2, rotation: 0, status: "working" },
    ],
  },
  {
    // 5-sided pentagon suite
    name: "Room 102",
    floor: 1,
    wallHeight: 3,
    status: "occupied",
    points: [
      { x: 1, y: 1 },
      { x: 5.5, y: 1 },
      { x: 7, y: 3 },
      { x: 5.5, y: 5.5 },
      { x: 1, y: 5.5 },
    ],
    wallTypes: ["balcony side", "window", "window", "door", "washroom side"],
    amenities: [
      { type: "bed", x: 2.8, y: 3.2, rotation: 0, status: "working" },
      { type: "wardrobe", x: 1.6, y: 2.0, rotation: 90, status: "working" },
      { type: "minibar", x: 5.8, y: 3.0, rotation: 0, status: "working" },
      { type: "socket", x: 2.0, y: 4.8, rotation: 0, status: "working" },
      { type: "AC", x: 4.2, y: 1.5, rotation: 0, status: "working" },
    ],
  },
  {
    // L-shaped concave suite
    name: "Room 103",
    floor: 1,
    wallHeight: 3.2,
    status: "cleaning_requested",
    points: [
      { x: 1, y: 1 },
      { x: 7, y: 1 },
      { x: 7, y: 3.5 },
      { x: 4, y: 3.5 },
      { x: 4, y: 6.5 },
      { x: 1, y: 6.5 },
    ],
    wallTypes: [
      "window",
      "balcony side",
      "plain",
      "washroom side",
      "door",
      "back side",
    ],
    amenities: [
      { type: "bed", x: 5.2, y: 2.2, rotation: 0, status: "working" },
      { type: "TV", x: 2.2, y: 2.0, rotation: 0, status: "working" },
      { type: "washroom unit", x: 2.6, y: 5.4, rotation: 0, status: "working" },
      { type: "wardrobe", x: 1.7, y: 4.2, rotation: 0, status: "working" },
      { type: "WiFi router", x: 3.3, y: 2.8, rotation: 0, status: "working" },
    ],
  },
  {
    name: "Room 201",
    floor: 2,
    wallHeight: 3,
    status: "ready",
    points: [
      { x: 1, y: 1 },
      { x: 6.5, y: 1 },
      { x: 6.5, y: 5 },
      { x: 1, y: 5 },
    ],
    wallTypes: ["window", "balcony side", "door", "washroom side"],
    amenities: [
      { type: "bed", x: 2.7, y: 2.5, rotation: 0, status: "working" },
      { type: "AC", x: 3.8, y: 1.4, rotation: 0, status: "working" },
      { type: "TV", x: 5.4, y: 2.5, rotation: 90, status: "working" },
      { type: "WiFi router", x: 4.6, y: 4.2, rotation: 0, status: "working" },
      { type: "socket", x: 1.8, y: 4.2, rotation: 0, status: "working" },
      { type: "washroom unit", x: 1.8, y: 1.8, rotation: 0, status: "working" },
    ],
  },
  {
    name: "Room 202",
    floor: 2,
    wallHeight: 3,
    status: "cleaning_in_progress",
    points: [
      { x: 1, y: 1 },
      { x: 5.5, y: 1 },
      { x: 5.5, y: 4.8 },
      { x: 1, y: 4.8 },
    ],
    wallTypes: ["window", "plain", "door", "washroom side"],
    amenities: [
      { type: "bed", x: 2.6, y: 2.6, rotation: 0, status: "working" },
      { type: "minibar", x: 4.6, y: 1.8, rotation: 0, status: "working" },
      { type: "wardrobe", x: 4.6, y: 3.8, rotation: 0, status: "working" },
      { type: "AC", x: 3.2, y: 1.4, rotation: 0, status: "working" },
    ],
  },
  {
    name: "Room 203",
    floor: 2,
    wallHeight: 3,
    status: "do_not_disturb",
    points: [
      { x: 1, y: 1 },
      { x: 6, y: 1 },
      { x: 6, y: 4.8 },
      { x: 1, y: 4.8 },
    ],
    wallTypes: ["balcony side", "window", "door", "washroom side"],
    amenities: [
      { type: "bed", x: 2.6, y: 2.5, rotation: 0, status: "working" },
      { type: "TV", x: 5.0, y: 2.5, rotation: 90, status: "working" },
      { type: "WiFi router", x: 3.8, y: 4.1, rotation: 0, status: "working" },
      { type: "socket", x: 1.8, y: 4.0, rotation: 0, status: "working" },
    ],
  },
];

async function seed() {
  const allowProd =
    process.argv.includes("--allow-production") || process.env.ALLOW_PRODUCTION_SEED === "true";
  if (process.env.NODE_ENV === "production" && !allowProd) {
    throw new Error("Demo data is only available outside production.");
  }
  if (!process.env.MONGODB_URI) throw new Error("Set MONGODB_URI in environment or server/.env.");
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  await Promise.all([User.init(), Stay.init(), Issue.init(), IssueCatalog.init(), BuffetMenu.init()]);

  // Demo refreshes must preserve changed credentials, availability, permissions and hotel settings.
  const password = "password123";
  let added = 0;
  for (const account of SEED_USERS) {
    if (await User.exists({ email: account.email })) continue;
    await User.create({ ...account, passwordHash: await bcrypt.hash(password, 10) });
    added++;
  }
  console.log("New demo accounts:", added);
  const renamed = await renameDemoStaff();
  if (renamed) console.log("Renamed demo staff:", renamed);

  for (const [role, cfg] of Object.entries(DEFAULT_ROLE_PERMISSIONS)) {
    if (!await RolePermission.exists({ role })) await RolePermission.create({ role, ...cfg });
  }
  if (!await HotelSetting.exists({ key: "default" })) await HotelSetting.create({ key: "default" });

  for (const item of SEED_CATALOG) {
    if (!await IssueCatalog.exists({ category: item.category, issue: item.issue })) await IssueCatalog.create(item);
  }
  await setupGuestRequestCatalog();

  for (const { wallTypes, ...room } of SEED_ROOMS) {
    if (await Room.exists({ name: room.name })) continue;
    const created = await Room.create({ ...room, walls: buildTaggedWalls(room.points, wallTypes) });
    if (room.name === "Room 201" && !await Stay.exists({ accessCode: "201VIP", active: true })) {
      await createRoomStay(created._id, { guestName: "Room 201 Guest", accessCode: "201VIP" });
    }
  }
  await seedOperations(password);
}

try {
  await seed();
  console.log("Seed complete.");
} catch (error) {
  console.error("Seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
