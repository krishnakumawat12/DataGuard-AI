const titles = {
  dashboard: ["Security Overview", "Real-time security monitoring and risk intelligence"],
  alerts: ["Security Alerts", "Review, investigate, and manage detected threats"],
  users: ["Users", "Monitor user activity and risk posture"],
  "user-details": ["User Details", "Activity, risk signals, and security history"],
  files: ["Files", "Track sensitive files and access activity"],
  exceptions: ["Approved Exceptions", "Manage approved security policy exceptions"]
};

export default function Header({ onMenu, socketConnected, page }) {
  const [title, subtitle] = titles[page] || titles.dashboard;
  return (
    <header className="topbar">
      <button className="menu-button" onClick={onMenu}>☰</button>
      <div className="page-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="topbar-actions">
        <div className={`live-status ${socketConnected ? "online" : ""}`}>
          <span className="status-dot" />
          {socketConnected ? "Live" : "Offline"}
        </div>
        <button className="icon-button" title="Notifications">♢</button>
        <div className="profile">
          <div className="avatar">A</div>
          <div className="profile-text">
            <strong>Security Analyst</strong>
            <span>Analyst</span>
          </div>
        </div>
      </div>
    </header>
  );
}
