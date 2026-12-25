const User = require('../models/User');
const Student = require('../models/Student');

// @desc    Get users (approved, non-pending only)
// @route   GET /api/users
// @access  Private (Warden, Admin)
const getUsers = async (req, res) => {
  try {
    // Exclude only users who are explicitly Pending — this includes old users
    // who were created before the approvalStatus field was added
    const filter = { approvalStatus: { $ne: 'Pending' }, role: { $ne: 'Pending' } };
    if (req.query.role) {
      filter.role = req.query.role;
    }
    const users = await User.find(filter).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all pending approval requests
// @route   GET /api/users/pending
// @access  Private/Admin
const getPendingUsers = async (req, res) => {
  try {
    const users = await User.find({ approvalStatus: 'Pending' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Approve a pending user
// @route   PUT /api/users/:id/approve
// @access  Private/Admin
const approveUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.approvalStatus !== 'Pending') {
      return res.status(400).json({ message: 'User is not pending approval' });
    }

    // Use findByIdAndUpdate to avoid triggering the password pre-save hook
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          role: user.requestedRole,
          approvalStatus: 'Approved',
        },
        $unset: { requestedRole: '' },
      },
      { new: true }
    );

    res.json({ message: `User approved as ${updatedUser.role}` });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reject a pending user (delete their account)
// @route   DELETE /api/users/:id/reject
// @access  Private/Admin
const rejectUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.approvalStatus !== 'Pending') {
      return res.status(400).json({ message: 'User is not pending approval' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User registration rejected and removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user role
// @route   PUT /api/users/:id/role
// @access  Private/Admin
const updateUserRole = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (user.role === 'Admin') {
      return res.status(403).json({ message: 'Cannot modify another Admin account' });
    }
    user.role = req.body.role || user.role;
    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    if (user.role === 'Admin') {
      return res.status(403).json({ message: 'Cannot delete an Admin account' });
    }
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user speciality (for Maintenance staff)
// @route   PUT /api/users/:id/speciality
// @access  Private/Admin
const updateSpeciality = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role !== 'Maintenance') {
      return res.status(400).json({ message: 'Speciality can only be set for Maintenance staff' });
    }
    await User.findByIdAndUpdate(req.params.id, { speciality: req.body.speciality || null });
    res.json({ message: 'Speciality updated' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsers, getPendingUsers, approveUser, rejectUser, updateUserRole, updateSpeciality, deleteUser };
