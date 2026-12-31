import { issueLocation, issueTiming } from "./issueOperations.js";

const roomFields = "name floor points walls wallHeight amenities status kind roomType";
export const guestRoomFields = roomFields;

export function guestIssue(issue) {
  const {
    _id, ticketCode, category, issue: title, amenity, status, note, guestResolution,
    createdAt, startedAt, acceptedAt, assignedAt, resolvedAt, resolutionDurationMs,
  } = issue;
  const history = [];
  for (const event of issue.history || []) {
    if (event.note === "Accepted for assignment" && event.action === "accepted") continue;
    const stage = event.status === "assigned" && ["accepted", "assignment_accepted"].includes(event.action)
      ? "accepted" : event.status;
    if (history.at(-1)?.status !== stage) {
      history.push({ status: stage, timestamp: event.timestamp });
    }
  }
  return {
    _id, ticketCode, category, issue: title, amenity, status, note,
    room: issue.room?._id || issue.room || null, stay: issue.stay, location: issueLocation(issue),
    assignedToName: issue.assignedTo?.name || issue.assignedToName,
    assignmentDecision: issue.assignmentDecision ? {
      mode: issue.assignmentDecision.mode,
      estimatedTravelTimeSec: issue.assignmentDecision.estimatedTravelTimeSec ?? null,
      estimatedTravelDistanceM: issue.assignmentDecision.estimatedTravelDistanceM ?? null,
      reasonCodes: issue.assignmentDecision.reasonCodes || [],
    } : null,
    resolutionNotes: status === "resolved" ? guestResolution || "" : "",
    createdAt, ...issueTiming(issue, 30), assignedAt, resolvedAt, resolutionDurationMs, history,
    acceptedAt: assignedAt ? issue.assignmentAcceptedAt : acceptedAt,
  };
}

export function guestMenu(menu) {
  const { _id, date, service, serviceStartTime, serviceEndTime, preorderCutoffTime,
    availableSlots, dishes, orderingStartTime, orderingWindows, allowCustom, publishedAt } = menu;
  return {
    _id, date, service, serviceStartTime, serviceEndTime, preorderCutoffTime,
    availableSlots, orderingStartTime, orderingWindows, allowCustom, publishedAt,
    dishes: dishes.map(({ _id: id, name, dietary, preparationMinutes = 10, description, allergens, imageUrl, available, dietaryTags }) => ({
      _id: id, name, dietary, preparationMinutes, description, allergens, imageUrl, available, dietaryTags,
    })),
  };
}

export function guestOrder(order) {
  const { _id, stay, date, service, requestType, dishName, dishDietary, dishAllergens, servings,
    dietaryNotes, allergyInfo, allergyConfirmed, requestedTime, suggestedTime, confirmedTime,
    status, declineReason, requestedAt, suggestedAt, confirmedAt, preparingAt, readyAt, servedAt,
    declinedAt, parentOrder, preparationMinutes, estimatedStartAt, estimatedReadyAt } = order;
  return { _id, stay, date, service, requestType, dishName, dishDietary, dishAllergens, servings,
    dietaryNotes, allergyInfo, allergyConfirmed, requestedTime, suggestedTime, confirmedTime,
    status, declineReason, requestedAt, suggestedAt, confirmedAt, preparingAt, readyAt, servedAt,
    declinedAt, parentOrder, preparationMinutes, estimatedStartAt, estimatedReadyAt };
}
