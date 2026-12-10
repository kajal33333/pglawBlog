const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Itinerary = sequelize.define(
  "itineraries",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    full_section: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    classic_journeys: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    exclusive_experience: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    best_of_indian_wildlife: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    experience: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    require_login: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
    card_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    banner_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    card_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    trip_highlight: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    difficulty_level: {
      type: DataTypes.ENUM("Low", "Medium", "High"),
      allowNull: true,
    },
    meta_title: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    meta_description: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    meta_keyword: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

// Define Associations
Itinerary.associate = (models) => {
  Itinerary.hasMany(models.itinerary_Interests, {
    foreignKey: "itinerary_id",
    as: "itineraryInterests",
  });

  Itinerary.belongsToMany(models.travel_by_interests, {
    through: models.itinerary_Interests,
    foreignKey: "itinerary_id",
    otherKey: "travel_by_interest_id",
    as: "travelByInterests",
  });
};

module.exports = Itinerary;
