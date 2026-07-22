/**
 * Assure l’accès aux données persistantes des clients.
 *
 * Cette classe manipule Mongoose, mais ne contient aucune logique HTTP
 * ni validation métier.
 */
export default class ClientRepository {
  constructor(clientModel) {
    this.clientModel = clientModel;
  }

  async findAll() {
    return this.clientModel.find().sort({ createdAt: -1 });
  }

  async findById(id) {
    return this.clientModel.findById(id);
  }

  async findByEmail(email) {
    return this.clientModel.findOne({
      email: email.toLowerCase(),
    });
  }

  async create(clientData) {
    return this.clientModel.create(clientData);
  }

  async update(id, clientData) {
    return this.clientModel.findByIdAndUpdate(id, clientData, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id) {
    return this.clientModel.findByIdAndDelete(id);
  }
}