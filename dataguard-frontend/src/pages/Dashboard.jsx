import { useCallback, useEffect, useState } from "react";
import { getDashboardSummary, getRiskTrend, getRecentAlerts } from "../api/dashboard";
import StatCard from "../components/StatCard";
import RiskChart from "../components/RiskChart";
import AlertTable from "../components/AlertTable";
import AlertDetails from "../components/AlertDetails";
import { normalizeArray, pick } from "../utils/constants";

export default function Dashboard({ onNavigate }) {
  const [summary, setSummary] = useState({});
  const [trend, setTrend] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [s, t, a] = await Promise.all([
        getDashboardSummary(),
        getRiskTrend(),
        getRecentAlerts()
      ]);
      setSummary(s || {});
      setTrend(t || []);
      setAlerts(normalizeArray(a));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const value = (keys, fallback = 0) => pick(summary, keys, fallback);

  return (
    <div>
      {error && <ApiNotice message={error} onRetry={load} />}
      <div className="stats-grid">
        <StatCard label="Total Events" value={value(["total_events", "events", "total"])} detail="All monitored activity" icon="↗" tone="blue" />
        <StatCard label="Suspicious Events" value={value(["suspicious_events", "suspicious"])} detail="Requires review" icon="!" tone="amber" />
        <StatCard label="Open Alerts" value={value(["open_alerts", "alerts_open"])} detail="Awaiting analyst action" icon="◉" tone="red" />
        <StatCard label="Critical Alerts" value={value(["critical_alerts", "critical"])} detail="Highest priority" icon="!" tone="purple" />
        <StatCard label="High / Medium" value={value(["high_medium_alerts", "high_medium"])} detail="Elevated risk alerts" icon="↯" tone="orange" />
      </div>

      <div className="two-column">
        <section className="card chart-card">
          <div className="section-heading">
            <div><h2>Risk trend</h2><p>Aggregate security risk over time</p></div>
            <span className="period-pill">Recent</span>
          </div>
          {loading ? <div className="loading-block">Loading trend...</div> : <RiskChart data={trend} />}
        </section>

        <section className="card insight-card">
          <div className="section-heading"><div><h2>Security posture</h2><p>Current monitoring summary</p></div></div>
          <Posture summary={summary} />
        </section>
      </div>

      <section className="card">
        <div className="section-heading">
          <div><h2>Recent alerts</h2><p>Latest security detections from DataGuard</p></div>
          <button className="button secondary small" onClick={() => onNavigate("alerts")}>View all alerts →</button>
        </div>
        <AlertTable alerts={alerts.slice(0, 8)} onSelect={setSelected} />
      </section>

      {selected && <AlertDetails alert={selected} onClose={() => setSelected(null)} onUpdated={(a) => { setSelected(a); load(); }} />}
    </div>
  );
}

function Posture({ summary }) {
  const score = Number(pick(summary, ["risk_score", "overall_risk", "posture_score"], 0));
  const label = score >= 80 ? "High risk" : score >= 50 ? "Moderate risk" : "Healthy";
  return (
    <div className="posture">
      <div className="posture-score"><strong>{score}</strong><span>/ 100</span></div>
      <div className="posture-copy"><strong>{label}</strong><span>{pick(summary, ["risk_message", "posture_message"], "Continue monitoring alerts and user activity.")}</span></div>
      <div className="posture-bars">
        <span style={{ width: `${Math.min(score, 100)}%` }} />
      </div>
    </div>
  );
}

function ApiNotice({ message, onRetry }) {
  return <div className="api-notice"><strong>Backend connection issue</strong><span>{message}</span><button onClick={onRetry}>Retry</button></div>;
}
