
const db = require("../models");
const Media = require("../models/media");
const Tag = require("../models/Tag");
const asyncHandler = require("../middleware/asyncHandler");

// Get dashboard counts
exports.getDashboardCounts = asyncHandler(async (req, res, next) => {
  const [
    postsCount,
    categoriesCount,
    tagsCount,
    authorsCount,
    mediaCount,
    usersCount,
  ] = await Promise.all([
    db.Post.count(),
    db.Category.count(),
    Tag.count(),
    db.Author.count(),
    Media.count(),
    db.User.count(),
  ]);

  const apiData = [
    {
      id: 1,
      type: "posts",
      label: "Posts",
      value: postsCount,
      route: "/admin/posts",
    },
    {
      id: 2,
      type: "categories",
      label: "Categories",
      value: categoriesCount,
      route: "/admin/categories",
    },
    {
      id: 3,
      type: "tags",
      label: "Tags",
      value: tagsCount,
      route: "/admin/tags",
    },
    {
      id: 4,
      type: "Authors",
      label: "Authors",
      value: authorsCount,
      route: "/admin/authors",
    },
    {
      id: 5,
      type: "Media",
      label: "Media",
      value: mediaCount,
      route: "/admin/media",
    },
    {
      id: 6,
      type: "users",
      label: "Users",
      value: usersCount,
      route: "/admin/users",
    },
  ];

  res.status(200).json({
    success: true,
    data: apiData,
  });
});
