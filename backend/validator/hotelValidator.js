const Joi = require("joi");

const hotelSchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required"
  }),
  slug: Joi.string().required().messages({
    "string.empty": "Slug is required",
    "any.required": "Slug is required"
  }),
  description: Joi.string().required().messages({
    "string.empty": "Description is required",
    "any.required": "Description is required"
  }),
  card_description: Joi.string().required().messages({
      "string.empty": "Card description is required",
      "any.required": "Card description is required"
    }),
  hotel_destination: Joi.number().allow(null, "").optional(),  // Allows null and empty string
  hotel_city: Joi.string().allow(null, "").optional(),  // Allows null and empty string
  meta_title: Joi.string().allow(null, "").optional(),
  meta_description: Joi.string().allow(null, "").optional(),
  meta_keyword: Joi.string().allow(null, "").optional(),
  delete_gallery_ids: Joi.array().optional(),
  isActive: Joi.boolean().truthy("true").falsy("false").optional(),
});

module.exports = { hotelSchema };
