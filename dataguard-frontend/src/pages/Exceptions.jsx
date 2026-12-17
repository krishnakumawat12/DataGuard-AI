import { useEffect, useState } from "react";
import { createException, deleteException, getExceptions } from "../api/exceptions";
import { normalizeArray, pick } from "../utils/constants";

export default function Exceptions() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", reason: "", expires_at: "" });
  const [error, setError] = useState("");

  const load = () => getExceptions().then((d) => setItems(normalizeArray(d))).catch((e) => setError(e.message));
  useEffect(load, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createException(form);
      setForm({ name: "", reason: "", expires_at: "" });
      load();
    } catch (err) { setError(err.message); }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this exception?")) return;
    try { await deleteException(id); load(); } catch (err) { setError(err.message); }
  };

  return <div className="two-column exceptions-layout">
    <section className="card">
      {error && <div className="api-notice"><strong>Exception API error</strong><span>{error}</span></div>}
      <div className="section-heading"><div><h2>Approved exceptions</h2><p>Policies temporarily excluded from detection</p></div><button className="button secondary small" onClick={load}>↻ Refresh</button></div>
      <div className="exception-list">
        {items.map((item, i) => <div className="exception-card" key={item.id ?? i}><div className="exception-icon">✓</div><div className="exception-content"><strong>{pick(item, ["name", "title"], "Exception")}</strong><p>{pick(item, ["reason", "description"], "No reason provided.")}</p><small>Expires: {pick(item, ["expires_at", "expiry"], "Not specified")}</small></div><button className="icon-danger" onClick={() => remove(item.id)}>×</button></div>)}
        {!items.length && <div className="empty-state"><strong>No approved exceptions</strong><span>Create one using the form.</span></div>}
      </div>
    </section>
    <section className="card form-card">
      <div className="section-heading"><div><h2>Add exception</h2><p>Create an approved temporary exception</p></div></div>
      <form onSubmit={submit}>
        <label>Name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Backup service" /></label>
        <label>Reason<textarea required value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} placeholder="Why should this activity be allowed?" /></label>
        <label>Expires at<input type="datetime-local" value={form.expires_at} onChange={(e) => setForm({ ...form, expires_at: e.target.value })} /></label>
        <button className="button primary" type="submit">Create exception</button>
      </form>
    </section>
  </div>;
}
