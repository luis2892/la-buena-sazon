const Reservation = require('../models/Reservation');
const { sendReservationConfirmation } = require('../config/email');

exports.create = async (req, res) => {
  try {
    const reservation = await Reservation.create(req.body);
    try {
      await sendReservationConfirmation(reservation);
    } catch (emailErr) {
      console.error('Email error:', emailErr.message);
    }
    res.status(201).json(reservation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const reservations = await Reservation.findAll({
      order: [['fecha', 'ASC'], ['hora', 'ASC']],
    });
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateStatus = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id);
    if (!reservation) return res.status(404).json({ error: 'Reserva no encontrada' });
    await reservation.update({ estado: req.body.estado });
    res.json(reservation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const reservation = await Reservation.findByPk(req.params.id);
    if (!reservation) return res.status(404).json({ error: 'Reserva no encontrada' });
    await reservation.destroy();
    res.json({ message: 'Reserva cancelada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
