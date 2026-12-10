const path = require("path");
const fs = require("fs");
const { Op, Sequelize } = require("sequelize");
const db = require("../models");
const TypeOfHoliday = db.TypeOfHoliday;
const ItineraryTypeOfHoliday = db.ItineraryTypeOfHoliday;
const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");

// Create a new Type of Holiday
exports.createTypeOfHoliday = asyncHandler(async (req, res, next) => {
  const { name, description, parent_type_of_holiday } = req.body;
  const folder = req.uploadFolder || "type_of_holiday";

  // Process file upload (if provided)
  const image = req.files?.image
    ? `${folder}/${req.files.image[0].filename}`
    : null;

  // Duplicate check for name and slug within TypeOfHoliday table
  const duplicateName = await TypeOfHoliday.findOne({ where: { name } });
  if (duplicateName) {
    return next(new ErrorHandler("Name already exists", 400));
  }
  

  const typeOfHoliday = await TypeOfHoliday.create({
    name,
   
    description,
    image,
    parent_type_of_holiday: parent_type_of_holiday || null,
  });

  res.status(200).json({
    success: true,
    message: "Type of Holiday created successfully",
    data: typeOfHoliday,
  });
});

// Get Type of Holidays (if id provided returns single; otherwise paginated list)
exports.getTypeOfHolidays = asyncHandler(async (req, res, next) => {
  const { id, page = 1, limit = 10, getAll = false, q } = req.query;

  // Fetch by specific id if provided
  if (id) {
    const typeOfHoliday = await TypeOfHoliday.findByPk(id);
    if (!typeOfHoliday) {
      return next(new ErrorHandler("Type of Holiday not found", 400));
    }
    return res.status(200).json({
      success: true,
      data: typeOfHoliday,
    });
  }

  // If a search query is provided, perform a case-insensitive search on name and description
  if (q) {
    const typeOfHolidays = await TypeOfHoliday.findAll({
      where: Sequelize.where(
        Sequelize.fn("LOWER", Sequelize.col("name")),
        "LIKE",
        `%${q.toLowerCase()}%`
      ),
      order: [["createdAt", "DESC"]],
    });
  
    return res.status(200).json({
      success: true,
      data: typeOfHolidays,
    });
  }
  

  // If getAll is true, return all records
  if (getAll) {
    const typeOfHolidays = await TypeOfHoliday.findAll();
    return res.status(200).json({
      success: true,
      data: typeOfHolidays,
    });
  }

  // Default: return paginated results
  const offset = (page - 1) * limit;
  const { count, rows: typeOfHolidays } = await TypeOfHoliday.findAndCountAll({
    limit: parseInt(limit),
    offset: offset,
    order: [["createdAt", "DESC"]],
  });
  const totalPages = Math.ceil(count / limit);
  return res.status(200).json({
    success: true,
    data: typeOfHolidays,
    pagination: {
      currentPage: parseInt(page),
      totalPages: totalPages,
      totalItems: count,
      limit: parseInt(limit),
    },
  });
});


// Update a Type of Holiday; expects id in req.query
exports.updateTypeOfHoliday = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  const { name, description, parent_type_of_holiday } = req.body;

  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }

  let typeOfHoliday = await TypeOfHoliday.findByPk(id);
  if (!typeOfHoliday) {
    return next(new ErrorHandler("Type of Holiday not found", 400));
  }

  // Duplicate check for name (excluding the current record)
  const duplicateName = await TypeOfHoliday.findOne({
    where: { name, id: { [Op.ne]: id } },
  });
  if (duplicateName) {
    return next(new ErrorHandler("Name already exists", 400));
  }

  // Duplicate check for slug (excluding the current record)
  

  const folder = req.uploadFolder || "type_of_holiday";

  // Update image if a new one is uploaded
  if (req.files?.image) {
    if (typeOfHoliday.image) {
      const oldImageName = typeOfHoliday.image.split("/")[1]; // assuming "type_of_holiday/filename"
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
    typeOfHoliday.image = `${folder}/${req.files.image[0].filename}`;
  }

  // Update other fields
  typeOfHoliday.name = name;
 
  typeOfHoliday.description = description;
  typeOfHoliday.parent_type_of_holiday =
    parent_type_of_holiday || typeOfHoliday.parent_type_of_holiday;

  await typeOfHoliday.save();

  res.status(200).json({
    success: true,
    message: "Type of Holiday updated successfully",
    data: typeOfHoliday,
  });
});

// Delete a Type of Holiday; expects id in req.query
exports.deleteTypeOfHoliday = asyncHandler(async (req, res, next) => {
  const { id } = req.query;
  if (!id) {
    return next(new ErrorHandler("ID query parameter is required", 400));
  }
  const typeOfHoliday = await TypeOfHoliday.findByPk(id);
  if (!typeOfHoliday) {
    return next(new ErrorHandler("Type of Holiday not found", 400));
  }

  const linkedItinerary = await ItineraryTypeOfHoliday.findOne({
    where: {
      type_of_holiday_id: id,
      isActive: true, // only consider active connections
    },
  });
  if (linkedItinerary) {
    return next(
      new ErrorHandler(
        "Cannot delete Holiday as it is linked with one or more active itineraries.",
        400
      )
    );
  }

  const folder = req.uploadFolder || "type_of_holiday";

  // Delete image if exists
  if (typeOfHoliday.image) {
    const imageName = typeOfHoliday.image.split("/")[1];
    const imagePath = path.join(__dirname, "..", "uploads", folder, imageName);
    try {
      if (fs.existsSync(imagePath)) {
        await fs.promises.unlink(imagePath);
      }
    } catch (err) {
      console.error("Error deleting image:", err);
    }
  }

  await typeOfHoliday.destroy();

  res.status(200).json({
    success: true,
    message: "Type of Holiday deleted successfully",
  });
});
