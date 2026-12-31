import { Router } from "express";
import mongoose from "mongoose";
import Issue from "../models/Issue.js";
import User from "../models/User.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { recordAudit } from "../utils/permissions.js";
import { recordActivity } from "../utils/activityFeed.js";
import { guestIssue } from "../utils/guestResponses.js";
import { emitStayEvent } from "../utils/socketEmitter.js";
import { issueLocation, issueTiming, workBreakdown } from "../utils/issueOperations.js";
import { healthCheck } from "../controllers/voiceController.js";
import {
  getLiveSimulationStatus,
  simulateStaffPositions,
  startLiveStaffSimulation,
  stopLiveStaffSimulation,
  updateStaffLocation,
} from "../services/indoorPositioningService.js";
import { selectBestAssigneeForIssue } from "../services/intelligentDispatchService.js";

const router = Router();

router.get("/health", requireAuth, healthCheck);

router.get("/positioning/staff", requireAuth, requireRole("admin", "frontdesk"), async (_req, res) => {
  try {
    const staff = await User.find({
      active: { $ne: false },
      role: { $in: ["frontdesk", "housekeeping", "maintenance"] },
    })
      .select("name role department availability skills currentLocation")
      .lean();
    return res.json(staff);
  } catch {
    return res.status(500).json({ error: "Could not load staff locations." });
  }
});

router.post("/positioning/simulate", requireAuth, requireRole("admin"), async (req, res) => {
  try {
    const onlyMissing = req.body?.onlyMissing === true;
    const updated = await simulateStaffPositions({ onlyMissing });
    req.app.get("io")?.to("operations-map").to("ticket-managers").emit("staff:location_changed", {
      staff: updated,
      count: updated.length,
    });
    return res.json({ updatedCount: updated.length, staff: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Could not simulate staff locations." });
  }
});

router.get("/positioning/live/status", requireAuth, requireRole("admin", "frontdesk", "housekeeping", "maintenance"), (_req, res) => {
  return res.json(getLiveSimulationStatus());
});

router.post("/positioning/live/start", requireAuth, requireRole("admin"), (req, res) => {
  return res.json(startLiveStaffSimulation(req.app.get("io")));
});

router.post("/positioning/live/stop", requireAuth, requireRole("admin"), (_req, res) => {
  return res.json(stopLiveStaffSimulation());
});

router.post("/positioning/me", requireAuth, requireRole("frontdesk", "housekeeping", "maintenance", "admin"), async (req, res) => {
  try {
    const updated = await updateStaffLocation(req.user.id, req.body || {});
    req.app.get("io")?.to("operations-map").to("ticket-managers").emit("staff:location_changed", {
      userId: req.user.id,
      location: updated?.currentLocation,
    });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ error: err.message || "Could not update location." });
  }
});

router.post("/issues/:id/ai-assign", requireAuth, requireRole("admin", "frontdesk"), async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid issue id." });
  }
  try {
    const issue = await Issue.findById(req.params.id).populate("room", "name floor buildingId");
    if (!issue) return res.status(404).json({ error: "Issue not found." });
    if (issue.status === "resolved") return res.status(409).json({ error: "Ticket is already resolved." });

    const { selected, decision } = await selectBestAssigneeForIssue(issue, {
      useAi: req.body?.useAi !== false,
      reason: issue.assignedTo ? "manager_reassignment" : "initial_assignment",
      aiTimeoutMs: Number(req.body?.aiTimeoutMs) || 8000,
    });

    issue.assignmentDecision = decision;
    if (selected) {
      const now = new Date();
      issue.assignedTo = selected.employeeId;
      issue.assignedToName = selected.name;
      issue.assignedAt = now;
      issue.assignmentAcceptedAt = null;
      issue.status = "assigned";
      issue.history.push({
        status: "assigned",
        action: "ai_assigned",
        assignee: selected.name,
        team: issue.assignedTeam,
        actorName: req.user.name,
        actorRole: req.user.role,
        note: `AI Dispatch (${decision.mode}): ${decision.reasonCodes.join(", ")}`,
        timestamp: now,
      });
    }
    await issue.save();
    await issue.populate([
      { path: "room", select: "name floor status kind buildingId" },
      { path: "catalogEntry", select: "category issue severity responsibleTeam timeLimitMinutes" },
      { path: "assignedTo", select: "name role department availability" },
    ]);
    await recordAudit({
      req,
      actionType: "AI_ASSIGNMENT_EXECUTED",
      resourceType: "Issue",
      resourceId: issue._id,
      summary: selected
        ? `AI assigned ${issue.ticketCode || issue.id} to ${selected.name}`
        : `AI dispatch found no eligible staff for ${issue.ticketCode || issue.id}`,
      details: decision,
    });

    const data = { ...issue.toJSON(), location: issueLocation(issue), ...issueTiming(issue), ...workBreakdown(issue) };
    const io = req.app.get("io");
    io?.to("ticket-managers").emit("issue:updated", data);
    io?.to("ticket-dispatch").emit("issue:queue_changed");
    io?.to("operations-map").emit("issue:map_changed");
    if (selected) {
      io?.to("ticket-user:" + selected.employeeId + ":" + issue.assignedTeam).emit("issue:updated", data);
    }
    if (issue.stay) {
      emitStayEvent(io, issue.stay, "issue:updated", guestIssue(issue));
    }
    await recordActivity(io, {
      type: "issue_updated",
      roomId: issue.room?._id || issue.room,
      ticketId: issue.id,
      severity: issue.severity,
      message: selected
        ? `${data.location.name} · ${issue.ticketCode} · AI assigned to ${selected.name}`
        : `${data.location.name} · ${issue.ticketCode} · Manual assignment needed`,
    });
    return res.json({ issue: data, selected, decision });
  } catch (err) {
    return res.status(500).json({ error: err.message || "AI assignment failed." });
  }
});

router.post("/issues/:id/reject", requireAuth, requireRole("frontdesk", "housekeeping", "maintenance", "admin"), async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: "Invalid issue id." });
  }
  const reason = typeof req.body?.reason === "string" ? req.body.reason.trim().slice(0, 500) : "Staff unavailable";
  try {
    const issue = await Issue.findById(req.params.id).populate("room", "name floor buildingId");
    if (!issue) return res.status(404).json({ error: "Issue not found." });
    if (String(issue.assignedTo) !== req.user.id && !["admin", "super_admin"].includes(req.user.role)) {
      return res.status(403).json({ error: "Only the assigned staff member or manager can reject this assignment." });
    }
    if (issue.status === "in_progress" || issue.status === "resolved") {
      return res.status(409).json({ error: "Cannot reject a ticket that is already in progress or resolved." });
    }

    const previousStaffId = String(issue.assignedTo || "");
    const now = new Date();
    issue.rejectedBy.push({ user: issue.assignedTo || req.user.id, reason, rejectedAt: now });
    issue.history.push({
      status: "open",
      action: "rejected",
      actorName: req.user.name,
      actorRole: req.user.role,
      note: `Rejected: ${reason}`,
      timestamp: now,
    });
    issue.assignedTo = null;
    issue.assignedToName = "";
    issue.assignedAt = null;
    issue.assignmentAcceptedAt = null;
    issue.status = "open";

    const { selected, decision } = await selectBestAssigneeForIssue(issue, {
      useAi: true,
      reason: `staff_rejected: ${reason}`,
      aiTimeoutMs: 8000,
    });
    issue.assignmentDecision = decision;
    if (selected) {
      issue.assignedTo = selected.employeeId;
      issue.assignedToName = selected.name;
      issue.assignedAt = now;
      issue.status = "assigned";
      issue.history.push({
        status: "assigned",
        action: "reassigned",
        assignee: selected.name,
        team: issue.assignedTeam,
        actorName: "AI Reassignment Engine",
        actorRole: "system",
        note: `Reassigned after rejection (${decision.reasonCodes.join(", ")})`,
        timestamp: now,
      });
    }
    await issue.save();
    await issue.populate([
      { path: "room", select: "name floor status kind buildingId" },
      { path: "catalogEntry", select: "category issue severity responsibleTeam timeLimitMinutes" },
      { path: "assignedTo", select: "name role department availability" },
    ]);
    await recordAudit({
      req,
      actionType: "TICKET_REJECTED_REASSIGNED",
      resourceType: "Issue",
      resourceId: issue._id,
      summary: selected
        ? `Rejected and reassigned ${issue.ticketCode || issue.id} to ${selected.name}`
        : `Rejected ${issue.ticketCode || issue.id}; no alternative staff available`,
      reason,
      details: decision,
    });

    const data = { ...issue.toJSON(), location: issueLocation(issue), ...issueTiming(issue), ...workBreakdown(issue) };
    const io = req.app.get("io");
    io?.to("ticket-managers").emit("issue:updated", data);
    io?.to("ticket-dispatch").emit("issue:queue_changed");
    io?.to("operations-map").emit("issue:map_changed");
    if (previousStaffId) {
      io?.to("ticket-user:" + previousStaffId + ":" + issue.assignedTeam).emit("issue:queue_changed");
    }
    if (!selected) {
      io?.to("ticket-managers").emit("issue:unassigned", {
        id: issue.id,
        message: `${issue.ticketCode || "Ticket"} rejected and needs manual assignment`,
      });
    } else {
      io?.to("ticket-user:" + selected.employeeId + ":" + issue.assignedTeam).emit("issue:updated", data);
    }
    if (issue.stay) {
      emitStayEvent(io, issue.stay, "issue:updated", guestIssue(issue));
    }
    await recordActivity(io, {
      type: "issue_updated",
      roomId: issue.room?._id || issue.room,
      ticketId: issue.id,
      severity: issue.severity,
      message: selected
        ? `${data.location.name} · ${issue.ticketCode} · Reassigned to ${selected.name}`
        : `${data.location.name} · ${issue.ticketCode} · Rejected (needs assignment)`,
    });
    return res.json({ issue: data, reassignedTo: selected, decision });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Could not reject assignment." });
  }
});

export default router;
