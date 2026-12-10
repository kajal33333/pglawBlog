
// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/db");

// const TravelByInterest = sequelize.define(
//   "TravelByInterest",
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//     },
//     name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     slug: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     card_image: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     card_description: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },
//     show_on_home_page: {
//       type: DataTypes.BOOLEAN,
//       defaultValue: false,
//     },
//   },
//   {
//     tableName: "travel_by_interests",
//     timestamps: false,
//     freezeTableName: true,
//   }
// );

// module.exports = TravelByInterest;


const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TravelByInterest = sequelize.define(
  "TravelByInterest",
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
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    card_description: {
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

    parent_travel_by_interest: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },

    show_on_home_page: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    full_section: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },

    wildlife_tour: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
  },
  {
    tableName: "travel_by_interests",
    timestamps: false,
    freezeTableName: true,
  }
);

module.exports = TravelByInterest;
