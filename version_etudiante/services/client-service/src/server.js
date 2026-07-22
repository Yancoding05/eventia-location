import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

import createClientRoutes from "./routes.js";
import ClientModel from "./infrastructure/ClientModel.js";
import ClientRepository from "./domain/ClientRepository.js";
import ClientService from "./domain/ClientService.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 4001;
const MONGODB_URI =
  process.env.MONGODB_URI ||
  "mongodb://127.0.0.1:27017/eventia_clients";

app.use(cors());
app.use(express.json());

const clientRepository = new ClientRepository(ClientModel);
const clientService = new ClientService(clientRepository);
const clientRoutes = createClientRoutes(clientService);

app.get("/health", (req, res) => {
  res.status(200).json({
    service: "client-service",
    status: "UP",
  });
});

app.use("/api/clients", clientRoutes);

app.use((error, req, res, next) => {
  console.error(error);

  if (error.name === "CastError") {
    return res.status(400).json({
      message: "Identifiant invalide.",
    });
  }

  if (error.code === 11000) {
    return res.status(409).json({
      message: "Ce courriel est déjà utilisé.",
    });
  }

  return res.status(error.statusCode || 500).json({
    message: error.message || "Erreur interne du serveur.",
  });
});

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);

    console.log("Connexion MongoDB réussie.");

    app.listen(PORT, () => {
      console.log(`client-service sur le port ${PORT}`);
    });
  } catch (error) {
    console.error("Impossible de démarrer le service :", error.message);
    process.exit(1);
  }
}

startServer();