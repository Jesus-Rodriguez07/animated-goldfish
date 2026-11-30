
const express = require("express");
const cors = require("cors");

const app = express();

const rutasUsuarios = require("./routes/usuarios");
const conexion = require("./config/db");
const session = require("express-session");

// Configuración
app.use(cors({
    origin: true,
    credentials: true
}));

app.use(express.json());

// Configuración de sesiones
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 1000 * 60 * 60 * 24
    }
}));

// Rutas de usuarios
app.use("/api/usuarios", rutasUsuarios);

// Primera ruta de prueba
app.get("/", (req, res) => {
    res.send("Servidor de Mi Trolley funcionando correctamente.");
});

// Iniciar servidor
const PORT = 3001;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
