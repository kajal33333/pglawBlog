const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItineraryTravelByInterest = sequelize.define(
  "itinerary_interests",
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
      onDelete: "CASCADE",
    },
    travel_by_interest_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "travel_by_interests",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = ItineraryTravelByInterest;
