const express = require("express");
const router = express.Router();
const agentGalleryController = require("../controllers/agentGalleryController");
const createUpload = require("../middleware/uploadImage");
const withTransaction = require("../middleware/withTransaction");

// Set the upload folder dynamically (here: uploads/agentResources)
router.use((req, res, next) => {
  req.uploadFolder = "agentResources";
  next();
});

const imageUpload = createUpload("agentResources");

// POST: Upload gallery images (field name "gallery" and "names")
router.post(
  "/",
  imageUpload.fields([{ name: "gallery", maxCount: 50 }]),
  withTransaction(agentGalleryController.uploadGallery)
);

// GET: Retrieve all gallery images
router.get("/", withTransaction(agentGalleryController.getGallery));

// DELETE: Remove a gallery image. Expects query parameter: ?id=<record_id>
router.delete(
  "/",
  withTransaction(agentGalleryController.deleteGallery)
);

module.exports = router;