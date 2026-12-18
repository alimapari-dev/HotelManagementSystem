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
  const [range, setRange] = useState({});
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const loadAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setData(null);
      setError("");
      const res = await api.get("/api/super-admin/analytics", { params: range });
      setData(res.data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load reports."));
    } finally { setLoading(false); }
  }, [range]);

  useEffect(() => {
    loadAnalytics();
  }, [loadAnalytics]);

  return (
    <PortalLayout
      panel="super_admin"
      title="Performance reports"
      subtitle="Ticket response times, service deadlines and team performance"
    >
      <form className="row-actions glass-card" onSubmit={e => {
        e.preventDefault();
        setRange(Object.fromEntries(new FormData(e.currentTarget)));
      }} onReset={() => setRange({})}>
        <label>From <input type="date" name="from" /></label>
        <label>Through <input type="date" name="to" /></label>
        <button disabled={loading} className="btn-primary-sm">Apply dates</button>
        <button disabled={loading} className="btn-ghost-sm" type="reset">All dates</button>
        <small>Hotel dates use ticket creation and meal service days.</small>
      </form>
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

          <section className="glass-card" style={{overflowX: "auto"}}>
            <h3>Waiting and work time</h3>
            <p>Average time waiting · {formatMs(data.avgWaitingMs)} &nbsp; Average time in progress · {formatMs(data.avgWorkMs)}</p>
            <small>Based on {data.measured} resolved tickets with recorded work. Waiting includes all time outside the in-progress stage.</small>
            <h3>Dining by service</h3>
            <table className="data-table">
              <thead><tr><th>Meal</th><th>Orders</th><th>Servings*</th><th>Served</th><th>Declined</th><th>Average time to ready</th></tr></thead>
              <tbody>{data.diningStats.byService.map(row => <tr key={row.service}>
                <td>{row.service}</td><td>{row.orders}</td><td>{row.servings}</td><td>{row.served}</td>
                <td>{row.declined}</td><td>{formatMs(row.avgReadyMs)}</td>
              </tr>)}</tbody>
            </table>
            <small>* Servings exclude declined orders.</small>
          </section>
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
