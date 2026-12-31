import mongoose from "mongoose";
import { ISSUE_SEVERITIES, RESPONSIBLE_TEAMS } from "./IssueCatalog.js";

export const ISSUE_STATUSES = ["open", "assigned", "accepted", "on_the_way", "in_progress", "resolved"];

const ticketHistorySchema = new mongoose.Schema(
  {
    status: { type: String, required: true, trim: true },
    guestEventId: mongoose.Schema.Types.ObjectId,
    actorName: { type: String, default: "System", trim: true },
    actorRole: { type: String, default: "system", trim: true },
    note: { type: String, default: "", trim: true },
    timestamp: { type: Date, default: Date.now },
    action: String,
    assignee: String,
    team: String,
    durationMs: Number,
  },
  { _id: false },
);

const issueSchema = new mongoose.Schema(
  {
    submissionKey: String,
    submissionFingerprint: { type: String, select: false },
    guestResolution: { type: String, default: "" },
    slaTargetMinutes: { type: Number, min: 1 },
    assignmentAcceptedAt: Date,
    location: {
      kind: { type: String, enum: ["room", "facility"] },
      facilityId: mongoose.Schema.Types.ObjectId,
      name: String,
      floor: Number,
      details: String,
    },
    ticketCode: {
      type: String,
      trim: true,
      index: true,
    },
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      default: null,
      required() { return this.location?.kind !== "facility"; },
    },
    stay: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Stay",
      default: null,
    },
    amenity: {
      type: String,
      default: "",
      trim: true,
    },
    catalogEntry: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "IssueCatalog",
      required: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    issue: {
      type: String,
      required: true,
      trim: true,
    },
    severity: {
      type: String,
      enum: ISSUE_SEVERITIES,
      required: true,
      default: "medium",
    },
    priority: {
      type: String,
      enum: ISSUE_SEVERITIES,
      default: "medium",
    },
    remindedAt: Date,
    dispatchReminderAt: Date,
    autoOfferedAt: Date,
    escalated: {
      type: Boolean,
      default: false,
    },
    escalatedAt: {
      type: Date,
      default: null,
    },
    status: {
      type: String,
      enum: ISSUE_STATUSES,
      default: "open",
    },
    reportedBy: {
      type: String,
      required: true,
      trim: true,
    },
    assignedTeam: {
      type: String,
      enum: RESPONSIBLE_TEAMS,
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    assignedToName: {
      type: String,
      default: "",
      trim: true,
    },
    assignedAt: {
      type: Date,
      default: null,
    },
    acceptedAt: {
      type: Date,
      default: null,
    },
    note: {
      type: String,
      default: "",
      trim: true,
    },
    internalNotes: {
      type: String,
      default: "",
      trim: true,
    },
    resolutionNotes: {
      type: String,
      default: "",
      trim: true,
    },
    imageUrl: {
      type: String,
      default: "",
    },
    history: {
      type: [ticketHistorySchema],
      default: [],
    },
    startedAt: Date,
    resolvedAt: {
      type: Date,
      default: null,
    },
    resolutionDurationMs: {
      type: Number,
      default: null,
    },
    source: {
      type: String,
      enum: ["text", "voice", "staff_manual"],
      default: "text",
    },
    voiceMetadata: {
      type: new mongoose.Schema(
        {
          originalTranscript: { type: String, default: "" },
          normalizedDescription: { type: String, default: "" },
          detectedLanguage: { type: String, default: "" },
          languageProbability: { type: Number, default: null },
          selectedLanguage: { type: String, default: "auto" },
          durationSeconds: { type: Number, default: null },
          intent: { type: String, default: "" },
          aiCategory: { type: String, default: "" },
          extractedRoom: { type: String, default: null },
          missingInformation: { type: [String], default: [] },
          requiresConfirmation: { type: Boolean, default: false },
          clarificationQuestion: { type: String, default: null },
          additionalRequests: { type: [String], default: [] },
          aiModel: { type: String, default: "" },
        },
        { _id: false },
      ),
      default: null,
    },
    requiredSkills: {
      type: [String],
      default: [],
    },
    assignmentDecision: {
      type: new mongoose.Schema(
        {
          mode: { type: String, default: "" },
          model: { type: String, default: "" },
          optimizerStatus: { type: String, default: "" },
          score: { type: Number, default: null },
          reasonCodes: { type: [String], default: [] },
          summary: { type: String, default: "" },
          candidatesConsidered: { type: Number, default: 0 },
          estimatedTravelTimeSec: { type: Number, default: null },
          estimatedTravelDistanceM: { type: Number, default: null },
          supervisorReviewRequired: { type: Boolean, default: false },
          decidedAt: { type: Date, default: null },
        },
        { _id: false },
      ),
      default: null,
    },
    rejectedBy: {
      type: [
        new mongoose.Schema(
          {
            user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
            reason: { type: String, default: "", trim: true },
            rejectedAt: { type: Date, default: Date.now },
          },
          { _id: false },
        ),
      ],
      default: [],
    },
  },
  { timestamps: true, optimisticConcurrency: true,
    toJSON: { transform: (_doc, value) => { delete value.submissionFingerprint; return value; } },
  },
);

issueSchema.index({ stay: 1, createdAt: -1 });
issueSchema.index({ status: 1, room: 1, createdAt: -1 });
issueSchema.index({ stay: 1, submissionKey: 1 }, { unique: true, partialFilterExpression: { submissionKey: { $type: "string" } } });

const Issue = mongoose.model("Issue", issueSchema);

export default Issue;
