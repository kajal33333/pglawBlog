const express = require("express");
const router = express.Router();
const travelByInterestController = require("../controllers/travelByInterestController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { travelByInterestSchema } = require("../validator/travelByInterestValidator");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder dynamically
router.use((req, res, next) => {
  req.uploadFolder = "travel_by_interest";
  next();
});

// Create an upload instance for travel_by_interest
const uploadTravelByInterest = createUpload("travel_by_interest");

// Create Travel By Interest
router.post(
  "/",
  uploadTravelByInterest.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 }
  ]),
  validateRequest(travelByInterestSchema),
  withTransaction(travelByInterestController.createTravelByInterest)
);

// Combined GET: returns either a single travel by interest (?id=) or a paginated list
router.get("/", withTransaction(travelByInterestController.getTravelByInterests));
router.get("/menu", withTransaction(travelByInterestController.getTravelByInterestsMenu));
router.get("/wildlife/menu", withTransaction(travelByInterestController.getWildlifeToursMenu));

// Update Travel By Interest (using query ?id=...)
router.put(
  "/",
  uploadTravelByInterest.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 }
  ]),
  validateRequest(travelByInterestSchema),
  withTransaction(travelByInterestController.updateTravelByInterest)
);

// Delete Travel By Interest (using query ?id=...)
router.delete("/", withTransaction(travelByInterestController.deleteTravelByInterest));

module.exports = router;
