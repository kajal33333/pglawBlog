const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItineraryHotel = sequelize.define(
  "itinerary_hotels",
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
    hotel_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "hotels",
        key: "id",
      },
    },
    isActive  : {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = ItineraryHotel;
