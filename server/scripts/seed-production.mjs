import { execFile } from "node:child_process";
import { randomBytes } from "node:crypto";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const serverRoot = fileURLToPath(new URL("../", import.meta.url));

if (!process.env.MONGODB_URI?.trim()) {
  console.error("Set MONGODB_URI in the environment or server/.env before running production seed.");
  process.exit(1);
}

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

await runStage("src/seed.js", "base staff, catalog, and menus seed");
await runStage("src/seedDemoHotel.js", "multi-building 5F/5F/3F showcase and operational demo seed");
console.log("\nProduction seed completed successfully.");
