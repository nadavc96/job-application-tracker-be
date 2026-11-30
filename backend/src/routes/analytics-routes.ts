import { Router } from "express";
import { authenticateUser } from "../middleware/authenticate";
import { getAnalytics } from "../controllers/analytics-controller";

const router = Router();

router.get("/analytics", authenticateUser, getAnalytics);

export default router;
