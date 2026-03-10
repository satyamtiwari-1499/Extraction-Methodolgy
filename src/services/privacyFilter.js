function sanitizeForAI(text){

  const lines = text.split("\n");

  const allowed = lines.filter(line =>
    line.toLowerCase().includes("pnr") ||
    line.toLowerCase().includes("flight") ||
    line.toLowerCase().includes("passenger") ||
    line.toLowerCase().includes("departure") ||
    line.toLowerCase().includes("arrival")
  );

  return allowed.join("\n");
}

module.exports = { sanitizeForAI };