import { fileURLToPath } from "node:url";
import swaggerJsdoc from "swagger-jsdoc";

const swaggerDocument = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "SmartVET API",
      version: "1.0.0",
      description: "API REST del sistema veterinario SmartVet",
    },
    servers: [{ url: "http://localhost:3000" }],
    tags: [
      { name: "Autenticacion", description: "Registro y acceso de usuarios" },
      { name: "Perfil", description: "Operaciones del usuario autenticado" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: [fileURLToPath(import.meta.url)],
});

export default swaggerDocument;

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registro de nuevo usuario
 *     description: Registra un usuario con sus datos personales y credenciales.
 *     tags: [Autenticacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nombre, apellido, direccion, celular, correo, password]
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *               direccion:
 *                 type: string
 *               celular:
 *                 type: string
 *               correo:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *           example:
 *             nombre: Daniel
 *             apellido: Vasquez
 *             direccion: Calle 1
 *             celular: "3000000000"
 *             correo: daniel@example.com
 *             password: ClaveSegura123
 *     responses:
 *       "201":
 *         description: Usuario registrado correctamente.
 *       "400":
 *         description: Faltan campos obligatorios o los datos no son válidos.
 *       "409":
 *         description: El correo ya está registrado.
 *       "500":
 *         description: Error interno al registrar el usuario.
 * /api/auth/login:
 *   post:
 *     summary: Inicio de sesión
 *     description: Autentica al usuario y devuelve un JWT.
 *     tags: [Autenticacion]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [correo, password]
 *             properties:
 *               correo:
 *                 type: string
 *                 format: email
 *               password:
 *                 type: string
 *                 format: password
 *           example:
 *             correo: daniel@example.com
 *             password: ClaveSegura123
 *     responses:
 *       "200":
 *         description: Inicio de sesión correcto; devuelve el token y el usuario.
 *       "400":
 *         description: Correo y contraseña son obligatorios.
 *       "401":
 *         description: Credenciales incorrectas.
 *       "403":
 *         description: Usuario inactivo o correo sin confirmar.
 *       "500":
 *         description: Error interno al iniciar sesión.
 * /api/auth/confirm/{token}:
 *   post:
 *     summary: Confirmación de correo
 *     description: Confirma la cuenta mediante el token recibido por correo.
 *     tags: [Autenticacion]
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         description: Token de confirmación de 64 caracteres hexadecimales.
 *         schema:
 *           type: string
 *           pattern: "^[a-f0-9]{64}$"
 *     responses:
 *       "200":
 *         description: Correo confirmado correctamente.
 *       "400":
 *         description: El enlace es inválido, ya fue usado o expiró.
 *       "500":
 *         description: Error interno al confirmar la cuenta.
 * /api/auth/perfil:
 *   get:
 *     summary: Consulta del perfil del usuario autenticado
 *     description: Devuelve los datos del usuario asociado al JWT.
 *     tags: [Perfil]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       "200":
 *         description: Perfil obtenido correctamente.
 *       "401":
 *         description: Token ausente, inválido o expirado.
 *       "500":
 *         description: Error interno del servidor.
 */
