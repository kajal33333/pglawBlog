const multer = require("multer");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const ErrorHandler = require("../utils/errorHandler");

const createUpload = (folderName) => {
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
      // Generate a random hex string of 4 bytes (8 characters)
      const randomHex = crypto.randomBytes(4).toString("hex");
      const ext = path.extname(file.originalname);
      // Filename format: <fieldname>_<randomHex><ext>
      // For example, "brand_image_a3f4c1d2.jpg" or "cover_image_a3f4c1d2.jpg"
      const filename = `${file.fieldname}_${randomHex}${ext}`;
      cb(null, filename);
    }
  });
  
  const fileFilter = (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new ErrorHandler("Only image files are allowed!", 400), false);
    }
    cb(null, true);
  };

  return multer({ storage, fileFilter });
};

module.exports = createUpload;
