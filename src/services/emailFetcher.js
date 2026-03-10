// NEW
async function fetchEmails() {
  return [
    {
      subject: "Flight Booking Confirmation",
      sender: "airindia@airindia.com",
      body: "",
      attachment: "sample-flight.pdf"
    },
    {
      subject: "Hotel Reservation Confirmed",
      sender: "booking@booking.com",
      body: `
        Guest: Alice Smith
        Booking ID: HTL567
        Hotel: Taj Palace
        Check-in: 2026-04-01
        Check-out: 2026-04-05
      `
    },
    {
      subject: "Random Newsletter",
      sender: "newsletter@random.com",
      body: "This is not a  email"
    },
    {
      subject: " Leoder etter",
      sender: "miter@random.com",
      body: "This is not  email"
    }
  ];
}

module.exports = { fetchEmails };