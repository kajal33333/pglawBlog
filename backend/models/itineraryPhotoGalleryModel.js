const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItineraryPhotoGallery = sequelize.define(
  "itinerary_photo_galleries",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    itinerary_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "itineraries",
        key: "id",
      },
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = ItineraryPhotoGallery;
