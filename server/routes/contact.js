const express = require('express');
const router = express.Router();
const { createMessage, getAllMessages, markAsRead, deleteMessage } = require('../controllers/contactController');
const authMiddleware = require('../middleware/auth');

router.post('/', createMessage);
router.get('/', authMiddleware, getAllMessages);
router.put('/:id/read', authMiddleware, markAsRead);
router.delete('/:id', authMiddleware, deleteMessage);

module.exports = router;
