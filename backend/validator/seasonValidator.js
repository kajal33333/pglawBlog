const Joi = require("joi");

const seasonSchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required"
  }),
  slug: Joi.string().required().messages({
    "string.empty": "Slug is required",
    "any.required": "Slug is required"
  }),
  description: Joi.string().optional(),
  parent_season: Joi.number().allow(null).optional()
});

module.exports = { seasonSchema };
