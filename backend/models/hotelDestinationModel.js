const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const HotelDestination = sequelize.define(
  "hotel_destination",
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
    destination_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "destinations", // References the Destination model
        key: "id",
      },
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = HotelDestination;
