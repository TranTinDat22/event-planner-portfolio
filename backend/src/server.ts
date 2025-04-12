// server.ts
import express, { Application } from 'express';
import dotenv from 'dotenv';
import http from 'http';
import cors from 'cors';
import connectDB from './db/db'; // Import the database connection function
import userRoutes from './routers/users.router'; // Import user routes

dotenv.config();

const app: Application = express();

// Middleware to parse JSON bodies 
app.use(express.json());
app.use(cors({
    credentials: true,
}));

// Routing to specific routes
app.use('/users', userRoutes);

// Create the server instance
const server = http.createServer(app);

// Connect to the database first, then start the server
connectDB().then(() => {
    server.listen(process.env.PORT, () => {
        console.log(`Server is running on http://localhost:${process.env.PORT}`);
    });
}).catch((err) => {
    console.error('Failed to connect to the database:', err);
});
