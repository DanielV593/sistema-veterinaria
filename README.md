# SmartVET

Sistema de gestión veterinaria con una interfaz web en React y una API REST en Express.

## Requisitos

- Node.js 20.10 o posterior y npm
- MongoDB disponible localmente o mediante un servicio alojado
- Credenciales SMTP si se requiere el envío de correos

## Configuración local

1. Instala las dependencias desde la raíz:

   ```powershell
   npm install
   npm run install:all
   ```

2. Copia los archivos de ejemplo y configura tus valores locales:

   ```powershell
   Copy-Item backend\.env.example backend\.env
   Copy-Item frontend\.env.example frontend\.env
   ```

3. Edita `backend\.env` con la URI de MongoDB, una clave JWT propia y, si aplica, las credenciales SMTP. Los archivos `.env` no se publican.

4. Inicia el backend y frontend:

   ```powershell
   npm run dev
   ```

   El frontend estará en `http://localhost:5173` y la API en `http://localhost:3000`.

## Documentación de la API

- Swagger con anotaciones JSDoc/YAML: `http://localhost:3000/api-docs`
- Swagger desde OpenAPI JSON: `http://localhost:3000/api-docs-json`

La carpeta `Deberes y Talleres` se mantiene local y está excluida del repositorio.
