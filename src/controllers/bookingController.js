const { isTravelEmail } = require("../services/emailClassifier");
const { sanitizeForAI } = require("../services/privacyFilter");
const { aiExtract } = require("../services/aiExtractor");
const { getTemplate, saveTemplate } = require("../services/templateService");

const Booking = require("../models/bookingModel");
const { detectProvider, parseWithTemplate } = require("../utils/emailParser");

function getEmailText() {
  return `
Hello John,

Your booking is confirmed.

Passenger: John Doe
PNR: ABC123
Flight: AI202
Departure: Delhi
Arrival: Mumbai
`;
}

async function processEmails(req, res) {
  try {
    const emailText = getEmailText();

    if (!isTravelEmail(emailText)) {
      console.log("Not a travel email");

      return res.json({ message: "Ignored" });
    }

    console.log("Travel email detected");

    const provider = detectProvider(emailText);

    const template = await getTemplate(provider);

    let booking;

    if (template) {
      booking = parseWithTemplate(emailText, template.patterns);

      console.log("Template parser used");
    } else {
      const safeText = sanitizeForAI(emailText);

      booking = await aiExtract(safeText);

      if (!booking) {
        return res.status(500).json({ error: "AI extraction failed" });
      }

      await saveTemplate(provider, {
        passenger: "Passenger:\\s*(.*)",
        pnr: "PNR:\\s*(.*)",
        flight: "Flight:\\s*(.*)",
        departure: "Departure:\\s*(.*)",
        arrival: "Arrival:\\s*(.*)",
      });

      console.log("AI used + template saved");
    }

    const savedBooking = await Booking.create(booking);

    res.json(savedBooking);
  } catch (error) {
    console.error("Processing error:", error.message);

    res.status(500).json({ error: "Email processing failed" });
  }
}

module.exports = { processEmails };
