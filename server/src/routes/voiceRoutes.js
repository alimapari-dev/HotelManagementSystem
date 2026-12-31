import { Router } from "express";
import multer from "multer";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import {
  interpretGuestText,
  requestTts,
  transcribeVoiceRequest,
} from "../controllers/voiceController.js";

const ALLOWED_AUDIO_MIMES = new Set([
  "audio/webm",
  "audio/ogg",
  "audio/wav",
  "audio/x-wav",
  "audio/mpeg",
  "audio/mp3",
  "audio/mp4",
  "audio/m4a",
  "audio/x-m4a",
  "audio/flac",
  "application/octet-stream",
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024, files: 1 },
  fileFilter(_req, file, cb) {
    if (ALLOWED_AUDIO_MIMES.has(file.mimetype) || file.mimetype?.startsWith("audio/")) {
      return cb(null, true);
    }
    return cb(new Error("Unsupported audio file type."));
  },
});

const router = Router();
router.use(requireAuth, requireRole("guest_stay"));

router.post("/transcribe", upload.single("audio"), transcribeVoiceRequest);
router.post("/interpret", interpretGuestText);
router.post("/tts", requestTts);

export default router;
