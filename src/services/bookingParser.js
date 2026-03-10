function parseBooking(text) {
  const passenger =
    text.match(/Passenger:\s*(.+)/i)?.[1] || text.match(/Guest:\s*(.+)/i)?.[1];
  const pnr = text.match(/PNR:\s*(\w+)/i)?.[1];
  const flight = text.match(/Flight:\s*(\w+)/i)?.[1];

  const hotel = text.match(/Hotel:\s*(.+)/i)?.[1];
  const checkIn = text.match(/Check-in:\s*(.+)/i)?.[1];
  const checkOut = text.match(/Check-out:\s*(.+)/i)?.[1];

  if (flight) {
    return {
      bookingType: "flight",
      passengerName: passenger?.trim(),
      bookingId: pnr?.trim(),
      flightNumber: flight?.trim(),
    };
  }

  if (hotel) {
    return {
      bookingType: "hotel",
      passengerName: passenger?.trim(),
      hotelName: hotel?.trim(),
      checkInDate: checkIn?.trim(),
      checkOutDate: checkOut?.trim(),
    };
  }

  return null;
}

module.exports = { parseBooking };
