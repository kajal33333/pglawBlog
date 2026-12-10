// const path = require("path");
// const fs = require("fs");

// const db = require("../models");
// const Author = db.Author;

// const asyncHandler = require("../middleware/asyncHandler");
// const ErrorHandler = require("../utils/errorHandler");
// const { Op } = require("sequelize");

// // =====================================================
// // CREATE AUTHOR
// // POST /api/v1/authors
// // =====================================================

// exports.createAuthor = asyncHandler(async (req, res, next) => {
//   const {
//     name,
//     slug,
//     designation,
//     bio,
//     email,
//     instagram,
//     facebook,
//     linkedin,
//     status,
//   } = req.body;

//   const folder = req.uploadFolder || "authors";

//   // Required fields
//   if (!name || !name.trim()) {
//     return next(
//       new ErrorHandler("Author name is required", 400)
//     );
//   }

//   if (!slug || !slug.trim()) {
//     return next(
//       new ErrorHandler("Slug is required", 400)
//     );
//   }

//   // Duplicate name
//   const duplicateName = await Author.findOne({
//     where: {
//       name: name.trim(),
//     },
//   });

//   if (duplicateName) {
//     return next(
//       new ErrorHandler("Author name already exists", 400)
//     );
//   }

//   // Duplicate slug
//   const duplicateSlug = await Author.findOne({
//     where: {
//       slug: slug.trim(),
//     },
//   });

//   if (duplicateSlug) {
//     return next(
//       new ErrorHandler("Author slug already exists", 400)
//     );
//   }

//   // Profile image
//   const profile_image = req.files?.profile_image
//     ? `${folder}/${req.files.profile_image[0].filename}`
//     : null;

//   // Create Author
//   const author = await Author.create({
//     name: name.trim(),
//     slug: slug.trim(),
//     designation: designation || null,
//     bio: bio || null,
//     email: email || null,
//     instagram: instagram || null,
//     facebook: facebook || null,
//     linkedin: linkedin || null,
//     status: status || "Active",
//     profile_image,
//   });

//   res.status(201).json({
//     success: true,
//     message: "Author created successfully",
//     data: author,
//   });
// });

// // =====================================================
// // GET AUTHORS
// // GET /api/v1/authors
// // =====================================================

// exports.getAuthors = asyncHandler(async (req, res, next) => {
//   const {
//     id,
//     page = 1,
//     limit = 10,
//     getAll = false,
//     q,
//     status,
//   } = req.query;

//   // Get single author
//   if (id) {
//     const author = await Author.findByPk(id);

//     if (!author) {
//       return next(
//         new ErrorHandler("Author not found", 404)
//       );
//     }

//     return res.status(200).json({
//       success: true,
//       data: author,
//     });
//   }

//   const where = {};

//   // Search
//   if (q) {
//     where[Op.or] = [
//       {
//         name: {
//           [Op.like]: `%${q}%`,
//         },
//       },
//       {
//         slug: {
//           [Op.like]: `%${q}%`,
//         },
//       },
//       {
//         email: {
//           [Op.like]: `%${q}%`,
//         },
//       },
//       {
//         designation: {
//           [Op.like]: `%${q}%`,
//         },
//       },
//     ];
//   }

//   // Status filter
//   if (status) {
//     where.status = status;
//   }

//   // Get all
//   if (getAll === "true" || getAll === true) {
//     const authors = await Author.findAll({
//       where,
//       order: [["createdAt", "DESC"]],
//     });

//     return res.status(200).json({
//       success: true,
//       data: authors,
//     });
//   }

//   // Pagination
//   const pageNumber = parseInt(page, 10) || 1;
//   const limitNumber = parseInt(limit, 10) || 10;

//   const offset = (pageNumber - 1) * limitNumber;

//   const {
//     count,
//     rows: authors,
//   } = await Author.findAndCountAll({
//     where,
//     limit: limitNumber,
//     offset,
//     order: [["createdAt", "DESC"]],
//   });

//   const totalPages = Math.ceil(
//     count / limitNumber
//   );

//   res.status(200).json({
//     success: true,
//     data: authors,
//     pagination: {
//       currentPage: pageNumber,
//       totalPages,
//       totalItems: count,
//       limit: limitNumber,
//     },
//   });
// });

// // =====================================================
// // UPDATE AUTHOR
// // PUT /api/v1/authors?id=1
// // =====================================================

// exports.updateAuthor = asyncHandler(async (req, res, next) => {
//   const { id } = req.query;

//   const {
//     name,
//     slug,
//     designation,
//     bio,
//     email,
//     instagram,
//     facebook,
//     linkedin,
//     status,
//   } = req.body;

//   if (!id) {
//     return next(
//       new ErrorHandler(
//         "ID query parameter is required",
//         400
//       )
//     );
//   }

//   if (!name || !name.trim()) {
//     return next(
//       new ErrorHandler("Author name is required", 400)
//     );
//   }

//   if (!slug || !slug.trim()) {
//     return next(
//       new ErrorHandler("Slug is required", 400)
//     );
//   }

//   // Find author
//   const author = await Author.findByPk(id);

//   if (!author) {
//     return next(
//       new ErrorHandler("Author not found", 404)
//     );
//   }

//   // Duplicate name
//   const duplicateName = await Author.findOne({
//     where: {
//       name: name.trim(),
//       id: {
//         [Op.ne]: id,
//       },
//     },
//   });

//   if (duplicateName) {
//     return next(
//       new ErrorHandler("Author name already exists", 400)
//     );
//   }

//   // Duplicate slug
//   const duplicateSlug = await Author.findOne({
//     where: {
//       slug: slug.trim(),
//       id: {
//         [Op.ne]: id,
//       },
//     },
//   });

//   if (duplicateSlug) {
//     return next(
//       new ErrorHandler("Author slug already exists", 400)
//     );
//   }

//   const folder = req.uploadFolder || "authors";

//   // New profile image
//   if (req.files?.profile_image) {
//     // Delete old image
//     if (author.profile_image) {
//       const oldImageName =
//         author.profile_image.split("/").pop();

//       const oldImagePath = path.join(
//         __dirname,
//         "..",
//         "uploads",
//         folder,
//         oldImageName
//       );

//       try {
//         if (fs.existsSync(oldImagePath)) {
//           await fs.promises.unlink(oldImagePath);
//         }
//       } catch (error) {
//         console.error(
//           "Error deleting old author image:",
//           error
//         );
//       }
//     }

//     author.profile_image =
//       `${folder}/${req.files.profile_image[0].filename}`;
//   }

//   // Update fields
//   author.name = name.trim();
//   author.slug = slug.trim();
//   author.designation = designation || null;
//   author.bio = bio || null;
//   author.email = email || null;
//   author.instagram = instagram || null;
//   author.facebook = facebook || null;
//   author.linkedin = linkedin || null;
//   author.status = status || "Active";

//   await author.save();

//   res.status(200).json({
//     success: true,
//     message: "Author updated successfully",
//     data: author,
//   });
// });

// // =====================================================
// // DELETE AUTHOR
// // DELETE /api/v1/authors?id=1
// // =====================================================

// exports.deleteAuthor = asyncHandler(async (req, res, next) => {
//   const { id } = req.query;

//   if (!id) {
//     return next(
//       new ErrorHandler(
//         "ID query parameter is required",
//         400
//       )
//     );
//   }

//   const author = await Author.findByPk(id);

//   if (!author) {
//     return next(
//       new ErrorHandler("Author not found", 404)
//     );
//   }

//   // Delete profile image
//   if (author.profile_image) {
//     const folder =
//       req.uploadFolder || "authors";

//     const imageName =
//       author.profile_image.split("/").pop();

//     const imagePath = path.join(
//       __dirname,
//       "..",
//       "uploads",
//       folder,
//       imageName
//     );

//     try {
//       if (fs.existsSync(imagePath)) {
//         await fs.promises.unlink(imagePath);
//       }
//     } catch (error) {
//       console.error(
//         "Error deleting author image:",
//         error
//       );
//     }
//   }

//   await author.destroy();

//   res.status(200).json({
//     success: true,
//     message: "Author deleted successfully",
//   });
// });

const path = require("path");
const fs = require("fs");

const db = require("../models");
const Author = db.Author;

const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");
const { Op } = require("sequelize");

// =====================================================
// CREATE AUTHOR
// POST /api/v1/authors
// =====================================================

exports.createAuthor = asyncHandler(async (req, res, next) => {
  const {
    name,
    slug,
    first_name,
    last_name,
    designation,
    bio,
    email,
    user_url,
    instagram,
    facebook,
    linkedin,
    status,
  } = req.body;

  const folder = req.uploadFolder || "authors";

  if (!name || !name.trim()) {
    return next(new ErrorHandler("Author name is required", 400));
  }

  if (!slug || !slug.trim()) {
    return next(new ErrorHandler("Slug is required", 400));
  }

  // Duplicate name check
  const duplicateName = await Author.findOne({
    where: {
      name: name.trim(),
    },
  });

  if (duplicateName) {
    return next(new ErrorHandler("Author name already exists", 400));
  }

  // Duplicate slug check
  const duplicateSlug = await Author.findOne({
    where: {
      slug: slug.trim(),
    },
  });

  if (duplicateSlug) {
    return next(new ErrorHandler("Author slug already exists", 400));
  }

  // Profile image upload
  const profile_image = req.files?.profile_image
    ? `${folder}/${req.files.profile_image[0].filename}`
    : null;

  const author = await Author.create({
    name: name.trim(),
    slug: slug.trim(),

    first_name: first_name?.trim() || null,
    last_name: last_name?.trim() || null,

    designation: designation || null,
    bio: bio || null,
    email: email || null,
    user_url: user_url || null,

    instagram: instagram || null,
    facebook: facebook || null,
    linkedin: linkedin || null,

    status: status || "Active",
    profile_image,
  });

  res.status(201).json({
    success: true,
    message: "Author created successfully",
    data: author,
  });
});

// =====================================================
// GET AUTHORS
// GET /api/v1/authors
// GET /api/v1/authors?id=2
// =====================================================

exports.getAuthors = asyncHandler(async (req, res, next) => {
  const {
    id,
    page = 1,
    limit = 10,
    getAll = false,
    q,
    status,
  } = req.query;

  // Get single author
  if (id) {
    const author = await Author.findByPk(id);

    if (!author) {
      return next(new ErrorHandler("Author not found", 404));
    }

    return res.status(200).json({
      success: true,
      data: author,
    });
  }

  const where = {};

  // Search by name, slug, email, designation and names
  if (q) {
    where[Op.or] = [
      { name: { [Op.like]: `%${q}%` } },
      { first_name: { [Op.like]: `%${q}%` } },
      { last_name: { [Op.like]: `%${q}%` } },
      { slug: { [Op.like]: `%${q}%` } },
      { email: { [Op.like]: `%${q}%` } },
      { designation: { [Op.like]: `%${q}%` } },
    ];
  }

  // Status filter
  if (status) {
    where.status = status;
  }

  // Get all authors
  if (getAll === "true" || getAll === true) {
    const authors = await Author.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: authors,
    });
  }

  // Pagination
  const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
  const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);
  const offset = (pageNumber - 1) * limitNumber;

  const { count, rows: authors } = await Author.findAndCountAll({
    where,
    limit: limitNumber,
    offset,
    order: [["createdAt", "DESC"]],
  });

  res.status(200).json({
    success: true,
    data: authors,
    pagination: {
      currentPage: pageNumber,
      totalPages: Math.ceil(count / limitNumber),
      totalItems: count,
      limit: limitNumber,
    },
  });
});

// =====================================================
// UPDATE AUTHOR
// PUT /api/v1/authors?id=2
// =====================================================

exports.updateAuthor = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  const {
    name,
    slug,
    first_name,
    last_name,
    designation,
    bio,
    email,
    user_url,
    instagram,
    facebook,
    linkedin,
    status,
  } = req.body;

  if (!id) {
    return next(
      new ErrorHandler("ID query parameter is required", 400)
    );
  }

  if (!name || !name.trim()) {
    return next(new ErrorHandler("Author name is required", 400));
  }

  if (!slug || !slug.trim()) {
    return next(new ErrorHandler("Slug is required", 400));
  }

  const author = await Author.findByPk(id);

  if (!author) {
    return next(new ErrorHandler("Author not found", 404));
  }

  // Duplicate name check
  const duplicateName = await Author.findOne({
    where: {
      name: name.trim(),
      id: { [Op.ne]: id },
    },
  });

  if (duplicateName) {
    return next(new ErrorHandler("Author name already exists", 400));
  }

  // Duplicate slug check
  const duplicateSlug = await Author.findOne({
    where: {
      slug: slug.trim(),
      id: { [Op.ne]: id },
    },
  });

  if (duplicateSlug) {
    return next(new ErrorHandler("Author slug already exists", 400));
  }

  const folder = req.uploadFolder || "authors";

  // Update profile image only when a new file is uploaded
  if (req.files?.profile_image?.[0]) {
    if (author.profile_image) {
      const oldImageName = author.profile_image.split("/").pop();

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
      } catch (error) {
        console.error("Error deleting old author image:", error);
      }
    }

    author.profile_image =
      `${folder}/${req.files.profile_image[0].filename}`;
  }

  // Update author fields
  author.name = name.trim();
  author.slug = slug.trim();

  author.first_name = first_name?.trim() || null;
  author.last_name = last_name?.trim() || null;

  author.designation = designation || null;
  author.bio = bio || null;
  author.email = email || null;
  author.user_url = user_url || null;

  author.instagram = instagram || null;
  author.facebook = facebook || null;
  author.linkedin = linkedin || null;

  author.status = status || "Active";

  await author.save();

  res.status(200).json({
    success: true,
    message: "Author updated successfully",
    data: author,
  });
});

// =====================================================
// DELETE AUTHOR
// DELETE /api/v1/authors?id=2
// =====================================================

exports.deleteAuthor = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(
      new ErrorHandler("ID query parameter is required", 400)
    );
  }

  const author = await Author.findByPk(id);

  if (!author) {
    return next(new ErrorHandler("Author not found", 404));
  }

  // Delete profile image
  if (author.profile_image) {
    const folder = req.uploadFolder || "authors";
    const imageName = author.profile_image.split("/").pop();

    const imagePath = path.join(
      __dirname,
      "..",
      "uploads",
      folder,
      imageName
    );

    try {
      if (fs.existsSync(imagePath)) {
        await fs.promises.unlink(imagePath);
      }
    } catch (error) {
      console.error("Error deleting author image:", error);
    }
  }

  await author.destroy();

  res.status(200).json({
    success: true,
    message: "Author deleted successfully",
  });
});
