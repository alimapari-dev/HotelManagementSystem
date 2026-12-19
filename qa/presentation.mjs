// Uses real Chrome and a fresh, disposable local hotel. Run from the project root.
import { fork, spawn } from "node:child_process";
import { once } from "node:events";
import assert from "node:assert/strict";
const stage = fork("showcase/start.mjs", [], { windowsHide: true });
const exited = once(stage, "exit");
try {
  const status = await Promise.race([once(stage, "message"), exited]);
  assert.equal(status[0], "ready", "The rehearsal could not start.");
  const test = spawn(
    process.execPath,
    [process.argv.includes("audit") ? "client/tests/audit.browser.js" : "client/tests/presentation.browser.js"],
    {
      stdio: "inherit",
      windowsHide: true,
    },
  );
  assert.equal((await once(test, "exit"))[0], 0, "The presentation walkthrough failed.");
} finally {
  if (stage.connected) stage.send("stop");
  const [code] = await exited;
  if (code) process.exitCode = code;
}
