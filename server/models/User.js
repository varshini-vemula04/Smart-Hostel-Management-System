const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    enum: ['Student', 'Warden', 'Maintenance', 'Admin', 'Pending'],
    default: 'Student',
  },
  speciality: {
    type: String,
    enum: ['Air Conditioning', 'Carpentry', 'Civil', 'Electrical', 'Fire Alarm & Fire Fittings', 'Horticulture', 'Housekeeping', 'Mechanical', null],
    default: null,
  },
  requestedRole: {
    type: String,
    enum: ['Warden', 'Maintenance', 'Admin', null],
    default: null,
  },
  approvalStatus: {
    type: String,
    enum: ['Approved', 'Pending', 'Rejected'],
    default: 'Approved', // Students are auto-approved
  },
}, { timestamps: true });

// Password hash middleware
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next(); // CRITICAL: return here to stop further execution
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Match password
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
