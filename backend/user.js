const { DataTypes } = require('sequelize'); // DataTypes for defining model fields
const sequelize = require('../db'); // Import Sequelize connection instance

// Define User model with fields for authentication and user data
const User = sequelize.define('User', {
  email: { type: DataTypes.STRING, unique: true, allowNull: false }, // Unique email, required
  password: { type: DataTypes.STRING }, // Hashed password storage
  name: { type: DataTypes.STRING }, // Optional user name
  onboarded: { type: DataTypes.BOOLEAN, defaultValue: false }, // Flag for onboarding completion, defaults to false
  // Additional fields like resetToken and resetExpires can be added if not already (for password reset)
  resetToken: { type: DataTypes.STRING }, // Token for password reset
  resetExpires: { type: DataTypes.DATE }, // Expiration timestamp for reset token
});

module.exports = User; // Export model for use in routes and other modules
