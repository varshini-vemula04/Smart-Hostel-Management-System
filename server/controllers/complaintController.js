const Complaint = require('../models/Complaint');
const Maintenance = require('../models/Maintenance');
const Student = require('../models/Student');

// @desc    Create new complaint
// @route   POST /api/complaints
// @access  Private (Student)
const createComplaint = async (req, res) => {
  try {
    const { type, description } = req.body;
    
    // Get student room number
    const student = await Student.findOne({ userId: req.user._id });
    if (!student) {
      return res.status(404).json({ message: 'Student profile not found' });
    }

    const complaint = new Complaint({
      studentId: req.user._id,
      roomNumber: student.roomNumber,
      type,
      description,
    });

    const createdComplaint = await complaint.save();
    res.status(201).json(createdComplaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all complaints
// @route   GET /api/complaints
// @access  Private
const getComplaints = async (req, res) => {
  try {
    let complaints;
    if (req.user.role === 'Student') {
      complaints = await Complaint.find({ studentId: req.user._id }).sort({ createdAt: -1 });
    } else if (req.user.role === 'Warden' || req.user.role === 'Admin') {
      complaints = await Complaint.find({}).populate('studentId', 'name email').populate('assignedTo', 'name email').sort({ createdAt: -1 });
    } else if (req.user.role === 'Maintenance') {
      // Find assigned complaints using the assignedTo field for cleaner querying
      complaints = await Complaint.find({ assignedTo: req.user._id })
        .populate('studentId', 'name email')
        .populate('assignedTo', 'name email')
        .sort({ createdAt: -1 });
    }
    
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Assign complaint to maintenance staff
// @route   POST /api/complaints/:id/assign
// @access  Private (Warden/Admin)
const assignComplaint = async (req, res) => {
  try {
    const { staffId } = req.body;
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    // Upsert: if already assigned, update rather than create duplicate
    await Maintenance.findOneAndUpdate(
      { complaintId: complaint._id },
      { staffId, status: 'Assigned' },
      { upsert: true, new: true }
    );

    // Use findByIdAndUpdate to avoid Mongoose re-validating unchanged fields
    // (e.g. old 'type' values that pre-date the current enum)
    await Complaint.findByIdAndUpdate(
      req.params.id,
      { assignedTo: staffId, status: 'In Progress' },
      { runValidators: false }
    );

    res.status(201).json({ message: 'Complaint assigned successfully' });
  } catch (error) {
    console.error('assignComplaint error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update complaint status
// @route   PUT /api/complaints/:id/status
// @access  Private (Warden, Maintenance)
const updateComplaintStatus = async (req, res) => {
  try {
    const { status, maintenanceNotes } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status is required' });
    }

    // Build update payload
    const updateFields = { status };
    if (maintenanceNotes !== undefined) updateFields.maintenanceNotes = maintenanceNotes;

    // Use findByIdAndUpdate to avoid Mongoose re-validating unchanged fields
    // (e.g. old 'type' values that pre-date the current enum)
    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      updateFields,
      { new: true, runValidators: false }
    );

    if (!updatedComplaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    // If maintenance resolves it, update their assignment record too
    if (req.user.role === 'Maintenance') {
      await Maintenance.findOneAndUpdate(
        { complaintId: updatedComplaint._id, staffId: req.user._id },
        { status: status === 'Resolved' ? 'Completed' : 'In Progress' }
      );
    }

    res.json(updatedComplaint);
  } catch (error) {
    console.error('updateComplaintStatus error:', error.message);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createComplaint, getComplaints, assignComplaint, updateComplaintStatus };
