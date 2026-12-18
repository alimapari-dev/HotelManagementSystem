import { spawnSync } from "node:child_process";

const npm = process.platform === "win32" ? "npm.cmd" : "npm";
for (const folder of ["server", "client"]) {
  const result = spawnSync(npm, ["ci"], {
    cwd: new URL(`./${folder}/`, import.meta.url),
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status || 1);
}
await import("./server/scripts/ensure-env.mjs");
console.log("Setup complete. Start MongoDB, then run npm run seed and npm run dev.");
