/**
 * Assure l’accès aux données persistantes du matériel.
 *
 * Cette classe encapsule le modèle Mongoose et fournit les opérations dont le
 * service a besoin pour gérer le catalogue et les quantités disponibles. Les
 * autres classes ne doivent pas avoir à connaître les détails des requêtes
 * MongoDB.
 *
 * Travail demandé :
 * - conserver le modèle Mongoose fourni;
 * - permettre la consultation et le CRUD du matériel;
 * - permettre l’ajustement atomique d’une quantité disponible;
 * - retourner les documents obtenus après chaque opération.
 *
 * Les règles de disponibilité et de validation appartiennent au domaine ou au
 * service applicatif, pas à cette classe.
 */
export default class EquipmentRepository {
  constructor(EquipmentModel) {
    if (!EquipmentModel) {
      throw new Error("Le modèle Mongoose du matériel est obligatoire.");
    }

    this.EquipmentModel = EquipmentModel;
  }

  async findAll() {
    return this.EquipmentModel.find();
  }

  async findById(id) {
    return this.EquipmentModel.findById(id);
  }

  async create(data) {
    return this.EquipmentModel.create(data);
  }

  async update(id, data) {
    return this.EquipmentModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true
      }
    );
  }

  async delete(id) {
    return this.EquipmentModel.findByIdAndDelete(id);
  }

  async adjustQuantity(id, amount) {
    return this.EquipmentModel.findByIdAndUpdate(
      id,
      {
        $inc: {
          availableQuantity: amount
        }
      },
      {
        new: true,
        runValidators: true
      }
    );
  }
}