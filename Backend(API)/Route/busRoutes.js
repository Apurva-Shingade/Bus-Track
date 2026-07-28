const express = require('express');
const router = express.Router();
const { getRoutes, createRoute } = require('../Controller/routeController');

// GET request for Users to search
router.get('/', getRoutes);

// POST request for Admins to add new routes
router.post('/', createRoute);

module.exports = router;