const path = require("path");
const fs = require("fs");
const db = require("../models");
const TravelByInterest = db.TravelByInterest;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const { Op, Sequelize } = require("sequelize");
const Itinerary = require("../models/itineraryModel");
const ItineraryTravelByInterest = require("../models/itineraryTravelByInterestModel");

// Create a new Travel By Interest
exports.createTravelByInterest = asyncHandler(async (req, res, next) => {
  const {
    name,
    slug,
    description,
    card_description,
    parent_travel_by_interest,
    show_on_home_page,
    full_section,
    wildlife_tour,
  } = req.body;
  const folder = req.uploadFolder || "travel_by_interest";

  const banner_image = req.files?.banner_image
    ? `${folder}/${req.files.banner_image[0].filename}`
    : null;
  const card_image = req.files?.card_image
    ? `${folder}/${req.files.card_image[0].filename}`
    : null;

  // Duplicate check for name
  const duplicateNameTBI = await TravelByInterest.findOne({ where: { name } });
  if (duplicateNameTBI) {
    return next(
      new ErrorHandler("Name already exists in travel by interest", 400)
    );
  }

  // Duplicate check for slug
  const duplicateSlugTBI = await TravelByInterest.findOne({ where: { slug } });
  if (duplicateSlugTBI) {
    return next(
      new ErrorHandler("Slug already exists in travel by interest", 400)
    );
  }

  const travelByInterest = await TravelByInterest.create({
    name,
    slug,
    description,
    card_description,
    banner_image,
    card_image,
    parent_travel_by_interest: parent_travel_by_interest || null,
    show_on_home_page, // Will be a boolean (or undefined if not provided)
    full_section, // Will be a boolean (or undefined)
    wildlife_tour, // Will be a boolean (or undefined)
  });

  res.status(200).json({
    success: true,
    message: "Travel By Interest created successfully",
    data: travelByInterest,
  });
});

// Get Travel By Interests (if id provided, returns single; otherwise paginated list)


exports.getTravelByInterests = asyncHandler(async (req, res, next) => {
    try {
      const getAll =
        String(req.query.getAll).toLowerCase() === "true";
  
      if (getAll) {
        const data = await TravelByInterest.findAll({
          order: [["id", "DESC"]],
        });
  
        return res.status(200).json({
          success: true,
          data,
        });
      }
  
      const page = Math.max(1, Number(req.query.page) || 1);
      const limit = Math.min(
        100,
        Math.max(1, Number(req.query.limit) || 10)
      );
  
      const { count, rows } = await TravelByInterest.findAndCountAll({
        limit,
        offset: (page - 1) * limit,
        order: [["id", "DESC"]],
      });
  
      return res.status(200).json({
        success: true,
        data: rows,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(count / limit),
          totalItems: count,
          limit,
        },
      });
    } catch (error) {
      console.error("GET TRAVEL BY INTERESTS ERROR:", error);
      return next(error);
    }
  });
  
  


// Update a Travel By Interest; expects id in req.query
exports.updateTravelByInterest = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const {
    name,
    slug,
    description,
    card_description,
    parent_travel_by_interest,
    show_on_home_page,
    full_section,
    wildlife_tour,
  } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  let travelByInterest = await TravelByInterest.findByPk(id);
  if (!travelByInterest) {
    return next(new ErrorHandler("Travel By Interest not found", 400));
  }

  // Duplicate check for name (excluding the current record)
  const duplicateNameTBI = await TravelByInterest.findOne({
    where: { name, id: { [Op.ne]: id } },
  });
  if (duplicateNameTBI) {
    return next(
      new ErrorHandler("Name already exists in travel by interest.", 400)
    );
  }

  // Duplicate check for slug (excluding the current record)
  const duplicateSlugTBI = await TravelByInterest.findOne({
    where: { slug, id: { [Op.ne]: id } },
  });
  if (duplicateSlugTBI) {
    return next(
      new ErrorHandler("Slug already exists in travel by interest.", 400)
    );
  }

  const folder = req.uploadFolder || "travel_by_interest";

  // Update banner image if a new one is uploaded
  if (req.files?.banner_image) {
    if (travelByInterest.banner_image) {
      const oldBannerName = travelByInterest.banner_image.split("/")[1]; // format "travel_by_interest/filename"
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
    travelByInterest.banner_image = `${folder}/${req.files.banner_image[0].filename}`;
  }

  // Update card image if a new one is uploaded
  if (req.files?.card_image) {
    if (travelByInterest.card_image) {
      const oldCardName = travelByInterest.card_image.split("/")[1];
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
    travelByInterest.card_image = `${folder}/${req.files.card_image[0].filename}`;
  }

  // Update other fields
  travelByInterest.name = name;
  travelByInterest.slug = slug;
  travelByInterest.description = description;
  travelByInterest.card_description = card_description;
  travelByInterest.parent_travel_by_interest =
    parent_travel_by_interest || travelByInterest.parent_travel_by_interest;
  travelByInterest.show_on_home_page = show_on_home_page;
  travelByInterest.full_section = full_section;
  travelByInterest.wildlife_tour = wildlife_tour;

  await travelByInterest.save();

  res.status(200).json({
    success: true,
    message: "Travel By Interest updated successfully",
    data: travelByInterest,
  });
});

// Delete a Travel By Interest; expects id in req.query
exports.deleteTravelByInterest = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }
  const travelByInterest = await TravelByInterest.findByPk(id);
  if (!travelByInterest) {
    return next(new ErrorHandler("Travel By Interest not found", 400));
  }

  const linkedItinerary = await ItineraryTravelByInterest.findOne({
    where: {
      travel_by_interest_id: id,
      isActive: true, // only consider active connections
    },
  });
  if (linkedItinerary) {
    return next(
      new ErrorHandler(
        "Cannot delete Travel by Interest as it is linked with one or more active itineraries.",
        400
      )
    );
  }

  const folder = req.uploadFolder || "travel_by_interest";

  if (travelByInterest.banner_image) {
    const bannerName = travelByInterest.banner_image.split("/")[1];
    const bannerPath = path.join(
      __dirname,
      "..",
      "uploads",
      folder,
      bannerName
    );
    try {
      if (fs.existsSync(bannerPath)) {
        await fs.promises.unlink(bannerPath);
      }
    } catch (err) {
      console.error("Error deleting banner image:", err);
    }
  }

  if (travelByInterest.card_image) {
    const cardName = travelByInterest.card_image.split("/")[1];
    const cardPath = path.join(__dirname, "..", "uploads", folder, cardName);
    try {
      if (fs.existsSync(cardPath)) {
        await fs.promises.unlink(cardPath);
      }
    } catch (err) {
      console.error("Error deleting card image:", err);
    }
  }

  await travelByInterest.destroy();

  res.status(200).json({
    success: true,
    message: "Travel By Interest deleted successfully",
  });
});

exports.getTravelByInterestsMenu = asyncHandler(async (req, res, next) => {
  try {
    const travelByInterests = await TravelByInterest.findAll({
      attributes: ["id", "name", "slug", "wildlife_tour"],
    });

    res.status(200).json({ success: true, data: travelByInterests });
  } catch (error) {
    next(error);
  }
});
exports.getWildlifeToursMenu = asyncHandler(async (req, res, next) => {
  try {
    const travelByInterests = await TravelByInterest.findAll({
      attributes: ["id", "name", "slug"],
      include: [
        {
          model: Itinerary,
          as: "itineraries",
          // attributes: [], // Exclude Itinerary attributes
          through: {
            where: { isActive: true }, // Filter condition
            attributes: [], // Exclude junction table attributes
          },
          where: { best_of_indian_wildlife: true }, // Condition on Itinerary
          required: true, // Ensures filtering is applied
        },
      ],
    });

    res.status(200).json({ success: true, data: travelByInterests });
  } catch (error) {
    next(error);
  }
});
