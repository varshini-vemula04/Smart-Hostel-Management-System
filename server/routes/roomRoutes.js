const express = require('express');
const router = express.Router();
const { getRooms, createRoom } = require('../controllers/roomController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getRooms)
  .post(protect, authorize('Warden', 'Admin'), createRoom);

module.exports = router;
