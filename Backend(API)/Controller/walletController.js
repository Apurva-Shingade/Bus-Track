const Wallet = require('../Model/Wallet');

// 1. @desc Get user wallet balance and transaction history
// @route GET /api/wallet/:userId
const getWallet = async (req, res) => {
  try {
    const { userId } = req.params;
    
    let wallet = await Wallet.findOne({ userId });

    // Seed a mock wallet for testing if one doesn't exist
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
            points: 50,
            type: 'debit',
            date: new Date('2026-06-20')
          },
          {
            title: 'Crowd Level Reporting Bonus',
            description: 'Route 43 (Swargate)',
            points: 5,
            type: 'credit',
            date: new Date('2026-06-18')
          }
        ]
      });
    }

    // Sort transactions by newest first
    wallet.transactions.sort((a, b) => b.date - a.date);

    res.status(200).json({ success: true, data: wallet });
  } catch (error) {
    console.error("Wallet Fetch Error:", error);
    res.status(500).json({ success: false, message: 'Server Error fetching wallet data' });
  }
};

// 2. @desc Add points to a user's wallet
// @route POST /api/wallet/add-points
const addPoints = async (req, res) => {
  try {
    const { userId, points, title, description } = req.body;

    let wallet = await Wallet.findOne({ userId });

    if (!wallet) {
      return res.status(404).json({ success: false, message: 'Wallet not found for this user.' });
    }

    // Increase the balance
    wallet.balance += Number(points);

    // Add the new credit transaction to history
    wallet.transactions.push({
      title: title || 'Points Credited',
      description: description || 'Earned via app activity',
      points: Number(points),
      type: 'credit',
      date: new Date()
    });

    await wallet.save();
    wallet.transactions.sort((a, b) => b.date - a.date);

    res.status(200).json({ success: true, message: `${points} points added successfully!`, data: wallet });
  } catch (error) {
    console.error("Add Points Error:", error);
    res.status(500).json({ success: false, message: 'Server Error adding points' });
  }
};

// 3. @desc Redeem points for a pass (deducts from balance)
// @route POST /api/wallet/redeem
const redeemPoints = async (req, res) => {
  try {
    const { userId, points, title, description } = req.body;

    let wallet = await Wallet.findOne({ userId });

    if (!wallet) {
      return res.status(404).json({ success: false, message: 'Wallet not found.' });
    }

    if (wallet.balance < points) {
      return res.status(400).json({ success: false, message: 'Insufficient points balance.' });
    }

    // Deduct points
    wallet.balance -= Number(points);

    // Add the debit transaction to history
    wallet.transactions.push({
      title: title || 'Pass Redemption',
      description: description || 'Points redeemed for travel pass',
      points: Number(points),
      type: 'debit',
      date: new Date()
    });

    await wallet.save();
    wallet.transactions.sort((a, b) => b.date - a.date);

    res.status(200).json({ success: true, message: 'Pass redeemed successfully!', data: wallet });
  } catch (error) {
    console.error("Redeem Points Error:", error);
    res.status(500).json({ success: false, message: 'Server Error during redemption' });
  }
};

// Export ALL functions
module.exports = {
  getWallet,
  addPoints,
  redeemPoints
};