const express = require('express');
const router = express.Router();
const { 
    register, 
    login, 
    getMe, 
    updateDetails 
} = require('../controllers/authController');

// Import the protect middleware we created earlier
const { protect } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);

// Protected routes (User must be logged in)
router.get('/me', protect, getMe);
router.put('/updatedetails', protect, updateDetails);

module.exports = router;