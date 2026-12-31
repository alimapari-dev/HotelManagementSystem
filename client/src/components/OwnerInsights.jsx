import { useState } from "react";
import { Link } from "react-router-dom";
import { formatDepartment, formatPriority } from "../utils/displayLabels.js";

const priorities = ["critical", "high", "medium", "low"];
const teamLabels = { frontdesk: "Front desk", housekeeping: "Housekeeping", maintenance: "Maintenance", electrician: "Electrical", plumber: "Plumbing", it: "IT", kitchen: "Kitchen" };

export default function OwnerInsights({ data }) {
  const [breakdown, setBreakdown] = useState("priority");
  const open = data.totalOpenIssues;
  const resolved = data.resolvedCount;
  const total = open + resolved;
  const resolvedShare = total ? Math.round(resolved / total * 100) : 0;
  const rows = breakdown === "priority"
    ? priorities.map(label => ({ label, count: data.openIssuesBySeverity[label] || 0 }))
    : [...data.openIssuesByTeam].sort((a, b) => b.count - a.count);
  const largest = Math.max(1, ...rows.map(row => row.count));

  return <section className="owner-insights" aria-label="Service insights">
    <article className="panel-card owner-resolution">
      <div className="card-header-row"><h2>Resolution progress</h2><Link to="/super-admin/analytics">Full report</Link></div>
      <div className="owner-resolution-body">
        <div className="owner-donut" role="img"
          aria-label={total ? `${resolved} resolved and ${open} open tickets. ${resolvedShare}% resolved.` : "No tickets recorded."}
          style={{
            "--resolved-angle": `${total ? resolved / total * 360 : 0}deg`,
            "--open-color": total ? "var(--owner-chart-open, #b39668)" : "var(--owner-chart-empty, #ffffff12)",
          }}>
          <div><strong>{total ? resolvedShare + "%" : "—"}</strong><span>{total ? "resolved" : "No tickets"}</span></div>
        </div>
        <div className="owner-chart-legend">
          <Link to="/super-admin/tickets?status=resolved"><i className="resolved-dot" aria-hidden="true"/><span>Resolved</span><strong>{resolved}</strong></Link>
          <Link to="/super-admin/tickets?active=true"><i className="open-dot" aria-hidden="true"/><span>Open</span><strong>{open}</strong></Link>
          <p>{data.averageResolutionMinutes == null ? "Resolution time appears after the first completed ticket." : <>Average resolution <strong>{data.averageResolutionMinutes} min</strong></>}</p>
        </div>
      </div>
      <p className="owner-chart-caption">All recorded tickets</p>
    </article>

    <article className="panel-card owner-distribution">
      <div className="card-header-row"><h2>Open ticket distribution</h2>
        <div className="owner-chart-toggle" role="group" aria-label="Group open tickets">
          <button type="button" aria-pressed={breakdown === "priority"} onClick={() => setBreakdown("priority")}>Priority</button>
          <button type="button" aria-pressed={breakdown === "team"} onClick={() => setBreakdown("team")}>Team</button>
        </div>
      </div>
      {open ? <ul className="owner-bar-chart" aria-label={breakdown === "priority" ? "Open tickets by priority" : "Open tickets by team"}>
        {rows.map(row => <li key={row.label}>
          <Link to={"/super-admin/tickets?" + new URLSearchParams({ active: "true", [breakdown]: row.label })}
            title={`${row.count} open tickets · ${breakdown === "team" ? teamLabels[row.label] || formatDepartment(row.label) : formatPriority(row.label)}`}>
            <span className="owner-bar-name">{breakdown === "team" ? teamLabels[row.label] || formatDepartment(row.label) : formatPriority(row.label)}</span>
            <span className="owner-bar-track" aria-hidden="true"><i style={{ width: `${row.count / largest * 100}%` }} /></span>
            <strong>{row.count}</strong>
          </Link>
        </li>)}
      </ul> : <p className="owner-chart-empty">All clear. No open tickets.</p>}
      <p className="owner-chart-caption" aria-live="polite">{open ? "Select a bar to view the matching tickets" : "New service requests will appear here"}</p>
    </article>
  </section>;
}
