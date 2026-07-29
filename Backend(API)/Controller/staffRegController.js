// Backend(API)/Controller/staffRegController.js
const StaffAccount = require('../Model/StaffAccount');
const bcrypt = require('bcryptjs');

// @desc    Register a new staff member
// @route   POST /api/staff-registration/register
// @access  Public
const registerStaff = async (req, res) => {
  try {
    const { 
      firstName, lastName, employeeId, mobileNumber, 
      workEmail, department, designation, password 
    } = req.body;

    // 1. Check if staff member already exists in this collection
    const staffExists = await StaffAccount.findOne({ 
      $or: [{ workEmail }, { employeeId }] 
    });

    if (staffExists) {
      return res.status(400).json({ 
        success: false, 
        message: 'Staff member with this Email or Employee ID already exists.' 
      });
    }

    // 2. Hash the password securely
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 3. Create the staff member
    const newStaff = await StaffAccount.create({
      firstName,
      lastName,
      employeeId,
      mobileNumber,
      workEmail,
      department,
      designation,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: 'Registration successful. Pending Admin Approval.',
      data: {
        id: newStaff._id,
        name: `${newStaff.firstName} ${newStaff.lastName}`,
        employeeId: newStaff.employeeId,
        status: newStaff.status
      }
    });

  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

module.exports = { registerStaff };