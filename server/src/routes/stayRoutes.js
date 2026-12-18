import { Router } from "express";
import {
  checkInGuest,
  checkOutGuest,
  listStays,
  provisionGuestLogin,
} from "../controllers/stayController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { requireOperationsPermission } from "../utils/permissions.js";

const router = Router();
router.use(requireAuth, requireRole("admin", "frontdesk"), requireOperationsPermission("ops.guests.checkin_out"));

router.get("/", listStays);
router.post("/:id/guest-login", provisionGuestLogin);
router.post("/checkin", checkInGuest);
router.post("/:id/checkout", checkOutGuest);

export default router;
