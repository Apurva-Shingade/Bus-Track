const Wallet = require('../Model/Wallet');

// @desc    Get user wallet balance and transaction history
// @route   GET /api/wallet/:userId
const getWalletDetails = async (req, res) => {
  try {
    const { userId } = req.params;
    let wallet = await Wallet.findOne({ userId });

    if (!wallet) {
      wallet = await Wallet.create({
        userId,
        balance: 240,
        transactions: [
          {
            title: 'Crowdsourcing GPS Rebate',
            description: 'Live Tracking (PVT-PUN-BOM-88)',
            points: 20,
            type: 'credit',
            date: new Date('2026-06-23')
          },
          {
            title: 'Private Bus Ticket Redemption',
            description: 'Neeta Travels (Pune to Mumbai)',
            points: -50,
            type: 'debit',
            date: new Date('2026-06-20')
          }
        ]
      });
    }

    res.status(200).json({ success: true, data: wallet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Redeem points for pass
// @route   POST /api/wallet/redeem
const redeemPoints = async (req, res) => {
  try {
    const { userId, pointsToRedeem } = req.body;
    const wallet = await Wallet.findOne({ userId });

    if (!wallet) {
      return res.status(404).json({ success: false, message: 'Wallet not found' });
    }

    if (wallet.balance < pointsToRedeem) {
      return res.status(400).json({ success: false, message: 'Insufficient points balance' });
    }

    wallet.balance -= pointsToRedeem;
    wallet.transactions.unshift({
      title: 'Pass Redemption',
      description: 'Standard Travel Pass Executed',
      points: -pointsToRedeem,
      type: 'debit',
      date: new Date()
    });

    await wallet.save();

    res.status(200).json({
      success: true,
      message: 'Points redeemed successfully!',
      data: wallet
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { getWalletDetails, redeemPoints };