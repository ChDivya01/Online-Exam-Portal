const express = require("express");
const router = express.Router();

const {
  registerStudent,
  loginStudent,
  getStudentDashboard,
  verifyStudentIdentity,
} = require("../controllers/studentController");

const validateStudent = require("../middleware/validateStudent");
const { requireStudent } = require("../middleware/authCheck");

router.post("/register", validateStudent, registerStudent);
router.post("/login", loginStudent);
router.get("/dashboard/:id", requireStudent, getStudentDashboard);
router.post("/verify/:id", requireStudent, verifyStudentIdentity);

module.exports = router;
