import { Router } from "express";

export default function createNotificationRouter(notificationService) {
  const router = Router();

  router.get("/", async (req, res) => {
    try {
      const notifications = await notificationService.getAllNotifications();
      res.status(200).json(notifications);
    } catch (error) {
      res.status(500).json({ message: "Erreur lors de la récupération des notifications." });
    }
  });

  router.post("/", async (req, res) => {
    try {
      const notification = await notificationService.createNotification(req.body);
      res.status(201).json(notification);
    } catch (error) {
      res.status(error.status || 400).json({
        message: error.message,
        details: error.details,
      });
    }
  });

  return router;
}