const express = require("express");
const router = express.Router();

const { accessExam, submitExam } = require("../controllers/examController");
const { requireStudent } = require("../middleware/authCheck");

router.get("/access/:linkCode", requireStudent, accessExam);
router.post("/submit", requireStudent, submitExam);

module.exports = router;
