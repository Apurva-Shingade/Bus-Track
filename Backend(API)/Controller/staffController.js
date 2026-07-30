const Staff = require("../Model/Staff");

// Add Staff
const addStaff = async (req, res) => {
  try {
    const { staffId, password } = req.body;

    const existingStaff = await Staff.findOne({ staffId });

    if (existingStaff) {
      return res.status(400).json({
        success: false,
        message: "Staff already exists",
      });
    }

    const newStaff = new Staff({
      staffId,
      password,
    });

    await newStaff.save();

    res.status(201).json({
      success: true,
      message: "Staff Added Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Staff Login
const login = async (req, res) => {
  try {
    const { staffId, password } = req.body;

    const staff = await Staff.findOne({ staffId });

    if (!staff) {
      return res.status(404).json({
        success: false,
        message: "Staff ID not found",
      });
    }

    if (staff.password !== password) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password",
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
  addStaff,
  login,
};