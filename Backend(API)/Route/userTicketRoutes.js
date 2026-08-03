const express = require('express');
const router = express.Router();
const { getMyTickets } = require('../Controller/userTicketController');

router.get('/user/:userId', getMyTickets);

module.exports = router;