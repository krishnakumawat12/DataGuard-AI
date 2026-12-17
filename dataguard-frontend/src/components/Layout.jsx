import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import useAlertSocket from "../hooks/useAlertSocket";

export default function Layout({ page, onNavigate, children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { connected } = useAlertSocket();

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        onNavigate={(p) => {
          onNavigate(p);
          setMobileOpen(false);
        }}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <main className="main-area">
        <Header
          onMenu={() => setMobileOpen(true)}
          socketConnected={connected}
          page={page}
        />
        <div className="content">{children}</div>
      </main>
    </div>
  );
}
