import { DemoBooking } from "../models/DemoBooking.js";
import { createDemoEvent, deleteDemoEvent, patchDemoEvent } from "./googleCalendarService.js";
import { sendClientDemoEmail, sendSalesDemoEmail } from "./demoEmailService.js";

async function runDeliveries(bookingId, mode = "confirmed", { onlyFailed = false } = {}) {
  const booking = await DemoBooking.findById(bookingId);
  if (!booking) return null;

  // 1. Google Calendar first (so Meet link is available for emails)
  if (!onlyFailed || booking.calendarStatus !== "sent") {
    try {
      if (mode === "cancelled") {
        if (booking.googleEventId) {
          await deleteDemoEvent(booking.googleEventId);
        }
        booking.calendarStatus = "sent";
        booking.calendarError = "";
      } else if (mode === "rescheduled") {
        const result = await patchDemoEvent(booking);
        booking.googleEventId = result.eventId || booking.googleEventId;
        booking.meetLink = result.meetLink || booking.meetLink;
        booking.calendarStatus = "sent";
        booking.calendarError = "";
      } else {
        const result = await createDemoEvent(booking);
        booking.googleEventId = result.eventId;
        booking.meetLink = result.meetLink;
        booking.calendarStatus = "sent";
        booking.calendarError = "";
      }
    } catch (err) {
      booking.calendarStatus = "failed";
      booking.calendarError = err?.message || "Google Calendar sync failed";
    }
    await booking.save();
  }

  // 2. Client Email
  if (!onlyFailed || booking.clientEmailStatus !== "sent") {
    try {
      await sendClientDemoEmail(booking, mode);
      booking.clientEmailStatus = "sent";
      booking.clientEmailError = "";
    } catch (err) {
      booking.clientEmailStatus = "failed";
      booking.clientEmailError = err?.message || "Client email delivery failed";
    }
    await booking.save();
  }

  // 3. Sales Alert Email
  if (!onlyFailed || booking.salesEmailStatus !== "sent") {
    try {
      await sendSalesDemoEmail(booking, mode);
      booking.salesEmailStatus = "sent";
      booking.salesEmailError = "";
    } catch (err) {
      booking.salesEmailStatus = "failed";
      booking.salesEmailError = err?.message || "Sales email delivery failed";
    }
    await booking.save();
  }

  return booking;
}

export function dispatchNewBookingAsync(bookingId) {
  setImmediate(() => {
    runDeliveries(bookingId, "confirmed").catch((err) => {
      console.error("[DemoDelivery] Async new booking error:", err);
    });
  });
}

export function dispatchRescheduleBookingAsync(bookingId) {
  setImmediate(() => {
    runDeliveries(bookingId, "rescheduled").catch((err) => {
      console.error("[DemoDelivery] Async reschedule error:", err);
    });
  });
}

export function dispatchCancelBookingAsync(bookingId) {
  setImmediate(() => {
    runDeliveries(bookingId, "cancelled").catch((err) => {
      console.error("[DemoDelivery] Async cancel error:", err);
    });
  });
}

export async function retryBookingDeliveries(bookingId) {
  const booking = await DemoBooking.findById(bookingId);
  if (!booking) return null;
  const hadMeetLink = Boolean(booking.meetLink);
  const mode =
    booking.status === "cancelled"
      ? "cancelled"
      : booking.status === "rescheduled"
        ? "rescheduled"
        : "confirmed";
  const updated = await runDeliveries(bookingId, mode, { onlyFailed: true });

  // If Google Calendar succeeded on retry and generated a Meet link that wasn't in earlier emails,
  // re-send the emails so both client and sales receive the Join Google Meet button.
  if (!hadMeetLink && updated?.meetLink && mode !== "cancelled") {
    try {
      await sendClientDemoEmail(updated, mode);
      updated.clientEmailStatus = "sent";
      updated.clientEmailError = "";
    } catch (err) {
      updated.clientEmailStatus = "failed";
      updated.clientEmailError = err?.message || "Client email delivery failed";
    }
    try {
      await sendSalesDemoEmail(updated, mode);
      updated.salesEmailStatus = "sent";
      updated.salesEmailError = "";
    } catch (err) {
      updated.salesEmailStatus = "failed";
      updated.salesEmailError = err?.message || "Sales email delivery failed";
    }
    await updated.save();
  }

  return updated;
}
