import mongoose from "mongoose";

const schema = new mongoose.Schema({
  stay: { type: mongoose.Schema.Types.ObjectId, ref: "Stay", required: true },
  issue: { type: mongoose.Schema.Types.ObjectId, ref: "Issue", required: true },
  submissionKey: { type: String, required: true },
  message: { type: String, required: true, maxlength: 2000 },
  status: { type: String, enum: ["submitted", "acknowledged", "answered"], default: "submitted" },
  acknowledgedAt: Date,
  answeredAt: Date,
  response: { type: String, maxlength: 2000 },
}, { timestamps: true, optimisticConcurrency: true });
schema.index({ stay: 1, submissionKey: 1 }, { unique: true });
export default mongoose.model("OwnerComplaint", schema);
