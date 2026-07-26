/**
 * Représente une notification produite par l'application.
 *
 * Une notification conserve les informations nécessaires pour savoir à qui
 * elle est destinée, quel message doit être communiqué et dans quel contexte
 * elle a été créée. Dans ce laboratoire, l'envoi est simulé par un
 * enregistrement dans MongoDB.
 *
 * Travail demandé :
 * - déterminer les données pertinentes d'une notification;
 * - fournir une valeur raisonnable lorsqu'une information optionnelle manque;
 * - vérifier qu'une notification contient le minimum nécessaire.
 *
 * Cette classe ne doit pas accéder à MongoDB et ne doit pas envoyer de courriel.
 */
export default class Notification {
  constructor({ recipient, message, type, context, createdAt } = {}) {
    this.recipient = recipient;
    this.message = message;
    this.type = type || context || "general";
    this.context = this.type;
    this.createdAt = createdAt ? new Date(createdAt) : new Date();
  }

  validate() {
    const errors = [];

    if (!this.recipient || this.recipient.trim() === "") {
      errors.push("recipient");
    }
    if (!this.message || this.message.trim() === "") {
      errors.push("message");
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  }
} 