import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import createNotificationRouter from "./routes.js";
import NotificationService from "./domain/NotificationService.js";
import NotificationRepository from "./domain/NotificationRepository.js";

const app = express();
const storage = [];

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ service: "notification-service", status: "UP" });
});

const notificationSchema = new mongoose.Schema({
  recipient: { type: String, required: true, trim: true },
  message: { type: String, required: true, trim: true },
  type: { type: String, default: "general", trim: true },
  context: { type: String, default: "general", trim: true },
  createdAt: { type: Date, default: Date.now },
});

const NotificationModel = mongoose.model("Notification", notificationSchema);

const fallbackModel = {
  create: async (data) => {
    const document = {
      _id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...data,
    };
    storage.push(document);
    return document;
  },
  find: () => ({
    sort: () => [...storage].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  }),
};

let repository;

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/eventia-notifications");
    repository = new NotificationRepository(NotificationModel);
    console.log("notification-service connecté à MongoDB");
  } catch (error) {
    repository = new NotificationRepository(fallbackModel);
    console.warn("MongoDB indisponible, utilisation du stockage temporaire :", error.message);
  }

  const notificationService = new NotificationService(repository);
  app.use("/api/notifications", createNotificationRouter(notificationService));

  app.listen(4004, () => {
    console.log("notification-service sur le port 4004");
  });
})();