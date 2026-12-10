import { DemoAvailability, DEFAULT_WEEKLY_HOURS } from "../models/DemoAvailability.js";
import { DemoBooking } from "../models/DemoBooking.js";

export async function getOrCreateAvailability() {
  let doc = await DemoAvailability.findOne({ key: "default" });
  if (!doc) {
    doc = await DemoAvailability.create({
      key: "default",
      timezone: "Asia/Kolkata",
      minNoticeMinutes: 30,
      maxAdvanceDays: 30,
      weeklyHours: DEFAULT_WEEKLY_HOURS,
      blockedDates: [],
    });
  }
  return doc;
}

function getTimezoneOffsetMs(dateUtcGuess, timeZone) {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  const parts = dtf.formatToParts(dateUtcGuess).reduce((acc, part) => {
    if (part.type !== "literal") acc[part.type] = part.value;
    return acc;
  }, {});
  const hour = parts.hour === "24" ? "00" : parts.hour;
  const asUtc = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(hour),
    Number(parts.minute),
    Number(parts.second)
  );
  return asUtc - dateUtcGuess.getTime();
}

export function zonedTimeToUtc(dateStr, timeStr, timeZone = "Asia/Kolkata") {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);
  const utcGuess = new Date(Date.UTC(y, m - 1, d, hh, mm, 0));
  const offset1 = getTimezoneOffsetMs(utcGuess, timeZone);
  const adjusted = new Date(utcGuess.getTime() - offset1);
  const offset2 = getTimezoneOffsetMs(adjusted, timeZone);
  return offset1 === offset2 ? adjusted : new Date(utcGuess.getTime() - offset2);
}

export function addMinutesToHHMM(hhmm, minutesToAdd) {
  const [hh, mm] = hhmm.split(":").map(Number);
  const total = hh * 60 + mm + minutesToAdd;
  const outH = String(Math.floor(total / 60)).padStart(2, "0");
  const outM = String(total % 60).padStart(2, "0");
  return `${outH}:${outM}`;
}

export function formatTimeLabel(hhmm) {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, "0")} ${suffix}`;
}

export function computeSlotRange({ date, startTime, durationMinutes, timezone }) {
  const startDateTime = zonedTimeToUtc(date, startTime, timezone);
  const endDateTime = new Date(startDateTime.getTime() + durationMinutes * 60 * 1000);
  const endTime = addMinutesToHHMM(startTime, durationMinutes);
  return { startDateTime, endDateTime, endTime };
}

export async function getAvailableSlots({ date, durationMinutes = 30, excludeBookingId = null }) {
  const availability = await getOrCreateAvailability();
  const timezone = availability.timezone || "Asia/Kolkata";
  const duration = Number(durationMinutes) === 60 ? 60 : 30;

  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) {
    return { date, durationMinutes: duration, timezone, slots: [] };
  }

  const dayDate = new Date(Date.UTC(y, m - 1, d));
  const dayOfWeek = dayDate.getUTCDay();
  const dayCfg = availability.weeklyHours?.[dayOfWeek];

  if (!dayCfg?.enabled) {
    return { date, durationMinutes: duration, timezone, slots: [] };
  }

  const isBlocked = (availability.blockedDates || []).some((b) => b.date === date);
  if (isBlocked) {
    return { date, durationMinutes: duration, timezone, slots: [] };
  }

  const [startH, startM] = (dayCfg.start || "10:00").split(":").map(Number);
  const [endH, endM] = (dayCfg.end || "18:00").split(":").map(Number);
  const startTotal = startH * 60 + startM;
  const endTotal = endH * 60 + endM;

  // Query all active bookings overlapping this date window (padded +/- 1 day for TZ)
  const dayStartUtc = new Date(Date.UTC(y, m - 1, d - 1, 0, 0, 0));
  const dayEndUtc = new Date(Date.UTC(y, m - 1, d + 2, 0, 0, 0));

  const bookingFilter = {
    status: { $ne: "cancelled" },
    startDateTime: { $lt: dayEndUtc },
    endDateTime: { $gt: dayStartUtc },
  };
  if (excludeBookingId) {
    bookingFilter._id = { $ne: excludeBookingId };
  }

  const existingBookings = await DemoBooking.find(bookingFilter).select("startDateTime endDateTime");
  const minNoticeCutoff = new Date(
    Date.now() + (availability.minNoticeMinutes ?? 30) * 60 * 1000
  );

  const slots = [];
  for (let mins = startTotal; mins + duration <= endTotal; mins += duration) {
    const hh = String(Math.floor(mins / 60)).padStart(2, "0");
    const mm = String(mins % 60).padStart(2, "0");
    const time = `${hh}:${mm}`;
    const { startDateTime, endDateTime, endTime } = computeSlotRange({
      date,
      startTime: time,
      durationMinutes: duration,
      timezone,
    });

    if (startDateTime < minNoticeCutoff) {
      continue;
    }

    const overlaps = existingBookings.some(
      (b) => startDateTime < b.endDateTime && endDateTime > b.startDateTime
    );

    slots.push({
      time,
      startTime: time,
      endTime,
      label: formatTimeLabel(time),
      available: !overlaps,
    });
  }

  return { date, durationMinutes: duration, timezone, slots };
}
