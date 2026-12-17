import SeverityBadge from "./SeverityBadge";
import { pick } from "../utils/constants";

export default function AlertTable({ alerts = [], onSelect }) {
  if (!alerts.length) {
    return <div className="empty-state"><div className="empty-icon">✓</div><strong>No alerts found</strong><span>Your backend returned no alerts for this view.</span></div>;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Severity</th><th>Alert</th><th>User</th><th>File</th><th>Risk</th><th>Status</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {alerts.map((alert, index) => (
            <tr key={alert.id ?? index} onClick={() => onSelect?.(alert)}>
              <td><SeverityBadge severity={pick(alert, ["severity", "level"], "info")} /></td>
              <td><div className="primary-cell">{pick(alert, ["title", "name", "alert_type"], "Security event")}<small>{pick(alert, ["description", "reason"], "")}</small></div></td>
              <td>{pick(alert, ["user_name", "username", "user"], "Unknown")}</td>
              <td>{pick(alert, ["file_name", "file"], "—")}</td>
              <td><span className={`risk-score ${Number(pick(alert, ["risk_score", "score"], 0)) >= 80 ? "risk-danger" : ""}`}>{pick(alert, ["risk_score", "score"], 0)}</span></td>
              <td><span className="status-text">{pick(alert, ["status", "state"], "Open")}</span></td>
              <td><button className="text-button" onClick={(e) => { e.stopPropagation(); onSelect?.(alert); }}>View</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
