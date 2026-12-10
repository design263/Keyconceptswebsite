import { Router } from "express";
import { body, param } from "express-validator";
import {
  createTestimonial,
  deleteTestimonial,
  getTestimonial,
  listTestimonials,
  updateTestimonial,
} from "../controllers/testimonialController.js";
import { protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

const testimonialValidation = [
  body("name").notEmpty().withMessage("Name is required"),
  body("role").notEmpty().withMessage("Role is required"),
  body("content").notEmpty().withMessage("Testimonial content is required"),
  body("company").optional().isString(),
  body("rating").optional().isInt({ min: 1, max: 5 }).toInt(),
  body("image").optional().isString(),
  body("order").optional().isInt().toInt(),
  body("status").optional().isIn(["active", "inactive"]),
];

router.get("/", listTestimonials);
router.get("/:id", param("id").isMongoId(), validate, getTestimonial);
router.post("/", protect, testimonialValidation, validate, createTestimonial);
router.put(
  "/:id",
  protect,
  param("id").isMongoId(),
  ...testimonialValidation,
  validate,
  updateTestimonial
);
router.patch(
  "/:id",
  protect,
  param("id").isMongoId(),
  ...testimonialValidation.map((v) => v.optional()),
  validate,
  updateTestimonial
);
router.delete("/:id", protect, param("id").isMongoId(), validate, deleteTestimonial);

export default router;
