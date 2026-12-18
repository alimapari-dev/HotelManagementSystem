import { useCallback, useEffect, useState } from "react";
import PortalLayout from "../components/PortalLayout.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";

function formatMs(ms) {
  if (!Number.isFinite(ms)) return "—";
  const sec = Math.round(ms / 1000);
  if (sec < 60) return `${sec}s`;
  const min = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${min}m ${rem}s`;
}

export default function SuperAdminAnalytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/api/super-admin/analytics");
      setData(res.data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load reports."));
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  return (
    <PortalLayout
      panel="super_admin"
      title="Performance reports"
      subtitle="Ticket response times, service deadlines and team performance"
    >
      {error && <div role="alert" className="editor-error-banner">{error} <button type="button" onClick={loadAnalytics}>Retry</button></div>}
      {loading && !data ? (
        <div className="skeleton-card">Loading analytics…</div>
      ) : data ? (
        <>
          <div className="kpi-grid">
            <div className="kpi-card glass-card">
              <span className="kpi-label">Average resolution</span>
              <strong className="kpi-value">{data.avgResolutionMinutes} min</strong>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label">Average assignment</span>
              <strong className="kpi-value">{data.avgAssignmentMinutes} min</strong>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label">Resolved on time</span>
              <strong className="kpi-value">{data.slaComplianceRate}%</strong>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label">Fastest Resolution</span>
              <strong className="kpi-value">
                {data.fastestResolution ? formatMs(data.fastestResolution.durationMs) : "—"}
              </strong>
              <small className="muted-text">
                {data.fastestResolution
                  ? `${data.fastestResolution.room}: ${data.fastestResolution.issue}`
                  : "No resolved tickets yet"}
              </small>
            </div>
            <div className="kpi-card glass-card">
              <span className="kpi-label">Slowest Resolution</span>
              <strong className="kpi-value">
                {data.slowestResolution ? formatMs(data.slowestResolution.durationMs) : "—"}
              </strong>
              <small className="muted-text">
                {data.slowestResolution
                  ? `${data.slowestResolution.room}: ${data.slowestResolution.issue}`
                  : "No resolved tickets yet"}
              </small>
            </div>
          </div>

          <div className="two-col-grid">
            <section className="glass-card">
              <h3>Resolution time by issue</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Total</th>
                    <th>Resolved</th>
                    <th>Avg Time</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.categoryPerformance || []).map((c) => (
                    <tr key={c.category}>
                      <td><strong>{c.category}</strong></td>
                      <td>{c.total}</td>
                      <td>{c.resolved}</td>
                      <td>{c.avgMinutes}m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>

            <section className="glass-card">
              <h3>Resolution time by staff</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Staff</th>
                    <th>Assigned</th>
                    <th>Resolved</th>
                    <th>Avg Time</th>
                  </tr>
                </thead>
                <tbody>
                  {(data.staffEfficiency || []).map((s) => (
                    <tr key={s.staffId}>
                      <td><strong>{s.name}</strong></td>
                      <td>{s.total}</td>
                      <td>{s.resolved}</td>
                      <td>{s.avgMinutes}m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        </>
      ) : null}
    </PortalLayout>
  );
}
