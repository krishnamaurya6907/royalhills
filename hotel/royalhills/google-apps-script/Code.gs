/**
 * Hotel Royal Hills, Vasai — Google Apps Script Backend
 *
 * SETUP:
 * 1. Update HOTEL_EMAIL and ADMIN_PASSWORD below.
 * 2. Deploy as Web App: Execute as "Me", Who has access: "Anyone".
 * 3. Paste the Web App URL into assets/js/config.js (GOOGLE_SCRIPT_URL).
 */

const HOTEL_EMAIL = "your-hotel-email@example.com"; // <-- Replace with hotel email for new booking alerts
const ADMIN_PASSWORD = "ChangeMeToStrongPassword"; // <-- Replace with your staff admin password

const SHEET_BOOKINGS = "Bookings";
const SHEET_SETTINGS = "Settings";
const SHEET_ENQUIRIES = "Enquiries";

function getOrCreateSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let bookings = ss.getSheetByName(SHEET_BOOKINGS);
  if (!bookings) {
    bookings = ss.insertSheet(SHEET_BOOKINGS);
    bookings.appendRow([
      "bookingId", "status", "createdAt", "checkin", "checkout",
      "adults", "children", "rooms", "roomChoice", "fullName",
      "mobile", "email", "arrivalTime", "airportShuttle", "specialRequests"
    ]);
  }

  let settings = ss.getSheetByName(SHEET_SETTINGS);
  if (!settings) {
    settings = ss.insertSheet(SHEET_SETTINGS);
    settings.appendRow(["key", "value"]);
    settings.appendRow(["phone", ""]);
    settings.appendRow(["whatsapp", ""]);
    settings.appendRow(["address", "Off NH48 Highway, Vasai, Maharashtra"]);
  }

  let enquiries = ss.getSheetByName(SHEET_ENQUIRIES);
  if (!enquiries) {
    enquiries = ss.insertSheet(SHEET_ENQUIRIES);
    enquiries.appendRow([
      "enquiryId", "createdAt", "name", "mobile", "email",
      "eventDate", "eventType", "seatingStyle", "guests", "roomsNeeded", "notes"
    ]);
  }

  return { bookings, settings, enquiries };
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function readSettingsObject(settingsSheet) {
  const rows = settingsSheet.getDataRange().getValues();
  const out = { phone: "", whatsapp: "", address: "" };
  for (let i = 1; i < rows.length; i++) {
    const key = String(rows[i][0] || "").trim();
    const val = String(rows[i][1] || "").trim();
    if (key) out[key] = val;
  }
  return out;
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "";
  const { bookings, settings } = getOrCreateSheets();

  if (action === "getSettings") {
    return jsonOut({ ok: true, settings: readSettingsObject(settings) });
  }

  if (action === "getBookings") {
    const pw = (e.parameter && e.parameter.password) || "";
    if (pw !== ADMIN_PASSWORD) {
      return jsonOut({ ok: false, error: "Unauthorized" });
    }
    const rows = bookings.getDataRange().getValues();
    const headers = rows[0];
    const list = [];
    for (let i = rows.length - 1; i >= 1; i--) {
      const item = {};
      headers.forEach((h, idx) => { item[h] = rows[i][idx]; });
      list.push(item);
    }
    return jsonOut({ ok: true, bookings: list });
  }

  return jsonOut({ ok: true, service: "Hotel Royal Hills, Vasai API" });
}

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || "{}");
    const action = body.action;
    const { bookings, settings, enquiries } = getOrCreateSheets();

    if (action === "createBooking") {
      const b = body.booking || {};
      const bookingId = body.bookingId || ("HRH-" + Date.now().toString().slice(-6));
      const createdAt = new Date().toISOString();

      bookings.appendRow([
        bookingId,
        "Pending",
        createdAt,
        b.checkin || "",
        b.checkout || "",
        b.adults || "",
        b.children || "0",
        b.rooms || "1",
        b.roomChoice || "",
        b.fullName || "",
        b.mobile || "",
        b.email || "",
        b.arrivalTime || "",
        b.airportShuttle || "No",
        b.specialRequests || "None"
      ]);

      if (HOTEL_EMAIL && HOTEL_EMAIL.indexOf("@") > 0 && HOTEL_EMAIL !== "your-hotel-email@example.com") {
        const subject = `New Booking Request: ${bookingId} — ${b.fullName || "Guest"}`;
        const msg = [
          "New booking request received for Hotel Royal Hills, Vasai:",
          "",
          `Booking ID: ${bookingId}`,
          `Guest: ${b.fullName}`,
          `Mobile: ${b.mobile}`,
          `Email: ${b.email}`,
          `Check-in: ${b.checkin} (11:00 AM)`,
          `Check-out: ${b.checkout} (10:00 AM)`,
          `Guests: ${b.adults} Adult(s), ${b.children} Child(ren)`,
          `Rooms: ${b.rooms} — ${b.roomChoice}`,
          `Arrival Time: ${b.arrivalTime}`,
          `Airport Shuttle: ${b.airportShuttle}`,
          `Special Requests: ${b.specialRequests || "None"}`,
          "",
          "Open your Staff Admin page to confirm, call, or WhatsApp the guest."
        ].join("\n");
        MailApp.sendEmail(HOTEL_EMAIL, subject, msg);
      }

      return jsonOut({ ok: true, bookingId });
    }

    if (action === "createEnquiry") {
      const ev = body.enquiry || {};
      const enquiryId = "EV-" + Date.now().toString().slice(-6);
      const createdAt = new Date().toISOString();

      enquiries.appendRow([
        enquiryId,
        createdAt,
        ev.name || "",
        ev.mobile || "",
        ev.email || "",
        ev.eventDate || "",
        ev.eventType || "",
        ev.seatingStyle || "",
        ev.guests || "",
        ev.roomsNeeded || "",
        ev.notes || ""
      ]);

      if (HOTEL_EMAIL && HOTEL_EMAIL.indexOf("@") > 0 && HOTEL_EMAIL !== "your-hotel-email@example.com") {
        const subject = `New Event Enquiry: ${enquiryId} — ${ev.name || "Guest"}`;
        const msg = [
          "New event enquiry received for Hotel Royal Hills, Vasai:",
          "",
          `Enquiry ID: ${enquiryId}`,
          `Name: ${ev.name}`,
          `Mobile: ${ev.mobile}`,
          `Email: ${ev.email}`,
          `Preferred Date: ${ev.eventDate}`,
          `Event Type: ${ev.eventType}`,
          `Seating Style: ${ev.seatingStyle}`,
          `Estimated Guests: ${ev.guests}`,
          `Rooms Needed: ${ev.roomsNeeded}`,
          `Notes: ${ev.notes || "None"}`
        ].join("\n");
        MailApp.sendEmail(HOTEL_EMAIL, subject, msg);
      }

      return jsonOut({ ok: true, enquiryId });
    }

    if (action === "updateStatus") {
      if (body.password !== ADMIN_PASSWORD) {
        return jsonOut({ ok: false, error: "Unauthorized" });
      }
      const targetId = String(body.bookingId || "");
      const newStatus = String(body.status || "");
      const rows = bookings.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]) === targetId) {
          bookings.getRange(i + 1, 2).setValue(newStatus);
          return jsonOut({ ok: true });
        }
      }
      return jsonOut({ ok: false, error: "Booking ID not found" });
    }

    if (action === "saveSettings") {
      if (body.password !== ADMIN_PASSWORD) {
        return jsonOut({ ok: false, error: "Unauthorized" });
      }
      const s = body.settings || {};
      const rows = settings.getDataRange().getValues();
      const map = { phone: s.phone || "", whatsapp: s.whatsapp || "", address: s.address || "" };
      Object.keys(map).forEach((k) => {
        let updated = false;
        for (let i = 1; i < rows.length; i++) {
          if (String(rows[i][0]).trim() === k) {
            settings.getRange(i + 1, 2).setValue(map[k]);
            updated = true;
            break;
          }
        }
        if (!updated) settings.appendRow([k, map[k]]);
      });
      return jsonOut({ ok: true });
    }

    return jsonOut({ ok: false, error: "Unknown action" });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
