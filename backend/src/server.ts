// server.ts
import express, { Application } from "express";
import http from "http";
import cors from "cors";
import path from "path";
import connectDB from "@/config/db"; // Import the database connection function
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

// Import middleware, constants, utils
import authenticate from "@/middleware/authenticate";
import errorHandler from "@/middleware/errorHandler";
import * as httpStatus from "@/constants/http";
import { NODE_ENV, PORT } from "@/constants/env";
import catchErrors from "@/utils/catchErrors";

// Import Routes
import userRoutes from "@/routers/users.router"; // Import user routes
import authRoutes from "@/routers/auth.router"; // Import authentication routes
import eventRoutes from "@/routers/events.router";
import requestRoutes from "@/routers/joinRequest.router"
import sessionRoutes from "@/routers/sessions.router";
import discussionRoutes from "@/routers/discussion.router";
import messagesRoutes from "@/routers/messages.router";
import invitationRoutes from "@/routers/invitation.routers";
import statisticsRouter from "@/routers/statistics.router"; // Import statistics routes
import groupRoutes from "@/routers/group.router"; // Import group routes
import settingRoutes from "@/routers/settings.router";
import notificationRoutes from "@/routers/notification.router";

dotenv.config(); // Load environment variables from .env file
const app: Application = express();

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    cors({
        origin: ["http://localhost:5173", "http://localhost:5174"], // Allow all origins for development purposes
        credentials: true, // Allow credentials (cookies, authorization headers, etc.)
    })
);
app.use(cookieParser()); // Middleware to parse cookies

// Verify website status
app.get(
    "/",
    catchErrors(async (_req, res, _next) => {
        return res.status(httpStatus.OK).json({
            message: "Website is up and running!",
        });
    })
);

// Authenticate user login
app.use("/api/auth", authRoutes);

// Protected routes (Each route requires authentication)
app.use("/api/users", authenticate, userRoutes); // User routes

app.use("/api/events", authenticate, eventRoutes); // Event routes

app.use("/api/requests", authenticate, requestRoutes); // Request routes

app.use("/api/sessions", authenticate, sessionRoutes); // Session routes

app.use("/api/invitation", invitationRoutes); // Invitation routes

app.use ("/api/notification", notificationRoutes); // Notification routes

app.use("/api/discussions", authenticate, discussionRoutes); // Discussion routes

app.use("/api/messages", authenticate, messagesRoutes); // Message routes

app.use("/api/groups", authenticate, groupRoutes); // Group routes

app.use("/api/stats", statisticsRouter); // Statistics routes

app.use("/api/setting", authenticate, settingRoutes); // admin/setting routes

// This serves everything under /uploads
// // Conditionally attach multer middleware only on POST /api/events
// app.use(
//   "/api/events",
//   authenticate,
//   (req, res, next) => {
//     if (req.method === "POST") {
//       return upload.single("events")(req, res, next);
//     }
//     next();
//   },
//   eventRoutes
// );
app.use(
    "/uploads/avatars",
    express.static(path.join(__dirname, "../uploads/avatars"))
);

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
