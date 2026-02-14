const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const Application = require("../models/Application");
const Candidate = require("../models/Candidate");
const Job = require("../models/Job");

// Apply to job (candidate only)
router.post("/apply/:jobId", protect, async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    const candidate = await Candidate.findOne({ user: req.user.id });
    if (!candidate) return res.status(400).json({ message: "Candidate profile not found" });

    const alreadyApplied = await Application.findOne({ candidate: req.user.id, job: jobId });
    if (alreadyApplied) return res.status(400).json({ message: "You already applied to this job" });

    const application = await Application.create({ candidate: req.user.id, job: jobId, resumePath: candidate.resumePath });
    res.status(201).json({ message: "Application submitted", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all applications for candidate
router.get("/", protect, async (req, res) => {
  try {
    const applications = await Application.find({ candidate: req.user.id })
      .populate("candidate", "name email")
      .populate("job", "title skillsRequired location");
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get applications for a job (HR only)
router.get("/job/:jobId", protect, async (req, res) => {
  try {
    const applications = await Application.find({ job: req.params.jobId })
      .populate("candidate", "name email skills experience")
      .populate("job", "title createdBy");
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update application status (HR only)
router.put("/status/:applicationId", protect, async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    const application = await Application.findById(applicationId).populate("job").populate("candidate");
    if (!application) return res.status(404).json({ message: "Application not found" });
    if (application.job.createdBy.toString() !== req.user.id) return res.status(401).json({ message: "Not authorized" });

    application.status = status;
    await application.save();
    res.json({ message: "Application status updated", application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
