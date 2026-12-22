import express from "express";

import {
  registrarUsuario,
  iniciarSesion,
  confirmarCuenta,
  obtenerPerfil,
  actualizarPerfil,
  obtenerAdmin,
} from "../controllers/authController.js";
import verificarToken from "../middlewares/authMiddleware.js";
import autorizarRoles from "../middlewares/roleMiddleware.js";
import limitarIntentosLogin from "../middlewares/limitarIntentos.js";

const router = express.Router();

// Rutas públicas
router.post("/register", registrarUsuario);
router.post("/login", limitarIntentosLogin, iniciarSesion);
router.post("/confirm/:token", confirmarCuenta);

// Ruta protegida con JWT
router.get("/perfil", verificarToken, obtenerPerfil);
router.put("/perfil", verificarToken, actualizarPerfil);

// Ruta protegida por JWT y rol
router.get(
  "/admin",
  verificarToken,
  autorizarRoles("administrador"),
  obtenerAdmin
);

export default router;
