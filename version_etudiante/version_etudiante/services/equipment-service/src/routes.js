import express from "express";

export default function createEquipmentRoutes(equipmentService) {
  if (!equipmentService) {
    throw new Error("Le service du matériel est obligatoire.");
  }

  const router = express.Router();

  router.get("/", async (req, res) => {
    try {
      const equipments = await equipmentService.getAll();

      return res.status(200).json(equipments);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  router.get("/:id", async (req, res) => {
    try {
      const equipment = await equipmentService.getById(req.params.id);

      return res.status(200).json(equipment);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  router.post("/", async (req, res) => {
    try {
      const createdEquipment = await equipmentService.create(req.body);

      return res.status(201).json(createdEquipment);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  router.put("/:id", async (req, res) => {
    try {
      const updatedEquipment = await equipmentService.update(
        req.params.id,
        req.body
      );

      return res.status(200).json(updatedEquipment);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  router.put("/:id/reserve", async (req, res) => {
    try {
      const updatedEquipment = await equipmentService.reserve(
        req.params.id,
        req.body.quantity
      );

      return res.status(200).json(updatedEquipment);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  router.put("/:id/release", async (req, res) => {
    try {
      const updatedEquipment = await equipmentService.release(
        req.params.id,
        req.body.quantity
      );

      return res.status(200).json(updatedEquipment);
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  router.delete("/:id", async (req, res) => {
    try {
      await equipmentService.delete(req.params.id);

      return res.status(204).send();
    } catch (error) {
      return res.status(error.statusCode || 500).json({
        message: error.message || "Erreur interne du serveur."
      });
    }
  });

  return router;
}