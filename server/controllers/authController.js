const User = require('../models/User');
const Student = require('../models/Student');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password, role, roomNumber, contact } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const requestedRole = role || 'Student';
    const isPrivilegedRole = ['Warden', 'Maintenance', 'Admin'].includes(requestedRole);

    // Privileged roles are saved as 'Pending' until approved by Admin
    const user = await User.create({
      name,
      email,
      password,
      role: isPrivilegedRole ? 'Pending' : 'Student',
      requestedRole: isPrivilegedRole ? requestedRole : null,
      approvalStatus: isPrivilegedRole ? 'Pending' : 'Approved',
    });

    if (user) {
      // If student, create student profile
      if (!isPrivilegedRole) {
        if (!roomNumber || !contact) {
          await User.findByIdAndDelete(user._id);
          return res.status(400).json({ message: 'Room number and contact are required for students' });
        }
        await Student.create({ userId: user._id, roomNumber, contact });

        // Auto-login student
        return res.status(201).json({
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          token: generateToken(user._id),
        });
      }

      // For privileged roles, return a "pending" response (no token)
      return res.status(201).json({
        pending: true,
        message: `Your registration as ${requestedRole} has been submitted. Please wait for Admin approval before logging in.`,
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      // Block login if account is still pending approval
      if (user.approvalStatus === 'Pending') {
        return res.status(403).json({
          message: `Your account is pending Admin approval. You requested the role: ${user.requestedRole}. Please wait.`,
        });
      }

      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
// @access  Private
const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (user) {
      let profile = { ...user._doc };
      if (user.role === 'Student') {
        const studentInfo = await Student.findOne({ userId: user._id });
        if (studentInfo) profile.studentInfo = studentInfo;
      }
      res.json(profile);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { registerUser, loginUser, getUserProfile };
