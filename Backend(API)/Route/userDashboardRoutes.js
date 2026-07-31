const express = require('express');
const router = express.Router();
const { getUserDashboardProfile } = require('../Controller/userDashboardController');

router.get('/profile/:userId', getUserDashboardProfile);

module.exports = router;