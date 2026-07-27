import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import createEquipmentRoutes from "./routes.js";
import EquipmentRepository from "./domain/EquipmentRepository.js";
import EquipmentService from "./domain/EquipmentService.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4002;

const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb://127.0.0.1:27017/eventia-location";

const equipmentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    dailyPrice: {
      type: Number,
      required: true,
      min: 0
    },
    availableQuantity: {
      type: Number,
      required: true,
      min: 0,
      validate: {
        validator: Number.isInteger,
        message: "La quantité disponible doit être un entier."
      }
    }
  },
  {
    timestamps: true
  }
);

const EquipmentModel = mongoose.model(
  "Equipment",
  equipmentSchema
);

app.use(cors());
app.use(express.json());

const equipmentRepository = new EquipmentRepository(
  EquipmentModel
);

const equipmentService = new EquipmentService(
  equipmentRepository
);

app.get("/health", (req, res) => {
  return res.status(200).json({
    service: "equipment-service",
    status: "UP"
  });
});

app.use(
  "/api/equipements",
  createEquipmentRoutes(equipmentService)
);

app.use((req, res) => {
  return res.status(404).json({
    message: "Route introuvable."
  });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("Connexion MongoDB réussie.");

    app.listen(PORT, () => {
      console.log(
        `Equipment Service démarré sur le port ${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Impossible de démarrer le service :",
      error.message
    );

    process.exit(1);
  }
}

startServer();