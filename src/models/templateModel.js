const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema({

  provider: String,

  patterns: {
    passenger: String,
    pnr: String,
    flight: String,
    departure: String,
    arrival: String
  }

});

module.exports = mongoose.model("Template", templateSchema);