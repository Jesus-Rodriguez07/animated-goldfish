
import "./estilos/CrearCuenta.css";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import Logo from "../assets/imagenes/Logo.png";
import { useState } from "react";

function RestablecerContrasena() {
    // Obtener token del enlace
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const token = searchParams.get("token");

    // Datos del formulario
    const [contrasena, setContrasena] = useState("");
    const [confirmarContrasena, setConfirmarContrasena] = useState("");

    // Mensajes
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [completado, setCompletado] = useState(false);

    // Cambiar contraseña
    const restablecerContrasena = async (e) => {
        e.preventDefault();

        setMensaje("");
        setError(false);

        if (!token) {
            setMensaje("El enlace de recuperación no es válido.");
            setError(true);
            return;
        }

        if (contrasena !== confirmarContrasena) {
            setMensaje("Las contraseñas no coinciden.");
            setError(true);
            return;
        }

        if (contrasena.length < 12) {
            setMensaje("La contraseña debe tener al menos 12 caracteres.");
            setError(true);
            return;
        }

        setCargando(true);

        try {
            const respuesta = await fetch("/api/usuarios/restablecer-contrasena", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    token,
                    contrasena
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setMensaje(datos.mensaje || "No se pudo cambiar la contraseña.");
                setError(true);
                return;
            }

            setMensaje(datos.mensaje);
            setError(false);
            setCompletado(true);
            setContrasena("");
            setConfirmarContrasena("");

        } catch (error) {
            console.error("Error al restablecer contraseña:", error);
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
                <h1>Restablecer contraseña</h1>
                <p>Introduce tu nueva contraseña para recuperar el acceso a Mi Trolley</p>
            </div>

            {!completado && (
                <form onSubmit={restablecerContrasena}>
                    <div className="Contenedor">
                        <label>Nueva contraseña</label>
                        <input type="password" placeholder="Escribe tu nueva contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} required />
                    </div>

                    <div className="Contenedor">
                        <label>Confirmar contraseña</label>
                        <input type="password" placeholder="Confirma tu nueva contraseña" value={confirmarContrasena} onChange={(e) => setConfirmarContrasena(e.target.value)} required />
                    </div>

                    <div className="botones">
                        <button type="submit" disabled={cargando}>
                            {cargando ? "Restableciendo..." : "Cambiar contraseña"}
                        </button>
                    </div>
                </form>
            )}

            {mensaje && (
                <p role="alert" style={{ color: error ? "red" : "green" }}>
                    {mensaje}
                </p>
            )}

            <div className="iniciaTerminos">
                {completado ? (
                    <p><Link className="link" to="/iniciar-sesion">Iniciar sesión</Link></p>
                ) : (
                    <p><Link className="link" to="/iniciar-sesion">Volver a iniciar sesión</Link></p>
                )}
            </div>
        </main>
    );
}

export default RestablecerContrasena;
