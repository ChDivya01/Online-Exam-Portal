// Simple object to store active login sessions
const activeSessions = {};

const createSession = (token, userData) => {
  activeSessions[token] = userData;
};

// Protects student routes and ensures a student cannot view another student's data
const requireStudent = (req, res, next) => {
  const token = req.headers["x-auth-token"];
  const session = activeSessions[token];

  if (!session || session.role !== "student") {
    return res.status(401).json({
      message: "Unauthorized: Please login as a student",
    });
  }

  // Block access if URL parameter ID does not match logged-in student ID
  if (req.params.id && String(req.params.id) !== String(session.id)) {
    return res.status(403).json({
      message: "Access Denied: You cannot view another student's information",
    });
  }

  req.studentSession = session;
  next();
};

// Protects admin routes so students cannot access admin data
const requireAdmin = (req, res, next) => {
  const token = req.headers["x-auth-token"];
  const session = activeSessions[token];

  if (!session || session.role !== "admin") {
    return res.status(403).json({
      message: "Access Denied: Admin login required",
    });
  }

  next();
};

module.exports = {
  createSession,
  requireStudent,
  requireAdmin,
};
