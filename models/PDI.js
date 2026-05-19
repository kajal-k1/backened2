const mongoose = require("mongoose");

const pdiSchema = new mongoose.Schema(
  {
    machine_id: String,
    assignee_id: String,
    machineName: String,
    serialNo: String,
    assigneeName: String,
    status: String,
    createdAt: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("PDI", pdiSchema);