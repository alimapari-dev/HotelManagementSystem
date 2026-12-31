import { useVisibleClock } from "../utils/useVisibleClock.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BellRing, ClipboardList, Inbox, MapPin, UserCheck } from "lucide-react";
import WorkspaceMetrics from "../components/WorkspaceMetrics.jsx";
import PortalLayout from "../components/PortalLayout.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useAuth } from "../utils/auth.jsx";
import { slaText } from "../utils/operationsTime.js";
import { servesTicketTeam, ticketAction } from "../utils/ticketWorkflow.js";
import { ticketLabels } from "../components/guest/serviceAdapter.js";
import { useRoomSocket } from "../utils/useRoomSocket.js";
import { useOperationsBase } from "../utils/useOperationsBase.js";
import {
  formatBuildingName,
  formatLocationSource,
  formatPriority,
  formatReasonCodes,
} from "../utils/displayLabels.js";

function playAssignmentChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(784, ctx.currentTime);
    osc.frequency.setValueAtTime(1046, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Ignore autoplay restriction errors in background/headless contexts.
  }
}

const departmentLabel = value => ({ it: "IT", frontdesk: "Front desk", electrician: "Electrical", plumber: "Plumbing", all: "All departments" })[value] || (value && value.charAt(0).toUpperCase() + value.slice(1));

const DEPARTMENTS = [
  "all",
  "management",
  "housekeeping",
  "maintenance",
  "electrician",
  "plumber",
  "it",
  "frontdesk",
  "kitchen",
];

export default function AdminStaff({ portal = "admin" }) {
  const base = useOperationsBase();
  const { isAdmin, user } = useAuth();
  const { showSuccess, showError } = useToast();
  const [staff, setStaff] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [deptFilter, setDeptFilter] = useState("all");
  const [progress, setProgress] = useState({});
  const now = useVisibleClock(tasks.some(t => !t.resolvedAt));
  const alertText = ticket => [ticket.location?.name, ticket.issue, ticket.priority || ticket.severity,
    slaText(ticket, Date.now())].join(" · ");
  const [resolution, setResolution] = useState({});
  const [busy, setBusy] = useState("");
  const [queue, setQueue] = useState("all");
  const [livePositions, setLivePositions] = useState({});
  const [assignees, setAssignees] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const autoFocusedRef = useRef(false);

  const focusRoomIn3D = useCallback((roomId) => {
    if (!roomId) return;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set("roomId", String(roomId));
      return next;
    }, { replace: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [setSearchParams]);

  const loadStaffAndTasks = useCallback(async () => {
    try {
      const reqs = [api.get("/api/issues?activeOnly=true&view=dispatch")];
      if (isAdmin) {
        reqs.push(api.get("/api/admin/staff"));
        reqs.push(api.get("/api/issues/assignees").catch(() => ({ data: [] })));
      } else {
        reqs.push(api.get("/api/auth/me").catch(() => null));
      }
      const [issueRes, secondRes, thirdRes] = await Promise.all(reqs);
      setTasks(issueRes.data || []);
      if (isAdmin && secondRes) {
        setStaff(secondRes.data || []);
        setAssignees(thirdRes?.data || []);
      } else if (secondRes?.data?.user?.currentLocation) {
        setLivePositions((prev) => ({ ...prev, [user.id]: secondRes.data.user.currentLocation }));
      }
    } catch (err) {
      showError(getApiErrorMessage(err, "Failed to load staff operations."));
    }
  }, [isAdmin, showError, user?.id]);

  useEffect(() => {
    loadStaffAndTasks();
  }, [loadStaffAndTasks]);

  const { isReconnecting } = useRoomSocket({
    onIssueCreated: ticket => {
      const assignedId = ticket.assignedTo?._id || ticket.assignedTo;
      if (assignedId === user.id) {
        playAssignmentChime();
        showSuccess(`New task assigned in ${ticket.location?.name || ticket.room?.name || "Room"} · ${alertText(ticket)}`);
        const rId = ticket.room?._id || ticket.room;
        if (rId && !isAdmin) focusRoomIn3D(rId);
      }
      loadStaffAndTasks();
    },
    onIssueEscalated: ({message}) => showError(message),
    onUnassigned: ({message}) => showError(message),
    onDueSoon: ticket => showError("Due soon · " + alertText(ticket)),
    onIssueUpdated: ticket => {
      const assignedId = ticket.assignedTo?._id || ticket.assignedTo;
      if (ticket.status === "assigned" && !ticket.assignmentAcceptedAt &&
          assignedId === user.id &&
          !tasks.some(t => t._id === ticket._id && t.assignedAt === ticket.assignedAt)) {
        playAssignmentChime();
        showSuccess(`Assigned to you: Visit ${ticket.location?.name || ticket.room?.name || "Room"} · ${alertText(ticket)}`);
        const rId = ticket.room?._id || ticket.room;
        if (rId && !isAdmin) focusRoomIn3D(rId);
      }
      loadStaffAndTasks();
    },
    onIssueQueueChanged: loadStaffAndTasks,
    onStaffChanged: loadStaffAndTasks,
    onStaffLocationChanged: (payload) => {
      if (Array.isArray(payload?.staff)) {
        setLivePositions((prev) => {
          const next = { ...prev };
          for (const member of payload.staff) {
            if (member._id && member.currentLocation) next[member._id] = member.currentLocation;
          }
          return next;
        });
      } else if (payload?.userId && payload?.location) {
        setLivePositions((prev) => ({ ...prev, [payload.userId]: payload.location }));
      }
    },
    onReconnect: loadStaffAndTasks,
  });

  const filteredStaff = useMemo(() => {
    if (deptFilter === "all") return staff;
    return staff.filter((s) => s.department === deptFilter);
  }, [staff, deptFilter]);

  const staffView = !isAdmin;
  const mine = tasks.filter(ticket => (ticket.assignedTo?._id || ticket.assignedTo) === user.id);
  const available = tasks.filter(ticket => !ticket.assignedTo && servesTicketTeam(user, ticket.assignedTeam));
  const myTeamTasks = ({ mine, available })[queue] || tasks;
  const activeVisitTask = mine.find((t) => !t.assignmentAcceptedAt) || mine[0] || null;

  useEffect(() => {
    if (!staffView || autoFocusedRef.current || searchParams.get("roomId")) return;
    const targetRoomId = activeVisitTask?.room?._id || activeVisitTask?.room;
    if (targetRoomId) {
      autoFocusedRef.current = true;
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set("roomId", String(targetRoomId));
        return next;
      }, { replace: true });
    }
  }, [staffView, activeVisitTask, searchParams, setSearchParams]);

  async function updateAvailability(member, availability) {
    try {
      await api.patch(`/api/admin/staff/${member._id}/availability`, { availability, version: member.__v });
      showSuccess("Staff availability updated.");
      loadStaffAndTasks();
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update staff availability."));
    }
  }

  async function updateTaskStatus(ticket, status) {
    try {
      setBusy(ticket._id);
      await api.patch("/api/issues/" + ticket._id + "/status", {
        status, note: progress[ticket._id]?.trim() || undefined, expectedStatus: ticket.status, version: ticket.__v,
        ...(status === "resolved" && (ticket.stay || ticket.isGuestReport) ? { guestResolution: resolution[ticket._id] || "" } : {}),
      });
      setProgress(prev => ({ ...prev, [ticket._id]: "" }));
      showSuccess(status === "accepted" ? "Task accepted." : "Task updated.");
      loadStaffAndTasks();
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update task."));
      loadStaffAndTasks();
    } finally {
      setBusy("");
    }
  }

  async function rejectTask(ticket) {
    const reason = window.prompt("Reason for rejecting this assignment?", "Currently busy");
    if (reason === null) return;
    try {
      setBusy(ticket._id);
      const { data } = await api.post("/api/ai/issues/" + ticket._id + "/reject", { reason });
      showSuccess(
        data?.reassignedTo
          ? `Rejected & reassigned to ${data.reassignedTo.name}.`
          : "Rejected. Supervisor alerted for manual assignment.",
      );
      loadStaffAndTasks();
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not reject assignment."));
    } finally {
      setBusy("");
    }
  }

  async function manualAssignTask(ticket, assignedTo) {
    try {
      setBusy(ticket._id);
      await api.patch("/api/issues/" + ticket._id, {
        assignedTo: assignedTo || null,
        version: ticket.__v,
      });
      showSuccess(assignedTo ? "Staff assignment updated." : "Task returned to team queue.");
      loadStaffAndTasks();
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update staff assignment."));
      loadStaffAndTasks();
    } finally {
      setBusy("");
    }
  }

  async function aiAssignTask(ticket) {
    try {
      setBusy(ticket._id);
      const { data } = await api.post("/api/ai/issues/" + ticket._id + "/ai-assign", { useAi: true }, { timeout: 120000 });
      showSuccess(
        data?.selected
          ? `${data.selected.name} has been assigned${data.decision?.reasonCodes?.length ? ` (${formatReasonCodes(data.decision.reasonCodes)})` : ""}`
          : "No eligible staff available.",
      );
      loadStaffAndTasks();
    } catch (err) {
      showError(getApiErrorMessage(err, "AI assignment failed."));
    } finally {
      setBusy("");
    }
  }

  return (
    <PortalLayout
      panel={portal}
      title={staffView ? "Task board" : portal === "admin" ? "Staff" : "Staff Management & Team Tasks"}
      subtitle={portal !== "admin" && "Workforce directory, workload balance, and live team assignments"}
      reconnecting={isReconnecting}
    >
      {staffView && <WorkspaceMetrics label="Filter tasks" selected={queue} onSelect={setQueue} items={[
        { key: "all", label: "Open tasks", value: tasks.length, Icon: ClipboardList },
        { key: "mine", label: "Assigned to me", value: mine.length, Icon: UserCheck },
        { key: "available", label: "Available to claim", value: available.length, Icon: Inbox },
      ]} />}
      {staffView && activeVisitTask && (() => {
        const visitRoomId = activeVisitTask.room?._id || activeVisitTask.room;
        const visitRoomName = activeVisitTask.location?.name || activeVisitTask.room?.name || "Assigned Room";
        const visitFloor = activeVisitTask.location?.floor ?? activeVisitTask.room?.floor;
        const quickAction = ticketAction(activeVisitTask, user, isAdmin);
        const overdue = activeVisitTask.slaDueAt && now >= Date.parse(activeVisitTask.slaDueAt);
        return (
          <section
            className="glass-card"
            role="status"
            style={{
              marginBottom: "16px",
              padding: "14px 18px",
              borderLeft: overdue ? "4px solid #ef4444" : "4px solid var(--accent, #10b981)",
            }}
          >
            <div className="card-header-row" style={{ gap: 10, flexWrap: "wrap" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <BellRing size={18} />
                <strong>
                  {!activeVisitTask.assignmentAcceptedAt ? "New Dispatch Assignment" : "Current Visit Destination"} ·{" "}
                  {visitRoomName}
                  {visitFloor != null ? ` (Floor ${visitFloor})` : ""}
                </strong>
              </div>
              <span className={`pill ${overdue ? "pill-critical" : "pill-assigned"}`}>
                {slaText(activeVisitTask, now)}
              </span>
            </div>
            <p style={{ margin: "6px 0" }}>
              <strong>{activeVisitTask.issue}</strong> ({activeVisitTask.category}) · Priority:{" "}
              {formatPriority(activeVisitTask.priority || activeVisitTask.severity)}
              {activeVisitTask.assignmentDecision?.estimatedTravelTimeSec != null &&
                ` · Est. Walk: ~${Math.max(1, Math.round(activeVisitTask.assignmentDecision.estimatedTravelTimeSec / 60))} min`}
            </p>
            {activeVisitTask.note && <small className="block-muted">{activeVisitTask.note}</small>}
            <div className="row-actions" style={{ marginTop: 10 }}>
              {visitRoomId && (
                <button
                  type="button"
                  className="btn-ghost-sm"
                  onClick={() => focusRoomIn3D(visitRoomId)}
                >
                  <MapPin size={14} /> Show {visitRoomName} on 3D Model
                </button>
              )}
              {visitRoomId && (
                <Link className="btn-ghost-sm" to={`${base}/map?roomId=${visitRoomId}`}>
                  Open Full 3D Map
                </Link>
              )}
              {quickAction && quickAction[0] !== "resolved" && (
                <button
                  type="button"
                  className="btn-primary-sm"
                  disabled={Boolean(busy)}
                  onClick={() => updateTaskStatus(activeVisitTask, quickAction[0])}
                >
                  {quickAction[1]}
                </button>
              )}
              {["assigned", "accepted"].includes(activeVisitTask.status) && (
                <button
                  type="button"
                  className="btn-ghost-sm"
                  disabled={Boolean(busy)}
                  onClick={() => rejectTask(activeVisitTask)}
                >
                  Reject
                </button>
              )}
            </div>
          </section>
        );
      })()}
      {staffView && (livePositions[user.id] || user.currentLocation) && (() => {
        const loc = livePositions[user.id] || user.currentLocation;
        return (
          <section className="glass-card" style={{ marginBottom: "16px", padding: "12px 16px" }}>
            <div className="card-header-row">
              <strong>Live Location · {formatLocationSource(loc.source)}</strong>
              <span className="role-chip">
                {formatBuildingName(loc.buildingId)} · Floor {loc.floor} · {loc.zone || "Main Corridor"}
              </span>
            </div>
            <small className="muted-text">
              Active Wing: {formatBuildingName(loc.buildingId)} · Updated{" "}
              {loc.updatedAt ? new Date(loc.updatedAt).toLocaleTimeString() : "just now"}
            </small>
          </section>
        );
      })()}
      {isAdmin && (
        <section className="glass-card" style={{ marginBottom: "20px" }}>
          <div className="card-header-row">
            <h3>Directory <span className="count-badge">{filteredStaff.length}</span></h3>
            <select
              aria-label="Department"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              {DEPARTMENTS.filter(d => d !== "management" || staff.some(member => member.department === d)).map((d) => (
                <option key={d} value={d}>
                  {departmentLabel(d)}
                </option>
              ))}
            </select>
          </div>

          <div className="staff-grid">
            {filteredStaff.map((member) => {
              const loc = livePositions[member._id] || member.currentLocation;
              return (
              <div key={member._id} className="staff-card">
                <div className="card-header-row">
                  <strong>{member.name}</strong>
                  <span className="role-chip">{departmentLabel(member.department)}</span>
                </div>
                <small className="muted-text">{member.email}</small>
                {loc && (
                  <small className="muted-text" style={{ display: "block", marginTop: 4 }}>
                    📍 {formatBuildingName(loc.buildingId)} · Floor {loc.floor} · {loc.zone || "Corridor"}
                  </small>
                )}
                {member.skills?.length > 0 && (
                  <small className="muted-text" style={{ display: "block" }}>
                    Specialties: {member.skills.map((s) => s.replaceAll("_", " ")).join(", ")}
                  </small>
                )}
                <div className="staff-metrics">
                  <span>Active: <strong>{member.activeAssignments}</strong></span>
                  <span>Resolved: <strong>{member.resolvedTickets}</strong></span>
                </div>
                <label className="inline-select">
                  <span>Availability</span>
                  <select
                    value={member.availability || "available"}
                    onChange={(e) => updateAvailability(member, e.target.value)}
                  >
                    <option value="available">Available</option>
                    <option value="busy">Busy</option>
                    <option value="off_duty">Off Duty</option>
                  </select>
                </label>
              </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="glass-card">
        <div className="card-header-row">
          <h3>{queue === "mine" ? "My assignments" : queue === "available" ? "Available tasks" : "Team tasks"}</h3>
          <span className="count-badge">{myTeamTasks.length} open</span>
        </div>

        {myTeamTasks.length === 0 ? (
          <p className="empty-state">{queue === "mine" ? "You have no open assignments." : queue === "available" ? "No tasks available to claim." : "No open tasks in queue."}</p>
        ) : (
          <div className="card-stack">
            {myTeamTasks.map((ticket) => {
              const next = ticketAction(ticket, user, isAdmin);
              return (
                <div key={ticket._id} className="clean-list-item">
                  <div>
                    <strong>{ticket.location?.name || ticket.room?.name || "Room"} · {ticket.issue}</strong>
                    <small className="block-muted">
                      {ticket.ticketCode} · {ticket.status === "assigned" && ticket.assignmentAcceptedAt ? "Accepted" : ticketLabels[ticket.status]} · {departmentLabel(ticket.assignedTeam)} · {ticket.assignedTo?.name || ticket.assignedToName || "Unassigned"}
                    </small>
                    <small className="block-muted">{ticket.priority || ticket.severity} · {ticket.slaTargetMinutes} min target · {slaText(ticket, now)}</small>
                    {ticket.assignmentDecision?.estimatedTravelTimeSec != null && (
                      <small className="block-muted">
                        Smart Dispatch · ~{Math.max(1, Math.round(ticket.assignmentDecision.estimatedTravelTimeSec / 60))} min walk
                        {ticket.assignmentDecision.reasonCodes?.length ? ` (${formatReasonCodes(ticket.assignmentDecision.reasonCodes)})` : ""}
                      </small>
                    )}
                    {ticket.note && <p>{ticket.note}</p>}
                    {ticket.imageUrl && /^data:image\/(webp|jpeg|png);base64,/.test(ticket.imageUrl) &&
                      <a href={ticket.imageUrl} download="ticket-photo">Download photo</a>}
                  </div>
                  <div className="row-actions">
                    {(ticket.room?._id || ticket.room) && (
                      <button
                        type="button"
                        className="btn-ghost-sm"
                        onClick={() => focusRoomIn3D(ticket.room?._id || ticket.room)}
                      >
                        <MapPin size={14} /> 3D Room
                      </button>
                    )}
                    {isAdmin && ticket.status !== "resolved" && (
                      <>
                        <select
                          aria-label={"Assign " + (ticket.ticketCode || ticket.issue)}
                          disabled={Boolean(busy)}
                          value={ticket.assignedTo?._id || ticket.assignedTo || ""}
                          onChange={(e) => manualAssignTask(ticket, e.target.value)}
                        >
                          <option value="">{ticket.assignedTo ? "Unassign" : "Manual assign…"}</option>
                          {assignees
                            .filter((person) => servesTicketTeam(person, ticket.assignedTeam))
                            .map((person) => (
                              <option key={person._id} value={person._id}>
                                {person.name} · {person.activeAssignments} active
                              </option>
                            ))}
                        </select>
                        <button
                          type="button"
                          className="btn-ghost-sm"
                          disabled={Boolean(busy)}
                          onClick={() => aiAssignTask(ticket)}
                        >
                          AI Assign
                        </button>
                      </>
                    )}
                    {portal === "admin" && (isAdmin || user.role === "frontdesk") && <Link className="btn-ghost-sm"
                      to={base + "/tickets?ticket=" + ticket._id}>{ticket.assignedTo ? "Details" : "Inspect"}</Link>}
                    {next && <>
                    <label>Internal progress note
                      <textarea rows={2} maxLength={500} value={progress[ticket._id] || ""}
                        onChange={e => setProgress(prev => ({ ...prev, [ticket._id]: e.target.value }))} />
                    </label>
                    {next[0] === "resolved" && (ticket.stay || ticket.isGuestReport) && <label>
                      Guest-visible resolution
                      <textarea maxLength={2000} value={resolution[ticket._id] || ""} onChange={(event) =>
                        setResolution((previous) => ({ ...previous, [ticket._id]: event.target.value }))} />
                    </label>}
                    <button type="button" className="btn-primary-sm" disabled={Boolean(busy)}
                      onClick={() => updateTaskStatus(ticket, next[0])}>{next[1]}</button>
                    {(ticket.assignedTo?._id || ticket.assignedTo) === user.id &&
                      ["assigned", "accepted"].includes(ticket.status) && (
                        <button type="button" className="btn-ghost-sm" disabled={Boolean(busy)}
                          onClick={() => rejectTask(ticket)}>Reject</button>
                      )}
                    </>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </PortalLayout>
  );
}
