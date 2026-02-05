const Movie = require("../models/movie.model");

// CREATE
exports.store = async (req, res) => {
  const { title, director, genre, rating } = req.body;

  if (!title || !director || !genre || !rating) {
    return res.json({
      success: false,
      message: "All fields are required"
    });
  }

  let posters;
  if (req.files && req.files.length > 0) {
    posters = req.files.map(file => file.filename);
  } else {
    posters = ["dummy-movie.jpg"];
  }

  await Movie.create({ title, director, genre, rating, posters })
    .then(() => {
      res.json({
        success: true,
        message: "Movie has been inserted"
      });
    })
    .catch((err) => {
      res.json({
        success: false,
        message: err.message
      });
    });
};


// GET ALL
exports.index = async (req, res) => {
  await Movie.find()
    .then((records) => {

      if (records.length === 0) {
        return res.json({
          success: true,
          records: []
        });
      }

      const updatedRecords = records.map(movie => ({
        ...movie._doc,
        posters: movie.posters.map(img =>
          `${process.env.SERVER}/uploads/${img}`
        )
      }));

      res.json({
        success: true,
        records: updatedRecords
      });
    })
    .catch((err) => {
      res.json({
        success: false,
        message: err.message
      });
    });
};

// GET BY ID
exports.show = async (req, res) => {
  await Movie.findById(req.params.id)
    .then((record) => {

      if (!record) {
        return res.json({
          success: true,
          records: null
        });
      }

      const updatedRecord = {
        ...record._doc,
        posters: record.posters.map(img =>
          `${process.env.SERVER}/uploads/${img}`
        )
      };

      res.json({
        success: true,
        records: updatedRecord
      });
    })
    .catch((err) => {
      res.json({
        success: false,
        message: err.message
      });
    });
};

// UPDATE
exports.update = async (req, res) => {
  const { id } = req.params;
  const { title, director, genre, rating } = req.body;

  let updateData = { title, director, genre, rating };

  if (req.files && req.files.length > 0) {
    updateData.posters = req.files.map(file => file.filename);
  }

  await Movie.findByIdAndUpdate(id, updateData)
    .then(() => {
      res.json({
        success: true,
        message: "Movie has been updated"
      });
    })
    .catch((err) => {
      res.json({
        success: false,
        message: err.message
      });
    });
};

// DELETE
exports.destroy = async (req, res) => {
  const { id } = req.params;

  await Movie.findByIdAndDelete(id)
    .then(() => {
      res.json({
        success: true,
        message: "Movie has delete"
      });
    })
    .catch((err) => {
      res.json({
        success: false,
        message: err.message
      });
    });
};
