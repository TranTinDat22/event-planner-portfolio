import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { MONGO_URI } from '../constants/env';

const connectDB = async () => {
  const uri = MONGO_URI;
  if (!uri) throw new Error('MONGODB_URI is undefined in .env');

  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection failed:', error);
    process.exit(1); // Exit the process with failure
  }
};

export default connectDB;
