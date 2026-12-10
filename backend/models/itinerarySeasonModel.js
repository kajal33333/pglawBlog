const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItinerarySeason = sequelize.define(
  "itinerary_seasons",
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
    season_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "seasons",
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

module.exports = ItinerarySeason;
