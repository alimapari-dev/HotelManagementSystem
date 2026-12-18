import { Router } from "express";
import multer from "multer";
import {
  getBuilderGeometry, getMapMedia, listMapDrafts, publishMap, removeMap, saveMapDraft, uploadMapMedia,
} from "../controllers/guestMapController.js";
import {
  createAdminOrStaffAccount,
  deleteFloor,
  getHotelSettings,
  getOwnerAnalytics,
  listAdminAccounts,
  listAuditLogs,
  listFloors,
  listRolePermissions,
  updateAdminOrStaffAccount,
  updateHotelSettings,
  updateRolePermissions,
  upsertFloor,
} from "../controllers/superAdminController.js";
import { requireOperationsPermission } from "../utils/permissions.js";
import { requireAuth, requireRole, requireSuperAdmin } from "../middleware/authMiddleware.js";

import { listComplaints, answerComplaint } from "../controllers/complaintController.js";

const router = Router();

router.use(requireAuth);
router.use("/guest-map", requireRole("admin"), requireOperationsPermission("ops.tour.publish"));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024, files: 1 } });
router.get("/guest-map", listMapDrafts);
router.get("/guest-map/media/:id", getMapMedia);
router.get("/guest-map/:floor/builder", requireSuperAdmin, getBuilderGeometry);
router.put("/guest-map/:floor", saveMapDraft);
router.patch("/guest-map/:floor/publish", publishMap);
router.delete("/guest-map/:floor", requireSuperAdmin, removeMap);
router.post("/guest-map/media/:kind", (req, res, next) => {
  if (req.user.role !== "super_admin" && req.params.kind === "diagram") {
    return res.status(403).json({ error: "Only the owner can replace floor diagrams." });
  }
  upload.single("image")(req, res, (error) => {
    if (error) return res.status(400).json({ error: "Upload one image up to 10 MB." });
    return next();
  });
}, uploadMapMedia);

router.use(requireSuperAdmin);
router.get("/complaints", listComplaints);
router.patch("/complaints/:id", answerComplaint);
router.get("/analytics", getOwnerAnalytics);
router.get("/admins", listAdminAccounts);
router.post("/admins", createAdminOrStaffAccount);
router.patch("/admins/:id", updateAdminOrStaffAccount);
router.get("/permissions", listRolePermissions);
router.put("/permissions/:role", updateRolePermissions);
router.get("/audit-logs", listAuditLogs);
router.get("/settings", getHotelSettings);
router.put("/settings", updateHotelSettings);
router.get("/floors", listFloors);
router.post("/floors", upsertFloor);
router.delete("/floors/:floorNumber", deleteFloor);

export default router;
