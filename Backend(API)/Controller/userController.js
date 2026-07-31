const CommuterAccount = require('../Model/CommuterAccount');
const bcrypt = require('bcryptjs');

// @desc    Login user using mobile number and password
// @route   POST /api/user/login
const loginUser = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide both mobile number and password.' 
      });
    }

    // Clean phone number format
    const cleanMobile = mobile.trim().replace(/\s+/g, '');

    // Check if user exists
    const user = await CommuterAccount.findOne({ mobileNumber: cleanMobile });
    if (!user) {
      return res.status(400).json({ 
        success: false, 
        message: 'No account found with this mobile number.' 
      });
    }

    // Compare password (supports hashed bcrypt and legacy entries)
    let isMatch = false;
    if (user.password.startsWith('$2a$') || user.password.startsWith('$2b$')) {
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      isMatch = (user.password === password);
    }

    if (!isMatch) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid mobile number or password.' 
      });
    }

    res.status(200).json({
      success: true,
      message: 'Login successful!',
      userId: user._id,
      data: {
        id: user._id,
        name: `${user.firstName} ${user.lastName}`.trim(),
        mobileNumber: user.mobileNumber,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Server error during login', 
      error: error.message 
    });
  }
};

module.exports = { loginUser };