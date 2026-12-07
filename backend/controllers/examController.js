const db = require("../config/db");
const examEvents = require("../events/examEvent");

// GET: Validate exam link (Max 2 openings rule) & return questions
const accessExam = async (req, res, next) => {
  try {
    const linkCode = req.params.linkCode;
    const loggedInStudentId = req.studentSession.id;

    const [rows] = await db.execute(
      "SELECT * FROM students WHERE exam_link = ?",
      [linkCode],
    );

    const [student] = rows;

    if (!student || String(student.id) !== String(loggedInStudentId)) {
      return res.status(403).json({
        message:
          "Access Denied: Invalid link or link belongs to another student.",
      });
    }

    if (!student.camera_verified || !student.id_uploaded) {
      return res.status(403).json({
        message: "Please complete camera and ID card verification first.",
      });
    }

    if (student.exam_completed) {
      return res.status(403).json({
        message: "You have already submitted this examination.",
      });
    }

    const nextAttempt = student.link_open_count + 1;

    if (nextAttempt > 2) {
      await db.execute("UPDATE students SET link_open_count = ? WHERE id = ?", [
        nextAttempt,
        student.id,
      ]);
      examEvents.emit("linkAccessed", {
        studentId: student.student_id,
        attempt: nextAttempt,
        status: "BLOCKED",
      });
      return res.status(403).json({
        message:
          "Link Expired: Maximum limit of 2 openings reached. Access blocked.",
      });
    }

    await db.execute("UPDATE students SET link_open_count = ? WHERE id = ?", [
      nextAttempt,
      student.id,
    ]);

    examEvents.emit("linkAccessed", {
      studentId: student.student_id,
      attempt: nextAttempt,
      status: "ALLOWED",
    });

    const [questions] = await db.execute(
      "SELECT id, section, question, option_a, option_b, option_c, option_d FROM questions",
    );

    res.status(200).json({
      attempt: nextAttempt,
      questions,
    });
  } catch (error) {
    next(error);
  }
};

// POST: Submit examination answers and compute section-wise scores
const submitExam = async (req, res, next) => {
  try {
    const loggedInStudentId = req.studentSession.id;
    const { linkCode, answers } = req.body;

    const [rows] = await db.execute(
      "SELECT * FROM students WHERE id = ? AND exam_link = ?",
      [loggedInStudentId, linkCode],
    );

    const [student] = rows;

    if (!student) {
      return res.status(403).json({ message: "Unauthorized submission" });
    }

    if (student.exam_completed) {
      return res.status(400).json({ message: "Examination already submitted" });
    }

    const [questions] = await db.execute("SELECT * FROM questions");

    let aptitudeScore = 0;
    let reasoningScore = 0;
    let logicalScore = 0;

    questions.forEach((q) => {
      if (answers && answers[q.id] === q.correct_option) {
        if (q.section === "Aptitude") aptitudeScore++;
        if (q.section === "Reasoning") reasoningScore++;
        if (q.section === "Logical Thinking") logicalScore++;
      }
    });

    const totalScore = aptitudeScore + reasoningScore + logicalScore;

    await db.execute(
      `UPDATE students 
       SET exam_completed = TRUE, aptitude_score = ?, reasoning_score = ?, 
           logical_score = ?, total_score = ?, submitted_at = NOW() 
       WHERE id = ?`,
      [
        aptitudeScore,
        reasoningScore,
        logicalScore,
        totalScore,
        loggedInStudentId,
      ],
    );

    examEvents.emit("examSubmitted", {
      studentId: student.student_id,
      totalScore,
    });

    res.status(200).json({
      message: "Your examination has been submitted successfully!",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  accessExam,
  submitExam,
};
