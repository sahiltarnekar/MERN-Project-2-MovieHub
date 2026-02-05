const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");
const controller = require("../controllers/movie.controller");

router.post("/", upload.array("posters", 5), controller.store);
router.get("/", controller.index);
router.get("/:id", controller.show);
router.put("/:id", upload.array("posters", 5), controller.update);
router.delete("/:id", controller.destroy);

module.exports = router;
