const fs = require("fs");
const pdfParse = require("pdf-parse");

async function extractPDFText(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.warn("PDF file not found:", filePath);
      return null;
    }

    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);

    // Normalize line breaks and spaces
    const text = data.text.replace(/\r\n/g, "\n").replace(/\u00A0/g, " ").trim();
    if (!text) {
      console.warn("PDF has no extractable text:", filePath);
      return null;
    }

    console.log("PDF TEXT:\n", text);
    return text;

  } catch (error) {
    console.error("PDF parsing error:", error);
    return null;
  }
}

module.exports = { extractPDFText };