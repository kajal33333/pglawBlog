const express = require("express");

const {
  registerUser,
  loginUser,
  forgotPassword,
  resetPassword,
  getAllUsers,
  editUser,
  deleteUser,
} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const createUpload = require("../middleware/uploadImage");

const router = express.Router();
const profileUpload = createUpload("profiles");

router.get("/", getAllUsers);
router.post("/register", profileUpload.single("profilePic"), registerUser);
router.post("/login", loginUser);
router.put("/", authMiddleware, profileUpload.single("profilePic"), editUser);
router.delete("/delete", authMiddleware, deleteUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

module.exports = router;