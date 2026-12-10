const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const HotelPhotoGallery = sequelize.define(
  "hotel_photo_galleries",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    hotel_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "hotels", // References the Hotel model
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

module.exports = HotelPhotoGallery;
