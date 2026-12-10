const path = require("path");
const fs = require("fs");
const db = require("../models");
const Destination = db.Destination;
const ItineraryDestination = db.ItineraryDestination;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const { Op, Sequelize } = require("sequelize");

const getUploadFolder = (req) => {
  // Use the folder name set in the route middleware or default to "destination"
  return req.uploadFolder || "destination";
};

exports.createDestination = asyncHandler(async (req, res, next) => {
  const { name, slug, description, parent_destination } = req.body;

  // If files were uploaded, prepend the folder name to the filename
  const folder = req.uploadFolder || "destination";
  const banner_image = req.files?.banner_image
    ? `${folder}/${req.files.banner_image[0].filename}`
    : null;
  const card_image = req.files?.card_image
    ? `${folder}/${req.files.card_image[0].filename}`
    : null;

  // Duplicate check for name
  const duplicateNameDest = await Destination.findOne({ where: { name } });
  if (duplicateNameDest) {
    return next(new ErrorHandler("Name already exists in Destination", 400));
  }

  // Duplicate check for slug
  const duplicateSlugDest = await Destination.findOne({ where: { slug } });
  if (duplicateSlugDest) {
    return next(new ErrorHandler("Slug already exists in Destination", 400));
  }

  const destination = await Destination.create({
    name,
    slug,
    description,
    banner_image,
    card_image,
    parent_destination: parent_destination || null,
  });

  res.status(200).json({
    success: true,
    message: "Destination created successfully",
    data: destination,
  });
});

exports.getDestinations = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, getAll = false, q } = req.query;

  // Fetch by specific id if provided
  if (id) {
    const destination = await Destination.findByPk(id);
    if (!destination) {
      return next(new ErrorHandler("Destination not found", 400));
    }
    return res.status(200).json({
      success: true,
      data: destination,
    });
  }

  // If a search query is provided, perform a case-insensitive search on name and description
  if (q) {
    const destinations = await Destination.findAll({
      where: Sequelize.where(
        Sequelize.fn("LOWER", Sequelize.col("name")),
        "LIKE",
        `%${q.toLowerCase()}%`
      ),
      order: [["createdAt", "DESC"]],
    });
  
    return res.status(200).json({
      success: true,
      data: destinations,
    });
  }
  

  // If getAll is true, return all records
  if (getAll) {
    const destinations = await Destination.findAll();
    return res.status(200).json({
      success: true,
      data: destinations,
    });
  }

  // Default: return paginated results
  const offset = (page - 1) * limit;
  const { count, rows: destinations } = await Destination.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  return res.status(200).json({
    success: true,
    data: destinations,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});


exports.updateDestination = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const { name, slug, description, parent_destination, beyond_india } =
    req.body;

  if (!id) {
    return next(
      new ErrorHandler("ID query parameter is required for update", 400)
    );
  }

  let destination = await Destination.findByPk(id);
  if (!destination) {
    return next(new ErrorHandler("Destination not found", 400));
  }

  // Duplicate check for name (excluding the current record)
  const duplicateNameDest = await Destination.findOne({
    where: { name, id: { [Op.ne]: id } },
  });
  if (duplicateNameDest) {
    return next(new ErrorHandler("Name already exists in Destinations.", 400));
  }

  // Duplicate check for slug (excluding the current record)
  const duplicateSlugDest = await Destination.findOne({
    where: { slug, id: { [Op.ne]: id } },
  });
  if (duplicateSlugDest) {
    return next(new ErrorHandler("Slug already exists in Destinations.", 400));
  }

  const folder = req.uploadFolder || "destination";

  // Update banner image if a new one was uploaded
  if (req.files?.banner_image) {
    if (destination.banner_image) {
      const oldBannerName = destination.banner_image.split("/")[1]; // assuming format "destination/filename"
      const oldBannerPath = path.join(
        __dirname,
        "..",
        "uploads",
        folder,
        oldBannerName
      );
      try {
        if (fs.existsSync(oldBannerPath)) {
          await fs.promises.unlink(oldBannerPath);
        }
      } catch (err) {
        console.error("Error deleting old banner image:", err);
      }
    }
    destination.banner_image = `${folder}/${req.files.banner_image[0].filename}`;
  }

  // Update card image if a new one was uploaded
  if (req.files?.card_image) {
    if (destination.card_image) {
      const oldCardName = destination.card_image.split("/")[1];
      const oldCardPath = path.join(
        __dirname,
        "..",
        "uploads",
        folder,
        oldCardName
      );
      try {
        if (fs.existsSync(oldCardPath)) {
          await fs.promises.unlink(oldCardPath);
        }
      } catch (err) {
        console.error("Error deleting old card image:", err);
      }
    }
    destination.card_image = `${folder}/${req.files.card_image[0].filename}`;
  }

  // Update other fields
  destination.name = name;
  destination.slug = slug;
  destination.description = description;
  destination.parent_destination =
    parent_destination || destination.parent_destination;
  destination.beyond_india = beyond_india;
  await destination.save();

  res.status(200).json({
    success: true,
    message: "Destination updated successfully",
    data: destination,
  });
});

exports.deleteDestination = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const destination = await Destination.findByPk(id);
  if (!destination) {
    return next(new ErrorHandler("Destination not found", 400));
  }

  const linkedItinerary = await ItineraryDestination.findOne({
    where: {
      destination_id: id,
      isActive: true, // only consider active connections
    },
  });
  if (linkedItinerary) {
    return next(
      new ErrorHandler(
        "Cannot delete destination as it is linked with one or more active itineraries.",
        400
      )
    );
  }

  const folder = getUploadFolder(req);

  // Delete banner image file if it exists
  if (destination.banner_image) {
    const bannerPath = path.join(
      __dirname,
      "..",
      "uploads",
      folder,
      destination.banner_image
    );
    if (fs.existsSync(bannerPath)) {
      fs.unlinkSync(bannerPath);
    }
  }
  // Delete card image file if it exists
  if (destination.card_image) {
    const cardPath = path.join(
      __dirname,
      "..",
      "uploads",
      folder,
      destination.card_image
    );
    if (fs.existsSync(cardPath)) {
      fs.unlinkSync(cardPath);
    }
  }

  await destination.destroy();

  res.status(200).json({
    success: true,
    message: "Destination deleted successfully",
  });
});

exports.getDestinationsMenu = asyncHandler(async (req, res, next) => {
  try {
    const destinations = await Destination.findAll({
      attributes: ["id", "name", "slug", "beyond_india"],
    });

    res.status(200).json({ success: true, data: destinations });
  } catch (error) {
    next(error);
  }
});
