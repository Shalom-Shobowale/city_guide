const express = require("express");
const { addFavorite, removeFavorite, getFavorites } = require("../controllers/favoriteController");
const { protect } = require("../middleware/authMiddleware"); // ✅ destructure

const router = express.Router();

// Protect all routes
router.use(protect); // ✅ use the actual middleware function

router.post("/:attractionId", addFavorite);   // ❤️ Add
router.delete("/:attractionId", removeFavorite); // 💔 Remove
router.get("/", getFavorites);  // 📋 Get all

module.exports = router;
