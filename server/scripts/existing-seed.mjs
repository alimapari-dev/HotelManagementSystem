// Private, typed MongoDB seed. The sample property for judges lives in showcase/property.mjs.
import { readFile, writeFile, rename } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import mongoose from "mongoose";

const { MongoClient, BSON } = mongoose.mongo;
const file = new URL("../seeds/existing.local.json", import.meta.url);
const collections = [
  "auditlogs", "buffetmenus", "buildings", "floorplanlayouts", "guestmaps",
  "guestmedias", "guestnotificationreads", "hotelsettings", "issuecatalogs",
  "issues", "mealpreorders", "operationsactivities", "ownercomplaints",
  "rolepermissions", "rooms", "stays", "users",
];
const encode = value => BSON.EJSON.serialize(value, { relaxed: false });
const decode = value => BSON.EJSON.deserialize(value, { relaxed: false });

async function capture(db) {
  const data = {};
  const existing = new Set((await db.listCollections().toArray()).map(c => c.name));
  for (const name of collections) {
    if (!existing.has(name)) continue;
    const collection = db.collection(name);
    const rows = await collection.find({}, { promoteValues: false }).sort({ _id: 1 }).toArray();
    const indexes = (await collection.indexes())
      .filter(index => index.name !== "_id_")
      .map(({ v, ns, ...spec }) => spec)
      .sort((a,b) => a.name.localeCompare(b.name));
    data[name] = { rows: encode(rows), indexes };
  }
  if (!data.rooms?.rows.length || !data.users?.rows.length) throw Error("No populated hotel found.");
  return data;
}

function summary(data) {
  const count = Object.values(data).reduce((sum, item) => sum + item.rows.length, 0);
  console.log(count, "records in", Object.keys(data).length, "collections including", data.rooms.rows.length, "rooms.");
}

async function snapshot() {
  const uri = process.env.MONGODB_URI || "";
  if (!/^mongodb:\/\/(?:[^@/]+@)?(?:localhost|127\.0\.0\.1)(?::\d+)?\//i.test(uri))
    throw Error("Select a local MongoDB hotel in server/.env.");
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  try {
    const data = await capture(client.db());
    // A standalone MongoDB server cannot wrap the export in a snapshot transaction.
    if (!isDeepStrictEqual(data, await capture(client.db()))) throw Error("Hotel changed during export. Retry while quiet.");
    const temp = new URL("../seeds/" + randomUUID() + ".local.tmp", import.meta.url);
    await writeFile(temp, JSON.stringify({ version: 1, createdAt: new Date(), data }, null, 2) + "\n",
      { flag: "wx", mode: 0o600 });
    await rename(temp, file);
    summary(data);
    console.log("Saved server/seeds/existing.local.json. Keep this private.");
  } finally { await client.close(); }
}

async function restore() {
  const { version, data } = JSON.parse(await readFile(file, "utf8"));
  if (version !== 1 || !data?.rooms?.rows?.length || !data.users?.rows?.length ||
      Object.keys(data).some(name => !collections.includes(name))) throw Error("Invalid hotel seed.");
  const verify = process.argv.includes("--verify");
  const name = "hotel_copy_" + randomUUID().replaceAll("-", "");
  const uri = "mongodb://127.0.0.1:27017/" + name;
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  const db = client.db();
  let created = false;
  try {
    if (await db.listCollections().hasNext()) throw Error("Destination must be empty.");
    created = true;
    for (const [key, { rows, indexes }] of Object.entries(data)) {
      const col = await db.createCollection(key);
      if (indexes.length) await col.createIndexes(indexes);
      if (rows.length) await col.insertMany(decode(rows));
    }
    const restored = await capture(db);
    for (const key of Object.keys(data)) {
      if (!isDeepStrictEqual(restored[key], data[key])) throw Error("Seed mismatch in " + key);
    }
    summary(restored);
    console.log("Verified every record and index.");
    if (!verify) console.log("New local copy ready at", uri);
  } finally {
    if (verify && created && db.databaseName === name && /^hotel_copy_[a-f0-9]{32}$/.test(name)) {
      await db.dropDatabase();
      console.log("Temporary verification copy cleared.");
    }
    await client.close();
  }
}

if (process.env.NODE_ENV === "production") throw Error("Local development only.");
if (process.argv[2] === "snapshot") await snapshot();
else if (process.argv[2] === "restore") await restore();
else throw Error("Use snapshot or restore.");
