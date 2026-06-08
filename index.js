import express from "express";
import routerUsuarios from "./app/routes/routes.usuario.js";
import routeAuth from "./app/routes/routes.auth.js";

const app = express();
const PORT = 3001;

// Middleware para procesar JSON
app.use(express.json());
app.use(routerUsuarios);
app.use("/api", routeAuth);

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({ message: "Servidor funcionando correctamente" });
});

app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:3001");
});
