const express = require('express');
const router = express.Router();

// Import from the newly renamed controller
const { 
  addPassengerRequest, 
  getPendingApprovals, 
  approveRequest, 
  rejectRequest 
} = require('../Controller/passengerRequestController');

router.post('/add', addPassengerRequest);
router.get('/pending', getPendingApprovals);
router.put('/approve/:id', approveRequest);
router.put('/reject/:id', rejectRequest);

module.exports = router;