const AI_SERVICE_URL = (process.env.AI_SERVICE_URL || "http://127.0.0.1:8001").replace(/\/+$/, "");
const DEFAULT_TIMEOUT_MS = Number(process.env.AI_SERVICE_TIMEOUT_MS || 45000);

async function postJson(path, body, timeoutMs = DEFAULT_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(AI_SERVICE_URL + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    if (!resp.ok) {
      const detail = await resp.text().catch(() => "");
      const err = new Error(`AI service ${path} failed (${resp.status}): ${detail.slice(0, 200)}`);
      err.status = resp.status;
      throw err;
    }
    return await resp.json();
  } catch (err) {
    if (err?.name === "AbortError") {
      const timeoutErr = new Error("AI service timed out. Please try again.");
      timeoutErr.status = 504;
      throw timeoutErr;
    }
    if (!err?.status) {
      const connErr = new Error(`AI service (${AI_SERVICE_URL}) is not running or unreachable.`);
      connErr.status = 503;
      throw connErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export async function getAiHealth(timeoutMs = 3000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(AI_SERVICE_URL + "/health", { signal: controller.signal });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } catch (err) {
    return {
      status: "unavailable",
      error: err.message,
      stt: { provider: "faster-whisper", loaded: false },
      nlu: { provider: "ollama", reachable: false },
      optimizer: { provider: "ortools-cp-sat", available: false },
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function transcribeAudioBuffer(buffer, filename = "recording.webm", mimetype = "audio/webm", language = "auto") {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), Math.max(DEFAULT_TIMEOUT_MS, 90000));
  try {
    const form = new FormData();
    const blob = new Blob([buffer], { type: mimetype || "audio/webm" });
    form.append("audio", blob, filename || "recording.webm");
    form.append("language", language || "auto");

    const resp = await fetch(AI_SERVICE_URL + "/transcribe", {
      method: "POST",
      body: form,
      signal: controller.signal,
    });
    if (!resp.ok) {
      const detail = await resp.json().catch(() => ({}));
      const error = new Error(detail.detail || `Transcription failed (${resp.status})`);
      error.status = resp.status;
      throw error;
    }
    return await resp.json();
  } catch (err) {
    if (err?.name === "AbortError") {
      const timeoutErr = new Error("Voice transcription timed out. Please try a shorter recording.");
      timeoutErr.status = 504;
      throw timeoutErr;
    }
    if (!err?.status) {
      const connErr = new Error(
        `Voice AI service (${AI_SERVICE_URL}) is not running. Start ai-service or type your request below.`,
      );
      connErr.status = 503;
      throw connErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

export async function interpretComplaintText({ text, languageHint = "auto", roomContext = null, catalogSummary = [], timeoutMs = DEFAULT_TIMEOUT_MS }) {
  return postJson("/interpret", { text, languageHint, roomContext, catalogSummary }, timeoutMs);
}

export async function evaluateAssignmentSuitability(task, candidates, timeoutMs = DEFAULT_TIMEOUT_MS) {
  return postJson("/evaluate-assignment", { task, candidates }, timeoutMs);
}

export async function evaluateReassignmentDecision(task, reason, candidates, timeoutMs = DEFAULT_TIMEOUT_MS) {
  return postJson("/evaluate-reassignment", { task, reason, candidates }, timeoutMs);
}

export async function optimizeAssignments(tasks, candidatesByTask, weights = null) {
  return postJson("/optimize-assignment", { tasks, candidatesByTask, weights }, 10000);
}

export async function analyzeFloorplanSemantics({ floor = 1, regions = [], imageBase64 = null, timeoutMs = 65000 }) {
  return postJson(
    "/analyze-floorplan-semantics",
    { floor, regions, ...(imageBase64 ? { imageBase64 } : {}) },
    timeoutMs,
  );
}

export async function synthesizeSpeech(text, language = "en") {
  return postJson("/tts", { text, language }, 15000);
}
