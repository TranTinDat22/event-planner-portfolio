import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { MONGO_URI } from "@/constants/env";

const connectDB = async () => {
    const uri = MONGO_URI; // Fetch MONGO_URI from environment variables
    if (!uri) throw new Error("MONGODB_URI is undefined in .env"); // Check if the URI is defined

    // Connect to MongoDB using MOngoose, passing the URI and options
    try {
        await mongoose.connect(uri);
        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("MongoDB connection failed:", error);
        process.exit(1); // Exit the process with failure
    }
};

export default connectDB;
