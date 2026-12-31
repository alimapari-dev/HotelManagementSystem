import HotelSetting from "../models/HotelSetting.js";
import Issue from "../models/Issue.js";
import Room from "../models/Room.js";
import User from "../models/User.js";
import { availableForAssignment, issueWorkers, servesTeam } from "../utils/issueOperations.js";
import { evaluateAssignmentSuitability, evaluateReassignmentDecision, optimizeAssignments } from "./aiClientService.js";
import { calculateIndoorRoute } from "./indoorNavigationService.js";
import { isLocationFresh, roomCenter } from "./indoorPositioningService.js";

const EMERGENCY_PATTERN =
  /\b(?:fire|smoke|gas leak|electric shock|sparks?|unconscious|heart attack|bleeding|medical emergency|assault|intruder|help me|choking|burn(?:ing)?)\b/i;

export function detectEmergency(text) {
  return EMERGENCY_PATTERN.test(String(text || ""));
}

async function getDispatchPolicy() {
  const settings = await HotelSetting.findOne({ key: "default" })
    .select("aiAutoAssignEnabled locationStaleSeconds acceptanceTimeoutSeconds scoringWeights")
    .lean();
  return {
    aiAutoAssignEnabled: settings?.aiAutoAssignEnabled !== false,
    locationStaleSeconds: settings?.locationStaleSeconds ?? 300,
    acceptanceTimeoutSeconds: settings?.acceptanceTimeoutSeconds ?? 300,
    scoringWeights: settings?.scoringWeights || {
      skillMatch: 35,
      travelTime: 25,
      workload: 20,
      aiSuitability: 15,
      locationFreshness: 5,
    },
  };
}

function deterministicFallbackRank(candidates, requiredSkills = []) {
  const req = requiredSkills.map((s) => s.toLowerCase().trim()).filter(Boolean);
  return [...candidates].sort((a, b) => {
    const aSkill = req.length ? req.filter((s) => a.skills.map((x) => x.toLowerCase()).includes(s)).length / req.length : 0.7;
    const bSkill = req.length ? req.filter((s) => b.skills.map((x) => x.toLowerCase()).includes(s)).length / req.length : 0.7;
    if (bSkill !== aSkill) return bSkill - aSkill;
    if (a.activeTasks !== b.activeTasks) return a.activeTasks - b.activeTasks;
    const aEta = a.estimatedTravelTimeSec ?? 9999;
    const bEta = b.estimatedTravelTimeSec ?? 9999;
    return aEta - bEta;
  });
}

export async function getEligibleCandidatesForIssue(issue, policy) {
  const team = issue.assignedTeam;
  const rejectedIds = new Set((issue.rejectedBy || []).map((r) => String(r.user)));

  const [staff, rooms, workloadRows] = await Promise.all([
    User.find({ active: { $ne: false }, role: { $in: issueWorkers } })
      .select("name role department availability skills maxConcurrentTasks currentLocation")
      .lean(),
    Room.find({ archived: { $ne: true } }).select("_id name floor kind buildingId points").lean(),
    Issue.aggregate([
      { $match: { status: { $ne: "resolved" }, assignedTo: { $ne: null } } },
      { $group: { _id: "$assignedTo", count: { $sum: 1 } } },
    ]),
  ]);

  const activeCounts = new Map(workloadRows.map((row) => [String(row._id), row.count]));
  const targetRoom = issue.room ? rooms.find((r) => String(r._id) === String(issue.room._id || issue.room)) : null;
  const targetLocation = {
    buildingId: targetRoom?.buildingId || issue.location?.buildingId || "main",
    floor: targetRoom?.floor ?? issue.location?.floor ?? 1,
    coordinates: targetRoom ? roomCenter(targetRoom) : { x: 0, y: 0 },
  };

  const candidates = [];
  for (const person of staff) {
    if (!servesTeam(person, team)) continue;
    if (!availableForAssignment(person)) continue;
    if (rejectedIds.has(String(person._id))) continue;

    const activeTasks = activeCounts.get(String(person._id)) || 0;
    const maxConcurrentTasks = person.maxConcurrentTasks || 3;
    if (activeTasks >= maxConcurrentTasks) continue;

    const fresh = isLocationFresh(person.currentLocation, policy.locationStaleSeconds);
    const route = fresh
      ? calculateIndoorRoute(rooms, person.currentLocation, targetLocation)
      : { distanceMeters: null, estimatedTravelTimeSec: null, simulated: true, waypoints: [] };

    candidates.push({
      employeeId: String(person._id),
      name: person.name,
      department: person.department,
      skills: Array.isArray(person.skills) ? person.skills : [],
      availability: person.availability || "available",
      activeTasks,
      maxConcurrentTasks,
      currentLocation: fresh
        ? {
            buildingId: person.currentLocation.buildingId || "main",
            floor: person.currentLocation.floor,
            zone: person.currentLocation.zone,
            coordinates: person.currentLocation.coordinates,
            source: person.currentLocation.source,
          }
        : null,
      locationFresh: fresh,
      locationUpdatedAt: person.currentLocation?.updatedAt || null,
      estimatedTravelDistanceM: route.distanceMeters,
      estimatedTravelTimeSec: route.estimatedTravelTimeSec,
      routeSimulated: route.simulated,
      routeWaypoints: route.waypoints,
      eligible: true,
    });
  }

  return { candidates, rooms, targetLocation };
}

export async function selectBestAssigneeForIssue(
  issue,
  { useAi = true, reason = "initial_assignment", aiTimeoutMs = undefined } = {},
) {
  const policy = await getDispatchPolicy();
  const { candidates } = await getEligibleCandidatesForIssue(issue, policy);
  const emergency = detectEmergency(`${issue.issue} ${issue.note || ""}`);

  if (!candidates.length) {
    return {
      selected: null,
      decision: {
        mode: "none",
        model: "",
        optimizerStatus: "NO_ELIGIBLE_CANDIDATES",
        score: null,
        reasonCodes: ["NO_ELIGIBLE_STAFF"],
        summary: "No eligible available staff found for this department.",
        candidatesConsidered: 0,
        estimatedTravelTimeSec: null,
        estimatedTravelDistanceM: null,
        supervisorReviewRequired: true,
        decidedAt: new Date(),
      },
    };
  }

  const taskSummary = {
    taskId: String(issue._id),
    category: issue.category,
    issue: issue.issue,
    department: issue.assignedTeam,
    priority: emergency ? "critical" : issue.priority || issue.severity || "medium",
    requiredSkills: issue.requiredSkills || [],
    floor: issue.location?.floor ?? issue.room?.floor ?? 1,
    reason,
  };

  let aiEval = null;
  let mode = "deterministic_fallback";
  if (useAi && policy.aiAutoAssignEnabled) {
    try {
      const sanitizedCandidates = candidates.map((c) => ({
        employeeId: c.employeeId,
        department: c.department,
        skills: c.skills,
        availability: c.availability,
        activeTasks: c.activeTasks,
        currentWorkload: c.activeTasks === 0 ? "low" : c.activeTasks === 1 ? "medium" : "high",
        currentLocation: c.currentLocation,
        locationFresh: c.locationFresh,
        estimatedTravelTimeSec: c.estimatedTravelTimeSec,
        estimatedTravelDistanceM: c.estimatedTravelDistanceM,
      }));
      aiEval =
        reason === "initial_assignment"
          ? await evaluateAssignmentSuitability(taskSummary, sanitizedCandidates, aiTimeoutMs)
          : await evaluateReassignmentDecision(taskSummary, reason, sanitizedCandidates, aiTimeoutMs);
      mode = "hybrid_qwen3_ortools";
    } catch {
      aiEval = null;
      mode = "ortools_fallback";
    }
  }

  const aiScoreById = new Map();
  if (aiEval?.rankedCandidates) {
    for (const rc of aiEval.rankedCandidates) {
      aiScoreById.set(rc.employeeId, rc.score);
    }
  } else if (aiEval?.recommendedEmployeeId) {
    aiScoreById.set(aiEval.recommendedEmployeeId, 95);
  }

  const enriched = candidates.map((c) => ({
    ...c,
    aiScore: aiScoreById.get(c.employeeId) ?? null,
  }));

  let optimizerResult = null;
  try {
    optimizerResult = await optimizeAssignments(
      [taskSummary],
      { [taskSummary.taskId]: enriched },
      policy.scoringWeights,
    );
  } catch {
    optimizerResult = null;
  }

  const pickedOpt = optimizerResult?.assignments?.[0];
  let chosenCandidate = null;
  let reasonCodes = [];
  let score = null;
  let optimizerStatus = optimizerResult?.status || "FALLBACK";

  if (pickedOpt) {
    chosenCandidate = enriched.find((c) => c.employeeId === pickedOpt.employeeId) || null;
    reasonCodes = pickedOpt.reasonCodes || [];
    score = pickedOpt.score;
  }

  if (!chosenCandidate) {
    const ranked = deterministicFallbackRank(enriched, issue.requiredSkills || []);
    chosenCandidate = ranked[0];
    reasonCodes = ["DEPARTMENT_MATCH", "AVAILABLE", "DETERMINISTIC_FALLBACK"];
    optimizerStatus = "FALLBACK_RANKING";
  }

  return {
    selected: chosenCandidate,
    decision: {
      mode,
      model: aiEval?.model || "",
      optimizerStatus,
      score,
      reasonCodes,
      summary:
        aiEval?.summary ||
        `Selected ${chosenCandidate.name} based on department match, availability, workload (${chosenCandidate.activeTasks} active), and route ETA.`,
      candidatesConsidered: candidates.length,
      estimatedTravelTimeSec: chosenCandidate.estimatedTravelTimeSec,
      estimatedTravelDistanceM: chosenCandidate.estimatedTravelDistanceM,
      supervisorReviewRequired: emergency || Boolean(aiEval?.requiresSupervisorReview),
      decidedAt: new Date(),
    },
  };
}
