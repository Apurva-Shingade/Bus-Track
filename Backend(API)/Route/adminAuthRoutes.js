const express = require('express');
const router = express.Router();

// Import exclusively from the new auth controller
const { loginAdmin } = require('../Controller/adminAuthController');

// POST request for Admin Login
router.post('/login', loginAdmin);

module.exports = router;