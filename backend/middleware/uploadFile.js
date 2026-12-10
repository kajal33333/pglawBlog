const multer = require("multer");
const fs = require("fs");
const path = require("path");
const ErrorHandler = require("../utils/errorHandler");

const createFileUpload = (folderName) => {
  // Create the upload folder under uploads/<folderName>
  const uploadDir = path.join(__dirname, "..", "uploads", folderName);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      // Preserve the original file name
      cb(null, file.originalname);
    }
  });
  
  // File filter for PDF and Word document types
  const fileFilter = (req, file, cb) => {
    if (
      file.mimetype === "application/pdf" ||
      file.mimetype === "application/msword" ||
      file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      return cb(null, true);
    }
    cb(new ErrorHandler("Only PDF and Word documents are allowed!", 400), false);
  };

  return multer({ storage, fileFilter });
};

module.exports = createFileUpload;
