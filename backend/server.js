const express = require("express"); // Imports Express to create the HTTP server and handle REST API routes
const cors = require("cors"); // CORS (Cross-Origin Resource Sharing) -  allow requests from React frontend
// Import routes
const studentRoutes = require("./routes/studentRoutes");
const examRoutes = require("./routes/examRoutes");
const adminRoutes = require("./routes/adminRoutes");
// Import middleware
const errorHandler = require("./middleware/errorHandler");
// Import database
require("./config/db"); // Immediately runs db.js to open the MySQL connection pool

const app = express(); // Initializes the Express application instance

app.use(cors()); //  Enables cross-origin requests between frontend and backend
app.use(express.json({ limit: "10mb" })); //  Parses incoming JSON bodies and sets a 10mb size limit so Student ID card images upload without errors.

app.get("/", (req, res) => {
  res.send("Online Examination Portal Backend Running with MySQL");
});
// Connect API routes
app.use("/api/students", studentRoutes);
app.use("/api/exam", examRoutes);
app.use("/api/admin", adminRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "API not found",
  });
});

// Error handling middleware
app.use(errorHandler);

app.listen(5000, () => {
  console.log("Online Examination Portal Backend running");
  console.log(`http://localhost:5000`);
});
