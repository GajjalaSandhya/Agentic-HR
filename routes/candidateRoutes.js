const express = require("express");
const router = express.Router();
const multer = require("multer");
const Candidate = require("../models/Candidate");
const protect = require("../middleware/authMiddleware");

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}_${file.originalname}`)
});
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") cb(null, true);
  else cb(new Error("Only PDF files are allowed"), false);
};
const upload = multer({ storage, fileFilter });

// Upload resume & create candidate profile
router.post("/upload-resume", protect, upload.single("resume"), async (req, res) => {
  try {
    const { skills, experience } = req.body;
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const candidate = await Candidate.create({
      user: req.user.id,
      skills,
      experience,
      resumePath: req.file.path
    });

    res.status(201).json({ message: "Resume uploaded and profile created", candidate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get candidate profile
router.get("/profile", protect, async (req, res) => {
  try {
    const candidate = await Candidate.findOne({ user: req.user.id });
    res.json({ candidate });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
