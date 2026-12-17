import { useEffect, useState } from "react";
import { getUser, getUserActivity, getUserRisk } from "../api/users";
import ActivityTimeline from "../components/ActivityTimeline";
import { normalizeArray, pick } from "../utils/constants";

export default function UserDetails({ userId, onNavigate }) {
  const [user, setUser] = useState({});
  const [activity, setActivity] = useState([]);
  const [risk, setRisk] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    if (!userId) return;
    Promise.all([getUser(userId), getUserActivity(userId), getUserRisk(userId)])
      .then(([u, a, r]) => { setUser(u || {}); setActivity(normalizeArray(a)); setRisk(r || {}); })
      .catch((e) => setError(e.message));
  }, [userId]);

  if (!userId) return <div className="empty-state"><strong>No user selected</strong><button className="button primary" onClick={() => onNavigate("users")}>Back to users</button></div>;

  const score = Number(pick(risk, ["risk_score", "score"], pick(user, ["risk_score", "risk"], 0)));

  return (
    <div>
      {error && <div className="api-notice"><strong>Unable to load user details</strong><span>{error}</span></div>}
      <button className="back-link" onClick={() => onNavigate("users")}>← Back to users</button>
      <div className="profile-banner card">
        <div className="large-avatar profile-avatar">{String(pick(user, ["name", "username"], "U")).charAt(0).toUpperCase()}</div>
        <div className="profile-info"><h2>{pick(user, ["name", "username"], "Unknown user")}</h2><span>{pick(user, ["email", "role"], "—")}</span><small>{pick(user, ["department", "team"], "—")}</small></div>
        <div className="profile-risk"><span>Risk score</span><strong>{score}</strong><small>{score >= 80 ? "High risk" : score >= 50 ? "Moderate" : "Low risk"}</small></div>
      </div>
      <div className="two-column">
        <section className="card"><div className="section-heading"><div><h2>Activity timeline</h2><p>Recent user activity</p></div></div><ActivityTimeline items={activity} /></section>
        <section className="card"><div className="section-heading"><div><h2>Risk signals</h2><p>Factors contributing to user risk</p></div></div><RiskSignals risk={risk} /></section>
      </div>
    </div>
  );
}

function RiskSignals({ risk }) {
  const signals = risk.signals || risk.factors || [];
  if (!Array.isArray(signals) || !signals.length) return <div className="muted-block">No risk factors were returned by the API.</div>;
  return <div className="signal-list">{signals.map((s, i) => <div className="signal" key={i}><span>!</span><div><strong>{typeof s === "string" ? s : pick(s, ["name", "title"], "Risk signal")}</strong><small>{typeof s === "object" ? pick(s, ["description", "details"], "") : ""}</small></div></div>)}</div>;
}
