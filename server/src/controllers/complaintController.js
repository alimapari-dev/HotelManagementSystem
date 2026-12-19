import mongoose from "mongoose";
import OwnerComplaint from "../models/OwnerComplaint.js";
import Issue from "../models/Issue.js";
import { recordAudit } from "../utils/permissions.js";

const clean = value => typeof value === "string" ? value.trim() : "";
function changed(req, complaint) {
  req.app.get("io")?.to("ops-role:super_admin").to("stay:" + complaint.stay).emit("complaint:changed");
}

export async function submitComplaint(req, res, next) {
  const stay = req.user.stayId;
  const issue = req.params.id;
  const message = clean(req.body?.message);
  const submissionKey = clean(req.body?.submissionKey);
  if (!stay || req.user.role !== "guest_stay") return res.sendStatus(403);
  if (!mongoose.isObjectIdOrHexString(issue) || !message || message.length > 2000 ||
      !/^[a-zA-Z0-9_-]{8,100}$/.test(submissionKey)) {
    return res.status(400).json({ error: "Provide a ticket, message and submission key." });
  }
  try {
    if (!await Issue.exists({ _id: issue, stay })) return res.status(404).json({ error: "Ticket unavailable." });
    let complaint;
    try {
      complaint = await OwnerComplaint.create({ stay, issue, submissionKey, message });
    } catch (err) {
      if (err.code !== 11000) throw err;
      complaint = await OwnerComplaint.findOne({ stay, issue, submissionKey, message });
      if (!complaint) return res.status(409).json({ error: "Submission key already used." });
      return res.json({ _id: complaint.id, status: complaint.status });
    }
    changed(req, complaint);
    return res.status(201).json({ _id: complaint.id, status: complaint.status });
  } catch (err) { next(err); }
}

export async function listComplaints(req, res, next) {
  try {
    const filter = {};
    if (req.query.room) {
      if (!mongoose.isObjectIdOrHexString(req.query.room)) return res.status(400).json({ error: "Invalid room." });
      filter.issue = { $in: await Issue.distinct("_id", { room: req.query.room }) };
    }
    const complaints = await OwnerComplaint.find(filter).select("-submissionKey")
      .populate("issue", "ticketCode issue location status startedAt assignedAt slaTargetMinutes resolvedAt")
      .populate("stay", "guestName active").sort({ createdAt: -1 }).lean();
    res.json(complaints);
  } catch (err) { next(err); }
}

export async function answerComplaint(req, res, next) {
  const response = clean(req.body?.response);
  if (!mongoose.isObjectIdOrHexString(req.params.id) || !["acknowledged", "answered"].includes(req.body?.status) ||
      (req.body.status === "answered" && (!response || response.length > 2000))) {
    return res.status(400).json({ error: "Choose a valid status and include a message when answering." });
  }
  try {
    const item = await OwnerComplaint.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Complaint unavailable." });
    if (item.status === "answered" || req.body.version !== item.__v) {
      return res.status(409).json({ error: "Complaint changed. Refresh the inbox." });
    }
    item.acknowledgedAt ||= new Date();
    item.status = req.body.status;
    if (item.status === "answered") {
      item.response = response;
      item.answeredAt = new Date();
    }
    await item.save();
    changed(req, item);
    await recordAudit({ req, actionType: "COMPLAINT_UPDATED", resourceType: "OwnerComplaint",
      resourceId: item._id, summary: "Owner " + item.status + " a private complaint" });
    return res.json({ _id: item.id, status: item.status });
  } catch (err) {
    if (err.name === "VersionError") return res.status(409).json({ error: "Refresh the inbox." });
    next(err);
  }
}
