// These are the URLs for task-related actions

const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const auth = require('../middleware/auth');

// All routes here require authentication (must be logged in)

// ROUTE 1: Get all tasks for logged-in user
// URL: GET /api/tasks
router.get('/', auth, async (req, res) => {
  try {
    // Find all tasks belonging to this user
    const tasks = await Task.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ROUTE 2: Create a new task
// URL: POST /api/tasks
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, priority, status, dueDate, tags } = req.body;
    
    // Create new task
    const task = new Task({
      user: req.userId,
      title,
      description,
      priority,
      status,
      dueDate,
      tags
    });
    
    // Save to database
    await task.save();
    res.status(201).json(task);
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ROUTE 3: Update a task
// URL: PUT /api/tasks/:id
router.put('/:id', auth, async (req, res) => {
  try {
    // Find task by ID and make sure it belongs to this user
    const task = await Task.findOne({ _id: req.params.id, user: req.userId });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    // Update fields
    const { title, description, priority, status, dueDate, tags } = req.body;
    
    if (title) task.title = title;
    if (description !== undefined) task.description = description;
    if (priority) task.priority = priority;
    if (status) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (tags) task.tags = tags;
    
    // Save changes
    await task.save();
    res.json(task);
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// ROUTE 4: Delete a task
// URL: DELETE /api/tasks/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    // Find and delete task
    const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.json({ message: 'Task deleted successfully' });
    
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;