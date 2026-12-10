const express = require("express");
const router = express.Router();
const hotelController = require("../controllers/hotelController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { hotelSchema } = require("../validator/hotelValidator");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder for hotels dynamically
router.use((req, res, next) => {
  req.uploadFolder = "hotels";
  next();
});

// Create an upload instance for hotels.
// We allow fields for banner_image, card_image, and multiple files for gallery.
const uploadHotel = createUpload("hotels");

// Create Hotel
router.post(
  "/",
  uploadHotel.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
    { name: "gallery", maxCount: 50 }
  ]),
  validateRequest(hotelSchema),
  withTransaction(hotelController.createHotel)
);

// Combined GET: returns either a single hotel (?id=) or a paginated list
router.get("/", withTransaction(hotelController.getHotels));

// Update Hotel (using query ?id=...)
router.put(
  "/",
  uploadHotel.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
    { name: "gallery", maxCount: 10 }
  ]),
  validateRequest(hotelSchema),
  withTransaction(hotelController.updateHotel)
);

// Delete Hotel (using query ?id=...)
router.delete("/", withTransaction(hotelController.deleteHotel));

// Enable Disable Hotel (using query ?id=...)
router.put("/active_inactive",hotelController.activeInactiveHotel)

module.exports = router;
