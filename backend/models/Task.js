// This defines what a "Task" looks like

const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  // Which user owns this task
  user: {
    type: mongoose.Schema.Types.ObjectId, // Reference to User ID
    ref: 'User',                          // Links to User model
    required: true
  },
  
  // Task title
  title: {
    type: String,
    required: true,
    trim: true
  },
  
  // Task description (optional)
  description: {
    type: String,
    trim: true
  },
  
  // Priority level
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'], // Only these options allowed
    default: 'medium'
  },
  
  // Status (where it is on Kanban board)
  status: {
    type: String,
    enum: ['todo', 'in-progress', 'done'],
    default: 'todo'
  },
  
  // Deadline
  dueDate: {
    type: Date
  },
  
  // Tags (categories)
  tags: [{
    type: String,
    trim: true
  }],
  
  // When task was created
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Task', TaskSchema);