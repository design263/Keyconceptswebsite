import { getOrCreateAvailability } from "../services/demoSlotService.js";

export const getDemoAvailability = async (_req, res) => {
  const availability = await getOrCreateAvailability();
  return res.json(availability);
};

export const updateDemoAvailability = async (req, res) => {
  const availability = await getOrCreateAvailability();
  const { timezone, minNoticeMinutes, maxAdvanceDays, weeklyHours, blockedDates } = req.body;

  if (timezone !== undefined) availability.timezone = String(timezone).trim() || "Asia/Kolkata";
  if (minNoticeMinutes !== undefined) availability.minNoticeMinutes = Math.max(0, Number(minNoticeMinutes) || 0);
  if (maxAdvanceDays !== undefined) {
    availability.maxAdvanceDays = Math.min(365, Math.max(1, Number(maxAdvanceDays) || 30));
  }
  if (weeklyHours && typeof weeklyHours === "object") {
    for (let day = 0; day <= 6; day++) {
      const incoming = weeklyHours[day] ?? weeklyHours[String(day)];
      if (incoming) {
        availability.weeklyHours[day] = {
          enabled: Boolean(incoming.enabled),
          start: String(incoming.start || "10:00").trim(),
          end: String(incoming.end || "18:00").trim(),
        };
      }
    }
  }
  if (Array.isArray(blockedDates)) {
    availability.blockedDates = blockedDates
      .filter((item) => item && item.date)
      .map((item) => ({
        date: String(item.date).trim(),
        reason: String(item.reason || "").trim(),
      }));
  }

  await availability.save();
  return res.json(availability);
};
