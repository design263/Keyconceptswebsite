import "dotenv/config";
import "express-async-errors";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import mongoSanitize from "express-mongo-sanitize";
import rateLimit from "express-rate-limit";
import path from "path";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import interviewerRoutes from "./routes/interviewerRoutes.js";
import leadAssigneeRoutes from "./routes/leadAssigneeRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import caseStudyRoutes from "./routes/caseStudyRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import faqRoutes from "./routes/faqRoutes.js";
import demoBookingRoutes from "./routes/demoBookingRoutes.js";
import demoAvailabilityRoutes from "./routes/demoAvailabilityRoutes.js";
import demoContactRoutes from "./routes/demoContactRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import captchaRoutes from "./routes/captchaRoutes.js";
import { connectDB } from "./config/db.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import { startReminderScheduler } from "./services/reminderScheduler.js";

const app = express();

const defaultOrigins = [
  "https://v2.keyconcepts.co.in",
  "https://keyconcepts.co.in",
  "https://www.keyconcepts.co.in",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

const allowedOrigins = [
  ...defaultOrigins,
  ...(process.env.CORS_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];

const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser / same-origin requests (no Origin header)
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  exposedHeaders: ["Content-Type"],
  credentials: true,
  optionsSuccessStatus: 204,
};

/* CORS must run before helmet / routes so preflight gets headers */
app.use(cors(corsOptions));
app.options("*", cors(corsOptions));

/* BASIC MIDDLEWARE */
app.use("/public/pdfs", express.static(path.resolve("backend/src/companyMailPdf")));
app.use("/public/pdfs", express.static(path.resolve("src/companyMailPdf")));

app.use(
  helmet({
    // Allow browser requests from the separate frontend domain
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginOpenerPolicy: { policy: "same-origin-allow-popups" },
  })
);
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(mongoSanitize());
app.use(morgan("dev"));

app.use(
  "/api",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
  })
);

/* API ROUTES */
app.get("/api/health", (_, res) => res.json({ status: "ok" }));
app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/case-studies", caseStudyRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/demo-bookings", demoBookingRoutes);
app.use("/api/demo-availability", demoAvailabilityRoutes);
app.use("/api/demo-contacts", demoContactRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/contact-leads", contactRoutes);
app.use("/api/captcha", captchaRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/", interviewerRoutes);
app.use("/api/", leadAssigneeRoutes);

app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
      startReminderScheduler();
    });
  })
  .catch((error) => {
    console.error("DB connection failed", error);
    process.exit(1);
  });
