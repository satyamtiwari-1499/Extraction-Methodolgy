const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema(
  {
    bookingType: String,
    passengerName: String,
    bookingId: String,
    flightNumber: String,
    hotelName: String,
    checkInDate: Date,
    checkOutDate: Date,
    pdfAttachment: String, // store file path (or Buffer if storing actual file)
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", BookingSchema);