const express = require('express');
const router = express.Router();
const { createComplaint, getComplaints, assignComplaint, updateComplaintStatus } = require('../controllers/complaintController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, authorize('Student'), createComplaint)
  .get(protect, getComplaints);

router.post('/:id/assign', protect, authorize('Warden', 'Admin'), assignComplaint);
router.put('/:id/status', protect, authorize('Warden', 'Admin', 'Maintenance'), updateComplaintStatus);

module.exports = router;
