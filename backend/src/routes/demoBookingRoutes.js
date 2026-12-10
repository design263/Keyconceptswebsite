import { Router } from "express";
import { body, param } from "express-validator";
import {
  cancelDemoBooking,
  createDemoBooking,
  deleteDemoBooking,
  getDemoBooking,
  getDemoSlots,
  listDemoBookings,
  rescheduleDemoBooking,
  retryDemoBookingDeliveries,
  updateDemoBooking,
} from "../controllers/demoBookingController.js";
import { protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import { verifyCaptcha } from "../middlewares/verifyCaptcha.js";

const router = Router();

router.get("/slots", getDemoSlots);

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("date").matches(/^\d{4}-\d{2}-\d{2}$/).withMessage("Valid date (YYYY-MM-DD) is required"),
    body("startTime").matches(/^\d{2}:\d{2}$/).withMessage("Valid startTime (HH:mm) is required"),
    body("durationMinutes").isIn([30, 60, "30", "60"]).withMessage("Duration must be 30 or 60"),
    body("captchaId").trim().notEmpty(),
    body("captchaText").trim().notEmpty(),
  ],
  validate,
  verifyCaptcha,
  createDemoBooking
);

router.get("/", protect, listDemoBookings);
router.get("/:id", protect, param("id").isMongoId(), validate, getDemoBooking);
router.patch("/:id", protect, param("id").isMongoId(), validate, updateDemoBooking);
router.delete("/:id", protect, param("id").isMongoId(), validate, deleteDemoBooking);
router.post("/:id/reschedule", protect, param("id").isMongoId(), validate, rescheduleDemoBooking);
router.post("/:id/cancel", protect, param("id").isMongoId(), validate, cancelDemoBooking);
router.post("/:id/retry-delivery", protect, param("id").isMongoId(), validate, retryDemoBookingDeliveries);

export default router;
