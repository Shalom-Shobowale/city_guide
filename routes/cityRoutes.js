const express = require("express");
const router = express.Router();
const City = require("../models/city");

// GET all cities from MongoDB
router.get("/", async (req, res) => {
  try {
    const cities = await City.find();
    res.json(cities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET attractions by city ID
router.get("/:id/attractions", async (req, res) => {
  try {
    const city = await City.findById(req.params.id).populate("attractions");
    if (!city) {
      return res.status(404).json({ message: "City not found" });
    }
    res.json(city.attractions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
