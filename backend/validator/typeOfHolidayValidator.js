const Joi = require("joi");

const typeOfHolidaySchema = Joi.object({
  name: Joi.string().required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required"
  }),
 
  description: Joi.string().optional(),
  parent_type_of_holiday: Joi.number().allow(null).optional()
});

module.exports = { typeOfHolidaySchema };
