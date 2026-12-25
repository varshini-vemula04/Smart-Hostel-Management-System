const express = require('express');
const router = express.Router();
const { getUsers, getPendingUsers, approveUser, rejectUser, updateUserRole, updateSpeciality, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, authorize('Warden', 'Admin'), getUsers);

router.route('/pending')
  .get(protect, authorize('Admin'), getPendingUsers);

router.route('/:id/approve')
  .put(protect, authorize('Admin'), approveUser);

router.route('/:id/reject')
  .delete(protect, authorize('Admin'), rejectUser);

router.route('/:id/role')
  .put(protect, authorize('Admin'), updateUserRole);

router.route('/:id/speciality')
  .put(protect, authorize('Admin'), updateSpeciality);

router.route('/:id')
  .delete(protect, authorize('Admin'), deleteUser);

module.exports = router;
