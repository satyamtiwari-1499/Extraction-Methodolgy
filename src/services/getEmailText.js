const { extractPDFText } = require("../utils/pdfParser");

async function getEmailText(email) {
  // If PDF attachment exists, extract text
  if (email.attachment && email.attachment.endsWith(".pdf")) {
    const pdfText = await extractPDFText(email.attachment);
    if (pdfText) return pdfText;
  }

  // Otherwise, use body
  return email.body || "";
}

module.exports = { getEmailText };