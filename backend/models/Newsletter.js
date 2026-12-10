
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Newsletter = sequelize.define(
    'Newsletter',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },

      firstName: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      lastName: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },

      email: {
        type: DataTypes.STRING(254),
        allowNull: false,
        validate: {
          isEmail: true,
        },
      },

      subscribe: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },

      consent: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
    },
    {
      tableName: 'newsletters',
      timestamps: true,
      indexes: [
        {
          fields: ['email'],
        },
      ],
    }
  );

module.exports = Newsletter;