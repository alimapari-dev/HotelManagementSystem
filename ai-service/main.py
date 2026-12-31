from typing import Any, Dict, List, Optional

import psutil
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from pydantic import BaseModel, Field

from config import AI_SERVICE_HOST, AI_SERVICE_PORT
from providers.floorplan_qwen3 import FloorplanQwenProvider
from providers.nlu_ollama_qwen3 import OllamaQwen3Provider
from providers.optimizer_ortools import OrToolsOptimizer
from providers.stt_faster_whisper import FasterWhisperProvider
from providers.tts_piper import PiperTTSProvider

app = FastAPI(title="Hotel AI & Dispatch Service", version="1.0.0")

stt = FasterWhisperProvider()
nlu = OllamaQwen3Provider()
optimizer = OrToolsOptimizer()
tts = PiperTTSProvider()
floorplan_ai = FloorplanQwenProvider()


class InterpretRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=2500)
    languageHint: str = "auto"
    roomContext: Optional[str] = None
    catalogSummary: Optional[List[str]] = None


class SuitabilityRequest(BaseModel):
    task: Dict[str, Any]
    candidates: List[Dict[str, Any]]


class ReassignmentRequest(BaseModel):
    task: Dict[str, Any]
    reason: str
    candidates: List[Dict[str, Any]]


class OptimizeRequest(BaseModel):
    tasks: List[Dict[str, Any]]
    candidatesByTask: Dict[str, List[Dict[str, Any]]]
    weights: Optional[Dict[str, float]] = None


class TTSRequest(BaseModel):
    text: str = Field(..., min_length=1, max_length=500)
    language: str = "en"


class FloorplanSemanticsRequest(BaseModel):
    floor: int = 1
    regions: List[Dict[str, Any]] = Field(default_factory=list)
    imageBase64: Optional[str] = None


@app.get("/health")
async def health() -> Dict[str, Any]:
    mem = psutil.virtual_memory()
    return {
        "status": "ok",
        "system": {
            "cpuPercent": psutil.cpu_percent(interval=None),
            "memoryTotalGB": round(mem.total / (1024 ** 3), 2),
            "memoryAvailableGB": round(mem.available / (1024 ** 3), 2),
            "memoryPercent": mem.percent,
        },
        "stt": stt.status(),
        "nlu": await nlu.health(),
        "visionModel": await floorplan_ai.detect_vision_model(),
        "optimizer": {"provider": "ortools-cp-sat", "available": True},
        "tts": tts.status(),
    }


@app.post("/transcribe")
async def transcribe(
    audio: UploadFile = File(...),
    language: str = Form("auto"),
) -> Dict[str, Any]:
    content = await audio.read()
    if len(content) > 15 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Audio file exceeds 15 MB limit.")
    try:
        return stt.transcribe_bytes(
            content,
            filename=audio.filename or "audio.webm",
            language=language,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Transcription failed: {exc}")


@app.post("/interpret")
async def interpret(req: InterpretRequest) -> Dict[str, Any]:
    try:
        return await nlu.interpret_complaint(
            req.text,
            language_hint=req.languageHint,
            room_context=req.roomContext,
            catalog_summary=req.catalogSummary,
        )
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"NLU failed: {exc}")


@app.post("/evaluate-assignment")
async def evaluate_assignment(req: SuitabilityRequest) -> Dict[str, Any]:
    try:
        return await nlu.evaluate_staff_suitability(req.task, req.candidates)
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Suitability evaluation failed: {exc}")


@app.post("/evaluate-reassignment")
async def evaluate_reassignment(req: ReassignmentRequest) -> Dict[str, Any]:
    try:
        return await nlu.evaluate_reassignment(req.task, req.reason, req.candidates)
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Reassignment evaluation failed: {exc}")


@app.post("/optimize-assignment")
def optimize_assignment(req: OptimizeRequest) -> Dict[str, Any]:
    return optimizer.optimize(req.tasks, req.candidatesByTask, req.weights)


@app.post("/tts")
def synthesize_tts(req: TTSRequest) -> Dict[str, Any]:
    return tts.synthesize(req.text, req.language)


@app.post("/analyze-floorplan-semantics")
async def analyze_floorplan_semantics(req: FloorplanSemanticsRequest) -> Dict[str, Any]:
    try:
        return await floorplan_ai.enrich_regions(
            req.floor,
            req.regions,
            image_b64=req.imageBase64,
        )
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"Floorplan semantic AI failed: {exc}")


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host=AI_SERVICE_HOST, port=AI_SERVICE_PORT)
