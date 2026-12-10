const express = require("express");
const router = express.Router();
const requestItineraryController = require("../controllers/requestItineraryController");
const validateRequest = require("../middleware/validateRequest");
const withTransaction = require("../middleware/withTransaction");
const { request_itinerarySchema } = require("../validator/requestItineraryValidator");

// Create Request Itinerary
router.post(
  "/",
  validateRequest(request_itinerarySchema),
  withTransaction(requestItineraryController.createRequestItinerary)
);

// Get Request Itineraries
router.get("/", withTransaction(requestItineraryController.getRequestItineraries));

// Update Request Itinerary (using query parameter ?id=)
router.put(
  "/",
  validateRequest(request_itinerarySchema),
  withTransaction(requestItineraryController.updateRequestItinerary)
);

// Delete Request Itinerary (using query parameter ?id=)
router.delete(
  "/",
  withTransaction(requestItineraryController.deleteRequestItinerary)
);

module.exports = router;
