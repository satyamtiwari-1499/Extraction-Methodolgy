const { parseBooking } = require("./bookingParser");

function parseEmailBooking(text) {
  const booking = parseBooking(text);

  return booking;
}

module.exports = { parseEmailBooking };