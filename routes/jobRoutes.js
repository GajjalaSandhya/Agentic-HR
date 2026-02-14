const express = require("express");
const router = express.Router();
const Job = require("../models/Job");
const protect = require("../middleware/authMiddleware");

// Create job (HR only)
router.post("/", protect, async (req, res) => {
  try {
    const { title, skillsRequired, experienceLevel, education, location, salaryRange } = req.body;
    const job = await Job.create({
      title, skillsRequired, experienceLevel, education, location, salaryRange, createdBy: req.user.id
    });
    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all jobs
router.get("/", protect, async (req, res) => {
  try {
    const jobs = await Job.find().populate("createdBy", "name email");
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single job
router.get("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("createdBy", "name email");
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update job
router.put("/:id", protect, async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.createdBy.toString() !== req.user.id) return res.status(401).json({ message: "Not authorized" });
    job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete job
router.delete("/:id", protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.createdBy.toString() !== req.user.id) return res.status(401).json({ message: "Not authorized" });
    await Job.deleteOne({ _id: job._id });
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
