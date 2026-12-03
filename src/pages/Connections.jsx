import { useState } from "react";
import { Plug, Settings } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import StatusBadge from "../components/common/StatusBadge";
import Loader from "../components/common/Loader";
import ErrorBanner from "../components/common/ErrorBanner";
import useFetch from "../hooks/useFetch";
import { connectionsApi } from "../services/connections";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const when = (iso) => (iso ? new Date(iso).toLocaleString([], { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "");

export default function Connections() {
  const { user, can } = useAuth();
  const toast = useToast();
  const { data, loading, error, reload } = useFetch(() => connectionsApi.list(), []);
  const [settingsFor, setSettingsFor] = useState(null);
  const [fields, setFields] = useState([]);
  const [values, setValues] = useState({});
  const [settingsBusy, setSettingsBusy] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const toggle = async (c) => {
    const on = c.status === "Connected";
    try { await (on ? connectionsApi.disconnect(c.id) : connectionsApi.connect(c.id)); toast(`${c.name} ${on ? "disconnected" : "connected"}`); reload(); }
    catch (e) { toast(e.message); }
  };

  const openSettings = async (c) => {
    setSettingsFor(c);
    setFields([]);
    setValues({});
    setTestResult(null);
    try {
      const res = await connectionsApi.getSettings(c.id);
      setFields(res.fields || []);
      setValues(res.values || {});
    } catch (e) {
      toast(e.message);
      setSettingsFor(null);
    }
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    setSettingsBusy(true);
    setTestResult(null);
    try {
      const res = await connectionsApi.saveSettings(settingsFor.id, values);
      setValues(res.values || {});
      toast("Settings saved");
    } catch (err) {
      setTestResult({ ok: false, message: err.message });
    } finally {
      setSettingsBusy(false);
    }
  };

  const runTest = async () => {
    setSettingsBusy(true);
    setTestResult(null);
    try {
      await connectionsApi.saveSettings(settingsFor.id, values);
      const res = await connectionsApi.test(settingsFor.id);
      setTestResult(res);
      reload();
    } catch (err) {
      setTestResult({ ok: false, message: err.message });
    } finally {
      setSettingsBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="LEX & MARX / CONNECTIONS" title="Connections" subtitle="Connection status is stored here. Live data exchange with each service is configured separately." />
      <ErrorBanner message={error} onRetry={reload} />
      {!data ? (loading && <Loader />) : (
        <div className="conn-grid">
          {data.map((c) => (
            <section key={c.id} className="card pad conn-card">
              <div className="conn-top"><Plug size={18} /><StatusBadge>{c.status}</StatusBadge></div>
              <h3>{c.name}</h3>
              <p className="muted">{c.description}</p>
              <div className="conn-foot">
                <span className="tiny">{c.lastSync ? `Last sync: ${when(c.lastSync)}` : "Not synced"}</span>
                <div style={{ display: "flex", gap: 6 }}>
                  {user?.role === "Admin" && (
                    <Button icon={Settings} onClick={() => openSettings(c)}>Settings</Button>
                  )}
                  {can("connections.write") && (
                    <Button variant={c.status === "Connected" ? "outline" : "primary"} onClick={() => toggle(c)}>
                      {c.status === "Connected" ? "Disconnect" : c.status === "Setup required" ? "Set up" : "Connect"}
                    </Button>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
      <Modal
        open={!!settingsFor}
        onClose={() => setSettingsFor(null)}
        title={`Settings: ${settingsFor?.name || ""}`}
        footer={
          <>
            <Button onClick={() => setSettingsFor(null)}>Close</Button>
            <Button onClick={runTest} disabled={settingsBusy}>Test connection</Button>
            <Button variant="primary" type="submit" form="conn-settings-form" disabled={settingsBusy}>
              {settingsBusy ? "Saving..." : "Save"}
            </Button>
          </>
        }
      >
        <form id="conn-settings-form" className="form-grid" onSubmit={saveSettings}>
          {fields.map((f) => (
            <label key={f.key} className="span-2">
              {f.label}
              <input
                type={f.secret ? "password" : "text"}
                value={values[f.key] || ""}
                placeholder={f.placeholder || ""}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
              />
            </label>
          ))}
          {testResult && (
            <p className={testResult.ok ? "span-2" : "form-error span-2"} role="alert" style={testResult.ok ? { color: "#1f6b57", fontWeight: 500 } : undefined}>
              {testResult.message}
            </p>
          )}
        </form>
      </Modal>
    </>
  );
}
