import { useState } from "react";
import "../user/estilos/EstadoServicio.css";

function EstadoServicio() {

    const [estado, setEstado] = useState("En servicio");

    return (
        <section className="estadoServicio">

            <h3>Estado del servicio</h3>

            <div className={`estado ${estado === "En servicio" ? "activo" : estado === "Fuera de servicio" ? "interrumpido" : "noDisponible"}`}>

                <span className="indicador"></span>

                <p>{estado}</p>

            </div>

        </section>
    );
}

export default EstadoServicio;