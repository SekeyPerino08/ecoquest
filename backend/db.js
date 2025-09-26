const { Sequelize } = require('sequelize'); // Sequelize ORM for database operations
require('dotenv').config(); // Load environment variables for DB config

// Create Sequelize instance for MySQL database connection
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST, // Database host (e.g., localhost)
  dialect: 'mysql', // Specify MySQL dialect
});

module.exports = sequelize; // Export for use in other modules
