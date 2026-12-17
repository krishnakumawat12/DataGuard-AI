import { useEffect, useState } from "react";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Alerts from "./pages/Alerts";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import Files from "./pages/Files";
import Exceptions from "./pages/Exceptions";
import { getAlerts } from "./api/alerts";

const routes = {
  dashboard: Dashboard,
  alerts: Alerts,
  users: Users,
  files: Files,
  exceptions: Exceptions
};

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [selectedUser, setSelectedUser] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const handleLiveAlert = (event) => {
      const data = event.detail;
      setNotification(data);
      window.setTimeout(() => setNotification(null), 5000);
    };
    window.addEventListener("dataguard:alert", handleLiveAlert);
    return () => window.removeEventListener("dataguard:alert", handleLiveAlert);
  }, []);

  const navigate = (nextPage, params = {}) => {
    if (nextPage === "user-details") {
      setSelectedUser(params.id);
      setPage("user-details");
      return;
    }
    setSelectedUser(null);
    setPage(nextPage);
  };

  const Page = page === "user-details" ? UserDetails : routes[page] || Dashboard;

  return (
    <>
      {notification && (
        <div className="toast">
          <div className="toast-icon">!</div>
          <div>
            <strong>New security alert</strong>
            <span>{notification.title || notification.message || "A new event requires attention."}</span>
          </div>
        </div>
      )}
      <Layout page={page} onNavigate={navigate}>
        <Page
          userId={selectedUser}
          onNavigate={navigate}
          refreshAlerts={getAlerts}
        />
      </Layout>
    </>
  );
}
