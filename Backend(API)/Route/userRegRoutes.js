// Backend(API)/Route/userRegRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser } = require('../Controller/userRegController');

// POST route for user registration
router.post('/register', registerUser);

module.exports = router;