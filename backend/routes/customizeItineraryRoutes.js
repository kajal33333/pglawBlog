const express = require("express");
const router = express.Router();
const customItineraryController = require("../controllers/customItineraryController");
const validateRequest = require("../middleware/validateRequest");
const withTransaction = require("../middleware/withTransaction");
const { customize_itinerarySchema } = require("../validator/customizeItineraryValidator");

// Create Itinerary
router.post(
  "/",
  validateRequest(customize_itinerarySchema),
  withTransaction(customItineraryController.createCustomizeItinerary)
);

// Get Itineraries
router.get("/", withTransaction(customItineraryController.getCustomizeItineraries));

// Update Itinerary (using query ?id=)
router.put(
  "/",
  validateRequest(customize_itinerarySchema),
  withTransaction(customItineraryController.updateCustomizeItinerary)
);

// Delete Itinerary (using query ?id=)
router.delete(
  "/",
  withTransaction(customItineraryController.deleteCustomizeItinerary)
);

module.exports = router;