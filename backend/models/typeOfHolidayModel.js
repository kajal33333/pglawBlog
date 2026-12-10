const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TypeOfHoliday = sequelize.define(
  "type_of_holidays",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    parent_type_of_holiday: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "type_of_holidays", // self-referential association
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
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = TypeOfHoliday;
