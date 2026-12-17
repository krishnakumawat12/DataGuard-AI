import { useEffect, useState } from "react";
import { getUsers } from "../api/users";
import { normalizeArray, pick } from "../utils/constants";

export default function Users({ onNavigate }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    getUsers().then((data) => setUsers(normalizeArray(data))).catch((e) => setError(e.message)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  return (
    <section className="card">
      {error && <div className="api-notice"><strong>Unable to load users</strong><span>{error}</span><button onClick={load}>Retry</button></div>}
      <div className="section-heading"><div><h2>Monitored users</h2><p>Identity and risk posture across the environment</p></div><button className="button secondary small" onClick={load}>↻ Refresh</button></div>
      {loading ? <div className="loading-block">Loading users...</div> : (
        <div className="user-grid">
          {users.map((user, i) => {
            const risk = Number(pick(user, ["risk_score", "risk", "score"], 0));
            return <button className="user-card" key={user.id ?? i} onClick={() => onNavigate("user-details", { id: user.id })}>
              <div className="user-card-top"><div className="large-avatar">{String(pick(user, ["name", "username"], "U")).charAt(0).toUpperCase()}</div><span className={`risk-chip ${risk >= 80 ? "danger" : risk >= 50 ? "warning" : "safe"}`}>{risk} risk</span></div>
              <strong>{pick(user, ["name", "username"], "Unknown user")}</strong>
              <span>{pick(user, ["email", "department", "role"], "—")}</span>
              <div className="mini-progress"><span style={{ width: `${Math.min(risk, 100)}%` }} /></div>
            </button>;
          })}
          {!users.length && !loading && <div className="empty-state"><strong>No users returned</strong><span>Connect the FastAPI backend and try again.</span></div>}
        </div>
      )}
    </section>
  );
}
