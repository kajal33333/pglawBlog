// // const { DataTypes } = require("sequelize");
// // const sequelize = require("../config/db");

// // const TravelByInterest = sequelize.define(
// //   "travel_by_interests",
// //   {
// //     id: {
// //       type: DataTypes.INTEGER,
// //       primaryKey: true,
// //       autoIncrement: true,
// //     },
// //     parent_travel_by_interest: {
// //       type: DataTypes.INTEGER,
// //       allowNull: true,
// //       references: {
// //         model: "travel_by_interests", // references the same table
// //         key: "id",
// //       },
// //     },
// //     name: {
// //       type: DataTypes.STRING,
// //       allowNull: false,
// //     },
// //     slug: {
// //       type: DataTypes.STRING,
// //       allowNull: true,
// //       unique: true,
// //     },
// //     description: {
// //       type: DataTypes.TEXT,
// //       allowNull: true,
// //     },
// //     banner_image: {
// //       type: DataTypes.STRING,
// //       allowNull: true,
// //     },
// //     card_image: {
// //       type: DataTypes.STRING,
// //       allowNull: true,
// //     },
// //     card_description: {
// //       type: DataTypes.TEXT,
// //       allowNull: true,
// //     },
// //     show_on_home_page: {
// //       type: DataTypes.BOOLEAN,
// //       allowNull: true,
// //       defaultValue: false,
// //     },
// //     full_section: {
// //       type: DataTypes.BOOLEAN,
// //       allowNull: true,
// //       defaultValue: false,
// //     },
// //     wildlife_tour: {
// //       type: DataTypes.BOOLEAN,
// //       allowNull: true,
// //       defaultValue: false,
// //     },
// //   },
// //   {
// //     timestamps: true,
// //     paranoid: true,
// //   }
// // );

// // module.exports = TravelByInterest;

// const { DataTypes } = require("sequelize");
// const sequelize = require("../config/db");

// const Author = sequelize.define(
//   "authors",
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//     },

//     name: {
//       type: DataTypes.STRING(150),
//       allowNull: false,
//     },

//     slug: {
//       type: DataTypes.STRING(180),
//       allowNull: false,
//       unique: true,
//     },

//     designation: {
//       type: DataTypes.STRING(150),
//       allowNull: true,
//     },

//     bio: {
//       type: DataTypes.TEXT,
//       allowNull: true,
//     },

//     email: {
//       type: DataTypes.STRING(255),
//       allowNull: true,
//       validate: {
//         isEmail: true,
//       },
//     },

//     instagram: {
//       type: DataTypes.STRING(500),
//       allowNull: true,
//     },

//     facebook: {
//       type: DataTypes.STRING(500),
//       allowNull: true,
//     },

//     linkedin: {
//       type: DataTypes.STRING(500),
//       allowNull: true,
//     },

//     profile_image: {
//       type: DataTypes.STRING(500),
//       allowNull: true,
//     },

//     status: {
//       type: DataTypes.ENUM("Active", "Inactive"),
//       allowNull: false,
//       defaultValue: "Active",
//     },
//   },
//   {
//     tableName: "authors",
//     timestamps: true,
//     paranoid: true,
//   }
// );

// module.exports = Author;


const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Author = sequelize.define(
  "authors",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },

    first_name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    last_name: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },

    slug: {
      type: DataTypes.STRING(180),
      allowNull: false,
      unique: true,
    },

    designation: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },

    bio: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    email: {
      type: DataTypes.STRING(255),
      allowNull: true,
      validate: {
        isEmail: true,
      },
    },

    user_url: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    instagram: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    facebook: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    linkedin: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    profile_image: {
      type: DataTypes.STRING(500),
      allowNull: true,
    },

    status: {
      type: DataTypes.ENUM("Active", "Inactive"),
      allowNull: false,
      defaultValue: "Active",
    },
  },
  {
    tableName: "authors",
    timestamps: true,
    paranoid: true,
  }
);

module.exports = Author;
