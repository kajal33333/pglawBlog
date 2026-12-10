const Joi = require("joi");

const itinerarySchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required"
  }),
  description: Joi.string().required().messages({
    "string.empty": "Description is required",
    "any.required": "Description is required"
  }),
  slug: Joi.string().required().messages({
    "string.empty": "Slug is required",
    "any.required": "Slug is required"
  }),
  require_login: Joi.boolean().truthy("true").falsy("false").optional(),
  exclusive_experience: Joi.boolean().truthy("true").falsy("false").optional(),
  best_of_indian_wildlife: Joi.boolean().truthy("true").falsy("false").optional(),
  isActive: Joi.boolean().truthy("true").falsy("false").optional(),
  classic_journeys: Joi.boolean().truthy("true").falsy("false").optional(),
  experience: Joi.boolean().truthy("true").falsy("false").optional(),
  full_section: Joi.boolean().truthy("true").falsy("false").optional(),
  card_description: Joi.string().empty('').optional(),
  trip_highlight: Joi.string().empty('').optional(),
  difficulty_level: Joi.string().empty('').valid("Low", "Medium", "High").optional(),
  meta_title: Joi.string().empty('').optional(),
  meta_description: Joi.string().empty('').optional(),
  meta_keyword: Joi.string().empty('').optional(),
  // Expect associations as arrays of numbers (optional)
  destination_ids: Joi.alternatives().try(
    Joi.array().items(Joi.number().empty('')),
    Joi.string().regex(/^\[.*\]$/) // allows a JSON string representation of an array
  ).optional(),
  hotel_ids: Joi.alternatives().try(
    Joi.array().items(Joi.number().empty('')),
    Joi.string().regex(/^\[.*\]$/) // allows a JSON string representation of an array
  ).optional(),
  addon_ids: Joi.alternatives().try(
    Joi.array().items(Joi.number().empty('')),
    Joi.string().regex(/^\[.*\]$/) // allows a JSON string representation of an array
  ).optional(),
  season_ids: Joi.alternatives().try(
    Joi.array().items(Joi.number().empty('')),
    Joi.string().regex(/^\[.*\]$/) // allows a JSON string representation of an array
  ).optional(),
  travel_by_interest_ids: Joi.alternatives().try(
    Joi.array().items(Joi.number().empty('')),
    Joi.string().regex(/^\[.*\]$/) // allows a JSON string representation of an array
  ).optional(),
  type_of_holiday_ids: Joi.alternatives().try(
    Joi.array().items(Joi.number().empty('')),
    Joi.string().regex(/^\[.*\]$/) // allows a JSON string representation of an array
  ).optional(),
  // Itinerary days as a JSON string; we’ll parse it later
  itinerary_days: Joi.alternatives().try(
    Joi.array().items(Joi.object()),
    Joi.string().custom((value, helpers) => {
      try {
        const parsed = JSON.parse(value);
        if (!Array.isArray(parsed)) {
          return helpers.error("any.invalid");
        }
        return parsed;
      } catch (err) {
        return helpers.error("any.invalid");
      }
    })
  ).optional(),
}).unknown(true); // allow unknown keys (like extra meta fields) if needed

module.exports = { itinerarySchema };
