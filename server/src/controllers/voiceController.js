import IssueCatalog from "../models/IssueCatalog.js";
import Room from "../models/Room.js";
import { classifyRequest, general } from "../../../shared/guestRequestClassifier.js";
import { inferMessyMultilingualFallback } from "../services/guestRequestRouting.js";
import {
  getAiHealth,
  interpretComplaintText,
  synthesizeSpeech,
  transcribeAudioBuffer,
} from "../services/aiClientService.js";
import { detectEmergency } from "../services/intelligentDispatchService.js";

const DEPT_TO_DEFAULT_CATEGORY = {
  electrician: "Power",
  housekeeping: "Cleaning",
  it: "Wi-Fi",
  plumber: "Water",
  maintenance: "AC",
  frontdesk: "Other issue",
};

function buildFallbackInterpretation(text, language = "unknown") {
  const match = classifyRequest(text, "");
  const messy = match === general ? inferMessyMultilingualFallback(text) : null;
  const emergency = detectEmergency(text);
  const dept = emergency ? "frontdesk" : messy?.team || match.responsibleTeam || general.responsibleTeam;
  return {
    intent: emergency ? "emergency_report" : "service_request",
    department: dept,
    category: messy?.category || match.category || DEPT_TO_DEFAULT_CATEGORY[dept] || "Other issue",
    priority: emergency ? "critical" : "medium",
    urgency: emergency ? "emergency" : "normal",
    description: text,
    requiredAction: emergency
      ? "Immediate supervisor and front desk attention required."
      : `Assign to ${dept} team for review.`,
    requiredSkills: messy?.skills || [],
    extractedRoom: null,
    detectedLanguage: language || "unknown",
    missingInformation: [],
    requiresConfirmation: match === general && !messy,
    clarificationQuestion:
      match === general && !messy ? "Could you clarify which item or service you need help with?" : null,
    additionalRequests: [],
    originalTranscript: text,
    model: "offline_smart_fallback",
    fallbackUsed: true,
  };
}

async function runInterpretation(text, languageHint, user) {
  let roomContext = null;
  if (user?.roomId) {
    const room = await Room.findById(user.roomId).select("name floor").lean();
    if (room) roomContext = `${room.name} (Floor ${room.floor})`;
  }
  const catalog = await IssueCatalog.find({ active: true })
    .select("category issue responsibleTeam")
    .lean();
  const catalogSummary = catalog.map((c) => `${c.category}: ${c.issue} -> ${c.responsibleTeam}`);

  try {
    const ai = await interpretComplaintText({
      text,
      languageHint,
      roomContext,
      catalogSummary,
    });
    const emergency = detectEmergency(text) || detectEmergency(ai.description);
    if (emergency) {
      ai.priority = "critical";
      ai.urgency = "emergency";
      ai.requiresConfirmation = false;
    }
    return ai;
  } catch {
    return buildFallbackInterpretation(text, languageHint === "auto" ? "unknown" : languageHint);
  }
}

export async function healthCheck(_req, res) {
  const health = await getAiHealth();
  return res.json(health);
}

export async function transcribeVoiceRequest(req, res) {
  const file = req.file;
  if (!file || !file.buffer?.length) {
    return res.status(400).json({ error: "No audio recording received." });
  }
  const language = typeof req.body?.language === "string" ? req.body.language.trim() : "auto";

  try {
    const stt = await transcribeAudioBuffer(
      file.buffer,
      file.originalname || "recording.webm",
      file.mimetype || "audio/webm",
      language,
    );
    if (!stt.hasSpeech || !stt.text?.trim()) {
      return res.status(200).json({
        transcription: stt,
        interpretation: null,
        message: "No clear speech detected. Please speak again or type your request.",
      });
    }
    const interpretation = await runInterpretation(stt.text, stt.language || language, req.user);
    if (interpretation.department === "frontdesk" && !detectEmergency(stt.text)) {
      const smartHint = inferMessyMultilingualFallback(`${stt.text} ${interpretation.description || ""}`);
      if (smartHint) {
        interpretation.department = smartHint.team;
        interpretation.category = smartHint.category;
        if (!interpretation.requiredSkills?.length) interpretation.requiredSkills = smartHint.skills;
      }
    }
    return res.json({
      transcription: stt,
      interpretation,
    });
  } catch (err) {
    const status = err.status || 503;
    return res.status(status).json({
      error: err.message || "Voice transcription service is currently unavailable. Please type your request.",
    });
  }
}

export async function interpretGuestText(req, res) {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text || text.length > 2500) {
    return res.status(400).json({ error: "Enter a request description up to 2,500 characters." });
  }
  const languageHint = typeof req.body?.language === "string" ? req.body.language.trim() : "auto";
  const interpretation = await runInterpretation(text, languageHint, req.user);
  return res.json({ interpretation });
}

export async function requestTts(req, res) {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text) return res.status(400).json({ error: "Text is required." });
  const language = typeof req.body?.language === "string" ? req.body.language.trim() : "en";
  try {
    const result = await synthesizeSpeech(text, language);
    return res.json(result);
  } catch {
    return res.json({ available: false, reason: "TTS service unavailable.", text, language });
  }
}
