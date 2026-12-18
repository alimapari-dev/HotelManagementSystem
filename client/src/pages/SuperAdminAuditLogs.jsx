import { useSearchParams } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import PortalLayout from "../components/PortalLayout.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";

export default function SuperAdminAuditLogs() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [logs, setLogs] = useState([]);
  const [actionFilter, setActionFilter] = useState("all");
  const [params] = useSearchParams();
  const [roleFilter, setRoleFilter] = useState(() => params.get("actorRole") === "admin" ? "admin" : "all");

  const loadLogs = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get(
        `/api/super-admin/audit-logs?actionType=${encodeURIComponent(actionFilter)}&actorRole=${encodeURIComponent(roleFilter)}`,
      );
      setLogs(data || []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load activity."));
    } finally { setLoading(false); }
  }, [actionFilter, roleFilter]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <PortalLayout
      panel="super_admin"
      title="Activity log"
      subtitle="See who changed rooms, accounts, settings and ticket overrides"
    >
      <div className="filter-bar glass-card">
        <select aria-label="Action type" value={actionFilter} onChange={(e) => setActionFilter(e.target.value)}>
          <option value="all">All Action Types</option>
          <option value="LAYOUT_PUBLISHED">LAYOUT_PUBLISHED</option>
          <option value="ROOM_CREATED">ROOM_CREATED</option>
          <option value="ROOM_UPDATED">ROOM_UPDATED</option>
          <option value="ROOM_ARCHIVED">ROOM_ARCHIVED</option>
          <option value="ROOM_DELETED">ROOM_DELETED</option>
          <option value="USER_CREATED">USER_CREATED</option>
          <option value="USER_UPDATED">USER_UPDATED</option>
          <option value="ROLE_PERMISSION_UPDATED">ROLE_PERMISSION_UPDATED</option>
          <option value="SETTINGS_UPDATED">SETTINGS_UPDATED</option>
          <option value="TICKET_OVERRIDDEN">Ticket overridden</option>
          <option value="TICKET_PROGRESS">Ticket progress</option>
          <option value="TICKET_ASSIGNED">Ticket assigned</option>
        </select>
        <select aria-label="Staff role" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All Actor Roles</option>
          <option value="super_admin">Super admin</option>
          <option value="admin">Manager</option>
        </select>
      </div>

      {loading && <p role="status">Loading activity...</p>}
      {error && <div role="alert" className="editor-error-banner">{error} <button type="button" onClick={loadLogs}>Retry</button></div>}
      <div className="glass-card table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Actor</th>
              <th>Action</th>
              <th>Resource</th>
              <th>Summary & Reason</th>
            </tr>
          </thead>
          <tbody>
            {!loading && !error && !logs.length && <tr><td colSpan={5}>No activity matches these filters.</td></tr>}
            {(!loading && !error ? logs : []).map((log) => (
              <tr key={log._id}>
                <td>{new Date(log.createdAt).toLocaleString()}</td>
                <td>
                  <strong>{log.actorName}</strong>
                  <small className="block-muted">{log.actorRole === "admin" ? "Manager" : log.actorRole === "super_admin" ? "Super admin" : log.actorRole?.replaceAll("_", " ")}</small>
                </td>
                <td><span className="role-chip">{log.actionType.toLowerCase().replaceAll("_", " ")}</span></td>
                <td>{log.resourceType}</td>
                <td>
                  <span>{log.summary}</span>
                  {log.reason && <small className="block-muted">Reason: {log.reason}</small>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalLayout>
  );
}
