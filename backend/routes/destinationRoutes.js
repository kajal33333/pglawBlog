const express = require("express");
const router = express.Router();
const destinationController = require("../controllers/destinationController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { destinationSchema } = require("../validator/destinationValidator");
const withTransaction = require("../middleware/withTransaction");


// Set the upload folder for destinations dynamically
router.use((req, res, next) => {
  req.uploadFolder = "destination";
  next();
});

// Create an upload middleware instance for the "destination" folder
const uploadDestination = createUpload("destination");

// Create Destination
router.post(
  "/",
  uploadDestination.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
  ]),
  validateRequest(destinationSchema),
  withTransaction(destinationController.createDestination)
);

// Combined GET: returns either a single destination (?id=) or paginated list
router.get("/", destinationController.getDestinations);

router.get("/menu", destinationController.getDestinationsMenu);

// Update Destination using query (?id=...) – new images will replace old ones
router.put(
  "/",
  uploadDestination.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
  ]),
  validateRequest(destinationSchema),
  withTransaction(destinationController.updateDestination)
);

// Delete Destination using query (?id=...)
router.delete("/", destinationController.deleteDestination);

module.exports = router;
