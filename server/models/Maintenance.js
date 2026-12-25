const mongoose = require('mongoose');

const maintenanceSchema = new mongoose.Schema({
  complaintId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Complaint',
    required: true,
  },
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['Assigned', 'In Progress', 'Completed'],
    default: 'Assigned',
  },
  remarks: {
    type: String,
  },
}, { timestamps: true });

module.exports = mongoose.model('Maintenance', maintenanceSchema);
