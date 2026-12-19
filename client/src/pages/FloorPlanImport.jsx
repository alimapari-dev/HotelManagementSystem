import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { AuthBar, NavLinks } from "../components/AuthBar.jsx";
import BuildingSelect from "../components/BuildingSelect.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useAuth } from "../utils/auth.jsx";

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
      const viewport = page.getViewport({ scale: Math.min(1.6, 3000 / Math.max(base.width, base.height)) });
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

export default function FloorPlanImport() {
  const navigate = useNavigate();
  const { canBuildStructure: isAdmin } = useAuth();
  const [showOriginal, setShowOriginal] = useState(false);
  const [allowCloud, setAllowCloud] = useState(false);
  const [useCloud, setCloud] = useState(false);
  const [loading, setLoading] = useState(false);
  const { showSuccess, showError } = useToast();

  const [buildingId, setBuildingId] = useState(
    () => new URLSearchParams(window.location.search).get("building") || "main",
  );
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
      .then(({ data }) => setAllowCloud(data.cloudLabelsAvailable && data.aiFloorplanEnabled))
      .catch(() => setAllowCloud(false));
    api
      .get("/api/rooms")
      .then(({ data }) => setExistingRooms(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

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
      formData.append("floors", JSON.stringify(floorsMeta));
      formData.append("pdfTextByIndex", JSON.stringify(pdfTextMeta));

      const { data } = await api.post("/api/floorplans/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 60000 + selected.length * 15000,
      });

      const floorsResult = Array.isArray(data.floors) ? data.floors : [];
      const enriched = floorsResult.map((fl) => ({
        ...fl,
        regions: fl.regions.map((reg) => ({ ...reg, included: true, linkedRoomId: "" })),
      }));
      setAnalyzedFloors(enriched);
      setShowOriginal(false);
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
              regions: fl.regions.map((reg) => (reg.tempId === tempId ? { ...reg, ...patch } : reg)),
            },
      ),
    );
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
          regions: fl.regions.map((r) => ({
            ...r,
            points: r.points.map((p) => ({ x: p.x * ratio, y: p.y * ratio })),
            walls: r.walls.map((w) => ({ ...w, length: w.length * ratio })),
          })),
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
          wallHeight: Number(reg.wallHeight) || 3,
          points: reg.points,
          walls: reg.walls,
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
    try {
      setCommitting(true);
      const { data } = await api.post("/api/floorplans/commit", { buildingId, rooms: roomsToSave });
      // Save background floor plan images locally for tracing in HotelMapEditor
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
        // Ignore session storage quota errors for very large images
      }

      showSuccess(`Saved ${data.rooms?.length || roomsToSave.length} structures to hotel map.`);
      navigate(
        openDestination === "/map-editor"
          ? "/super-admin/hotel-builder?building=" + buildingId
          : "/super-admin/map?roomId=" + data.rooms[0]._id,
      );
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not save imported layout."));
    } finally {
      setCommitting(false);
    }
  }

  const activeFloorResult = analyzedFloors.find((f) => f.floor === activeFloorTab) || analyzedFloors[0] || null;

  return (
    <div className="page-shell">
      <div className="page-container">
        <header className="page-header">
          <div>
            <h1>Automatic Floor Plan Import</h1>
            <p className="page-subtitle">
              Upload PDF, PNG, or JPG plans, assign floors, review detected walls/rooms/corridors, and generate
              the 2D & 3D hotel map.
            </p>
          </div>
          <div className="header-actions">
            <NavLinks dark />
            <AuthBar />
          </div>
        </header>

        {!isAdmin && (
          <div className="editor-error-banner" role="alert">
            Admin sign-in is required to import floor plans. <Link to="/login">Sign in</Link>
          </div>
        )}

        <fieldset
          className="panel-card form-grid"
          disabled={loading || analyzing || committing}
          style={{ minWidth: 0 }}
        >
          <div className="login-header">
            <h2>1. Upload Floor Plans & Assign Floors</h2>
            <BuildingSelect
              value={buildingId}
              disabled={analyzing || committing}
              onChange={(id) => {
                setBuildingId(id);
                setAnalyzedFloors([]);
              }}
            />
            <button type="button" className="editor-btn editor-btn-active" onClick={handleLoadSample}>
              Load 2-Floor Sample Plan
            </button>
          </div>

          {allowCloud ? (
            <label className="import-check">
              <input type="checkbox" checked={useCloud} onChange={(e) => setCloud(e.target.checked)} /> Send the
              selected plans to Google Gemini for optional label suggestions
            </label>
          ) : (
            <small>Local wall detection and text recognition · Plans stay on this server</small>
          )}
          <div className="form-actions">
            <label className="status-nav-link" style={{ display: "inline-block" }}>
              Choose PDF / PNG / JPG
              <input
                type="file"
                accept=".pdf,image/png,image/jpeg"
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
              {analyzing ? "Detecting Walls & OCR…" : "Analyze & Detect Layout"}
            </button>
            {pages.length > 0 && (
              <button
                type="button"
                className="editor-btn editor-btn-danger"
                onClick={() => {
                  setPages([]);
                  setAnalyzedFloors([]);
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
            <div className="login-header">
              <h2>2. Review detected rooms and corridors</h2>
              <div className="form-actions">
                <button
                  type="button"
                  className="editor-btn editor-btn-primary"
                  disabled={!isAdmin || committing}
                  onClick={() => handleCommitToHotelMap("/map-editor")}
                >
                  {committing ? "Saving…" : "Generate & Open 2D Map Editor"}
                </button>
                <button
                  type="button"
                  className="editor-btn editor-btn-save"
                  disabled={!isAdmin || committing}
                  onClick={() => handleCommitToHotelMap("/room-3d")}
                >
                  Generate & Open 3D Map
                </button>
              </div>
            </div>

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
              <div className="filter-bar">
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
                <small>
                  {activeFloorResult.knownWall
                    ? "Scale adjusted for the entire floor"
                    : "Estimated scale · Set the gold wall to its measured length"}
                </small>
              </div>
            ) : (
              <p>No closed outlines detected. Use the manual floor editor.</p>
            )}
            <div className="import-review-split">
              <div style={{ minWidth: 0 }}>
                <div className="import-preview-wrap">
                  <svg
                    viewBox={`0 0 ${activeFloorResult.imageWidth} ${activeFloorResult.imageHeight}`}
                    className="import-preview-svg"
                  >
                    <image
                      href={activeFloorResult.imageDataUrl}
                      width={activeFloorResult.imageWidth}
                      height={activeFloorResult.imageHeight}
                      opacity={showOriginal || !activeFloorResult.regions.length ? 1 : 0.055}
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
                                if (wall.type !== "door") return null;
                                const a = reg.points[wall.fromIndex],
                                  b = reg.points[wall.toIndex];
                                return (
                                  <line
                                    key={i}
                                    stroke="#007659"
                                    strokeWidth="9"
                                    strokeLinecap="round"
                                    x1={(a.x * 0.6 + b.x * 0.4) * ppm}
                                    y1={(a.y * 0.6 + b.y * 0.4) * ppm}
                                    x2={(a.x * 0.4 + b.x * 0.6) * ppm}
                                    y2={(a.y * 0.4 + b.y * 0.6) * ppm}
                                  />
                                );
                              })}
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
                {activeFloorResult.regions.length > 0 && (
                  <div className="filter-bar" style={{ marginTop: 10 }}>
                    <button
                      type="button"
                      className="editor-btn"
                      aria-pressed={showOriginal}
                      onClick={() => setShowOriginal(!showOriginal)}
                    >
                      {showOriginal ? "Show detection" : "Compare original"}
                    </button>
                    {!showOriginal && (
                      <small>Green marks walls with a possible door. Verify openings in the editor.</small>
                    )}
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
                        {reg.source === "Local OCR" ? " · " + reg.confidence + "%" : ""} · {reg.points.length}{" "}
                        corners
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
