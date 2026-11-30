
import "../user/estilos/EstadoServicio.css";

function EstadoServicio({ trolley }) {

    const informacionTrolleys = {
        1: {
            estado: "En servicio",
            llegada: "5 minutos"
        },
        2: {
            estado: "Interrumpido",
            llegada: "Servicio No Disponible"
        }
    };

    const informacion = informacionTrolleys[trolley];

    const claseEstado = !informacion
        ? "noDisponible"
        : informacion.estado === "En servicio"
            ? "activo"
            : informacion.estado === "Fuera de servicio"
                ? "interrumpido"
                : "noDisponible";

    return (
        <section className="tarjeta">

            <section className="estadoServicio">

                <h3>Estado del servicio</h3>

                <div className={`estado ${claseEstado}`}>
                    <span className="indicador"></span>
                    <p>{informacion ? informacion.estado : "No disponible"}</p>
                </div>

            </section>

            {informacion && (
                <p className="tiempoLlegada">
                    Tiempo estimado de llegada: <b> {informacion.llegada}</b>
                </p>
            )}

        </section>
    );
}

export default EstadoServicio;
