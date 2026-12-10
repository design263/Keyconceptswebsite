import { Router } from "express";
import { getDemoAvailability, updateDemoAvailability } from "../controllers/demoAvailabilityController.js";
import { protect } from "../middlewares/auth.js";

const router = Router();

router.get("/", getDemoAvailability);
router.put("/", protect, updateDemoAvailability);

export default router;
