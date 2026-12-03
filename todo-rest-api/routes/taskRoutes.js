//sarina_115518
const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// @route   POST /api/tasks
// @desc    Create a new task
router.post('/', async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (!title || typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed: "title" is required and must be a non-empty string.',
      });
    }

    const task = await Task.create({
      title,
      description,
      isCompleted,
      dueDate,
    });

    return res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});
// @route   GET /api/tasks
// @desc    Get all tasks (supports ?completed=true|false)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed !== undefined) {
      if (req.query.completed === 'true') {
        filter.isCompleted = true;
      } else if (req.query.completed === 'false') {
        filter.isCompleted = false;
      }
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    return res.status(200).json(tasks);
  } catch (err) {
    next(err);
  }
});
// @route   GET /api/tasks/:id
// @desc    Get a single task by ID
router.get('/:id', async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }
    return res.status(200).json(task);
  } catch (err) {
    next(err);
  }
});
// @route   PATCH /api/tasks/:id
// @desc    Update an existing task
router.patch('/:id', async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (title !== undefined && (typeof title !== 'string' || title.trim().length === 0)) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed: "title" cannot be empty.',
      });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { title, description, isCompleted, dueDate },
      {
        new: true, // Return the modified document
        runValidators: true, // Enforce schema validation on update
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    return res.status(200).json(updatedTask);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task by ID
router.delete('/:id', async (req, res, next) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      id: req.params.id,
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
