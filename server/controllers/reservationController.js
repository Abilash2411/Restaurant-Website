const Reservation = require('../models/Reservation');

const createReservation = async (req, res) => {
  try {
    const { name, email, phone, date, time, guests, specialRequest } = req.body;

    if (!name || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    const reservationDate = new Date(date);
    if (reservationDate < new Date()) {
      return res.status(400).json({ message: 'Reservation date must be in the future' });
    }

    const reservation = await Reservation.create({
      name, email, phone, date: reservationDate, time,
      guests: parseInt(guests),
      specialRequest: specialRequest || ''
    });

    res.status(201).json({
      message: 'Reservation submitted successfully! We will confirm shortly.',
      reservation
    });
  } catch (error) {
    console.error('Create reservation error:', error);
    res.status(500).json({ message: 'Error creating reservation' });
  }
};

const getAllReservations = async (req, res) => {
  try {
    const { status } = req.query;
    let query = {};
    if (status) query.status = status;

    const reservations = await Reservation.find(query).sort({ createdAt: -1 });
    res.json({ reservations, total: reservations.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching reservations' });
  }
};

const updateReservationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const reservation = await Reservation.findByIdAndUpdate(
      id, { status }, { new: true }
    );

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    res.json({ message: `Reservation ${status} successfully`, reservation });
  } catch (error) {
    res.status(500).json({ message: 'Error updating reservation' });
  }
};

const deleteReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndDelete(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    res.json({ message: 'Reservation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting reservation' });
  }
};

module.exports = { createReservation, getAllReservations, updateReservationStatus, deleteReservation };
