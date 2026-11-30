
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "./estilos/Mapa.css";

// Configuración de los iconos de los marcadores
const iconoTrolley = new L.Icon({
    iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
});

function Mapa({ trolley }) {

    // Coordenadas aproximadas del RUM
    const posicionTolley = trolley === 1 ? [18.215527, -67.146339] : [18.2110, -67.1400];
        

    
    

    return (
        <section className="mapa">

            <h2>Ubicación del Trolley {trolley}</h2>

            <MapContainer
                center={posicionTolley}
                zoom={15}
                scrollWheelZoom={true}
                className="mapa-contenedor"
            >

                
<TileLayer
    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, &copy; <a href="https://carto.com/attributions">CARTO</a>'
    url="https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=cb1_5h8a_1_3209e0e523536445a77a6caf"
/>


                <Marker position={posicionTolley} icon={iconoTrolley}>
                    <Popup>
                        Trolley {trolley} - Ubicación de demostración
                    </Popup>
                </Marker>

            </MapContainer>

        </section>
    );
}

export default Mapa;
