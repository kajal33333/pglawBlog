const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Hotel = sequelize.define(
  "hotels",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    parent_hotel: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "hotels", // self-referential association
        key: "id",
      },
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: true,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    banner_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    hotel_destination:{
      type:DataTypes.INTEGER,
      allowNull:true,
      references:{
        model:"destinations",
        key:"id"
      }
    },
    hotel_city: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    card_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    card_description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    meta_title:{
      type:DataTypes.STRING,
      allowNull:true
    },
    meta_description:{
      type:DataTypes.STRING,
      allowNull:true
    },
    meta_keyword:{
      type:DataTypes.STRING,
      allowNull:true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: true,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = Hotel;
