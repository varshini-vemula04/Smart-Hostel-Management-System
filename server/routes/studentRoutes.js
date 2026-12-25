const express = require('express');
const router = express.Router();
const { getStudents } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, authorize('Warden', 'Admin'), getStudents);

module.exports = router;
