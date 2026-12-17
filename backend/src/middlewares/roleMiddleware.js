// Permite el acceso solo a los roles indicados
const autorizarRoles = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({
        mensaje: "Usuario no autenticado",
      });
    }

    const rol = String(req.usuario.rol).toLowerCase();
    const permitidos = rolesPermitidos.map((item) => String(item).toLowerCase());

    if (!permitidos.includes(rol)) {
      return res.status(403).json({
        mensaje: "No tiene permisos para acceder",
      });
    }

    next();
  };
};

export default autorizarRoles;
