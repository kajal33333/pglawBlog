const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItineraryDestination = sequelize.define(
  "itinerary_destinations",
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
    destination_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "destinations",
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

module.exports = ItineraryDestination;
