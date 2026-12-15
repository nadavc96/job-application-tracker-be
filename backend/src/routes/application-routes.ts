import { Router } from "express";
import { authenticateUser } from "../middleware/authenticate";
import {
  getAllApplications,
  addApplication,
  deleteApplication,
  editApplication,
} from "../controllers/applications-controller";
import {
  validateAddApplication,
  validateDeleteApplication,
  validateEditApplication,
  validateGetAllApplications,
} from "../middleware/validation";
import { getDashboardStats } from "../services/applications-service";

const router = Router();

router.get("/applications/stats", authenticateUser, getDashboardStats);
router.get(
  "/applications",
  authenticateUser,
  validateGetAllApplications,
  getAllApplications,
);
router.post(
  "/applications",
  authenticateUser,
  validateAddApplication,
  addApplication,
);
router.delete(
  "/applications/:id",
  authenticateUser,
  validateDeleteApplication,
  deleteApplication,
);
router.patch(
  "/applications/:id",
  authenticateUser,
  validateEditApplication,
  editApplication,
);

export default router;
