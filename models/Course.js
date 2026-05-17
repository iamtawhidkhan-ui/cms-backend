const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a course title'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    price: {
        type: Number,
        required: [true, 'Please add a price']
    },
    duration: {
        type: String,
        required: [true, 'Please add duration']
    },
    // Updated to match assignment requirement: instructorName
    instructorName: {
        type: String,
        required: [true, 'Please add an instructor name']
    },
    // New field required by assignment
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    // New field required by assignment
    courseImage: {
        type: String,
        default: 'no-photo.jpg'
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Course', courseSchema);