const BusRoute = require('../Model/BusRoute');
const Approval = require('../Model/Approval');

// @desc    Get top-level dashboard metrics
// @route   GET /api/admin/metrics
// @access  Private/Admin
const getMetrics = async (req, res) => {
  try {
    const UserTicket = require('../Model/UserTicket');
    const PassengerRequest = require('../Model/PassengerRequest');

    const activeGovtGps = await BusRoute.countDocuments({ status: 'LIVE', operator: { $regex: /msrtc|govt/i } });
    const activeDrivers = await BusRoute.countDocuments({ status: 'LIVE', gpsTier: { $regex: /staff/i } });
    const tickets = await UserTicket.find({ status: 'Upcoming' });
    const passengersTravelling = tickets.reduce((acc, ticket) => acc + (ticket.seats || 1), 0);
    const boardingNow = await PassengerRequest.countDocuments({ status: 'Pending' });

    const metrics = {
      activeGovtGps: activeGovtGps || 0,
      activeDrivers: activeDrivers || 0,
      passengersTravelling: passengersTravelling || 0,
      boardingNow: boardingNow || 0
    };
    
    res.status(200).json({ success: true, data: metrics });
  } catch (error) {
    console.error(error);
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