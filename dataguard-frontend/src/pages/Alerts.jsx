import { useEffect, useState } from "react";
import { getAlerts } from "../api/alerts";
import AlertTable from "../components/AlertTable";
import AlertDetails from "../components/AlertDetails";
import { normalizeArray } from "../utils/constants";

export default function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [severity, setSeverity] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    try {
      const data = await getAlerts({ severity, status });
      setAlerts(normalizeArray(data));
      setError("");
    } catch (e) {
      setError(e.message);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [severity, status]);

  return (
    <div>
      {error && <div className="api-notice"><strong>Unable to load alerts</strong><span>{error}</span><button onClick={load}>Retry</button></div>}
      <section className="card">
        <div className="toolbar">
          <div><strong>{alerts.length} alerts</strong><span className="toolbar-muted">Detected security events</span></div>
          <div className="filters">
            <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option value="">All severity</option><option value="critical">Critical</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="">All status</option><option value="open">Open</option><option value="investigating">Investigating</option><option value="resolved">Resolved</option><option value="dismissed">Dismissed</option>
            </select>
            <button className="button secondary small" onClick={load}>↻ Refresh</button>
          </div>
        </div>
        {loading ? <div className="loading-block">Loading alerts...</div> : <AlertTable alerts={alerts} onSelect={setSelected} />}
      </section>
      {selected && <AlertDetails alert={selected} onClose={() => setSelected(null)} onUpdated={(updated) => { setSelected(updated); load(); }} />}
    </div>
  );
}
