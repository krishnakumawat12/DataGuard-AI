import { useState } from "react";
import { apiRequest } from "../api";

export default function AddUser({ onUserAdded }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "IT",
    role: "Employee",
    is_active: true,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await apiRequest("/api/users", {
        method: "POST",
        body: JSON.stringify(form),
      });

      setMessage("User added successfully!");
      setForm({
        name: "",
        email: "",
        department: "IT",
        role: "Employee",
        is_active: true,
      });

      if (onUserAdded) onUserAdded();
    } catch (error) {
      setMessage("Error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{
      background: "#111827",
      padding: "20px",
      borderRadius: "12px",
      marginBottom: "20px",
      color: "white"
    }}>
      <h2>Add New User</h2>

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

      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add User"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "6px",
  border: "1px solid #374151",
  boxSizing: "border-box",
};
