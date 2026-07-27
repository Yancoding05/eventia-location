/**
 * Contient la logique applicative du service du matériel.
 *
 * Cette classe orchestre l’entité Equipment et son dépôt. Elle doit gérer le
 * catalogue, valider les nouveaux articles et appliquer les règles de stock
 * lors d’une réservation ou d’une remise en disponibilité.
 *
 * Travail demandé :
 * - recevoir le dépôt de matériel;
 * - exposer les opérations requises par les contrats REST;
 * - valider les données avant la création;
 * - empêcher une réservation lorsque le matériel est absent ou insuffisant;
 * - diminuer ou augmenter la quantité disponible de façon cohérente;
 * - produire des erreurs compréhensibles lorsque l’opération est impossible.
 *
 * Cette classe ne doit pas traiter directement les objets req et res.
 */
import Equipment from "./Equipment.js";

export default class EquipmentService {
  constructor(equipmentRepository) {
    if (!equipmentRepository) {
      throw new Error("Le dépôt du matériel est obligatoire.");
    }

    this.equipmentRepository = equipmentRepository;
  }

  async getAll() {
    return this.equipmentRepository.findAll();
  }

  async getById(id) {
    const equipment = await this.equipmentRepository.findById(id);

    if (!equipment) {
      throw this.createError(404, "Matériel introuvable.");
    }

    return equipment;
  }

  async create(data) {
    const equipment = new Equipment(data);

    if (!equipment.isValid()) {
      throw this.createError(400, "Les données du matériel sont invalides.");
    }

    return this.equipmentRepository.create({
      name: equipment.name,
      category: equipment.category,
      dailyPrice: equipment.dailyPrice,
      availableQuantity: equipment.availableQuantity
    });
  }

  async update(id, data) {
    const existingEquipment =
      await this.equipmentRepository.findById(id);

    if (!existingEquipment) {
      throw this.createError(404, "Matériel introuvable.");
    }

    const equipment = new Equipment({
      ...existingEquipment.toObject(),
      ...data
    });

    if (!equipment.isValid()) {
      throw this.createError(400, "Les données du matériel sont invalides.");
    }

    return this.equipmentRepository.update(id, {
      name: equipment.name,
      category: equipment.category,
      dailyPrice: equipment.dailyPrice,
      availableQuantity: equipment.availableQuantity
    });
  }

  async reserve(id, quantity) {
    const equipment =
      await this.equipmentRepository.findById(id);

    if (!equipment) {
      throw this.createError(404, "Matériel introuvable.");
    }

    const entity = new Equipment(equipment.toObject());

    if (!entity.canReserve(quantity)) {
      throw this.createError(
        400,
        "Quantité insuffisante pour effectuer la réservation."
      );
    }

    const requestedQuantity = Number(quantity);

    return this.equipmentRepository.adjustQuantity(
      id,
      -requestedQuantity
    );
  }

  async release(id, quantity) {
    const equipment =
      await this.equipmentRepository.findById(id);

    if (!equipment) {
      throw this.createError(404, "Matériel introuvable.");
    }

    const releasedQuantity = Number(quantity);

    if (
      !Number.isInteger(releasedQuantity) ||
      releasedQuantity < 1
    ) {
      throw this.createError(
        400,
        "La quantité à libérer est invalide."
      );
    }

    return this.equipmentRepository.adjustQuantity(
      id,
      releasedQuantity
    );
  }

  async delete(id) {
    const deletedEquipment =
      await this.equipmentRepository.delete(id);

    if (!deletedEquipment) {
      throw this.createError(404, "Matériel introuvable.");
    }

    return deletedEquipment;
  }

  createError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
  }
}