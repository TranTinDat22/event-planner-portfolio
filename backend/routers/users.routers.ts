import express, { Request, Response } from 'express';
import {
  getAllUsers,
  getUserById,
  getUserByName,
  createUser,
  deleteUser,
  updateUser
} from '../controllers/user.controller';

const router = express.Router();

// GET all users
router.get('/', async (req: Request, res: Response) => {
  try {
    const users = await getAllUsers(req, res);
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users' });
  }
});

// GET a single user by ID
router.get('/id/:id', async (req: Request, res: Response) => {
  try {
    const user = await getUserById(req.body.id, res);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user by ID' });
  }
});

// GET a single user by name
router.get('/name/:name', async (req: Request, res: Response) => {
  try {
    const user = await getUserByName(req.body.name, res);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user by name' });
  }
});

// CREATE a new user
router.post('/create', async (req: Request, res: Response) => {
  try {
    const newUser = await createUser(req.body, res);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: 'Error creating user' });
  }
});

// DELETE a user by ID
router.delete('/delete/:id', async (req: Request, res: Response) => {
  try {
    await deleteUser(req.body.id, res);
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ message: 'Error deleting user' });
  }
});

// UPDATE a user by ID
router.patch('/update/:id', async (req: Request, res: Response) => {
  try {
    const updatedUser = await updateUser(req.params.id, req.body);
    if (updatedUser) {
      res.json(updatedUser);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error updating user' });
  }
});

export default router;
