const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  store,
  index,
  show,
  update,
  destroy
} = require("../controllers/movie.controller");

// GET ALL
router.get("/", index);

// GET BY ID
router.get("/:id", show);

// CREATE (multiple posters)
router.post("/", upload.array("posters", 5), store);

// UPDATE (multiple posters optional)
router.put("/:id", upload.array("posters", 5), update);

// DELETE
router.delete("/:id", destroy);

module.exports = router;
