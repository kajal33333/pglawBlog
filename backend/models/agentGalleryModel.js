const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const AgentGallery = sequelize.define(
  "agent_photo_galleries",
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
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = AgentGallery;
