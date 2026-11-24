import Logo from "../../assets/imagenes/Logo.png"
import menu from "../../assets/iconos/menu.svg"
import "../user/estilos/Header.css"
import { useState } from "react"

function Header() {
    const [button, setbutton] = useState(false);

    return(
        <header className="navegacion">
            
            <img className="logoMiTrolley" src={Logo} alt="Logo MiTrolley" />
            <button onClick={() => setbutton(!button)} className="iMenu"><img src={menu} alt="Icono Menu" /></button>

            {button && (
                <nav className="menuDesplegado">
                    <button onClick={() => { setbutton(false); alert("Crear Cuenta está en desarrollo."); }}>Crear Cuenta</button>
                    <button onClick={() => { setbutton(false); alert("Iniciar Sección está en desarrollo."); }}>Iniciar Sección</button>
                    <button onClick={() => { setbutton(false); alert("Configuración está en desarrollo."); }}>Configuración</button>
                    <button onClick={() => { setbutton(false); alert("Esta opción está en desarrollo."); }}> Terminos Y Condiciones</button>
                </nav>
            )}
        </header>
    )
}
export default Header;