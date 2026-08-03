const Admin = require('../Model/Admin');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'BusTrackSuperSecretKey2026';

// @desc Auth admin & get token
// @route POST /api/admin-auth/login
const loginAdmin = async (req, res) => {
  try {
    const { email, password, twoFactorCode } = req.body;

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    if (!twoFactorCode || twoFactorCode.length !== 6) {
      return res.status(400).json({ success: false, message: 'Valid 6-digit 2FA code is required' });
    }
    
    // Mock 2FA validation check (Use "123456" to log in)
    if (twoFactorCode !== '123456') {
      return res.status(401).json({ success: false, message: 'Invalid Two-Factor Authentication code' });
    }

    const token = jwt.sign({ id: admin._id, role: admin.role }, JWT_SECRET, {
      expiresIn: '8h', 
    });

    res.status(200).json({
      success: true,
      message: 'Admin authenticated successfully',
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        role: admin.role
      }
    });

  } catch (error) {
    console.error("Admin Login Error:", error);
    res.status(500).json({ success: false, message: 'Server error during authentication' });
  }
};

module.exports = {
  loginAdmin
};