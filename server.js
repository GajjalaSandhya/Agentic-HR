const express = require("express");
const cors = require("cors");
require("dotenv").config();

// Database
const connectDB = require("./config/db");
connectDB();

// Routes
const authRoutes = require("./routes/authRoutes");
const candidateRoutes = require("./routes/candidateRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base route
app.get("/", (req, res) => {
  res.send("Agentic HR Backend Running 🚀");
});

// Routes
app.use("/api/auth", authRoutes);              // ✅ No protect here
app.use("/api/candidate", candidateRoutes);   // ✅ Protected inside router
app.use("/api/jobs", jobRoutes);              // ✅ Protected inside router
app.use("/api/applications", applicationRoutes); // ✅ Protected inside router

// Protected test
const protect = require("./middleware/authMiddleware");
app.get("/api/protected", protect, (req, res) => {
  res.json({ message: "Protected route accessed ✅", user: req.user });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
