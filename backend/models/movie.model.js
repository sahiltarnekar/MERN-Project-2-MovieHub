const { Schema, model } = require("mongoose");
const { commonString, commonNumber } = require("../utils/common");

const movieSchema = new Schema(
  {
    title: commonString,
    director: commonString,
    genre: commonString,
    rating: commonNumber,

    // multiple images
    posters: {
      type: [String],
      required: true,
      default: ["dummy-movie.jpg"]
    }
  },
  { timestamps: true }
);

const Movie = model("Movie", movieSchema);
module.exports = Movie;
