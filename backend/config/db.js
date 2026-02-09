// This file connects our app to MongoDB

const mongoose = require('mongoose'); // Import mongoose tool

// Function to connect to database
const connectDB = async () => {
  try {
    // Try to connect (like dialing a phone number)
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB Connected Successfully!');
  } catch (error) {
    // If connection fails, show error and exit
    console.error('❌ MongoDB Connection Failed:', error.message);
    process.exit(1); // Exit the app
  }
};

module.exports = connectDB; // Export so other files can use it