import "./estilos/Rutas.css";

function Rutas({trolley, setTrolley}) {
    if (trolley === 2) {
        return (
            <section className="rutas">
                <h3>Ruta del Trolley: {trolley}</h3>
                <ul>
                    <li>Palacio</li>
                    <li>Barcelona</li>
                    <li>Pórtico Degetau</li>
                    <li>Luis Stefani</li>
                    <li>Física</li>
                    <li>Plaza Henry Klumb</li>
                    <li>Biblioteca</li>
                    <li>Ingeniería Civil y Agrimensura</li>
                </ul>
            </section>
        )
    }

    if (trolley === 1) {
        return (
            <section className="rutas">
                <h3>Ruta del Trolley: {trolley}</h3>
                <ul>
                    <li>Finca Alzamora</li>
                    <li>Hotel Colegial</li>
                    <li>Administración de Empresas</li>
                    <li>Biblioteca</li>
                    <li>Plaza Henry Klumb</li>
                    <li>Física</li>
                    <li>Biología</li>
                    <li>Zoológico</li>
                </ul>
            </section>
        )
    }
    

}
export default Rutas;