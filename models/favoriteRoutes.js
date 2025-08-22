const express = require("express");
const { addFavorite, removeFavorite, getFavorites } = require("../controllers/favoriteController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all routes
router.use(authMiddleware);

router.post("/:attractionId", addFavorite);   // ❤️ Add
router.delete("/:attractionId", removeFavorite); // 💔 Remove
router.get("/", getFavorites);  // 📋 Get all

module.exports = router;
