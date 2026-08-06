const express = require('express');
const router = express.Router();

// Import controllers
const { 
  getRoutes, 
  createRoute, 
  getFleetStatus, 
  updateLiveLocation,
  deleteRoute
} = require('../Controller/routeController');

// GET request for Users to search routes
router.get('/', getRoutes);

// POST request for Admins to add new routes
router.post('/', createRoute);

// GET request for Admin Dashboard & Live Trackers to fetch active fleets
router.get('/fleet-status', getFleetStatus);

// POST request for Socket.IO location updates
router.post('/update-location', updateLiveLocation);

// Delete a route entirely (End Journey)
router.delete('/:busNumber', deleteRoute);

module.exports = router;