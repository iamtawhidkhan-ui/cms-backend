const express = require('express');
const router = express.Router();
const { 
    getCourses, 
    getCourse, 
    createCourse, 
    updateCourse, 
    deleteCourse 
} = require('../controllers/courseController');

// Import the protection middleware
const { protect } = require('../middleware/authMiddleware');

// Public Routes (Anyone can see courses)
router.get('/', getCourses);
router.get('/:id', getCourse);

// Protected Routes (Must be logged in to change data)
router.post('/', protect, createCourse);
router.put('/:id', protect, updateCourse);
router.delete('/:id', protect, deleteCourse);

module.exports = router;