
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import RoutesPage from "./pages/RoutesPage.jsx";
import NavBottom from "./components/user/BottomNav.jsx";
import CrearCuenta from "./pages/CrearCuenta.jsx";
import IniciarSesion from "./pages/IniciarSesion.jsx";
import RecuperarContrasena from "./pages/RecuperarContrasena.jsx";
import RestablecerContrasena from "./pages/RestablecerContrasena.jsx";
import TerminosCondiciones from "./pages/TerminosCondiciones.jsx";
import NotificacionesPage from './pages/Notificaciones';

function AppContent() {
  const location = useLocation();

  const ocultarNav = [
    "/",
    "/iniciar-sesion",
    "/recuperar-contrasena",
    "/restablecer-contrasena",
    "/terminos"
  ];

  return (
    <>
      <Routes>
        <Route path="/" element={<CrearCuenta />} />
        <Route path="/home" element={<Home />} />
        <Route path="/iniciar-sesion" element={<IniciarSesion />} />
        <Route path="/rutas" element={<RoutesPage />} />
        <Route path="/recuperar-contrasena" element={<RecuperarContrasena />} />
        <Route path="/restablecer-contrasena" element={<RestablecerContrasena />} />
        <Route path="/terminos" element={<TerminosCondiciones />} />
        <Route path="/notificaciones" element={<NotificacionesPage />} />
      </Routes>

      {!ocultarNav.includes(location.pathname) && <NavBottom />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
