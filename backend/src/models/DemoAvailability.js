import mongoose from "mongoose";

const dayHoursSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true },
    start: { type: String, default: "10:00", trim: true },
    end: { type: String, default: "18:00", trim: true },
  },
  { _id: false }
);

const blockedDateSchema = new mongoose.Schema(
  {
    date: { type: String, required: true, trim: true }, // YYYY-MM-DD
    reason: { type: String, default: "", trim: true },
  },
  { _id: false }
);

export const DEFAULT_WEEKLY_HOURS = {
  0: { enabled: false, start: "10:00", end: "18:00" },
  1: { enabled: true, start: "10:00", end: "18:00" },
  2: { enabled: true, start: "10:00", end: "18:00" },
  3: { enabled: true, start: "10:00", end: "18:00" },
  4: { enabled: true, start: "10:00", end: "18:00" },
  5: { enabled: true, start: "10:00", end: "18:00" },
  6: { enabled: true, start: "10:00", end: "18:00" },
};

const demoAvailabilitySchema = new mongoose.Schema(
  {
    key: { type: String, default: "default", unique: true, trim: true },
    timezone: { type: String, default: "Asia/Kolkata", trim: true },
    minNoticeMinutes: { type: Number, default: 30, min: 0 },
    maxAdvanceDays: { type: Number, default: 30, min: 1, max: 365 },
    weeklyHours: {
      0: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[0] }) },
      1: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[1] }) },
      2: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[2] }) },
      3: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[3] }) },
      4: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[4] }) },
      5: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[5] }) },
      6: { type: dayHoursSchema, default: () => ({ ...DEFAULT_WEEKLY_HOURS[6] }) },
    },
    blockedDates: { type: [blockedDateSchema], default: [] },
  },
  { timestamps: true }
);

export const DemoAvailability = mongoose.model("DemoAvailability", demoAvailabilitySchema);
