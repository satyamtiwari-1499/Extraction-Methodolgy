const Template = require("../models/templateModel");

async function getTemplate(provider) {
  try {
    const template = await Template.findOne({ provider });
    return template;
  } catch (error) {
    console.error("Template fetch error:", error.message);
    return null;
  }
}

async function saveTemplate(provider, patterns) {
  try {
    const exists = await Template.findOne({ provider });
    if (exists) return;

    await Template.create({
      provider: provider || "generic",
      patterns
    });

    console.log("Template saved");
  } catch (error) {
    console.error("Template save error:", error.message);
  }
}

module.exports = { getTemplate, saveTemplate };