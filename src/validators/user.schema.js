const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  age: Joi.number().integer().min(1).max(120).required(),
  password: Joi.string()
  .min(8)               // minimum 8 characters
  .max(128)
  .pattern(/[A-Z]/, 'uppercase')   // at least one uppercase
  .pattern(/[a-z]/, 'lowercase')   // at least one lowercase
  .pattern(/[0-9]/, 'number')      // at least one number
  .pattern(/[\W_]/, 'special')     // at least one special character
  .required()
});

const updateUserSchema = Joi.object({
  name: Joi.string().min(3),
  email: Joi.string().email(),
  age: Joi.number().integer().min(1).max(120),
  password: Joi.string()
  .min(8)
  .max(128)
  .pattern(/[A-Z]/, 'uppercase')
  .pattern(/[a-z]/, 'lowercase')
  .pattern(/[0-9]/, 'number')
  .pattern(/[\W_]/, 'special')
  .optional()
}).min(1);

module.exports = {
  createUserSchema,
  updateUserSchema
};
