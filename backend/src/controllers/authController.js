import crypto from "node:crypto";

import Usuario from "../models/Usuario.js";
import generarToken from "../utils/generarToken.js";
import enviarCorreo from "../utils/enviarCorreo.js";

const camposObligatorios = [
  "nombre",
  "apellido",
  "direccion",
  "celular",
  "correo",
  "password",
];

const validarCampos = (datos) =>
  camposObligatorios.every(
    (campo) =>
      typeof datos[campo] === "string" && datos[campo].trim() !== ""
  );

const registrarUsuario = async (req, res) => {
  try {
    if (!validarCampos(req.body)) {
      return res.status(400).json({
        mensaje: "Todos los campos son obligatorios",
      });
    }

    const { nombre, apellido, direccion, celular, correo, password } =
      req.body;

    const correoNormalizado = correo.trim().toLowerCase();

    const existeUsuario = await Usuario.findOne({ correo: correoNormalizado });

    if (existeUsuario) {
      return res.status(409).json({
        mensaje: "El correo ya está registrado",
      });
    }

    const usuario = await Usuario.create({
      nombre,
      apellido,
      direccion,
      celular,
      correo: correoNormalizado,
      password,
      rol: "veterinario",
      correoConfirmado: true,
    });

    const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173")
      .replace(/\/+$/, "");
    const enlace = `${frontendUrl}/login`;

    try {
      await enviarCorreo(
        usuario.correo,
        enlace
      );
    } catch (errorCorreo) {
      console.error("Error al enviar correo de bienvenida:", errorCorreo.message);
    }

    return res.status(201).json({
      mensaje: "Usuario registrado correctamente",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        correo: usuario.correo,
        correoConfirmado: usuario.correoConfirmado,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        mensaje: "El correo ya está registrado",
      });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        mensaje: Object.values(error.errors)
          .map((detalle) => detalle.message)
          .join(". "),
      });
    }

    console.error("Error al registrar usuario:", error);

    return res.status(500).json({
      mensaje: "Error al registrar usuario",
    });
  }
};

const iniciarSesion = async (req, res) => {
  try {
    const { correo, password } = req.body;

    if (
      typeof correo !== "string" ||
      typeof password !== "string" ||
      !correo.trim() ||
      !password
    ) {
      return res.status(400).json({
        mensaje: "Correo y contraseña son obligatorios",
      });
    }

    const usuario = await Usuario.findOne({
      correo: correo.trim().toLowerCase(),
    }).select("+password");

    if (!usuario || !(await usuario.compararPassword(password))) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas",
      });
    }

    if (!usuario.estado) {
      return res.status(403).json({
        mensaje: "Usuario inactivo",
      });
    }

    // Las cuentas creadas antes de esta validación no tienen el campo y
    // no deben quedar bloqueadas accidentalmente.
    if (usuario.correoConfirmado === false) {
      return res.status(403).json({
        mensaje: "Debes confirmar tu correo antes de iniciar sesión",
      });
    }

    const token = generarToken(usuario);

    return res.json({
      mensaje: "Inicio de sesión correcto",
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        correo: usuario.correo,
        rol: usuario.rol,
      },
    });
  } catch (error) {
    console.error("Error al iniciar sesión:", error);

    return res.status(500).json({
      mensaje: "Error al iniciar sesión",
    });
  }
};

const confirmarCuenta = async (req, res) => {
  try {
    const { token } = req.params;

    if (!/^[a-f0-9]{64}$/.test(token || "")) {
      return res.status(400).json({
        mensaje: "Enlace de confirmación inválido",
      });
    }

    const tokenHash = crypto
      .createHash("sha256")
      .update(token)
      .digest("hex");

    // Operación atómica: el enlace solo puede usarse una vez
    const usuario = await Usuario.findOneAndUpdate(
      {
        tokenConfirmacion: tokenHash,
        tokenConfirmacionExpira: { $gt: new Date() },
        correoConfirmado: false,
      },
      {
        $set: { correoConfirmado: true },
        $unset: {
          tokenConfirmacion: "",
          tokenConfirmacionExpira: "",
        },
      },
      { returnDocument: "after", runValidators: true }
    );

    if (!usuario) {
      return res.status(400).json({
        mensaje: "El enlace es inválido, ya fue usado o ha expirado",
      });
    }

    return res.status(200).json({
      mensaje: "Correo confirmado correctamente",
    });
  } catch (error) {
    console.error("Error al confirmar correo:", error);

    return res.status(500).json({
      mensaje: "Error al confirmar la cuenta",
    });
  }
};

const obtenerPerfil = async (req, res) => {
  const { _id, nombre, apellido, direccion, celular, correo, rol, estado, correoConfirmado } =
    req.usuario;

  return res.json({
    usuario: {
      id: _id,
      nombre,
      apellido,
      direccion,
      celular,
      correo,
      rol,
      estado,
      correoConfirmado,
    },
  });
};

const actualizarPerfil = async (req, res) => {
  try {
    const { _id } = req.usuario;
    const { nombre, apellido, direccion, celular, correo, password } =
      req.body;

    const actualizaciones = {};
    if (nombre) actualizaciones.nombre = nombre.trim();
    if (apellido) actualizaciones.apellido = apellido.trim();
    if (direccion) actualizaciones.direccion = direccion.trim();
    if (celular) actualizaciones.celular = celular.trim();
    if (correo) actualizaciones.correo = correo.trim().toLowerCase();
    if (password) actualizaciones.password = password;

    const usuario = await Usuario.findByIdAndUpdate(_id, actualizaciones, {
      new: true,
      runValidators: true,
    }).select("-password");

    if (!usuario) {
      return res.status(404).json({ mensaje: "Usuario no encontrado" });
    }

    return res.json({
      mensaje: "Perfil actualizado correctamente",
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        apellido: usuario.apellido,
        direccion: usuario.direccion,
        celular: usuario.celular,
        correo: usuario.correo,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ mensaje: "El correo ya está registrado" });
    }

    if (error.name === "ValidationError") {
      return res.status(400).json({
        mensaje: Object.values(error.errors)
          .map((d) => d.message)
          .join(". "),
      });
    }

    console.error("Error al actualizar perfil:", error);

    return res.status(500).json({ mensaje: "Error al actualizar perfil" });
  }
};

const obtenerAdmin = async (req, res) => {
  return res.json({
    mensaje: "Acceso de administrador concedido",
    usuario: {
      id: req.usuario._id,
      nombre: req.usuario.nombre,
      correo: req.usuario.correo,
      rol: req.usuario.rol,
    },
  });
};

export {
  registrarUsuario,
  iniciarSesion,
  confirmarCuenta,
  obtenerPerfil,
  actualizarPerfil,
  obtenerAdmin,
};
