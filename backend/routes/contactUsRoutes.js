const express = require("express");
const router = express.Router();
const contactUsController = require("../controllers/contactUsController");
const validateRequest = require("../middleware/validateRequest");
const withTransaction = require("../middleware/withTransaction");
const { contactUsSchema } = require("../validator/contactUsValidator");

// Create Contact Us submission
router.post(
  "/",
  validateRequest(contactUsSchema),
  withTransaction(contactUsController.createContactUs)
);

// Get Contact Us submissions
router.get("/", withTransaction(contactUsController.getContactUs));

// Update a Contact Us submission (using query parameter ?id=)
router.put(
  "/",
  validateRequest(contactUsSchema),
  withTransaction(contactUsController.updateContactUs)
);

// Delete a Contact Us submission (using query parameter ?id=)
router.delete(
  "/",
  withTransaction(contactUsController.deleteContactUs)
);

module.exports = router;
