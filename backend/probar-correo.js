
const transporter = require("./config/correo");

async function probarCorreo() {
    try {
        await transporter.verify();
        console.log("Conexión con Gmail establecida correctamente.");
    } catch (error) {
        console.error("Error al conectar con Gmail:", error.message);
    }
}

probarCorreo();
