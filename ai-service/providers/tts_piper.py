import shutil
from pathlib import Path
from typing import Any, Dict

from config import PIPER_VOICE_DIR, TTS_ENABLED


class PiperTTSProvider:
    def __init__(self) -> None:
        self.enabled = TTS_ENABLED
        self.voice_dir = Path(PIPER_VOICE_DIR)

    def status(self) -> Dict[str, Any]:
        piper_bin = shutil.which("piper")
        voices = []
        if self.voice_dir.exists():
            voices = [p.stem for p in self.voice_dir.glob("*.onnx")]
        return {
            "provider": "piper",
            "enabled": self.enabled,
            "binaryInstalled": bool(piper_bin),
            "voices": voices,
        }

    def synthesize(self, text: str, language: str = "en") -> Dict[str, Any]:
        if not self.enabled or not shutil.which("piper"):
            return {
                "available": False,
                "reason": "Piper TTS is optional and currently disabled or not installed.",
                "text": text,
                "language": language,
            }
        return {
            "available": False,
            "reason": "No local Piper voice model configured for this language.",
            "text": text,
            "language": language,
        }
