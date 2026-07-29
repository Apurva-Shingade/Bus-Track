const User = require("../Model/User");

// Send OTP
const sendOTP = async (req, res) => {
  try {
    const { mobile } = req.body;

    if (!mobile) {
      return res.status(400).json({
        success: false,
        message: "Mobile number is required",
      });
    }

    // Demo OTP
    const otp = "1234";

    let user = await User.findOne({ mobile });

    if (!user) {
      user = new User({
        mobile,
        otp,
      });
    } else {
      user.otp = otp;
    }

    await user.save();

    res.status(200).json({
      success: true,
      message: "OTP Sent Successfully",
      otp, // Demo project साठी
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// module.exports = {
//   sendOTP,
// };
// Verify OTP
const verifyOTP = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const user = await User.findOne({ mobile });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login Successful",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  sendOTP,
  verifyOTP,
};