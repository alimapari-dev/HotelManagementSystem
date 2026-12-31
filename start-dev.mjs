import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import path from "node:path";

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const children = [];

function isPortOpen(port, host = "127.0.0.1") {
  return new Promise((resolve) => {
    const socket = net.createConnection(port, host);
    socket.setTimeout(1000);
    socket.on("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.on("error", () => resolve(false));
    socket.on("timeout", () => {
      socket.destroy();
      resolve(false);
    });
  });
}

function startProcess(label, cmd, args, cwd, useShell = process.platform === "win32") {
  const child = spawn(cmd, args, {
    cwd,
    stdio: "inherit",
    shell: useShell,
  });

  child.on("exit", (code) => {
    if (code !== 0 && code !== null) {
      console.error(`[${label}] exited with code ${code}`);
    }
  });

  children.push(child);
  return child;
}

async function boot() {
  const aiPortOpen = await isPortOpen(8001);
  if (!aiPortOpen) {
    const venvPy = process.platform === "win32"
      ? path.resolve("ai-service/.venv/Scripts/python.exe")
      : path.resolve("ai-service/.venv/bin/python");
    if (fs.existsSync(venvPy)) {
      console.log("[ai-service] Starting Faster-Whisper + Qwen3 + OR-Tools service on :8001...");
      startProcess("ai-service", venvPy, ["main.py"], "ai-service", false);
    } else {
      console.warn("[ai-service] Virtual environment not found at ai-service/.venv; voice transcription unavailable.");
    }
  } else {
    console.log("[ai-service] Already running on :8001");
  }

  startProcess("server", npmCmd, ["run", "dev"], "server");
  startProcess("client", npmCmd, ["run", "dev"], "client");
}

function shutdown() {
  for (const child of children) {
    try {
      child.kill();
    } catch {
      // ignore
    }
  }
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

boot();
