// This defines what a "User" looks like in our database

const mongoose = require('mongoose');

// Define the structure of a User
const UserSchema = new mongoose.Schema({
  // Username field
  username: {
    type: String,           // It's text
    required: true,         // Must have it
    unique: true,           // No duplicates
    trim: true              // Remove extra spaces
  },
  
  // Email field
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,        // Convert to lowercase
    trim: true
  },
  
  // Password field (will be encrypted)
  password: {
    type: String,
    required: true,
    minlength: 6            // At least 6 characters
  },
  
  // When account was created
  createdAt: {
    type: Date,
    default: Date.now       // Automatically set to now
  }
});

// Create the model (like a cookie cutter for making Users)
module.exports = mongoose.model('User', UserSchema);