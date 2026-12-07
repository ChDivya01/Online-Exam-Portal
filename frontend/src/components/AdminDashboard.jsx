import { useState } from "react";
import "../styles/Dashboard.css";

function AdminDashboard({ apiBase, token, studentsList, refreshAdmin }) {
  const [filter, setFilter] = useState("all");
  const [selectedPhoto, setSelectedPhoto] = useState("");

  const generateLink = async (id) => {
    const res = await fetch(`${apiBase}/admin/generate-link/${id}`, {
      method: "POST",
      headers: { "x-auth-token": token },
    });
    const data = await res.json();
    alert(data.message);
    if (res.ok) refreshAdmin(token);
  };

  const filteredStudents = studentsList.filter((s) => {
    if (filter === "completed") return s.examCompleted;
    if (filter === "pending") return !s.examCompleted;
    return true;
  });

  return (
    <div className="card">
      <h3>Admin Dashboard – Student & Examination Monitoring</h3>
      <button onClick={() => refreshAdmin(token)}>Refresh List</button>
      <button onClick={() => setFilter("all")}>
        All ({studentsList.length})
      </button>
      <button onClick={() => setFilter("completed")}>
        Completed ({studentsList.filter((s) => s.examCompleted).length})
      </button>
      <button onClick={() => setFilter("pending")}>
        Not Completed ({studentsList.filter((s) => !s.examCompleted).length})
      </button>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student ID & Name</th>
              <th>Email</th>
              <th>Camera / ID Card</th>
              <th>Exam Link & Status</th>
              <th>Opens</th>
              <th>Exam Status</th>
              <th>Scores (A/R/L/Total)</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((s) => {
              const isPass =
                s.aptitudeScore >= 3 &&
                s.reasoningScore >= 3 &&
                s.logicalScore >= 3;

              return (
                <tr key={s.id}>
                  <td>
                    <strong>{s.studentId}</strong>
                    <br />
                    {s.name}
                  </td>
                  <td>{s.email}</td>
                  <td>
                    Cam: {s.cameraVerified ? "Verified" : "No"}
                    <br />
                    {s.idCardPhoto ? (
                      <button onClick={() => setSelectedPhoto(s.idCardPhoto)}>
                        View ID Photo
                      </button>
                    ) : (
                      "Not Uploaded"
                    )}
                  </td>
                  <td>
                    {s.examLink || "Not Generated"}
                    <br />
                    <strong>
                      {s.linkOpenCount >= 2
                        ? "Blocked (Max 2 Reached)"
                        : "Active"}
                    </strong>
                  </td>
                  <td>{s.linkOpenCount} / 2</td>
                  <td>{s.examCompleted ? "Completed" : "Not Completed"}</td>
                  <td>
                    {s.examCompleted
                      ? `A:${s.aptitudeScore} | R:${s.reasoningScore} | L:${s.logicalScore} | Total:${s.totalScore}`
                      : "-"}
                  </td>
                  <td>
                    {!s.examCompleted ? (
                      "-"
                    ) : isPass ? (
                      <span className="status-pass">Pass</span>
                    ) : (
                      <span className="status-fail">Fail</span>
                    )}
                  </td>
                  <td>
                    <button onClick={() => generateLink(s.id)}>
                      Generate Link
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedPhoto && (
        <div className="modal" onClick={() => setSelectedPhoto("")}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Student ID Card Photo</h3>
            <img src={selectedPhoto} alt="ID Card" />
            <br />
            <button onClick={() => setSelectedPhoto("")}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
