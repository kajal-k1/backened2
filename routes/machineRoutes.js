const express = require("express");
const router = express.Router();
const Machine = require("../models/Machine");

// GET ALL MACHINES
router.get("/", async (req, res) => {
  try {
    const machines = await Machine.find();
    res.json(machines);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.post("/", async (req, res) => {
  try {
    const machine = new Machine(req.body);
    const saved = await machine.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});
module.exports = router;