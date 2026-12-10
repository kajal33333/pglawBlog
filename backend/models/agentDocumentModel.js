const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const AgentDocument = sequelize.define(
  "agent_documents",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    file: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    // Stores the file extension (.pdf, .docx, etc.)
    file_type: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    timestamps: true,
    paranoid: true,
  }
);

module.exports = AgentDocument;
