import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import mongoose from "mongoose";

const execFileAsync = promisify(execFile);
const serverRoot = fileURLToPath(new URL("../", import.meta.url));
// Always cleanly replace operational & layout data by default so prod matches local with zero merged old buildings.
const mergeMode = process.argv.includes("--merge");
const resetMode = !mergeMode || process.argv.includes("--reset") || process.argv.includes("--clean");

function loadEnvFile(filePath) {
  const loaded = {};
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    loaded[key] = val;
  }
  return loaded;
}

function sanitizeMongoUri(uri) {
  try {
    const u = new URL(uri);
    const db = u.pathname?.replace(/^\/+/, "") || "(default)";
    return `${u.protocol}//${u.host}/${db}`;
  } catch {
    return "(configured MONGODB_URI)";
  }
}

let envSource = "shell / container environment";
if (!process.env.MONGODB_URI?.trim()) {
  const prodEnvPath = path.join(serverRoot, ".env.production");
  const devEnvPath = path.join(serverRoot, ".env");
  const chosenPath = fs.existsSync(prodEnvPath) ? prodEnvPath : fs.existsSync(devEnvPath) ? devEnvPath : null;
  if (chosenPath) {
    envSource = path.basename(chosenPath);
    const parsed = loadEnvFile(chosenPath);
    for (const [k, v] of Object.entries(parsed)) {
      if (!process.env[k]?.trim() && v) process.env[k] = v;
    }
  }
}

if (!process.env.MONGODB_URI?.trim()) {
  console.error("Set MONGODB_URI in the environment, server/.env.production, or server/.env before running production seed.");
  process.exit(1);
}

console.log(`Target MongoDB (${envSource}): ${sanitizeMongoUri(process.env.MONGODB_URI)}`);

const seedEnv = {
  ...process.env,
  ALLOW_PRODUCTION_SEED: "true",
  // seedOperations issues ephemeral tokens against a temporary localhost server only; keep caller secret if set.
  JWT_SECRET: process.env.JWT_SECRET?.trim() || randomBytes(48).toString("hex"),
};

async function runStage(scriptPath, label) {
  console.log(`\n==> Running ${label}...`);
  const { stdout, stderr } = await execFileAsync(process.execPath, [scriptPath, "--allow-production"], {
    cwd: serverRoot,
    env: seedEnv,
  });
  if (stdout) process.stdout.write(stdout);
  if (stderr) process.stderr.write(stderr);
}

if (resetMode) {
  console.log("\n==> Replacing previous buildings, rooms, stays, menus, preorders, and issues (clean no-merge mode)...");
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  try {
    const db = mongoose.connection.db;
    const collectionsToClear = [
      "buildings",
      "rooms",
      "floorplanlayouts",
      "guestmaps",
      "guestmedias",
      "stays",
      "issues",
      "ownercomplaints",
      "operationsactivities",
      "mealpreorders",
      "buffetmenus",
      "guestnotificationreads",
      "auditlogs",
    ];
    for (const name of collectionsToClear) {
      const exists = await db.listCollections({ name }).toArray();
      if (exists.length) {
        const res = await db.collection(name).deleteMany({});
        if (res.deletedCount > 0) console.log(` - cleared ${name}: ${res.deletedCount}`);
      }
    }
  } finally {
    await mongoose.disconnect();
  }
}

await runStage("src/seed.js", "base staff, catalog, and menus seed");
await runStage("src/seedDemoHotel.js", "multi-building 5F/5F/3F showcase and operational demo seed");

await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
try {
  const db = mongoose.connection.db;
  const buildings = await db.collection("buildings").find({}).sort({ createdAt: 1 }).toArray();
  const rooms = await db.collection("rooms").find({ archived: { $ne: true } }).project({ buildingId: 1, floor: 1, kind: 1 }).toArray();
  const issues = await db.collection("issues").find({}).project({ room: 1, status: 1 }).toArray();
  const roomBuilding = new Map(rooms.map((r) => [String(r._id), r.buildingId || "main"]));

  console.log(`\nVerified target DB buildings (${buildings.length}):`);
  for (const b of buildings) {
    const bRooms = rooms.filter((r) => (r.buildingId || "main") === b._id);
    const floors = new Set(bRooms.map((r) => r.floor)).size;
    const guestRooms = bRooms.filter((r) => r.kind !== "corridor").length;
    const bIssues = issues.filter((i) => roomBuilding.get(String(i.room)) === b._id).length;
    console.log(` - [${b._id}] ${b.name}: ${floors} floors, ${guestRooms} rooms, ${bIssues} issues`);
  }
  console.log(`Total issues in DB: ${issues.length}`);
} finally {
  await mongoose.disconnect();
}
console.log("\nProduction seed completed successfully.");
