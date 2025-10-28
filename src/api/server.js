const express = require('express');
const cors = require('cors');
const dataStore = require('../utils/dataStore');

const app = express();
const PORT = process.env.API_PORT || 3000;

// Middleware
app.use(cors()); // Allow cross-origin requests
app.use(express.json());

// API Routes

// Get all users
app.get('/api/users', (req, res) => {
    const users = dataStore.getAllUsers();
    res.json({
        success: true,
        count: users.length,
        data: users
    });
});

// Get specific user by ID
app.get('/api/users/:userId', (req, res) => {
    const user = dataStore.getUser(req.params.userId);
    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }
    res.json({
        success: true,
        data: user
    });
});

// Get all users as object (userId as key)
app.get('/api/users-object', (req, res) => {
    const users = dataStore.getAllUsersObject();
    res.json({
        success: true,
        data: users
    });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'API is running',
        timestamp: new Date().toISOString()
    });
});

// Start server
function startServer() {
    app.listen(PORT, () => {
        console.log(`🚀 API Server running on http://localhost:${PORT}`);
        console.log(`📡 Endpoints:`);
        console.log(`   - GET http://localhost:${PORT}/api/users`);
        console.log(`   - GET http://localhost:${PORT}/api/users/:userId`);
        console.log(`   - GET http://localhost:${PORT}/api/users-object`);
        console.log(`   - GET http://localhost:${PORT}/api/health`);
    });
}

module.exports = { startServer, app };
