import swaggerUi from "swagger-ui-express";
import swaggerDocument from "../docs/swagger.json" with { type: "json" };

export function setupSwagger(app) {
  app.use("/api-docs-json", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}
