const path = require("path");
const fs = require("fs");
const db = require("../models");
const ImmersiveAddons = db.ImmersiveAddons;
const ItineraryAddon = db.ItineraryAddon;
const HotelPhotoGallery = db.HotelPhotoGallery;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const { Op, Sequelize } = require("sequelize");

// Create a new ImmersiveAddons
exports.createAddon = asyncHandler(async (req, res, next) => {
  let {
    name,
    slug,
    description,
    addon_city,
    addon_destination,
    card_description,
    meta_title,
    meta_description,
    meta_keyword,
  } = req.body;
  const folder = req.uploadFolder || "addons";

  // Duplicate check for name and slug in ImmersiveAddons model
  const duplicateName = await ImmersiveAddons.findOne({ where: { name } });
  if (duplicateName) {
    return next(new ErrorHandler("Immersive Addons name already exists", 400));
  }
  const duplicateSlug = await ImmersiveAddons.findOne({ where: { slug } });
  if (duplicateSlug) {
    return next(new ErrorHandler("ImmersiveAddons slug already exists", 400));
  }

  if (!addon_destination || addon_destination === "") {
    addon_destination = null;
  } else {
    addon_destination = parseInt(addon_destination, 10);
    if (isNaN(addon_destination)) {
      addon_destination = null;
    }
  }

  // Process main images if provided
  const banner_image = req.files?.banner_image
    ? `${folder}/${req.files.banner_image[0].filename}`
    : null;
  const card_image = req.files?.card_image
    ? `${folder}/${req.files.card_image[0].filename}`
    : null;

  // Create the addon record
  const addon = await ImmersiveAddons.create({
    name,
    slug,
    description,
    addon_city,
    banner_image,
    card_image,
    addon_destination,
    card_description,
    meta_title,
    meta_description,
    meta_keyword,
  });

  res.status(200).json({
    success: true,
    message: "Immersive Add-ons created successfully",
    data: addon,
  });
});

// Get Hotels: returns either a single addon if an id is provided or a paginated list
exports.getAddons = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, getAll = false, slug, q } = req.query;
  if (id) {
    const addon = await ImmersiveAddons.findByPk(id);
    if (!addon) {
      return next(new ErrorHandler("Immersive Addons not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: addon,
    });
  }
  if (slug) {
    const addon = await ImmersiveAddons.findOne({
      where: { slug },
    });
    if (!addon) {
      return next(new ErrorHandler("Immersive Addons not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: addon,
    });
  }
  if (q) {
    const addons = await ImmersiveAddons.findAll({
      where: Sequelize.where(
        Sequelize.fn("LOWER", Sequelize.col("name")),
        "LIKE",
        `%${q.toLowerCase()}%`
      ),
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: addons,
    });
  }

  if (getAll) {
    let addons = await ImmersiveAddons.findAll({
      order: [
        ["addon_city", "ASC"],
        ["addon_destination", "ASC"],
      ],
    });

    addons = addons.map((item) => {
      const data = item.get({ plain: true });
      return {
        ...data,
        name: `${data.name}, ${data.addon_city}`,
      };
    });

    return res.status(200).json({
      success: true,
      data: addons,
    });
  }
  const offset = (page - 1) * limit;
  const { count, rows: addons } = await ImmersiveAddons.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  return res.status(200).json({
    success: true,
    data: addons,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});

// Update a ImmersiveAddons; expects id in req.query
// ... (other imports and code)
exports.updateAddon = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const {
    name,
    slug,
    description,
    addon_city,
    addon_destination,
    card_description,
    meta_title,
    meta_description,
    meta_keyword,
  } = req.body; // delete_gallery_ids is expected here
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  let addon = await ImmersiveAddons.findByPk(id);
  if (!addon) {
    return next(new ErrorHandler("Immersive Addons not found", 404));
  }
  const folder = req.uploadFolder || "addons";

  // Duplicate check for name (excluding current record)
  const duplicateName = await ImmersiveAddons.findOne({
    where: { name, id: { [Op.ne]: id } },
  });
  if (duplicateName) {
    return next(new ErrorHandler("Immersive Addons name already exists", 400));
  }
  // Duplicate check for slug (excluding current record)
  const duplicateSlug = await ImmersiveAddons.findOne({
    where: { slug, id: { [Op.ne]: id } },
  });
  if (duplicateSlug) {
    return next(new ErrorHandler("ImmersiveAddons slug already exists", 400));
  }

  // Update banner image if a new one is uploaded
  if (req.files?.banner_image) {
    if (addon.banner_image) {
      const oldBannerName = addon.banner_image.split("/")[1];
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
    addon.banner_image = `${folder}/${req.files.banner_image[0].filename}`;
  }

  // Update card image if a new one is uploaded
  if (req.files?.card_image) {
    if (addon.card_image) {
      const oldCardName = addon.card_image.split("/")[1];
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
    addon.card_image = `${folder}/${req.files.card_image[0].filename}`;
  }

  // Update basic fields
  addon.name = name;
  addon.slug = slug;
  addon.description = description;
  addon.addon_city = addon_city;
  addon.addon_destination = addon_destination;
  addon.card_description = card_description;
  addon.meta_title = meta_title;
  addon.meta_description = meta_description;
  addon.meta_keyword = meta_keyword;

  await addon.save();

  res.status(200).json({
    success: true,
    message: "ImmersiveAddons updated successfully",
    data: addon,
  });
});

// Delete a ImmersiveAddons; expects id in req.query. Also deletes associated gallery images.
exports.deleteAddon = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }
  const addon = await ImmersiveAddons.findByPk(id);
  if (!addon) {
    return next(new ErrorHandler("Immersive Addons not found", 404));
  }

  const linkedItinerary = await ItineraryAddon.findOne({
    where: {
      addon_id: id,
      isActive: true, // only consider active connections
    },
  });
  if (linkedItinerary) {
    return next(
      new ErrorHandler(
        "Cannot delete Addon as it is linked with one or more active itineraries.",
        400
      )
    );
  }

  const folder = req.uploadFolder || "addons";

  // Delete banner image if exists
  if (addon.banner_image) {
    const bannerName = addon.banner_image.split("/")[1];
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

  // Delete card image if exists
  if (addon.card_image) {
    const cardName = addon.card_image.split("/")[1];
    const cardPath = path.join(__dirname, "..", "uploads", folder, cardName);
    try {
      if (fs.existsSync(cardPath)) {
        await fs.promises.unlink(cardPath);
      }
    } catch (err) {
      console.error("Error deleting card image:", err);
    }
  }

  // Delete the addon record (this should also remove gallery records if configured with cascade, or you can remove them manually)
  await addon.destroy();

  res.status(200).json({
    success: true,
    message: "ImmersiveAddons deleted successfully",
  });
});
