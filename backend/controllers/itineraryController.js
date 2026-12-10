const path = require("path");
const fs = require("fs");
const db = require("../models");
const Itinerary = db.Itinerary;
const ItineraryPhotoGallery = db.ItineraryPhotoGallery;
const ItineraryDays = db.ItineraryDays;
const ItineraryDestination = db.ItineraryDestination;
const ItineraryHotel = db.ItineraryHotel;
const ItineraryAddon = db.ItineraryAddon;
const ItinerarySeason = db.ItinerarySeason;
const ItineraryTravelByInterest = db.ItineraryTravelByInterest;
const ItineraryTypeOfHoliday = db.ItineraryTypeOfHoliday;
const Destination = db.Destination;
const Hotel = db.Hotel;
const ImmersiveAddons = db.ImmersiveAddons;
const Season = db.Season;
const TravelByInterest = db.TravelByInterest;
const TypeOfHoliday = db.TypeOfHoliday;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const { where, Sequelize, Op } = require("sequelize");

// Helper to parse JSON array from string safely
const parseJSONSafe = (jsonStr) => {
  try {
    return JSON.parse(jsonStr);
  } catch (e) {
    return [];
  }
};

// Create a new Itinerary
exports.createItinerary = asyncHandler(async (req, res, next) => {
  const transaction = await db.sequelize.transaction();
  try {
    const {
      name,
      description,
      slug,
      require_login,
      exclusive_experience,
      best_of_indian_wildlife,
      classic_journeys,
      experience,
      full_section,
      card_description,
      trip_highlight,
      difficulty_level,
      meta_title,
      meta_description,
      meta_keyword,
      destination_ids,
      hotel_ids,
      addon_ids,
      season_ids,
      travel_by_interest_ids,
      type_of_holiday_ids,
      itinerary_days,
    } = req.body;
    const folder = req.uploadFolder || "itineraries";

    // Duplicate check for name and slug in Hotel model
    const duplicateName = await Itinerary.findOne({ where: { name } });
    if (duplicateName) {
      return next(new ErrorHandler("Itinerary name already exists", 400));
    }
    const duplicateSlug = await Itinerary.findOne({ where: { slug } });
    if (duplicateSlug) {
      return next(new ErrorHandler("Itinerary slug already exists", 400));
    }

    // Process main image uploads
    const banner_image = req.files?.banner_image
      ? `${folder}/${req.files.banner_image[0].filename}`
      : null;
    const card_image = req.files?.card_image
      ? `${folder}/${req.files.card_image[0].filename}`
      : null;

    // Create the itinerary record
    const itinerary = await Itinerary.create(
      {
        name,
        description,
        require_login,
        slug,
        exclusive_experience,
        best_of_indian_wildlife,
        classic_journeys,
        experience,
        full_section,
        card_description,
        banner_image,
        card_image,
        trip_highlight,
        difficulty_level,
        meta_title,
        meta_description,
        meta_keyword,
      },
      { transaction }
    );

    // Process photo gallery images (if any)
    if (req.files?.gallery) {
      const galleryFiles = req.files.gallery;
      const galleryRecords = galleryFiles.map((file) => ({
        itinerary_id: itinerary.id,
        image: `${folder}/${file.filename}`,
      }));
      await ItineraryPhotoGallery.bulkCreate(galleryRecords, { transaction });
    }

    // Process itinerary days if provided (expects a JSON array as string)
    // Process itinerary days if provided (expects a JSON string representing an array)
    if (itinerary_days) {
      let daysArray = [];
      if (typeof itinerary_days === "string") {
        // Parse the JSON string into an array
        daysArray = parseJSONSafe(itinerary_days);
      } else if (Array.isArray(itinerary_days)) {
        // If it's already an array, parse each element
        daysArray = itinerary_days.map((day) => JSON.parse(day));
      }

      // If we have a valid array of days and it's not empty, proceed.
      if (Array.isArray(daysArray) && daysArray.length > 0) {
        // Set the itinerary_id on each day object
        daysArray = daysArray.map((dayObj) => ({
          ...dayObj,
          itinerary_id: itinerary.id,
        }));
        await ItineraryDays.bulkCreate(daysArray, { transaction });
      }
    }

    // Process associations from arrays if provided:
    // Destination IDs

    if (destination_ids && Array.isArray(JSON.parse(destination_ids))) {
      const destRecords = JSON.parse(destination_ids).map((destId) => ({
        itinerary_id: itinerary.id,
        destination_id: destId,
        isActive: true,
      }));
      await ItineraryDestination.bulkCreate(destRecords, { transaction });
    }
    // Hotel IDs
    if (hotel_ids && Array.isArray(JSON.parse(hotel_ids))) {
      const hotelRecords = JSON.parse(hotel_ids).map((hotelId) => ({
        itinerary_id: itinerary.id,
        hotel_id: hotelId,
        isActive: true,
      }));
      await ItineraryHotel.bulkCreate(hotelRecords, { transaction });
    }
    // Immersive Addon IDs
    if (addon_ids && Array.isArray(JSON.parse(addon_ids))) {
      const addonRecords = JSON.parse(addon_ids).map((addonlId) => ({
        itinerary_id: itinerary.id,
        addon_id: addonlId,
        isActive: true,
      }));
      await ItineraryAddon.bulkCreate(addonRecords, { transaction });
    }
    // Season IDs
    if (season_ids && Array.isArray(JSON.parse(season_ids))) {
      const seasonRecords = JSON.parse(season_ids).map((seasonId) => ({
        itinerary_id: itinerary.id,
        season_id: seasonId,
        isActive: true,
      }));
      await ItinerarySeason.bulkCreate(seasonRecords, { transaction });
    }
    // Travel By Interest IDs
    if (
      travel_by_interest_ids &&
      Array.isArray(JSON.parse(travel_by_interest_ids))
    ) {
      const tbiRecords = JSON.parse(travel_by_interest_ids).map((tbiId) => ({
        itinerary_id: itinerary.id,
        travel_by_interest_id: tbiId,
        isActive: true,
      }));
      await ItineraryTravelByInterest.bulkCreate(tbiRecords, { transaction });
    }
    // Type of Holiday IDs
    if (type_of_holiday_ids && Array.isArray(JSON.parse(type_of_holiday_ids))) {
      const tohRecords = JSON.parse(type_of_holiday_ids).map((tohId) => ({
        itinerary_id: itinerary.id,
        type_of_holiday_id: tohId,
        isActive: true,
      }));
      await ItineraryTypeOfHoliday.bulkCreate(tohRecords, { transaction });
    }

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: "Itinerary created successfully",
      data: itinerary,
    });
  } catch (error) {
    console.log("error", error);
    await transaction.rollback();
    next(error);
  }
});

// Get Itineraries: If ?id= is provided, return a single itinerary (with associations), else paginated list.
exports.getItineraries = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, slug, getAll = false, q } = req.query;
  if (id) {
    const itinerary = await Itinerary.findByPk(id, {
      include: [
        { model: ItineraryPhotoGallery, as: "photoGallery" },
        { model: ItineraryDays, as: "days" },
        {
          model: Destination,
          as: "destinations",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: Hotel,
          as: "hotels",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: ImmersiveAddons,
          as: "addons",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: Season,
          as: "seasons",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: TravelByInterest,
          as: "travelByInterests",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: TypeOfHoliday,
          as: "typeOfHolidays",
          through: { where: { isActive: true }, attributes: [] },
        },
      ],
    });

    if (!itinerary) {
      return next(new ErrorHandler("Itinerary not found", 404));
    }
    return res.status(200).json({
      success: true,
      data: itinerary,
    });
  }
  if (slug) {
    const itinerary = await Itinerary.findOne({
      where: { slug },
      include: [
        { model: ItineraryPhotoGallery, as: "photoGallery" },
        { model: ItineraryDays, as: "days" },
        {
          model: Destination,
          as: "destinations",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: Season,
          as: "seasons",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: TravelByInterest,
          as: "travelByInterests",
          through: { where: { isActive: true }, attributes: [] },
        },
        {
          model: TypeOfHoliday,
          as: "typeOfHolidays",
          through: { where: { isActive: true }, attributes: [] },
        },
      ],
    });

    if (!itinerary) {
      return next(new ErrorHandler("Itinerary not found", 404));
    }

    // Fetch and order the hotels separately
    const orderedHotels = await itinerary.getHotels({
      through: { where: { isActive: true } },
      order: [["hotel_city", "ASC"]],
    });

    // Fetch and order the immersive addons separately
    const orderedAddons = await itinerary.getAddons({
      through: { where: { isActive: true } },
      order: [["addon_city", "ASC"]],
    });

    // Attach the ordered hotels and addons to the itinerary object
    itinerary.dataValues.hotels = orderedHotels.filter(h=>h.isActive==true);
    itinerary.dataValues.addons = orderedAddons;

    return res.status(200).json({
      success: true,
      data: itinerary,
    });
  }

  if (q) {
    const itineraries = await Itinerary.findAll({
      where: Sequelize.where(
        Sequelize.fn("LOWER", Sequelize.col("name")),
        "LIKE",
        `%${q.toLowerCase()}%`
      ),
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: itineraries,
    });
  }

  if (getAll) {
    const itineraries = await Itinerary.findAll();
    return res.status(200).json({
      success: true,
      data: itineraries,
    });
  }
  const offset = (page - 1) * limit;
  const { count, rows: itineraries } = await Itinerary.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  return res.status(200).json({
    success: true,
    data: itineraries,
    pagination: {
      currentPage: parseInt(page),
      totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});

// Helper to sync association using isActive flag
const syncAssociationIsActive = async (
  model,
  itineraryId,
  newIds,
  keyField,
  transaction
) => {
  // Ensure newIds is an array of numbers
  newIds = (newIds || []).map(Number);
  // Get existing association records for this itinerary
  const existingRecords = await model.findAll({
    where: { itinerary_id: itineraryId },
    transaction,
  });
  const existingIds = existingRecords.map((r) => r[keyField]);

  // Update existing records: mark as active if in newIds; else inactive
  for (const record of existingRecords) {
    const shouldBeActive = newIds.includes(record[keyField]);
    if (record.isActive !== shouldBeActive) {
      record.isActive = shouldBeActive;
      await record.save({ transaction });
    }
  }

  // For any new ID not already in existingRecords, create a new record with isActive true
  const toCreate = newIds.filter((id) => !existingIds.includes(id));
  if (toCreate.length > 0) {
    const newRecords = toCreate.map((id) => ({
      itinerary_id: itineraryId,
      [keyField]: id,
      isActive: true,
    }));
    await model.bulkCreate(newRecords, { transaction });
  }
};

exports.updateItinerary = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const {
    name,
    description,
    slug,
    require_login,
    exclusive_experience,
    best_of_indian_wildlife,
    classic_journeys,
    experience,
    full_section,
    card_description,
    trip_highlight,
    difficulty_level,
    delete_gallery_ids,
    meta_title,
    meta_description,
    meta_keyword,
    // Association arrays (expected as JSON strings or actual arrays)
    destination_ids,
    hotel_ids,
    addon_ids,
    season_ids,
    travel_by_interest_ids,
    type_of_holiday_ids,
    itinerary_days, // JSON string expected
  } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const transaction = await db.sequelize.transaction();

  try {
    let itinerary = await Itinerary.findByPk(id, {
      include: [
        { model: ItineraryPhotoGallery, as: "photoGallery" },
        { model: ItineraryDays, as: "days" },
      ],
    });
    if (!itinerary) {
      return next(new ErrorHandler("Itinerary not found", 404));
    }
    const folder = req.uploadFolder || "itineraries";

    // --- Duplicate Check for Itinerary Name (excluding current record) ---
    if (name && name !== itinerary.name) {
      const duplicate = await Itinerary.findOne({
        where: { name, id: { [Op.ne]: id } },
      });
      if (duplicate) {
        return next(new ErrorHandler("Itinerary name already exists", 400));
      }
    }
    // --- Duplicate Check for Itinerary Slug (excluding current record) ---
    if (slug && slug !== itinerary.slug) {
      const duplicate = await Itinerary.findOne({
        where: { slug, id: { [Op.ne]: id } },
      });
      if (duplicate) {
        return next(new ErrorHandler("Itinerary slug already exists", 400));
      }
    }
    // --- Handle deletion of gallery images if provided ---
    if (delete_gallery_ids) {
      // Parse delete_gallery_ids if it's a JSON string, otherwise use as is
      let parsedIds;
      if (typeof delete_gallery_ids === 'string') {
        try {
          parsedIds = JSON.parse(delete_gallery_ids);
        } catch (error) {
          parsedIds = [delete_gallery_ids];
        }
      } else {
        parsedIds = delete_gallery_ids;
      }
      
      // Ensure parsedIds is an array (if a single id is sent, wrap it in an array)
      const idsToDelete = Array.isArray(parsedIds)
        ? parsedIds
        : [parsedIds];
      for (const galleryId of idsToDelete) {
        // Find the gallery record belonging to this hotel
        const galleryRecord = await ItineraryPhotoGallery.findOne({
          where: { id: galleryId, itinerary_id: itinerary.id },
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
            console.log("Error deleting gallery image:", err);
          }
          await galleryRecord.destroy();  
        }
      }
    }
    // --- End gallery deletion ---

    // --- Process File Uploads ---
    // Update banner image if provided
    if (req.files?.banner_image) {
      if (itinerary.banner_image) {
        const oldBannerName = itinerary.banner_image.split("/")[1];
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
          console.log("Error deleting old banner image:", err);
        }
      }
      itinerary.banner_image = `${folder}/${req.files.banner_image[0].filename}`;
    }
    // Update card image if provided
    if (req.files?.card_image) {
      if (itinerary.card_image) {
        const oldCardName = itinerary.card_image.split("/")[1];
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
          console.log("Error deleting old card image:", err);
        }
      }
      itinerary.card_image = `${folder}/${req.files.card_image[0].filename}`;
    }

    // --- Update Basic Fields ---
    itinerary.name = name;
    itinerary.description = description;
    itinerary.slug = slug;
    itinerary.require_login = require_login;
    itinerary.exclusive_experience = exclusive_experience;
    itinerary.best_of_indian_wildlife = best_of_indian_wildlife;
    itinerary.classic_journeys = classic_journeys;
    itinerary.experience = experience;
    itinerary.full_section = full_section;
    itinerary.card_description = card_description;
    itinerary.trip_highlight = trip_highlight;
    itinerary.difficulty_level = difficulty_level;
    itinerary.meta_title = meta_title;
    itinerary.meta_description = meta_description;
    itinerary.meta_keyword = meta_keyword;

    await itinerary.save({ transaction });

    // --- Handle Gallery Images ---
    // (For gallery images, you might choose a different sync strategy; here, we'll simply add new ones)
    if (req.files?.gallery) {
      const newGalleryRecords = req.files.gallery.map((file) => ({
        itinerary_id: itinerary.id,
        image: `${folder}/${file.filename}`,
      }));
      await ItineraryPhotoGallery.bulkCreate(newGalleryRecords, {
        transaction,
      });
    }

    // --- Replace Itinerary Days ---
    let newDaysArray = [];
    if (itinerary_days) {
      // If itinerary_days is a string, parse it into an array.
      if (typeof itinerary_days === "string") {
        newDaysArray = parseJSONSafe(itinerary_days);
      } else if (Array.isArray(itinerary_days)) {
        // If it's already an array, parse each element.
        newDaysArray = itinerary_days.map((day) => JSON.parse(day));
      }

      // Fetch all existing itinerary days for this itinerary.
      const existingDays = await ItineraryDays.findAll({
        where: { itinerary_id: itinerary.id },
        transaction,
      });

      if (newDaysArray.length === 0) {
        // If the new array is empty, delete all existing itinerary days.
        for (const existingDay of existingDays) {
          await existingDay.destroy({ transaction });
        }
      } else {
        // For each new day, update existing days or create new ones.
        for (const newDay of newDaysArray) {
          const existingDay = existingDays.find(
            (day) => day.day === newDay.day
          );
          if (existingDay) {
            // Update existing day if any field has changed.
            if (
              existingDay.location !== newDay.location ||
              existingDay.latitude !== newDay.latitude ||
              existingDay.longitude !== newDay.longitude ||
              existingDay.day_description !== newDay.day_description
            ) {
              existingDay.location = newDay.location;
              existingDay.latitude = newDay.latitude;
              existingDay.longitude = newDay.longitude;
              existingDay.day_description = newDay.day_description;
              await existingDay.save({ transaction });
            }
          } else {
            // Create new day if it doesn't exist.
            newDay.itinerary_id = itinerary.id;
            await ItineraryDays.create(newDay, { transaction });
          }
        }
        // Delete any existing day that is not present in the new array.
        const newDayIds = newDaysArray.map((day) => day.day);
        for (const existingDay of existingDays) {
          if (!newDayIds.includes(existingDay.day)) {
            await existingDay.destroy({ transaction });
          }
        }
      }
    }

    // --- Sync Associations Using isActive ---
    // For each association, if the corresponding array is provided, sync the join table.
    if (destination_ids !== undefined) {
      const destIds = Array.isArray(destination_ids)
        ? destination_ids.map(Number)
        : parseJSONSafe(destination_ids);
      await syncAssociationIsActive(
        ItineraryDestination,
        itinerary.id,
        destIds,
        "destination_id",
        transaction
      );
    }
    if (hotel_ids !== undefined) {
      const hotelIds = Array.isArray(hotel_ids)
        ? hotel_ids.map(Number)
        : parseJSONSafe(hotel_ids);
      await syncAssociationIsActive(
        ItineraryHotel,
        itinerary.id,
        hotelIds,
        "hotel_id",
        transaction
      );
    }
    if (addon_ids !== undefined) {
      const addonIds = Array.isArray(addon_ids)
        ? addon_ids.map(Number)
        : parseJSONSafe(addon_ids);
      await syncAssociationIsActive(
        ItineraryAddon,
        itinerary.id,
        addonIds,
        "addon_id",
        transaction
      );
    }
    if (season_ids !== undefined) {
      const seasonIds = Array.isArray(season_ids)
        ? season_ids.map(Number)
        : parseJSONSafe(season_ids);
      await syncAssociationIsActive(
        ItinerarySeason,
        itinerary.id,
        seasonIds,
        "season_id",
        transaction
      );
    }
    if (travel_by_interest_ids !== undefined) {
      const tbiIds = Array.isArray(travel_by_interest_ids)
        ? travel_by_interest_ids.map(Number)
        : parseJSONSafe(travel_by_interest_ids);
      await syncAssociationIsActive(
        ItineraryTravelByInterest,
        itinerary.id,
        tbiIds,
        "travel_by_interest_id",
        transaction
      );
    }
    if (type_of_holiday_ids !== undefined) {
      const tohIds = Array.isArray(type_of_holiday_ids)
        ? type_of_holiday_ids.map(Number)
        : parseJSONSafe(type_of_holiday_ids);
      await syncAssociationIsActive(
        ItineraryTypeOfHoliday,
        itinerary.id,
        tohIds,
        "type_of_holiday_id",
        transaction
      );
    }

    await transaction.commit();

    res.status(200).json({
      success: true,
      message: "Itinerary updated successfully",
      data: itinerary,
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
});

// Delete an Itinerary; expects ?id= in query. This should also remove associated photo gallery and itinerary days.
exports.deleteItinerary = asyncHandler(async (req, res, next) => {
  const transaction = await db.sequelize.transaction();
  try {
    const { id } = req.query;
    if (!id) {
      throw new ErrorHandler("ID query parameter is required", 400);
    }

    const itinerary = await db.Itinerary.findByPk(id, {
      include: [
        { model: db.ItineraryPhotoGallery, as: "photoGallery" },
        { model: db.ItineraryDays, as: "days" },
      ],
    });

    if (!itinerary) {
      throw new ErrorHandler("Itinerary not found", 404);
    }

    const folder = req.uploadFolder || "itineraries";

    // Function to delete a file safely
    const deleteFile = async (filePath) => {
      try {
        await fs.promises.access(filePath, fs.constants.F_OK);
        await fs.promises.unlink(filePath);
      } catch (err) {
        console.log(`Error deleting file ${filePath}:`, err);
      }
    };

    // Delete banner image if exists
    if (itinerary.banner_image) {
      const bannerName = path.basename(itinerary.banner_image);
      const bannerPath = path.join(
        __dirname,
        "..",
        "uploads",
        folder,
        bannerName
      );
      await deleteFile(bannerPath);
    }

    // Delete card image if exists
    if (itinerary.card_image) {
      const cardName = path.basename(itinerary.card_image);
      const cardPath = path.join(__dirname, "..", "uploads", folder, cardName);
      await deleteFile(cardPath);
    }

    // Delete gallery images
    if (itinerary.photoGallery && itinerary.photoGallery.length > 0) {
      for (const gallery of itinerary.photoGallery) {
        if (gallery.image) {
          const galleryName = path.basename(gallery.image);
          const galleryPath = path.join(
            __dirname,
            "..",
            "uploads",
            folder,
            galleryName
          );
          await deleteFile(galleryPath);
        }
      }
    }

    // Delete associated records in the correct order
    const modelsToDelete = [
      "ItineraryPhotoGallery",
      "ItineraryDays",
      "ItineraryDestination",
      "ItineraryHotel",
      "ItinerarySeason",
      "ItineraryTravelByInterest",
      "ItineraryTypeOfHoliday",
    ];

    for (const modelName of modelsToDelete) {
      await db[modelName].destroy({
        where: { itinerary_id: itinerary.id },
        transaction,
      });
    }

    // Delete the main itinerary
    await itinerary.destroy({ transaction });

    // Commit transaction
    await transaction.commit();

    res.status(200).json({
      success: true,
      message: "Itinerary deleted successfully",
    });
  } catch (error) {
    // Rollback transaction in case of failure
    await transaction.rollback();
    next(error);
  }
});

exports.getItineraryByTrvelByInterest = asyncHandler(async (req, res, next) => {
  const { slug } = req.query;

  // Find the TravelByInterest record and include its related itineraries,
  // filtering the join table by isActive
  let itinerariesByTravelByInterest = await TravelByInterest.findOne({
    where: { slug },
    include: [
      {
        model: Itinerary,
        as: "itineraries",
        through: {
          where: { isActive: true },
          // Optionally, exclude join table attributes:
          attributes: [],
        },
      },
    ],
  });

  if (!itinerariesByTravelByInterest) {
    return next(new ErrorHandler("Travel By Interest not found", 404));
  }

  itinerariesByTravelByInterest.dataValues.itineraries = itinerariesByTravelByInterest.dataValues.itineraries.filter(i=>i.isActive==true)

  res.status(200).json({
    success: true,
    data: itinerariesByTravelByInterest ,
  });
});

exports.getItineraryByDestination = asyncHandler(async (req, res, next) => {
  const { slug } = req.query;

  // Find the TravelByInterest record and include its related itineraries,
  // filtering the join table by isActive
  let itinerariesByDestination = await Destination.findOne({
    where: { slug },
    include: [
      {
        model: Itinerary,
        as: "itineraries",
        through: {
          where: { isActive: true },
          // Optionally, exclude join table attributes:
          attributes: [],
        },
      },
    ],
  });

  if (!itinerariesByDestination) {
    return next(new ErrorHandler("Travel By Interest not found", 404));
  }

  itinerariesByDestination.dataValues.itineraries = itinerariesByDestination.dataValues.itineraries.filter(i=>i.isActive==true)
  
  res.status(200).json({
    success: true,
    data: itinerariesByDestination ,
  });
});

// Assuming you have imported the necessary models and middleware
exports.getItinerariesByAllFilters = asyncHandler(async (req, res, next) => {
  const {
    season: seasonSlug,
    holiday: holidaySlug,
    destination: destinationSlug,
  } = req.query;

  // If no slugs are provided, return all itineraries.
  if (!seasonSlug && !holidaySlug && !destinationSlug) {
    const itineraries = await Itinerary.findAll({
      where:{isActive:true}
    });
    return res.status(200).json({
      success: true,
      data: itineraries,
    });
  }

  // Build the include array based on provided slugs.
  const include = [];

  if (seasonSlug) {
    include.push({
      model: Season,
      as: "seasons",
      where: { slug: seasonSlug },
      through: { where: { isActive: true }, attributes: [] },
    });
  }

  if (holidaySlug) {
    include.push({
      model: TypeOfHoliday,
      as: "typeOfHolidays",
      where: { slug: holidaySlug },
      through: { where: { isActive: true }, attributes: [] },
    });
  }

  if (destinationSlug) {
    include.push({
      model: Destination,
      as: "destinations",
      where: { slug: destinationSlug },
      through: { where: { isActive: true }, attributes: [] },
    });
  }

  const itineraries = await Itinerary.findAll({ include });

  res.status(200).json({
    success: true,
    data: itineraries,
  });
});

exports.getClassicJourneys = asyncHandler(async (req, res, next) => {
  const classicJourneys = await Itinerary.findAll({
    where: { classic_journeys: true, isActive: true },
  });

  res.status(200).json({
    success: true,
    data: classicJourneys,
  });
});

exports.getExclusiveExperience = asyncHandler(async (req, res, next) => {
  const classicJourneys = await Itinerary.findAll({
    where: { exclusive_experience: true },
  });

  res.status(200).json({
    success: true,
    data: classicJourneys,
  });
});

exports.activeInactiveItinerary = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const { isActive } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  const itinerary = await Itinerary.findByPk(id);
  if (!itinerary) {
    return next(new ErrorHandler("Itinerary not found", 400));
  }
  itinerary.isActive = isActive == true ? true : false;

  await itinerary.save();

  res.status(200).json({
    success: true,
    message: `Itinerary ${
      itinerary.isActive ? "Enabled" : "Disabled"
    } successfully`,
  });
});
