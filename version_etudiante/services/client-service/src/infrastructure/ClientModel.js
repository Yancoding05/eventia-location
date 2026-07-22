import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Le nom est obligatoire."],
      trim: true,
    },

    email: {
      type: String,
      required: [true, "Le courriel est obligatoire."],
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Le téléphone est obligatoire."],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const ClientModel = mongoose.model("Client", clientSchema);

export default ClientModel;