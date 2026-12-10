
const Category = require("../models/Category");

// GET: Get all active categories
const getCategories = async (req, res) => {
  try {
    const categories = await Category.findAll({
      where: { status: "Active" },
      attributes: ["id", "name", "slug", "description", "status"],
      order: [["name", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      message: "Categories fetched successfully",
      data: categories,
    });
  } catch (error) {
    console.error("Get categories error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
      error: error.message,
    });
  }
};

// GET: Get category by ID
const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findByPk(req.params.id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: category,
    });
  } catch (error) {
    console.error("Get category by ID error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch category",
      error: error.message,
    });
  }
};

// POST: Create category
const createCategory = async (req, res) => {
  try {
    const { name, slug, description, status } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name is required",
      });
    }

    const categorySlug = slug?.trim();

    if (!categorySlug) {
      return res.status(400).json({
        success: false,
        message: "Category slug is required",
      });
    }

    const existingCategory = await Category.findOne({
      where: { slug: categorySlug },
    });

    if (existingCategory) {
      return res.status(409).json({
        success: false,
        message: "Category slug already exists",
      });
    }

    const category = await Category.create({
      name: name.trim(),
      slug: categorySlug,
      description: description?.trim() || null,
      status: status || "Active",
    });

    return res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    console.error("Create category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create category",
      error: error.message,
    });
  }
};

// PUT: Update category
const updateCategory = async (req, res) => {
  try {
    const { name, slug, description, status } = req.body;
    const { id } = req.params;

    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    if (name !== undefined && !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category name cannot be empty",
      });
    }

    if (slug !== undefined && !slug.trim()) {
      return res.status(400).json({
        success: false,
        message: "Category slug cannot be empty",
      });
    }

    const updatedSlug =
      slug !== undefined ? slug.trim() : category.slug;

    const existingCategory = await Category.findOne({
      where: { slug: updatedSlug },
    });

    if (existingCategory && String(existingCategory.id) !== String(id)) {
      return res.status(409).json({
        success: false,
        message: "Category slug already exists",
      });
    }

    await category.update({
      ...(name !== undefined && { name: name.trim() }),
      ...(slug !== undefined && { slug: slug.trim() }),
      ...(description !== undefined && {
        description: description?.trim() || null,
      }),
      ...(status !== undefined && { status }),
    });

    return res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    console.error("Update category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update category",
      error: error.message,
    });
  }
};

// DELETE: Delete category
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    await category.destroy();

    return res.status(200).json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete category error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete category",
      error: error.message,
    });
  }
};


module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};

