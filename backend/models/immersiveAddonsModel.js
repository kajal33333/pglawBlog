const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const ImmersiveAddons = sequelize.define(
  "immersive_addons",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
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
    addon_destination:{
      type:DataTypes.INTEGER,
      allowNull:true,
      references:{
        model:"destinations",
        key:"id"
      }
    },
    addon_city: {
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
    }
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = ImmersiveAddons;
