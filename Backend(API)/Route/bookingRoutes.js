const express = require('express');
const router = express.Router();
const { getUserBookings } = require('../Controller/bookingController');

router.get('/:userId', getUserBookings);

module.exports = router;