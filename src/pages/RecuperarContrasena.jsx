
import "./estilos/CrearCuenta.css";
import { Link } from "react-router-dom";
import Logo from "../assets/imagenes/Logo.png";
import { useState } from "react";

function RecuperarContrasena() {
    // Correo del usuario
    const [correo, setCorreo] = useState("");

    // Mensajes para el usuario
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState(false);
    const [cargando, setCargando] = useState(false);

    // Solicitar recuperación de contraseña
    const recuperarContrasena = async (e) => {
        e.preventDefault();

        setMensaje("");
        setError(false);
        setCargando(true);

        try {
            const respuesta = await fetch("/api/usuarios/recuperar-contrasena", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    correo: correo
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setMensaje(datos.mensaje || "No se pudo procesar la solicitud.");
                setError(true);
                return;
            }

            setMensaje(datos.mensaje);
            setError(false);
            setCorreo("");

        } catch (error) {
            console.error("Error al recuperar contraseña:", error);
            setMensaje("No se pudo conectar con el servidor. Inténtalo nuevamente.");
            setError(true);
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="crearCuenta">
            <div className="bienvenida">
                <img src={Logo} alt="Logo de Mi Trolley" />
                <h1>Recuperar contraseña</h1>
                <p>Introduce tu correo institucional para recuperar tu contraseña</p>
            </div>

            <form onSubmit={recuperarContrasena}>
                <div className="Contenedor">
                    <label>Correo institucional</label>
                    <input type="email" placeholder="usuario@upr.edu" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
                </div>

                {mensaje && (
                    <p role="alert" style={{ color: error ? "red" : "green" }}>
                        {mensaje}
                    </p>
                )}

                <div className="botones">
                    <button type="submit" disabled={cargando}>
                        {cargando ? "Procesando..." : "Enviar instrucciones"}
                    </button>
                </div>
            </form>

            <div className="iniciaTerminos">
                <p>¿Recuerdas tu contraseña? <Link className="link" to="/iniciar-sesion">Inicia sesión</Link></p>
                <p>¿No tienes cuenta? <Link className="link" to="/">Crea una</Link></p>
            </div>
        </main>
    );
}

export default RecuperarContrasena;
