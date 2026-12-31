import { useCallback, useEffect, useState } from "react";
import PortalLayout from "../components/PortalLayout.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";
import { formatPermission } from "../utils/displayLabels.js";

export default function SuperAdminPermissions() {
  const { showSuccess, showError } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [roles, setRoles] = useState([]);
  const [allPerms, setAllPerms] = useState([]);

  const loadPermissions = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/api/super-admin/permissions");
      setRoles(data.roles || []);
      setAllPerms(data.allPermissions || []);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load permissions."));
    } finally { setLoading(false); }
  }, [showError]);

  useEffect(() => {
    loadPermissions();
  }, [loadPermissions]);

  async function togglePermission(roleDoc, perm) {
    if (roleDoc.locked || saving) return;
    const exists = roleDoc.permissions.includes(perm);
    const nextPerms = exists
      ? roleDoc.permissions.filter((p) => p !== perm)
      : [...roleDoc.permissions, perm];

    setSaving(true);
    try {
      const { data } = await api.put(`/api/super-admin/permissions/${roleDoc.role}`, {
        permissions: nextPerms,
      });
      setRoles((prev) => prev.map((r) => (r.role === roleDoc.role ? data : r)));
      showSuccess(`Updated ${roleDoc.role} permissions.`);
    } catch (err) {
      showError(getApiErrorMessage(err, "Could not update permissions."));
    } finally { setSaving(false); }
  }

  return (
    <PortalLayout
      panel="super_admin"
      title="Roles & Permissions"
      subtitle="Choose which tasks each team can perform"
    >
      {loading && <p role="status">Loading permissions...</p>}
      {error && <div role="alert" className="editor-error-banner">{error} <button type="button" onClick={loadPermissions}>Retry</button></div>}
      <div className="card-stack">
        {roles.map((r) => (
          <section key={r.role} className="glass-card">
            <div className="card-header-row">
              <div>
                <h3>{r.label}</h3>
                <small className="muted-text">{r.locked ? "Full property access (locked)" : "Configurable team access"}</small>
              </div>
              {r.locked && <span className="role-chip">Fixed permissions</span>}
            </div>
            <div className="perm-grid">
              {allPerms
                .filter((p) => r.role === "super_admin" || (!p.startsWith("owner.") && (p !== "ops.tour.publish" || r.role === "admin")))
                .map((perm) => {
                  const checked = r.permissions.includes(perm);
                  return (
                    <label key={perm} className="perm-check">
                      <input
                        type="checkbox"
                        disabled={r.locked || saving || loading}
                        checked={checked}
                        onChange={() => togglePermission(r, perm)}
                      />
                      <span>{formatPermission(perm)}</span>
                    </label>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
    </PortalLayout>
  );
}
