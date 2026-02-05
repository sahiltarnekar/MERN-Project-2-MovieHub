const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    director: { type: String, required: true },
    genre: { type: String, required: true },
    rating: { type: Number, required: true },
    posters: { type: [String], required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);
