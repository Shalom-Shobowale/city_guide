const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Attraction" }], 
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
