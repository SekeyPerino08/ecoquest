const express = require('express'); // Express framework for building the server
const cors = require('cors'); // CORS middleware to allow cross-origin requests from frontend
const sequelize = require('./db'); // Sequelize database connection instance
const authRoutes = require('./routes/auth'); // Authentication routes module
require('dotenv').config(); // Load environment variables from .env file

// Create Express application instance
const app = express();

// Middleware: Enable CORS for localhost:3000 (frontend origin)
app.use(cors({ origin: 'http://localhost:3000' }));
// Middleware: Parse JSON request bodies
app.use(express.json());
// Mount auth routes at /auth endpoint
app.use('/auth', authRoutes);

// Sync database models and start server on PORT or default 5000
sequelize.sync().then(() => {
  app.listen(process.env.PORT || 5000, () => console.log('Backend on 5000')); // Log server start
});
