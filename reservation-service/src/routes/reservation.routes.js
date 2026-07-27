const express = require("express");
const reservationController = require("../controllers/reservation.controller");

const router = express.Router();

router.get("/", reservationController.getAllReservations);
router.post("/", reservationController.createReservation);
router.put("/:id/cancel", reservationController.cancelReservation);

module.exports = router;