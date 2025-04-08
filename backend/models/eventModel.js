const mongoose = require('mongoose');

// New Schema object
const Scheme = mongoose.Schema;

const eventSchema = new Scheme({
    name: {
        type: String,
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    }
});

// Export the model in the DB which uses eventSchema in the collection 'events'
module.exports = mongoose.model('Event', eventSchema);