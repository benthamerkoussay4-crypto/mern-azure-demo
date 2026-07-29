const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    lastName:  { type: String, required: true },
    firstName: { type: String, required: true },
    email:     { type: String },
    age:       { type: Number }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Contact", contactSchema);