const db = require("../config/db");
const examEvents = require("../events/examEvent");
const { createSession } = require("../middleware/authCheck");

// POST: Register a new student
const registerStudent = async (req, res, next) => {
  try {
    const { name, email, password, studentId } = req.body;

    const sql = `
      INSERT INTO students (student_id, name, email, password)
      VALUES (?, ?, ?, ?)
    `;
    const [result] = await db.execute(sql, [
      studentId.trim(),
      name.trim(),
      email.trim(),
      password.trim(),
    ]);

    const newStudent = {
      id: result.insertId,
      studentId: studentId.trim(),
      name: name.trim(),
      email: email.trim(),
    };

    examEvents.emit("studentRegistered", newStudent);

    res.status(201).json({
      message: "Student registered successfully! Please login.",
      student: newStudent,
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "Email or Student ID already exists",
      });
    }
    next(error);
  }
};

// POST: Student login
const loginStudent = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter email and password",
      });
    }

    const [rows] = await db.execute(
      "SELECT * FROM students WHERE email = ? AND password = ?",
      [email.trim(), password.trim()],
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const [student] = rows;
    const sessionToken = `STU_${student.id}_${Date.now()}`;
    createSession(sessionToken, { id: student.id, role: "student" });

    res.status(200).json({
      message: "Login successful",
      token: sessionToken,
      student: {
        id: student.id,
        studentId: student.student_id,
        name: student.name,
        email: student.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

// GET: Get logged-in student dashboard details
const getStudentDashboard = async (req, res, next) => {
  try {
    const id = req.params.id;
    const [rows] = await db.execute("SELECT * FROM students WHERE id = ?", [
      id,
    ]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }

    const [s] = rows;
    res.status(200).json({
      id: s.id,
      studentId: s.student_id,
      name: s.name,
      email: s.email,
      cameraVerified: Boolean(s.camera_verified),
      idUploaded: Boolean(s.id_uploaded),
      examLink: s.exam_link,
      linkOpenCount: s.link_open_count,
      examCompleted: Boolean(s.exam_completed),
    });
  } catch (error) {
    next(error);
  }
};

// POST: Complete camera & ID card verification and generate unique link
const verifyStudentIdentity = async (req, res, next) => {
  try {
    const id = req.params.id;
    const { cameraVerified, idCardPhoto } = req.body;

    if (!cameraVerified || !idCardPhoto) {
      return res.status(400).json({
        message: "Both camera verification and ID card photo are required",
      });
    }

    const [rows] = await db.execute(
      "SELECT exam_link FROM students WHERE id = ?",
      [id],
    );
    const [existing] = rows;
    const uniqueLinkCode =
      (existing && existing.exam_link) || `EXAM-${id}-${Date.now()}`;

    await db.execute(
      `UPDATE students 
       SET camera_verified = TRUE, id_card_photo = ?, id_uploaded = TRUE, exam_link = ? 
       WHERE id = ?`,
      [idCardPhoto, uniqueLinkCode, id],
    );

    examEvents.emit("studentVerified", id);

    res.status(200).json({
      message:
        "Verification completed! Your unique examination link is generated.",
      examLink: uniqueLinkCode,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerStudent,
  loginStudent,
  getStudentDashboard,
  verifyStudentIdentity,
};
