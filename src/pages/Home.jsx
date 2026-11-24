
import { useState } from "react";

import Header from "../components/user/Header.jsx";
import Bienvenida from "../components/user/Bienvenida.jsx";
import SeleccionarTrolley from "../components/user/Trolleys.jsx";
import EstadoServicio from "../components/user/EstadoServicio.jsx";
import Notificacion from "../components/user/Notificacion.jsx";

function Home() {

  const [trolley, setTrolley] = useState(null);

  return (
    <main>
      <Header />

      <Bienvenida />

      <SeleccionarTrolley
        trolley={trolley}
        setTrolley={setTrolley}
      />

      <EstadoServicio />

      <Notificacion trolley={trolley} />
    </main>
  );
}

export default Home;
