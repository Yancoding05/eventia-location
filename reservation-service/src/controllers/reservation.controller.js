const reservationService = require("../services/reservation.service");

const getAllReservations = async (req, res) => {
  try {
    const reservations = await reservationService.getAllReservations();

    res.status(200).json(reservations);
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message || "Erreur interne du serveur",
    });
  }
};

const createReservation = async (req, res) => {
  try {
    const reservation = await reservationService.createReservation(req.body);

    res.status(201).json({
      message: "Réservation créée avec succès",
      reservation,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message || "Erreur interne du serveur",
    });
  }
};

const cancelReservation = async (req, res) => {
  try {
    const reservation = await reservationService.cancelReservation(
      req.params.id
    );

    res.status(200).json({
      message: "Réservation annulée avec succès",
      reservation,
    });
  } catch (error) {
    res.status(error.statusCode || 500).json({
      message: error.message || "Erreur interne du serveur",
    });
  }
};

module.exports = {
  getAllReservations,
  createReservation,
  cancelReservation,
};