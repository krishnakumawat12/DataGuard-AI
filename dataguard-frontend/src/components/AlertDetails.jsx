import { useEffect, useState } from "react";
import { getAlert, updateAlert } from "../api/alerts";
import SeverityBadge from "./SeverityBadge";
import { pick } from "../utils/constants";

export default function AlertDetails({ alert, onClose, onUpdated }) {
  const [detail, setDetail] = useState(alert);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!alert?.id) return;
    getAlert(alert.id).then(setDetail).catch(() => {});
  }, [alert]);

  if (!alert) return null;

  const updateStatus = async (status) => {
    if (!detail.id) return;
    setLoading(true);
    try {
      const updated = await updateAlert(detail.id, { status });
      setDetail(updated);
      onUpdated?.(updated);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const reasons = pick(detail, ["detection_reasons", "reasons", "proof"], []);
  const reasonList = Array.isArray(reasons) ? reasons : [reasons];

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="details-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <span className="eyebrow">ALERT DETAILS</span>
            <h2>{pick(detail, ["title", "name"], "Security Alert")}</h2>
          </div>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="drawer-scroll">
          <div className="detail-severity">
            <SeverityBadge severity={pick(detail, ["severity", "level"], "info")} />
            <span>{pick(detail, ["status", "state"], "Open")}</span>
          </div>

          <section className="detail-section">
            <h3>Event information</h3>
            <div className="detail-grid">
              <Detail label="User" value={pick(detail, ["user_name", "username", "user"])} />
              <Detail label="File" value={pick(detail, ["file_name", "file"])} />
              <Detail label="Action" value={pick(detail, ["action", "event_type"])} />
              <Detail label="Destination" value={pick(detail, ["destination", "target"])} />
              <Detail label="Risk score" value={pick(detail, ["risk_score", "score"])} />
              <Detail label="Detected" value={pick(detail, ["created_at", "timestamp", "detected_at"])} />
            </div>
          </section>

          <section className="detail-section">
            <h3>Detection reasons</h3>
            <ul className="reason-list">
              {reasonList.filter(Boolean).map((reason, i) => <li key={i}>{String(reason)}</li>)}
              {!reasonList.filter(Boolean).length && <li>No detection proof provided.</li>}
            </ul>
          </section>

          <section className="detail-section">
            <h3>Suggested response</h3>
            <div className="response-box">{pick(detail, ["suggested_response", "recommendation", "response"], "Review the event and investigate the associated user activity.")}</div>
          </section>
        </div>

        <div className="drawer-actions">
          <button className="button secondary" disabled={loading} onClick={() => updateStatus("dismissed")}>Dismiss</button>
          <button className="button primary" disabled={loading} onClick={() => updateStatus("resolved")}>{loading ? "Updating..." : "Mark resolved"}</button>
        </div>
      </aside>
    </div>
  );
}

function Detail({ label, value }) {
  return <div className="detail-item"><span>{label}</span><strong>{String(value)}</strong></div>;
}
