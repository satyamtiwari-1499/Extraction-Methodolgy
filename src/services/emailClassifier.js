function isTravelEmail(text) {

  const keywords = [
    "flight",
    "pnr",
    "booking",
    "itinerary",
    "departure",
    "arrival",
    "airline",
    "boarding"
  ];

  const lower = text.toLowerCase();

  return keywords.some(k => lower.includes(k));
}

module.exports = { isTravelEmail };