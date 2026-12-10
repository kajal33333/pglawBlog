const express = require("express");
const router = express.Router();

const postController = require("../controllers/postController");

const createUpload = require("../middleware/uploadImage");
const withTransaction = require("../middleware/withTransaction");

// =====================================================
// Set upload folder
// =====================================================
router.use((req, res, next) => {
  req.uploadFolder = "posts";
  next();
});

// =====================================================
// Upload instance
// =====================================================
const uploadPosts = createUpload("posts");

// =====================================================
// CREATE POST
// =====================================================
router.post(
  "/",
  uploadPosts.fields([
    {
      name: "image",
      maxCount: 1,
    },
  ]),
  withTransaction(postController.createPost)
);

// =====================================================
// GET POSTS
// =====================================================
router.get(
  "/",
  withTransaction(postController.getPosts)
);

// =====================================================
// UPDATE POST
// =====================================================
router.put(
  "/",
  uploadPosts.fields([
    {
      name: "image",
      maxCount: 1,
    },
  ]),
  withTransaction(postController.updatePost)
);

// =====================================================
// DELETE POST
// =====================================================
router.delete(
  "/",
  withTransaction(postController.deletePost)
);

module.exports = router;