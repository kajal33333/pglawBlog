const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItineraryAddon = sequelize.define(
  "itinerary_addons",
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
    addon_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "immersive_addons",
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

module.exports = ItineraryAddon;
