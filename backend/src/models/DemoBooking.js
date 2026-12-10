import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    action: {
      type: String,
      enum: ["created", "updated", "rescheduled", "cancelled", "deleted", "retried"],
      required: true,
    },
    reason: { type: String, default: "", trim: true },
    changes: { type: mongoose.Schema.Types.Mixed, default: null },
    performedBy: { type: String, default: "system", trim: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const demoBookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, default: "", trim: true },
    company: { type: String, default: "", trim: true },
    product: { type: String, default: "General Demo", trim: true },
    notes: { type: String, default: "", trim: true },
    durationMinutes: { type: Number, enum: [30, 60], required: true },
    date: { type: String, required: true, trim: true }, // YYYY-MM-DD
    startTime: { type: String, required: true, trim: true }, // HH:mm
    endTime: { type: String, required: true, trim: true }, // HH:mm
    startDateTime: { type: Date, required: true, index: true },
    endDateTime: { type: Date, required: true },
    timezone: { type: String, default: "Asia/Kolkata", trim: true },
    status: {
      type: String,
      enum: ["confirmed", "rescheduled", "cancelled"],
      default: "confirmed",
      index: true,
    },
    googleEventId: { type: String, default: "", trim: true },
    meetLink: { type: String, default: "", trim: true },
    calendarStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    calendarError: { type: String, default: "" },
    clientEmailStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    clientEmailError: { type: String, default: "" },
    salesEmailStatus: {
      type: String,
      enum: ["pending", "sent", "failed"],
      default: "pending",
    },
    salesEmailError: { type: String, default: "" },
    auditLogs: { type: [auditLogSchema], default: [] },
  },
  { timestamps: true }
);

export const DemoBooking = mongoose.model("DemoBooking", demoBookingSchema);
