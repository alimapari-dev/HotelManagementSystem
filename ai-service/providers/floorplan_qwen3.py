import json
import re
import time
from typing import Any, Dict, List, Optional

import httpx

from config import (
    OLLAMA_BASE_URL,
    OLLAMA_MODEL,
    OLLAMA_TIMEOUT_SECONDS,
    OLLAMA_VISION_MODEL,
)

VISION_CANDIDATE_PREFIXES = (
    "qwen3-vl",
    "qwen2.5vl",
    "qwen2-vl",
    "llama3.2-vision",
    "gemma3",
    "minicpm-v",
    "llava",
)

SEMANTIC_FLOORPLAN_SCHEMA: Dict[str, Any] = {
    "type": "object",
    "properties": {
        "floorLabel": {"type": "string"},
        "wingHint": {"type": "string"},
        "regions": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "tempId": {"type": "string"},
                    "name": {"type": "string"},
                    "kind": {"type": "string", "enum": ["room", "corridor"]},
                    "roomType": {
                        "type": "string",
                        "enum": ["standard", "deluxe", "suite", "common", "corridor"],
                    },
                    "uncertain": {"type": "boolean"},
                },
                "required": ["tempId", "name", "kind", "roomType", "uncertain"],
            },
        },
    },
    "required": ["floorLabel", "regions"],
}

VISION_LABELS_SCHEMA: Dict[str, Any] = {
    "type": "object",
    "properties": {
        "labels": {
            "type": "array",
            "items": {
                "type": "object",
                "properties": {
                    "text": {"type": "string"},
                    "kind": {"type": "string", "enum": ["room", "corridor"]},
                    "roomType": {
                        "type": "string",
                        "enum": ["standard", "deluxe", "suite", "common", "corridor"],
                    },
                    "normX": {"type": "number"},
                    "normY": {"type": "number"},
                },
                "required": ["text", "kind", "normX", "normY"],
            },
        }
    },
    "required": ["labels"],
}


def _extract_json(raw: str) -> Dict[str, Any]:
    cleaned = raw.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", cleaned, flags=re.IGNORECASE | re.DOTALL)
    return json.loads(cleaned)


class FloorplanQwenProvider:
    def __init__(self) -> None:
        self.base_url = OLLAMA_BASE_URL
        self.model = OLLAMA_MODEL
        self.vision_model_setting = OLLAMA_VISION_MODEL
        self.timeout = OLLAMA_TIMEOUT_SECONDS

    async def detect_vision_model(self) -> Optional[str]:
        try:
            async with httpx.AsyncClient(timeout=2.5) as client:
                resp = await client.get(f"{self.base_url}/api/tags")
                resp.raise_for_status()
                models = [m.get("name", "") for m in resp.json().get("models", []) if m.get("name")]
        except Exception:
            return None

        if self.vision_model_setting and self.vision_model_setting.lower() not in ("auto", "none", ""):
            prefix = self.vision_model_setting.split(":")[0].lower()
            for installed in models:
                if installed.lower() == self.vision_model_setting.lower() or installed.lower().startswith(prefix):
                    return installed
            return None

        for candidate in VISION_CANDIDATE_PREFIXES:
            for installed in models:
                if installed.lower().startswith(candidate):
                    return installed
        return None

    async def extract_vision_labels(self, floor: int, image_b64: str) -> Dict[str, Any]:
        vision_model = await self.detect_vision_model()
        if not vision_model:
            return {"visionModel": None, "labels": []}

        started = time.perf_counter()
        payload = {
            "model": vision_model,
            "stream": False,
            "think": False,
            "keep_alive": "5m",
            "format": "json",
            "options": {"temperature": 0.05, "num_ctx": 2048, "num_predict": 512},
            "messages": [
                {
                    "role": "system",
                    "content": (
                        "You are an architectural hotel floor plan reader. "
                        "Read ONLY clearly printed room numbers, suite names, corridors, lifts, lobbies, or common areas "
                        "with their approximate normalized center coordinates (0.0 to 1.0 from top-left). "
                        "Do not invent labels or read dimension measurements (like 4.5m or 12ft). "
                        'Return JSON: {"labels":[{"text":"Room 201","kind":"room","roomType":"deluxe","normX":0.25,"normY":0.30}]}'
                    ),
                },
                {
                    "role": "user",
                    "content": f"Extract visible room/zone labels and coordinates for hotel Floor {floor}.",
                    "images": [image_b64],
                },
            ],
        }
        try:
            async with httpx.AsyncClient(timeout=max(self.timeout, 30.0)) as client:
                resp = await client.post(f"{self.base_url}/api/chat", json=payload)
                resp.raise_for_status()
                content = resp.json().get("message", {}).get("content", "")
            data = _extract_json(content)
            raw_labels = data.get("labels", []) if isinstance(data, dict) else []
            valid_labels = []
            for item in raw_labels[:300]:
                if not isinstance(item, dict):
                    continue
                txt = str(item.get("text", "")).strip()[:64]
                nx = item.get("normX")
                ny = item.get("normY")
                kind = item.get("kind") if item.get("kind") in ("room", "corridor") else "room"
                rtype = (
                    item.get("roomType")
                    if item.get("roomType") in ("standard", "deluxe", "suite", "common", "corridor")
                    else ("corridor" if kind == "corridor" else "standard")
                )
                if txt and isinstance(nx, (int, float)) and isinstance(ny, (int, float)) and 0 <= nx <= 1 and 0 <= ny <= 1:
                    valid_labels.append(
                        {
                            "text": txt,
                            "kind": kind,
                            "roomType": rtype,
                            "normX": float(nx),
                            "normY": float(ny),
                        }
                    )
            return {
                "visionModel": vision_model,
                "labels": valid_labels,
                "latencyMs": round((time.perf_counter() - started) * 1000, 1),
            }
        except Exception as exc:
            return {"visionModel": vision_model, "labels": [], "error": str(exc)}

    async def enrich_regions(
        self,
        floor: int,
        regions: List[Dict[str, Any]],
        image_b64: Optional[str] = None,
    ) -> Dict[str, Any]:
        vision_result = {"visionModel": None, "labels": []}
        if image_b64:
            vision_result = await self.extract_vision_labels(floor, image_b64)

        if not regions:
            return {
                "floor": floor,
                "model": self.model,
                "visionModel": vision_result.get("visionModel"),
                "visionLabels": vision_result.get("labels", []),
                "floorLabel": f"Floor {floor}",
                "regions": [],
            }

        compact_regions = [
            {
                "tempId": str(r.get("tempId", "")),
                "currentName": str(r.get("name", ""))[:40],
                "rawOcr": str(r.get("rawOcr", ""))[:48],
                "kind": r.get("kind", "room"),
                "areaSqM": round(float(r.get("areaSqM", 0) or 0), 1),
                "aspectRatio": round(float(r.get("aspectRatio", 1) or 1), 1),
                "doorCount": int(r.get("doorCount", 0) or 0),
            }
            for r in regions[:30]
        ]

        system_prompt = (
            "Normalize hotel floor-plan regions. Fix OCR typos (e.g. 'l01'->'Room 101', 'SU1TE 3O1'->'Suite 301'). "
            "If rawOcr is empty and currentName starts with 'Unlabeled', keep currentName and uncertain=true. "
            "Otherwise keep/clean the real label into 'name', set roomType ('suite' if >=31m2 or suite/penthouse, "
            "'deluxe' if >=22.5m2 or deluxe/twin, 'common' for lobby/reception/lift/kitchen/dining/gym, "
            "'corridor' for corridors/hallways, else 'standard'), and set uncertain=false."
        )
        user_prompt = json.dumps(
            {
                "floor": floor,
                "visionHints": vision_result.get("labels", [])[:15],
                "regions": compact_regions,
            },
            ensure_ascii=False,
        )

        started = time.perf_counter()
        payload = {
            "model": self.model,
            "stream": False,
            "think": False,
            "keep_alive": "10m",
            "format": SEMANTIC_FLOORPLAN_SCHEMA,
            "options": {"temperature": 0.0, "num_ctx": 1024, "num_predict": 320},
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
        }

        async with httpx.AsyncClient(timeout=max(self.timeout, 35.0)) as client:
            resp = await client.post(f"{self.base_url}/api/chat", json=payload)
            resp.raise_for_status()
            content = resp.json().get("message", {}).get("content", "")

        parsed = _extract_json(content)
        latency_ms = round((time.perf_counter() - started) * 1000, 1)

        by_id: Dict[str, Dict[str, Any]] = {}
        valid_ids = {r["tempId"] for r in compact_regions}
        for item in parsed.get("regions", []) if isinstance(parsed, dict) else []:
            if not isinstance(item, dict):
                continue
            tid = str(item.get("tempId", ""))
            if tid in valid_ids:
                kind = item.get("kind") if item.get("kind") in ("room", "corridor") else "room"
                rtype = item.get("roomType") if item.get("roomType") in ("standard", "deluxe", "suite", "common", "corridor") else "standard"
                if kind == "corridor":
                    rtype = "corridor"
                by_id[tid] = {
                    "tempId": tid,
                    "name": str(item.get("name", "")).strip()[:64],
                    "kind": kind,
                    "roomType": rtype,
                    "uncertain": bool(item.get("uncertain", False)),
                }

        raw_floor_label = (
            str(parsed.get("floorLabel", "")).strip()[:80]
            if isinstance(parsed, dict)
            else ""
        )
        if not raw_floor_label:
            floor_label = f"Floor {floor}"
        elif raw_floor_label.isdigit():
            floor_label = f"Floor {raw_floor_label}"
        else:
            floor_label = raw_floor_label

        return {
            "floor": floor,
            "model": self.model,
            "visionModel": vision_result.get("visionModel"),
            "visionLabels": vision_result.get("labels", []),
            "floorLabel": floor_label,
            "wingHint": str(parsed.get("wingHint", "")).strip()[:64] if isinstance(parsed, dict) else "",
            "regions": list(by_id.values()),
            "latencyMs": latency_ms,
        }
