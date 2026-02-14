const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    candidate: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    resumePath: { type: String, required: true },
    status: { type: String, enum: ["Applied", "Shortlisted", "Rejected"], default: "Applied" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Application", applicationSchema);
