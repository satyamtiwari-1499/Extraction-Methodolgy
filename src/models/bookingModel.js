const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    bookingType: String,
    passengerName: String,
    bookingId: String,
    flightNumber: String,
    hotelName: String,
    checkInDate: String,
    checkOutDate: String,
    sourceEmail: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("Booking", bookingSchema);