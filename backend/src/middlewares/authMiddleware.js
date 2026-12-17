import jwt from "jsonwebtoken";

import Usuario from "../models/Usuario.js";

const verificarToken = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      return res.status(401).json({
        mensaje: "Token no proporcionado",
      });
    }

    const partes = authorization.split(" ");

    if (partes.length !== 2 || !partes[1]) {
      return res.status(401).json({
        mensaje: "Formato de token incorrecto",
      });
    }

    // Verifica la firma y la expiración del JWT
    const datos = jwt.verify(partes[1], process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    // El rol se toma de MongoDB, no del token
    const usuario = await Usuario.findById(datos.sub);

    if (!usuario || !usuario.estado) {
      return res.status(401).json({
        mensaje: "Usuario no autorizado",
      });
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError" ||
      error.name === "CastError"
    ) {
      return res.status(401).json({
        mensaje: "Token inválido o expirado",
      });
    }

    next(error);
  }
};

export default verificarToken;
