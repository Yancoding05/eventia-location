import Client from "./Client.js";

export default class ClientService {
  constructor(clientRepository) {
    this.clientRepository = clientRepository;
  }

  async getAllClients() {
    return this.clientRepository.findAll();
  }

  async getClientById(id) {
    const client = await this.clientRepository.findById(id);

    if (!client) {
      const error = new Error("Client introuvable.");
      error.statusCode = 404;
      throw error;
    }

    return client;
  }

  async createClient(data) {
    const client = new Client(data);
    const validation = client.validate();

    if (!validation.isValid) {
      const error = new Error(validation.errors.join(" "));
      error.statusCode = 400;
      throw error;
    }

    const existingClient = await this.clientRepository.findByEmail(
      client.email
    );

    if (existingClient) {
      const error = new Error(
        "Un client utilisant ce courriel existe déjà."
      );
      error.statusCode = 409;
      throw error;
    }

    return this.clientRepository.create({
      name: client.name,
      email: client.email,
      phone: client.phone,
    });
  }

  async updateClient(id, data) {
    await this.getClientById(id);

    const client = new Client({
      id,
      ...data,
    });

    const validation = client.validate();

    if (!validation.isValid) {
      const error = new Error(validation.errors.join(" "));
      error.statusCode = 400;
      throw error;
    }

    const clientWithSameEmail =
      await this.clientRepository.findByEmail(client.email);

    if (
      clientWithSameEmail &&
      clientWithSameEmail._id.toString() !== id
    ) {
      const error = new Error(
        "Un autre client utilise déjà ce courriel."
      );
      error.statusCode = 409;
      throw error;
    }

    const updatedClient = await this.clientRepository.update(id, {
      name: client.name,
      email: client.email,
      phone: client.phone,
    });

    return updatedClient;
  }

  async deleteClient(id) {
    const deletedClient = await this.clientRepository.delete(id);

    if (!deletedClient) {
      const error = new Error("Client introuvable.");
      error.statusCode = 404;
      throw error;
    }

    return deletedClient;
  }
}