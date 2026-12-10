import { google } from "googleapis";
import crypto from "crypto";

function getCalendarClient() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;
  const redirectUri =
    process.env.GOOGLE_REDIRECT_URI || "https://developers.google.com/oauthplayground";

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      "Missing Google Calendar OAuth2 credentials (GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REFRESH_TOKEN)."
    );
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret, redirectUri);
  oauth2Client.setCredentials({ refresh_token: refreshToken });

  return google.calendar({ version: "v3", auth: oauth2Client });
}

function buildEventResource(booking) {
  const descriptionLines = [
    `Product / Topic: ${booking.product || "General Demo"}`,
    `Client Name: ${booking.name}`,
    `Client Email: ${booking.email}`,
    booking.phone ? `Phone: ${booking.phone}` : null,
    booking.company ? `Company: ${booking.company}` : null,
    booking.notes ? `\nNotes:\n${booking.notes}` : null,
  ].filter(Boolean);

  return {
    summary: `Key Concepts Demo: ${booking.product || "Product Walkthrough"} (${booking.name})`,
    description: descriptionLines.join("\n"),
    start: {
      dateTime: new Date(booking.startDateTime).toISOString(),
      timeZone: booking.timezone || "Asia/Kolkata",
    },
    end: {
      dateTime: new Date(booking.endDateTime).toISOString(),
      timeZone: booking.timezone || "Asia/Kolkata",
    },
    attendees: [
      {
        email: booking.email,
        displayName: booking.name,
      },
    ],
    conferenceData: {
      createRequest: {
        requestId: crypto.randomUUID(),
        conferenceSolutionKey: { type: "hangoutsMeet" },
      },
    },
  };
}

export async function createDemoEvent(booking) {
  const calendar = getCalendarClient();
  const calendarId = process.env.GOOGLE_CALENDAR_ID || "primary";

  const response = await calendar.events.insert({
    calendarId,
    conferenceDataVersion: 1,
    sendUpdates: "all",
    requestBody: buildEventResource(booking),
  });

  const event = response.data;
  const meetLink =
    event.hangoutLink ||
    event.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ||
    "";

  return {
    eventId: event.id || "",
    meetLink,
  };
}

export async function patchDemoEvent(booking) {
  if (!booking.googleEventId) {
    return createDemoEvent(booking);
  }

  const calendar = getCalendarClient();
  const calendarId = process.env.GOOGLE_CALENDAR_ID || "primary";
  const resource = buildEventResource(booking);
  delete resource.conferenceData; // preserve existing Meet link

  const response = await calendar.events.patch({
    calendarId,
    eventId: booking.googleEventId,
    sendUpdates: "all",
    requestBody: resource,
  });

  const event = response.data;
  const meetLink =
    event.hangoutLink ||
    booking.meetLink ||
    event.conferenceData?.entryPoints?.find((e) => e.entryPointType === "video")?.uri ||
    "";

  return {
    eventId: event.id || booking.googleEventId,
    meetLink,
  };
}

export async function deleteDemoEvent(eventId) {
  if (!eventId) return;
  const calendar = getCalendarClient();
  const calendarId = process.env.GOOGLE_CALENDAR_ID || "primary";

  try {
    await calendar.events.delete({
      calendarId,
      eventId,
      sendUpdates: "all",
    });
  } catch (err) {
    // Ignore if already deleted on Google Calendar
    if (err?.code === 404 || err?.code === 410 || err?.status === 404 || err?.status === 410) {
      return;
    }
    throw err;
  }
}
