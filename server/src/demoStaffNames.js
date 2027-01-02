import { demoTeams } from "../../shared/demoStaff.js";
import AuditLog from "./models/AuditLog.js";
import BuffetMenu from "./models/BuffetMenu.js";
import Issue from "./models/Issue.js";
import User from "./models/User.js";

export async function renameDemoStaff() {
  const allowProd =
    process.argv.includes("--allow-production") || process.env.ALLOW_PRODUCTION_SEED === "true";
  if (process.env.NODE_ENV === "production" && !allowProd) {
    throw new Error("Demo data is only available outside production.");
  }
  let renamed = 0;
  for (const { members } of demoTeams) {
    for (const { email, role, name } of members) {
      const user = await User.findOne({ email, role }).select("name role").lean();
      if (!user || user.name === name) continue;
      renamed += await renameDemoStaffMember(user, name);
    }
  }
  return renamed;
}

async function renameDemoStaffMember(user, name) {
  const { _id, name: previousName, role } = user;
  const options = { timestamps: false };
  await Issue.updateMany({ assignedTo: _id, assignedToName: { $ne: name } },
    { $set: { assignedToName: name }, $inc: { __v: 1 } }, options);
  await AuditLog.updateMany({ actor: _id, actorName: previousName },
    { $set: { actorName: name } }, options);

  // Older records store a name without a staff ID. Skip ambiguous matches.
  if (!(await User.exists({ _id: { $ne: _id }, role, name: previousName }))) {
    await Issue.updateMany({
      reportedBy: previousName, "history.0.actorName": previousName, "history.0.actorRole": role,
    }, { $set: { reportedBy: name }, $inc: { __v: 1 } }, options);
    await Issue.updateMany({
      history: { $elemMatch: { actorName: previousName, actorRole: role } },
    }, { $set: { "history.$[event].actorName": name }, $inc: { __v: 1 } }, {
      ...options, arrayFilters: [{ "event.actorName": previousName, "event.actorRole": role }],
    });
    if (role === "chef") {
      await BuffetMenu.updateMany({ updatedBy: previousName },
        { $set: { updatedBy: name }, $inc: { __v: 1 } }, options);
    }
  }

  // Retain the old name until its references have been migrated so a retry can finish them.
  const result = await User.updateOne({ _id, name: previousName, role },
    { $set: { name }, $inc: { __v: 1 } }, options);
  return result.modifiedCount;
}
