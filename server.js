const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser'); // Added for Requirement #2
const connectDB = require('./config/db');

// Load env variables
dotenv.config();

// Connect to the Database
connectDB();

const app = express();

// Standard Middlewares
app.use(express.json());
app.use(cookieParser()); // Added: Allows server to read/write cookies

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));

// Health Check
app.get('/health', (req, res) => {
    res.status(200).json({ success: true, message: "Server is up and running flawlessly." });
});

// 404 Handler
app.use((req, res, next) => {
    console.log(`❌ 404 Attempted: ${req.method} ${req.originalUrl}`);
    res.status(404).send(`Route ${req.method} ${req.originalUrl} not found on this server`);
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server navigating smoothly on port ${PORT} in ${process.env.NODE_ENV} mode.`);
});