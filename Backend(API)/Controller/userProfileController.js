const CommuterAccount = require('../Model/CommuterAccount');

// @desc    Get user profile details for editing
// @route   GET /api/user/profile/:id
const getProfile = async (req, res) => {
  try {
    const user = await CommuterAccount.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

// @desc    Update user profile details
// @route   PUT /api/user/profile/:id
const updateProfile = async (req, res) => {
  try {
    const { fullName, dob, email, mobileNumber, homeAddress, city, pincode, removeImage } = req.body;

    const nameParts = fullName ? fullName.trim().split(' ') : ['', ''];
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    const updateData = { firstName, lastName, dob, email, mobileNumber, homeAddress, city, pincode };

    if (req.file) {
      updateData.profileImage = `/uploads/profiles/${req.file.filename}`;
    } else if (removeImage === 'true') {
      updateData.profileImage = '';
    }

    const updatedUser = await CommuterAccount.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!updatedUser) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully!',
      data: updatedUser
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

module.exports = { getProfile, updateProfile };