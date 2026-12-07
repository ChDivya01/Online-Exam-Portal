import { useState } from "react";
import "../styles/Auth.css";

function AdminLogin({ apiBase, onAdminLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(`${apiBase}/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message);

    onAdminLoginSuccess(data.token);
  };

  return (
    <form className="card admin-box" onSubmit={handleLogin} autoComplete="off">
      <h3>Admin Login</h3>
      <input
        type="email"
        placeholder="Admin Email (admin@exam.com)"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="off"
        required
      />
      <input
        type="password"
        placeholder="Admin Password (admin123)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="new-password"
        required
      />
      <button type="submit">Login as Admin</button>
    </form>
  );
}

export default AdminLogin;
