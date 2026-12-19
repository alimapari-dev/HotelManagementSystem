import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { api, getApiErrorMessage } from "../utils/api.js";
import { formatDuration } from "../utils/operationsTime.js";
import "./roomHistory.css";

export function ServiceRecord({ ticket, complaints, time }) {
  const feedback = complaints.filter((c) => (c.issue?._id || c.issue) === ticket._id);
  const late = ticket.elapsedMs > ticket.slaTargetMinutes * 60000 || ticket.overdue;
  return (
    <article className="room-record">
      <strong>
        {ticket.issue} · {ticket.ticketCode}
      </strong>{" "}
      {ticket.reportDay && <small>Reported {ticket.reportDay}</small>}
      <div className="rr-times">
        {Object.entries({
          "First assignment": ticket.firstAssignmentMs,
          "Total wait": ticket.waitingMs,
          Working: ticket.workMs,
          [ticket.status === "resolved" ? "Resolved in" : "Elapsed"]: ticket.elapsedMs,
        }).map(([label, value]) => (
          <span key={label}>
            {label}
            <b>{value == null ? "—" : formatDuration(value)}</b>
          </span>
        ))}
        <span>
          Target
          <b className={late ? "rr-missed" : ""}>
            {ticket.slaTargetMinutes} min{late && " · missed"}
          </b>
        </span>
      </div>
      <div className="rr-body">
        <ol>
          {ticket.history.map((e, i) => (
            <li key={i}>
              <time dateTime={e.timestamp} title={new Date(e.timestamp).toLocaleString()}>
                {time ? time(e.timestamp) : new Date(e.timestamp).toLocaleTimeString()}
              </time>
              <div>
                <strong>
                  {(e.action && e.action !== "progress" ? e.action : e.status).replaceAll("_", " ")}
                </strong>
                {e.assignee && " → " + e.assignee}
                <small>
                  {e.actorName}
                  {e.note && " · " + e.note}
                </small>
              </div>
            </li>
          ))}
        </ol>
        <div className="rr-feedback">
          <strong>Private guest feedback</strong>
          {!feedback.length && <p>No dispute on this request.</p>}
          {feedback.map((c) => (
            <div key={c._id}>
              <small>
                {c.stay?.guestName} · {time ? time(c.createdAt) : new Date(c.createdAt).toLocaleString()} ·{" "}
                {c.status}
              </small>
              <p>{c.message}</p>
              {c.response && (
                <p>
                  <b>Owner reply</b> {c.response}
                </p>
              )}
            </div>
          ))}
          {ticket.guestResolution && (
            <>
              <strong>Staff resolution</strong>
              <p>{ticket.guestResolution}</p>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default function OwnerRoomHistory({ room, autoOpen, focusId }) {
  const ref = useRef(null);
  const [records, setRecords] = useState(null);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("");
  const [reload, refresh] = useState(0);
  const [open, setOpen] = useState(Boolean(autoOpen));
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const options = { params: { room: room._id }, signal: controller.signal };
    ref.current.showModal();
    setRecords(null);
    setError("");
    Promise.all([api.get("/api/issues", options), api.get("/api/super-admin/complaints", options)])
      .then(([issues, feedback]) => {
        if (controller.signal.aborted) return;
        const disputes = new Set(feedback.data.map((c) => c.issue?._id));
        const priority = (t) => (t._id === focusId ? 2 : Number(disputes.has(t._id)));
        setRecords({ issues: issues.data.sort((a, b) => priority(b) - priority(a)), feedback: feedback.data });
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(getApiErrorMessage(err));
      });
    return () => controller.abort();
  }, [room._id, focusId, open, reload]);
  const results = records?.issues.filter((t) =>
    [t.issue, t.category, t.ticketCode, ...t.history.map((e) => e.assignee)]
      .join(" ")
      .toLowerCase()
      .includes(filter.trim().toLowerCase()),
  );
  return (
    <>
      <button className="btn-ghost-sm" onClick={() => setOpen(true)}>
        History &amp; feedback
      </button>
      {createPortal(
        <dialog
          className="room-history"
          ref={ref}
          onClose={() => setOpen(false)}
          aria-label="Room history and private feedback"
        >
          <header>
            <b>{room.name} · Owner history</b>
            <button onClick={() => ref.current.close()}>Close</button>
          </header>
          <div>
            <input
              aria-label="Search room history"
              placeholder="Ticket, issue or staff"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
            <button onClick={() => refresh((n) => n + 1)}>Refresh</button>
            <Link to="/super-admin/ticket-log">Open private inbox</Link>
          </div>
          {error ? (
            <p role="alert">{error}</p>
          ) : !results ? (
            <p>Loading history…</p>
          ) : !results.length ? (
            <p>No matching tickets.</p>
          ) : (
            results.map((ticket) => (
              <ServiceRecord key={ticket._id} ticket={ticket} complaints={records.feedback} />
            ))
          )}
        </dialog>,
        document.body,
      )}
    </>
  );
}
