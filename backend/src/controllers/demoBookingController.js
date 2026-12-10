import { DemoBooking } from "../models/DemoBooking.js";
import { paginatedResponse } from "../utils/apiResponse.js";
import {
  computeSlotRange,
  getAvailableSlots,
  getOrCreateAvailability,
} from "../services/demoSlotService.js";
import {
  dispatchCancelBookingAsync,
  dispatchNewBookingAsync,
  dispatchRescheduleBookingAsync,
  retryBookingDeliveries,
} from "../services/demoDeliveryService.js";
import { deleteDemoEvent } from "../services/googleCalendarService.js";

const getAdminActor = (req) =>
  req.user?.email || req.user?.name || req.user?.id || "admin";

export const getDemoSlots = async (req, res) => {
  const { date, duration = 30, excludeBookingId } = req.query;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(String(date))) {
    return res.status(400).json({ message: "Valid date (YYYY-MM-DD) is required" });
  }
  const result = await getAvailableSlots({
    date: String(date),
    durationMinutes: Number(duration) === 60 ? 60 : 30,
    excludeBookingId: excludeBookingId ? String(excludeBookingId) : null,
  });
  return res.json(result);
};

export const createDemoBooking = async (req, res) => {
  const {
    name,
    email,
    phone = "",
    company = "",
    product = "General Demo",
    notes = "",
    durationMinutes,
    date,
    startTime,
  } = req.body;

  const duration = Number(durationMinutes) === 60 ? 60 : 30;
  const availability = await getOrCreateAvailability();
  const timezone = availability.timezone || "Asia/Kolkata";

  const slotCheck = await getAvailableSlots({ date, durationMinutes: duration });
  const matchedSlot = slotCheck.slots.find((s) => s.startTime === startTime && s.available);
  if (!matchedSlot) {
    return res.status(409).json({
      message: "The selected time slot is no longer available. Please choose another slot.",
    });
  }

  const { startDateTime, endDateTime, endTime } = computeSlotRange({
    date,
    startTime,
    durationMinutes: duration,
    timezone,
  });

  const booking = await DemoBooking.create({
    name,
    email,
    phone,
    company,
    product: product || "General Demo",
    notes,
    durationMinutes: duration,
    date,
    startTime,
    endTime,
    startDateTime,
    endDateTime,
    timezone,
    status: "confirmed",
    auditLogs: [
      {
        action: "created",
        reason: "Booked via website",
        performedBy: email,
      },
    ],
  });

  dispatchNewBookingAsync(booking._id);

  return res.status(201).json({
    message: "Demo scheduled successfully",
    booking,
  });
};

export const listDemoBookings = async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 10);
  const sort = req.query.sort || "-createdAt";
  const { q, status } = req.query;

  const filter = {};
  if (status) filter.status = status;
  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { email: { $regex: q, $options: "i" } },
      { company: { $regex: q, $options: "i" } },
      { product: { $regex: q, $options: "i" } },
    ];
  }

  const [data, total] = await Promise.all([
    DemoBooking.find(filter).sort(sort).skip((page - 1) * limit).limit(limit),
    DemoBooking.countDocuments(filter),
  ]);

  return res.json(paginatedResponse({ data, total, page, limit }));
};

export const getDemoBooking = async (req, res) => {
  const booking = await DemoBooking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Demo booking not found" });
  return res.json(booking);
};

export const updateDemoBooking = async (req, res) => {
  const { reason, name, email, phone, company, product, notes } = req.body;
  if (!reason || !String(reason).trim()) {
    return res.status(400).json({ message: "Audit reason is required to update a booking" });
  }

  const booking = await DemoBooking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Demo booking not found" });

  const changes = {};
  const fields = { name, email, phone, company, product, notes };
  for (const [k, v] of Object.entries(fields)) {
    if (v !== undefined && v !== booking[k]) {
      changes[k] = { from: booking[k], to: v };
      booking[k] = v;
    }
  }

  booking.auditLogs.push({
    action: "updated",
    reason: String(reason).trim(),
    changes,
    performedBy: getAdminActor(req),
  });

  await booking.save();
  return res.json(booking);
};

export const rescheduleDemoBooking = async (req, res) => {
  const { date, startTime, durationMinutes, reason } = req.body;
  if (!reason || !String(reason).trim()) {
    return res.status(400).json({ message: "Audit reason is required to reschedule a booking" });
  }
  if (!date || !startTime) {
    return res.status(400).json({ message: "New date and startTime are required" });
  }

  const booking = await DemoBooking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Demo booking not found" });

  const duration = Number(durationMinutes || booking.durationMinutes) === 60 ? 60 : 30;
  const availability = await getOrCreateAvailability();
  const timezone = availability.timezone || booking.timezone || "Asia/Kolkata";

  const slotCheck = await getAvailableSlots({
    date,
    durationMinutes: duration,
    excludeBookingId: booking._id,
  });
  const matchedSlot = slotCheck.slots.find((s) => s.startTime === startTime && s.available);
  if (!matchedSlot) {
    return res.status(409).json({ message: "Selected reschedule slot is not available" });
  }

  const { startDateTime, endDateTime, endTime } = computeSlotRange({
    date,
    startTime,
    durationMinutes: duration,
    timezone,
  });

  const previous = {
    date: booking.date,
    startTime: booking.startTime,
    durationMinutes: booking.durationMinutes,
  };

  booking.date = date;
  booking.startTime = startTime;
  booking.endTime = endTime;
  booking.durationMinutes = duration;
  booking.startDateTime = startDateTime;
  booking.endDateTime = endDateTime;
  booking.timezone = timezone;
  booking.status = "rescheduled";
  booking.calendarStatus = "pending";
  booking.calendarError = "";
  booking.clientEmailStatus = "pending";
  booking.clientEmailError = "";
  booking.salesEmailStatus = "pending";
  booking.salesEmailError = "";

  booking.auditLogs.push({
    action: "rescheduled",
    reason: String(reason).trim(),
    changes: {
      from: previous,
      to: { date, startTime, durationMinutes: duration },
    },
    performedBy: getAdminActor(req),
  });

  await booking.save();
  dispatchRescheduleBookingAsync(booking._id);

  return res.json(booking);
};

export const cancelDemoBooking = async (req, res) => {
  const { reason } = req.body;
  if (!reason || !String(reason).trim()) {
    return res.status(400).json({ message: "Audit reason is required to cancel a booking" });
  }

  const booking = await DemoBooking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Demo booking not found" });

  booking.status = "cancelled";
  booking.calendarStatus = "pending";
  booking.calendarError = "";
  booking.clientEmailStatus = "pending";
  booking.clientEmailError = "";
  booking.salesEmailStatus = "pending";
  booking.salesEmailError = "";

  booking.auditLogs.push({
    action: "cancelled",
    reason: String(reason).trim(),
    performedBy: getAdminActor(req),
  });

  await booking.save();
  dispatchCancelBookingAsync(booking._id);

  return res.json(booking);
};

export const deleteDemoBooking = async (req, res) => {
  const reason = req.body?.reason || req.query?.reason;
  if (!reason || !String(reason).trim()) {
    return res.status(400).json({ message: "Audit reason is required to delete a booking" });
  }

  const booking = await DemoBooking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Demo booking not found" });

  if (booking.googleEventId && booking.status !== "cancelled") {
    try {
      await deleteDemoEvent(booking.googleEventId);
    } catch (err) {
      console.error("[DemoBooking] Calendar delete on booking removal failed:", err?.message);
    }
  }

  await DemoBooking.findByIdAndDelete(req.params.id);
  return res.json({ message: "Demo booking deleted", reason: String(reason).trim() });
};

export const retryDemoBookingDeliveries = async (req, res) => {
  const booking = await DemoBooking.findById(req.params.id);
  if (!booking) return res.status(404).json({ message: "Demo booking not found" });

  booking.auditLogs.push({
    action: "retried",
    reason: req.body?.reason || "Manual retry by admin",
    performedBy: getAdminActor(req),
  });
  await booking.save();

  const updated = await retryBookingDeliveries(booking._id);
  return res.json(updated);
};
