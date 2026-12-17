import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import { setupJSDocSwagger } from "./docs/swaggerJSDocSetup.js";


const app = express();
import { setupSwagger } from "./docs/swaggerSetup.js";
setupJSDocSwagger(app);
setupSwagger(app);

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "API SmartVET funcionando correctamente",
  });
});

app.use("/api/auth", authRoutes);

// Debe ir al final, después de todas las rutas
app.use(errorMiddleware);

export default app;
