import HotelSetting from "../models/HotelSetting.js";

export const managesIssues = (user) => ["admin", "super_admin"].includes(user?.role);
export const issueWorkers = ["frontdesk", "housekeeping", "maintenance"];
export function workerTeams(user) {
  if (["housekeeping", "frontdesk"].includes(user.role)) return [user.role];
  if (user.role !== "maintenance") return [];
  if (["it", "electrician", "plumber", "maintenance"].includes(user.department)) return [user.department];
  return user.department === "management" ? ["maintenance"] : [];
}

export const servesTeam = (user, team) => workerTeams(user).includes(team);
export const availableForAssignment = (user) => user?.active !== false && (user?.availability || "available") === "available";

export async function issueSLAPolicy() {
  const settings = await HotelSetting.findOne({ key: "default" })
    .select("defaultSlaMinutes escalationEnabled assistedDispatch aiAutoAssignEnabled")
    .lean();
  return {
    assisted: settings?.assistedDispatch === true,
    aiAutoAssign: Boolean(settings && settings.assistedDispatch === true && settings.aiAutoAssignEnabled !== false),
    defaultMinutes: settings?.defaultSlaMinutes ?? 30,
    enabled: settings?.escalationEnabled !== false,
  };
}

export function issueTiming(issue, defaultMinutes, now = Date.now()) {
  const startedAt = issue.startedAt || issue.createdAt;
  const start = new Date(startedAt).getTime();
  const slaTargetMinutes = issue.slaTargetMinutes ?? issue.catalogEntry?.timeLimitMinutes ?? defaultMinutes;
  const due = start + slaTargetMinutes * 60000;
  const resolved = issue.status === "resolved";
  return {
    startedAt, slaTargetMinutes, slaDueAt: new Date(due),
    overdue: !resolved && now >= due,
    elapsedMs: resolved
      ? issue.resolutionDurationMs ?? Math.max(0, new Date(issue.resolvedAt || startedAt).getTime() - start)
      : Math.max(0, now - start),
  };
}

// Include every interval of active work, even across reassignment or reopening.
export function workBreakdown(issue, now = Date.now()) {
  const start = +new Date(issue.startedAt || issue.createdAt);
  const end = issue.resolvedAt ? +new Date(issue.resolvedAt) : now;
  let workStart = null, workMs = 0, first = null, observed = false;
  for (const event of issue.history || []) {
    const at = +new Date(event.timestamp);
    if (!Number.isFinite(at) || at < start || at > end) continue;
    if (event.status === "assigned") first ??= at;
    if (event.status === "in_progress") {
      observed = true;
      workStart ??= at;
    } else if (workStart !== null) {
      workMs += Math.max(0, at - workStart);
      workStart = null;
    }
  }
  if (workStart !== null) workMs += Math.max(0, end - workStart);
  if (first === null && issue.assignedAt) first = +new Date(issue.assignedAt);
  return {
    firstAssignmentMs: first === null ? null : Math.max(0, first - start),
    waitingMs: observed ? Math.max(0, end - start - workMs) : null,
    workMs: observed ? workMs : null,
  };
}

export function issueLocation(issue) {
  if (issue.location?.kind === "facility") {
    const { facilityId, floor, name, details } = issue.location;
    return { kind: "facility", facilityId, floor, name, details };
  }
  return {
    kind: "room",
    name: issue.room?.name || issue.location?.name || "Room",
    floor: issue.room?.floor ?? issue.location?.floor,
    ...(issue.room?.buildingId ? { buildingId: issue.room.buildingId } : {}),
  };
}
