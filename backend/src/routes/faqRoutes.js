import { Router } from "express";
import { body, param } from "express-validator";
import {
  createFaq,
  deleteFaq,
  getFaq,
  listFaqs,
  updateFaq,
} from "../controllers/faqController.js";
import { protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

const faqValidation = [
  body("question").notEmpty().withMessage("Question is required"),
  body("answer").notEmpty().withMessage("Answer is required"),
  body("category").optional().isString(),
  body("order").optional().isInt().toInt(),
  body("status").optional().isIn(["active", "inactive"]),
];

router.get("/", listFaqs);
router.get("/:id", param("id").isMongoId(), validate, getFaq);
router.post("/", protect, faqValidation, validate, createFaq);
router.put(
  "/:id",
  protect,
  param("id").isMongoId(),
  ...faqValidation,
  validate,
  updateFaq
);
router.patch(
  "/:id",
  protect,
  param("id").isMongoId(),
  ...faqValidation.map((v) => v.optional()),
  validate,
  updateFaq
);
router.delete("/:id", protect, param("id").isMongoId(), validate, deleteFaq);

export default router;
