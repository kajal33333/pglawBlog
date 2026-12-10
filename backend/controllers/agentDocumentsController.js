const path = require("path");
const fs = require("fs");
const db = require("../models");
const AgentDocument = db.AgentDocument;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");

exports.uploadDocuments = asyncHandler(async (req, res, next) => {
  const folder = req.uploadFolder || "agentResources";
  let documentRecords = [];
  if (req.files && req.files.documents) {
    const documents = req.files.documents;
    let descriptions = [];
    
    // Parse descriptions from req.body.descriptions
    try {
      descriptions = req.body.descriptions
        ? JSON.parse(req.body.descriptions)
        : [];
    } catch (error) {
      return next(new ErrorHandler("Invalid descriptions format", 400));
    }

    // Ensure descriptions is an array and has enough entries
    if (!Array.isArray(descriptions)) {
      descriptions = [descriptions];
    }

    if (documents.length > descriptions.length) {
      return next(
        new ErrorHandler(
          "A description is required for each uploaded document",
          400
        )
      );
    }

    documentRecords = documents.map((file, index) => ({
      description: descriptions[index] || "No description provided", // Store as string
      file: `${folder}/${file.filename}`,
      file_type: file.mimetype, // Alternatively, use path.extname(file.filename)
    }));
    await AgentDocument.bulkCreate(documentRecords);
  }
  res.status(200).json({
    success: true,
    message: "Documents uploaded successfully",
    data: documentRecords,
  });
});

exports.getDocuments = asyncHandler(async (req, res, next) => {
  const documents = await AgentDocument.findAll();
  res.status(200).json({
    success: true,
    data: documents,
  });
});

exports.deleteDocument = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }
  const folder = req.uploadFolder || "agentResources";
  const baseDir = path.join(__dirname, "..", "uploads", folder);
  const docRecord = await AgentDocument.findByPk(id);
  if (!docRecord) {
    return next(new ErrorHandler("Document not found", 404));
  }
  // Extract filename (stored as "agentResources/filename.ext")
  const parts = docRecord.file.split("/");
  const fileName = parts[1];
  const filePath = path.join(baseDir, fileName);
  try {
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch (err) {
    console.error("Error deleting document file:", err);
  }
  await docRecord.destroy();
  res.status(200).json({
    success: true,
    message: "Document deleted successfully",
  });
});