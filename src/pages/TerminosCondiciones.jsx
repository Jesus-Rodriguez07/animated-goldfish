
import "./estilos/Terminos.css";
import Cerrar from "../assets/iconos/Close.svg";
import { useNavigate, useLocation } from "react-router-dom";

function TerminosCondiciones() {

    const navigate = useNavigate();
    const location = useLocation();

    // Regresar a la página anterior
    function cerrarPagina() {
        if (location.key !== "default") {
            navigate(-1);
        } else {
            navigate("/", { replace: true });
        }
    }

    return (
        <main className="terminosCondiciones">

            <button
                type="button"
                className="cerrarBoton"
                onClick={cerrarPagina}
            >
                <img src={Cerrar} alt="Cerrar página" />
            </button>

            <h1>Términos y Condiciones</h1>

            <p className="fechaActualizacion">
                Última actualización: noviembre de 2026
            </p>

            <section>
                <h2>1. Aceptación de los términos</h2>

                <p>
                    Al acceder y utilizar Mi Trolley, el usuario reconoce
                    que ha leído y acepta estos Términos y Condiciones.
                    Si no está de acuerdo con alguna de estas disposiciones,
                    deberá abstenerse de utilizar las funciones correspondientes
                    de la aplicación.
                </p>
            </section>

            <section>
                <h2>2. Propósito de Mi Trolley</h2>

                <p>
                    Mi Trolley es una aplicación desarrollada con el propósito
                    de facilitar el acceso a información relacionada con el
                    servicio de transporte interno del Recinto Universitario
                    de Mayagüez de la Universidad de Puerto Rico (UPRM).
                </p>

                <p>
                    La aplicación busca ofrecer información sobre las rutas,
                    paradas, ubicación de los vehículos, estimados de llegada
                    y solicitudes de recogido, sujeto a la disponibilidad
                    y funcionamiento de los servicios correspondientes.
                </p>
            </section>

            <section>
                <h2>3. Registro y cuentas institucionales</h2>

                <p>
                    Para acceder a las funciones que requieren autenticación,
                    el usuario deberá registrarse utilizando una dirección
                    de correo electrónico institucional autorizada por la UPRM.
                </p>

                <p>
                    El usuario será responsable de proporcionar información
                    correcta y mantener la confidencialidad de sus credenciales
                    de acceso.
                </p>

                <p>
                    La creación de una cuenta no garantiza la disponibilidad
                    del servicio de transporte ni concede autorización para
                    utilizar vehículos fuera de las condiciones establecidas
                    por la institución.
                </p>
            </section>

            <section>
                <h2>4. Acceso a las funciones de la aplicación</h2>

                <p>
                    Los usuarios podrán consultar información general de
                    las rutas y paradas sin necesidad de iniciar sesión.
                </p>

                <p>
                    Sin embargo, las funciones de ubicación de los vehículos
                    en tiempo real y las solicitudes de recogido estarán
                    disponibles únicamente para usuarios que hayan iniciado
                    sesión con una cuenta institucional autorizada.
                </p>

                <p>
                    Esta restricción tiene como propósito limitar el acceso
                    a información operacional de los vehículos y proteger
                    el funcionamiento del servicio.
                </p>
            </section>

            <section>
                <h2>5. Ubicación GPS y permisos</h2>

                <p>
                    Mi Trolley podrá solicitar acceso a la ubicación
                    del dispositivo del usuario para ofrecer funciones
                    relacionadas con el servicio de transporte.
                </p>

                <p>
                    La ubicación podrá utilizarse para identificar la
                    proximidad del usuario a una parada, validar las
                    solicitudes de recogido y facilitar información
                    relacionada con la ubicación de los vehículos.
                </p>

                <p>
                    El acceso a la ubicación estará sujeto al permiso
                    otorgado por el usuario desde su dispositivo.
                    Si el usuario deniega o retira este permiso,
                    algunas funciones que requieren información de
                    ubicación podrían dejar de estar disponibles.
                </p>

                <p>
                    La información de ubicación deberá utilizarse
                    exclusivamente para los propósitos informados
                    al usuario y conforme a las políticas de privacidad
                    aplicables.
                </p>
            </section>

            <section>
                <h2>6. Solicitudes de recogido</h2>

                <p>
                    Los usuarios autenticados podrán solicitar que
                    un trolley los recoja en una de las paradas
                    disponibles dentro de las rutas establecidas.
                </p>

                <p>
                    Para realizar una solicitud, la aplicación podrá
                    verificar la ubicación del dispositivo con el
                    propósito de comprobar que el usuario se encuentre
                    próximo a la parada seleccionada.
                </p>

                <p>
                    Las solicitudes estarán sujetas a la disponibilidad
                    del vehículo, las condiciones del servicio y la
                    aceptación de la solicitud por parte del personal
                    correspondiente.
                </p>

                <p>
                    Enviar una solicitud no garantiza que el trolley
                    pueda realizar el recogido.
                </p>
            </section>

            <section>
                <h2>7. Disponibilidad y estimados de llegada</h2>

                <p>
                    La información sobre la ubicación de los vehículos
                    y los tiempos estimados de llegada se proporciona
                    con fines informativos.
                </p>

                <p>
                    Los estimados pueden variar debido a condiciones
                    del tránsito, interrupciones del servicio, fallos
                    técnicos, conectividad, cambios operacionales u
                    otras circunstancias fuera del control de la
                    aplicación.
                </p>

                <p>
                    Mi Trolley no garantiza horarios exactos de llegada
                    ni la disponibilidad continua de los vehículos.
                </p>
            </section>

            <section>
                <h2>8. Responsabilidades del usuario</h2>

                <p>
                    El usuario se compromete a utilizar Mi Trolley
                    de manera responsable y exclusivamente para
                    los propósitos establecidos por la aplicación.
                </p>

                <p>
                    El usuario deberá proporcionar información
                    correcta durante el registro, proteger sus
                    credenciales y evitar compartir su cuenta
                    con otras personas.
                </p>

                <p>
                    No se permitirá realizar solicitudes de recogido
                    falsas, repetitivas o con información incorrecta,
                    ni utilizar las funciones de la aplicación
                    de manera que afecten el funcionamiento del servicio.
                </p>

                <p>
                    Los usuarios deberán seguir las instrucciones
                    del personal autorizado y respetar las normas
                    aplicables al utilizar el servicio de transporte.
                </p>
            </section>

            <section>
                <h2>9. Privacidad y protección de datos</h2>

                <p>
                    Mi Trolley podrá recopilar y procesar información
                    necesaria para el funcionamiento de sus funciones,
                    incluyendo datos de la cuenta institucional,
                    información relacionada con las solicitudes
                    de recogido y datos de ubicación cuando el usuario
                    otorgue el permiso correspondiente.
                </p>

                <p>
                    Esta información podrá utilizarse para autenticar
                    usuarios, validar solicitudes, ofrecer las
                    funcionalidades de la aplicación y facilitar
                    la administración del servicio.
                </p>

                <p>
                    El manejo, almacenamiento, acceso y protección
                    de estos datos deberá establecerse en una
                    Política de Privacidad que explique claramente
                    cómo se utilizará la información del usuario.
                </p>
            </section>

            <section>
                <h2>10. Limitaciones del servicio</h2>

                <p>
                    Mi Trolley funciona como una herramienta
                    complementaria para facilitar el acceso
                    a información sobre el transporte interno
                    de la UPRM.
                </p>

                <p>
                    La aplicación puede experimentar interrupciones
                    o presentar información incorrecta debido
                    a problemas de conectividad, GPS, dispositivos,
                    fallos técnicos o circunstancias operacionales.
                </p>

                <p>
                    La disponibilidad de los vehículos, sus rutas
                    y sus horarios dependerá de las condiciones
                    establecidas por el personal responsable
                    del servicio de transporte.
                </p>

                <p>
                    Por lo tanto, la aplicación no garantiza
                    la disponibilidad continua del servicio
                    ni la exactitud absoluta de la información
                    presentada.
                </p>
            </section>

            <section>
                <h2>11. Modificaciones de los términos</h2>

                <p>
                    Estos Términos y Condiciones podrán modificarse
                    cuando sea necesario para reflejar cambios
                    en las funcionalidades, el funcionamiento
                    o las políticas aplicables a Mi Trolley.
                </p>

                <p>
                    Cuando se realicen cambios importantes,
                    se notificará a los usuarios y se podrá
                    solicitar que acepten la nueva versión
                    antes de continuar utilizando las funciones
                    que requieran una cuenta.
                </p>

                <p>
                    La fecha de última actualización aparecerá
                    al inicio de este documento.
                </p>
            </section>

        </main>
    );
}

export default TerminosCondiciones;
