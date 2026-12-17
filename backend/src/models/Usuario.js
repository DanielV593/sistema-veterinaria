import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const usuarioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    apellido: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    direccion: {
      type: String,
      required: true,
      trim: true,
    },
    celular: {
      type: String,
      required: true,
      trim: true,
      match: /^[0-9+\s()-]{7,15}$/,
    },
    correo: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    rol: {
      type: String,
      enum: ["administrador", "veterinario"],
      default: "veterinario",
    },
    estado: {
      type: Boolean,
      default: true,
    },
    // Campos de la confirmación de correo
    correoConfirmado: {
      type: Boolean,
      default: false,
    },
    tokenConfirmacion: {
      type: String,
      select: false,
    },
    tokenConfirmacionExpira: {
      type: Date,
      select: false,
    },
  },
  {
    timestamps: true,
  }
);

// Cifrar la contraseña antes de guardarla
usuarioSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  this.password = await bcrypt.hash(this.password, 12);
});

// Comparar la contraseña recibida con el hash almacenado
usuarioSchema.methods.compararPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;
