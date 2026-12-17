import swaggerUi from "swagger-ui-express";

import swaggerDocument from "./swaggerJSDoc.js";

export function setupJSDocSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}
