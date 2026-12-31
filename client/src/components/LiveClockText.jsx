import { useVisibleClock } from "../utils/useVisibleClock.js";
import { elapsedFor, formatDuration, slaText } from "../utils/operationsTime.js";

export function LiveSlaText({ ticket }) {
  const now = useVisibleClock(!ticket.resolvedAt);
  return <>{slaText(ticket, now)}</>;
}

export function LiveSlaBadge({ ticket, className = "ticket-sla", short = false }) {
  const now = useVisibleClock(!ticket.resolvedAt);
  const overdue = ticket.status !== "resolved" && ticket.slaDueAt && now >= Date.parse(ticket.slaDueAt);
  const text = slaText(ticket, now);
  const display = short
    ? text
        .replace("Overdue by ", "Overdue ")
        .replace("SLA missed by ", "Late ")
        .replace("SLA met", "Met")
        .replace("SLA unavailable", "Unavailable")
    : text;
  return <span className={overdue ? "ops-overdue" : className}>{display}</span>;
}

export function LiveElapsedDuration({ ticket, prefix = null }) {
  const now = useVisibleClock(!ticket.resolvedAt);
  return (
    <>
      {prefix}
      {formatDuration(elapsedFor(ticket, now))}
    </>
  );
}

export function LiveSlaCell({ ticket }) {
  const now = useVisibleClock(!ticket.resolvedAt);
  const overdue = ticket.slaDueAt && now >= Date.parse(ticket.slaDueAt);
  return (
    <td className={overdue ? "ops-overdue" : ""}>
      {slaText(ticket, now)}
      <small className="block-muted">{ticket.slaTargetMinutes}m target</small>
    </td>
  );
}

export function LiveSuperAdminRowCells({ item }) {
  const nowMs = useVisibleClock(item.status !== "resolved");
  const startMs = new Date(item.startedAt || item.createdAt).getTime();
  const isResolved = item.status === "resolved";
  const durationMs = isResolved
    ? (item.resolutionDurationMs ?? (item.resolvedAt ? new Date(item.resolvedAt).getTime() - startMs : 0))
    : nowMs - startMs;
  const targetMins = item.slaTargetMinutes || 30;
  const dueMs = item.slaDueAt ? Date.parse(item.slaDueAt) : startMs + targetMins * 60000;
  const endMs = isResolved && item.resolvedAt ? Date.parse(item.resolvedAt) : nowMs;
  const late = endMs > dueMs;

  return (
    <>
      <td>
        <code className={isResolved ? "" : "live-timer-pill"}>{formatDuration(durationMs)}</code>
      </td>
      <td>
        <span className={`pill ${late ? "pill-critical" : "pill-resolved"}`}>
          {isResolved ? (late ? "SLA Missed" : "SLA Met") : late ? "OVERDUE" : "On Track"} · {targetMins}m
        </span>
      </td>
    </>
  );
}
