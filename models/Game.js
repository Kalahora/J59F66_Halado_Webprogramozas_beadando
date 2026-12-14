const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
    user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    platform: {
        type: String,
        required: true,
        trim: true
    },
    genre: {
        type: String,
        required: true,
        trim: true
    },
    releaseYear: {
        type: Number,
        required: true,
        min: 1950,
        max: new Date().getFullYear()
    },
    status: {
        type: String,
        required: true,
        enum: ['Not Started', 'Playing', 'Completed', 'Abandoned']
    }
});

module.exports = mongoose.model('Game', gameSchema);