const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ItineraryTypeOfHoliday = sequelize.define(
  "itinerary_typeOfHolidays",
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
    type_of_holiday_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "type_of_holidays",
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

module.exports = ItineraryTypeOfHoliday;
