import { Router } from "express";
import { listBuildings, saveBuilding, moveRooms, deleteBuilding } from "../controllers/buildingController.js";
import { requireOperationsPermission } from "../utils/permissions.js";
import {
  archiveRoom,
  createRoom,
  deleteRoom,
  duplicateRoom,
  getRoomById,
  listRooms,
  updateAmenityStatus,
  updateRoom,
  updateRoomStatus,
} from "../controllers/roomController.js";
import {
  requireAuth,
  requireRole,
  requireSuperAdmin,
} from "../middleware/authMiddleware.js";

const router = Router();

function roomAccess(req, res, next) {
  if (req.user.role === "guest_stay") return next();
  if (!["admin", "super_admin", "frontdesk", "maintenance", "housekeeping"].includes(req.user.role)) {
    return res.status(403).json({ error: "Room access is unavailable for this role." });
  }
  return requireOperationsPermission("ops.map.read")(req, res, next);
}
router.get("/", requireAuth, roomAccess, listRooms);
router.get("/buildings", requireAuth, requireRole("admin", "frontdesk", "housekeeping", "maintenance"),
  requireOperationsPermission("ops.map.read"), listBuildings);
router.post("/buildings", requireAuth, requireSuperAdmin, saveBuilding);
router.patch("/buildings/:id", requireAuth, requireSuperAdmin, saveBuilding);
router.patch("/buildings/:id/rooms", requireAuth, requireSuperAdmin, moveRooms);
router.delete("/buildings/:id", requireAuth, requireSuperAdmin, deleteBuilding);
router.get("/:id", requireAuth, roomAccess, getRoomById);

// Architectural creation/editing/deletion is restricted exclusively to Super Admin.
router.post("/", requireAuth, requireSuperAdmin, createRoom);
router.put("/:id", requireAuth, requireSuperAdmin, updateRoom);
router.post("/:id/duplicate", requireAuth, requireSuperAdmin, duplicateRoom);
router.patch("/:id/archive", requireAuth, requireSuperAdmin, archiveRoom);
router.delete("/:id", requireAuth, requireSuperAdmin, deleteRoom);

// Operational room & amenity condition updates allowed for Admin & operational staff.
router.patch(
  "/:id/status",
  requireAuth,
  requireRole("admin", "frontdesk", "housekeeping", "maintenance"),
  requireOperationsPermission("ops.rooms.status"),
  updateRoomStatus,
);
router.patch(
  "/:id/amenities-status",
  requireAuth,
  requireRole("admin", "housekeeping", "maintenance"),
  requireOperationsPermission("ops.rooms.amenity_status"),
  updateAmenityStatus,
);

export default router;
