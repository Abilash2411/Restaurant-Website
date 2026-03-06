const express = require('express');
const router = express.Router();
const { getAllMenuItems, getFeaturedItems, createMenuItem, updateMenuItem, deleteMenuItem } = require('../controllers/menuController');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getAllMenuItems);
router.get('/featured', getFeaturedItems);
router.post('/', authMiddleware, upload.single('image'), createMenuItem);
router.put('/:id', authMiddleware, upload.single('image'), updateMenuItem);
router.delete('/:id', authMiddleware, deleteMenuItem);

module.exports = router;
