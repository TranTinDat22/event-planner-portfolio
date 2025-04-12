var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import express from 'express';
import { getAllUsers, getUserById, getUserByName, createUser, deleteUser, updateUser } from '../controllers/user.controller.ts';
const router = express.Router();
// GET all users
router.get('/', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const users = yield getAllUsers(req, res);
        res.json(users);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching users' });
    }
}));
// GET a single user by ID
router.get('/id/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield getUserById(req.body.id, res);
        if (user) {
            res.json(user);
        }
        else {
            res.status(404).json({ message: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching user by ID' });
    }
}));
// GET a single user by name
router.get('/name/:name', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield getUserByName(req.body.name, res);
        if (user) {
            res.json(user);
        }
        else {
            res.status(404).json({ message: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching user by name' });
    }
}));
// CREATE a new user
router.post('/create', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const newUser = yield createUser(req.body, res);
        res.status(201).json(newUser);
    }
    catch (error) {
        res.status(500).json({ message: 'Error creating user' });
    }
}));
// DELETE a user by ID
router.delete('/delete/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield deleteUser(req.body.id, res);
        res.status(204).end();
    }
    catch (error) {
        res.status(500).json({ message: 'Error deleting user' });
    }
}));
// UPDATE a user by ID
router.patch('/update/:id', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const updatedUser = yield updateUser(req.body.id, req.body);
        if (updatedUser) {
            res.json(updatedUser);
        }
        else {
            res.status(404).json({ message: 'User not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: 'Error updating user' });
    }
}));
export default router;
//# sourceMappingURL=users.routers.js.map