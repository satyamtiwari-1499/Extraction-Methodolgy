const axios = require("axios");

async function aiExtract(text) {

  const prompt = `
Extract travel booking details from the email text.

Return ONLY JSON in this format:

{
  "passenger":"",
  "pnr":"",
  "flight":"",
  "departure":"",
  "arrival":""
}

Email:
${text}
`;

  try {

    const response = await axios.post(
      "http://localhost:11434/api/generate",
      {
        model: "llama3",
        prompt: prompt,
        stream: false
      }
    );

    const output = response.data.response;

    console.log("AI RAW RESPONSE:", output);


    const jsonStart = output.indexOf("{");
    const jsonEnd = output.lastIndexOf("}");

    const jsonString = output.substring(jsonStart, jsonEnd + 1);

    return JSON.parse(jsonString);


  } catch (err) {

    console.log("AI extraction error:", err.message);

    return null;
  }
}

module.exports = { aiExtract };