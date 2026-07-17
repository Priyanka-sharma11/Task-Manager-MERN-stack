const Joi = require("joi");

const taskSchema = Joi.object({
  title: Joi.string().min(3).max(100).required(),

  description: Joi.string().allow(""),

  category: Joi.string()
    .valid("Study", "Work", "Exercise", "Meeting", "Personal")
    .required(),

  duedate: Joi.date().required(),

  status: Joi.string().valid("Pending", "In Progress", "Completed").required(),
});

module.exports = {
  taskSchema,
};
