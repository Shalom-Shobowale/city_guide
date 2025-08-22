const mongoose = require("mongoose");

const attractionSchema = new mongoose.Schema(
  {
    cityId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "City",
      required: true,
    },
    name: { type: String, required: true },
    category: { type: String, required: true }, 
    description: { type: String },
    images: [{ type: String }],
    contact: { type: String },
    openingHours: { type: String },
    location: {
      lat: { type: Number },
      lng: { type: Number },
    },
    avgRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Attraction", attractionSchema);
