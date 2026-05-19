const express = require("express");
const router = express.Router();
const PDI = require("../models/PDI");

router.post("/", async (req, res) => {
  try {
    const pdi = new PDI(req.body);
    const saved = await pdi.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;


