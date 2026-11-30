
import "./estilos/CrearCuenta.css";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/imagenes/Logo.png";
import { useState } from "react";

function IniciarSesion() {
    // Datos del formulario
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");

    // Mensajes para el usuario
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState(false);
    const [cargando, setCargando] = useState(false);

    const navigate = useNavigate();

    // Iniciar sesión
    const iniciarSesion = async (e) => {
        e.preventDefault();

        setMensaje("");
        setError(false);
        setCargando(true);

        try {
            const respuesta = await fetch("/api/usuarios/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    correo: correo,
                    contrasena: contrasena
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setMensaje(datos.mensaje || "No se pudo iniciar sesión.");
                setError(true);
                return;
            }

            setMensaje(datos.mensaje);
            setError(false);

            // Acceder a la aplicación
            navigate("/home");

        } catch (error) {
            console.error("Error al iniciar sesión:", error);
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
                <h1>Iniciar sesión</h1>
                <p>Bienvenido Nuevamente a Mi Trolley</p>
            </div>

            <form onSubmit={iniciarSesion}>
                <div className="Contenedor">
                    <label>Correo institucional</label>
                    <input type="email" placeholder="usuario@upr.edu" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
                </div>

                <div className="Contenedor">
                    <label>Contraseña</label>
                    <input type="password" placeholder="Crea una contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} required />
                </div>

                {mensaje && (
                    <p role="alert" style={{ color: error ? "red" : "green" }}>
                        {mensaje}
                    </p>
                )}

                <div className="botones">
                    <button type="submit" disabled={cargando}>
                        {cargando ? "Iniciando sesión..." : "Iniciar sesión"}
                    </button>
                </div>
            </form>

            <div className="iniciaTerminos">
                <p>¿Olvidaste tu contraseña? <Link className="link" to="/recuperar-contrasena">Recupérala</Link></p>
                <p>¿No tienes cuenta? <Link className="link" to="/">Crea una</Link></p>
            </div>
        </main>
    );
}

export default IniciarSesion;
