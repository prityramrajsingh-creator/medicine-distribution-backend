const express = require('express');
const router = express.Router();
const {
  sendMessage,
  getReceivedMessages,
  getSentMessages,
  markAsRead,
  deleteMessage,
  getAllMessages
} = require('../controllers/messageController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// User routes
router.post('/', protect, sendMessage);
router.get('/received', protect, getReceivedMessages);
router.get('/sent', protect, getSentMessages);
router.put('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteMessage);

// Admin routes
router.get('/', protect, adminOnly, getAllMessages);

module.exports = router;