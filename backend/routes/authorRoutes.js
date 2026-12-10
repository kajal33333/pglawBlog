const express = require("express");
const router = express.Router();

const authorController = require("../controllers/authorController");
const createUpload = require("../middleware/uploadImage");
const withTransaction = require("../middleware/withTransaction");

// =====================================================
// AUTHOR UPLOAD FOLDER
// =====================================================

router.use((req, res, next) => {
  req.uploadFolder = "authors";
  next();
});

const uploadAuthor = createUpload("authors");

// =====================================================
// CREATE AUTHOR
// POST /api/v1/authors
// =====================================================

router.post(
  "/",
  uploadAuthor.fields([
    {
      name: "profile_image",
      maxCount: 1,
    },
  ]),
  withTransaction(authorController.createAuthor)
);

// =====================================================
// GET AUTHORS
// GET /api/v1/authors
// =====================================================

router.get(
  "/",
  withTransaction(authorController.getAuthors)
);

// =====================================================
// UPDATE AUTHOR
// PUT /api/v1/authors?id=1
// =====================================================

router.put(
  "/",
  uploadAuthor.fields([
    {
      name: "profile_image",
      maxCount: 1,
    },
  ]),
  withTransaction(authorController.updateAuthor)
);

// =====================================================
// DELETE AUTHOR
// DELETE /api/v1/authors?id=1
// =====================================================

router.delete(
  "/",
  withTransaction(authorController.deleteAuthor)
);

module.exports = router;