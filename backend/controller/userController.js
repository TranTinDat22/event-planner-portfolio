const mongoose = require('mongoose');
const User = require('../models/userModel');

// GET all users
const getAllUsers = async (req, res) => {
    try{
        const users = await User.find({});
        res.status(200).json(users);
    } catch(error){
        res.status(400).json({ message: error.message });
    };
};

// GET a single user by ...
const getUserById = async (req, res) => { // By ID
    const user = await User.findById(req.params.id);

    try{        
        if(!user) {
            return res.status(404).json({ message: 'User not found' })
        };

        res.status(200).json(user);
    } catch(error){
        res.status(400).json({ message: error.message });
    }
};

const getUserByName = async (req, res) => { // By name
    const user = await User.find({name: req.params.name});

    try{        
        if(!user) {
            return res.status(404).json({ message: 'User not found' })
        };

        res.status(200).json(user);
    } catch(error){
        res.status(400).json({ message: error.message });
    }
};

// CREATE a new user
const createUser = async (req, res) => {
    const {name, email, password, dateOfBirth} = req.body;

    try{
        const user = await User.create({name, email, password, dateOfBirth});
        res.status(200).json(user);
    } catch(error){
        res.status(400).json({ message: error.message });
    };
};

// DELETE an user
const deleteUser = async (req, res) => {
    const { id } = req.params; // Get the user ID from the request parameters

    if(!mongoose.Types.ObjectId.isValid(id)) { // Check if the ID is valid
        return res.status(404).json({error: 'No such user'}); // Send an error message if the ID is invalid
    }

    const user = await User.findByIdAndDelete({_id: id}); // Find the user by ID and delete it

    if(!user) { // Check if the user exists
        return res.status(404).json({error: 'No such user'}); // Send an error message if the user does not exist
    }

    res.status(200).json(user); // Send the deleted user as a response
};

// PATCH (update) an user by ID
const updateUser = async (req, res) => {
    const { id } = req.params; // Get the user ID from the request parameters

    if(!mongoose.Types.ObjectId.isValid(id)) { // Check if the ID is valid
        return res.status(404).json({error: 'No such user'}); // Send an error message if the ID is invalid
    }

    const user = await User.findByIdAndUpdate({_id: id}, {
        ...req.body // Update the user with the request body
    });

    if(!user) { // Check if the user exists
        return res.status(404).json({error: 'No such user'}); // Send an error message if the user does not exist
    }

    res.status(200).json(user); // Send the updated user as a response 
};

module.exports = {
    getAllUsers,
    getUserById,
    getUserByName,
    createUser,
    deleteUser,
    updateUser
};