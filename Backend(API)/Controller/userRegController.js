const CommuterAccount = require('../Model/CommuterAccount');
const bcrypt = require('bcryptjs');

// @desc    Register a new user with hashed password
// @route   POST /api/user-registration
const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, mobileNumber, email, password } = req.body;

    if (!firstName || !lastName || !mobileNumber || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: 'All fields are required.' 
      });
    }

    const cleanMobile = mobileNumber.trim().replace(/\s+/g, '');

    // Check if phone or email already exists
    const existingUser = await CommuterAccount.findOne({ 
      $or: [{ mobileNumber: cleanMobile }, { email: email.toLowerCase() }] 
    });

    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        message: 'An account with this mobile number or email already exists.' 
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user record
    const newUser = await CommuterAccount.create({
      firstName,
      lastName,
      mobileNumber: cleanMobile,
      email: email.toLowerCase(),
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: 'Account created successfully!',
      userId: newUser._id
    });

  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: 'Registration failed', 
      error: error.message 
    });
  }
};

module.exports = { registerUser };