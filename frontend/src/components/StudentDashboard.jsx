import { useState, useRef } from "react";
import "../styles/Dashboard.css";

function StudentDashboard({
  apiBase,
  token,
  student,
  refreshDashboard,
  onStartExam,
}) {
  const videoRef = useRef(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraVerified, setCameraVerified] = useState(false);
  const [idCardPhoto, setIdCardPhoto] = useState("");

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      videoRef.current.srcObject = stream;
      setCameraOpen(true);
    } catch (err) {
      alert("Unable to access camera. Please allow camera permission.");
    }
  };

  const confirmCamera = () => {
    if (!cameraOpen) return alert("Please open the camera first!");
    setCameraVerified(true);
  };

  const handleIDUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setIdCardPhoto(reader.result);
    reader.readAsDataURL(file);
  };

  const submitVerification = async () => {
    if (!cameraVerified || !idCardPhoto) {
      return alert(
        "Please complete camera verification and upload your ID card photo.",
      );
    }

    const res = await fetch(`${apiBase}/students/verify/${student.id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token,
      },
      body: JSON.stringify({ cameraVerified: true, idCardPhoto }),
    });
    const data = await res.json();
    alert(data.message);
    if (res.ok) {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach((track) => track.stop());
      }
      refreshDashboard(student.id, token);
    }
  };

  const isVerified = student.cameraVerified && student.idUploaded;

  let statusCard;

  if (student.examCompleted) {
    statusCard = (
      <div className="card success-card">
        <h3>Your examination has been submitted successfully!</h3>
      </div>
    );
  } else if (isVerified && student.examLink) {
    statusCard = (
      <div className="card">
        <h3>Your Unique Examination Link</h3>
        <p>
          <strong>Instructions:</strong>
        </p>
        <ul>
          <li>
            Each link is valid for a <strong>maximum of 2 openings</strong>.
          </li>
          <li>
            From the <strong>3rd attempt onwards</strong>, the link will be
            blocked.
          </li>
          <li>
            The exam includes 3 sections: Aptitude, Reasoning, and Logical
            Thinking.
          </li>
        </ul>
        <p>
          <strong>Link Openings Used:</strong> {student.linkOpenCount} / 2
        </p>
        <p>
          <strong>Personal Link: </strong>
          <a
            href={`#exam/${student.examLink}`}
            onClick={(e) => {
              e.preventDefault();
              onStartExam();
            }}
          >
            {window.location.origin}/#exam/{student.examLink}
          </a>
        </p>
        <button onClick={onStartExam}>Open Examination</button>
      </div>
    );
  } else {
    statusCard = (
      <div className="card">
        <h3>Camera & ID Card Verification</h3>
        <p>
          <strong>Step 1: Camera Access & Check</strong>
        </p>
        <video ref={videoRef} width="260" height="180" autoPlay />
        <br />
        <button type="button" onClick={startCamera}>
          Open Camera
        </button>
        <button type="button" onClick={confirmCamera}>
          Verify Camera
        </button>
        <p>Status: {cameraVerified ? "Camera Verified" : "Not Verified"}</p>

        <p>
          <strong>Step 2: Upload Student ID Card Photo</strong>
        </p>
        <input type="file" accept="image/*" onChange={handleIDUpload} />
        <br />
        <br />
        <button onClick={submitVerification}>Submit Verification</button>
      </div>
    );
  }

  return (
    <div>
      <div className="card">
        <h3>Student Profile Details</h3>
        <p>
          <strong>Name :</strong> {student.name}
        </p>
        <p>
          <strong>Student ID :</strong> {student.studentId}
        </p>
        <p>
          <strong>Email :</strong> {student.email}
        </p>
        <p>
          <strong>Verification Status :</strong>{" "}
          {isVerified ? "Verified" : "Pending Verification"}
        </p>
        <p>
          <strong>Examination Status :</strong>{" "}
          {student.examCompleted ? "Submitted" : "Not Submitted"}
        </p>
      </div>

      {statusCard}
    </div>
  );
}

export default StudentDashboard;
