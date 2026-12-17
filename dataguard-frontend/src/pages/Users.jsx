
import { useEffect, useState } from "react";
import { getUsers, createUser } from "../api/users";
import { normalizeArray, pick } from "../utils/constants";

export default function Users({ onNavigate }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "IT",
    role: "Employee",
    is_active: true,
  });

  const load = () => {
    setLoading(true);
    getUsers()
      .then((data) => setUsers(normalizeArray(data)))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await createUser(form);
      setMessage("User added successfully!");
      setForm({
        name: "",
        email: "",
        department: "IT",
        role: "Employee",
        is_active: true,
      });
      setShowForm(false);
      load();
    } catch (e) {
      setMessage("Failed to add user: " + e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="card">
      {error && (
        <div className="api-notice">
          <strong>Unable to load users</strong>
          <span>{error}</span>
          <button onClick={load}>Retry</button>
        </div>
      )}

      <div className="section-heading">
        <div>
          <h2>Monitored users</h2>
          <p>Identity and risk posture across the environment</p>
        </div>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            className="button secondary small"
            onClick={load}
          >
            ↻ Refresh
          </button>

          <button
            className="button small"
            onClick={() => setShowForm(!showForm)}
          >
            + Add User
          </button>
        </div>
      </div>

      {message && (
        <div className="api-notice">
          <span>{message}</span>
        </div>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          style={{
            padding: "20px",
            marginBottom: "20px",
            border: "1px solid #374151",
            borderRadius: "12px",
          }}
        >
          <h3>Add New User</h3>

          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <input
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
            style={inputStyle}
          />

          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Employee">Employee</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
          </select>

          <button
            className="button"
            type="submit"
            disabled={saving}
          >
            {saving ? "Adding User..." : "Save User"}
          </button>

          <button
            className="button secondary"
            type="button"
            onClick={() => setShowForm(false)}
            style={{ marginLeft: "10px" }}
          >
            Cancel
          </button>
        </form>
      )}

      {loading ? (
        <div className="loading-block">Loading users...</div>
      ) : (
        <div className="user-grid">
          {users.map((user, i) => {
            const risk = Number(
              pick(user, ["risk_score", "risk", "score"], 0)
            );

            return (
              <button
                className="user-card"
                key={user.id ?? i}
                onClick={() =>
                  onNavigate("user-details", { id: user.id })
                }
              >
                <div className="user-card-top">
                  <div className="large-avatar">
                    {String(
                      pick(user, ["name", "username"], "U")
                    )
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <span
                    className={`risk-chip ${
                      risk >= 80
                        ? "danger"
                        : risk >= 50
                        ? "warning"
                        : "safe"
                    }`}
                  >
                    {risk} risk
                  </span>
                </div>

                <strong>
                  {pick(user, ["name", "username"], "Unknown user")}
                </strong>

                <span>
                  {pick(user, ["email", "department", "role"], "—")}
                </span>

                <div className="mini-progress">
                  <span
                    style={{
                      width: `${Math.min(risk, 100)}%`,
                    }}
                  />
                </div>
              </button>
            );
          })}

          {!users.length && !loading && (
            <div className="empty-state">
              <strong>No users returned</strong>
              <span>Connect the FastAPI backend and try again.</span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "6px",
  boxSizing: "border-box",
};
