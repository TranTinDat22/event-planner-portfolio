import express from "express";

import {
  getCurrentUser,
  getUserById,
  getUserByName,
  createUser,
  deleteUser,
  updateUser,
  joinEvent,
  leaveEvent, 
  changeUserPassword,
  getUserByUsername,
  getAllUsers
} from '../controllers/users.controller';

const router = express.Router();

// Let the controller handle the response
router.get("/me", getCurrentUser);
router.get("/id/:id", getUserById);
router.get("/name/:name", getUserByName);  
router.get('/all', getAllUsers);
router.get("/username/:username", getUserByUsername);
router.post("/create", createUser);
router.delete("/delete/:id", deleteUser);
router.patch("/update/:id", updateUser);

// Join and Leave events routes
router.post('/join/:eventId', joinEvent);
router.post('/leave/:eventId', leaveEvent); 

//Update password 
router.patch("/password/:id", changeUserPassword)

export default router;
