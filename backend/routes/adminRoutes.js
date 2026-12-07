const express = require("express");
const router = express.Router();

const {
  adminLogin,
  getAllStudents,
  generateStudentLink,
} = require("../controllers/adminController");

const { requireAdmin } = require("../middleware/authCheck");

router.post("/login", adminLogin);
router.get("/students", requireAdmin, getAllStudents);
router.post("/generate-link/:id", requireAdmin, generateStudentLink);

module.exports = router;
