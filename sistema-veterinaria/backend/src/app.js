import express from "express";
import cors from "cors";
import fs from "node:fs";
import swaggerUi from "swagger-ui-express";
import swaggerJsdocSpec from "./config/swagger.js";
import authRoutes from "./routes/authRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";
import usuarioRoutes from "./routes/usuarioRoutes.js"

// Cargar el archivo swagger.json en ES Modules
const swaggerJsonSpec = JSON.parse(
    fs.readFileSync(new URL("./docs/swagger.json", import.meta.url), "utf-8")
);

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensaje: "API SmartVET funcionando correctamente por Selena Torres"
    });
});

// Ruta 1: Documentación de clase (JSDoc + YAML)
app.use("/api-docs", swaggerUi.serve);
app.get("/api-docs", swaggerUi.setup(swaggerJsdocSpec));

// Ruta 2: Documentación desde archivo swagger.json
app.use("/api-docs-json", swaggerUi.serve);
app.get("/api-docs-json", swaggerUi.setup(swaggerJsonSpec));

app.use("/api/auth", authRoutes);


app.use("/api/usuarios", usuarioRoutes)

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.use(errorMiddleware);

export default app;