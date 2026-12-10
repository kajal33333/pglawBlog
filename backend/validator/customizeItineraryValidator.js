const Joi = require("joi");

const customize_itinerarySchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required",
  }),
  countryCode: Joi.string().required().messages({
    "string.empty": "Country code is required",
    "any.required": "Country code is required",
  }),
  cityCode: Joi.string().required().messages({
    "string.empty": "City code is required",
    "any.required": "City code is required",
  }),
  phoneNumber: Joi.string().required().messages({
    "string.empty": "Phone number is required",
    "any.required": "Phone number is required",
  }),
  adults: Joi.number().min(1).default(1).optional(),
  children: Joi.number().min(0).default(0).optional(),
  hotelRoom: Joi.string()
    .valid("single-bed", "double-bed", "triple-bed")
    .default("single")
    .optional(),
  email: Joi.string().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Email must be a valid email address",
    "any.required": "Email is required",
  }),
  itineraryDetails: Joi.string().optional().allow(""),
  arrivalDate: Joi.date().optional().allow(""),
  departureDate: Joi.date().optional().allow(""),
  mustSeeDestinations: Joi.string().optional().allow(""),
  activities: Joi.string().optional().allow(""),
  accommodationPreference: Joi.string().optional().allow(""),
  preferredTransportation: Joi.string().optional().allow(""),
  itinerary_id: Joi.number().optional().allow(""),
});

module.exports = { customize_itinerarySchema };