const Joi = require("joi");

const destinationSchema = Joi.object({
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
      // Disallow <script> tags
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
    parent_destination: Joi.number().allow(null),
    beyond_india: Joi.boolean().truthy("true").falsy("false").optional(),
  
});

module.exports = { destinationSchema };
