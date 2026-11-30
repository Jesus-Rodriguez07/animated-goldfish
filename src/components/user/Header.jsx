
import Logo from "../../assets/imagenes/Logo.png";
import menu from "../../assets/iconos/menu.svg";
import "../user/estilos/Header.css";

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Header() {

    const [button, setbutton] = useState(false);
    const [usuario, setUsuario] = useState(null);

    const navigate = useNavigate();

    // Verificar si existe una sesión activa
    useEffect(() => {

        async function verificarSesion() {

            try {

                const respuesta = await fetch("/api/usuarios/sesion", {
                    method: "GET",
                    credentials: "include"
                });

                if (respuesta.ok) {

                    const datos = await respuesta.json();

                    setUsuario(datos.usuario);

                } else {

                    setUsuario(null);

                }

            } catch (error) {

                console.error("Error al verificar sesión:", error);
                setUsuario(null);

            }

        }

        verificarSesion();

    }, []);

    // Cerrar sesión
    async function cerrarSesion() {

        try {

            const respuesta = await fetch("/api/usuarios/logout", {
                method: "POST",
                credentials: "include"
            });

            if (respuesta.ok) {

                setUsuario(null);
                setbutton(false);

                navigate("/iniciar-sesion");

            } else {

                alert("No se pudo cerrar la sesión.");

            }

        } catch (error) {

            console.error("Error al cerrar sesión:", error);
            alert("Ocurrió un error al cerrar sesión.");

        }

    }

    return (
        <header className="navegacion">

            <img className="logoMiTrolley" src={Logo} alt="Logo MiTrolley" />

            {usuario && (
                <p className="bienvenida">
                    Bienvenido, {usuario.nombre}
                </p>
            )}

            <button
                onClick={() => setbutton(!button)}
                className="iMenu"
            >
                <img src={menu} alt="Icono Menu" />
            </button>

            {button && (

                <nav className="menuDesplegado">

                    {!usuario ? (

                        <>
                            <button onClick={() => { setbutton(false); navigate("/"); }}>
                                Crear Cuenta
                            </button>

                            <button onClick={() => { setbutton(false); navigate("/iniciar-sesion"); }}>
                                Iniciar Sesión
                            </button>
                        </>

                    ) : (

                        <>
                            <button onClick={() => { setbutton(false); alert("Configuración está en desarrollo."); }}>
                                Configuración
                            </button>

                            <button onClick={() => { setbutton(false); cerrarSesion(); }}>
                                Cerrar Sesión
                            </button>
                        </>

                    )}

                    <button onClick={() => { setbutton(false); navigate("/terminos"); }}>
                        Términos y Condiciones
                    </button>

                </nav>

            )}

        </header>
    );
}

export default Header;
