const Student = require('../models/Student');

// @desc    Get all students
// @route   GET /api/students
// @access  Private (Warden, Admin)
const getStudents = async (req, res) => {
  try {
    const students = await Student.find({}).populate('userId', 'name email role');
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStudents };
