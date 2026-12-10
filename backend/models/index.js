



// const sequelize = require("../config/db");

// // =====================================================
// // Import Models
// // =====================================================

// const User = require("./userModel");
// const Author = require("./authorModel");
// const Category = require("./category");
// const Destination = require("./destinationModel");

// const Season = require("./postModel");
// const Hotel = require("./hotelModel");
// const ImmersiveAddons = require("./immersiveAddonsModel");
// const HotelPhotoGallery = require("./hotelPhotoGalleryModel");
// const Country = require("./countryModel");
// const ContactUs = require("./contactUsModel");
// const AgentDocument = require("./agentDocumentModel");
// const AgentGallery = require("./agentGalleryModel");

// // =====================================================
// // Post Model
// // =====================================================

// const Post = require("./postModel");

// // =====================================================
// // Travel By Interest Model
// // =====================================================

// const TravelByInterest = require("./travelByInterestModel");

// // =====================================================
// // Itinerary Models
// // =====================================================

// const Itinerary = require("./itineraryModel");
// const ItineraryPhotoGallery = require("./itineraryPhotoGalleryModel");
// const ItineraryHotel = require("./itineraryHotelModel");
// const ItineraryAddon = require("./itineraryAddonModel");
// const ItineraryDestination = require("./itineraryDestinationModel");
// const ItinerarySeason = require("./itinerarySeasonModel");
// const ItineraryDays = require("./itineraryDaysModel");

// const Customize_Itinerary = require("./customizeItineraryModel");
// const RequestItinerary = require("./requestItineraryModel");

// // =====================================================
// // DB Object
// // =====================================================

// const db = {
//   sequelize,

//   User,
//   Author,
//   Category,

//   Country,
//   Destination,

//   Season,
//   Hotel,
//   HotelPhotoGallery,
//   ContactUs,
//   AgentDocument,
//   AgentGallery,
//   ImmersiveAddons,

//   // Post
//   Post,

//   // Travel By Interest
//   TravelByInterest,

//   // Itinerary Models
//   Itinerary,
//   ItineraryPhotoGallery,
//   ItineraryHotel,
//   ItineraryAddon,
//   ItineraryDestination,
//   ItinerarySeason,
//   ItineraryDays,

//   Customize_Itinerary,
//   RequestItinerary,
// };

// // =====================================================
// // Destination Self Association
// // =====================================================

// Destination.hasMany(Destination, {
//   foreignKey: "parent_destination",
//   as: "subDestinations",
// });

// Destination.belongsTo(Destination, {
//   foreignKey: "parent_destination",
//   as: "parentDestination",
// });

// // =====================================================
// // Post and Category Associations
// // =====================================================

// Post.belongsTo(Category, {
//   foreignKey: "categoryId",
//   as: "category",
// });

// Category.hasMany(Post, {
//   foreignKey: "categoryId",
//   as: "posts",
// });

// // =====================================================
// // Hotel Self Association
// // =====================================================

// Hotel.hasMany(Hotel, {
//   foreignKey: "parent_hotel",
//   as: "subHotels",
// });

// Hotel.belongsTo(Hotel, {
//   foreignKey: "parent_hotel",
//   as: "parentHotel",
// });

// // =====================================================
// // Hotel and HotelPhotoGallery
// // =====================================================

// Hotel.hasMany(HotelPhotoGallery, {
//   foreignKey: "hotel_id",
//   as: "photoGallery",
// });

// HotelPhotoGallery.belongsTo(Hotel, {
//   foreignKey: "hotel_id",
//   as: "hotel",
// });

// // =====================================================
// // Hotel and Destination
// // =====================================================

// Hotel.belongsTo(Destination, {
//   foreignKey: "hotel_destination",
//   as: "destination",
// });

// Destination.hasMany(Hotel, {
//   foreignKey: "hotel_destination",
//   as: "hotels",
// });

// // =====================================================
// // ImmersiveAddons and Destination
// // =====================================================

// ImmersiveAddons.belongsTo(Destination, {
//   foreignKey: "addon_destination",
//   as: "destination",
// });

// Destination.hasMany(ImmersiveAddons, {
//   foreignKey: "addon_destination",
//   as: "immersiveAddons",
// });

// // =====================================================
// // Post and Author
// // =====================================================

// Post.belongsTo(Author, {
//   foreignKey: "authorId",
//   as: "author",
// });

// Author.hasMany(Post, {
//   foreignKey: "authorId",
//   as: "posts",
// });

// // =====================================================
// // Itinerary and Photo Gallery
// // =====================================================

// Itinerary.hasMany(ItineraryPhotoGallery, {
//   foreignKey: "itinerary_id",
//   as: "photoGallery",
// });

// ItineraryPhotoGallery.belongsTo(Itinerary, {
//   foreignKey: "itinerary_id",
//   as: "itinerary",
// });

// // =====================================================
// // Itinerary and Hotel
// // =====================================================

// Itinerary.belongsToMany(Hotel, {
//   through: ItineraryHotel,
//   foreignKey: "itinerary_id",
//   otherKey: "hotel_id",
//   as: "hotels",
// });

// Hotel.belongsToMany(Itinerary, {
//   through: ItineraryHotel,
//   foreignKey: "hotel_id",
//   otherKey: "itinerary_id",
//   as: "itineraries",
// });

// // =====================================================
// // Itinerary and Immersive Addons
// // =====================================================

// Itinerary.belongsToMany(ImmersiveAddons, {
//   through: ItineraryAddon,
//   foreignKey: "itinerary_id",
//   otherKey: "addon_id",
//   as: "addons",
// });

// ImmersiveAddons.belongsToMany(Itinerary, {
//   through: ItineraryAddon,
//   foreignKey: "addon_id",
//   otherKey: "itinerary_id",
//   as: "itineraries",
// });

// // =====================================================
// // Itinerary and Destination
// // =====================================================

// Itinerary.belongsToMany(Destination, {
//   through: ItineraryDestination,
//   foreignKey: "itinerary_id",
//   otherKey: "destination_id",
//   as: "destinations",
// });

// Destination.belongsToMany(Itinerary, {
//   through: ItineraryDestination,
//   foreignKey: "destination_id",
//   otherKey: "itinerary_id",
//   as: "itineraries",
// });

// // =====================================================
// // Itinerary and Season
// // =====================================================

// Itinerary.belongsToMany(Season, {
//   through: ItinerarySeason,
//   foreignKey: "itinerary_id",
//   otherKey: "season_id",
//   as: "seasons",
// });

// Season.belongsToMany(Itinerary, {
//   through: ItinerarySeason,
//   foreignKey: "season_id",
//   otherKey: "itinerary_id",
//   as: "itineraries",
// });

// // =====================================================
// // Itinerary and Travel By Interest
// // =====================================================

// // NOTE:
// // This association assumes that an existing join model named
// // ItineraryTravelByInterest is available and correctly configured.
// // It is intentionally NOT registered here because that model/table
// // has not been verified yet.
// //
// // TravelByInterest is registered as a standalone model for the
// // /travelByInterests API.

// // =====================================================
// // Itinerary and Days
// // =====================================================

// Itinerary.hasMany(ItineraryDays, {
//   foreignKey: "itinerary_id",
//   as: "days",
// });

// ItineraryDays.belongsTo(Itinerary, {
//   foreignKey: "itinerary_id",
//   as: "itinerary",
// });

// // =====================================================
// // Itinerary and Customize Itinerary
// // =====================================================

// Itinerary.hasMany(Customize_Itinerary, {
//   foreignKey: "itinerary_id",
//   as: "customizedItineraries",
// });

// Customize_Itinerary.belongsTo(Itinerary, {
//   foreignKey: "itinerary_id",
//   as: "itinerary",
// });

// // =====================================================
// // Itinerary and Request Itinerary
// // =====================================================

// Itinerary.hasMany(RequestItinerary, {
//   foreignKey: "itinerary_id",
//   as: "requestItineraries",
// });

// RequestItinerary.belongsTo(Itinerary, {
//   foreignKey: "itinerary_id",
//   as: "itinerary",
// });

// // =====================================================
// // Export DB
// // =====================================================

// module.exports = db;


const sequelize = require("../config/db");

// =====================================================
// Import Main Models
// =====================================================

const User = require("./userModel");
const Author = require("./authorModel");
const Category = require("./category");

const Country = require("./countryModel");
const Destination = require("./destinationModel");
const TypeOfHoliday = require("./typeOfHolidayModel");
const Season = require("./seasonsModel");

const Hotel = require("./hotelModel");
const ImmersiveAddons = require("./immersiveAddonsModel");
const HotelPhotoGallery = require("./hotelPhotoGalleryModel");

const ContactUs = require("./contactUsModel");
const AgentDocument = require("./agentDocumentModel");
const AgentGallery = require("./agentGalleryModel");
const { DataTypes } = require("sequelize");
// =====================================================
// Post Model
// =====================================================

const Post = require("./postModel");

// =====================================================
// Travel By Interest Model
// =====================================================

const TravelByInterest = require("./travelByInterestModel");

// =====================================================
// Itinerary Models
// =====================================================

const Itinerary = require("./itineraryModel");
const Tag = require("./tag");

const ItineraryPhotoGallery = require("./itineraryPhotoGalleryModel");
const ItineraryHotel = require("./itineraryHotelModel");
const ItineraryAddon = require("./itineraryAddonModel");
const ItineraryDestination = require("./itineraryDestinationModel");

const ItineraryTypeOfHoliday = require("./itineraryTypeOfHolidayModel");
const ItinerarySeason = require("./itinerarySeasonModel");
const ItineraryTravelByInterest = require("./itineraryTravelByInterestModel");

const ItineraryDays = require("./itineraryDaysModel");

const Newsletter = require('./Newsletter');


const Customize_Itinerary = require("./customizeItineraryModel");
const RequestItinerary = require("./requestItineraryModel");

// =====================================================
// DB Object
// =====================================================


const PostTag = sequelize.define(
  "PostTag",
  {
    postId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      field: "postId",
    },
    tagId: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      field: "tagId",
    },
  },
  {
    tableName: "post_tags",
    timestamps: false,
    freezeTableName: true,
  }
);
const db = {
  sequelize,

  // Main models
  User,
  Author,
  Category,
  Country,
  Destination,
  TypeOfHoliday,
  Season,
  Hotel,
  HotelPhotoGallery,
  ContactUs,
  Newsletter,
  AgentDocument,
  AgentGallery,
  ImmersiveAddons,

  // Blog
  Post,
  Tag,
  PostTag,
  // Travel By Interest
  TravelByInterest,

  // Itinerary
  Itinerary,
  ItineraryPhotoGallery,
  ItineraryHotel,
  ItineraryAddon,
  ItineraryDestination,
  ItineraryTypeOfHoliday,
  ItinerarySeason,
  ItineraryTravelByInterest,
  ItineraryDays,
  Customize_Itinerary,
  RequestItinerary,
};

// =====================================================
// User and Country Association
// =====================================================

// User.belongsTo(Country, {
//   foreignKey: "country",
//   as: "countryDetails",
// });

// Country.hasMany(User, {
//   foreignKey: "country",
//   as: "users",
// });

// =====================================================
// Post and Category Associations
// =====================================================

Post.belongsTo(Category, {
  foreignKey: "categoryId",
  as: "category",
});

Category.hasMany(Post, {
  foreignKey: "categoryId",
  as: "posts",
});


// =====================================================
// Post and Tag Associations
// =====================================================

Post.belongsToMany(Tag, {
  through: PostTag,
  foreignKey: "postId",
  otherKey: "tagId",
  as: "tags",
});

Tag.belongsToMany(Post, {
  through: PostTag,
  foreignKey: "tagId",
  otherKey: "postId",
  as: "posts",
});

// =====================================================
// Post and Tag Associations
// =====================================================


// =====================================================
// Post and Author Associations
// =====================================================

Post.belongsTo(Author, {
  foreignKey: "authorId",
  as: "author",
});

Author.hasMany(Post, {
  foreignKey: "authorId",
  as: "posts",
});

// =====================================================
// Travel By Interest Self-Association
// =====================================================

TravelByInterest.hasMany(TravelByInterest, {
  foreignKey: "parent_travel_by_interest",
  as: "subInterests",
});

TravelByInterest.belongsTo(TravelByInterest, {
  foreignKey: "parent_travel_by_interest",
  as: "parentInterest",
});

// =====================================================
// Destination Self-Association
// =====================================================

Destination.hasMany(Destination, {
  foreignKey: "parent_destination",
  as: "subDestinations",
});

Destination.belongsTo(Destination, {
  foreignKey: "parent_destination",
  as: "parentDestination",
});

// =====================================================
// Type Of Holiday Self-Association
// =====================================================

TypeOfHoliday.hasMany(TypeOfHoliday, {
  foreignKey: "parent_type_of_holiday",
  as: "subTypes",
});

TypeOfHoliday.belongsTo(TypeOfHoliday, {
  foreignKey: "parent_type_of_holiday",
  as: "parentType",
});

// =====================================================
// Season Self-Association
// =====================================================

Season.hasMany(Season, {
  foreignKey: "parent_season",
  as: "subSeasons",
});

Season.belongsTo(Season, {
  foreignKey: "parent_season",
  as: "parentSeason",
});

// =====================================================
// Hotel Self-Association
// =====================================================

Hotel.hasMany(Hotel, {
  foreignKey: "parent_hotel",
  as: "subHotels",
});

Hotel.belongsTo(Hotel, {
  foreignKey: "parent_hotel",
  as: "parentHotel",
});

// =====================================================
// Hotel and HotelPhotoGallery
// =====================================================

Hotel.hasMany(HotelPhotoGallery, {
  foreignKey: "hotel_id",
  as: "photoGallery",
});

HotelPhotoGallery.belongsTo(Hotel, {
  foreignKey: "hotel_id",
  as: "hotel",
});

// =====================================================
// Hotel and Destination
// =====================================================

Hotel.belongsTo(Destination, {
  foreignKey: "hotel_destination",
  as: "destination",
});

Destination.hasMany(Hotel, {
  foreignKey: "hotel_destination",
  as: "hotels",
});

// =====================================================
// Immersive Addons and Destination
// =====================================================

ImmersiveAddons.belongsTo(Destination, {
  foreignKey: "addon_destination",
  as: "destination",
});

Destination.hasMany(ImmersiveAddons, {
  foreignKey: "addon_destination",
  as: "immersiveAddons",
});

// =====================================================
// Itinerary and ItineraryPhotoGallery
// =====================================================

Itinerary.hasMany(ItineraryPhotoGallery, {
  foreignKey: "itinerary_id",
  as: "photoGallery",
});

ItineraryPhotoGallery.belongsTo(Itinerary, {
  foreignKey: "itinerary_id",
  as: "itinerary",
});

// =====================================================
// Itinerary and Hotel
// =====================================================

Itinerary.belongsToMany(Hotel, {
  through: ItineraryHotel,
  foreignKey: "itinerary_id",
  otherKey: "hotel_id",
  as: "hotels",
});

Hotel.belongsToMany(Itinerary, {
  through: ItineraryHotel,
  foreignKey: "hotel_id",
  otherKey: "itinerary_id",
  as: "itineraries",
});

// =====================================================
// Itinerary and Immersive Addons
// =====================================================

Itinerary.belongsToMany(ImmersiveAddons, {
  through: ItineraryAddon,
  foreignKey: "itinerary_id",
  otherKey: "addon_id",
  as: "addons",
});

ImmersiveAddons.belongsToMany(Itinerary, {
  through: ItineraryAddon,
  foreignKey: "addon_id",
  otherKey: "itinerary_id",
  as: "itineraries",
});

// =====================================================
// Itinerary and Destination
// =====================================================

Itinerary.belongsToMany(Destination, {
  through: ItineraryDestination,
  foreignKey: "itinerary_id",
  otherKey: "destination_id",
  as: "destinations",
});

Destination.belongsToMany(Itinerary, {
  through: ItineraryDestination,
  foreignKey: "destination_id",
  otherKey: "itinerary_id",
  as: "itineraries",
});

// =====================================================
// Itinerary and TypeOfHoliday
// =====================================================

Itinerary.belongsToMany(TypeOfHoliday, {
  through: ItineraryTypeOfHoliday,
  foreignKey: "itinerary_id",
  otherKey: "type_of_holiday_id",
  as: "typeOfHolidays",
});

TypeOfHoliday.belongsToMany(Itinerary, {
  through: ItineraryTypeOfHoliday,
  foreignKey: "type_of_holiday_id",
  otherKey: "itinerary_id",
  as: "itineraries",
});

// =====================================================
// Itinerary and Season
// =====================================================

Itinerary.belongsToMany(Season, {
  through: ItinerarySeason,
  foreignKey: "itinerary_id",
  otherKey: "season_id",
  as: "seasons",
});

Season.belongsToMany(Itinerary, {
  through: ItinerarySeason,
  foreignKey: "season_id",
  otherKey: "itinerary_id",
  as: "itineraries",
});

// =====================================================
// Itinerary and TravelByInterest
// =====================================================

Itinerary.belongsToMany(TravelByInterest, {
  through: ItineraryTravelByInterest,
  foreignKey: "itinerary_id",
  otherKey: "travel_by_interest_id",
  as: "travelByInterests",
});

TravelByInterest.belongsToMany(Itinerary, {
  through: ItineraryTravelByInterest,
  foreignKey: "travel_by_interest_id",
  otherKey: "itinerary_id",
  as: "itineraries",
});

// =====================================================
// Itinerary and Days
// =====================================================

Itinerary.hasMany(ItineraryDays, {
  foreignKey: "itinerary_id",
  as: "days",
});

ItineraryDays.belongsTo(Itinerary, {
  foreignKey: "itinerary_id",
  as: "itinerary",
});

// =====================================================
// Itinerary and Customize Itinerary
// =====================================================

Itinerary.hasMany(Customize_Itinerary, {
  foreignKey: "itinerary_id",
  as: "customizedItineraries",
});

Customize_Itinerary.belongsTo(Itinerary, {
  foreignKey: "itinerary_id",
  as: "itinerary",
});

// =====================================================
// Itinerary and Request Itinerary
// =====================================================

Itinerary.hasMany(RequestItinerary, {
  foreignKey: "itinerary_id",
  as: "requestItineraries",
});

RequestItinerary.belongsTo(Itinerary, {
  foreignKey: "itinerary_id",
  as: "itinerary",
});

// =====================================================
// Request Itinerary and Country
// =====================================================

RequestItinerary.belongsTo(Country, {
  foreignKey: "country",
  as: "countryDetails",
});

Country.hasMany(RequestItinerary, {
  foreignKey: "country",
  as: "requestItineraries",
});

// =====================================================
// Export DB
// =====================================================

module.exports = db;
