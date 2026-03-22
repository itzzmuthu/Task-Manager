const Task = require('../models/Task');

// ─────────────────────────────────────────────────
// @desc    Get all tasks for logged-in user
// @route   GET /api/tasks
// @access  Private
// ─────────────────────────────────────────────────
const getTasks = async (req, res) => {
  const { status, sort = '-createdAt' } = req.query;

  const filter = { user: req.user._id };
  if (status && ['pending', 'completed'].includes(status)) {
    filter.status = status;
  }

  const tasks = await Task.find(filter).sort(sort);
  res.json(tasks);
};

// ─────────────────────────────────────────────────
// @desc    Get single task by ID
// @route   GET /api/tasks/:id
// @access  Private
// ─────────────────────────────────────────────────
const getTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  // Ensure task belongs to requesting user
  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to access this task');
  }

  res.json(task);
};

// ─────────────────────────────────────────────────
// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
// ─────────────────────────────────────────────────
const createTask = async (req, res) => {
  const { title, description, status, dueDate } = req.body;

  if (!title || !title.trim()) {
    res.status(400);
    throw new Error('Task title is required');
  }

  const task = await Task.create({
    user: req.user._id,
    title: title.trim(),
    description: description ? description.trim() : '',
    status: status || 'pending',
    dueDate: dueDate || null,
  });

  res.status(201).json(task);
};

// ─────────────────────────────────────────────────
// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
// ─────────────────────────────────────────────────
const updateTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this task');
  }

  // Only allow specific fields to be updated
  const { title, description, status, dueDate } = req.body;
  if (title !== undefined) task.title = title.trim();
  if (description !== undefined) task.description = description.trim();
  if (status !== undefined) task.status = status;
  if (dueDate !== undefined) task.dueDate = dueDate || null;

  const updated = await task.save();
  res.json(updated);
};

// ─────────────────────────────────────────────────
// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
// ─────────────────────────────────────────────────
const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404);
    throw new Error('Task not found');
  }

  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to delete this task');
  }

  await task.deleteOne();
  res.json({ message: 'Task deleted successfully', id: req.params.id });
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };
