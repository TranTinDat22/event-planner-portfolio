// server.ts
import express, { Application } from 'express';
import dotenv from 'dotenv';
import connectDB from '../config/test_db.ts';
import userRoutes from '../routers/users.routers.ts';

dotenv.config();

const app: Application = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Routing to specific routes
app.use('/users', userRoutes);

// Connect to the database first, then start the server
connectDB()
  .then(() => {
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error: unknown) => {
    console.error('Failed to connect to the database.', error);
  });
