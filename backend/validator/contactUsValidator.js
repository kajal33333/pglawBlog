const Joi = require("joi");

const contactUsSchema = Joi.object({
  firstName: Joi.string().required().messages({
    "string.empty": "First name is required",
    "any.required": "First name is required",
  }),
  lastName: Joi.string().optional().allow(""),
  email: Joi.string().email().required().messages({
    "string.empty": "Email address is required",
    "string.email": "Email address is invalid",
    "any.required": "Email address is required",
  }),
  phoneNumber: Joi.string()
    .pattern(/^\d{10}$/)
    .optional()
    .messages({
      "string.pattern.base": "Phone number must be exactly 10 digits",
    }),
  message: Joi.string().required().messages({
    "string.empty": "Message is required",
    "any.required": "Message is required",
  }),
  captcha: Joi.string().optional() 
});

module.exports = { contactUsSchema };
