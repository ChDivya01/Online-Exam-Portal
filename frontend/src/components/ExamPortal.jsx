import { useState } from "react";
import "../styles/Exam.css";

function ExamPortal({
  apiBase,
  token,
  student,
  attemptNumber,
  questions,
  onExamSubmitted,
}) {
  const [answers, setAnswers] = useState({});

  const handleOptionSelect = (questionId, option) => {
    setAnswers({ ...answers, [questionId]: option });
  };

  const submitExamination = async () => {
    const res = await fetch(`${apiBase}/exam/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": token,
      },
      body: JSON.stringify({ linkCode: student.examLink, answers }),
    });
    const data = await res.json();
    alert(data.message);
    if (res.ok) onExamSubmitted(student.id, token);
  };

  const renderSection = (sectionName, title) => {
    const list = questions.filter((q) => q.section === sectionName);
    return (
      <div>
        <h4>{title}</h4>
        {list.map((q, index) => (
          <div key={q.id} className="question-box">
            <p>
              <strong>
                Q{index + 1}. {q.question}
              </strong>
            </p>
            {["A", "B", "C", "D"].map((opt) => (
              <label key={opt} className="option-label">
                <input
                  type="radio"
                  name={`q_${q.id}`}
                  checked={answers[q.id] === opt}
                  onChange={() => handleOptionSelect(q.id, opt)}
                />
                {q[`option_${opt.toLowerCase()}`]}
              </label>
            ))}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="card">
      <h3>Examination Portal (Attempt {attemptNumber} of 2)</h3>
      {renderSection("Aptitude", "Section A – Aptitude")}
      {renderSection("Reasoning", "Section B – Reasoning")}
      {renderSection("Logical Thinking", "Section C – Logical Thinking")}
      <button onClick={submitExamination}>Submit Examination</button>
    </div>
  );
}

export default ExamPortal;
