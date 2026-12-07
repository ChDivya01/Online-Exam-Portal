const db = require("../config/db");
const { createSession } = require("../middleware/authCheck");

// POST: Admin Login
const adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const adminToken = `ADM_${Date.now()}`;
    createSession(adminToken, { role: "admin" });

    return res.status(200).json({
      message: "Admin login successful",
      token: adminToken,
    });
  }

  return res.status(401).json({ message: "Invalid Admin credentials" });
};

// GET: View all registered students and exam status
const getAllStudents = async (req, res, next) => {
  try {
    const [students] = await db.execute(
      "SELECT * FROM students ORDER BY id DESC",
    );

    res.status(200).json(
      students.map((s) => ({
        id: s.id,
        studentId: s.student_id,
        name: s.name,
        email: s.email,
        cameraVerified: Boolean(s.camera_verified),
        idUploaded: Boolean(s.id_uploaded),
        idCardPhoto: s.id_card_photo,
        examLink: s.exam_link,
        linkOpenCount: s.link_open_count,
        examCompleted: Boolean(s.exam_completed),
        aptitudeScore: s.aptitude_score,
        reasoningScore: s.reasoning_score,
        logicalScore: s.logical_score,
        totalScore: s.total_score,
        submittedAt: s.submitted_at,
      })),
    );
  } catch (error) {
    next(error);
  }
};

// POST: Generate individual exam link for a verified student
const generateStudentLink = async (req, res, next) => {
  try {
    const id = req.params.id;
    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [
      id,
    ]);

    const [student] = rows;

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    if (!student.camera_verified || !student.id_uploaded) {
      return res.status(400).json({
        message:
          "Cannot generate link: Student has not completed verification.",
      });
    }

    const newLink = `EXAM-${id}-${Date.now()}`;
    await db.execute(
      "UPDATE students SET exam_link = ?, link_open_count = 0 WHERE id = ?",
      [newLink, id],
    );

    res.status(200).json({
      message: "Individual examination link generated successfully",
      examLink: newLink,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  adminLogin,
  getAllStudents,
  generateStudentLink,
};
