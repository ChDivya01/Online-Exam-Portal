import { useState } from "react";
import "../styles/Auth.css";

function StudentAuth({ apiBase, onLoginSuccess }) {
  const [regName, setRegName] = useState("");
  const [regStudentId, setRegStudentId] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await fetch(`${apiBase}/students/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: regName,
        studentId: regStudentId,
        email: regEmail,
        password: regPassword,
      }),
    });
    const data = await res.json();
    alert(data.message);
    if (res.ok) {
      setRegName("");
      setRegStudentId("");
      setRegEmail("");
      setRegPassword("");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch(`${apiBase}/students/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPassword }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message);

    onLoginSuccess(data.student.id, data.token);
  };

  return (
    <div className="grid-2">
      <form className="card" onSubmit={handleRegister} autoComplete="off">
        <h3>Student Registration</h3>
        <input
          type="text"
          placeholder="Full Name"
          value={regName}
          onChange={(e) => setRegName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Student ID (e.g. STU101)"
          value={regStudentId}
          onChange={(e) => setRegStudentId(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email Address"
          value={regEmail}
          onChange={(e) => setRegEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={regPassword}
          onChange={(e) => setRegPassword(e.target.value)}
          autoComplete="new-password"
          required
        />
        <button type="submit">Register</button>
      </form>

      <form className="card" onSubmit={handleLogin} autoComplete="off">
        <h3>Student Login</h3>
        <input
          type="email"
          placeholder="Email Address"
          value={loginEmail}
          onChange={(e) => setLoginEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={loginPassword}
          onChange={(e) => setLoginPassword(e.target.value)}
          autoComplete="new-password"
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default StudentAuth;
