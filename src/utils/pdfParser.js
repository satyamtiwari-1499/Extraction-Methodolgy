const fs = require("fs");
const pdfParse = require("pdf-parse");

async function extractPDFText(filePath) {

  try {

    const dataBuffer = fs.readFileSync(filePath);

    const data = await pdfParse(dataBuffer);

    console.log("PDF TEXT:\n", data.text);

    return data.text;

  } catch (error) {

    console.error("PDF parsing error:", error);

    return null;

  }

}

module.exports = { extractPDFText };