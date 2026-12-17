// Limita los intentos de login por IP y correo (en memoria)
const intentos = new Map();
const LIMITE = 10;
const VENTANA = 15 * 60 * 1000;

const limitarIntentosLogin = (req, res, next) => {
  const { correo } = req.body || {};
  const clave = `${req.ip}:${
    typeof correo === "string" ? correo.trim().toLowerCase() : ""
  }`;
  const ahora = Date.now();
  const registro = intentos.get(clave);

  if (!registro || ahora - registro.inicio > VENTANA) {
    intentos.set(clave, { inicio: ahora, cantidad: 0 });
  }

  const actual = intentos.get(clave);
  actual.cantidad += 1;

  if (actual.cantidad > LIMITE) {
    return res.status(429).json({
      mensaje: "Demasiados intentos. Intenta nuevamente en unos minutos.",
    });
  }

  // Un login correcto reinicia el contador
  res.on("finish", () => {
    if (res.statusCode === 200) intentos.delete(clave);
  });

  next();
};

export default limitarIntentosLogin;
