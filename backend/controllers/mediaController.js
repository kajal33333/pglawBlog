



// const Media = require("../models/media");

// // GET: Get all media
// exports.getMedia = async (req, res) => {
//   try {
//     const mediaList = await Media.findAll({
//       order: [["created_at", "DESC"]],
//     });

//     res.status(200).json(mediaList);
//   } catch (error) {
//     console.error("Get media error:", error);
//     res.status(500).json({ error: "Failed to fetch media" });
//   }
// };

// // POST: Upload one image (existing functionality)
// exports.uploadMedia = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ error: "No file uploaded" });
//     }

//     const mediaRecord = await Media.create({
//       filename: req.file.filename,
//       url: `/images/uploads/${req.file.filename}`,
//       mimetype: req.file.mimetype,
//       size: req.file.size,
//     });

//     res.status(201).json(mediaRecord);
//   } catch (error) {
//     console.error("Upload media error:", error);
//     res.status(500).json({ error: "Upload failed" });
//   }
// };

// // POST: Upload multiple images in ONE API request
// exports.uploadMultipleMedia = async (req, res) => {
//   try {
//     if (!req.files || req.files.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Please select at least one image",
//       });
//     }

//     const mediaRecords = req.files.map((file) => ({
//       filename: file.filename,
//       url: `/images/uploads/${file.filename}`,
//       mimetype: file.mimetype,
//       size: file.size,
//     }));

//     // Insert all records together
//     const savedMedia = await Media.bulkCreate(mediaRecords);

//     res.status(201).json({
//       success: true,
//       message: `${savedMedia.length} images uploaded successfully`,
//       count: savedMedia.length,
//       data: savedMedia,
//     });
//   } catch (error) {
//     console.error("Bulk upload error:", error);

//     res.status(500).json({
//       success: false,
//       message: "Failed to upload images",
//     });
//   }
// };




const Media = require("../models/media");
const fs = require("fs");
const path = require("path");

// ==========================================
// GET: Get all media
// ==========================================
exports.getMedia = async (req, res) => {
  try {
    const mediaList = await Media.findAll({
      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: mediaList,
    });
  } catch (error) {
    console.error("Get media error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch media",
    });
  }
};

// ==========================================
// POST: Upload single image
// ==========================================
exports.uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    const mediaRecord = await Media.create({
      filename: req.file.filename,
      url: `/images/uploads/${req.file.filename}`,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });

    return res.status(201).json({
      success: true,
      message: "Media uploaded successfully",
      data: mediaRecord,
    });
  } catch (error) {
    console.error("Upload media error:", error);

    return res.status(500).json({
      success: false,
      message: "Upload failed",
    });
  }
};

// ==========================================
// POST: Upload multiple images
// ==========================================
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

    const savedMedia = await Media.bulkCreate(mediaRecords);

    return res.status(201).json({
      success: true,
      message: `${savedMedia.length} images uploaded successfully`,
      count: savedMedia.length,
      data: savedMedia,
    });
  } catch (error) {
    console.error("Bulk upload error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to upload images",
    });
  }
};

// ==========================================
// DELETE: Delete media by ID
// ==========================================
exports.deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id || !Number.isInteger(Number(id))) {
      return res.status(400).json({
        success: false,
        message: "Valid media ID is required",
      });
    }

    // Find media record
    const media = await Media.findByPk(id);

    if (!media) {
      return res.status(404).json({
        success: false,
        message: "Media not found",
      });
    }

    // Get filename safely
    const filename = path.basename(media.filename || "");

    // Delete physical image
    if (filename) {
      const uploadDir = path.resolve(
        __dirname,
        "../public/images/uploads"
      );

      const filePath = path.join(uploadDir, filename);

      try {
        await fs.promises.unlink(filePath);
        console.log("Media file deleted:", filename);
      } catch (fileError) {
        if (fileError.code !== "ENOENT") {
          throw fileError;
        }

        console.warn("Media file not found:", filename);
      }
    }

    // Delete database record
    await media.destroy();

    return res.status(200).json({
      success: true,
      message: "Media deleted successfully",
      id: Number(id),
    });

  } catch (error) {
    console.error("Delete media error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete media",
      error: error.message,
    });
  }
};
