const mongoose = require('mongoose');

// New Schema object
const Scheme = mongoose.Schema;

const UserSchema = new Scheme({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
    dateOfBirth: {
        type: Date,
        required: true,
    },
}, {
    timestamps: true
})

// Export the model in the DB which uses eventSchema in the collection 'events'
module.exports = mongoose.model('Users', UserSchema);