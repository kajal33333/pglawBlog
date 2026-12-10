const express = require("express");
const router = express.Router();
const immersiveAddonController = require("../controllers/immersiveAddonController");
const createUpload = require("../middleware/uploadImage");
const validateRequest = require("../middleware/validateRequest");
const { immersiveAddonSchema } = require("../validator/immersiveAddonValidator");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder for hotels dynamically
router.use((req, res, next) => {
  req.uploadFolder = "addons";
  next();
});

// Create an upload instance for hotels.
// We allow fields for banner_image, card_image, and multiple files for gallery.
const uploadAddons = createUpload("addons");

// Create Addon
router.post(
  "/",
  uploadAddons.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
  ]),
  validateRequest(immersiveAddonSchema),
  withTransaction(immersiveAddonController.createAddon)
);

// Combined GET: returns either a single hotel (?id=) or a paginated list
router.get("/", withTransaction(immersiveAddonController.getAddons));

// Update Addon (using query ?id=...)
router.put(
  "/",
  uploadAddons.fields([
    { name: "banner_image", maxCount: 1 },
    { name: "card_image", maxCount: 1 },
  ]),
  validateRequest(immersiveAddonSchema),
  withTransaction(immersiveAddonController.updateAddon)
);

// Delete Addon (using query ?id=...)
router.delete("/", withTransaction(immersiveAddonController.deleteAddon));

module.exports = router;
