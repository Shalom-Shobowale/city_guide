const mongoose = require("mongoose");

const citySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    country: { type: String, required: true },
    description: { type: String },
    imageUrl: { type: String },
    attractions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Attraction" }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("City", citySchema);
