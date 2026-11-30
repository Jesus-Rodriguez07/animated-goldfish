
import "./estilos/CrearCuenta.css";
import { Link } from "react-router-dom";
import Logo from "../assets/imagenes/Logo.png";
import { useState } from "react";

function CrearCuenta() {
    // Datos del formulario
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [confirmarContrasena, setConfirmarContrasena] = useState("");
    const [terminosAceptados, setTerminosAceptados] = useState(false);

    // Mensajes para el usuario
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState(false);

    // Registrar usuario
    const registrarUsuario = async (e) => {
        e.preventDefault();

        setMensaje("");
        setError(false);

        if (contrasena !== confirmarContrasena) {
            setMensaje("Las contraseñas no coinciden.");
            setError(true);
            return;
        }

        try {
            const respuesta = await fetch("/api/usuarios/registro", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    nombre: `${nombre.trim()} ${apellido.trim()}`,
                    correo: correo,
                    contrasena: contrasena,
                    terminos_aceptados: terminosAceptados
                })
            });

            const datos = await respuesta.json();

            if (!respuesta.ok) {
                setMensaje(datos.mensaje || "No se pudo crear la cuenta.");
                setError(true);
                return;
            }

            setMensaje(datos.mensaje);
            setError(false);

            // Limpiar los campos
            setNombre("");
            setApellido("");
            setCorreo("");
            setContrasena("");
            setConfirmarContrasena("");
            setTerminosAceptados(false);

        } catch (error) {
            console.error("Error al registrar:", error);
            setMensaje("No se pudo conectar con el servidor. Inténtalo nuevamente.");
            setError(true);
        }
    };

    return (
        <main className="crearCuenta">
            <div className="bienvenida">
                <img src={Logo} alt="Logo de Mi Trolley" />
                <h1>Crear cuenta</h1>
                <p>Bienvenido a Mi Trolley</p>
            </div>

            <form onSubmit={registrarUsuario}>
                <div className="Contenedor">
                    <label>Nombre</label>
                    <input type="text" placeholder="Escribe tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} required />
                </div>

                <div className="Contenedor">
                    <label>Apellido</label>
                    <input type="text" placeholder="Escribe tu apellido" value={apellido} onChange={(e) => setApellido(e.target.value)} required />
                </div>

                <div className="Contenedor">
                    <label>Correo institucional</label>
                    <input type="email" placeholder="usuario@upr.edu" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
                </div>

                <div className="Contenedor">
                    <label>Contraseña</label>
                    <input type="password" placeholder="Crea una contraseña" value={contrasena} onChange={(e) => setContrasena(e.target.value)} required />
                </div>

                <div className="Contenedor">
                    <label>Confirmar contraseña</label>
                    <input type="password" placeholder="Confirma tu contraseña" value={confirmarContrasena} onChange={(e) => setConfirmarContrasena(e.target.value)} required />
                </div>

                <label className="checkbox-label">
                    <input type="checkbox" checked={terminosAceptados} onChange={(e) => setTerminosAceptados(e.target.checked)} required />Acepto los <Link className="link" to="/terminos">Términos y Condiciones</Link>
                </label>

                {mensaje && (
                    <p role="alert" style={{ color: error ? "red" : "green" }}>
                        {mensaje}
                    </p>
                )}

                <div className="botones">
                    <button type="submit">
                        Crear cuenta
                    </button>
                    <button type="button" onClick={() => window.location.href = "/home"}>
                        Skip
                    </button>
                </div>
            </form>

            <div className="iniciaTerminos">
                <p>¿Ya tienes una cuenta? <Link className="link" to="/iniciar-sesion">Inicia sesión</Link></p>
                <p>Al crear una cuenta, aceptas nuestros <Link className="link" to="/terminos">Términos y Condiciones</Link>.</p>
            </div>
        </main>
    );
}

export default CrearCuenta;
