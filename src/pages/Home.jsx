
import { useState } from "react";

import Header from "../components/user/Header.jsx";
import Bienvenida from "../components/user/Bienvenida.jsx";
import SeleccionarTrolley from "../components/user/Trolleys.jsx";
import EstadoServicio from "../components/user/EstadoServicio.jsx";
import Notificacion from "../components/user/Notificacion.jsx";
import Mapa from "../components/user/Mapa.jsx";

function Home() {

  const [trolley, setTrolley] = useState(1);

  return (
    <main>
      <Header />

      <Bienvenida />

      <SeleccionarTrolley
        trolley={trolley}
        setTrolley={setTrolley}
      />

      <EstadoServicio trolley={trolley}/>
      <Mapa trolley={trolley} />

      <Notificacion trolley={trolley} />
    </main>
  );
}

export default Home;
