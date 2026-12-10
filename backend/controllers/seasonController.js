const path = require("path");
const fs = require("fs");
const { Op, Sequelize } = require("sequelize");
const db = require("../models");
const Season = db.Season;
const ItinerarySeason = db.ItinerarySeason;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");

// Create a new Season
exports.createSeason = asyncHandler(async (req, res, next) => {
  const { name, slug, description, parent_season } = req.body;
  const folder = req.uploadFolder || "seasons";

  // Process file upload (if provided)
  const image = req.files?.image
    ? `${folder}/${req.files.image[0].filename}`
    : null;

  // Duplicate check for name
  const duplicateName = await Season.findOne({ where: { name } });
  if (duplicateName) {
    return next(new ErrorHandler("Name already exists", 400));
  }
  // Duplicate check for slug
  const duplicateSlug = await Season.findOne({ where: { slug } });
  if (duplicateSlug) {
    return next(new ErrorHandler("Slug already exists", 400));
  }

  const season = await Season.create({
    name,
    slug,
    description,
    image,
    parent_season: parent_season || null,
  });

  res.status(200).json({
    success: true,
    message: "Season created successfully",
    data: season,
  });
});

exports.getSeasons = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, getAll = false, q } = req.query;

  // Fetch by specific id if provided
  if (id) {
    const season = await Season.findByPk(id);
    if (!season) {
      return next(new ErrorHandler("Season not found", 400));
    }
    return res.status(200).json({
      success: true,
      data: season,
    });
  }

  if (q) {
    const seasons = await Season.findAll({
      where: Sequelize.where(
        Sequelize.fn("LOWER", Sequelize.col("name")),
        "LIKE",
        `%${q.toLowerCase()}%`
      ),
      order: [["createdAt", "DESC"]],
    });
  
    return res.status(200).json({
      success: true,
      data: seasons,
    });
  }
  
  

  if (getAll) {
    const seasons = await Season.findAll();
    return res.status(200).json({
      success: true,
      data: seasons,
    });
  }

  const offset = (page - 1) * limit;
  const { count, rows: seasons } = await Season.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  return res.status(200).json({
    success: true,
    data: seasons,
    pagination: {
      currentPage: parseInt(page),
      totalPages: totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});

// Update a Season; expects id in req.query
exports.updateSeason = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const { name, slug, description, parent_season } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  let season = await Season.findByPk(id);
  if (!season) {
    return next(new ErrorHandler("Season not found", 400));
  }

  // Duplicate check for name (excluding current record)
  const duplicateName = await Season.findOne({
    where: { name, id: { [Op.ne]: id } },
  });
  if (duplicateName) {
    return next(new ErrorHandler("Name already exists", 400));
  }
  // Duplicate check for slug (excluding current record)
  const duplicateSlug = await Season.findOne({
    where: { slug, id: { [Op.ne]: id } },
  });
  if (duplicateSlug) {
    return next(new ErrorHandler("Slug already exists", 400));
  }

  const folder = req.uploadFolder || "seasons";

  // Update image if a new one is provided
  if (req.files?.image) {
    if (season.image) {
      const oldImageName = season.image.split("/")[1]; // stored as "seasons/filename"
      const oldImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        folder,
        oldImageName
      );
      try {
        if (fs.existsSync(oldImagePath)) {
          await fs.promises.unlink(oldImagePath);
        }
      } catch (err) {
        console.error("Error deleting old image:", err);
      }
    }
    season.image = `${folder}/${req.files.image[0].filename}`;
  }

  // Update other fields
  season.name = name;
  season.slug = slug;
  season.description = description;
  season.parent_season = parent_season || season.parent_season;

  await season.save();

  res.status(200).json({
    success: true,
    message: "Season updated successfully",
    data: season,
  });
});

// Delete a Season; expects id in req.query
exports.deleteSeason = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const season = await Season.findByPk(id);
  if (!season) {
    return next(new ErrorHandler("Season not found", 400));
  }

  const linkedItinerary = await ItinerarySeason.findOne({
    where: {
      season_id: id,
      isActive: true, // only consider active connections
    },
  });
  if (linkedItinerary) {
    return next(
      new ErrorHandler(
        "Cannot delete season as it is linked with one or more active itineraries.",
        400
      )
    );
  }

  const folder = req.uploadFolder || "seasons";

  if (season.image) {
    const imageName = season.image.split("/")[1];
    const imagePath = path.join(__dirname, "..", "uploads", folder, imageName);
    try {
      if (fs.existsSync(imagePath)) {
        await fs.promises.unlink(imagePath);
      }
    } catch (err) {
      console.error("Error deleting image:", err);
    }
  }

  await season.destroy();

  res.status(200).json({
    success: true,
    message: "Season deleted successfully",
  });
});
