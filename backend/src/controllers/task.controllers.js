const taskModel = require("../models/task.model");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");


const createTask = asyncHandler(async (req, res) => {
  const {
    title,
    category,
    description,
    duedate,
    status = "pending",
  } = req.body;
  if (!title || !category || !duedate) {
   throw new ApiError(404,"missing required field")
  }

  const userId = req.userId;

  const task = await taskModel.create({
    title,
    category,
    description,
    duedate,
    status,
    user: userId,
  });

  return res.status(201).json({
    message: "Task created Successfully",
    task,
  });
});

const allTasks = asyncHandler(async (req, res) => {
  const userId = req.userId;

  const tasks = await taskModel
    .find({
      user: userId,
    })
    .sort({ createdAt: -1 });

  return res.status(200).json({
    count: tasks.length,
    tasks,
  });
});

const getOneTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await taskModel.findOne({
    _id: id,
    user: req.userId,
  });

  if (!task) {
    throw new ApiError(404,"Task not found")
  }

  return res.status(200).json({
    message: "Task fetched Successfully",
    task,
  });
});

const deleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const task = await taskModel.findOneAndDelete({
    _id: id,
    user: req.userId,
  });

   if (!task) {
    throw new ApiError(404,"Task not found")
  }

  return res.status(200).json({
    message: "Task deleted successfully",
  });
});

const updateTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const task = await taskModel.findOneAndUpdate(
    {
      _id: id,
      user: req.userId,
    },
    { status },
    { returnDocument: "after", runValidators: true },
  );

   if (!task) {
    throw new ApiError(404,"Task not found")
  }

  return res.status(200).json({
    message: "Task updated successfully",
    task,
  });
});

module.exports = { createTask, allTasks, getOneTask, deleteTask, updateTask };
