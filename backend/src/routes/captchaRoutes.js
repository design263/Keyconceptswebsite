import { Router } from "express";
import rateLimit from "express-rate-limit";
import { createCaptcha } from "../controllers/captchaController.js";

const router = Router();

const captchaLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many captcha requests. Please try again later." },
});

router.get("/", captchaLimiter, createCaptcha);

export default router;
