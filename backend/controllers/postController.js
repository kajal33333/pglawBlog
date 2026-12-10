


const path = require("path");
const fs = require("fs");
const { Op, QueryTypes } = require("sequelize");
const db = require("../models");

const Post = db.Post;
const Tag = db.Tag;

const asyncHandler = require("../middleware/asyncHandler");
const ErrorHandler = require("../utils/errorHandler");

// =====================================================
// PARSE TAG IDS
// Supports JSON string from FormData and normal arrays
// =====================================================
const parseTagIds = (tags) => {
  if (tags === undefined) return null;

  let parsedTags = tags;

  if (typeof tags === "string") {
    try {
      parsedTags = JSON.parse(tags);
    } catch (error) {
      throw new ErrorHandler("Invalid tags format", 400);
    }
  }

  if (!Array.isArray(parsedTags)) {
    throw new ErrorHandler("Tags must be an array", 400);
  }

  const tagIds = parsedTags.map((id) => {
    const parsedId = Number(id);

    if (!Number.isInteger(parsedId) || parsedId <= 0) {
      throw new ErrorHandler("Invalid tag ID", 400);
    }

    return parsedId;
  });

  return [...new Set(tagIds)];
};

// =====================================================
// VALIDATE TAG IDS
// =====================================================
const validateTagIds = async (tagIds) => {
  if (!tagIds || tagIds.length === 0) return;

  const foundTags = await Tag.count({
    where: {
      id: {
        [Op.in]: tagIds,
      },
    },
  });

  if (foundTags !== tagIds.length) {
    throw new ErrorHandler(
      "One or more selected tags are invalid",
      400
    );
  }
};

// =====================================================
// ATTACH MULTIPLE WORDPRESS CATEGORIES TO POSTS
// No new table required
// =====================================================
// =====================================================
// ATTACH CATEGORIES TO POSTS
// (WordPress tables nahi use hoti, sirf post.category use hota hai)
// =====================================================
const attachWordPressCategories = async (posts) => {
  const isArray = Array.isArray(posts);
  const postList = isArray ? posts : posts ? [posts] : [];

  if (!postList.length) {
    return isArray ? [] : null;
  }

  const result = postList.map((post) => {
    const plainPost =
      typeof post.toJSON === "function" ? post.toJSON() : post;

    return {
      ...plainPost,
      categories: plainPost.category ? [plainPost.category] : [],
    };
  });

  return isArray ? result : result[0];
};

// =====================================================
// CREATE POST
// =====================================================
exports.createPost = asyncHandler(async (req, res, next) => {
  const {
    title,
    slug,
    excerpt,
    content,
    status,
    categoryId,
    authorId,
    seoTitle,
    focusKeyword,
    secondaryKeywords,
    seoDescription,
    canonicalUrl,
    publishedAt,
    tags,
  } = req.body;

  const folder = req.uploadFolder || "posts";

  const featuredImage = req.files?.image
    ? `${folder}/${req.files.image[0].filename}`
    : null;

  if (!title || !title.trim()) {
    return next(new ErrorHandler("Title is required", 400));
  }

  if (!slug || !slug.trim()) {
    return next(new ErrorHandler("Slug is required", 400));
  }

  const tagIds = parseTagIds(tags);

  await validateTagIds(tagIds);

  const duplicateTitle = await Post.findOne({
    where: {
      title: title.trim(),
    },
  });

  if (duplicateTitle) {
    return next(new ErrorHandler("Title already exists", 400));
  }

  const duplicateSlug = await Post.findOne({
    where: {
      slug: slug.trim(),
    },
  });

  if (duplicateSlug) {
    return next(new ErrorHandler("Slug already exists", 400));
  }

  const post = await Post.create({
    title: title.trim(),
    slug: slug.trim(),
    excerpt: excerpt || null,
    content: content || null,
    status: status || "draft",
    categoryId: categoryId || null,
    authorId: authorId || null,
    featuredImage,
    seoTitle: seoTitle || null,
    focusKeyword: focusKeyword || null,
    secondaryKeywords: secondaryKeywords || null,
    seoDescription: seoDescription || null,
    canonicalUrl: canonicalUrl || null,
    publishedAt: publishedAt || null,
  });

  if (tagIds !== null) {
    await post.setTags(tagIds);
  }

  const createdPost = await Post.findByPk(post.id, {
    include: [
      {
        model: Tag,
        as: "tags",
        attributes: ["id", "name", "slug"],
        through: {
          attributes: [],
        },
      },
      {
        model: db.Category,
        as: "category",
        attributes: ["id", "name", "slug"],
        required: false,
      },
      {
        model: db.Author,
        as: "author",
        required: false,
      },
    ],
  });

  return res.status(201).json({
    success: true,
    message: "Post created successfully",
    data: createdPost,
  });
});

// =====================================================
// GET POSTS WITH CATEGORY, AUTHOR AND TAGS
// =====================================================
exports.getPosts = asyncHandler(async (req, res, next) => {
  const {
    id,
    slug,
    page = 1,
    limit = 10,
    getAll = false,
    q,
  } = req.query;

  const includeOptions = [
    {
      model: db.Category,
      as: "category",
      attributes: ["id", "name", "slug"],
      required: false,
    },
    {
      model: db.Author,
      as: "author",
      required: false,
    },
    {
      model: Tag,
      as: "tags",
      attributes: ["id", "name", "slug"],
      through: {
        attributes: [],
      },
      required: false,
    },
  ];

  // -----------------------------------------
  // Get single post by ID or slug
  // -----------------------------------------
  if (id || slug) {
    const where = id ? { id } : { slug };

    const post = await Post.findOne({
      where,
      include: includeOptions,
    });

    if (!post) {
      return next(new ErrorHandler("Post not found", 404));
    }

    const postWithCategories =
      await attachWordPressCategories(post);

    return res.status(200).json({
      success: true,
      data: postWithCategories,
    });
  }

  // -----------------------------------------
  // Search posts
  // -----------------------------------------
  if (q) {
    const posts = await Post.findAll({
      where: {
        [Op.or]: [
          { title: { [Op.like]: `%${q}%` } },
          { slug: { [Op.like]: `%${q}%` } },
        ],
      },
      include: includeOptions,
      distinct: true,
      order: [["createdAt", "DESC"]],
    });

    const postsWithCategories =
      await attachWordPressCategories(posts);

    return res.status(200).json({
      success: true,
      data: postsWithCategories,
    });
  }

  // -----------------------------------------
  // Get all posts
  // -----------------------------------------
  if (getAll === "true" || getAll === true) {
    const posts = await Post.findAll({
      include: includeOptions,
      distinct: true,
      order: [["createdAt", "DESC"]],
    });

    const postsWithCategories =
      await attachWordPressCategories(posts);

    return res.status(200).json({
      success: true,
      data: postsWithCategories,
    });
  }

  // -----------------------------------------
  // Pagination
  // -----------------------------------------
  const pageNumber = Math.max(1, parseInt(page, 10) || 1);
  const limitNumber = Math.max(1, parseInt(limit, 10) || 10);
  const offset = (pageNumber - 1) * limitNumber;

  const { count, rows: posts } = await Post.findAndCountAll({
    include: includeOptions,
    distinct: true,
    limit: limitNumber,
    offset,
    order: [["createdAt", "DESC"]],
  });

  const postsWithCategories =
    await attachWordPressCategories(posts);

  return res.status(200).json({
    success: true,
    data: postsWithCategories,
    pagination: {
      currentPage: pageNumber,
      totalPages: Math.ceil(count / limitNumber),
      totalItems: count,
      limit: limitNumber,
    },
  });
});

// =====================================================
// UPDATE POST
// =====================================================
exports.updatePost = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  const {
    title,
    slug,
    excerpt,
    content,
    status,
    categoryId,
    authorId,
    seoTitle,
    focusKeyword,
    secondaryKeywords,
    seoDescription,
    canonicalUrl,
    publishedAt,
    tags,
  } = req.body;

  if (!id) {
    return next(
      new ErrorHandler("ID query parameter is required", 400)
    );
  }

  const post = await Post.findByPk(id);

  if (!post) {
    return next(new ErrorHandler("Post not found", 404));
  }

  if (!title || !title.trim()) {
    return next(new ErrorHandler("Title is required", 400));
  }

  if (!slug || !slug.trim()) {
    return next(new ErrorHandler("Slug is required", 400));
  }

  const duplicateTitle = await Post.findOne({
    where: {
      title: title.trim(),
      id: { [Op.ne]: id },
    },
  });

  if (duplicateTitle) {
    return next(new ErrorHandler("Title already exists", 400));
  }

  const duplicateSlug = await Post.findOne({
    where: {
      slug: slug.trim(),
      id: { [Op.ne]: id },
    },
  });

  if (duplicateSlug) {
    return next(new ErrorHandler("Slug already exists", 400));
  }

  // Validate tags before changing the post
  const tagIds = parseTagIds(tags);

  if (tagIds !== null) {
    await validateTagIds(tagIds);
  }

  const folder = req.uploadFolder || "posts";

  // -----------------------------------------
  // Replace featured image if new image uploaded
  // -----------------------------------------
  if (req.files?.image) {
    if (post.featuredImage) {
      const oldImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        post.featuredImage
      );

      try {
        if (fs.existsSync(oldImagePath)) {
          await fs.promises.unlink(oldImagePath);
        }
      } catch (error) {
        console.error("Error deleting old post image:", error);
      }
    }

    post.featuredImage =
      `${folder}/${req.files.image[0].filename}`;
  }

  // -----------------------------------------
  // Update post fields
  // -----------------------------------------
  post.title = title.trim();
  post.slug = slug.trim();
  post.excerpt = excerpt || null;
  post.content = content || null;
  post.status = status || "draft";
  post.categoryId = categoryId || null;
  post.authorId = authorId || null;
  post.seoTitle = seoTitle || null;
  post.focusKeyword = focusKeyword || null;
  post.secondaryKeywords = secondaryKeywords || null;
  post.seoDescription = seoDescription || null;
  post.canonicalUrl = canonicalUrl || null;
  post.publishedAt = publishedAt || null;

  await post.save();

  // -----------------------------------------
  // Update tags only when tags field is sent
  // -----------------------------------------
  if (tagIds !== null) {
    await post.setTags(tagIds);
  }

  const updatedPost = await Post.findByPk(id, {
    include: [
      {
        model: Tag,
        as: "tags",
        attributes: ["id", "name", "slug"],
        through: {
          attributes: [],
        },
      },
      {
        model: db.Category,
        as: "category",
        attributes: ["id", "name", "slug"],
        required: false,
      },
      {
        model: db.Author,
        as: "author",
        required: false,
      },
    ],
  });

  return res.status(200).json({
    success: true,
    message: "Post updated successfully",
    data: updatedPost,
  });
});

// =====================================================
// DELETE POST
// =====================================================
exports.deletePost = asyncHandler(async (req, res, next) => {
  const { id } = req.query;

  if (!id) {
    return next(
      new ErrorHandler("ID query parameter is required", 400)
    );
  }

  const post = await Post.findByPk(id);

  if (!post) {
    return next(new ErrorHandler("Post not found", 404));
  }

  // -----------------------------------------
  // Delete featured image
  // -----------------------------------------
  if (post.featuredImage) {
    const imagePath = path.join(
      __dirname,
      "..",
      "uploads",
      post.featuredImage
    );

    try {
      if (fs.existsSync(imagePath)) {
        await fs.promises.unlink(imagePath);
      }
    } catch (error) {
      console.error("Error deleting post image:", error);
    }
  }

  await post.destroy();

  return res.status(200).json({
    success: true,
    message: "Post deleted successfully",
  });
});

