const express = require('express');
const router = express.Router();
const {
  getMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine
} = require('../controllers/medicineController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Public routes
router.get('/', getMedicines);
router.get('/:id', getMedicineById);

// Admin only routes
router.post('/', protect, adminOnly, createMedicine);
router.put('/:id', protect, adminOnly, updateMedicine);
router.delete('/:id', protect, adminOnly, deleteMedicine);

module.exports = router;