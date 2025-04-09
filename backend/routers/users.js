const express = require('express');
const {
    getAllUsers,
    getUserById,
    getUserByName,
    createUser,
    deleteUser,
    updateUser
} = require('../controller/userController');
const router = express.Router();

// GET all users
router.get('/', getAllUsers);

// GET a single user by ... 
router.get('/:id', getUserById); // By ID
router.get('/:name', getUserByName); // By name

// CREATE new user
router.post('/create', createUser);

// DELETE a user by ID
router.delete('/delete/:id', deleteUser);

// UPDATE a user by ID
router.patch('/update/:id', updateUser);

module.exports = router;