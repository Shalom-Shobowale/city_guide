const User = require("../models/User");
const Favorite = require("../models/favourite");

// ✅ Get profile with favorites count
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    const favoriteCount = await Favorite.countDocuments({ userId: req.user._id });

    res.json({
      username: user.username,
      email: user.email,
      favorites: favoriteCount,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { getProfile };
