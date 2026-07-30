// Backend(API)/Controller/userRegController.js
const CommuterAccount = require('../Model/CommuterAccount');
const bcrypt = require('bcryptjs');

// @desc    Register a new commuter/user
// @route   POST /api/user-registration/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { firstName, lastName, mobileNumber, email, password } = req.body;

    // 1. Check if user already exists in this collection
    const userExists = await CommuterAccount.findOne({ 
      $or: [{ email }, { mobileNumber }] 
    });

    if (userExists) {
      return res.status(400).json({ 
        success: false, 
        message: 'An account with this Email or Mobile Number already exists.' 
      });
    }

    // 2. Hash the password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create the new user
    const newUser = await CommuterAccount.create({
      firstName,
      lastName,
      mobileNumber,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: 'Account created successfully! You can now log in.',
      data: {
        id: newUser._id,
        name: `${newUser.firstName} ${newUser.lastName}`,
        email: newUser.email
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

module.exports = { registerUser };