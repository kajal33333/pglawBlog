const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Customize_Itinerary = sequelize.define(
  "customize_itineraries",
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
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    countryCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cityCode: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phoneNumber: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    adults: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
    },
    children: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    hotelRoom: {
      type: DataTypes.ENUM("single-bed", "double-bed", "triple-bed"),
      allowNull: false,
      defaultValue: "single-bed",
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    itineraryDetails: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    arrivalDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    departureDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    mustSeeDestinations: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    activities: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    accommodationPreference: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    preferredTransportation: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = Customize_Itinerary;