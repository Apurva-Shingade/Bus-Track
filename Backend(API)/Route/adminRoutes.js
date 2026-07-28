const express = require('express');
const router = express.Router();
const { getMetrics, getPendingApprovals, getFleetStatus } = require('../Controller/adminController');

// Admin endpoints
router.get('/metrics', getMetrics);
router.get('/approvals', getPendingApprovals);
router.get('/fleet', getFleetStatus);

module.exports = router;