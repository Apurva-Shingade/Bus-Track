const CommuterAccount = require('../Model/CommuterAccount');

// @desc    Fetch profile details for dashboard
// @route   GET /api/user-dashboard/profile/:userId
const getUserDashboardProfile = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await CommuterAccount.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User profile not found.' 
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: user._id,
        name: `${user.firstName} ${user.lastName}`.trim(),
        mobileNumber: user.mobileNumber,
        email: user.email,
        initial: user.firstName ? user.firstName.charAt(0).toUpperCase() : 'U'
      }
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error while fetching dashboard data', 
      error: error.message 
    });
  }
};

module.exports = { getUserDashboardProfile };