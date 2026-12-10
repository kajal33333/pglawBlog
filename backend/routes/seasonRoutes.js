const express = require("express");
const router = express.Router();
const seasonController = require("../controllers/seasonController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { seasonSchema } = require("../validator/seasonValidator");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder dynamically for seasons
router.use((req, res, next) => {
  req.uploadFolder = "seasons";
  next();
});

// Create an upload instance for seasons
const uploadSeasons = createUpload("seasons");

// Create Season
router.post(
  "/",
  uploadSeasons.fields([{ name: "image", maxCount: 1 }]),
  validateRequest(seasonSchema),
  withTransaction(seasonController.createSeason)
);

// Combined GET: returns either a single season (?id=) or a paginated list
router.get("/", withTransaction(seasonController.getSeasons));

// Update Season (using query ?id=...)
router.put(
  "/",
  uploadSeasons.fields([{ name: "image", maxCount: 1 }]),
  validateRequest(seasonSchema),
  withTransaction(seasonController.updateSeason)
);

// Delete Season (using query ?id=...)
router.delete("/", withTransaction(seasonController.deleteSeason));

module.exports = router;
