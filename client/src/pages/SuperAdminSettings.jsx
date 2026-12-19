import { useCallback, useEffect, useState } from "react";
import PortalLayout from "../components/PortalLayout.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { api, getApiErrorMessage } from "../utils/api.js";

export default function SuperAdminSettings() {
  const { showSuccess, showError } = useToast();
  const [settings, setSettings] = useState(null);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const loadSettings = useCallback(async () => {
    setError("");
    try {
      const { data } = await api.get("/api/super-admin/settings");
      setSettings(data);
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load hotel settings."));
    }
  }, []);
  useEffect(() => { loadSettings(); }, [loadSettings]);

  async function handleSave(e) {
    e.preventDefault();
    try {
      setSaving(true);
      const { data } = await api.put("/api/super-admin/settings", settings);
      setSettings(data);
      showSuccess("Global hotel settings saved.");
    } catch (err) {
      showError(getApiErrorMessage(err, "Failed to save settings."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <PortalLayout
      panel="super_admin"
      title="Hotel settings"
      subtitle="Global hotel name, SLA escalation policy, and dining configuration"
    >
      {error && <div role="alert" className="editor-error-banner">{error} <button type="button" onClick={loadSettings}>Retry</button></div>}
      {settings ? (
        <form className="glass-card guest-form-card" onSubmit={handleSave}>
          <label className="login-field">
            <span>Hotel Name</span>
            <input
              type="text"
              value={settings.hotelName || ""}
              onChange={(e) => setSettings((s) => ({ ...s, hotelName: e.target.value }))}
            />
          </label>

          <label className="login-field">
            <span>Hotel timezone offset from UTC (minutes)</span>
            <input type="number" required min={-720} max={840} step={1}
              value={settings.timezoneOffsetMinutes ?? 330}
              onChange={(e) => setSettings((prev) => ({ ...prev, timezoneOffsetMinutes: e.target.valueAsNumber }))} />
          </label>

          <label className="login-field">
            <span>Default Ticket SLA (Minutes)</span>
            <input
              type="number"
              min={5}
              value={settings.defaultSlaMinutes ?? 30}
              onChange={(e) =>
                setSettings((s) => ({ ...s, defaultSlaMinutes: Number(e.target.value) }))
              }
            />
          </label>

          <label className="perm-check">
            <input type="checkbox" disabled={!settings.cloudLabelsAvailable}
              checked={Boolean(settings.cloudLabelsAvailable && settings.aiFloorplanEnabled)}
              onChange={e=>setSettings(s=>({...s,aiFloorplanEnabled:e.target.checked}))}/>
            <span>{settings.cloudLabelsAvailable ? "Allow optional Gemini floor-plan labels. Owners must also opt in for each upload." : "Local floor-plan analysis is available. Configure GEMINI_API_KEY on the server for optional cloud labels."}</span>
          </label>
          <label className="perm-check">
            <input type="checkbox" checked={Boolean(settings.assistedDispatch)}
              onChange={e => setSettings(s => ({ ...s, assistedDispatch: e.target.checked }))} />
            <span>Offer confirmed guest reports to the least busy available specialist. Unclear requests and offers unanswered for five minutes go to the manager.</span>
          </label>

          <label className="perm-check">
            <input
              type="checkbox"
              checked={Boolean(settings.escalationEnabled)}
              onChange={(e) =>
                setSettings((s) => ({ ...s, escalationEnabled: e.target.checked }))
              }
            />
            <span>Enable Automatic 30s SLA Escalation Engine</span>
          </label>

          <label className="perm-check">
            <input
              type="checkbox"
              checked={Boolean(settings.allowGuestCustomDining)}
              onChange={(e) =>
                setSettings((s) => ({ ...s, allowGuestCustomDining: e.target.checked }))
              }
            />
            <span>Allow Guest Custom Dietary Meal Requests</span>
          </label>

          <button type="submit" className="btn-primary-sm" disabled={saving}>
            {saving ? "Saving…" : "Save Global Settings"}
          </button>
        </form>
      ) : !error ? (
        <div className="skeleton-card">Loading settings…</div>
      ) : null}
    </PortalLayout>
  );
}
