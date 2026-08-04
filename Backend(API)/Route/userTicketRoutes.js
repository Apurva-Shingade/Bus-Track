const express = require('express');
const router = express.Router();
const { getMyTickets, addTicket } = require('../Controller/userTicketController');

router.get('/user/:userId', getMyTickets);
router.post('/add', addTicket);

module.exports = router;