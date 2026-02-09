// This is a security guard that checks if users are logged in

const jwt = require('jsonwebtoken');

const auth = async (req, res, next) => {
  try {
    // Get the token from request header
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    // If no token, reject
    if (!token) {
      return res.status(401).json({ message: 'No authentication token found' });
    }
    
    // Verify the token (check if it's valid)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Add user ID to request
    req.userId = decoded.userId;
    
    // Continue to next function
    next();
    
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
  }
};

module.exports = auth;