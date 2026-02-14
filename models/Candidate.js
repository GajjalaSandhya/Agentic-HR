const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  skills: { type: String, required: true },
  experience: { type: String, required: true },
  resumePath: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Candidate", candidateSchema);
