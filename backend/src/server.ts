// server.ts
import express, { Application } from "express";
import http from "http";
import cors from "cors";
import connectDB from "./config/db"; // Import the database connection function
import userRoutes from "./routers/users.router"; // Import user routes
import authRoutes from "./routers/auth.router"; // Import authentication routes
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandler";
import dotenv from "dotenv";
import catchErrors from "./utils/catchErrors";
import * as httpStatus from "./constants/http";
import { NODE_ENV, PORT } from "./constants/env";
import authenticate from "./middleware/authenticate";
import sessionRoutes from "./routers/session.router";
import messageRouter from "./routers/messages.router";
import discussionRouter from "./routers/discussion.router";

dotenv.config(); // Load environment variables from .env file
const app: Application = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "*", // Allow all origins for development purposes
    credentials: true, // Allow credentials (cookies, authorization headers, etc.)
  })
);
app.use(cookieParser()); // Middleware to parse cookies

// Verify website status
app.get(
  "/",
  catchErrors(async (req, res, next) => {
    return res.status(httpStatus.OK).json({
      message: "Website is up and running!",
    });
  })
);

// Authenticate user login
app.use("/auth", authRoutes);

// Protected routes (Each route requires authentication)
app.use("/users", authenticate, userRoutes);
app.use("/sessions", authenticate, sessionRoutes);
app.use("/discussion", authenticate, discussionRouter);
app.use("/messages", authenticate, messageRouter);

// Middleware to handle errors
app.use(errorHandler);

// Create the server instance
const server = http.createServer(app);

// Connect to the database first, then start the server
connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(
        `Server is running on http://localhost:${PORT} in ${NODE_ENV} environment`
      );
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database:", err);
  });
