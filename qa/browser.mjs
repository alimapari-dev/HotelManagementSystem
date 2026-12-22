// Run from the repository root. Isolate Chrome, Vite and the API from live hotel data.
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { once } from "node:events";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { setTimeout as sleep } from "node:timers/promises";
import assert from "node:assert/strict";

const mongoose = createRequire(new URL("../server/package.json", import.meta.url))("mongoose");
async function exercise(mode) {
  const production = mode === "profile" || process.argv.includes("--production");
  const arrival = ["arrival", "startup", "profile"].includes(mode);
  const port = arrival ? 14307 : 14571;
  const db = "hotel_browser_" + randomUUID().replaceAll("-", "");
  const client = "http://127.0.0.1:" + port;
  const server = "http://127.0.0.1:" + (port + 1000);
  const env = { ...process.env, NODE_ENV: "development", JWT_SECRET: randomUUID(), GEMINI_API_KEY: "",
    MONGODB_URI: "mongodb://127.0.0.1:27017/" + db, ENABLE_GUEST_DEMO: String(arrival),
    VITE_ARRIVAL_DEMO: String(arrival), PORT: String(port + 1000), VITE_SERVER_URL: server,
    CLIENT_ORIGIN: client, QA_CLIENT: client, QA_SERVER: server, GUEST_DEMO_CODE: "201VIP" };
  const run = (cwd, ...args) => spawn(process.execPath, args, {
    cwd, env: cwd === "client" && production ? { ...env, NODE_ENV: "production" } : env,
    windowsHide: true, stdio: "inherit",
  });
  let buildDir;
  const services = [];
  async function start(url, child) {
    services.push(child);
    for (let i = 0; i < 250 && child.exitCode === null; i++) {
      if (await fetch(url).then(r => r.ok).catch(() => false)) return;
      await sleep(100);
    }
    throw Error("Could not start local service " + url);
  }
  try {
    await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
    const seed = arrival ? run("server", "src/setupGuest.js", "--demo") : run("server", "src/seed.js");
    assert.equal((await once(seed, "exit"))[0], 0);
    await start(server + "/api/health", run("server", "src/index.js"));
    const vite = (...args) => run("client", "node_modules/vite/bin/vite.js", ...args);
    const args = ["--host", "127.0.0.1", "--port", String(port), "--strictPort"];
    if (production) {
      buildDir = await mkdtemp(join(tmpdir(), "hotel-qa-"));
      assert.equal((await once(vite("build", "--outDir", buildDir), "exit"))[0], 0);
      args.unshift("preview", "--outDir", buildDir);
    }
    await start(client, vite(...args));
    const check = run("client", mode === "startup" ? "tests/arrival.startup.js" : "tests/" + mode + ".browser.js");
    assert.equal((await once(check, "exit"))[0], 0, mode + " failed");
  } finally {
    for (const child of services) if (child.exitCode === null && !child.signalCode) {
      const stopped = once(child, "exit");
      child.kill();
      await stopped;
    }
    if (buildDir) await rm(buildDir, { recursive: true, force: true });
    assert.equal(mongoose.connection.name, db);
    assert.match(db, /^hotel_browser_[a-f0-9]{32}$/);
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  }
}
const selected = process.argv.slice(2).filter(arg => arg !== "--production");
for (const mode of ["arrival", "startup", "room", "workflows", "profile"]) {
  if (selected.length ? !selected.includes(mode) : mode === "profile") continue;
  try { await exercise(mode); }
  catch (err) { console.error(err); process.exitCode = 1; }
}
