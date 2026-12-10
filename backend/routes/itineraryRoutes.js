const express = require("express");
const router = express.Router();
const itineraryController = require("../controllers/itineraryController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { itinerarySchema } = require("../validator/itineraryValidator");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder for itineraries dynamically
router.use((req, res, next) => {
  req.uploadFolder = "itineraries";
  next();
});

// Create an upload instance for itineraries. Allow fields for banner_image, card_image, gallery.
const uploadItinerary = createUpload("itineraries");

// Create Itinerary
router.post(
  "/",
  uploadItinerary.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
    { name: "gallery", maxCount: 50 }
  ]),
  validateRequest(itinerarySchema),
  itineraryController.createItinerary
);

// Combined GET: returns either a single itinerary (?id=) or a paginated list
router.get("/", itineraryController.getItineraries);

router.get("/getItineraryByInterest", itineraryController.getItineraryByTrvelByInterest)

router.get("/getItineraryByDestination", itineraryController.getItineraryByDestination)

router.get("/getItinerariesByAllFilters", itineraryController.getItinerariesByAllFilters)

router.get("/classic_menu", itineraryController.getClassicJourneys);

router.get("/exclusive_menu", itineraryController.getExclusiveExperience);


// Update Itinerary (using query ?id=...)
router.put(
  "/",
  uploadItinerary.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
    { name: "gallery", maxCount: 10 }
  ]),
  validateRequest(itinerarySchema),
  itineraryController.updateItinerary
);

// Delete Itinerary (using query ?id=...)
router.delete("/", withTransaction(itineraryController.deleteItinerary));

// Enable Disable Itinerary (using query ?id=...)
router.put("/active_inactive",itineraryController.activeInactiveItinerary)

module.exports = router;
