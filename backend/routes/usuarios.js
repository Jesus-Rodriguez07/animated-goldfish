
const express = require("express");
const router = express.Router();

const conexion = require("../config/db");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const transporter = require("../config/correo");
const path = require("path");

// ======================================
// REGISTRAR UN USUARIO
// ======================================

router.post("/registro", async (req, res) => {
    try {
        const { nombre, correo, contrasena, terminos_aceptados } = req.body;

        if (
            typeof nombre !== "string" ||
            typeof correo !== "string" ||
            typeof contrasena !== "string" ||
            !nombre.trim() ||
            !correo.trim() ||
            !contrasena
        ) {
            return res.status(400).json({
                mensaje: "Todos los campos son obligatorios."
            });
        }

        if (!/^[^\s@]+@upr\.edu$/i.test(correo.trim())) {
            return res.status(400).json({
                mensaje: "Debes utilizar un correo institucional @upr.edu."
            });
        }

        if (terminos_aceptados !== true) {
            return res.status(400).json({
                mensaje: "Debes aceptar los términos y condiciones."
            });
        }

        if (contrasena.length < 12) {
            return res.status(400).json({
                mensaje: "La contraseña debe tener al menos 12 caracteres."
            });
        }

        const correoNormalizado = correo.trim().toLowerCase();

        const [resultados] = await conexion.promise().execute(
            "SELECT id_usuario FROM usuarios WHERE correo = ?",
            [correoNormalizado]
        );

        if (resultados.length > 0) {
            return res.status(409).json({
                mensaje: "Este correo ya está registrado."
            });
        }

        const hash = await bcrypt.hash(contrasena, 12);

        await conexion.promise().execute(
            `INSERT INTO usuarios
            (nombre, correo, contrasena, terminos_aceptados, fecha_aceptacion_terminos)
            VALUES (?, ?, ?, TRUE, NOW())`,
            [nombre.trim(), correoNormalizado, hash]
        );

        return res.status(201).json({
            mensaje: "Cuenta creada correctamente."
        });

    } catch (error) {
        console.error(error);

        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                mensaje: "Este correo ya está registrado."
            });
        }

        return res.status(500).json({
            mensaje: "Error interno del servidor."
        });
    }
});


// ======================================
// INICIAR SESIÓN
// ======================================

router.post("/login", async (req, res) => {
    try {
        const { correo, contrasena } = req.body;

        if (
            typeof correo !== "string" ||
            typeof contrasena !== "string" ||
            !correo.trim() ||
            !contrasena
        ) {
            return res.status(400).json({
                mensaje: "Debes completar todos los campos."
            });
        }

        const correoNormalizado = correo.trim().toLowerCase();

        const [resultados] = await conexion.promise().execute(
            "SELECT * FROM usuarios WHERE correo = ?",
            [correoNormalizado]
        );

        if (resultados.length === 0) {
            return res.status(401).json({
                mensaje: "Correo o contraseña incorrectos."
            });
        }

        const usuario = resultados[0];

        if (usuario.estado_cuenta !== "activa") {
            return res.status(403).json({
                mensaje: "Esta cuenta no está disponible."
            });
        }

        const contrasenaCorrecta = await bcrypt.compare(
            contrasena,
            usuario.contrasena
        );

        if (!contrasenaCorrecta) {
            return res.status(401).json({
                mensaje: "Correo o contraseña incorrectos."
            });
        }

        req.session.usuario = {
            id_usuario: usuario.id_usuario,
            nombre: usuario.nombre,
            correo: usuario.correo
        };

        return res.status(200).json({
            mensaje: "Inicio de sesión correcto.",
            usuario: req.session.usuario
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            mensaje: "Error interno del servidor."
        });
    }
});


// ======================================
// SOLICITAR RECUPERACIÓN DE CONTRASEÑA
// ======================================

router.post("/recuperar-contrasena", async (req, res) => {
    try {
        const { correo } = req.body;

        if (typeof correo !== "string" || !correo.trim()) {
            return res.status(400).json({
                mensaje: "Debes introducir tu correo institucional."
            });
        }

        const correoNormalizado = correo.trim().toLowerCase();

        if (!/^[^\s@]+@upr\.edu$/i.test(correoNormalizado)) {
            return res.status(400).json({
                mensaje: "Debes utilizar un correo institucional @upr.edu."
            });
        }

        const [usuarios] = await conexion.promise().execute(
            "SELECT id_usuario FROM usuarios WHERE correo = ? AND estado_cuenta = 'activa'",
            [correoNormalizado]
        );

        const mensajeGeneral = "Si el correo está registrado, recibirás instrucciones para recuperar tu contraseña.";

        // No revelar si el correo existe
        if (usuarios.length === 0) {
            return res.status(200).json({
                mensaje: mensajeGeneral
            });
        }

        const usuario = usuarios[0];

        // Generar token seguro
        const token = crypto.randomBytes(32).toString("hex");

        // Crear hash del token
        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // Eliminar solicitudes anteriores
        await conexion.promise().execute(
            "DELETE FROM recuperacion_contrasenas WHERE id_usuario = ?",
            [usuario.id_usuario]
        );

        // Guardar el nuevo token con 15 minutos de duración
        await conexion.promise().execute(
            `INSERT INTO recuperacion_contrasenas
            (id_usuario, token_hash, fecha_expiracion)
            VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 15 MINUTE))`,
            [usuario.id_usuario, tokenHash]
        );

        // Preparar enlace de recuperación
        const frontendUrl = process.env.FRONTEND_URL;

        if (!frontendUrl) {
            throw new Error("Falta configurar FRONTEND_URL.");
        }

        const enlace = `${frontendUrl}/restablecer-contrasena?token=${token}`;

        // Enviar correo
        try {
            await transporter.sendMail({
                from: `"Mi Trolley" <${process.env.EMAIL_USER}>`,
                to: correoNormalizado,
                subject: "Recuperación de contraseña - Mi Trolley",

                text: `Recibimos una solicitud para recuperar tu contraseña. Abre este enlace para establecer una nueva: ${enlace}. El enlace expira en 15 minutos.`,

                // Adjuntar el logo directamente al correo
                attachments: [
                    {
                        filename: "Logo.png",
                        path: path.join(__dirname, "../../public/Logo.png"),
                        cid: "logoMiTrolley"
                    }
                ],

                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 25px; color: #333;">

                        <div style="text-align: center; margin-bottom: 25px;">
                            <img
                                src="cid:logoMiTrolley"
                                alt="Logo de Mi Trolley"
                                style="width: 150px; height: auto;"
                            />
                        </div>

                        <h2>Recuperación de contraseña</h2>

                        <p>Recibimos una solicitud para recuperar tu contraseña de Mi Trolley.</p>

                        <p>Presiona el siguiente enlace para establecer una contraseña nueva:</p>

                        <div style="text-align: center; margin: 25px 0;">
                            <a
                                href="${enlace}"
                                style="background-color: #287a43; color: white; padding: 12px 22px; text-decoration: none; border-radius: 5px;"
                            >
                                Restablecer contraseña
                            </a>
                        </div>

                        <p>Este enlace expirará en 15 minutos.</p>

                        <p>Si no solicitaste este cambio, puedes ignorar este mensaje.</p>

                        <p>Gracias,<br>El equipo de Mi Trolley</p>

                    </div>
                `
            });

        } catch (errorCorreo) {
            console.error("Error al enviar correo:", errorCorreo);

            await conexion.promise().execute(
                "DELETE FROM recuperacion_contrasenas WHERE id_usuario = ?",
                [usuario.id_usuario]
            );

            throw errorCorreo;
        }

        return res.status(200).json({
            mensaje: mensajeGeneral
        });

    } catch (error) {
        console.error("Error al solicitar recuperación:", error);

        return res.status(500).json({
            mensaje: "No se pudo procesar la solicitud. Inténtalo nuevamente."
        });
    }
});


// ======================================
// RESTABLECER CONTRASEÑA
// ======================================

router.post("/restablecer-contrasena", async (req, res) => {
    try {
        const { token, contrasena } = req.body;

        // Validar los datos recibidos
        if (
            typeof token !== "string" ||
            typeof contrasena !== "string" ||
            !/^[a-f0-9]{64}$/i.test(token) ||
            !contrasena
        ) {
            return res.status(400).json({
                mensaje: "La solicitud no es válida."
            });
        }

        if (contrasena.length < 12) {
            return res.status(400).json({
                mensaje: "La contraseña debe tener al menos 12 caracteres."
            });
        }

        // Obtener el hash del token
        const tokenHash = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        // Encriptar la nueva contraseña
        const nuevaContrasena = await bcrypt.hash(contrasena, 12);

        const db = conexion.promise();

        // Iniciar transacción
        await db.beginTransaction();

        try {
            // Buscar un token válido
            const [recuperaciones] = await db.execute(
                `SELECT id_usuario
                 FROM recuperacion_contrasenas
                 WHERE token_hash = ?
                 AND utilizado = FALSE
                 AND fecha_expiracion > NOW()`,
                [tokenHash]
            );

            if (recuperaciones.length === 0) {
                await db.rollback();

                return res.status(400).json({
                    mensaje: "El enlace ha expirado o ya fue utilizado. Solicita uno nuevo."
                });
            }

            const idUsuario = recuperaciones[0].id_usuario;

            // Marcar el token como utilizado
            const [actualizacionToken] = await db.execute(
                `UPDATE recuperacion_contrasenas
                 SET utilizado = TRUE
                 WHERE token_hash = ?
                 AND utilizado = FALSE
                 AND fecha_expiracion > NOW()`,
                [tokenHash]
            );

            if (actualizacionToken.affectedRows !== 1) {
                await db.rollback();

                return res.status(400).json({
                    mensaje: "El enlace ya fue utilizado o ha expirado."
                });
            }

            // Actualizar la contraseña del usuario
            await db.execute(
                `UPDATE usuarios
                 SET contrasena = ?
                 WHERE id_usuario = ?`,
                [nuevaContrasena, idUsuario]
            );

            // Confirmar los cambios
            await db.commit();

            return res.status(200).json({
                mensaje: "Tu contraseña se cambió correctamente."
            });

        } catch (error) {
            await db.rollback();
            throw error;
        }

    } catch (error) {
        console.error("Error al restablecer contraseña:", error);

        return res.status(500).json({
            mensaje: "No se pudo restablecer la contraseña. Inténtalo nuevamente."
        });
    }
});


// ======================================
// VERIFICAR SESIÓN
// ======================================

router.get("/sesion", (req, res) => {
    if (!req.session.usuario) {
        return res.status(401).json({
            autenticado: false,
            mensaje: "No hay una sesión activa."
        });
    }

    return res.status(200).json({
        autenticado: true,
        usuario: req.session.usuario
    });
});


// ======================================
// CERRAR SESIÓN
// ======================================

router.post("/logout", (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error(error);

            return res.status(500).json({
                mensaje: "No se pudo cerrar la sesión."
            });
        }

        res.clearCookie("connect.sid");

        return res.status(200).json({
            mensaje: "Sesión cerrada correctamente."
        });
    });
});

module.exports = router;
