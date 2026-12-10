
const Tag = require("../models/tag");

exports.getTags = async (req, res) => {
  try {
    const tags = await Tag.findAll({
      attributes: ["id", "name", "slug"],
      order: [["name", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      count: tags.length,
      data: tags,
    });
  } catch (error) {
    console.error("Get Tags Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch tags",
      error: error.message,
    });
  }
};
