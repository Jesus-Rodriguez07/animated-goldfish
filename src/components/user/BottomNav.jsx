
import { NavLink } from "react-router-dom";

import "./estilos/BottomNav.css";

import Home from "../../assets/iconos/HomeNegro.svg";
import Rutas from "../../assets/iconos/BusNegro.svg";
import Notificaciones from "../../assets/iconos/notificacion.svg";

function BottomNav() {
  return (
    <nav className="nav">

      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? "Button selected" : "Button"
        }
      >
        <img src={Home} alt="Inicio" />
        <p>Inicio</p>
      </NavLink>

      <NavLink
        to="/rutas"
        className={({ isActive }) =>
          isActive ? "Button selected" : "Button"
        }
      >
        <img src={Rutas} alt="Rutas" />
        <p>Rutas</p>
      </NavLink>

      <NavLink
        to="/notificaciones"
        className={({ isActive }) =>
          isActive ? "Button selected" : "Button"
        }
      >
        <img src={Notificaciones} alt="Notificaciones" />
        <p>Notificaciones</p>
      </NavLink>

    </nav>
  );
}

export default BottomNav;
