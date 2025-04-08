const express = require('express');
require('dotenv').config();

// Express application
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Connect to server
app.listen(process.env.PORT, (req, res) => {
    console.log(`Server is running on port ${process.env.PORT}`);
});

process.env;