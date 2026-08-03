const express = require('express');
const router = express.Router();

const { getWallet, addPoints, redeemPoints } = require('../Controller/walletController');

router.get('/:userId', getWallet);
router.post('/add-points', addPoints);

// --- NEW ROUTE ---
router.post('/redeem', redeemPoints);

module.exports = router;