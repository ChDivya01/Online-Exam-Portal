const errorHandler = (err, req, res, next) => {
  console.error("Backend error:", err);
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    message:
      statusCode === 400 ? "Invalid request data" : "Internal server error",
  });
};

module.exports = errorHandler;
