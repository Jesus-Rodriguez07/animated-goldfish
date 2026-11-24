import "../user/estilos/Notificacion.css";
import Flecha from "../../assets/iconos/FlechaBlanca.svg";
import Campana from "../../assets/iconos/NotificationBlanco.svg";

function Notificacion({ trolley }) {

    function avisarConductor() {

        if (trolley === null) {
            alert("Primero debes seleccionar un Trolley");
            return;
        }

        alert("Conductor del Trolley " + trolley + " notificado");
    }

    return (
        <section className="tarjetaNotificacion">
            <button onClick={avisarConductor} className="notificacion">
                <img src={Campana} alt="" />
                <h3>Avisar al Conductor</h3>
                <img src={Flecha} alt="" />
            </button>
        </section>
    );
}

export default Notificacion;