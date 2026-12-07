import { useState } from "react";
import "./styles/global.css";
import Navbar from "./components/Navbar";
import StudentAuth from "./components/StudentAuth";
import StudentDashboard from "./components/StudentDashboard";
import ExamPortal from "./components/ExamPortal";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";

const API_BASE = "http://localhost:5000/api";

function App() {
  const [page, setPage] = useState("auth");
  const [token, setToken] = useState("");
  const [student, setStudent] = useState(null);
  const [attemptNumber, setAttemptNumber] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [studentsList, setStudentsList] = useState([]);

  const handleLogout = () => {
    setToken("");
    setStudent(null);
    setPage("auth");
  };

  const loadStudentDashboard = async (id, authToken) => {
    const res = await fetch(`${API_BASE}/students/dashboard/${id}`, {
      headers: { "x-auth-token": authToken },
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message);

    setToken(authToken);
    setStudent(data);
    setPage("dashboard");
  };

  const startExam = async () => {
    const res = await fetch(`${API_BASE}/exam/access/${student.examLink}`, {
      headers: { "x-auth-token": token },
    });
    const data = await res.json();

    if (!res.ok) {
      loadStudentDashboard(student.id, token);
      return alert(data.message);
    }

    setAttemptNumber(data.attempt);
    setQuestions(data.questions);
    setPage("exam");
  };

  const loadAdminDashboard = async (adminToken) => {
    const res = await fetch(`${API_BASE}/admin/students`, {
      headers: { "x-auth-token": adminToken },
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message);

    setToken(adminToken);
    setStudentsList(data);
    setPage("adminDashboard");
  };

  return (
    <div className="container">
      <Navbar token={token} setPage={setPage} handleLogout={handleLogout} />

      {page === "auth" && (
        <StudentAuth apiBase={API_BASE} onLoginSuccess={loadStudentDashboard} />
      )}

      {page === "dashboard" && student && (
        <StudentDashboard
          apiBase={API_BASE}
          token={token}
          student={student}
          refreshDashboard={loadStudentDashboard}
          onStartExam={startExam}
        />
      )}

      {page === "exam" && (
        <ExamPortal
          apiBase={API_BASE}
          token={token}
          student={student}
          attemptNumber={attemptNumber}
          questions={questions}
          onExamSubmitted={loadStudentDashboard}
        />
      )}

      {page === "adminLogin" && (
        <AdminLogin
          apiBase={API_BASE}
          onAdminLoginSuccess={loadAdminDashboard}
        />
      )}

      {page === "adminDashboard" && (
        <AdminDashboard
          apiBase={API_BASE}
          token={token}
          studentsList={studentsList}
          refreshAdmin={loadAdminDashboard}
        />
      )}
    </div>
  );
}

export default App;
