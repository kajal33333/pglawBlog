const express = require("express");
const router = express.Router();
const typeOfHolidayController = require("../controllers/typeOfHolidayController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { typeOfHolidaySchema } = require("../validator/typeOfHolidayValidator");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder dynamically
router.use((req, res, next) => {
  req.uploadFolder = "type_of_holiday";
  next();
});

// Create an upload instance for type_of_holiday
const uploadTypeOfHoliday = createUpload("type_of_holiday");

// Create Type of Holiday
router.post(
  "/",
  uploadTypeOfHoliday.fields([{ name: "image", maxCount: 1 }]),
  validateRequest(typeOfHolidaySchema),
  withTransaction(typeOfHolidayController.createTypeOfHoliday)
);

// Combined GET: returns either a single type of holiday (?id=) or a paginated list
router.get("/", withTransaction(typeOfHolidayController.getTypeOfHolidays));

// Update Type of Holiday (using query ?id=...)
router.put(
  "/",
  uploadTypeOfHoliday.fields([{ name: "image", maxCount: 1 }]),
  validateRequest(typeOfHolidaySchema),
  withTransaction(typeOfHolidayController.updateTypeOfHoliday)
);

// Delete Type of Holiday (using query ?id=...)
router.delete(
  "/",
  withTransaction(typeOfHolidayController.deleteTypeOfHoliday)
);

module.exports = router;
