import { Router } from "express";
import {
  createCatalogItem,
  listCatalog,
  updateCatalogItem,
} from "../controllers/catalogController.js";
import { requireAuth, requireRole } from "../middleware/authMiddleware.js";
import { requireOperationsPermission } from "../utils/permissions.js";

const router = Router();

router.get("/", requireAuth, requireRole("admin", "frontdesk", "housekeeping", "maintenance"), listCatalog);
router.post("/", requireAuth, requireRole("admin"), requireOperationsPermission("ops.catalog.manage"), createCatalogItem);
router.put("/:id", requireAuth, requireRole("admin"), requireOperationsPermission("ops.catalog.manage"), updateCatalogItem);

export default router;
