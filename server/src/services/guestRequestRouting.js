import IssueCatalog from "../models/IssueCatalog.js";

import { routes, general, classifyRequest } from "../../../shared/guestRequestClassifier.js";

export async function setupGuestRequestCatalog({ reactivate = false } = {}) {
  await IssueCatalog.init();
  for (const { category, issue, responsibleTeam } of [...routes, general]) {
    const custom = category === general.category ? { allowsCustomTitle: true } : {};
    const defaults = { category, issue, responsibleTeam, severity: "medium", timeLimitMinutes: 30 };
    const now = new Date();
    const update = reactivate
      ? { $setOnInsert: defaults, $set: { active: true, ...custom } }
      : { $setOnInsert: { ...defaults, active: true, ...custom, createdAt: now, updatedAt: now } };
    await IssueCatalog.updateOne({ category, issue }, update, { upsert: true, timestamps: reactivate });
  }
}

export async function routeWrittenRequest(title, description) {
  const result = classifyRequest(title, description);
  if (result !== general) {
    const { category, issue } = result;
    const entry = await IssueCatalog.findOne({ category, issue, active: true });
    if (entry) return entry;
  }
  return IssueCatalog.findOne({ category: general.category, issue: general.issue, active: true });
}
