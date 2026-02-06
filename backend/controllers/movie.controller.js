const Movie = require("../models/movie.model");
const path = require("path");
const fs = require("fs");

// CREATE
exports.store = async (req, res) => {
  try {
    const { title, director, genre, rating } = req.body;

    if (!title || !director || !genre || !rating) {
      return res.json({
        success: false,
        message: "All fields are required"
      });
    }

    const posters =
      req.files && req.files.length > 0
        ? req.files.map(f => f.filename)
        : ["dummy-movie.jpg"];

    await Movie.create({ title, director, genre, rating, posters });

    return res.json({
      success: true,
      message: "Movie inserted"
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};

// GET ALL
exports.index = async (req, res) => {
  try {
    const records = await Movie.find();

    const mapped = records.map(movie => ({
      ...movie._doc,
      posters:
        movie.posters && movie.posters.length > 0
          ? movie.posters.map(img =>
              `${process.env.SERVER}/uploads/${img}`
            )
          : [process.env.DUMMY_IMG_URL]
    }));

    return res.json({
      success: true,
      records: mapped
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};

// GET BY ID
exports.show = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.json({
        success: false,
        message: "Movie not found"
      });
    }

    return res.json({
      success: true,
      records: {
        ...movie._doc,
        posters:
          movie.posters && movie.posters.length > 0
            ? movie.posters.map(img =>
                `${process.env.SERVER}/uploads/${img}`
              )
            : [process.env.DUMMY_IMG_URL]
      }
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};

// UPDATE
exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, director, genre, rating } = req.body;

    const movie = await Movie.findById(id);
    if (!movie) {
      return res.json({
        success: false,
        message: "Movie not found"
      });
    }

    // if new images uploaded → delete old ones
    if (req.files && req.files.length > 0) {
      if (movie.posters && movie.posters.length > 0) {
        movie.posters.forEach(img => {
          if (img !== "dummy-movie.jpg") {
            const imgPath = path.join(__dirname, `../uploads/${img}`);
            fs.unlink(imgPath, () => {});
          }
        });
      }
      movie.posters = req.files.map(f => f.filename);
    }

    movie.title = title;
    movie.director = director;
    movie.genre = genre;
    movie.rating = rating;

    await movie.save();

    return res.json({
      success: true,
      message: "Movie updated"
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};

// DELETE
exports.destroy = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (!movie) {
      return res.json({
        success: false,
        message: "Movie not found"
      });
    }

    if (movie.posters && movie.posters.length > 0) {
      movie.posters.forEach(img => {
        if (img !== "dummy-movie.jpg") {
          const imgPath = path.join(__dirname, `../uploads/${img}`);
          fs.unlink(imgPath, () => {});
        }
      });
    }

    await Movie.findByIdAndDelete(req.params.id);

    return res.json({
      success: true,
      message: "Movie deleted"
    });
  } catch (error) {
    return res.json({
      success: false,
      message: error.message
    });
  }
};
