const Joi = require("joi");

const travelByInterestSchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required"
  }),
  slug: Joi.string().required().messages({
    "string.empty": "Slug is required",
    "any.required": "Slug is required"
  }),
  description: Joi.string()
    .required()
    .custom((value, helpers) => {
      const scriptRegex = /<script[\s\S]*?>[\s\S]*?<\/script>/gi;
      if (scriptRegex.test(value)) {
        return helpers.error("any.invalid", { message: "Description must not contain script tags" });
      }
      return value;
    }, "Script tag validation")
    .messages({
      "string.empty": "Description is required",
      "any.required": "Description is required",
      "any.invalid": "{{#message}}"
    }),
  card_description: Joi.string().required().messages({
    "string.empty": "Card description is required",
    "any.required": "Card description is required"
  }),
  parent_travel_by_interest: Joi.number().allow(null),
  show_on_home_page: Joi.boolean().truthy("true").falsy("false").optional(),
  full_section: Joi.boolean().truthy("true").falsy("false").optional(),
  wildlife_tour: Joi.boolean().truthy("true").falsy("false").optional()
});

module.exports = { travelByInterestSchema };
