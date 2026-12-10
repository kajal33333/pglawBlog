



const Media = require("../models/media");

// GET: Get all media
exports.getMedia = async (req, res) => {
  try {
    const mediaList = await Media.findAll({
      order: [["created_at", "DESC"]],
    });

    res.status(200).json(mediaList);
  } catch (error) {
    console.error("Get media error:", error);
    res.status(500).json({ error: "Failed to fetch media" });
  }
};

// POST: Upload one image (existing functionality)
exports.uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const mediaRecord = await Media.create({
      filename: req.file.filename,
      url: `/images/uploads/${req.file.filename}`,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    res.status(201).json(mediaRecord);
  } catch (error) {
    console.error("Upload media error:", error);
    res.status(500).json({ error: "Upload failed" });
  }
};

// POST: Upload multiple images in ONE API request
exports.uploadMultipleMedia = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please select at least one image",
      });
    }

    const mediaRecords = req.files.map((file) => ({
      filename: file.filename,
      url: `/images/uploads/${file.filename}`,
      mimetype: file.mimetype,
      size: file.size,
    }));

    // Insert all records together
    const savedMedia = await Media.bulkCreate(mediaRecords);

    res.status(201).json({
      success: true,
      message: `${savedMedia.length} images uploaded successfully`,
      count: savedMedia.length,
      data: savedMedia,
    });
  } catch (error) {
    console.error("Bulk upload error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to upload images",
    });
  }
};
