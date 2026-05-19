const mongoose = require("mongoose");

const machineSchema = new mongoose.Schema({
  model_type: {
    type: String,
    required: true
  },
  serial_number: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("Machine", machineSchema);