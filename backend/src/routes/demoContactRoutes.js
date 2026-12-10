import { Router } from "express";
import { body, param } from "express-validator";
import { protect } from "../middlewares/auth.js";
import { validate } from "../middlewares/validate.js";
import {
  createDemoContact,
  deleteDemoContact,
  listDemoContacts,
  updateDemoContact,
} from "../controllers/demoContactController.js";

const router = Router();

router.use(protect);

router.get("/", listDemoContacts);

router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("phone").trim().notEmpty().withMessage("Phone is required"),
    body("role").trim().notEmpty().withMessage("Role is required"),
    body("products").isArray({ min: 1 }).withMessage("Assign at least one product"),
  ],
  validate,
  createDemoContact
);

router.patch(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid contact id")],
  validate,
  updateDemoContact
);

router.delete(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid contact id")],
  validate,
  deleteDemoContact
);

export default router;
