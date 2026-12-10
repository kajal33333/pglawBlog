
// const express = require("express");
// const router = express.Router();

// const {
//   getCategories,
//   getCategoryById,
//   createCategory,
//   updateCategory,
// } = require("../controllers/categoryController");

// router.get("/", getCategories);
// router.get("/:id", getCategoryById);

// router.post("/", createCategory);
// router.put("/:id", updateCategory);

// module.exports = router;



const express = require("express");
const router = express.Router();

const {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
} = require("../controllers/categoryController");

router.get("/", getCategories);
router.get("/:id", getCategoryById);

router.post("/", createCategory);
router.put("/:id", updateCategory);
router.delete("/:id", deleteCategory);

module.exports = router;
