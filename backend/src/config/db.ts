import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

import mongoose from "mongoose";
import { MONGO_URI } from "@/constants/env";

/**
 * Connects to the MongoDB database using Mongoose.
 * Throws an error if the MONGO_URI is not defined.
 */
const connectDB = async (): Promise<void> => {
    if (!MONGO_URI) throw new Error("MONGODB_URI is undefined in .env"); // Check if the URI is defined

    // Connect to MongoDB using Mongoose, passing the URI and options
    try {
        await mongoose.connect(MONGO_URI);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1); // Exit the process with failure
    }
};

export default connectDB;
