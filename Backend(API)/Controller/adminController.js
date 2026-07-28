const BusRoute = require('../Model/BusRoute');
const Approval = require('../Model/Approval');

// @desc    Get top-level dashboard metrics
// @route   GET /api/admin/metrics
// @access  Private/Admin
const getMetrics = async (req, res) => {
  try {
    // In a real app, these would be aggregations from your DB.
    // We are mocking the counts here based on your UI design.
    const metrics = {
      activeGovtGps: 142,
      activeDrivers: 89,
      passengersTravelling: 1204,
      boardingNow: 76
    };
    
    res.status(200).json({ success: true, data: metrics });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get pending approvals
// @route   GET /api/admin/approvals
// @access  Private/Admin
const getPendingApprovals = async (req, res) => {
  try {
    const approvals = await Approval.find({ status: 'Pending' }).limit(4);
    res.status(200).json({ success: true, data: approvals });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get live fleet status for the table
// @route   GET /api/admin/fleet
// @access  Private/Admin
const getFleetStatus = async (req, res) => {
  try {
    const fleet = await BusRoute.find().select('-price -seatsAvailable -duration');
    res.status(200).json({ success: true, data: fleet });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = { getMetrics, getPendingApprovals, getFleetStatus };