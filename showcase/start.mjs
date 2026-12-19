// An independent local rehearsal. Never connect to the configured hotel database.
import { once } from "node:events";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";
import { createRequire } from "node:module";
import { prepare } from "./property.mjs";
import { createServer } from "node:net";

const mongoose = createRequire(new URL("../server/package.json", import.meta.url))("mongoose");
const id = randomUUID().replaceAll("-", "");
const db = "hotel_stage_" + id;
const clientPort = 4460,
  apiPort = 5460;
const origin = "http://127.0.0.1:" + clientPort;
const server = "http://127.0.0.1:" + apiPort;
const env = {
  ...process.env,
  NODE_ENV: "development",
  JWT_SECRET: randomUUID(),
  GEMINI_API_KEY: "",
  CLIENT_ORIGIN: origin,
  PORT: String(apiPort),
  MONGODB_URI: "mongodb://127.0.0.1:27017/" + db,
  VITE_SERVER_URL: server,
  VITE_HOTEL_REHEARSAL: id,
  HOTEL_REHEARSAL: id,
  ENABLE_OPERATIONS_SIMULATION: "false",
};
const running = new Set();
let stopping = false;
async function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of running) {
    if (child.exitCode !== null || child.signalCode) continue;
    const done = once(child, "exit");
    child.kill();
    await done;
  }
  if (
    mongoose.connection.readyState === 1 &&
    mongoose.connection.name === db &&
    /^hotel_stage_[a-f0-9]{32}$/.test(db)
  ) {
    await mongoose.connection.dropDatabase();
    console.log("Rehearsal data cleared.");
  }
  await mongoose.disconnect();
  process.exitCode = code;
  if (process.connected) process.disconnect();
}
function launch(folder, ...args) {
  const child = spawn(process.execPath, args, {
    cwd: new URL("../" + folder + "/", import.meta.url),
    env,
    stdio: "inherit",
    windowsHide: true,
  });
  running.add(child);
  child.once("exit", (code) => {
    running.delete(child);
    if (!stopping && (args[0] !== "src/seed.js" || code)) void stop(1);
  });
  return child;
}
process.once("SIGINT", () => stop());
process.once("SIGTERM", () => stop());
process.once("disconnect", () => {
  if (!stopping) void stop();
});
process.on("message", (message) => {
  if (message === "stop") void stop();
});

async function wait(url) {
  for (let n = 0; n < 200 && !stopping; n++) {
    const response = await fetch(url).catch(() => null);
    if (response?.ok) return;
    await sleep(150);
  }
  throw Error("Cannot reach " + url);
}
try {
  for (const port of [clientPort, apiPort]) {
    const test = createServer().listen(port, "127.0.0.1");
    await once(test, "listening");
    await new Promise((resolve) => test.close(resolve));
  }
  await mongoose.connect(env.MONGODB_URI, { serverSelectionTimeoutMS: 4000 });
  console.log("Setting up the sample hotel…");
  const [code] = await once(launch("server", "src/seed.js"), "exit");
  if (code !== 0) throw Error("Demo setup failed.");
  if (!stopping) {
    await prepare(id);
    launch("server", "src/index.js");
    await wait(server + "/api/rehearsal");
    launch(
      "client",
      "node_modules/vite/bin/vite.js",
      "--host",
      "127.0.0.1",
      "--port",
      String(clientPort),
      "--strictPort",
    );
    await wait(origin);
    console.log("Presentation ready at " + origin + "/showcase");
    console.log("Press Ctrl+C to finish and clear this rehearsal.");
    process.send?.("ready");
  }
} catch (error) {
  if (!stopping) console.error(error.message);
  await stop(1);
}
