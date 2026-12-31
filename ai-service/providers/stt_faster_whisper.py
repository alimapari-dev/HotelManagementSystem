import os
import shutil
import subprocess
import tempfile
import threading
import time
from typing import Any, Dict, List, Optional

import av
import numpy as np
from faster_whisper import WhisperModel

from config import (
    VAD_ENABLED,
    VOICE_MAX_DURATION_SECONDS,
    WHISPER_COMPUTE_TYPE,
    WHISPER_DEVICE,
    WHISPER_FALLBACK_MODEL,
    WHISPER_MODEL,
)


def _detect_device_and_compute() -> tuple[str, str]:
    device = WHISPER_DEVICE
    compute = WHISPER_COMPUTE_TYPE
    if device == "auto":
        try:
            import ctranslate2

            cuda_count = ctranslate2.get_cuda_device_count()
            device = "cuda" if cuda_count > 0 else "cpu"
        except Exception:
            device = "cpu"
    if compute == "auto":
        compute = "float16" if device == "cuda" else "int8"
    return device, compute


class FasterWhisperProvider:
    def __init__(self) -> None:
        self._model: Optional[WhisperModel] = None
        self._active_model_name: str = WHISPER_MODEL
        self._device: str = "cpu"
        self._compute_type: str = "int8"
        self._lock = threading.Lock()
        self._load_error: Optional[str] = None

    def _ensure_loaded(self) -> WhisperModel:
        if self._model is not None:
            return self._model
        with self._lock:
            if self._model is not None:
                return self._model
            device, compute = _detect_device_and_compute()
            self._device = device
            self._compute_type = compute
            candidates = [WHISPER_MODEL]
            if WHISPER_FALLBACK_MODEL and WHISPER_FALLBACK_MODEL != WHISPER_MODEL:
                candidates.append(WHISPER_FALLBACK_MODEL)
            last_err: Optional[Exception] = None
            for model_name in candidates:
                try:
                    self._model = WhisperModel(
                        model_name,
                        device=device,
                        compute_type=compute,
                        cpu_threads=max(1, (os.cpu_count() or 4) // 2),
                    )
                    self._active_model_name = model_name
                    self._load_error = None
                    return self._model
                except Exception as exc:
                    last_err = exc
            self._load_error = str(last_err)
            raise RuntimeError(f"Could not load Faster-Whisper model: {last_err}")

    def status(self) -> Dict[str, Any]:
        return {
            "provider": "faster-whisper",
            "loaded": self._model is not None,
            "configuredModel": WHISPER_MODEL,
            "activeModel": self._active_model_name,
            "device": self._device,
            "computeType": self._compute_type,
            "vadEnabled": VAD_ENABLED,
            "maxDurationSeconds": VOICE_MAX_DURATION_SECONDS,
            "loadError": self._load_error,
        }

    def transcribe_bytes(
        self,
        audio_bytes: bytes,
        filename: str = "audio.webm",
        language: Optional[str] = None,
    ) -> Dict[str, Any]:
        if not audio_bytes:
            raise ValueError("Empty audio file.")

        suffix = os.path.splitext(filename)[1].lower() or ".webm"
        if suffix not in {".webm", ".wav", ".mp3", ".m4a", ".ogg", ".opus", ".mp4", ".flac"}:
            suffix = ".webm"

        tmp_path = None
        try:
            with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
                tmp.write(audio_bytes)
                tmp_path = tmp.name

            # Decode audio via FFmpeg to 16kHz mono float32 with speech-band filtering & loudness normalization
            # so soft, muffled, noisy, or browser WebM/Opus recordings transcribe accurately.
            ffmpeg_bin = shutil.which("ffmpeg")
            if not ffmpeg_bin:
                winget_links = os.path.expandvars(r"%LOCALAPPDATA%\Microsoft\WinGet\Links\ffmpeg.exe")
                if os.path.exists(winget_links):
                    ffmpeg_bin = winget_links

            duration_sec = 0.0
            if ffmpeg_bin:
                proc = subprocess.run(
                    [
                        ffmpeg_bin,
                        "-nostdin",
                        "-hide_banner",
                        "-loglevel",
                        "error",
                        "-i",
                        tmp_path,
                        "-af",
                        "highpass=f=80,lowpass=f=7600,dynaudnorm=f=150:g=15",
                        "-ar",
                        "16000",
                        "-ac",
                        "1",
                        "-f",
                        "f32le",
                        "pipe:1",
                    ],
                    capture_output=True,
                    check=False,
                    timeout=30,
                )
                if proc.returncode != 0 or not proc.stdout:
                    err_txt = proc.stderr.decode("utf-8", errors="ignore").strip()
                    raise ValueError(f"Audio decode failed: {err_txt or 'empty audio stream'}")
                audio_input: Any = np.frombuffer(proc.stdout, dtype=np.float32)
                if len(audio_input) == 0:
                    raise ValueError("Audio contains no samples.")
                duration_sec = len(audio_input) / 16000.0
            else:
                try:
                    with av.open(tmp_path) as container:
                        if container.duration is not None:
                            duration_sec = float(container.duration) / av.time_base
                        elif container.streams.audio:
                            stream = container.streams.audio[0]
                            if stream.duration and stream.time_base:
                                duration_sec = float(stream.duration * stream.time_base)
                except Exception as exc:
                    raise ValueError(f"Unreadable or invalid audio file: {exc}")
                audio_input = tmp_path

            if duration_sec > VOICE_MAX_DURATION_SECONDS:
                raise ValueError(
                    f"Audio exceeds maximum allowed duration of {VOICE_MAX_DURATION_SECONDS} seconds."
                )

            model = self._ensure_loaded()
            lang_arg = None
            if language and language.strip().lower() not in ("", "auto"):
                lang_arg = language.strip().lower()

            hotel_prompt = (
                "Hotel room service or maintenance request. Common words: AC, air conditioner, cooling, "
                "fan, TV, Wi-Fi, internet, router, water leak, tap, shower, geyser, hot water, "
                "lights, socket, electricity, power, cleaning, housekeeping, towels, bedsheet, wardrobe, room service."
            )

            started = time.perf_counter()

            def _run_transcribe(use_vad: bool):
                segments_gen, tr_info = model.transcribe(
                    audio_input,
                    language=lang_arg,
                    beam_size=2 if self._device == "cpu" else 5,
                    initial_prompt=hotel_prompt,
                    condition_on_previous_text=True,
                    vad_filter=use_vad,
                    vad_parameters={"min_silence_duration_ms": 400, "threshold": 0.35} if use_vad else None,
                )
                segs: List[Dict[str, Any]] = []
                parts: List[str] = []
                for seg in segments_gen:
                    clean = (seg.text or "").strip()
                    if clean:
                        parts.append(clean)
                        segs.append(
                            {
                                "start": round(float(seg.start), 2),
                                "end": round(float(seg.end), 2),
                                "text": clean,
                            }
                        )
                return segs, parts, tr_info

            segments, text_parts, info = _run_transcribe(VAD_ENABLED)
            # If VAD filtered out quiet/unclear speech on a valid recording, retry once without VAD
            if VAD_ENABLED and not text_parts and duration_sec >= 0.5:
                segments, text_parts, info = _run_transcribe(False)

            latency_ms = round((time.perf_counter() - started) * 1000, 1)
            full_text = " ".join(text_parts).strip()
            detected_duration = round(float(getattr(info, "duration", duration_sec) or duration_sec), 2)

            return {
                "text": full_text,
                "language": getattr(info, "language", lang_arg or "unknown"),
                "languageProbability": round(float(getattr(info, "language_probability", 0.0) or 0.0), 3),
                "durationSeconds": detected_duration,
                "segments": segments,
                "hasSpeech": bool(full_text),
                "model": self._active_model_name,
                "device": self._device,
                "computeType": self._compute_type,
                "vadEnabled": VAD_ENABLED,
                "latencyMs": latency_ms,
            }
        finally:
            if tmp_path and os.path.exists(tmp_path):
                try:
                    os.remove(tmp_path)
                except OSError:
                    pass
