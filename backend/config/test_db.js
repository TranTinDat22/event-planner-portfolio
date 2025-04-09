const mongoose = require('mongoose');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI); // Add MONGO_URI to .env file for connection
        console.log('MongoDB connected'); // Log success message
    } catch (error) {
        console.error('MongoDB connection error:', error); // Log error message
        process.exit(1); // exit operation
    };
};

// Export the connectDB function to use it in other files
module.exports = connectDB;