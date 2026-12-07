const validateStudent = (req, res, next) => {
  const { name, email, password, studentId } = req.body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof studentId !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !password.trim() ||
    !studentId.trim()
  ) {
    return res.status(400).json({
      message: "Please fill all student registration details",
    });
  }

  next();
};

module.exports = validateStudent;
