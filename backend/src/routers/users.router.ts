import express from 'express';
import {
  getCurrentUser,
  getUserById,
  getUserByName,
  createUser,
  deleteUser,
  updateUser,
} from '../controllers/users.controller';

const router = express.Router();

// Let the controller handle the response
router.get('/me', getCurrentUser);
router.get('/id/:id', getUserById);
router.get('/name/:name', getUserByName);
router.post('/create', createUser)
router.delete('/delete/:id', deleteUser);
router.patch('/update/:id', updateUser);

export default router;
