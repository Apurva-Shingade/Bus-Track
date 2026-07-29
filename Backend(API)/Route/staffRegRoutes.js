// Backend(API)/Route/staffRegRoutes.js
const express = require('express');
const router = express.Router();
const { registerStaff } = require('../Controller/staffRegController');

// POST route for staff registration
router.post('/register', registerStaff);

module.exports = router;