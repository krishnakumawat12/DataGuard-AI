const navItems = [
  { id: "dashboard", icon: "▦", label: "Dashboard" },
  { id: "alerts", icon: "◉", label: "Alerts" },
  { id: "users", icon: "♙", label: "Users" },
  { id: "files", icon: "□", label: "Files" },
  { id: "exceptions", icon: "✓", label: "Exceptions" }
];

export default function Sidebar({ page, onNavigate, mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">D</div>
          <div>
            <strong>DataGuard</strong>
            <span>Security Center</span>
          </div>
          <button className="mobile-close" onClick={onClose}>×</button>
        </div>

        <div className="nav-label">MONITORING</div>
        <nav>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${page === item.id || (page === "user-details" && item.id === "users") ? "active" : ""}`}
              onClick={() => onNavigate(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="security-mini">
            <div className="shield">✓</div>
            <div>
              <strong>Protection active</strong>
              <span>Monitoring all activity</span>
            </div>
          </div>
          <div className="version">DataGuard v1.0</div>
        </div>
      </aside>
    </>
  );
}
