const express = require("express");
const { getProfile } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Protected route to get the user profile
router.get("/me", protect, getProfile);

module.exports = router;
