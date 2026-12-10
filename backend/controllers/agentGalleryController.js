const path = require("path");
const fs = require("fs");
const db = require("../models");
const AgentGallery = db.AgentGallery;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");

exports.uploadGallery = asyncHandler(async (req, res, next) => {
  const folder = req.uploadFolder || "agentResources";
  let galleryRecords = [];
  
  if (req.files && req.files.gallery) {
    const galleryFiles = req.files.gallery;
    const names = req.body.names ? JSON.parse(req.body.names) : [];
    
    // Validate that we have names for each file or assign default names
    galleryRecords = galleryFiles.map((file, index) => ({
      name: names[index] || `Image_${Date.now()}_${index}`,
      image: `${folder}/${file.filename}`,
    }));

    await AgentGallery.bulkCreate(galleryRecords);
  }
  
  res.status(200).json({
    success: true,
    message: "Gallery images uploaded successfully",
    data: galleryRecords,
  });
});

exports.getGallery = asyncHandler(async (req, res, next) => {
  const gallery = await AgentGallery.findAll();
  res.status(200).json({
    success: true,
    data: gallery,
  });
});

exports.deleteGallery = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }
  const folder = req.uploadFolder || "agentResources";
  const baseDir = path.join(__dirname, "..", "uploads", folder);
  const galleryRecord = await AgentGallery.findByPk(id);
  if (!galleryRecord) {
    return next(new ErrorHandler("Gallery image not found", 404));
  }
  // Extract filename (stored as "agentResources/filename.ext")
  const parts = galleryRecord.image.split("/");
  const fileName = parts[1];
  const filePath = path.join(baseDir, fileName);
  try {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch (err) {
    console.error("Error deleting gallery file:", err);
  }
  await galleryRecord.destroy();
  res.status(200).json({
    success: true,
    message: "Gallery image deleted successfully",
  });
});