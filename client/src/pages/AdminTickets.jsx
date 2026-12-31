import { useVisibleClock } from "../utils/useVisibleClock.js";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AlertTriangle, ClipboardList, UserX } from "lucide-react";
import WorkspaceMetrics from "../components/WorkspaceMetrics.jsx";
import { ticketLabels as baseTicketLabels } from "../components/guest/serviceAdapter.js";
import { servesTicketTeam, ticketAction } from "../utils/ticketWorkflow.js";
import { elapsedFor, formatDuration, slaText } from "../utils/operationsTime.js";
import PortalLayout from "../components/PortalLayout.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useAuth } from "../utils/auth.jsx";
import { useBuildingNames } from "../utils/useBuildingNames.js";
import { useOperationsBase } from "../utils/useOperationsBase.js";
import { useRoomSocket } from "../utils/useRoomSocket.js";
import { formatDispatchMode, formatLanguage, formatPriority, formatReasonCodes } from "../utils/displayLabels.js";
import "./operations.css";

const ticketLabels = { ...baseTicketLabels, assigned: "Assigned", on_the_way: "En route", in_progress: "In progress" };

const teams = ["frontdesk", "housekeeping", "maintenance", "it", "electrician", "plumber"];
const priorities = ["low", "medium", "high", "critical"];
const teamNames = { frontdesk: "Front desk", housekeeping: "Housekeeping", maintenance: "Maintenance", it: "IT", electrician: "Electrical", plumber: "Plumbing" };
const shortSla = (ticket, now) => slaText(ticket, now)
  .replace("Overdue by ", "Overdue ")
  .replace("SLA missed by ", "Late ")
  .replace("SLA met", "Met")
  .replace("SLA unavailable", "Unavailable");
const assigneeId = (ticket) => ticket.assignedTo?._id || ticket.assignedTo || "";
const nameOf = (ticket) => (ticket.buildingPrefix || "") + (ticket.location?.name || ticket.room?.name || "Room");
const floorOf = (ticket) => ticket.location?.floor ?? ticket.room?.floor;
const referenceOf = (ticket) => ticket.ticketCode || ticket._id.slice(-6);

function Assignment({ ticket, staff, busy, change }) {
  const present = assigneeId(ticket);
  const eligible = staff.filter(person => servesTicketTeam(person, ticket.assignedTeam))
    .sort((a,b) => a.activeAssignments - b.activeAssignments);
  const staffLabel = (person) => `${person.name} · ${person.activeAssignments} active`;
  const current = eligible.find(person => person._id === present);
  const assignedLabel = current ? staffLabel(current) : ticket.assignedToName || "Current assignee";
  return <select className="dispatch-select" aria-label={"Assign " + referenceOf(ticket)} disabled={busy || (!present && !eligible.length)} value={present}
    title={present ? assignedLabel : undefined}
    onChange={(event) => change({ assignedTo: event.target.value || null })}>
    <option value="">{present ? "Unassign" : eligible.length ? "Assign…" : "No staff"}</option>
    {present && !current && (
      <option value={present}>{assignedLabel}</option>
    )}
    {eligible.map((person) => <option key={person._id} value={person._id}>
      {staffLabel(person)}
    </option>)}
  </select>;
}

function TicketInspector({ ticket, close, busy, isAdmin, staff, now, patch, move, aiAssign }) {
  const { user } = useAuth();
  const action = ticketAction(ticket, user, isAdmin);
  const dialog = useRef(null);
  const [notes, setNotes] = useState(null);
  const [reason, setReason] = useState("");
  const [resolution, setResolution] = useState("");
  const guestResolution = action?.[0] === "resolved" && (ticket.stay || ticket.isGuestReport);
  useEffect(() => {
    const current = dialog.current;
    current.showModal();
    return () => current.close();
  }, []);

  const savedNotes = { internalNotes: ticket.internalNotes || "", resolutionNotes: ticket.resolutionNotes || "" };
  const currentNotes = notes?.fields || savedNotes;
  const editNotes = (key, value) => setNotes((previous) => ({
    version: previous?.version ?? ticket.__v,
    fields: { ...(previous?.fields || savedNotes), [key]: value },
  }));

  return <dialog ref={dialog} className="glass-card ops-ticket-dialog" aria-labelledby="ticket-inspector-title"
    onCancel={(event) => { event.preventDefault(); close(); }}>
    <div className="card-header-row">
      <div><small className="ticket-code">{referenceOf(ticket)}</small><h2 id="ticket-inspector-title">{ticket.issue}</h2></div>
      <button type="button" className="btn-ghost-sm" onClick={close}>Close</button>
    </div>
    <dl className="ops-ticket-details">
      <div><dt>Location</dt><dd>{nameOf(ticket)}{floorOf(ticket) != null && " · Floor " + floorOf(ticket)}</dd></div>
      {ticket.location?.details && <div><dt>Location details</dt><dd>{ticket.location.details}</dd></div>}
      {ticket.amenity && <div><dt>Amenity</dt><dd>{ticket.amenity}</dd></div>}
      <div><dt>Reported</dt><dd>{new Date(ticket.createdAt).toLocaleString()}</dd></div>
      <div><dt>Priority</dt><dd>{formatPriority(ticket.priority || ticket.severity)}</dd></div>
      <div><dt>Status</dt><dd>{ticket.status === "assigned" && ticket.assignmentAcceptedAt ? "Accepted by staff" : ticketLabels[ticket.status]}</dd></div>
      <div><dt>Team</dt><dd>{teamNames[ticket.assignedTeam] || ticket.assignedTeam}</dd></div>
      <div><dt>Assignee</dt><dd>{ticket.assignedTo?.name || ticket.assignedToName || "Unassigned"}</dd></div>
      <div><dt>{ticket.status === "resolved" ? "Resolution duration" : "Elapsed"}</dt><dd>{formatDuration(elapsedFor(ticket, now))}</dd></div>
      {ticket.firstAssignmentMs != null && <div><dt>First assignment</dt><dd>{formatDuration(ticket.firstAssignmentMs)}</dd></div>}
      {ticket.workMs != null && ticket.status === "resolved" && <div><dt>Waiting / working</dt>
        <dd>{formatDuration(ticket.waitingMs)} / {formatDuration(ticket.workMs)}</dd></div>}
      <div><dt>SLA target</dt><dd>{ticket.slaTargetMinutes} min · {slaText(ticket, now)}</dd></div>
      <div><dt>Source</dt><dd>{ticket.source === "voice" ? "Voice (AI)" : "Text"}</dd></div>
      {ticket.voiceMetadata?.detectedLanguage && (
        <div><dt>Detected language</dt><dd>{formatLanguage(ticket.voiceMetadata.detectedLanguage)}</dd></div>
      )}
      {ticket.assignmentDecision?.mode && (
        <div><dt>Smart Dispatch</dt><dd>{formatDispatchMode(ticket.assignmentDecision.mode)}{ticket.assignmentDecision.estimatedTravelTimeSec != null ? ` · ~${Math.max(1, Math.round(ticket.assignmentDecision.estimatedTravelTimeSec / 60))} min walk` : ""}</dd></div>
      )}
    </dl>
    {ticket.assignmentDecision?.reasonCodes?.length > 0 && (
      <p className="ticket-note">
        <strong>Dispatch factors:</strong> {formatReasonCodes(ticket.assignmentDecision.reasonCodes)}
        {ticket.assignmentDecision.summary ? ` — ${ticket.assignmentDecision.summary}` : ""}
      </p>
    )}
    {ticket.voiceMetadata?.originalTranscript && (
      <p className="ticket-note">
        <strong>Original transcript:</strong> {ticket.voiceMetadata.originalTranscript}
      </p>
    )}
    {ticket.note && <p className="ticket-note">{ticket.note}</p>}
    {ticket.imageUrl && /^data:image\/(webp|jpeg|png);base64,/.test(ticket.imageUrl) && (
      <p><a href={ticket.imageUrl} download="ticket-photo">Download attachment</a></p>
    )}
    {ticket.guestResolution && <p>Guest-visible resolution · {ticket.guestResolution}</p>}
    {staff && ticket.status !== "resolved" &&
      <div className="modal-form-grid">
        <label>
          Team
          <select value={ticket.assignedTeam} disabled={busy} onChange={(event) => patch(ticket, {
            assignedTeam: event.target.value, ...(assigneeId(ticket) && { assignedTo: null }),
          }, "Team updated.")}>
            {teams.map((team) => <option key={team} value={team}>{teamNames[team] || team}</option>)}
          </select>
        </label>
        <label>Assignee
          <Assignment ticket={ticket} staff={staff} busy={busy}
            change={(payload) => patch(ticket, payload, "Staff assignment updated.")} />
        </label>
        <button type="button" className="btn-primary-sm" disabled={busy} onClick={() => aiAssign(ticket)}>
          AI Auto-Assign
        </button>
      </div>}
    {guestResolution && <div className="modal-form-grid">
      <label>Guest-visible resolution
        <textarea maxLength={2000} rows={3} value={resolution} onChange={event => setResolution(event.target.value)}/>
      </label>
    </div>}
    {action && <button type="button" className="btn-primary-sm" disabled={busy}
      onClick={() => move(ticket, action[0], guestResolution ? { guestResolution: resolution } : {})}>{action[1]}</button>}
    {isAdmin && <>
      <div className="modal-form-grid">
        <label>Internal notes
          <textarea maxLength={5000} rows={3} value={currentNotes.internalNotes}
            onChange={(event) => editNotes("internalNotes", event.target.value)} />
        </label>
        <label>Resolution notes
          <textarea maxLength={5000} rows={3} value={currentNotes.resolutionNotes}
            onChange={(event) => editNotes("resolutionNotes", event.target.value)} />
        </label>
      </div>
      <div className="row-actions">
        <button type="button" className="btn-primary-sm" disabled={busy || !notes} onClick={async () => {
          if (await patch(ticket, { ...notes.fields, version: notes.version }, "Notes saved.")) setNotes(null);
        }}>Save notes</button>
        {notes && notes.version !== ticket.__v && <button type="button" className="btn-ghost-sm"
          onClick={() => setNotes(null)}>Discard edits and reload notes</button>}
      </div>
      {notes && notes.version !== ticket.__v && <p role="status">This ticket changed while you were editing. Copy any unsaved text before reloading the notes.</p>}
      {user.role === "super_admin" && ticket.status === "resolved" && <form className="modal-form-grid" onSubmit={(event) => {
        event.preventDefault();
        if (reason.trim()) move(ticket, "open", { reason: reason.trim() });
      }}>
        <label>Reason to reopen <textarea required maxLength={500} value={reason} onChange={(event) => setReason(event.target.value)} /></label>
        <button className="btn-primary-sm" disabled={busy}>Reopen ticket</button>
      </form>}
    </>}
    {user.role === "super_admin" && ticket.room?._id && <Link to={"/super-admin/map?roomId=" + ticket.room._id + "&history=1&focus=" + ticket._id}>Room history and private feedback</Link>}
    <details className="history-section">
      <summary>History</summary>
      {ticket.history?.length ? <ol className="clean-list">{ticket.history.map((event, index) => (
        <li className="clean-list-item" key={event.timestamp + index}>
          <div><strong>{event.action && event.action !== "progress" ? event.action.replaceAll("_", " ") : ticketLabels[event.status] || event.status}</strong>
            {event.actorName && <span> · {event.actorName}</span>}
            {event.note && <small className="block-muted">{event.note}</small>}
            {event.durationMs != null && <small className="block-muted">Resolution duration · {formatDuration(event.durationMs)}</small>}
          </div>
          <time dateTime={event.timestamp}>{new Date(event.timestamp).toLocaleString()}</time>
        </li>
      ))}</ol> : <p className="page-subtitle">No history yet.</p>}
    </details>
  </dialog>;
}

export default function AdminTickets({ portal = "admin" }) {
  const { isAdmin, user } = useAuth();
  const base = useOperationsBase();
  const managerView = isAdmin && base === "/admin";
  const { showSuccess, showError } = useToast();
  const [params, setParams] = useSearchParams();
  const { prefix, reloadNames } = useBuildingNames();
  const [records, setTickets] = useState([]);
  const tickets = useMemo(() => records.map(t => ({...t, buildingPrefix:prefix(t.room)})),[records,prefix]);
  const [staff, setStaff] = useState(null);
  const canDispatch = isAdmin || user.role === "frontdesk";
  const [viewMode, setViewMode] = useState("table");
  const now = useVisibleClock(tickets.some(t => !t.resolvedAt));
  const [busy, setBusy] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pending = useRef(null);
  const reloadTimer = useRef(null);

  const loadData = useCallback(async () => {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const { data } = await api.get("/api/issues", { signal: controller.signal, params: { view: "dispatch" } });
      if (controller.signal.aborted) return;
      setTickets(data);
      setError("");
      if (canDispatch) {
        const response = await api.get("/api/issues/assignees", { signal: controller.signal }).catch(err => {
          if (err.response?.status === 403) return null;
          throw err;
        });
        if (!controller.signal.aborted) setStaff(response?.data ?? null);
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        if ([401, 403].includes(err.response?.status)) {
          setTickets([]);
          setStaff(null);
        }
        setError(getApiErrorMessage(err, "Could not load ticket management."));
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, [canDispatch]);

  const refresh = useCallback(() => {
    if (reloadTimer.current) return;
    reloadTimer.current = setTimeout(() => {
      reloadTimer.current = null;
      loadData();
    }, 150);
  }, [loadData]);

  useEffect(() => {
    loadData();
    return () => {
      clearTimeout(reloadTimer.current);
      reloadTimer.current = null;
      pending.current?.abort();
    };
  }, [loadData]);

  const { isReconnecting } = useRoomSocket({
    onIssueEscalated: ({message}) => showError(message),
    onUnassigned: ({message}) => showError(message),
    onDueSoon: ticket => showError(ticket.location?.name + " · " + ticket.issue + " is due soon"),
    onIssueCreated: refresh, onIssueUpdated: refresh, onIssueQueueChanged: refresh,
    onFloorplanUpdated: () => { reloadNames(); refresh(); },
    onReconnect: refresh, onSessionReady: refresh, onStaffChanged: refresh,
  });

  function setFilter(field, value) {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      if (value) next.set(field, value);
      else next.delete(field);
      if (value && field === "mine") { next.delete("unassigned"); next.delete("waiting"); }
      if (value && ["unassigned","waiting"].includes(field)) next.delete("mine");
      return next;
    }, { replace: true });
  }

  const selected = tickets.find((ticket) => ticket._id === params.get("ticket"));
  const categories = useMemo(() => [...new Set(tickets.map((ticket) => ticket.category))].sort(), [tickets]);
  const floors = useMemo(() => [...new Set(tickets.map(floorOf).filter((floor) => floor != null))].sort((a, b) => a - b), [tickets]);
  const filtered = tickets.filter((ticket) => {
    const location = params.get("location");
    if (location && !(nameOf(ticket)+" "+(ticket.location?.details || "")).toLowerCase().includes(location.toLowerCase())) return false;
    if (params.get("month") && (ticket.reportDay || ticket.createdAt).slice(0,7) !== params.get("month")) return false;
    if (params.has("missed") && !((ticket.resolvedAt ? Date.parse(ticket.resolvedAt) : now) > Date.parse(ticket.slaDueAt))) return false;
    if (params.has("waiting") && (ticket.status==="resolved" || assigneeId(ticket) || elapsedFor(ticket,now)<300000)) return false;
    if (params.has("floor") && String(floorOf(ticket)) !== params.get("floor")) return false;
    if (params.has("category") && ticket.category !== params.get("category")) return false;
    if (params.has("team") && ticket.assignedTeam !== params.get("team")) return false;
    if (params.has("status") && ticket.status !== params.get("status")) return false;
    if (params.has("priority") && (ticket.priority || ticket.severity) !== params.get("priority")) return false;
    if (params.get("employee") && assigneeId(ticket) !== params.get("employee")) return false;
    if (params.get("source") && (ticket.source || "text") !== params.get("source")) return false;
    if (params.has("unassigned") && assigneeId(ticket)) return false;
    if (params.has("mine") && assigneeId(ticket) !== user.id) return false;
    if ((params.has("active") || params.has("overdue")) && ticket.status === "resolved") return false;
    return !params.has("overdue") || now >= Date.parse(ticket.slaDueAt);
  });

  const openCount = tickets.filter((t) => t.status !== "resolved").length;
  const overdueCount = tickets.filter((t) => t.status !== "resolved" && now >= Date.parse(t.slaDueAt)).length;
  const unassignedCount = tickets.filter((t) => t.status !== "resolved" && !assigneeId(t)).length;
  const voiceCount = tickets.filter((t) => t.source === "voice").length;

  async function mutate(ticket, suffix, body, message) {
    setBusy(ticket._id);
    try {
      const { data } = await api.patch("/api/issues/" + ticket._id + suffix, { version: ticket.__v, ...body });
      setTickets((previous) => previous.map((item) => item._id !== ticket._id || item.__v > data.__v ? item : data));
      showSuccess(message);
      return true;
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update the ticket."));
      refresh();
      return false;
    } finally {
      setBusy("");
    }
  }
  const patch = (ticket, payload, message) => mutate(ticket, "", payload, message);
  const move = (ticket, status, extra = {}) => mutate(ticket, "/status", { expectedStatus: ticket.status, status, ...extra },
    status === "open" ? "Ticket reopened." : status === "assigned" ? "Ticket assigned to you." : "Ticket progress updated.");
  async function aiAssign(ticket) {
    setBusy(ticket._id);
    try {
      const { data } = await api.post("/api/ai/issues/" + ticket._id + "/ai-assign", { useAi: true }, { timeout: 120000 });
      if (data?.issue) {
        setTickets((prev) => prev.map((item) => (item._id === ticket._id ? data.issue : item)));
      }
      showSuccess(
        data?.selected
          ? `${data.selected.name} has been assigned to solve this issue${data.decision?.reasonCodes?.length ? ` (${formatReasonCodes(data.decision.reasonCodes)})` : ""}`
          : "No eligible staff available. Supervisor review required.",
      );
      refresh();
    } catch (err) {
      showError(getApiErrorMessage(err, "AI assignment failed."));
    } finally {
      setBusy("");
    }
  }

  return <PortalLayout panel={portal} title={portal === "admin" ? "Tickets" : "Ticket Management"}
    subtitle={portal === "admin" ? null : canDispatch ? "Review service requests, assign staff, and monitor SLA deadlines" : "Claim requests for your team and update your work"}
    reconnecting={isReconnecting} actions={<div className="segmented-toggle">
      <button type="button" aria-pressed={viewMode === "table"} onClick={() => setViewMode("table")}>Table</button>
      <button type="button" aria-pressed={viewMode === "kanban"} onClick={() => setViewMode("kanban")}>Board</button>
    </div>}>
    <WorkspaceMetrics
      label="Ticket monitoring summary"
      selected={
        params.has("overdue") ? "overdue" :
        params.has("unassigned") ? "unassigned" :
        params.get("source") === "voice" ? "voice" :
        params.has("active") ? "active" : "all"
      }
      onSelect={(key) => {
        if (key === "overdue") setParams({ active: "true", overdue: "true" }, { replace: true });
        else if (key === "unassigned") setParams({ active: "true", unassigned: "true" }, { replace: true });
        else if (key === "voice") setParams({ source: "voice" }, { replace: true });
        else if (key === "active") setParams({ active: "true" }, { replace: true });
        else setParams({}, { replace: true });
      }}
      items={[
        { key: "active", label: "Open tickets", value: openCount, Icon: ClipboardList },
        { key: "overdue", label: "Overdue SLA", value: overdueCount, Icon: AlertTriangle },
        { key: "unassigned", label: "Unassigned / Needs staff", value: unassignedCount, Icon: UserX },
      ]}
    />
    <div className="filter-bar glass-card ticket-filters">
      <div className="ticket-search" style={portal !== "admin" ? { display: "contents" } : undefined}>
        <input aria-label="Filter by location" placeholder={managerView ? "Room or public facility" : "Search location"} value={params.get("location") || ""}
          onChange={(event) => setFilter("location", event.target.value)} />
        {isAdmin && <select aria-label="Employee" value={params.get("employee") || ""}
          onChange={e => setFilter("employee", e.target.value)}>
          <option value="">All employees</option>
          {[...new Map([...tickets.filter(assigneeId).map(t => [assigneeId(t), t.assignedToName || t.assignedTo?.name]),
            ...(staff || []).map(s => [s._id, s.name])])].map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>}
        <select aria-label="Source" value={params.get("source") || ""} onChange={(event) => setFilter("source", event.target.value)}>
          <option value="">All sources ({voiceCount} voice)</option>
          <option value="voice">Voice (AI)</option>
          <option value="text">Text</option>
        </select>
        {[
          ["floor", "All floors", floors], ["category", "All categories", categories],
          ["priority", "All priorities", priorities], ["team", "All teams", teams], ["status", "All statuses", Object.keys(ticketLabels)],
        ].map(([field, label, options]) => <select key={field} aria-label={label} value={params.get(field) || ""}
          onChange={(event) => setFilter(field, event.target.value)}>
          <option value="">{managerView ? label : label.replace("All ", "").replace(/^./, character => character.toUpperCase())}</option>
          {options.map((option) => <option key={option} value={option}>{field === "floor" ? "Floor " + option : field === "status" ? ticketLabels[option] : field === "team" ? teamNames[option] || option : field === "priority" ? formatPriority(option) : option}</option>)}
        </select>)}
      </div>
      <div className={managerView ? "manager-ticket-shortcuts" : "ticket-quick-filters"}>
        {canDispatch && <label><input type="checkbox" checked={params.has("waiting")} onChange={e=>setFilter("waiting",e.target.checked?"true":"")}/> Unassigned 5+ min</label>}
        {canDispatch && <label>Reported <input type="month" value={params.get("month") || ""}
          onChange={e => setFilter("month", e.target.value)} aria-label="Month reported"/></label>}
        <label><input type="checkbox" checked={params.has("missed")} onChange={e => setFilter("missed", e.target.checked ? "true" : "")} /> Missed target</label>
        <label><input type="checkbox" checked={params.has("active")} onChange={(event) => setFilter("active", event.target.checked ? "true" : "")} /> Unresolved</label>
        <label><input type="checkbox" checked={params.has("overdue")} onChange={(event) => setFilter("overdue", event.target.checked ? "true" : "")} /> Overdue</label>
        <label><input type="checkbox" checked={params.has("unassigned")} onChange={(event) => setFilter("unassigned", event.target.checked ? "true" : "")} /> Unassigned</label>
        {!isAdmin && <label><input type="checkbox" checked={params.has("mine")} onChange={(event) => setFilter("mine", event.target.checked ? "true" : "")} /> Mine</label>}
        <button type="button" className="btn-ghost-sm" onClick={() => setParams({}, { replace: true })}>{managerView ? "Clear filters" : "Reset"}</button>
      </div>
    </div>
    {loading && <p role="status">Loading tickets…</p>}
    {error && <div role="alert" className="editor-error-banner">{error} <button type="button" onClick={loadData}>Retry</button></div>}
    {!loading && !error && !filtered.length && <p className="empty-state">No tickets found.</p>}
    {filtered.length > 0 && (viewMode === "table" ? (
      <div className="glass-card table-wrap ticket-table"><table className="data-table">
        <thead><tr>{(managerView
          ? ["Ticket", "Location", "Issue", "Priority", "Assignment", "Status", "Time & SLA", "Actions"]
          : ["Ticket", "Location", "Priority", "Assignee", "Status", "SLA", "Actions"]
        ).map(label => <th key={label} scope="col">{label === "Actions" && !managerView
          ? <span className="ticket-sr-only">{label}</span> : label}</th>)}</tr></thead>
        <tbody>{filtered.map((ticket) => {
          const action = ticketAction(ticket, user, isAdmin);
          const priority = ticket.priority || ticket.severity;
          return <tr key={ticket._id}>
            {managerView ? <>
            <td data-label="Ticket"><strong>{referenceOf(ticket)}</strong><small className="block-muted">{new Date(ticket.createdAt).toLocaleString(undefined, { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</small></td>
            <td data-label="Location">{nameOf(ticket)}<small className="block-muted">{floorOf(ticket) != null && "Floor " + floorOf(ticket)}</small></td>
            <td data-label="Issue">{ticket.issue}<small className="block-muted">{ticket.category}{ticket.source === "voice" ? " · Voice AI" : ""}</small></td>
            </> : <>
            <td data-label="Ticket" className="ticket-summary-cell">
              <strong className="ticket-issue">{ticket.issue}</strong>
              <small className="block-muted ticket-reference">{referenceOf(ticket)}{ticket.source === "voice" ? " · Voice AI" : ""}</small>
            </td>
            <td data-label="Location">{nameOf(ticket)}</td>
            </>}
            <td data-label="Priority">{isAdmin && ticket.status !== "resolved" ? <select aria-label={"Priority for " + referenceOf(ticket)} disabled={Boolean(busy)} value={priority}
              onChange={(event) => patch(ticket, { priority: event.target.value }, "Priority updated.")}>
              {priorities.map((value) => <option value={value} key={value}>{formatPriority(value)}</option>)}
            </select> : <span className={"pill pill-" + priority}>{formatPriority(priority)}</span>}</td>
            <td data-label={managerView ? "Assignment" : "Assignee"}><small className="block-muted">{teamNames[ticket.assignedTeam] || ticket.assignedTeam}</small>
              {staff && ticket.status !== "resolved" ?
                <Assignment ticket={ticket} staff={staff} busy={Boolean(busy)} change={(payload) => patch(ticket, payload, "Staff assignment updated.")} /> :
                ticket.assignedTo?.name || ticket.assignedToName || "Unassigned"}
            </td>
            <td data-label="Status"><span className={"pill pill-" + ticket.status}>{ticket.status === "assigned" && ticket.assignmentAcceptedAt ? "Accepted by staff" : ticketLabels[ticket.status]}</span></td>
            <td data-label={managerView ? "Time & SLA" : "SLA"}>
              {managerView && formatDuration(elapsedFor(ticket, now))}
              <span className={ticket.status !== "resolved" && now >= Date.parse(ticket.slaDueAt) ? "ops-overdue" : "ticket-sla"}>
                {managerView ? slaText(ticket, now) : shortSla(ticket, now)}
              </span>
            </td>
            <td><div className="row-actions">
              <button type="button" className="btn-ghost-sm" aria-label={(managerView ? "Inspect ticket " : "View ticket ") + referenceOf(ticket)} onClick={() => setFilter("ticket", ticket._id)}>{managerView ? "Inspect" : "View"}</button>
              {canDispatch && ticket.status !== "resolved" && (
                <button type="button" className="btn-ghost-sm" disabled={Boolean(busy)} onClick={() => aiAssign(ticket)} title="Auto-assign the nearest available team specialist">
                  AI Assign
                </button>
              )}
              {action && (action[0] === "resolved" && (ticket.stay || ticket.isGuestReport) ?
                <button type="button" className="btn-primary-sm" onClick={() => setFilter("ticket", ticket._id)}>Resolve…</button> :
                <button type="button" className="btn-primary-sm" disabled={Boolean(busy)} onClick={() => move(ticket, action[0])}>{action[1]}</button>)}
            </div></td>
          </tr>;
        })}</tbody>
      </table></div>
    ) : <div className="kanban-board ticket-board">{Object.entries(ticketLabels).map(([status, label]) => {
      const column = filtered.filter((ticket) => ticket.status === status);
      return <section key={status} className="kanban-col glass-card">
        <div className="kanban-col-head"><h3>{label}</h3><span className="count-badge">{column.length}</span></div>
        <div className="kanban-cards">{column.map((ticket) => <button type="button" key={ticket._id} className="kanban-card"
          onClick={() => setFilter("ticket", ticket._id)}>
          <small className="block-muted">{referenceOf(ticket)} · {nameOf(ticket)}</small>
          <strong>{ticket.issue}</strong>
          <small className="block-muted">{teamNames[ticket.assignedTeam] || ticket.assignedTeam} · {ticket.assignedTo?.name || ticket.assignedToName || "Unassigned"}</small>
          <small className="block-muted">{slaText(ticket, now)}</small>
        </button>)}</div>
      </section>;
    })}</div>)}
    {selected && <TicketInspector key={selected._id} ticket={selected} isAdmin={isAdmin} staff={staff} now={now}
      busy={Boolean(busy)} patch={patch} move={move} aiAssign={aiAssign} close={() => setFilter("ticket", "")} />}
    {!selected && params.has("ticket") && !loading && !error && <p role="status">This ticket is unavailable in your queue.</p>}
  </PortalLayout>;
}
