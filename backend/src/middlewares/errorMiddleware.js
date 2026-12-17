// Middleware de errores: recibe cuatro parámetros
const errorMiddleware = (error, req, res, next) => {
  if (res.headersSent) return next(error);

  console.error("Error del servidor:", error);

  let estado = error.status || error.statusCode || 500;
  let mensaje = error.message;

  if (error.code === 11000) {
    estado = 409;
    mensaje = "El correo ya está registrado";
  } else if (error.name === "ValidationError") {
    estado = 400;
    mensaje = Object.values(error.errors)
      .map((detalle) => detalle.message)
      .join(". ");
  } else if (error.name === "CastError") {
    estado = 400;
    mensaje = "Dato no válido";
  }

  if (estado === 500) mensaje = "Error interno del servidor";

  return res.status(estado).json({ mensaje });
};

export default errorMiddleware;
