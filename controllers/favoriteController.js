const User = require("../models/User");
const Attraction = require("../models/Attraction");

exports.addFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { attractionId } = req.params;

    if (!user.favorites.includes(attractionId)) {
      user.favorites.push(attractionId);
      await user.save();
    }

    res.json({ favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ error: "Failed to add favorite" });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const { attractionId } = req.params;

    user.favorites = user.favorites.filter(fav => fav.toString() !== attractionId);
    await user.save();

    res.json({ favorites: user.favorites });
  } catch (err) {
    res.status(500).json({ error: "Failed to remove favorite" });
  }
};

exports.getFavorites = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("favorites");
    res.json(user.favorites);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
};
