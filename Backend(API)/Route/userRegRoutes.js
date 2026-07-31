const express = require('express');
const router = express.Router();
const { registerUser } = require('../Controller/userRegController');

// Handles both root route and explicitly appended path
router.post('/', registerUser);
router.post('/register', registerUser);

module.exports = router;