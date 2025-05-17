import express from "express";
import {
    getCurrentUser,
    getUserById,
    getUserByName,
    getUserByUsername,
    getAllUsers,
    createUser,
    deleteUser,
    updateUser,
    joinEvent,
    leaveEvent,
    changeUserPassword,
    getUserImage,
} from "@/controllers/users.controller";
import multer from "@/utils/multer";

const router = express.Router();

// ==================== User Routes ====================

// Get the currently authenticated user
router.get("/me", getCurrentUser);

// Get user avatar
router.get("/:id/avatar", getUserImage);

// Get user by ID
router.get("/id/:id", getUserById);

// Get user by name
router.get("/name/:name", getUserByName);

// Get user by username
router.get("/username/:username", getUserByUsername);

// Get all users
router.get("/all", getAllUsers);

// Create a new user
router.post("/create", createUser);

// Delete a user by ID
router.delete("/delete/:id", deleteUser);

// Update a user by ID
router.patch("/update/:id", multer.single("avatar") , updateUser);

// Change user password by ID
router.patch("/password/:id", changeUserPassword);

// ==================== Event Participation Routes ====================

// Join an event
router.post("/join/:eventId", joinEvent);

// Leave an event
router.post("/leave/:eventId", leaveEvent);

export default router;
