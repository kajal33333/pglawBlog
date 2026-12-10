// const express = require("express");
// const router = express.Router();
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// const mediaController = require("../controllers/mediaController");

// const uploadDir = path.resolve(
//   __dirname,
//   "../public/images/uploads"
// );

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     // Folder automatically create karega
//     fs.mkdirSync(uploadDir, {
//       recursive: true,
//     });

//     cb(null, uploadDir);
//   },

//   filename: (req, file, cb) => {
//     const filename = `${Date.now()}-${file.originalname.replace(
//       /\s+/g,
//       "-"
//     )}`;

//     cb(null, filename);
//   },
// });

// const upload = multer({
//   storage,
// });

// router.get("/", mediaController.getMedia);

// router.post(
//   "/upload",
//   upload.single("file"),
//   mediaController.uploadMedia
// );

// module.exports = router;



const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const mediaController = require("../controllers/mediaController");

const uploadDir = path.resolve(
  __dirname,
  "../public/images/uploads"
);

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    fs.mkdirSync(uploadDir, { recursive: true });
    cb(null, uploadDir);
  },

  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "-");
    const filename = `${Date.now()}-${safeName}`;

    cb(null, filename);
  },
});

const upload = multer({
  storage,
  limits: {
    files: 100,
    fileSize: 15 * 1024 * 1024, // 15 MB per image
  },
});

// GET: All media
router.get("/", mediaController.getMedia);

// POST: One image (existing endpoint)
router.post(
  "/upload",
  upload.single("file"),
  mediaController.uploadMedia
);

// POST: Multiple images in ONE request
router.post(
  "/upload-multiple",
  upload.array("files", 100),
  mediaController.uploadMultipleMedia
);

module.exports = router;
