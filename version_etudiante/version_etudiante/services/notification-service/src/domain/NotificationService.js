/**
 * Contient la logique applicative du service des notifications.
 *
 * Cette classe est utilisée par les routes REST pour consulter l'historique ou
 * créer une notification. Elle doit construire une entité Notification,
 * vérifier sa validité, puis demander au dépôt de l'enregistrer.
 *
 * Travail demandé :
 * - recevoir le dépôt de notifications;
 * - fournir les opérations attendues par les routes;
 * - valider une notification avant sa persistance;
 * - signaler une notification incomplète ou invalide.
 *
 * Cette classe ne doit pas manipuler directement Express ou Mongoose.
 */
import Notification from "./Notification.js";

export default class NotificationService {
  constructor(repository) {
    this.repository = repository;
  }

  async createNotification(data) {
    const notification = new Notification(data);
    const result = notification.validate();

    if (!result.valid) {
      const error = new Error(
        `Notification invalide : champs manquants ou incorrects (${result.errors.join(", ")})`
      );
      error.status = 400;
      error.details = result.errors;
      throw error;
    }

    return this.repository.save({
      recipient: notification.recipient,
      message: notification.message,
      type: notification.type,
      context: notification.context,
      createdAt: notification.createdAt,
    });
  }

  async getAllNotifications() {
    return this.repository.findAll();
  }
}