import { useCallback, useEffect, useState } from "react";
import PortalLayout from "../components/PortalLayout.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { formatDepartment, formatRole } from "../utils/displayLabels.js";

export default function SuperAdminAdmins() {
  const { showSuccess, showError } = useToast();
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const [department, setDepartment] = useState("management");

  const loadAccounts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/api/super-admin/admins");
      setAccounts(data || []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load accounts."));
    } finally { setLoading(false); }
  }, [showError]);

  useEffect(() => {
    loadAccounts();
  }, [loadAccounts]);

  async function handleCreate(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    try {
      await api.post("/api/super-admin/admins", {
        name,
        email,
        password,
        role,
        department,
      });
      showSuccess(`Created ${role} account for ${name}.`);
      setName("");
      setEmail("");
      setPassword("");
      await loadAccounts();
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not create account."));
    } finally { setBusy(false); }
  }

  async function toggleActive(account) {
    if (busy) return;
    setBusy(true);
    try {
      await api.patch(`/api/super-admin/admins/${account._id}`, {
        active: !account.active,
      });
      showSuccess(`${account.name} ${account.active ? "deactivated" : "activated"}.`);
      await loadAccounts();
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update account."));
    } finally { setBusy(false); }
  }

  return (
    <PortalLayout
      panel="super_admin"
      title="Managers and staff"
      subtitle="Create, configure, and deactivate Hotel Manager and Staff accounts"
    >
      <form className="glass-card inline-form" onSubmit={handleCreate}>
        <input
          type="text"
          required
          aria-label="Full name" placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          required
          aria-label="Email" placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          required
          minLength={6}
          aria-label="Account password" placeholder="Password (6+ chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <select aria-label="Account role" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Hotel Manager</option>
          <option value="chef">Executive Chef</option>
          <option value="frontdesk">Front Desk</option>
          <option value="housekeeping">Housekeeping</option>
          <option value="maintenance">Maintenance</option>
          <option value="super_admin">Owner / Super Admin</option>
        </select>
        <select aria-label="Department" value={department} onChange={(e) => setDepartment(e.target.value)}>
          <option value="management">Management</option>
          <option value="frontdesk">Front Desk</option>
          <option value="housekeeping">Housekeeping</option>
          <option value="maintenance">Maintenance</option>
          <option value="electrician">Electrical</option>
          <option value="plumber">Plumbing</option>
          <option value="it">IT & Wi-Fi Support</option>
          <option value="kitchen">Dining & Kitchen</option>
        </select>
        <button type="submit" className="btn-primary-sm" disabled={busy}>
          + Create Account
        </button>
      </form>

      {loading && <p role="status">Loading accounts...</p>}
      {error && <div role="alert" className="editor-error-banner">{error} <button type="button" onClick={loadAccounts}>Retry</button></div>}
      <div className="glass-card table-wrap" style={{ marginTop: "16px" }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Department</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((a) => (
              <tr key={a._id}>
                <td><strong>{a.name}</strong></td>
                <td>{a.email}</td>
                <td><span className="role-chip">{formatRole(a.role)}</span></td>
                <td>{formatDepartment(a.department)}</td>
                <td>
                  <span className={`pill ${a.active ? "pill-ready" : "pill-maintenance"}`}>
                    {a.active ? "Active" : "Deactivated"}
                  </span>
                </td>
                <td>
                  <button
                    type="button"
                    className={a.active ? "btn-danger-sm" : "btn-primary-sm"}
                    disabled={busy || loading}
                    onClick={() => toggleActive(a)}
                  >
                    {a.active ? "Deactivate" : "Reactivate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalLayout>
  );
}
