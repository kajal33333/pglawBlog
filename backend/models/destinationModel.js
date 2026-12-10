const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Destination = sequelize.define(
  "destinations",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    parent_destination: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "destinations", // self-referential association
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
    card_image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    beyond_india: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: false,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = Destination;
