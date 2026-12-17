import { severityConfig } from "../utils/constants";

export default function SeverityBadge({ severity }) {
  const key = String(severity || "info").toLowerCase();
  const config = severityConfig[key] || severityConfig.info;
  return <span className={`severity-badge ${config.className}`}>{config.label}</span>;
}
