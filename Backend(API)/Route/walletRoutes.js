const express = require('express');
const router = express.Router();
const { getWalletDetails, redeemPoints } = require('../Controller/walletController');

router.get('/:userId', getWalletDetails);
router.post('/redeem', redeemPoints);

module.exports = router;