const express = require('express');
const router = express.Router();
const { submitContactForm } = require('../Controller/contactController');

// Ensure submitContactForm is a valid function
router.post('/', submitContactForm);

// MUST export the router instance
module.exports = router;