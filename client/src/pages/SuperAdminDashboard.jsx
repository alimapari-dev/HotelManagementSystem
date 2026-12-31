import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BedDouble, Clock3, ShieldCheck, Ticket, Utensils } from "lucide-react";
import { useToast } from "../components/ToastProvider.jsx";
import OwnerNavigation from "../components/OwnerNavigation.jsx";
import PortalLayout from "../components/PortalLayout.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { formatDuration, slaText } from "../utils/operationsTime.js";
import { useRoomSocket } from "../utils/useRoomSocket.js";
import { useVisibleClock } from "../utils/useVisibleClock.js";

export default function SuperAdminDashboard() {
  const { showError } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [summary, setSummary] = useState(null);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const now = useVisibleClock(Boolean(summary?.ticketQueue?.length));

  const loadExecutive = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [anaRes, dashRes] = await Promise.all([
        api.get("/api/super-admin/analytics"),
        api.get("/api/dashboard/summary"),
      ]);
      setAnalytics(anaRes.data);
      setSummary(dashRes.data);
      setActivities(dashRes.data.activities || []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load the owner overview."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExecutive();
  }, [loadExecutive]);

  const { isReconnecting } = useRoomSocket({
    onIssueCreated: loadExecutive,
    onIssueUpdated: loadExecutive,
    onIssueQueueChanged: loadExecutive,
    onStaffChanged: loadExecutive,
    onUnassigned: ({message}) => showError(message),
    onDueSoon: ticket => showError((ticket.location?.name || "Room") + " · " + ticket.issue + " is due soon"),
    onIssueEscalated: ({message}) => { showError(message); loadExecutive(); },
    onStatusChanged: loadExecutive,
    onPreorderCreated: loadExecutive,
    onPreorderUpdated: loadExecutive,
    onActivityNew: (entry) => setActivities((prev) => [entry, ...prev].slice(0, 30)),
    onReconnect: loadExecutive,
  });

  return (
    <PortalLayout
      panel="super_admin"
      title="Owner tools"
      reconnecting={isReconnecting}
    >
      <OwnerNavigation />
      {error && <div className="editor-error-banner" role="alert">{error} <button type="button" onClick={loadExecutive}>Retry</button></div>}
      {loading && !analytics && <div className="skeleton-card">Loading executive metrics…</div>}

      {analytics && (
        <>
          <div className="kpi-grid owner-metrics">
            <div className="kpi-card glass-card">
              <span className="kpi-label"><BedDouble />Occupancy</span>
              <strong className="kpi-value">{analytics.occupancyRate}%</strong>
              <meter className="occupancy-meter" aria-label="Room occupancy" min="0" max="100" value={analytics.occupancyRate} />
              <small className="muted-text">
                {analytics.occupiedRooms} / {analytics.totalRooms} rooms
              </small>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label"><Ticket />Open tickets</span>
              <strong className="kpi-value">
                {analytics.activeTickets}
              </strong>
              <small className="muted-text">{analytics.resolvedTickets} resolved · {analytics.totalTickets} total</small>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label"><Clock3 />Average resolution time</span>
              <strong className="kpi-value">{analytics.avgResolutionMinutes} min</strong>
              <small className="muted-text">
                Avg Assign: {analytics.avgAssignmentMinutes} min
              </small>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label"><ShieldCheck />Tickets resolved on time</span>
              <strong className="kpi-value">{analytics.slaComplianceRate}%</strong>
              <small className="muted-text">
                Overdue: {analytics.overduePercentage}%
              </small>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label"><Utensils />Dining requests</span>
              <strong className="kpi-value">{analytics.diningStats?.total ?? 0}</strong>
              <small className="muted-text">
                Pending: {analytics.diningStats?.pending ?? 0} · Served:{" "}
                {analytics.diningStats?.served ?? 0}
              </small>
            </div>
          </div>

          <div className="two-col-grid">
            <section className="glass-card">
              <div className="card-header-row">
                <h3>Team performance</h3>
                <Link to="/super-admin/analytics" className="link-inline">
                  Full Analytics
                </Link>
              </div>
              <div className="bar-list">
                {(analytics.departmentPerformance || []).map((d) => {
                  const pct =
                    d.total > 0 ? Math.round((d.resolved / d.total) * 100) : 0;
                  return (
                    <div key={d.department} className="bar-item">
                      <div className="bar-head">
                        <strong>{d.department.toUpperCase()}</strong>
                        <span>
                          {d.resolved}/{d.total} resolved · {d.avgMinutes}m avg
                        </span>
                      </div>
                      <div className="bar-track">
                        <div className="bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="glass-card">
              <h3>Recurring Rooms & Top Issues</h3>
              <div className="split-mini-grid">
                <div>
                  <h4>Rooms with Most Issues</h4>
                  <ul className="clean-list">
                    {(analytics.recurringRooms || []).map((r) => (
                      <li key={r.room} className="clean-list-item">
                        <span>{r.room}</span>
                        <strong>{r.count}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4>Top Issue Topics</h4>
                  <ul className="clean-list">
                    {(analytics.topIssues || []).map((t) => (
                      <li key={t.topic} className="clean-list-item">
                        <span>{t.topic}</span>
                        <strong>{t.count}</strong>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <div className="two-col-grid" style={{ marginTop: "16px" }}>
            <section className="glass-card" style={{ gridColumn: "1 / -1" }}>
              <div className="card-header-row">
                <h3>Live Workflow & SLA Monitor</h3>
                <div style={{ display: "flex", gap: 10 }}>
                  <Link to="/super-admin/tickets" className="link-inline">Manage Tickets</Link>
                  <Link to="/super-admin/ticket-log" className="link-inline">Command Center</Link>
                </div>
              </div>
              {summary?.overdueTickets > 0 && (
                <p className="ops-overdue" style={{ marginBottom: 10 }}>
                  ⚠ {summary.overdueTickets} active {summary.overdueTickets === 1 ? "ticket is" : "tickets are"} overdue past SLA deadline!
                </p>
              )}
              {!summary?.ticketQueue?.length ? (
                <p className="empty-state">All guest requests are resolved on time.</p>
              ) : (
                <div className="table-wrap"><table className="data-table">
                  <thead>
                    <tr>
                      <th>Ticket</th>
                      <th>Room / Location</th>
                      <th>Issue</th>
                      <th>Assigned Staff</th>
                      <th>Status</th>
                      <th>Elapsed</th>
                      <th>SLA Compliance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.ticketQueue.slice(0, 10).map((t) => {
                      const overdue = t.slaDueAt && now >= Date.parse(t.slaDueAt);
                      return (
                        <tr key={t.id}>
                          <td><Link to={`/super-admin/tickets?ticket=${t.id}`}>{t.reference || t.id.slice(-6)}</Link></td>
                          <td>
                            {t.roomId ? (
                              <Link to={`/super-admin/digital-twin?roomId=${t.roomId}`}>{t.location?.name || "Room"}</Link>
                            ) : (t.location?.name || "Location")}
                            {t.location?.floor != null && <small className="block-muted">Floor {t.location.floor}</small>}
                          </td>
                          <td>{t.title}<small className="block-muted">{t.category}{t.source === "voice" ? " · Voice AI" : ""}</small></td>
                          <td>{t.assignee || <span className="ops-overdue">Unassigned</span>}<small className="block-muted">{t.team}</small></td>
                          <td><span className={`pill pill-${t.status}`}>{t.status.replaceAll("_", " ")}</span></td>
                          <td><code>{formatDuration(Math.max(0, now - Date.parse(t.startedAt || t.createdAt)))}</code></td>
                          <td className={overdue ? "ops-overdue" : ""}>
                            {slaText(t, now)}<small className="block-muted">{t.slaTargetMinutes}m target</small>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table></div>
              )}
            </section>

            <section className="glass-card">
              <h3>Staff progress</h3>
              <div className="table-wrap"><table className="data-table">
                <thead>
                  <tr>
                    <th>Staff</th>
                    <th>Assigned</th>
                    <th>Resolved</th>
                    <th>Avg Time</th>
                  </tr>
                </thead>
                <tbody>
                  {(analytics.staffEfficiency || []).map((s) => (
                    <tr key={s.staffId}>
                      <td>{s.name}</td>
                      <td>{s.total}</td>
                      <td>{s.resolved}</td>
                      <td>{s.avgMinutes}m</td>
                    </tr>
                  ))}
                </tbody>
              </table></div>
            </section>

            <section className="glass-card">
              <h3>Live Hotel Activity</h3>
              {activities.length === 0 ? (
                <p className="empty-state">No live events yet.</p>
              ) : (
                <ul className="clean-list">
                  {activities.slice(0, 8).map((act) => (
                    <li key={act.id} className="clean-list-item">
                      <span>{act.message}</span>
                      <small className="muted-text">
                        {new Date(act.createdAt).toLocaleTimeString()}
                      </small>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </PortalLayout>
  );
}
