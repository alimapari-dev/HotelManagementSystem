import { useVisibleClock } from "../utils/useVisibleClock.js";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AuthBar, NavLinks, ReconnectingBanner } from "../components/AuthBar.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useAuth } from "../utils/auth.jsx";
import { useBuildingNames } from "../utils/useBuildingNames.js";
import { formatDepartment, formatReasonCodes, formatStatus } from "../utils/displayLabels.js";
import { servesTicketTeam } from "../utils/ticketWorkflow.js";
import { useRoomSocket } from "../utils/useRoomSocket.js";

function formatDuration(ms) {
  if (ms === null || ms === undefined || Number.isNaN(ms)) return "—";
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return hrs > 0 ? `${hrs}h ${pad(mins)}m ${pad(secs)}s` : `${pad(mins)}m ${pad(secs)}s`;
}

function ComplaintInbox({ complaints, refresh }) {
  const [drafts, setDrafts] = useState({});
  const [busy, setBusy] = useState(false);
  const { showError } = useToast();
  async function respond(item, status) {
    setBusy(true);
    try {
      await api.patch("/api/super-admin/complaints/" + item._id,
        { status, version: item.__v, response: drafts[item._id] });
    } catch (err) { showError(getApiErrorMessage(err, "Could not update complaint.")); }
    finally { await refresh({ silent: true }); setBusy(false); }
  }
  const pending = complaints.filter(item => item.status !== "answered");
  return <section className="panel-card form-grid">
    <h2>Private complaints · {pending.length} waiting</h2>
    {!complaints.length && <p>Guests can contact you privately from their requests.</p>}
    {complaints.map(item => <details key={item._id} open={item.status !== "answered"}>
      <summary>{item.issue?.ticketCode} · {item.stay?.guestName} · {item.status} · {new Date(item.createdAt).toLocaleString()}</summary>
      {item.issue && <Link to={"/super-admin/tickets?ticket=" + item.issue._id}>
        Review original ticket · {item.issue.issue} · {item.issue.status}
      </Link>}
      <p style={{overflowWrap: "anywhere"}}>{item.message}</p>
      {item.status === "answered" ? <p>Your reply · {item.response}</p> : <>
        <label className="form-field">Private reply to guest
          <textarea rows={3} maxLength={2000} value={drafts[item._id] || ""}
            onChange={e => setDrafts({ ...drafts, [item._id]: e.target.value })}/>
        </label>
        <div className="row-actions">
          {item.status === "submitted" && <button className="btn-ghost-sm" disabled={busy}
            onClick={() => respond(item, "acknowledged")}>Acknowledge</button>}
          <button className="btn-primary-sm" disabled={busy || !drafts[item._id]?.trim()}
            onClick={() => respond(item, "answered")}>Send reply</button>
        </div>
      </>}
    </details>)}
  </section>;
}

export default function SuperAdmin() {
  const { isAdmin } = useAuth();
  const { prefix } = useBuildingNames();
  const { showSuccess, showError } = useToast();

  const [complaints, setComplaints] = useState([]);
  const [issues, setIssues] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [assignees, setAssignees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const nowMs = useVisibleClock(issues.some(t => !t.resolvedAt));
  const [resolvingId, setResolvingId] = useState(null);
  const [assignBusyId, setAssignBusyId] = useState(null);

  const [floorFilter, setFloorFilter] = useState("");
  const [roomFilter, setRoomFilter] = useState("");
  const [topicFilter, setTopicFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sourceFilter, setSourceFilter] = useState("");
  const [slaFilter, setSlaFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const loadTickets = useCallback(
    async ({ silent = false } = {}) => {
      try {
        if (!silent) setLoading(true);
        setError("");
        const [issuesRes, roomsRes, complaintsRes, assigneesRes] = await Promise.all([
          api.get("/api/issues"),
          api.get("/api/rooms"),
          api.get("/api/super-admin/complaints"),
          api.get("/api/issues/assignees").catch(() => ({ data: [] })),
        ]);
        setComplaints(complaintsRes.data);
        setIssues(Array.isArray(issuesRes.data) ? issuesRes.data : []);
        setRooms(Array.isArray(roomsRes.data) ? roomsRes.data : []);
        setAssignees(Array.isArray(assigneesRes.data) ? assigneesRes.data : []);
      } catch (err) {
        const msg = getApiErrorMessage(err, "Could not load Super Admin tickets.");
        setError(msg);
        if (silent) showError(msg);
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [showError],
  );

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const { isReconnecting } = useRoomSocket({
    onComplaintChanged: () => loadTickets({ silent: true }),
    onUnassigned: ({message}) => showError(message),
    onDueSoon: ticket => showError(ticket.location?.name + " · " + ticket.issue + " is due soon"),
    onIssueCreated: () => loadTickets({ silent: true }),
    onIssueUpdated: () => loadTickets({ silent: true }),
    onIssueQueueChanged: () => loadTickets({ silent: true }),
    onStaffChanged: () => loadTickets({ silent: true }),
    onIssueEscalated: ({ message }) => {
      showError(message || "A ticket was escalated!");
      loadTickets({ silent: true });
    },
    onReconnect: async () => {
      await loadTickets({ silent: true });
      showSuccess("Reconnected. Ticket log synced.");
    },
  });

  async function handleResolve(issueId) {
    try {
      setResolvingId(issueId);
      const { data } = await api.patch(`/api/issues/${issueId}/status`, {
        status: "resolved",
      });
      setIssues((prev) =>
        prev.map((item) => (item._id === issueId ? data : item)),
      );
      showSuccess("Ticket marked resolved.");
    } catch (err) {
      showError(getApiErrorMessage(err, "Failed to resolve ticket."));
    } finally {
      setResolvingId(null);
    }
  }

  async function handleManualAssign(ticket, assignedTo) {
    try {
      setAssignBusyId(ticket._id);
      const { data } = await api.patch(`/api/issues/${ticket._id}`, {
        assignedTo: assignedTo || null,
        version: ticket.__v,
      });
      setIssues((prev) => prev.map((item) => (item._id === ticket._id ? data : item)));
      showSuccess(assignedTo ? `Assigned to ${data.assignedToName || "staff"}.` : "Ticket unassigned.");
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update assignment."));
      loadTickets({ silent: true });
    } finally {
      setAssignBusyId(null);
    }
  }

  async function handleAiAssign(ticket) {
    try {
      setAssignBusyId(ticket._id);
      const { data } = await api.post(`/api/ai/issues/${ticket._id}/ai-assign`, { useAi: true }, { timeout: 120000 });
      if (data?.issue) {
        setIssues((prev) => prev.map((item) => (item._id === ticket._id ? data.issue : item)));
      }
      showSuccess(
        data?.selected
          ? `${data.selected.name} has been assigned${data.decision?.reasonCodes?.length ? ` (${formatReasonCodes(data.decision.reasonCodes)})` : ""}`
          : "No eligible staff available.",
      );
    } catch (err) {
      showError(getApiErrorMessage(err, "AI assignment failed."));
    } finally {
      setAssignBusyId(null);
    }
  }

  const floors = useMemo(() => {
    const set = new Set(rooms.map((r) => Number(r.floor) || 1));
    return Array.from(set).sort((a, b) => a - b);
  }, [rooms]);

  const topics = useMemo(() => {
    const set = new Set(issues.map((i) => i.issue).filter(Boolean));
    return Array.from(set).sort();
  }, [issues]);

  const filteredIssues = useMemo(() => {
    return issues.filter((item) => {
      const roomObj = item.room;
      if (floorFilter !== "" && Number(item.location?.floor ?? roomObj?.floor) !== Number(floorFilter)) {
        return false;
      }
      if (roomFilter && String(roomObj?._id || item.room) !== roomFilter) {
        return false;
      }
      if (topicFilter && item.issue !== topicFilter) {
        return false;
      }
      if (statusFilter && item.status !== statusFilter) {
        return false;
      }
      if (sourceFilter && (item.source || "text") !== sourceFilter) {
        return false;
      }
      if (slaFilter) {
        const dueMs = item.slaDueAt ? Date.parse(item.slaDueAt) : (Date.parse(item.startedAt || item.createdAt) + (item.slaTargetMinutes || 30) * 60000);
        const endMs = item.status === "resolved" && item.resolvedAt ? Date.parse(item.resolvedAt) : nowMs;
        const breached = endMs > dueMs;
        if (slaFilter === "overdue" && !breached) return false;
        if (slaFilter === "on_time" && breached) return false;
      }
      if (dateFilter) {
        const startIso = new Date(item.startedAt || item.createdAt)
          .toISOString()
          .slice(0, 10);
        if (startIso !== dateFilter) return false;
      }
      return true;
    });
  }, [issues, floorFilter, roomFilter, topicFilter, statusFilter, sourceFilter, slaFilter, dateFilter, nowMs]);

  const activeCount = filteredIssues.filter((i) => i.status !== "resolved").length;
  const resolvedTickets = filteredIssues.filter((i) => i.status === "resolved");
  const avgResolutionMs =
    resolvedTickets.length > 0
      ? resolvedTickets.reduce((sum, i) => {
          const dur =
            i.resolutionDurationMs ??
            Math.max(
              0,
              new Date(i.resolvedAt).getTime() -
                new Date(i.startedAt || i.createdAt).getTime(),
            );
          return sum + dur;
        }, 0) / resolvedTickets.length
      : null;

  return (
    <div className="page-shell">
      <ReconnectingBanner isReconnecting={isReconnecting} />

      <div className="page-container">
        <header className="page-header">
          <div>
            <h1>Super Admin — Ticket & SLA Log</h1>
            <p className="page-subtitle">
              Track active elapsed timers, completed resolution durations, and filter across floors, rooms, topics, statuses, and dates.
            </p>
          </div>
          <div className="header-actions">
            <NavLinks dark />
            <AuthBar />
          </div>
        </header>

        {!isAdmin && (
          <div className="editor-error-banner" role="alert">
            Owner / Admin sign-in recommended to manage tickets.{" "}
            <Link to="/login">Sign in</Link>
          </div>
        )}

        <ComplaintInbox complaints={complaints} refresh={loadTickets} />
        <section className="metric-grid">
          <div className="metric-card">
            <span className="metric-label">Filtered Tickets</span>
            <strong className="metric-value">{filteredIssues.length}</strong>
          </div>
          <div className="metric-card" style={{ borderTopColor: "#ef4444" }}>
            <span className="metric-label">Active (Timing Live)</span>
            <strong className="metric-value">{activeCount}</strong>
          </div>
          <div className="metric-card" style={{ borderTopColor: "#22c55e" }}>
            <span className="metric-label">Completed / Retained</span>
            <strong className="metric-value">{resolvedTickets.length}</strong>
          </div>
          <div className="metric-card" style={{ borderTopColor: "#3b82f6" }}>
            <span className="metric-label">Avg Resolution Duration</span>
            <strong className="metric-value">
              {avgResolutionMs !== null ? formatDuration(avgResolutionMs) : "—"}
            </strong>
          </div>
        </section>

        <section className="panel-card form-grid">
          <div className="login-header">
            <h2>Filters</h2>
            <button
              type="button"
              className="editor-btn"
              onClick={() => {
                setFloorFilter("");
                setRoomFilter("");
                setTopicFilter("");
                setStatusFilter("");
                setSourceFilter("");
                setSlaFilter("");
                setDateFilter("");
              }}
            >
              Clear Filters
            </button>
          </div>

          <div className="form-fields-row">
            <label className="form-field">
              <span>Floor</span>
              <select
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
              >
                <option value="">All Floors</option>
                {floors.map((fl) => (
                  <option key={fl} value={fl}>
                    Floor {fl}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Room</span>
              <select
                value={roomFilter}
                onChange={(e) => setRoomFilter(e.target.value)}
              >
                <option value="">All Rooms</option>
                {rooms.map((r) => (
                  <option key={r._id} value={r._id}>
                    {prefix(r)}{r.name} (Floor {r.floor})
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Issue Topic</span>
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
              >
                <option value="">All Topics</option>
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-field">
              <span>Status</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="open">Open</option>
                <option value="assigned">Assigned</option>
                <option value="accepted">Accepted</option>
                <option value="on_the_way">On the Way</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </label>

            <label className="form-field">
              <span>Source</span>
              <select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
                <option value="">All Sources</option>
                <option value="voice">Voice (AI)</option>
                <option value="text">Text</option>
              </select>
            </label>

            <label className="form-field">
              <span>SLA Compliance</span>
              <select value={slaFilter} onChange={(e) => setSlaFilter(e.target.value)}>
                <option value="">All SLA</option>
                <option value="overdue">Overdue / Missed</option>
                <option value="on_time">On Time / Met</option>
              </select>
            </label>

            <label className="form-field">
              <span>Date</span>
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              />
            </label>
          </div>
        </section>

        {error && (
          <div className="editor-error-banner" role="alert">
            {error}
          </div>
        )}

        {loading ? (
          <p className="rooms-empty">Loading ticket history…</p>
        ) : (
          <div className="panel-card table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Room</th>
                  <th>Floor</th>
                  <th>Issue Topic</th>
                  <th>Assigned Staff</th>
                  <th>Status</th>
                  <th>Start Time</th>
                  <th>Resolution Time</th>
                  <th>Total Duration</th>
                  <th>SLA Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredIssues.length === 0 ? (
                  <tr>
                    <td colSpan={10} style={{ textAlign: "center" }}>
                      No tickets match the current filters.
                    </td>
                  </tr>
                ) : (
                  filteredIssues.map((item) => {
                    const startMs = new Date(
                      item.startedAt || item.createdAt,
                    ).getTime();
                    const isResolved = item.status === "resolved";
                    const durationMs = isResolved
                      ? (item.resolutionDurationMs ??
                        (item.resolvedAt
                          ? new Date(item.resolvedAt).getTime() - startMs
                          : 0))
                      : nowMs - startMs;

                    return (
                      <tr key={item._id}>
                        <td>
                          {item.room ? <Link to={"/super-admin/map?roomId=" + (item.room._id || item.room)}>
                            {prefix(item.room)}{item.location?.name || item.room?.name || "Room"}
                          </Link> : item.location?.name || "Location unavailable"}
                        </td>
                        <td>Floor {item.location?.floor ?? item.room?.floor ?? "-"}</td>
                        <td>
                          <strong>{item.issue}</strong>{" "}
                          <span className="room-card-meta">({item.category}{item.source === "voice" ? " · Voice AI" : ""})</span>
                        </td>
                        <td>
                          <small className="room-card-meta" style={{ display: "block" }}>{formatDepartment(item.assignedTeam)}</small>
                          {!isResolved && isAdmin ? (
                            <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                              <select
                                aria-label={"Assign " + (item.ticketCode || item.issue)}
                                disabled={assignBusyId === item._id}
                                value={item.assignedTo?._id || item.assignedTo || ""}
                                onChange={(e) => handleManualAssign(item, e.target.value)}
                              >
                                <option value="">{item.assignedTo ? "Unassign" : "Assign…"}</option>
                                {assignees
                                  .filter((person) => servesTicketTeam(person, item.assignedTeam))
                                  .map((person) => (
                                    <option key={person._id} value={person._id}>
                                      {person.name} · {person.activeAssignments} active
                                    </option>
                                  ))}
                              </select>
                              <button
                                type="button"
                                className="btn-ghost-sm"
                                disabled={assignBusyId === item._id}
                                onClick={() => handleAiAssign(item)}
                              >
                                AI
                              </button>
                            </div>
                          ) : (
                            <span>{item.assignedTo?.name || item.assignedToName || "Unassigned"}</span>
                          )}
                        </td>
                        <td>
                          <span
                            className={`sev-pill ${isResolved ? "sev-low" : `sev-${item.severity}`}`}
                          >
                            {formatStatus(item.status)}
                          </span>
                        </td>
                        <td>{new Date(startMs).toLocaleString()}</td>
                        <td>
                          {item.resolvedAt
                            ? new Date(item.resolvedAt).toLocaleString()
                            : "Active"}
                        </td>
                        <td>
                          <code className={isResolved ? "" : "live-timer-pill"}>
                            {formatDuration(durationMs)}
                          </code>
                        </td>
                        <td>
                          {(() => {
                            const targetMins = item.slaTargetMinutes || 30;
                            const dueMs = item.slaDueAt ? Date.parse(item.slaDueAt) : (startMs + targetMins * 60000);
                            const endMs = isResolved && item.resolvedAt ? Date.parse(item.resolvedAt) : nowMs;
                            const late = endMs > dueMs;
                            return (
                              <span className={`pill ${late ? "pill-critical" : "pill-resolved"}`}>
                                {isResolved ? (late ? "SLA Missed" : "SLA Met") : (late ? "OVERDUE" : "On Track")} · {targetMins}m
                              </span>
                            );
                          })()}
                        </td>
                        <td>
                          {!isResolved && isAdmin && !item.stay ? (
                            <button
                              type="button"
                              className="editor-btn editor-btn-save"
                              disabled={resolvingId === item._id}
                              onClick={() => handleResolve(item._id)}
                            >
                              {resolvingId === item._id ? "…" : "Resolve"}
                            </button>
                          ) : (
                            <span className="room-card-meta">
                              {isResolved ? "Completed" : "Active"}
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
