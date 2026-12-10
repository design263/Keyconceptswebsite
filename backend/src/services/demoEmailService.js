import sendEmail from "../../sendEmail.js";
import { DemoContact } from "../models/DemoContact.js";
import { formatTimeLabel } from "./demoSlotService.js";

function formatDisplayDate(dateStr) {
  const [y, m, d] = (dateStr || "").split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildMeetSection(booking) {
  if (booking.status === "cancelled") return "";

  if (booking.meetLink) {
    const safeUrl = escapeHtml(booking.meetLink);
    return `
      <div style="margin:22px 0;padding:18px 20px;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;text-align:center;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#c2410c;margin-bottom:8px;">
          Google Meet Joining Details
        </div>
        <div style="margin:12px 0;">
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer"
             style="display:inline-block;padding:12px 24px;background:#f1592a;color:#ffffff;text-decoration:none;font-weight:700;font-size:14px;border-radius:8px;">
            Join Google Meet
          </a>
        </div>
        <div style="font-size:12px;color:#6b7280;word-break:break-all;">
          Meeting Link: <a href="${safeUrl}" style="color:#f1592a;text-decoration:underline;">${safeUrl}</a>
        </div>
      </div>
    `;
  }

  return `
    <div style="margin:22px 0;padding:16px 18px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;font-size:13px;color:#4b5563;">
      <strong style="color:#111827;">Meeting Link Pending:</strong> Our team will share your Google Meet joining link shortly.
    </div>
  `;
}

function buildBookingDetailsRows(booking) {
  const timeRange = `${formatTimeLabel(booking.startTime)} – ${formatTimeLabel(booking.endTime)}`;
  return `
    <tr>
      <td style="padding:8px 0;color:#6b7280;font-size:14px;">Client:</td>
      <td style="padding:8px 0;font-weight:600;color:#111827;font-size:14px;">${escapeHtml(booking.name)}${booking.company ? ` (${escapeHtml(booking.company)})` : ""}</td>
    </tr>
    <tr>
      <td style="padding:8px 0;color:#6b7280;width:140px;font-size:14px;">Product / Topic:</td>
      <td style="padding:8px 0;font-weight:600;color:#111827;font-size:14px;">${escapeHtml(booking.product || "General Demo")}</td>
    </tr>
    <tr>
      <td style="padding:8px 0;color:#6b7280;font-size:14px;">Date:</td>
      <td style="padding:8px 0;font-weight:600;color:#111827;font-size:14px;">${escapeHtml(formatDisplayDate(booking.date))}</td>
    </tr>
    <tr>
      <td style="padding:8px 0;color:#6b7280;font-size:14px;">Time:</td>
      <td style="padding:8px 0;font-weight:600;color:#111827;font-size:14px;">${escapeHtml(timeRange)} (${booking.durationMinutes} min • ${escapeHtml(booking.timezone || "Asia/Kolkata")})</td>
    </tr>
    ${
      booking.notes
        ? `<tr>
            <td style="padding:8px 0;color:#6b7280;font-size:14px;vertical-align:top;">Agenda / Notes:</td>
            <td style="padding:8px 0;color:#111827;font-size:14px;">${escapeHtml(booking.notes)}</td>
          </tr>`
        : ""
    }
    ${
      booking.meetLink && booking.status !== "cancelled"
        ? `<tr>
            <td style="padding:8px 0;color:#6b7280;font-size:14px;">Google Meet:</td>
            <td style="padding:8px 0;font-size:14px;"><a href="${escapeHtml(booking.meetLink)}" style="color:#f1592a;font-weight:600;">${escapeHtml(booking.meetLink)}</a></td>
          </tr>`
        : ""
    }
  `;
}

export async function sendClientDemoEmail(booking, type = "confirmed") {
  const productName = escapeHtml(booking.product || "Key Concepts");
  const clientName = escapeHtml(booking.name || "there");

  const titles = {
    confirmed: {
      subject: `We're excited to meet you! ${booking.product || "Key Concepts"} Demo Confirmed (${booking.date})`,
      heading: "Your Demo is Confirmed!",
      subheading: "We're looking forward to connecting with you.",
      intro: `Hi ${clientName},<br/><br/>Thank you for booking a live demo of <strong>${productName}</strong> with <strong>Key Concepts</strong>! Our product specialist is looking forward to walking you through how our platform can support your goals and answering any questions you have.`,
      closing:
        "Everything you need to join the session—including your Google Meet link and scheduled time—is right above. If you need to reschedule or share anything ahead of our call, simply reply to this email.",
    },
    rescheduled: {
      subject: `Updated Schedule: ${booking.product || "Key Concepts"} Demo on ${booking.date}`,
      heading: "Your Demo Has Been Rescheduled",
      subheading: "Here is your updated session time.",
      intro: `Hi ${clientName},<br/><br/>Your upcoming <strong>${productName}</strong> demo with <strong>Key Concepts</strong> has been rescheduled. Please find your updated session and Google Meet joining details below:`,
      closing:
        "Your Google Calendar invitation has been updated automatically. If you have any questions before we meet, just reply to this email.",
    },
    cancelled: {
      subject: `Demo Cancelled: ${booking.product || "Key Concepts"} (${booking.date})`,
      heading: "Your Demo Has Been Cancelled",
      subheading: "We hope to connect another time.",
      intro: `Hi ${clientName},<br/><br/>Your scheduled <strong>${productName}</strong> demo with <strong>Key Concepts</strong> for <strong>${escapeHtml(formatDisplayDate(booking.date))}</strong> has been cancelled.`,
      closing:
        "Whenever you're ready to pick a new time, you can book another slot anytime on our website or reply directly to this email.",
    },
  };

  const cfg = titles[type] || titles.confirmed;
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;background:#ffffff;">
      <div style="background:linear-gradient(135deg,#f1592a,#ff7a45);padding:28px 24px;color:#ffffff;">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;opacity:0.9;margin-bottom:6px;">
          Key Concepts
        </div>
        <h2 style="margin:0 0 6px 0;font-size:24px;line-height:1.25;">${cfg.heading}</h2>
        <p style="margin:0;font-size:14px;opacity:0.92;">${cfg.subheading}</p>
      </div>
      <div style="padding:26px 24px;background:#ffffff;color:#374151;line-height:1.65;font-size:14px;">
        <p style="margin-top:0;">${cfg.intro}</p>

        <div style="margin:20px 0;padding:16px 20px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;">
          <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6b7280;margin-bottom:8px;">
            Session Details
          </div>
          <table style="width:100%;border-collapse:collapse;">
            ${buildBookingDetailsRows(booking)}
          </table>
        </div>

        ${buildMeetSection(booking)}

        <p style="font-size:13px;color:#4b5563;">${cfg.closing}</p>
        <p style="font-size:14px;color:#111827;margin-bottom:0;margin-top:20px;">
          Warm regards,<br/>
          <strong>Team Key Concepts</strong>
        </p>
      </div>
    </div>
  `;

  return sendEmail({
    to: booking.email,
    subject: cfg.subject,
    html,
  });
}

export async function sendSalesDemoEmail(booking, type = "confirmed") {
  const contacts = await DemoContact.find({
    isActive: true,
    products: booking.product,
  }).select("email");

  const to = [...new Set(contacts.map((c) => c.email).filter(Boolean))];
  if (!to.length) {
    throw new Error("No demo contacts assigned for this product.");
  }

  const labels = {
    confirmed: "New Demo Booked",
    rescheduled: "Demo Rescheduled",
    cancelled: "Demo Cancelled",
  };
  const label = labels[type] || labels.confirmed;

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:620px;margin:0 auto;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;background:#ffffff;">
      <div style="background:#111827;padding:22px 24px;color:#ffffff;">
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#ff7a45;margin-bottom:4px;">
          Sales Alert
        </div>
        <h2 style="margin:0;font-size:20px;">${label}: ${escapeHtml(booking.name)}</h2>
      </div>
      <div style="padding:24px;background:#ffffff;color:#374151;line-height:1.6;font-size:14px;">
        ${buildMeetSection(booking)}
        <div style="padding:16px 20px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#6b7280;width:140px;">Client Name:</td><td style="padding:8px 0;font-weight:600;color:#111827;">${escapeHtml(booking.name)}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;">Email:</td><td style="padding:8px 0;"><a href="mailto:${escapeHtml(booking.email)}" style="color:#f1592a;">${escapeHtml(booking.email)}</a></td></tr>
            ${booking.phone ? `<tr><td style="padding:8px 0;color:#6b7280;">Phone:</td><td style="padding:8px 0;color:#111827;">${escapeHtml(booking.phone)}</td></tr>` : ""}
            ${booking.company ? `<tr><td style="padding:8px 0;color:#6b7280;">Company:</td><td style="padding:8px 0;color:#111827;">${escapeHtml(booking.company)}</td></tr>` : ""}
            ${buildBookingDetailsRows(booking)}
            ${booking.notes ? `<tr><td style="padding:8px 0;color:#6b7280;vertical-align:top;">Notes:</td><td style="padding:8px 0;color:#111827;">${escapeHtml(booking.notes)}</td></tr>` : ""}
          </table>
        </div>
      </div>
    </div>
  `;

  return sendEmail({
    to,
    subject: `[${label}] ${booking.name} - ${booking.product || "Demo"} (${booking.date})`,
    html,
  });
}
