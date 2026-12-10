
const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Post = sequelize.define(
  "posts",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    excerpt: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    content: {
      type: DataTypes.TEXT("long"),
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("draft", "published", "scheduled"),
      allowNull: false,
      defaultValue: "draft",
    },

    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    authorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    featuredImage: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    seoTitle: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    seoDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    canonicalUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    robots: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    focusKeyword: {
      type: DataTypes.STRING,
      allowNull: true,
    },

    secondaryKeywords: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    publishedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = Post;
