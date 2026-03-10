const express = require("express");
const { processEmails } = require("./controllers/bookingController");

const app = express();



app.get("/process-emails", processEmails);

module.exports = app;