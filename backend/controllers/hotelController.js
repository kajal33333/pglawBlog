const path = require("path");
const fs = require("fs");
const db = require("../models");
const Hotel = db.Hotel;
const ItineraryHotel = db.ItineraryHotel;
const HotelPhotoGallery = db.HotelPhotoGallery;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const { Op, Sequelize } = require("sequelize");

// Create a new Hotel
exports.createHotel = asyncHandler(async (req, res, next) => {
  let {
    name,
    slug,
    description,
    hotel_city,
    hotel_destination,
    card_description,
    meta_title,
    meta_description,
    meta_keyword,
  } = req.body;
  const folder = req.uploadFolder || "hotels";

  // Duplicate check for name and slug in Hotel model
  const duplicateName = await Hotel.findOne({ where: { name } });
  if (duplicateName) {
    return next(new ErrorHandler("Hotel name already exists", 400));
  }
  const duplicateSlug = await Hotel.findOne({ where: { slug } });
  if (duplicateSlug) {
    return next(new ErrorHandler("Hotel slug already exists", 400));
  }

  if (!hotel_destination || hotel_destination === "") {
    hotel_destination = null;
  } else {
    hotel_destination = parseInt(hotel_destination, 10);
    if (isNaN(hotel_destination)) {
      hotel_destination = null;
    }
  }

  // Process main images if provided
  const banner_image = req.files?.banner_image
    ? `${folder}/${req.files.banner_image[0].filename}`
    : null;
  const card_image = req.files?.card_image
    ? `${folder}/${req.files.card_image[0].filename}`
    : null;

  // Create the hotel record
  const hotel = await Hotel.create({
    name,
    slug,
    description,
    hotel_city,
    banner_image,
    card_image,
    hotel_destination,
    card_description,
    meta_title,
    meta_description,
    meta_keyword,
  });

  // Process Hotel Photo Gallery images if provided in the "gallery" field
  if (req.files?.gallery) {
    const galleryFiles = req.files.gallery;
    // Create gallery records for each uploaded file
    const galleryRecords = galleryFiles.map((file) => ({
      hotel_id: hotel.id,
      image: `${folder}/${file.filename}`,
    }));
    await HotelPhotoGallery.bulkCreate(galleryRecords);
  }

  res.status(200).json({
    success: true,
    message: "Hotel created successfully",
    data: hotel,
  });
});

// Get Hotels: returns either a single hotel if an id is provided or a paginated list
exports.getHotels = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, getAll = false, slug, q } = req.query;
  if (id) {
    const hotel = await Hotel.findByPk(id, {
      include: [{ model: HotelPhotoGallery, as: "photoGallery" }],
    });
    if (!hotel) {
      return next(new ErrorHandler("Hotel not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: hotel,
    });
  }
  if (slug) {
    const hotel = await Hotel.findOne({
      where: { slug },
      include: [{ model: HotelPhotoGallery, as: "photoGallery" }],
    });
    if (!hotel) {
      return next(new ErrorHandler("Hotel not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: hotel,
    });
  }
  if (q) {
    const hotels = await Hotel.findAll({
      where: Sequelize.where(
        Sequelize.fn("LOWER", Sequelize.col("name")),
        "LIKE",
        `%${q.toLowerCase()}%`
      ),
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: hotels,
    });
  }

  if (getAll) {
    const hotels = await Hotel.findAll({
      order:[["hotel_city","ASC"],["hotel_destination", "ASC"]]
    });
    return res.status(200).json({
      success: true,
      data: hotels,
    });
  }
  const offset = (page - 1) * limit;
  const { count, rows: hotels } = await Hotel.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  return res.status(200).json({
    success: true,
    data: hotels,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});

// Update a Hotel; expects id in req.query
// ... (other imports and code)
exports.updateHotel = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const {
    name,
    slug,
    description,
    hotel_city,
    delete_gallery_ids,
    hotel_destination,
    card_description,
    meta_title,
    meta_description,
    meta_keyword,
  } = req.body; // delete_gallery_ids is expected here
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  let hotel = await Hotel.findByPk(id, {
    include: [{ model: HotelPhotoGallery, as: "photoGallery" }],
  });
  if (!hotel) {
    return next(new ErrorHandler("Hotel not found", 404));
  }
  const folder = req.uploadFolder || "hotels";

  // Duplicate check for name (excluding current record)
  const duplicateName = await Hotel.findOne({
    where: { name, id: { [Op.ne]: id } },
  });
  if (duplicateName) {
    return next(new ErrorHandler("Hotel name already exists", 400));
  }
  // Duplicate check for slug (excluding current record)
  const duplicateSlug = await Hotel.findOne({
    where: { slug, id: { [Op.ne]: id } },
  });
  if (duplicateSlug) {
    return next(new ErrorHandler("Hotel slug already exists", 400));
  }

  // --- Handle deletion of gallery images if provided ---
  if (delete_gallery_ids) {
    // Ensure delete_gallery_ids is an array (if a single id is sent, wrap it in an array)
    const idsToDelete = Array.isArray(delete_gallery_ids)
      ? delete_gallery_ids
      : [delete_gallery_ids];

    for (const galleryId of idsToDelete) {
      // Find the gallery record belonging to this hotel
      const galleryRecord = await HotelPhotoGallery.findOne({
        where: { id: galleryId, hotel_id: hotel.id },
      });
      if (galleryRecord) {
        const galleryName = galleryRecord.image.split("/")[1]; // assuming stored as "hotels/filename"
        const galleryPath = path.join(
          __dirname,
          "..",
          "uploads",
          folder,
          galleryName
        );
        try {
          if (fs.existsSync(galleryPath)) {
            await fs.promises.unlink(galleryPath);
          }
        } catch (err) {
          console.error("Error deleting gallery image:", err);
        }
        await galleryRecord.destroy();
      }
    }
  }
  // --- End gallery deletion ---

  // Update banner image if a new one is uploaded
  if (req.files?.banner_image) {
    if (hotel.banner_image) {
      const oldBannerName = hotel.banner_image.split("/")[1];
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
    hotel.banner_image = `${folder}/${req.files.banner_image[0].filename}`;
  }

  // Update card image if a new one is uploaded
  if (req.files?.card_image) {
    if (hotel.card_image) {
      const oldCardName = hotel.card_image.split("/")[1];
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
    hotel.card_image = `${folder}/${req.files.card_image[0].filename}`;
  }

  // Update basic fields
  hotel.name = name;
  hotel.slug = slug;
  hotel.description = description;
  hotel.hotel_city = hotel_city;
  hotel.hotel_destination = hotel_destination;
  hotel.card_description = card_description;
  hotel.meta_title = meta_title;
  hotel.meta_description = meta_description;
  hotel.meta_keyword = meta_keyword;

  await hotel.save();

  // Optionally, add new gallery images if provided in the update request
  if (req.files?.gallery) {
    const galleryFiles = req.files.gallery;
    const galleryRecords = galleryFiles.map((file) => ({
      hotel_id: hotel.id,
      image: `${folder}/${file.filename}`,
    }));
    await HotelPhotoGallery.bulkCreate(galleryRecords);
  }

  res.status(200).json({
    success: true,
    message: "Hotel updated successfully",
    data: hotel,
  });
});

// Delete a Hotel; expects id in req.query. Also deletes associated gallery images.
exports.deleteHotel = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }
  const hotel = await Hotel.findByPk(id, {
    include: [{ model: HotelPhotoGallery, as: "photoGallery" }],
  });
  if (!hotel) {
    return next(new ErrorHandler("Hotel not found", 404));
  }

  const linkedItinerary = await ItineraryHotel.findOne({
    where: {
      hotel_id: id,
      isActive: true, // only consider active connections
    },
  });
  if (linkedItinerary) {
    return next(
      new ErrorHandler(
        "Cannot delete hotel as it is linked with one or more active itineraries.",
        400
      )
    );
  }

  const folder = req.uploadFolder || "hotels";

  // Delete banner image if exists
  if (hotel.banner_image) {
    const bannerName = hotel.banner_image.split("/")[1];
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
  if (hotel.card_image) {
    const cardName = hotel.card_image.split("/")[1];
    const cardPath = path.join(__dirname, "..", "uploads", folder, cardName);
    try {
      if (fs.existsSync(cardPath)) {
        await fs.promises.unlink(cardPath);
      }
    } catch (err) {
      console.error("Error deleting card image:", err);
    }
  }

  // Delete all gallery images
  if (hotel.photoGallery && hotel.photoGallery.length > 0) {
    for (const gallery of hotel.photoGallery) {
      const galleryName = gallery.image.split("/")[1];
      const galleryPath = path.join(
        __dirname,
        "..",
        "uploads",
        folder,
        galleryName
      );
      try {
        if (fs.existsSync(galleryPath)) {
          await fs.promises.unlink(galleryPath);
        }
      } catch (err) {
        console.error("Error deleting gallery image:", err);
      }
    }
  }

  // Delete the hotel record (this should also remove gallery records if configured with cascade, or you can remove them manually)
  await hotel.destroy();

  res.status(200).json({
    success: true,
    message: "Hotel deleted successfully",
  });
});

exports.activeInactiveHotel = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const { isActive } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const hotel = await Hotel.findByPk(id);
  if (!hotel) {
    return next(new ErrorHandler("Hotel not found", 400));
  }
  hotel.isActive = isActive == true ? true : false;

  await hotel.save();

  res.status(200).json({
    success: true,
    message: `Hotel ${hotel.isActive ? "Enabled" : "Disabled"} successfully`,
  });
});
