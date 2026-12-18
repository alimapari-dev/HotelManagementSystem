export const ticketLabels = {
  open: "Reported",
  accepted: "Accepted",
  assigned: "Staff Assigned",
  on_the_way: "On the Way",
  in_progress: "In Progress",
  resolved: "Resolved",
};

export function submissionFor(attempt, payload) {
  const contents = JSON.stringify(payload);
  if (attempt.current?.contents !== contents) {
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    const key = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
    attempt.current = { contents, key };
  }
  return { ...payload, submissionKey: attempt.current.key };
}

export function orderingAvailability(menu, time) {
  const slots = menu.availableSlots.filter(
    slot => slot >= time && slot >= menu.serviceStartTime && slot <= menu.serviceEndTime,
  );
  const beforeOpen = Boolean(menu.orderingStartTime && time < menu.orderingStartTime);
  const windows = menu.orderingWindows || [];
  const outsideWindow = windows.length > 0 && !windows.some(({ start, end }) => time >= start && time <= end);
  const closed = beforeOpen || outsideWindow || time > menu.preorderCutoffTime || !slots.length;
  return { slots, windows, beforeOpen, closed };
}

// MongoDB may return dinner before lunch. Prefer the earliest slot a guest can book now.
export function defaultDiningService(menus, time) {
  const options = menus.map(menu => ({ menu, ...orderingAvailability(menu, time) }));
  const bookable = options.filter(option => !option.closed)
    .sort((a, b) => a.slots[0].localeCompare(b.slots[0]));
  return bookable[0]?.menu.service || options.find(option => option.slots.length)?.menu.service ||
    menus[0]?.service || "breakfast";
}
