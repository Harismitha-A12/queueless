const mongoose = require("mongoose");

const tokenSchema = new mongoose.Schema({
  patientName: String,
  specialist: String,
  tokenNumber: Number,
  status: { type: String, default: "WAITING" }
});

module.exports = mongoose.model("Token", tokenSchema);
