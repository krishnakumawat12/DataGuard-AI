import { useEffect, useState } from "react";
import { getFiles } from "../api/files";
import { normalizeArray, pick } from "../utils/constants";

export default function Files() {
  const [files, setFiles] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    getFiles().then((data) => setFiles(normalizeArray(data))).catch((e) => setError(e.message)).finally(() => setLoading(false));
  };
  useEffect(load, []);

  return <section className="card">
    {error && <div className="api-notice"><strong>Unable to load files</strong><span>{error}</span><button onClick={load}>Retry</button></div>}
    <div className="section-heading"><div><h2>Protected files</h2><p>File sensitivity, access, and monitoring status</p></div><button className="button secondary small" onClick={load}>↻ Refresh</button></div>
    {loading ? <div className="loading-block">Loading files...</div> : <div className="table-wrap"><table className="data-table"><thead><tr><th>File</th><th>Sensitivity</th><th>Owner</th><th>Permissions</th><th>Last activity</th><th>Status</th></tr></thead><tbody>
      {files.map((file, i) => <tr key={file.id ?? i}><td><div className="file-name"><span className="file-icon">□</span><strong>{pick(file, ["name", "file_name"], "Unnamed file")}</strong></div></td><td><span className="sensitivity">{pick(file, ["sensitivity", "classification"], "Unknown")}</span></td><td>{pick(file, ["owner", "owner_name"], "—")}</td><td>{pick(file, ["permissions", "access"], "—")}</td><td>{pick(file, ["last_activity", "updated_at", "last_accessed"], "—")}</td><td><span className="status-text">{pick(file, ["status"], "Monitored")}</span></td></tr>)}
    </tbody></table>{!files.length && <div className="empty-state"><strong>No files returned</strong></div>}</div>}
  </section>;
}
