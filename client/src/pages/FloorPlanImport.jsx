import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { AuthBar, NavLinks } from "../components/AuthBar.jsx";
import BuildingSelect from "../components/BuildingSelect.jsx";
import RoomMesh, { getRoomBounds, RoomLabel } from "../components/RoomMesh.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useAuth } from "../utils/auth.jsx";
import { formatAnalyzerEngine } from "../utils/displayLabels.js";
import { autoFurnishRoomPolygon, classifyFloorWalls, polygonBounds } from "../../../shared/roomAutoFurnish.js";

async function dataUrlToBlob(dataUrl) {
  const res = await fetch(dataUrl);
  return res.blob();
}

async function renderPdfPages(file) {
  const [pdfjsLib, buffer] = await Promise.all([import("pdfjs-dist"), file.arrayBuffer()]);
  pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
  const loadingTask = pdfjsLib.getDocument({ data: buffer });
  try {
    const pdf = await loadingTask.promise;
    const pages = [];

    if (pdf.numPages > 12) throw new Error("Choose a floor plan with at most 12 pages.");
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum += 1) {
      const page = await pdf.getPage(pageNum);
      const base = page.getViewport({ scale: 1 });
      const viewport = page.getViewport({ scale: Math.min(2.0, 3200 / Math.max(base.width, base.height)) });
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport }).promise;

      const textContent = await page.getTextContent();
      const pdfTextItems = textContent.items
        .filter((item) => item.str && item.str.trim())
        .map((item) => {
          const [, , , , tx, ty] = item.transform;
          const [vx, vy] = viewport.convertToViewportPoint(tx, ty);
          return {
            text: item.str.trim(),
            normX: vx / canvas.width,
            normY: vy / canvas.height,
          };
        });

      pages.push({
        id: `${file.name}-p${pageNum}-${Date.now()}`,
        label: `${file.name} (Page ${pageNum})`,
        floor: pageNum,
        dataUrl: canvas.toDataURL("image/png"),
        pdfTextItems,
        included: true,
      });
    }

    return pages;
  } finally {
    await loadingTask.destroy();
  }
}

function readImageAsPage(file, index) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      resolve({
        id: `${file.name}-${index}-${Date.now()}`,
        label: file.name,
        floor: index + 1,
        dataUrl: reader.result,
        pdfTextItems: [],
        included: true,
      });
    };
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.readAsDataURL(file);
  });
}

function DetectedFloor3DPreview({ floorResult }) {
  const labels = useRef(new Map());
  const activeRegions = useMemo(
    () => (floorResult?.regions || []).filter((r) => r.included),
    [floorResult],
  );
  const center = useMemo(() => {
    const pts = activeRegions.flatMap((r) => r.points || []);
    if (!pts.length) return { cx: 0, cz: 0, dist: 18 };
    const b = polygonBounds(pts);
    return {
      cx: b.cx,
      cz: b.cy,
      dist: Math.max(12, Math.hypot(b.width, b.height) * 0.95),
    };
  }, [activeRegions]);

  if (!activeRegions.length) {
    return <div className="room-3d-state">No included structures to render in 3D.</div>;
  }

  return (
    <div style={{ position: "relative", height: 420, background: "#111827", borderRadius: 10, overflow: "hidden" }}>
      <Canvas frameloop="demand" dpr={[1, 1.5]} camera={{ position: [center.dist, center.dist * 0.85, center.dist], fov: 45 }}>
        <color attach="background" args={["#0f172a"]} />
        <ambientLight intensity={0.75} />
        <directionalLight position={[14, 24, 14]} intensity={1.15} />
        <gridHelper args={[48, 48, "#334155", "#1e293b"]} position={[0, -0.01, 0]} />
        {activeRegions.map((reg) => {
          const fakeRoom = { ...reg, _id: reg.tempId, status: "ready" };
          const bounds = getRoomBounds(fakeRoom);
          return (
            <RoomMesh
              key={reg.tempId}
              room={fakeRoom}
              position={[bounds.cx - center.cx, 0, bounds.cz - center.cz]}
              ownerColors
              labels={labels}
            />
          );
        })}
        <OrbitControls makeDefault enableDamping enableRotate enableZoom target={[0, 1.5, 0]} />
      </Canvas>
      {activeRegions.map((reg) => (
        <div
          key={reg.tempId}
          style={{ position: "absolute", top: 0, left: 0, width: "max-content", pointerEvents: "none" }}
          ref={(el) => {
            if (el) labels.current.set(reg.tempId, el);
            else labels.current.delete(reg.tempId);
          }}
        >
          <RoomLabel room={{ ...reg, _id: reg.tempId, status: "ready" }} />
        </div>
      ))}
    </div>
  );
}

export default function FloorPlanImport() {
  const navigate = useNavigate();
  const { canBuildStructure: isAdmin } = useAuth();
  const [showOriginal, setShowOriginal] = useState(false);
  const [previewMode, setPreviewMode] = useState("2d"); // "2d" | "3d"
  const [allowCloud, setAllowCloud] = useState(false);
  const [useCloud, setCloud] = useState(false);
  const [useAiSemantics, setUseAiSemantics] = useState(true);
  const [autoFurnish, setAutoFurnish] = useState(true);
  const [aiStatus, setAiStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const [buildingId, setBuildingId] = useState(
    () => new URLSearchParams(window.location.search).get("building") || "main",
  );
  const [buildingRefreshKey, setBuildingRefreshKey] = useState(0);
  const [showNewBuildingForm, setShowNewBuildingForm] = useState(false);
  const [newBuildingName, setNewBuildingName] = useState("");
  const [creatingBuilding, setCreatingBuilding] = useState(false);

  const [hotelName, setHotelName] = useState("");
  const [syncGuestMap, setSyncGuestMap] = useState(true);
  const [generateOperationalData, setGenerateOperationalData] = useState(true);
  const [starterStaysCount, setStarterStaysCount] = useState(3);
  const [generatedSetupSummary, setGeneratedSetupSummary] = useState(null);

  const [allRooms, setExistingRooms] = useState([]);
  const existingRooms = allRooms.filter((r) => (r.buildingId || "main") === buildingId);
  const [pages, setPages] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [committing, setCommitting] = useState(false);
  const [analyzedFloors, setAnalyzedFloors] = useState([]);
  const [activeFloorTab, setActiveFloorTab] = useState(null);

  useEffect(() => {
    if (import.meta.env.VITE_HOTEL_REHEARSAL && new URLSearchParams(location.search).has("sample"))
      handleLoadSample();
    api
      .get("/api/super-admin/settings")
      .then(({ data }) => {
        setAllowCloud(data.cloudLabelsAvailable && data.aiFloorplanEnabled);
        if (data.hotelName) setHotelName(data.hotelName);
      })
      .catch(() => setAllowCloud(false));
    api
      .get("/api/ai/health")
      .then(({ data }) => setAiStatus(data))
      .catch(() => setAiStatus(null));
    api
      .get("/api/rooms")
      .then(({ data }) => setExistingRooms(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  async function handleCreateBuilding(event) {
    event.preventDefault();
    const trimmed = newBuildingName.trim();
    if (!trimmed) return;
    try {
      setCreatingBuilding(true);
      const { data } = await api.post("/api/rooms/buildings", { name: trimmed });
      setBuildingRefreshKey((k) => k + 1);
      setBuildingId(data._id);
      setNewBuildingName("");
      setShowNewBuildingForm(false);
      setAnalyzedFloors([]);
      showSuccess(`Created building "${data.name}".`);
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not create building."));
    } finally {
      setCreatingBuilding(false);
    }
  }

  async function handleFilesSelected(event) {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    try {
      setLoading(true);
      const nextPages = [];
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
          const pdfPages = await renderPdfPages(file);
          nextPages.push(...pdfPages.map((p) => ({ ...p, floor: pages.length + nextPages.length + p.floor })));
        } else {
          nextPages.push(await readImageAsPage(file, pages.length + nextPages.length));
        }
      }
      if (pages.length + nextPages.length > 12) throw Error("Include at most 12 pages per import.");
      setPages((prev) => [...prev, ...nextPages]);
      setCloud(false);
      setAnalyzedFloors([]);
      setGeneratedSetupSummary(null);
      showSuccess(`Loaded ${nextPages.length} floor plan page(s).`);
    } catch (err) {
      showError(err.message || "Could not read uploaded file.");
    } finally {
      setLoading(false);
      event.target.value = "";
    }
  }

  async function handleLoadSample() {
    setLoading(true);
    setCloud(false);
    setGeneratedSetupSummary(null);
    try {
      const { data } = await api.get("/api/floorplans/sample");
      const samples = Array.isArray(data.samples) ? data.samples : [];
      const samplePages = samples.map((s) => ({
        id: `sample-${s.floor}-${Date.now()}`,
        label: s.filename,
        floor: s.floor,
        dataUrl: s.dataUrl,
        pdfTextItems: [],
        included: true,
      }));
      setPages(samplePages);
      setAnalyzedFloors([]);
      showSuccess("Loaded 2-floor sample architectural plan.");
    } catch (err) {
      showError(getApiErrorMessage(err, "Failed to load sample plans."));
    } finally {
      setLoading(false);
    }
  }

  async function handleAnalyze() {
    const selected = pages.filter((p) => p.included);
    if (selected.length === 0) {
      showError("Add or select at least one floor plan page.");
      return;
    }

    if (
      selected.some((p) => p.floor === "" || !Number.isSafeInteger(+p.floor)) ||
      new Set(selected.map((p) => +p.floor)).size !== selected.length
    ) {
      showError("Give each included page its own whole floor number.");
      return;
    }
    try {
      setAnalyzedFloors([]);
      setGeneratedSetupSummary(null);
      setAnalyzing(true);
      const formData = new FormData();
      const floorsMeta = [];
      const pdfTextMeta = [];

      for (let i = 0; i < selected.length; i += 1) {
        const p = selected[i];
        const blob = await dataUrlToBlob(p.dataUrl);
        formData.append("files", blob, `floor-${p.floor}-${i}.png`);
        floorsMeta.push(Number.isFinite(Number(p.floor)) ? Number(p.floor) : i + 1);
        pdfTextMeta.push(p.pdfTextItems || []);
      }

      formData.append("useCloud", String(Boolean(useCloud && allowCloud)));
      formData.append("useAiSemantics", String(Boolean(useAiSemantics)));
      formData.append("autoFurnish", String(Boolean(autoFurnish)));
      formData.append("floors", JSON.stringify(floorsMeta));
      formData.append("pdfTextByIndex", JSON.stringify(pdfTextMeta));

      const { data } = await api.post("/api/floorplans/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 90000 + selected.length * 20000,
      });

      const floorsResult = Array.isArray(data.floors) ? data.floors : [];
      const enriched = floorsResult.map((fl) => ({
        ...fl,
        floorLabel: fl.floorLabel || `Floor ${fl.floor}`,
        regions: fl.regions.map((reg) => ({ ...reg, included: true, linkedRoomId: "" })),
      }));
      setAnalyzedFloors(enriched);
      setShowOriginal(false);
      setPreviewMode("2d");
      setActiveFloorTab(enriched[0]?.floor ?? null);
      const totalRegions = enriched.reduce((sum, f) => sum + f.regions.length, 0);
      const totalUncertain = enriched.reduce((sum, f) => sum + f.regions.filter((r) => r.uncertain).length, 0);
      if (!totalRegions) {
        showError("No enclosed rooms found. Check contrast, close gaps or trace the plan manually.");
        return;
      }
      showSuccess(`Detected ${totalRegions} structures (${totalUncertain} flagged for review).`);
    } catch (err) {
      showError(getApiErrorMessage(err, "Floor plan analysis failed."));
    } finally {
      setAnalyzing(false);
    }
  }

  function updateRegion(floorNum, tempId, patch) {
    setAnalyzedFloors((prev) =>
      prev.map((fl) =>
        fl.floor !== floorNum
          ? fl
          : {
              ...fl,
              regions: fl.regions.map((reg) => {
                if (reg.tempId !== tempId) return reg;
                const next = { ...reg, ...patch };
                if (patch.kind === "corridor" && !patch.roomType) next.roomType = "corridor";
                if ((patch.roomType !== undefined || patch.kind !== undefined) && autoFurnish) {
                  next.amenities = autoFurnishRoomPolygon({
                    points: next.points,
                    walls: next.walls,
                    kind: next.kind,
                    roomType: next.roomType,
                    name: next.name,
                  });
                }
                return next;
              }),
            },
      ),
    );
  }

  function handleRefurnishFloor(floorNum) {
    setAnalyzedFloors((prev) =>
      prev.map((fl) => {
        if (fl.floor !== floorNum) return fl;
        const nextRegions = classifyFloorWalls(fl.regions).map((reg) => ({
          ...reg,
          amenities: autoFurnishRoomPolygon({
            points: reg.points,
            walls: reg.walls,
            kind: reg.kind,
            roomType: reg.roomType,
            name: reg.name,
          }),
        }));
        return { ...fl, regions: nextRegions };
      }),
    );
    showSuccess(`Updated exterior windows/doors & 3D furniture on Floor ${floorNum}.`);
  }

  function calibrate(floor, value) {
    setAnalyzedFloors((previous) =>
      previous.map((fl) => {
        if (fl.floor !== floor) return fl;
        const label = { ...fl, knownWall: value };
        if (!Number.isFinite(+value) || +value <= 0) return label;
        const ratio = +value / fl.regions[0].walls[0].length;
        return {
          ...label,
          pixelsPerMeter: fl.pixelsPerMeter / ratio,
          regions: fl.regions.map((r) => {
            const scaledPts = r.points.map((p) => ({ x: p.x * ratio, y: p.y * ratio }));
            const scaledWalls = r.walls.map((w) => ({ ...w, length: w.length * ratio }));
            return {
              ...r,
              points: scaledPts,
              walls: scaledWalls,
              amenities: autoFurnish
                ? autoFurnishRoomPolygon({
                    points: scaledPts,
                    walls: scaledWalls,
                    kind: r.kind,
                    roomType: r.roomType,
                    name: r.name,
                  })
                : (r.amenities || []).map((a) => ({ ...a, x: a.x * ratio, y: a.y * ratio })),
            };
          }),
        };
      }),
    );
  }

  async function handleCommitToHotelMap(openDestination = "/map-editor") {
    if (analyzedFloors.some((f) => f.knownWall !== undefined && !(+f.knownWall > 0)))
      return showError("Enter a positive wall length.");
    const roomsToSave = analyzedFloors.flatMap((fl) =>
      fl.regions
        .filter((reg) => reg.included)
        .map((reg) => ({
          name: reg.name.trim(),
          floor: Number(fl.floor),
          kind: reg.kind,
          roomType: reg.roomType || (reg.kind === "corridor" ? "corridor" : "standard"),
          wallHeight: Number(reg.wallHeight) || 3,
          points: reg.points,
          walls: reg.walls,
          amenities: Array.isArray(reg.amenities) ? reg.amenities : [],
          uncertain: Boolean(reg.uncertain),
          uncertaintyReason: reg.uncertaintyReason || "",
          linkedRoomId: reg.linkedRoomId || undefined,
        })),
    );

    if (roomsToSave.length === 0) {
      showError("No detected rooms selected to save.");
      return;
    }

    const keys = new Set();
    for (const room of roomsToSave) {
      if (room.uncertain || !room.name)
        return showError("Review highlighted labels on each floor before saving.");
      const key = room.floor + "/" + room.name.toLowerCase();
      if (keys.has(key)) return showError("Use separate room names on each floor.");
      keys.add(key);
      if (
        existingRooms.some(
          (r) =>
            r.floor === room.floor &&
            r.name.toLowerCase() === room.name.toLowerCase() &&
            r._id !== room.linkedRoomId,
        )
      )
        return showError(
          room.name + " already exists. Choose a new name or explicitly link the existing room.",
        );
    }

    const floorLabels = Object.fromEntries(
      analyzedFloors.map((fl) => [fl.floor, fl.floorLabel || `Floor ${fl.floor}`]),
    );

    try {
      setCommitting(true);
      const { data } = await api.post("/api/floorplans/commit", {
        buildingId,
        rooms: roomsToSave,
        replaceAmenities: true,
        hotelSetup: {
          hotelName: hotelName.trim(),
          syncGuestMap,
          generateOperationalData,
          starterStaysCount: Number(starterStaysCount) || 3,
          floorLabels,
        },
      });

      const bgMap = {};
      for (const fl of analyzedFloors) {
        bgMap[buildingId + ":" + fl.floor] = {
          imageDataUrl: fl.imageDataUrl,
          imageWidth: fl.imageWidth,
          imageHeight: fl.imageHeight,
          pixelsPerMeter: fl.pixelsPerMeter,
        };
      }
      try {
        const previous = JSON.parse(sessionStorage.getItem("hotel3d.importedBackgrounds") || "{}");
        sessionStorage.setItem("hotel3d.importedBackgrounds", JSON.stringify({ ...previous, ...bgMap }));
      } catch {
        // Ignore session storage quota errors
      }

      const staysCount = data.setupResult?.stays?.length || 0;
      showSuccess(
        `Saved ${data.rooms?.length || roomsToSave.length} 3D structures` +
          (staysCount ? ` + ${staysCount} active guest stays & live staff positions.` : "."),
      );

      if (openDestination === "stay-here") {
        setGeneratedSetupSummary({
          roomsCount: data.rooms?.length || roomsToSave.length,
          firstRoomId: data.rooms?.[0]?._id,
          ...(data.setupResult || {}),
        });
        return;
      }

      navigate(
        openDestination === "/map-editor"
          ? "/super-admin/hotel-builder?building=" + buildingId
          : "/super-admin/digital-twin?roomId=" + data.rooms[0]._id,
      );
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not save imported layout."));
    } finally {
      setCommitting(false);
    }
  }

  const activeFloorResult = analyzedFloors.find((f) => f.floor === activeFloorTab) || analyzedFloors[0] || null;
  const qwenReady = Boolean(aiStatus?.nlu?.reachable && aiStatus?.nlu?.modelInstalled);
  const visionReady = Boolean(aiStatus?.visionModel);

  return (
    <div className="page-shell">
      <div className="page-container">
        <header className="page-header">
          <div>
            <h1>AI Floor Plan & 3D Hotel Generator</h1>
            <p className="page-subtitle">
              Upload architectural PDF, PNG, or JPG floor plans to automatically extract walls, doors, windows,
              3D room interiors, guest maps, and ready-to-run hotel data for any owner setup.
            </p>
          </div>
          <div className="header-actions">
            <NavLinks dark />
            <AuthBar />
          </div>
        </header>

        {!isAdmin && (
          <div className="editor-error-banner" role="alert">
            Owner / Super Admin sign-in is required to generate hotel floor plans. <Link to="/login">Sign in</Link>
          </div>
        )}

        <fieldset
          className="panel-card form-grid"
          disabled={loading || analyzing || committing}
          style={{ minWidth: 0 }}
        >
          <div className="login-header" style={{ flexWrap: "wrap", gap: 10 }}>
            <h2>1. Property, Wing & Floor Plan Upload</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <BuildingSelect
                value={buildingId}
                disabled={analyzing || committing}
                refreshKey={buildingRefreshKey}
                onChange={(id) => {
                  setBuildingId(id);
                  setAnalyzedFloors([]);
                }}
              />
              <button
                type="button"
                className="editor-btn"
                onClick={() => setShowNewBuildingForm((prev) => !prev)}
              >
                {showNewBuildingForm ? "Close" : "+ New Building / Wing"}
              </button>
              <button type="button" className="editor-btn editor-btn-active" onClick={handleLoadSample}>
                Load 2-Floor Sample Plan
              </button>
            </div>
          </div>

          {showNewBuildingForm && (
            <form onSubmit={handleCreateBuilding} className="filter-bar" style={{ padding: "8px 0" }}>
              <label className="editor-floor-field">
                <span>New Wing / Building Name</span>
                <input
                  type="text"
                  required
                  maxLength={64}
                  placeholder="e.g. East Ocean Wing"
                  value={newBuildingName}
                  onChange={(e) => setNewBuildingName(e.target.value)}
                />
              </label>
              <button type="submit" className="editor-btn editor-btn-primary" disabled={creatingBuilding}>
                {creatingBuilding ? "Creating…" : "Create & Select"}
              </button>
            </form>
          )}

          <div className="filter-bar" style={{ flexWrap: "wrap", gap: 14 }}>
            <span className="role-chip">Precision Local CV + Multi-Pass OCR</span>
            {qwenReady && (
              <span className="role-chip">Qwen3 AI Semantic Engine ({aiStatus.nlu.configuredModel})</span>
            )}
            {visionReady && <span className="role-chip">Ollama Vision ({aiStatus.visionModel})</span>}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            <label className="import-check">
              <input
                type="checkbox"
                checked={useAiSemantics}
                onChange={(e) => setUseAiSemantics(e.target.checked)}
              />{" "}
              Enhance labels, room tiers & floor themes using local Qwen3 AI {qwenReady ? "" : "(uses CV/OCR fallback if offline)"}
            </label>
            <label className="import-check">
              <input
                type="checkbox"
                checked={autoFurnish}
                onChange={(e) => setAutoFurnish(e.target.checked)}
              />{" "}
              Auto-generate 3D room interiors (bed, AC, TV, Wi-Fi router, washroom, windows & doors)
            </label>
            {allowCloud && (
              <label className="import-check">
                <input type="checkbox" checked={useCloud} onChange={(e) => setCloud(e.target.checked)} /> Optional
                Google Gemini cloud label suggestion
              </label>
            )}
          </div>

          <div className="form-actions">
            <label className="status-nav-link" style={{ display: "inline-block" }}>
              Choose PDF / PNG / JPG
              <input
                type="file"
                accept=".pdf,image/png,image/jpeg,image/webp"
                multiple
                hidden
                onChange={handleFilesSelected}
              />
            </label>
            <button
              type="button"
              className="editor-btn editor-btn-save"
              disabled={!isAdmin || analyzing || pages.length === 0}
              onClick={handleAnalyze}
            >
              {analyzing ? "Analyzing Architecture & Generating 3D…" : "Analyze & Generate 3D Structure"}
            </button>
            {pages.length > 0 && (
              <button
                type="button"
                className="editor-btn editor-btn-danger"
                onClick={() => {
                  setPages([]);
                  setAnalyzedFloors([]);
                  setGeneratedSetupSummary(null);
                }}
              >
                Clear Files
              </button>
            )}
          </div>

          {pages.length > 0 && (
            <div className="import-pages-grid">
              {pages.map((page) => (
                <div key={page.id} className="import-page-card">
                  <img src={page.dataUrl} alt={page.label} className="import-thumb" />
                  <div className="import-page-meta">
                    <strong className="room-card-meta">{page.label}</strong>
                    <div className="import-page-controls">
                      <label className="editor-floor-field">
                        <span>Floor</span>
                        <input
                          type="number"
                          className="editor-floor-input"
                          value={page.floor}
                          onChange={(e) => {
                            const floor = e.target.value;
                            setAnalyzedFloors([]);
                            setPages((prev) => prev.map((p) => (p.id === page.id ? { ...p, floor } : p)));
                          }}
                        />
                      </label>
                      <label className="import-check">
                        <input
                          type="checkbox"
                          checked={page.included}
                          onChange={(e) => {
                            const included = e.target.checked;
                            setAnalyzedFloors([]);
                            setPages((prev) => prev.map((p) => (p.id === page.id ? { ...p, included } : p)));
                          }}
                        />
                        Include
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </fieldset>

        {analyzedFloors.length > 0 && activeFloorResult && (
          <section className="panel-card form-grid" style={{ minWidth: 0 }}>
            <div className="login-header" style={{ flexWrap: "wrap", gap: 10 }}>
              <div>
                <h2>2. Inspect Precision 2D/3D Model & Generate Hotel Data</h2>
                <small>
                  Method: <strong>{formatAnalyzerEngine(activeFloorResult.analyzerUsed)}</strong> · Scale:{" "}
                  <strong>{activeFloorResult.pixelsPerMeter} px/m</strong>
                </small>
              </div>
              <div className="form-actions">
                <button
                  type="button"
                  className="editor-btn editor-btn-active"
                  disabled={!isAdmin || committing}
                  onClick={() => handleCommitToHotelMap("stay-here")}
                >
                  {committing ? "Generating…" : "Save & Generate Hotel Data Here"}
                </button>
                <button
                  type="button"
                  className="editor-btn editor-btn-primary"
                  disabled={!isAdmin || committing}
                  onClick={() => handleCommitToHotelMap("/map-editor")}
                >
                  {committing ? "Saving…" : "Save & Open 2D/3D Builder"}
                </button>
                <button
                  type="button"
                  className="editor-btn editor-btn-save"
                  disabled={!isAdmin || committing}
                  onClick={() => handleCommitToHotelMap("/room-3d")}
                >
                  Save & Open 3D Twin
                </button>
              </div>
            </div>

            <div className="glass-card" style={{ padding: 12, display: "grid", gap: 10 }}>
              <strong>Owner Hotel Setup & Data Generation Options</strong>
              <div className="form-fields-row">
                <label className="form-field">
                  <span>Hotel Brand Name</span>
                  <input
                    type="text"
                    placeholder="e.g. Grand Horizon Hotel"
                    value={hotelName}
                    onChange={(e) => setHotelName(e.target.value)}
                  />
                </label>
                <label className="form-field">
                  <span>Floor {activeFloorResult.floor} Label</span>
                  <input
                    type="text"
                    value={activeFloorResult.floorLabel || `Floor ${activeFloorResult.floor}`}
                    onChange={(e) =>
                      setAnalyzedFloors((prev) =>
                        prev.map((fl) =>
                          fl.floor === activeFloorResult.floor ? { ...fl, floorLabel: e.target.value } : fl,
                        ),
                      )
                    }
                  />
                </label>
                {generateOperationalData && (
                  <label className="form-field">
                    <span>Starter Guest Check-Ins</span>
                    <select value={starterStaysCount} onChange={(e) => setStarterStaysCount(e.target.value)}>
                      <option value={0}>0 (Keep all rooms Ready)</option>
                      <option value={2}>2 occupied rooms + stay codes</option>
                      <option value={3}>3 occupied rooms + stay codes</option>
                      <option value={5}>5 occupied rooms + stay codes</option>
                    </select>
                  </label>
                )}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
                <label className="import-check">
                  <input type="checkbox" checked={syncGuestMap} onChange={(e) => setSyncGuestMap(e.target.checked)} />
                  Publish Guest Explore Maps for uploaded floors automatically
                </label>
                <label className="import-check">
                  <input
                    type="checkbox"
                    checked={generateOperationalData}
                    onChange={(e) => setGenerateOperationalData(e.target.checked)}
                  />
                  Initialize starter guest stays & position staff across these new floors for AI dispatch
                </label>
              </div>
            </div>

            {generatedSetupSummary && (
              <div className="glass-card" style={{ padding: 14, borderColor: "#10b981" }} role="status">
                <strong>Hotel Setup Generated ({generatedSetupSummary.roomsCount} rooms/corridors published)</strong>
                <p style={{ margin: "6px 0" }}>
                  Guest Explorer Maps updated: <strong>{generatedSetupSummary.guestMapsUpdated || 0}</strong> ·
                  Live Staff Positioned: <strong>{generatedSetupSummary.staffPositioned || 0}</strong>
                </p>
                {generatedSetupSummary.stays?.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                    {generatedSetupSummary.stays.map((st) => (
                      <span key={st.accessCode} className="role-chip">
                        {st.roomName} (F{st.floor}) · {st.guestName} · Code: <strong>{st.accessCode}</strong>
                      </span>
                    ))}
                  </div>
                )}
                <div className="form-actions">
                  <Link className="btn-primary-sm" to={`/super-admin/digital-twin?roomId=${generatedSetupSummary.firstRoomId || ""}`}>
                    Inspect Live 3D Hotel Model
                  </Link>
                  <Link className="btn-ghost-sm" to={`/super-admin/hotel-builder?building=${buildingId}`}>
                    Refine in Hotel Builder
                  </Link>
                  <Link className="btn-ghost-sm" to="/admin/guests">
                    Front Desk & Guest Codes
                  </Link>
                </div>
              </div>
            )}

            <div className="filter-bar">
              {analyzedFloors.map((fl) => (
                <button
                  key={fl.floor}
                  type="button"
                  className={`editor-btn ${activeFloorResult.floor === fl.floor ? "editor-btn-primary" : ""}`}
                  onClick={() => {
                    setActiveFloorTab(fl.floor);
                    setShowOriginal(false);
                  }}
                >
                  Floor {fl.floor} ({fl.regions.length} detected
                  {fl.regions.some((r) => r.uncertain)
                    ? ` · ${fl.regions.filter((r) => r.uncertain).length} uncertain`
                    : ""}
                  )
                </button>
              ))}
            </div>

            {activeFloorResult.warnings?.map((w) => (
              <p key={w} role="status">
                {w}
              </p>
            ))}
            {activeFloorResult.regions.length ? (
              <div className="filter-bar" style={{ flexWrap: "wrap", gap: 10 }}>
                <b>
                  Floor {activeFloorResult.floor} ·{" "}
                  {activeFloorResult.regions.filter((r) => r.uncertain && r.included).length} to review
                </b>
                <label className="editor-floor-field">
                  First wall of {activeFloorResult.regions[0].name} (m)
                  <input
                    className="editor-floor-input"
                    type="number"
                    min="0.1"
                    step="any"
                    aria-label="Known wall length in metres"
                    value={activeFloorResult.knownWall ?? activeFloorResult.regions[0].walls[0].length}
                    onChange={(e) => calibrate(activeFloorResult.floor, e.target.value)}
                  />
                </label>
                <div className="unit-toggle" role="group" aria-label="Preview view">
                  <button
                    type="button"
                    className={`unit-btn ${previewMode === "2d" ? "is-active" : ""}`}
                    onClick={() => setPreviewMode("2d")}
                  >
                    2D Detection SVG
                  </button>
                  <button
                    type="button"
                    className={`unit-btn ${previewMode === "3d" ? "is-active" : ""}`}
                    onClick={() => setPreviewMode("3d")}
                  >
                    Live 3D Furnished Preview
                  </button>
                </div>
                <button
                  type="button"
                  className="editor-btn"
                  onClick={() => handleRefurnishFloor(activeFloorResult.floor)}
                >
                  Auto-Furnish & Tag Exterior Walls
                </button>
              </div>
            ) : (
              <p>No closed outlines detected. Use the manual floor editor.</p>
            )}

            <div className="import-review-split">
              <div style={{ minWidth: 0 }}>
                {previewMode === "3d" ? (
                  <Suspense fallback={<div className="room-3d-state">Loading 3D preview…</div>}>
                    <DetectedFloor3DPreview floorResult={activeFloorResult} />
                  </Suspense>
                ) : (
                  <div className="import-preview-wrap">
                    <svg
                      viewBox={`0 0 ${activeFloorResult.imageWidth} ${activeFloorResult.imageHeight}`}
                      className="import-preview-svg"
                    >
                      <image
                        href={activeFloorResult.imageDataUrl}
                        width={activeFloorResult.imageWidth}
                        height={activeFloorResult.imageHeight}
                        opacity={showOriginal || !activeFloorResult.regions.length ? 1 : 0.08}
                      />
                      {!showOriginal &&
                        activeFloorResult.regions
                          .filter((r) => r.included)
                          .map((reg) => {
                            const ppm = activeFloorResult.pixelsPerMeter;
                            const ptsStr = reg.points.map((p) => `${p.x * ppm},${p.y * ppm}`).join(" ");
                            const cx = (reg.points.reduce((s, p) => s + p.x, 0) / reg.points.length) * ppm;
                            const cy = (reg.points.reduce((s, p) => s + p.y, 0) / reg.points.length) * ppm;
                            const fill = reg.uncertain
                              ? "rgba(245, 158, 11, 0.28)"
                              : reg.kind === "corridor"
                                ? "rgba(100, 116, 139, 0.25)"
                                : "rgba(37, 99, 235, 0.22)";
                            const stroke = reg.uncertain
                              ? "#f59e0b"
                              : reg.kind === "corridor"
                                ? "#64748b"
                                : "#2563eb";
                            return (
                              <g key={reg.tempId}>
                                <polygon points={ptsStr} fill={fill} stroke={stroke} strokeWidth="4" />
                                {reg.walls.map((wall, i) => {
                                  if (wall.type !== "door" && wall.type !== "window" && wall.type !== "balcony side")
                                    return null;
                                  const a = reg.points[wall.fromIndex];
                                  const b = reg.points[wall.toIndex];
                                  const color = wall.type === "door" ? "#007659" : "#0284c7";
                                  return (
                                    <line
                                      key={i}
                                      stroke={color}
                                      strokeWidth={wall.type === "door" ? 9 : 6}
                                      strokeLinecap="round"
                                      x1={(a.x * 0.75 + b.x * 0.25) * ppm}
                                      y1={(a.y * 0.75 + b.y * 0.25) * ppm}
                                      x2={(a.x * 0.25 + b.x * 0.75) * ppm}
                                      y2={(a.y * 0.25 + b.y * 0.75) * ppm}
                                    />
                                  );
                                })}
                                {(reg.amenities || []).map((am, idx) => (
                                  <circle
                                    key={idx}
                                    cx={am.x * ppm}
                                    cy={am.y * ppm}
                                    r="6"
                                    fill={am.type === "bed" ? "#4f46e5" : "#0d9488"}
                                    opacity="0.75"
                                  >
                                    <title>{am.type}</title>
                                  </circle>
                                ))}
                                {reg === activeFloorResult.regions[0] && (
                                  <line
                                    stroke="#efa611"
                                    strokeWidth="7"
                                    x1={reg.points[0].x * ppm}
                                    y1={reg.points[0].y * ppm}
                                    x2={reg.points[1].x * ppm}
                                    y2={reg.points[1].y * ppm}
                                  />
                                )}
                                <text
                                  x={cx}
                                  y={cy}
                                  textAnchor="middle"
                                  fill="#0f172a"
                                  fontSize="21"
                                  fontWeight="bold"
                                >
                                  {reg.name}
                                </text>
                              </g>
                            );
                          })}
                    </svg>
                  </div>
                )}

                {activeFloorResult.regions.length > 0 && (
                  <div className="filter-bar" style={{ marginTop: 10 }}>
                    {previewMode === "2d" && (
                      <button
                        type="button"
                        className="editor-btn"
                        aria-pressed={showOriginal}
                        onClick={() => setShowOriginal(!showOriginal)}
                      >
                        {showOriginal ? "Show detection" : "Compare original"}
                      </button>
                    )}
                    <small>
                      Green = detected doorway · Blue = exterior window · Dots = auto-placed 3D interior fixtures.
                    </small>
                  </div>
                )}
              </div>

              <div className="import-regions-list" key={activeFloorResult.floor}>
                {activeFloorResult.regions.map((reg) => (
                  <div key={reg.tempId} className={`import-region-row ${reg.uncertain ? "is-uncertain" : ""}`}>
                    <div className="import-region-top">
                      <label className="import-check">
                        <input
                          type="checkbox"
                          checked={reg.included}
                          onChange={(e) =>
                            updateRegion(activeFloorResult.floor, reg.tempId, {
                              included: e.target.checked,
                            })
                          }
                        />
                        <strong>{reg.kind.toUpperCase()}</strong>
                      </label>
                      <small>
                        {reg.source}
                        {reg.source === "Local OCR" ? " · " + reg.confidence + "%" : ""} ·{" "}
                        {reg.areaSqM ? `${reg.areaSqM} m² · ` : ""}
                        {reg.points.length} corners · {reg.amenities?.length || 0} 3D fixtures
                      </small>
                      {reg.uncertain && (
                        <span className="sev-pill sev-medium">
                          Uncertain: {reg.uncertaintyReason || "Verify label"}
                        </span>
                      )}
                      {reg.uncertain && (
                        <button
                          type="button"
                          className="editor-btn"
                          onClick={() =>
                            updateRegion(activeFloorResult.floor, reg.tempId, {
                              uncertain: false,
                              uncertaintyReason: "",
                            })
                          }
                        >
                          Confirm OK
                        </button>
                      )}
                    </div>

                    <div className="form-fields-row">
                      <label className="form-field">
                        <span>Room Label</span>
                        <input
                          type="text"
                          value={reg.name}
                          onChange={(e) =>
                            updateRegion(activeFloorResult.floor, reg.tempId, {
                              name: e.target.value,
                              linkedRoomId: "",
                              uncertain: false,
                              uncertaintyReason: "",
                            })
                          }
                        />
                      </label>

                      <label className="form-field">
                        <span>Tier / Class</span>
                        <select
                          value={reg.roomType || (reg.kind === "corridor" ? "corridor" : "standard")}
                          onChange={(e) =>
                            updateRegion(activeFloorResult.floor, reg.tempId, {
                              roomType: e.target.value,
                              kind: e.target.value === "corridor" ? "corridor" : reg.kind,
                            })
                          }
                        >
                          <option value="standard">Standard Room</option>
                          <option value="deluxe">Deluxe Room</option>
                          <option value="suite">Suite / Penthouse</option>
                          <option value="common">Common Zone (Lobby/Dining/Lift)</option>
                          <option value="corridor">Corridor / Hallway</option>
                        </select>
                      </label>

                      <label className="form-field">
                        <span>Type</span>
                        <select
                          value={reg.kind}
                          onChange={(e) =>
                            updateRegion(activeFloorResult.floor, reg.tempId, {
                              kind: e.target.value,
                            })
                          }
                        >
                          <option value="room">Room</option>
                          <option value="corridor">Corridor</option>
                        </select>
                      </label>

                      <label className="form-field">
                        <span>Link to HMS Room</span>
                        <select
                          value={reg.linkedRoomId || ""}
                          onChange={(e) =>
                            updateRegion(activeFloorResult.floor, reg.tempId, {
                              linkedRoomId: e.target.value,
                            })
                          }
                        >
                          <option value="">Create new room</option>
                          {existingRooms
                            .filter((er) => er.floor === activeFloorResult.floor)
                            .map((er) => (
                              <option key={er._id} value={er._id}>
                                {er.name} (Floor {er.floor})
                              </option>
                            ))}
                        </select>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
