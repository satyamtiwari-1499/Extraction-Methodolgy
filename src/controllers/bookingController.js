// controllers/bookingController.js
// UPDATED - fully robust for PDFs + travel filtering
const Booking = require("../models/bookingModel");
const { fetchAndFilterEmails } = require("../services/fetchAndFilterEmails");
const { getEmailText } = require("../services/getEmailText");
const { parseEmailBooking } = require("../services/parseEmailBooking");

async function processEmails(req, res) {
  try {
    // 1️⃣ Fetch travel-related emails
    const travelEmails = await fetchAndFilterEmails();
    console.log(`Total travel emails to process: ${travelEmails.length}`);

    const processedBookings = [];

    // 2️⃣ Loop through each travel email
    for (const email of travelEmails) {
      // Extract text from PDF attachment or body
      const text = await getEmailText(email);
      if (!text) {
        console.log(`No text found in email from ${email.sender}, skipping`);
        continue;
      }

      // 3️⃣ Parse booking info (flight or hotel)
      const booking = parseEmailBooking(text);
      if (!booking) {
        console.log(`No booking info found in email from ${email.sender}, skipping`);
        continue;
      }

      // 4️⃣ Save booking to database including PDF path if exists
      const savedBooking = await Booking.create({
        ...booking,
        pdfAttachment: email.attachment || null, // store path or file reference
      });

      console.log(`Booking saved for email from ${email.sender}:`, savedBooking);
      processedBookings.push(savedBooking);
    }

    res.json({ message: "Processed all travel emails successfully", bookings: processedBookings });

  } catch (error) {
    console.error("Processing error:", error);
    res.status(500).json({ error: "Email processing failed" });
  }
}

module.exports = { processEmails };