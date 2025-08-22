const express = require("express");
const Attraction = require("../models/Attraction");
const router = express.Router();

// GET attractions by cityId
router.get("/city/:cityId", async (req, res) => {
  try {
    const attractions = await Attraction.find({ cityId: req.params.cityId });
    res.json(attractions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
