/**
 * Représente un client de l’entreprise Eventia Location.
 *
 * Cette classe contient uniquement les données et les règles métier simples.
 * Elle ne dépend ni d’Express ni de MongoDB.
 */
export default class Client {
  constructor({ id = null, name, email, phone }) {
    this.id = id;
    this.name = name?.trim();
    this.email = email?.trim().toLowerCase();
    this.phone = phone?.trim();
  }

  validate() {
    const errors = [];

    if (!this.name) {
      errors.push("Le nom du client est obligatoire.");
    }

    if (!this.email) {
      errors.push("Le courriel du client est obligatoire.");
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(this.email)) {
        errors.push("Le format du courriel est invalide.");
      }
    }

    if (!this.phone) {
      errors.push("Le numéro de téléphone est obligatoire.");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}