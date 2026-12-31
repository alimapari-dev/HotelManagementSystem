import { useEffect, useRef, useState } from "react";
import { Mic, RotateCcw, Send, Square } from "lucide-react";
import { api, getApiErrorMessage } from "../../utils/api.js";
import { formatDepartment, formatLanguage, formatPriority } from "../../utils/displayLabels.js";

const LANGUAGES = [
  { value: "auto", label: "Auto-detect (99+ languages)" },
  { value: "en", label: "English" },
  { value: "hi", label: "Hindi (हिन्दी)" },
  { value: "mr", label: "Marathi (मराठी)" },
  { value: "es", label: "Spanish" },
  { value: "fr", label: "French" },
  { value: "ar", label: "Arabic" },
  { value: "de", label: "German" },
  { value: "ta", label: "Tamil" },
  { value: "te", label: "Telugu" },
  { value: "bn", label: "Bengali" },
  { value: "gu", label: "Gujarati" },
];

export default function Dictation({ onText, onVoiceResult, onQuickSubmit, sending = false, autoOpen = false }) {
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const streamRef = useRef(null);

  const [recording, setRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [language, setLanguage] = useState("auto");
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [error, setError] = useState("");
  const [transcript, setTranscript] = useState("");
  const [detectedLang, setDetectedLang] = useState("");
  const [interpretation, setInterpretation] = useState(null);

  const enabled = import.meta.env.VITE_ENABLE_VOICE_DISPATCH !== "false";

  function stopTracks() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      stopTracks();
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  async function startRecording() {
    setError("");
    setStatusMsg("");
    setInterpretation(null);
    setTranscript("");
    setDetectedLang("");
    setRecordedBlob(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl("");
    }
    try {
      if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
        setError("Microphone recording is not supported in this browser. Please type your request.");
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) chunksRef.current.push(event.data);
      };
      recorder.onstop = () => {
        stopTracks();
        const mime = recorder.mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: mime });
        if (!blob.size) {
          setError("Recording was empty. Please speak clearly for at least 1 second.");
          return;
        }
        const preview = URL.createObjectURL(blob);
        setRecordedBlob(blob);
        setAudioUrl(preview);
        setStatusMsg("Recording ready. Listen or click Send audio to transcribe and submit.");
      };

      recorder.start();
      setDuration(0);
      setRecording(true);
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch (err) {
      stopTracks();
      setRecording(false);
      setError(err?.message || "Microphone access denied. Please type your request.");
    }
  }

  function stopRecording() {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
    setRecording(false);
  }

  async function sendRecordedAudio() {
    if (!recordedBlob || busy) return;
    setBusy(true);
    setStatusMsg("Transcribing speech and understanding your request…");
    setError("");
    try {
      const mime = recordedBlob.type || "audio/webm";
      const ext = mime.includes("mp4") ? "m4a" : mime.includes("ogg") ? "ogg" : mime.includes("wav") ? "wav" : "webm";
      const form = new FormData();
      form.append("audio", recordedBlob, `request.${ext}`);
      form.append("language", language);

      const { data } = await api.post("/api/guest/voice/transcribe", form, {
        timeout: 120000,
      });
      const text = data?.transcription?.text?.trim() || "";
      const lang = data?.transcription?.language || language;
      setDetectedLang(lang);
      setTranscript(text);

      if (!text) {
        setStatusMsg(data?.message || "No clear speech detected. Please re-record or type below.");
        return;
      }

      setInterpretation(data.interpretation || null);
      setStatusMsg(`Detected language: ${lang}. Click "Send Request" below or edit the text.`);
      onText?.(data.interpretation?.description || text);
      onVoiceResult?.({
        transcript: text,
        transcription: data.transcription,
        interpretation: data.interpretation,
        selectedLanguage: language,
      });
    } catch (err) {
      setError(getApiErrorMessage(err, "Voice service unavailable. Please type your request."));
      setStatusMsg("");
    } finally {
      setBusy(false);
    }
  }

  async function reInterpretEdited() {
    if (!transcript.trim()) return;
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/api/guest/voice/interpret", {
        text: transcript.trim(),
        language: detectedLang || language,
      }, { timeout: 120000 });
      setInterpretation(data.interpretation || null);
      onText?.(data.interpretation?.description || transcript.trim());
      onVoiceResult?.({
        transcript: transcript.trim(),
        transcription: { text: transcript.trim(), language: detectedLang || language },
        interpretation: data.interpretation,
        selectedLanguage: language,
      });
      setStatusMsg("Interpretation updated.");
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not analyze the edited text."));
    } finally {
      setBusy(false);
    }
  }

  if (!enabled) return null;

  return (
    <details open={autoOpen}>
      <summary>
        <Mic size={16} /> Speak your request (Multilingual AI)
      </summary>
      <p>
        Speak naturally in English, Hindi, Marathi, or other supported languages. Our smart voice
        assistant transcribes your request and routes it to the right hotel team.
      </p>
      <label>
        Language
        <select value={language} onChange={(e) => setLanguage(e.target.value)} disabled={recording || busy}>
          {LANGUAGES.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
      <div className="lr-row" style={{ alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
        {!recording ? (
          <button type="button" className="lr-link" disabled={busy || sending} onClick={startRecording}>
            <Mic size={15} /> {recordedBlob ? "Record again" : "Start recording"}
          </button>
        ) : (
          <button type="button" className="lr-link" onClick={stopRecording}>
            <Square size={15} /> Stop ({duration}s)
          </button>
        )}
        {recordedBlob && !recording && (
          <button
            type="button"
            className="lr-primary"
            disabled={busy || sending}
            onClick={sendRecordedAudio}
          >
            <Send size={15} /> {busy ? "Transcribing…" : transcript ? "Re-send audio" : "Send audio"}
          </button>
        )}
        {recordedBlob && !recording && !busy && (
          <button
            type="button"
            className="lr-link"
            disabled={sending}
            onClick={() => {
              setRecordedBlob(null);
              if (audioUrl) URL.revokeObjectURL(audioUrl);
              setAudioUrl("");
              setTranscript("");
              setInterpretation(null);
              setStatusMsg("");
              setError("");
            }}
          >
            <RotateCcw size={14} /> Clear
          </button>
        )}
      </div>
      {audioUrl && (
        <audio controls src={audioUrl} style={{ width: "100%", marginTop: 8 }} aria-label="Recorded audio playback" />
      )}
      {transcript && (
        <label style={{ marginTop: 8 }}>
          Transcription {detectedLang && `(${formatLanguage(detectedLang)})`}
          <textarea
            rows={2}
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            maxLength={2000}
          />
          <button type="button" className="lr-link" disabled={busy || sending} onClick={reInterpretEdited}>
            Re-analyze edited text
          </button>
        </label>
      )}
      {interpretation && (
        <section className="lr-record" style={{ marginTop: 8 }}>
          <strong>Understood Request</strong>
          <small>
            Team: {formatDepartment(interpretation.department)} · Priority: {formatPriority(interpretation.priority)} · Category:{" "}
            {interpretation.category}
          </small>
          <p>{interpretation.description}</p>
          {interpretation.clarificationQuestion && (
            <p role="status">Clarification needed: {interpretation.clarificationQuestion}</p>
          )}
          {onQuickSubmit && (
            <button
              type="button"
              className="lr-primary"
              disabled={busy || sending}
              style={{ marginTop: 8 }}
              onClick={() => onQuickSubmit({ transcript, interpretation })}
            >
              <Send size={15} /> {sending ? "Sending request…" : "Send Request Now"}
            </button>
          )}
        </section>
      )}
      {statusMsg && <small role="status" style={{ display: "block", marginTop: 6 }}>{statusMsg}</small>}
      {error && <p role="alert">{error}</p>}
    </details>
  );
}
