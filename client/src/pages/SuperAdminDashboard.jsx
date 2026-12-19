import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BedDouble, Clock3, ShieldCheck, Ticket, Utensils } from "lucide-react";
import { useToast } from "../components/ToastProvider.jsx";
import OwnerNavigation from "../components/OwnerNavigation.jsx";
import PortalLayout from "../components/PortalLayout.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { useRoomSocket } from "../utils/useRoomSocket.js";

export default function SuperAdminDashboard() {
  const { showError } = useToast();
  const [analytics, setAnalytics] = useState(null);
  const [activities, setActivities] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadExecutive = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const [anaRes, dashRes] = await Promise.all([
        api.get("/api/super-admin/analytics"),
        api.get("/api/dashboard/summary"),
      ]);
      setAnalytics(anaRes.data);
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
    onUnassigned: ({message}) => showError(message),
    onIssueEscalated: ({message}) => { showError(message); loadExecutive(); },
    onStatusChanged: loadExecutive,
    onDiningPreorderCreated: loadExecutive,
    onDiningPreorderUpdated: loadExecutive,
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
