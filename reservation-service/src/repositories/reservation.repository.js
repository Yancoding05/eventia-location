const Reservation = require("../models/reservation.model");

const findAll = async () => {
  return Reservation.find().sort({ createdAt: -1 });
};

const findById = async (id) => {
  return Reservation.findById(id);
};

const create = async (reservationData) => {
  return Reservation.create(reservationData);
};

const updateById = async (id, reservationData) => {
  return Reservation.findByIdAndUpdate(id, reservationData, {
    new: true,
    runValidators: true,
  });
};

module.exports = {
  findAll,
  findById,
  create,
  updateById,
};