const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Ref to User since Student is an extension, simplifies auth queries
    required: true,
  },
  roomNumber: {
    type: String,
    required: true,
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  type: {
    type: String,
    enum: [
      'air_conditioning',
      'carpentry',
      'civil',
      'electrical',
      'fire_alarm',
      'horticulture',
      'housekeeping',
      'mechanical',
      'mess',
      'security',
    ],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Open', 'In Progress', 'Resolved'],
    default: 'Open',
  },
  maintenanceNotes: {
    type: String,
    default: '',
  },
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
