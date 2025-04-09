const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

// Routes imports
const userRoutes = require('./routers/users');

// Express application
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Routing to specific routes
app.use('/users', userRoutes);

// Connect to the database first, then start the server
connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to the database.', error);
  });

process.env;