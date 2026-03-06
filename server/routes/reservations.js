const express = require('express');
const router = express.Router();
const { createReservation, getAllReservations, updateReservationStatus, deleteReservation } = require('../controllers/reservationController');
const authMiddleware = require('../middleware/auth');

router.post('/', createReservation);
router.get('/', authMiddleware, getAllReservations);
router.put('/:id', authMiddleware, updateReservationStatus);
router.delete('/:id', authMiddleware, deleteReservation);

module.exports = router;
