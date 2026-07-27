const express = require("express");
const cors = require("cors");

const reservationRoutes = require("./routes/reservation.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Service Réservation opérationnel",
  });
});

app.use("/api/reservations", reservationRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Route introuvable",
  });
});

module.exports = app;