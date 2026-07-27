const axios = require("axios");
const reservationRepository = require("../repositories/reservation.repository");

const CLIENT_SERVICE_URL = process.env.CLIENT_SERVICE_URL;
const EQUIPMENT_SERVICE_URL = process.env.EQUIPMENT_SERVICE_URL;

const createHttpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const verifyClientExists = async (clientId) => {
  if (!CLIENT_SERVICE_URL) {
    throw createHttpError(
      "La variable CLIENT_SERVICE_URL est manquante",
      500
    );
  }

  try {
    const response = await axios.get(
      `${CLIENT_SERVICE_URL}/api/clients/${clientId}`,
      { timeout: 5000 }
    );

    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw createHttpError("Client introuvable", 404);
    }

    if (error.response?.status === 400) {
      throw createHttpError("Identifiant du client invalide", 400);
    }

    throw createHttpError(
      "Impossible de communiquer avec le service Client",
      503
    );
  }
};

const getEquipment = async (equipmentId) => {
  if (!EQUIPMENT_SERVICE_URL) {
    throw createHttpError(
      "La variable EQUIPMENT_SERVICE_URL est manquante",
      500
    );
  }

  try {
    const response = await axios.get(
      `${EQUIPMENT_SERVICE_URL}/api/equipements/${equipmentId}`,
      { timeout: 5000 }
    );

    /*
      Cette ligne accepte deux formats possibles :

      1. Le service retourne directement l'équipement :
         { "_id": "...", "price": 50 }

      2. Le service retourne :
         { "equipment": { "_id": "...", "price": 50 } }
    */
    return response.data.equipment || response.data.equipement || response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw createHttpError(
        `Équipement introuvable : ${equipmentId}`,
        404
      );
    }

    if (error.response?.status === 400) {
      throw createHttpError(
        `Identifiant d'équipement invalide : ${equipmentId}`,
        400
      );
    }

    throw createHttpError(
      "Impossible de communiquer avec le service Équipement",
      503
    );
  }
};

const reserveEquipment = async (equipmentId, quantity) => {
  try {
    const response = await axios.put(
      `${EQUIPMENT_SERVICE_URL}/api/equipements/${equipmentId}/reserve`,
      { quantity },
      { timeout: 5000 }
    );

    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      throw createHttpError(
        `Équipement introuvable : ${equipmentId}`,
        404
      );
    }

    if (error.response?.status === 400 || error.response?.status === 409) {
      const message =
        error.response?.data?.message ||
        `Quantité indisponible pour l'équipement ${equipmentId}`;

      throw createHttpError(message, error.response.status);
    }

    throw createHttpError(
      "Impossible de réserver la quantité auprès du service Équipement",
      503
    );
  }
};

const releaseEquipment = async (equipmentId, quantity) => {
  try {
    await axios.put(
      `${EQUIPMENT_SERVICE_URL}/api/equipements/${equipmentId}/release`,
      { quantity },
      { timeout: 5000 }
    );
  } catch (error) {
    console.error(
      `Impossible de remettre l'équipement ${equipmentId} en inventaire :`,
      error.message
    );
  }
};

const getAllReservations = async () => {
  return reservationRepository.findAll();
};

const createReservation = async (reservationData) => {
  const { clientId, equipments } = reservationData;

  if (!clientId) {
    throw createHttpError("Le clientId est obligatoire", 400);
  }

  if (!Array.isArray(equipments) || equipments.length === 0) {
    throw createHttpError(
      "Au moins un équipement est obligatoire",
      400
    );
  }

  for (const equipment of equipments) {
    if (!equipment.equipmentId) {
      throw createHttpError(
        "Chaque équipement doit avoir un equipmentId",
        400
      );
    }

    if (!Number.isInteger(equipment.quantity) || equipment.quantity < 1) {
      throw createHttpError(
        "La quantité doit être un entier supérieur à 0",
        400
      );
    }
  }

  await verifyClientExists(clientId);

  const validatedEquipments = [];

  for (const requestedEquipment of equipments) {
    const equipment = await getEquipment(requestedEquipment.equipmentId);

    /*
      Il faudra adapter ces noms si le service Équipement
      utilise par exemple prixJournalier au lieu de price/prix.
    */
    const price = equipment.price ?? equipment.prix;

    if (typeof price !== "number" || price < 0) {
      throw createHttpError(
        `Le prix de l'équipement ${requestedEquipment.equipmentId} est invalide`,
        500
      );
    }

    validatedEquipments.push({
      equipmentId: requestedEquipment.equipmentId,
      quantity: requestedEquipment.quantity,
      price,
    });
  }

  const reservedEquipments = [];

  try {
    for (const equipment of validatedEquipments) {
      await reserveEquipment(equipment.equipmentId, equipment.quantity);
      reservedEquipments.push(equipment);
    }

    const totalPrice = validatedEquipments.reduce(
      (total, equipment) =>
        total + equipment.price * equipment.quantity,
      0
    );

    return await reservationRepository.create({
      clientId,
      equipments: validatedEquipments,
      totalPrice,
      status: "ACTIVE",
    });
  } catch (error) {
    /*
      Si une réservation d'équipement échoue après que d'autres
      quantités ont déjà été réservées, on tente de les remettre
      en inventaire.
    */
    for (const equipment of reservedEquipments) {
      await releaseEquipment(
        equipment.equipmentId,
        equipment.quantity
      );
    }

    throw error;
  }
};

const cancelReservation = async (id) => {
  const reservation = await reservationRepository.findById(id);

  if (!reservation) {
    throw createHttpError("Réservation introuvable", 404);
  }

  if (reservation.status === "CANCELLED") {
    throw createHttpError(
      "Cette réservation est déjà annulée",
      400
    );
  }

  for (const equipment of reservation.equipments) {
    await releaseEquipment(
      equipment.equipmentId,
      equipment.quantity
    );
  }

  return reservationRepository.updateById(id, {
    status: "CANCELLED",
  });
};

module.exports = {
  getAllReservations,
  createReservation,
  cancelReservation,
};