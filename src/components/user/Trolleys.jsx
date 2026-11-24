import "../user/estilos/Trolleys.css";
import Flecha from "../../assets/iconos/flecha.svg";

function seleccionarTrolleys({ trolley, setTrolley }) {

    return (
        <section className="seleccionarTrolley">
            <h3>Selecciona tu Trolley</h3>

            <div className="opciones">

                <button
                    onClick={() => setTrolley(1)}
                    className={trolley === 1 ? "trolley seleccionado" : "trolley"}
                >
                    <h3>Trolley 1</h3>
                    <img src={Flecha} alt="Flecha" />
                </button>

                <button
                    onClick={() => setTrolley(2)}
                    className={trolley === 2 ? "trolley seleccionado" : "trolley"}
                >
                    <h3>Trolley 2</h3>
                    <img src={Flecha} alt="Flecha" />
                </button>

            </div>
        </section>
    );
}

export default seleccionarTrolleys;