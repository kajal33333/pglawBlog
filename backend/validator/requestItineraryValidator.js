const Joi = require("joi");

const request_itinerarySchema = Joi.object({
  itineraryName: Joi.string().required().messages({
    "string.empty": "Itinerary name is required",
    "any.required": "Itinerary name is required",
  }),
  itinerary_id: Joi.alternatives()
    .try(
      Joi.number(), // Accepts numbers directly
      Joi.string().pattern(/^\d+$/, "numbers") // Accepts strings that are numeric (e.g., "2", "123")
    )
    .required()
    .messages({
      "number.base": "Itinerary ID must be a number or numeric string",
      "string.pattern.base": "Itinerary ID must be a numeric string",
      "any.required": "Itinerary ID is required",
    }),
  title: Joi.string().required().messages({
    "string.empty": "Title is required",
    "any.required": "Title is required",
  }),
  firstName: Joi.string().required().messages({
    "string.empty": "First name is required",
    "any.required": "First name is required",
  }),
  lastName: Joi.string().optional().allow(""),
  email: Joi.string().email().required().messages({
    "string.empty": "Email is required",
    "string.email": "Email must be a valid email address",
    "any.required": "Email is required",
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
  country: Joi.alternatives()
    .try(
      Joi.number(), // Accepts numbers directly
      Joi.string().pattern(/^\d+$/, "numbers") // Accepts strings that are numeric (e.g., "100")
    )
    .optional()
    .allow("")
    .messages({
      "number.base": "Country must be a number or numeric string",
      "string.pattern.base": "Country must be a numeric string",
    }),
  message: Joi.string().required().messages({
    "string.empty": "Message is required",
    "any.required": "Message is required",
  }),
  subscribe: Joi.boolean().optional().default(false),
});

module.exports = { request_itinerarySchema };