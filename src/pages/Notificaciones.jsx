import Header from "../components/user/Header.jsx";
import "./estilos/NotificacionesPage.css"
import Logo from "../assets/iconos/NotificacionPage.svg"

function NotificacionesPage(){
    return(
        <section>
            <Header />

            <div className="NotificacionesUsuario">
                <img src={Logo} alt="" className="logoNotificaPage" />
                <p>No tienes niguna notificación al momento</p>
                

            </div>


            

        </section>
    )
}
export default NotificacionesPage;