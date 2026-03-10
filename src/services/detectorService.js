const keywords = [
  "booking confirmation",
  "reservation",
  "flight",
  "hotel",
  "pnr"
];

function isBookingEmail(subject, body) {

  const text = (subject + body).toLowerCase();

  return keywords.some(k => text.includes(k));

}

module.exports = { isBookingEmail };